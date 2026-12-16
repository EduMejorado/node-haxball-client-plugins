module.exports = function (API) {
  const { Plugin, VariableType } = API;
  Object.setPrototypeOf(this, Plugin.prototype);
  Plugin.call(this, "AvatarSync", false, {
    version: "3.0",
    author: "JerryOldson",
    description:
      "Sincroniza los avatares (imágenes y GIFs animados) entre los jugadores que usan la app. " +
      "Tu avatar se elige en Configuración → Misc → Avatar; este plugin lo sube y muestra el de los demás.",
  });

  this.defineVariable({
    name: "syncEnabled",
    description: "Sincronizar: sube tu avatar y descarga los de los demás jugadores que tengan la app.",
    type: VariableType.Boolean,
    value: true,
  });
  this.defineVariable({
    name: "syncUrl",
    description: "Dirección del servidor de sincronización (tu Worker de Cloudflare). Es la misma para todos los que usan la app.",
    type: VariableType.String,
    value: "https://gifavatars-sync.sanguchito-gifs.workers.dev",
    range: { max: 200 },
  });
  this.defineVariable({
    name: "showOthers",
    description: "Mostrar los avatares sincronizados de los demás jugadores.",
    type: VariableType.Boolean,
    value: true,
  });
  this.defineVariable({
    name: "syncEverySec",
    description: "Cada cuántos segundos se revisa si los jugadores de la sala cambiaron su avatar. Los que entran se revisan enseguida.",
    type: VariableType.Integer,
    value: 90,
    range: { min: 30, max: 600, step: 30 },
  });
  this.defineVariable({
    name: "syncToken",
    description: "Opcional: tu clave secreta de sincronización. Dejala vacía y se crea sola. Para usar el mismo nick en otra PC, copiá la clave (/avatarsync token) y pegala acá.",
    type: VariableType.String,
    value: "",
    range: { max: 128 },
  });
};

module.exports.client = function (app) {
  const notice = (text) => {
    console.log("[AvatarSync] " + text);
    try { app.notice("[AvatarSync] " + text); } catch (_) {}
  };

  // Necesita la versión de la app que guarda el avatar elegido (imagen o GIF) y dibuja avatares ajenos.
  if (!(app.version >= 3) || typeof app.setPlayerAvatar !== "function" || typeof app.getMyAvatar !== "function") {
    notice("Esta versión del cliente no permite sincronizar avatares: actualizá la app.");
    return;
  }

  const MAX_UPLOAD = 3 * 1024 * 1024; // debe coincidir con MAX_BYTES del Worker
  const norm = (s) => String(s || "").trim().replace(/^["']|["']$/g, "");
  const errMsg = (e) => (e && e.message ? e.message : String(e));
  // Debe ser idéntica a normNick del Worker.
  const normNick = (s) => String(s || "").normalize("NFC").trim().toLowerCase().slice(0, 40);

  // --- Estado guardado: la clave (el servidor ata tu nick a ella) y si hay que borrar tu avatar ---
  // Se usa el mismo archivo que las versiones anteriores, para conservar la clave.
  let fs = null;
  let path = null;
  let os = null;
  try {
    fs = require("fs");
    path = require("path");
    os = require("os");
  } catch (_) {}
  // Mismo archivo y clave que usaba GifAvatars, el nombre anterior de este plugin: así se conserva la clave del nick.
  const SYNC_FILE = fs ? path.join(os.homedir(), ".haxball-gifavatars", "sync.json") : null;
  const STORAGE_KEY = "GifAvatars.sync";
  const syncState = { token: "", pendingClear: false };

  try {
    const raw = SYNC_FILE ? (fs.existsSync(SYNC_FILE) ? fs.readFileSync(SYNC_FILE, "utf8") : null) : localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const o = JSON.parse(raw);
      syncState.token = String(o.token || "");
      syncState.pendingClear = !!o.pendingClear;
    }
  } catch (_) {}

  function saveSync() {
    try {
      const data = JSON.stringify(syncState);
      if (SYNC_FILE) {
        fs.mkdirSync(path.dirname(SYNC_FILE), { recursive: true });
        fs.writeFileSync(SYNC_FILE, data);
      } else {
        localStorage.setItem(STORAGE_KEY, data);
      }
    } catch (e) {
      console.error("[AvatarSync] No pude guardar el estado de sincronización:", e);
    }
  }

  function randomHex(n) {
    const a = new Uint8Array(n);
    crypto.getRandomValues(a);
    return Array.from(a, (b) => b.toString(16).padStart(2, "0")).join("");
  }

  function getToken() {
    const custom = norm(app.variables.syncToken);
    if (custom.length >= 32) return custom;
    if (!syncState.token) {
      syncState.token = randomHex(32);
      saveSync();
    }
    return syncState.token;
  }

  async function sha256hex(bytes) {
    const d = await crypto.subtle.digest("SHA-256", bytes);
    return Array.from(new Uint8Array(d), (b) => b.toString(16).padStart(2, "0")).join("");
  }

  // --- Servidor ---
  function syncBase() {
    const v = app.variables;
    if (!v.syncEnabled) return "";
    const u = norm(v.syncUrl).replace(/\/+$/, "");
    const ok = /^https:\/\//i.test(u) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(u);
    return ok && !/TU-WORKER/i.test(u) ? u : "";
  }

  async function api(base, route, init) {
    const ctl = new AbortController();
    const timer = setTimeout(() => ctl.abort(), 20000);
    try {
      const r = await fetch(base + route, Object.assign({}, init, { signal: ctl.signal }));
      let data = null;
      try { data = await r.json(); } catch (_) {}
      if (!r.ok) {
        const e = new Error((data && data.error) || "HTTP " + r.status);
        e.status = r.status;
        throw e;
      }
      return data || {};
    } catch (e) {
      if (e && e.name === "AbortError") throw new Error("el servidor no respondió a tiempo");
      throw e;
    } finally {
      clearTimeout(timer);
    }
  }

  const keyUrl = (base, key) => base + "/g/" + key;

  // --- Estado de la sincronización ---
  const remote = new Map(); // nick normalizado → { key, at }
  const applied = new Map(); // id de jugador → URL que se le puso con setPlayerAvatar
  let hasOwnAvatar = false; // si elegiste un avatar en la app (si no, se muestra el tuyo sincronizado)
  let mineDirty = true; // hay que revisar si lo del servidor coincide con tu avatar
  let mineRetryAt = 0;
  let syncBusy = false;
  let lookupBusy = false;
  let backoffUntil = 0;
  let lastSyncErr = "";
  let stopped = false;

  function myPlayer() {
    const room = app.room;
    const st = room && room.state;
    if (!st || !st.players) return null;
    return st.players.find((p) => p.id === room.currentPlayerId) || null;
  }

  function markMineDirty() {
    mineDirty = true;
    mineRetryAt = 0;
  }

  function syncOk() {
    if (lastSyncErr) lastSyncErr = "";
  }

  function syncFail(e) {
    const msg = errMsg(e);
    backoffUntil = Date.now() + 30000;
    if (msg !== lastSyncErr) notice("Sincronización: " + msg + " (reintento en 30 s).");
    lastSyncErr = msg;
  }

  // Pone en cada ficha el avatar sincronizado que le corresponde (o lo saca).
  function applyAvatars(base) {
    const room = app.room;
    const players = (room && room.state && room.state.players) || [];
    const present = new Set();
    for (const pl of players) {
      present.add(pl.id);
      let url = null;
      if (base && app.variables.showOthers) {
        const r = remote.get(normNick(pl.name));
        if (r && r.key) url = keyUrl(base, r.key);
      }
      if (applied.get(pl.id) === url || (!url && !applied.has(pl.id))) continue;
      try {
        app.setPlayerAvatar(pl.id, url);
        if (url) applied.set(pl.id, url);
        else applied.delete(pl.id);
      } catch (e) {
        // Otro plugin ya le puso una imagen a ese jugador: se respeta.
        applied.delete(pl.id);
      }
    }
    // Los que se fueron: la app ya les sacó la imagen.
    for (const id of [...applied.keys()]) if (!present.has(id)) applied.delete(id);
  }

  async function refreshRemote(base, nicks) {
    lookupBusy = true;
    try {
      const data = await api(base, "/lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nicks }),
      });
      const users = (data && data.users) || {};
      const now = Date.now();
      for (const n of nicks) remote.set(n, { key: users[n] || null, at: now });
      syncOk();
      if (!stopped) applyAvatars(base);
    } catch (e) {
      syncFail(e);
    } finally {
      lookupBusy = false;
    }
  }

  // Deja en el servidor el mismo avatar que elegiste en la app (sube, reemplaza o borra según haga falta).
  async function syncMine(base, myName) {
    syncBusy = true;
    const nick = normNick(myName);
    try {
      if (!nick) return;
      const blob = await app.getMyAvatar();
      hasOwnAvatar = !!blob;
      const found = await api(base, "/lookup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nicks: [nick] }),
      });
      const serverKey = (found.users && found.users[nick]) || "";
      const q = "?nick=" + encodeURIComponent(nick);
      const headers = { "X-Token": getToken() };

      if (!blob) {
        if (syncState.pendingClear) {
          if (serverKey) {
            await api(base, "/clear" + q, { method: "POST", headers });
            notice("Tu avatar se quitó del servidor: ya no lo ve nadie.");
          }
          syncState.pendingClear = false;
          saveSync();
        }
        mineDirty = false;
        syncOk();
        return;
      }

      if (syncState.pendingClear) {
        syncState.pendingClear = false;
        saveSync();
      }
      const bytes = new Uint8Array(await blob.arrayBuffer());
      if (bytes.length > MAX_UPLOAD) {
        notice(
          "Tu avatar pesa " + (bytes.length / 1048576).toFixed(1) + " MB y para sincronizar el máximo es " +
            MAX_UPLOAD / 1048576 + " MB: vos lo ves, pero los demás no. Probá con uno más liviano."
        );
        mineDirty = false;
        return;
      }
      const hash = await sha256hex(bytes);
      if (serverKey.startsWith(hash)) {
        mineDirty = false;
        syncOk();
        return; // ya está en el servidor
      }
      await api(base, "/upload" + q, {
        method: "PUT",
        headers: Object.assign({ "Content-Type": "application/octet-stream" }, headers),
        body: bytes,
      });
      notice("Tu avatar se sincronizó: ahora lo ven los demás jugadores que tengan la app.");
      mineDirty = false;
      syncOk();
    } catch (e) {
      const st = e && e.status;
      if (st && st >= 400 && st < 500 && st !== 429) {
        // Error que no se arregla reintentando (nick ajeno, formato, tamaño...): se avisa una vez.
        notice("No pude sincronizar tu avatar: " + errMsg(e) + ".");
        mineDirty = false;
      } else {
        mineRetryAt = Date.now() + 30000;
        syncFail(e);
      }
    } finally {
      syncBusy = false;
    }
  }

  function syncTick() {
    try {
      const base = syncBase();
      const room = app.room;
      if (stopped || !room || !room.state) return;
      if (!base) {
        applyAvatars("");
        return;
      }
      applyAvatars(base);
      if (Date.now() < backoffUntil) return;
      const now = Date.now();
      const me = myPlayer();
      if (mineDirty && me && !syncBusy && now >= mineRetryAt) syncMine(base, me.name);
      if (lookupBusy) return;

      const every = Math.max(30, (app.variables.syncEverySec | 0) || 90) * 1000;
      const present = new Set();
      const want = [];
      for (const pl of room.state.players || []) {
        // Tu propio nick solo se consulta si no elegiste avatar en la app (por ejemplo, lo subiste desde otra PC).
        if (pl.id === room.currentPlayerId && (hasOwnAvatar || syncState.pendingClear)) continue;
        const n = normNick(pl.name);
        if (!n) continue;
        present.add(n);
        const r = remote.get(n);
        if ((!r || now - r.at > every) && want.length < 40 && !want.includes(n)) want.push(n);
      }
      // Se olvidan los jugadores que hace rato no están en la sala.
      for (const [n, r] of remote) if (!present.has(n) && now - r.at > 300000) remote.delete(n);
      if (want.length) refreshRemote(base, want);
    } catch (e) {
      console.error("[AvatarSync]", e);
    }
  }

  // Al empezar se averigua si tenés avatar, para saber si hay que buscar el tuyo en el servidor.
  app.getMyAvatar().then((blob) => { hasOwnAvatar = !!blob; });

  const removers = [];
  const timer = setInterval(syncTick, 5000);
  removers.push(() => clearInterval(timer));
  removers.push(
    app.on("roomJoined", () => {
      applied.clear(); // los ids son de cada sala
      markMineDirty();
      setTimeout(syncTick, 1500);
    })
  );
  removers.push(app.on("roomLeft", () => applied.clear()));
  removers.push(
    app.on("avatarChanged", ({ avatar }) => {
      hasOwnAvatar = !!avatar;
      if (!avatar) {
        // Lo sacaste en la app: también se saca del servidor.
        syncState.pendingClear = true;
        saveSync();
      }
      markMineDirty();
      setTimeout(syncTick, 500);
    })
  );

  // --- Comando de chat ---
  const HELP = "Uso: /avatarsync sync (sincroniza ahora) | /avatarsync status | /avatarsync clear (quita tu avatar del servidor) | /avatarsync token. Tu avatar se elige en Configuración → Misc → Avatar.";
  removers.push(
    app.addChatCommand(
      "avatarsync",
      (args) => {
        const low = norm((Array.isArray(args) ? args : String(args || "").split(/\s+/)).join(" ")).toLowerCase();
        if (low === "sync") {
          const base = syncBase();
          if (!base) return notice("La sincronización está desactivada o falta la dirección del servidor (syncEnabled y syncUrl en Configuración → Plugins).");
          markMineDirty();
          backoffUntil = 0;
          for (const r of remote.values()) r.at = 0;
          const me = myPlayer();
          notice("Sincronizando con " + base + (me ? " como «" + me.name + "»" : " (entrá a una sala para sincronizar)") + "...");
          syncTick();
        } else if (low === "status") {
          const shown = [...applied.keys()].length;
          notice(
            "Tu avatar en la app: " + (hasOwnAvatar ? "sí" : "no (elegilo en Configuración → Misc → Avatar)") +
              " | jugadores con avatar sincronizado en esta sala: " + shown +
              " | servidor: " + (syncBase() || "desactivado") + (lastSyncErr ? " | último error: " + lastSyncErr : "")
          );
        } else if (low === "clear") {
          if (hasOwnAvatar) return notice("Para quitarlo del servidor, sacá tu avatar en Configuración → Misc → Avatar (botón Borrar): se quita solo.");
          syncState.pendingClear = true;
          saveSync();
          markMineDirty();
          notice("Quitando tu avatar del servidor...");
          syncTick();
        } else if (low === "token") {
          notice("Tu clave de sincronización (no la compartas): " + getToken());
        } else {
          notice(HELP);
        }
      },
      { description: "Sincronización de avatares: /avatarsync sync, /avatarsync status, /avatarsync clear, /avatarsync token." }
    )
  );

  return () => {
    stopped = true;
    removers.forEach((off) => {
      try { off(); } catch (_) {}
    });
    // La app saca sola las imágenes que puso este plugin.
  };
};
