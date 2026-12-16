module.exports = function (API) {
  const { Plugin, VariableType } = API;
  Object.setPrototypeOf(this, Plugin.prototype);
  Plugin.call(this, "AvatarSync", false, {
    version: "3.6",
    author: "JerryOldson",
    description:
      "Sincroniza los avatares (imágenes y GIFs animados) entre los jugadores que usan la app. " +
      "Tu avatar se elige en Configuración → Misc → Avatar; este plugin lo sube y muestra el de los demás. " +
      "Muestra el color del equipo sobre los avatares (anillo, borde o tinte): escribí /avatarsync para elegirlo con vista previa.",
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
  // Color del equipo sobre los avatares. También se elige con /avatarsync, en un panel con vista
  // previa. Haxballcito muestra los ajustes de cada estilo solo con ese estilo elegido
  // (range.showWhen) y el estilo como menú (range.options); el cliente oficial muestra todo.
  const STYLED = ["anillo", "borde", "tinte"];
  const when = (styles) => ({ showWhen: { "Team style": styles } });
  const percent = (name, description, value, min, styles) =>
    this.defineVariable({ name, description, type: VariableType.Integer, value, range: Object.assign({ min, max: 100, step: 5 }, when(styles)) });
  this.defineVariable({
    name: "Team style",
    description:
      "Cómo se ve el equipo sobre los avatares: anillo (banda con el uniforme en el contorno), borde (contorno del color del equipo), " +
      "tinte (el color entra desde el borde y deja limpio el centro) o ninguno. Con /avatarsync se elige con vista previa.",
    type: VariableType.String,
    value: "tinte",
    range: { max: 10, options: [["anillo", "Anillo"], ["borde", "Borde"], ["tinte", "Tinte"], ["ninguno", "Ninguno"]] },
  });
  this.defineVariable({
    name: "Show on",
    description:
      "A quién se le dibuja el color del equipo: todos, solo los de tu equipo (equipo) o solo los rivales (rivales). " +
      "Mirando desde la tribuna se ve en todos.",
    type: VariableType.String,
    value: "todos",
    range: Object.assign({ max: 10, options: [["todos", "Todos"], ["equipo", "Solo mi equipo"], ["rivales", "Solo los rivales"]] }, when(STYLED)),
  });
  this.defineVariable({
    name: "Red color",
    description: "Color del equipo rojo sobre los avatares. Con «none» marcado se usa el uniforme de la sala.",
    type: VariableType.Color,
    value: -1,
    range: when(STYLED),
  });
  this.defineVariable({
    name: "Blue color",
    description: "Color del equipo azul sobre los avatares. Con «none» marcado se usa el uniforme de la sala.",
    type: VariableType.Color,
    value: -1,
    range: when(STYLED),
  });
  percent("Ring width", "Grosor del anillo, en % del radio del jugador.", 30, 10, ["anillo"]);
  percent("Ring opacity", "Opacidad del anillo (%).", 100, 10, ["anillo"]);
  percent("Border width", "Grosor del borde, en % del radio del jugador.", 20, 5, ["borde"]);
  percent("Border opacity", "Opacidad del borde (%).", 100, 10, ["borde"]);
  percent("Tint strength", "Intensidad del tinte en el borde (%).", 90, 10, ["tinte"]);
  percent("Tint reach", "Hasta dónde entra el tinte hacia el centro, en % del radio.", 55, 10, ["tinte"]);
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

  // --- Color del equipo sobre los avatares ---
  // Con avatar, la imagen tapa el uniforme y no se ve el equipo. Se dibuja encima del disco:
  // anillo (banda con el uniforme en el contorno), borde (contorno del color del equipo) o tinte
  // (el color del equipo entra desde el borde y deja limpio el centro). El filo exterior sigue
  // negro, y blanco al chutar, como el del juego.
  const PLUGIN_NAME = app.name || "AvatarSync";
  const TEAM_STYLES = ["anillo", "borde", "tinte", "ninguno"];
  const STYLE_LABELS = { anillo: "Anillo", borde: "Borde", tinte: "Tinte", ninguno: "Ninguno" };
  const DEFAULT_TEAM = { 1: { inner: [15035990], angle: 0 }, 2: { inner: [5671397], angle: 0 } };
  const SHOW_ON = ["todos", "equipo", "rivales"];
  const SHOW_LABELS = { todos: "Todos", equipo: "Solo mi equipo", rivales: "Solo los rivales" };
  const STYLE_DEFAULTS = {
    "Team style": "tinte",
    "Show on": "todos",
    "Red color": -1,
    "Blue color": -1,
    "Ring width": 30,
    "Ring opacity": 100,
    "Border width": 20,
    "Border opacity": 100,
    "Tint strength": 90,
    "Tint reach": 55,
  };
  // Nombres de la versión 3.3 → los de ahora.
  const OLD_NAMES = {
    teamStyle: "Team style",
    teamRedColor: "Red color",
    teamBlueColor: "Blue color",
    ringWidth: "Ring width",
    ringOpacity: "Ring opacity",
    borderWidth: "Border width",
    borderOpacity: "Border opacity",
    tintOpacity: "Tint strength",
    tintReach: "Tint reach",
  };
  // Haxballcito deja que un plugin cambie sus propios ajustes; el cliente oficial no.
  const canSetVariables = () => !!(app.plugins && typeof app.plugins.setVariable === "function");

  // En el cliente oficial, lo que se elige en el panel se guarda aparte, junto con el valor que
  // tenía cada ajuste en ese momento: si después cambia en Configuración → Plugins, manda
  // Configuración. Así vale siempre el último cambio.
  const STYLE_FILE = fs ? path.join(os.homedir(), ".haxball-gifavatars", "style.json") : null;
  const STYLE_KEY = "AvatarSync.style";
  let panelStyle = { values: {}, base: {} };
  try {
    const raw = STYLE_FILE ? (fs.existsSync(STYLE_FILE) ? fs.readFileSync(STYLE_FILE, "utf8") : null) : localStorage.getItem(STYLE_KEY);
    const o = raw ? JSON.parse(raw) : null;
    if (o && typeof o === "object") panelStyle = { values: Object.assign({}, o.values), base: Object.assign({}, o.base) };
  } catch (_) {}
  function savePanelStyle() {
    try {
      const data = JSON.stringify(panelStyle);
      if (STYLE_FILE) {
        fs.mkdirSync(path.dirname(STYLE_FILE), { recursive: true });
        fs.writeFileSync(STYLE_FILE, data);
      } else {
        localStorage.setItem(STYLE_KEY, data);
      }
    } catch (e) {
      console.error("[AvatarSync] No pude guardar el estilo de equipo:", e);
    }
  }
  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  const sameValue = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const settingValue = (name) => {
    const v = app.variables[name];
    return v === undefined ? STYLE_DEFAULTS[name] : v;
  };
  // Lo que se está usando: lo del panel mientras Configuración no haya cambiado desde entonces.
  const styleValue = (name) => {
    const s = settingValue(name);
    return has(panelStyle.values, name) && sameValue(s, panelStyle.base[name]) ? panelStyle.values[name] : s;
  };
  function setStyleValue(name, value) {
    if (canSetVariables()) {
      try {
        app.plugins.setVariable(PLUGIN_NAME, name, value);
        if (has(panelStyle.values, name)) {
          delete panelStyle.values[name];
          delete panelStyle.base[name];
          savePanelStyle();
        }
        return;
      } catch (e) {
        console.warn("[AvatarSync] No pude cambiar el ajuste " + name + ", lo guardo aparte:", e);
      }
    }
    panelStyle.values[name] = value;
    panelStyle.base[name] = settingValue(name);
    savePanelStyle();
  }

  // Haxballcito: los ajustes guardados con los nombres de la 3.3 pasan a los nombres nuevos.
  if (canSetVariables()) {
    try {
      const saved = (((app.player || {}).addons || {}).plugins || {})[PLUGIN_NAME];
      const vars = (saved && saved.vars) || {};
      for (const oldName of Object.keys(OLD_NAMES)) {
        const newName = OLD_NAMES[oldName];
        if (has(vars, oldName) && !has(vars, newName)) app.plugins.setVariable(PLUGIN_NAME, newName, vars[oldName]);
      }
    } catch (e) {
      console.warn("[AvatarSync] No pude pasar los ajustes de la versión anterior:", e);
    }
  }

  const hex = (n) => "#" + ((n >>> 0) & 0xffffff).toString(16).padStart(6, "0");
  // Número 0xRRGGBB, o "#rrggbb"; -1 o vacío = el uniforme.
  const customColor = (v) => {
    if (typeof v === "number") return v >= 0 ? v & 0xffffff : null;
    const m = /^#?([0-9a-f]{6})$/i.exec(String(v || "").trim());
    return m ? parseInt(m[1], 16) : null;
  };
  const pct = (v, def, min) => {
    const n = Number(v);
    return Math.min(100, Math.max(min, Number.isFinite(n) ? n : def)) / 100;
  };
  // Los ajustes del estilo, ya interpretados. get(name) da el valor de cada ajuste.
  const readStyle = (get) => {
    const style = norm(get("Team style")).toLowerCase();
    const showOn = norm(get("Show on")).toLowerCase();
    return {
      style: TEAM_STYLES.includes(style) ? style : "tinte",
      showOn: SHOW_ON.includes(showOn) ? showOn : "todos",
      red: customColor(get("Red color")),
      blue: customColor(get("Blue color")),
      ringWidth: pct(get("Ring width"), 30, 10),
      ringOpacity: pct(get("Ring opacity"), 100, 10),
      borderWidth: pct(get("Border width"), 20, 5),
      borderOpacity: pct(get("Border opacity"), 100, 10),
      tintStrength: pct(get("Tint strength"), 90, 10),
      tintReach: pct(get("Tint reach"), 55, 10),
    };
  };
  // Mientras el panel está abierto, sus valores se ven en la cancha al momento.
  let panelLive = null;
  const currentStyle = () => readStyle((name) => (panelLive && has(panelLive, name) ? panelLive[name] : styleValue(name)));
  // ¿Se dibuja el color en un jugador de este equipo? myTeam: el tuyo (1 o 2); en la tribuna, todos.
  const showsTeam = (s, teamId, myTeam) =>
    s.showOn === "todos" || (myTeam !== 1 && myTeam !== 2) || (s.showOn === "equipo") === (teamId === myTeam);
  const teamOf = (pl) => (pl && pl.team && pl.team.id != null ? pl.team.id : pl && pl.team);
  // Los colores de un equipo: el elegido, o el uniforme de la sala, o el rojo / azul de siempre.
  const teamColorsFor = (s, teamId, roomColors, showTeamColors) => {
    const custom = teamId === 1 ? s.red : s.blue;
    if (custom != null) return { inner: [custom], angle: 0 };
    const own = roomColors && roomColors[teamId];
    return showTeamColors !== false && own && own.inner && own.inner.length ? own : DEFAULT_TEAM[teamId];
  };

  const shape = (ctx, x, y, r, square) => {
    if (square) ctx.rect(x - r, y - r, 2 * r, 2 * r);
    else ctx.arc(x, y, r, 0, Math.PI * 2);
  };
  const outline = (ctx, x, y, r, square, width, color) => {
    ctx.beginPath();
    shape(ctx, x, y, r, square);
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.stroke();
  };
  // Las franjas del uniforme, como las dibuja el juego (angle va de 0 a 255 = media vuelta).
  const fillUniform = (ctx, x, y, r, colors) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((Math.PI * (colors.angle || 0)) / 128);
    const n = colors.inner.length;
    const w = (2 * r) / n;
    colors.inner.forEach((c, i) => {
      ctx.fillStyle = hex(c);
      ctx.fillRect(-r + i * w, -r, w + (i < n - 1 ? 1 : 0), 2 * r);
    });
    ctx.restore();
  };
  // Banda de ancho `width` desde el borde exterior del disco hacia dentro, con filos finos.
  const band = (ctx, outer, width, square, thin, kicking, alpha, fill) => {
    ctx.save();
    ctx.beginPath();
    shape(ctx, 0, 0, outer, square);
    shape(ctx, 0, 0, outer - width, square);
    ctx.clip("evenodd");
    ctx.globalAlpha = alpha;
    fill();
    ctx.restore();
    outline(ctx, 0, 0, outer - width, square, thin, "rgba(0,0,0,0.8)");
    outline(ctx, 0, 0, outer - thin / 2, square, thin, kicking ? "#ffffff" : "#000000");
  };
  // Dibuja el equipo sobre un disco centrado en (0, 0), en unidades del mapa: R es su radio,
  // stroke el ancho del contorno del juego y px los píxeles de pantalla por unidad.
  function drawTeamMark(ctx, s, colors, R, stroke, px, square, kicking) {
    const thin = Math.max(1 / px, 0.9); // al menos 1 px de pantalla
    const outer = R + stroke / 2; // borde exterior del contorno del juego
    if (s.style === "anillo") {
      band(ctx, outer, Math.max(2 / px, R * s.ringWidth), square, thin, kicking, s.ringOpacity, () => fillUniform(ctx, 0, 0, outer, colors));
    } else if (s.style === "borde") {
      band(ctx, outer, Math.max(2 / px, R * s.borderWidth), square, thin, kicking, s.borderOpacity, () => {
        ctx.fillStyle = hex(colors.inner[0]);
        ctx.fillRect(-outer, -outer, 2 * outer, 2 * outer);
      });
    } else if (s.style === "tinte") {
      const r = R - stroke / 2; // dentro del contorno
      ctx.save();
      ctx.beginPath();
      shape(ctx, 0, 0, r, square);
      ctx.clip();
      const edge = square ? r * 1.41 : r;
      const glow = ctx.createRadialGradient(0, 0, edge * (1 - s.tintReach), 0, 0, edge);
      const alpha = Math.round(s.tintStrength * 255).toString(16).padStart(2, "0");
      glow.addColorStop(0, hex(colors.inner[0]) + "00");
      glow.addColorStop(1, hex(colors.inner[0]) + alpha);
      ctx.fillStyle = glow;
      ctx.fillRect(-r, -r, 2 * r, 2 * r);
      ctx.restore();
    }
  }

  if (typeof app.addOverlay === "function") {
    removers.push(
      app.addOverlay(({ ctx, room, state, toScreen }) => {
        const s = currentStyle();
        const discs = state && state.gameState && state.gameState.physicsState && state.gameState.physicsState.discs;
        if (s.style === "ninguno" || !discs || !room) return;
        const withAvatar = new Set(applied.keys());
        if (hasOwnAvatar) withAvatar.add(room.currentPlayerId);
        if (!withAvatar.size) return;
        // Con resoluciones que no son 16:9 el juego estira el campo y los discos quedan ovalados:
        // se dibuja en unidades del mapa con la misma transformación que el juego.
        const o = toScreen(0, 0), ux = toScreen(1, 0), uy = toScreen(0, 1);
        if (!o || !ux || !uy) return;
        const a = ux.x - o.x, b = ux.y - o.y, c = uy.x - o.x, d = uy.y - o.y;
        const px = Math.min(Math.hypot(a, b), Math.hypot(c, d)); // px de pantalla por unidad del mapa (el eje menor)
        if (!(px > 0)) return;
        const renderer = room.renderer || {};
        const square = !!renderer.squarePlayers;
        const stroke = Math.max(0, (renderer.discLineWidth != null ? renderer.discLineWidth : 4) - 2);
        const players = state.players || [];
        const myTeam = teamOf(players.find((p) => p.id === room.currentPlayerId));
        for (const disc of discs) {
          if (!disc || disc.playerId == null || !withAvatar.has(disc.playerId)) continue;
          const pl = players.find((p) => p.id === disc.playerId);
          const teamId = teamOf(pl);
          if (teamId !== 1 && teamId !== 2) continue;
          if (!showsTeam(s, teamId, myTeam)) continue;
          if (disc.radius * px <= 3) continue;
          const p = toScreen(disc.pos.x, disc.pos.y);
          if (!p) continue;
          ctx.save();
          ctx.transform(a, b, c, d, p.x, p.y);
          drawTeamMark(ctx, s, teamColorsFor(s, teamId, state.teamColors, renderer.showTeamColors), disc.radius, stroke, px, square, !!(pl && pl.isKicking));
          ctx.restore();
        }
      })
    );
  }

  // --- Panel /avatarsync: el color del equipo, con vista previa ---
  let panel = null;
  function closePanel() {
    if (!panel) return;
    const p = panel;
    panel = null;
    panelLive = null;
    p.dispose();
  }
  function openPanel() {
    const doc = globalThis.document;
    if (!doc || !doc.body) return notice("Este cliente no permite abrir el panel: cambiá el estilo en Configuración → Plugins → AvatarSync.");
    if (panel) return panel.focus();
    const values = {};
    for (const name of Object.keys(STYLE_DEFAULTS)) values[name] = styleValue(name);
    panelLive = values;

    const el = (tag, css, text) => {
      const e = doc.createElement(tag);
      if (css) e.style.cssText = css;
      if (text != null) e.textContent = text;
      return e;
    };
    const root = el("div", "position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.5);font:13px 'Open Sans',Arial,sans-serif;color:#e9edf0");
    const box = el("div", "width:min(420px,92vw);max-height:92vh;overflow:auto;box-sizing:border-box;background:#1d2429;border:1px solid rgba(255,255,255,.14);border-radius:8px;box-shadow:0 12px 40px rgba(0,0,0,.55);padding:16px 18px 14px");
    root.appendChild(box);
    // Lo que se hace en el panel no llega al juego (teclas, clics, rueda).
    for (const type of ["keydown", "keyup", "keypress", "mousedown", "mouseup", "click", "wheel", "contextmenu"]) {
      root.addEventListener(type, (e) => {
        e.stopPropagation();
        if (type === "keydown" && e.key === "Escape") closePanel();
      });
    }
    root.addEventListener("mousedown", (e) => {
      if (e.target === root) closePanel();
    });

    const head = el("div", "display:flex;align-items:center;justify-content:space-between;margin-bottom:10px");
    head.appendChild(el("div", "font-size:15px;font-weight:700", "Color del equipo"));
    const x = el("button", "background:none;border:none;color:#aab4bb;font-size:20px;line-height:1;cursor:pointer;padding:0 2px", "×");
    x.title = "Cerrar (Esc)";
    x.onclick = closePanel;
    head.appendChild(x);
    box.appendChild(head);

    // Vista previa: un jugador rojo y uno azul con tu avatar.
    const W = 320, H = 116;
    const canvas = el("canvas", "display:block;width:100%;max-width:" + W + "px;height:auto;margin:0 auto 6px;border-radius:6px");
    const dpr = Math.max(1, globalThis.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    box.appendChild(canvas);
    const hint = el("div", "font-size:12px;color:#9aa6ad;text-align:center;margin-bottom:12px;min-height:16px");
    box.appendChild(hint);
    let picture = null;
    let disposed = false;
    app.getMyAvatar().then(async (blob) => {
      if (!blob || disposed) {
        if (!disposed) hint.textContent = "Sin avatar: elegilo en Configuración → Misc → Avatar.";
        return;
      }
      try {
        picture = await createImageBitmap(blob);
        if (disposed) picture.close();
        else drawPreview();
      } catch (_) {
        hint.textContent = "No pude mostrar tu avatar en la vista previa.";
      }
    }).catch(() => {});
    // En la vista previa, tu equipo es en el que jugás ahora; si no jugás, el rojo.
    function previewTeam() {
      const st = app.room && app.room.state;
      const me = st && st.players && app.room && st.players.find((p) => p.id === app.room.currentPlayerId);
      const t = teamOf(me);
      return t === 2 ? 2 : 1;
    }
    function drawPreview() {
      const ctx = canvas.getContext("2d");
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = "#718c5a";
      ctx.fillRect(0, 0, W, H);
      const s = readStyle((name) => values[name]);
      const room = app.room;
      const roomColors = room && room.state && room.state.teamColors;
      const renderer = (room && room.renderer) || {};
      const square = !!renderer.squarePlayers;
      const stroke = Math.max(0, (renderer.discLineWidth != null ? renderer.discLineWidth : 4) - 2);
      const R = 15, px = 2.5;
      const myTeam = previewTeam();
      [[1, W * 0.3, "Rojo"], [2, W * 0.7, "Azul"]].forEach(([teamId, cx, label]) => {
        if (s.style !== "ninguno" && s.showOn !== "todos") label += teamId === myTeam ? " · tu equipo" : " · rival";
        const cy = H / 2 - 6;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(px, px);
        // El disco como lo dibuja el juego: el avatar (o el uniforme si no tenés) y su contorno.
        ctx.save();
        ctx.beginPath();
        shape(ctx, 0, 0, R, square);
        ctx.clip();
        if (picture) ctx.drawImage(picture, -R, -R, 2 * R, 2 * R);
        else fillUniform(ctx, 0, 0, R, teamColorsFor({ red: null, blue: null }, teamId, roomColors, renderer.showTeamColors));
        ctx.restore();
        outline(ctx, 0, 0, R, square, stroke, "#000000");
        if (picture && showsTeam(s, teamId, myTeam)) drawTeamMark(ctx, s, teamColorsFor(s, teamId, roomColors, renderer.showTeamColors), R, stroke, px, square, false);
        ctx.restore();
        ctx.fillStyle = "rgba(255,255,255,.85)";
        ctx.font = "12px 'Open Sans',Arial,sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(label, cx, H - 8);
      });
    }

    const controls = el("div", "");
    box.appendChild(controls);
    const rowCss = "display:flex;align-items:center;gap:10px;margin:8px 0";
    const labelCss = "flex:0 0 92px;color:#c9d2d8";
    const inputCss = "background:#11171b;color:#e9edf0;border:1px solid rgba(255,255,255,.18);border-radius:4px;padding:4px 6px;font:inherit";
    // Cambia un valor: al momento en la vista previa y la cancha; se guarda con `save`.
    function change(name, value, save) {
      values[name] = value;
      drawPreview();
      if (save) setStyleValue(name, value);
    }
    function row(label) {
      const r = el("div", rowCss);
      r.appendChild(el("span", labelCss, label));
      controls.appendChild(r);
      return r;
    }
    function slider(label, name, min) {
      const r = row(label);
      const input = el("input", "flex:1;accent-color:#5689e5;min-width:0");
      input.type = "range";
      input.min = String(min);
      input.max = "100";
      input.step = "5";
      input.value = String(Math.round(pct(values[name], STYLE_DEFAULTS[name], min) * 100));
      const out = el("span", "flex:0 0 40px;text-align:right;color:#c9d2d8", input.value + " %");
      input.oninput = () => {
        out.textContent = input.value + " %";
        change(name, Number(input.value), false);
      };
      input.onchange = () => change(name, Number(input.value), true);
      r.appendChild(input);
      r.appendChild(out);
    }
    function teamColor(label, name, teamId) {
      const r = row(label);
      const current = customColor(values[name]);
      const uniform = el("label", "display:flex;align-items:center;gap:5px;cursor:pointer;color:#c9d2d8");
      const check = el("input", "margin:0;accent-color:#5689e5");
      check.type = "checkbox";
      check.checked = current == null;
      uniform.appendChild(check);
      uniform.appendChild(doc.createTextNode("Uniforme de la sala"));
      const picker = el("input", "width:44px;height:26px;padding:0 2px;border:1px solid rgba(255,255,255,.18);border-radius:4px;background:#11171b;cursor:pointer");
      picker.type = "color";
      const room = app.room;
      const fallback = teamColorsFor({ red: null, blue: null }, teamId, room && room.state && room.state.teamColors, true).inner[0];
      picker.value = hex(current != null ? current : fallback);
      picker.disabled = check.checked;
      picker.style.opacity = check.checked ? "0.35" : "1";
      check.onchange = () => {
        picker.disabled = check.checked;
        picker.style.opacity = check.checked ? "0.35" : "1";
        change(name, check.checked ? -1 : parseInt(picker.value.slice(1), 16), true);
      };
      picker.oninput = () => change(name, parseInt(picker.value.slice(1), 16), false);
      picker.onchange = () => change(name, parseInt(picker.value.slice(1), 16), true);
      r.appendChild(uniform);
      r.appendChild(el("span", "flex:1"));
      r.appendChild(picker);
    }
    function renderControls() {
      controls.textContent = "";
      const s = readStyle((name) => values[name]);
      const r = row("Estilo");
      const select = el("select", inputCss + ";flex:1");
      for (const st of TEAM_STYLES) {
        const opt = el("option", "", STYLE_LABELS[st]);
        opt.value = st;
        select.appendChild(opt);
      }
      select.value = s.style;
      select.onchange = () => {
        change("Team style", select.value, true);
        renderControls();
      };
      r.appendChild(select);
      if (s.style === "ninguno") {
        controls.appendChild(el("div", "color:#9aa6ad;margin:6px 0 2px", "Solo el avatar, sin el color del equipo."));
        return select;
      }
      const r2 = row("Mostrar en");
      const who = el("select", inputCss + ";flex:1");
      for (const k of SHOW_ON) {
        const opt = el("option", "", SHOW_LABELS[k]);
        opt.value = k;
        who.appendChild(opt);
      }
      who.value = s.showOn;
      who.onchange = () => change("Show on", who.value, true);
      r2.appendChild(who);
      teamColor("Rojo", "Red color", 1);
      teamColor("Azul", "Blue color", 2);
      if (s.style === "anillo") {
        slider("Grosor", "Ring width", 10);
        slider("Opacidad", "Ring opacity", 10);
      } else if (s.style === "borde") {
        slider("Grosor", "Border width", 5);
        slider("Opacidad", "Border opacity", 10);
      } else {
        slider("Intensidad", "Tint strength", 10);
        slider("Alcance", "Tint reach", 10);
      }
      return select;
    }
    const firstControl = renderControls();

    const foot = el("div", "display:flex;justify-content:space-between;align-items:center;margin-top:14px");
    const button = (text, primary) =>
      el("button", "font:inherit;cursor:pointer;border-radius:4px;padding:5px 14px;border:1px solid " + (primary ? "#5689e5;background:#5689e5;color:#fff" : "rgba(255,255,255,.2);background:transparent;color:#c9d2d8"), text);
    const reset = button("Restablecer", false);
    reset.title = "Vuelve a los valores de fábrica (tinte en todos, uniforme de la sala)";
    reset.onclick = () => {
      for (const name of Object.keys(STYLE_DEFAULTS)) {
        if (!sameValue(values[name], STYLE_DEFAULTS[name])) change(name, STYLE_DEFAULTS[name], true);
      }
      drawPreview();
      renderControls();
    };
    const done = button("Listo", true);
    done.onclick = closePanel;
    foot.appendChild(reset);
    foot.appendChild(done);
    box.appendChild(foot);

    doc.body.appendChild(root);
    drawPreview();
    try { firstControl.focus(); } catch (_) {}
    panel = {
      focus: () => { try { firstControl.focus(); } catch (_) {} },
      dispose: () => {
        disposed = true;
        if (picture) picture.close();
        root.remove();
      },
    };
  }
  removers.push(closePanel);

  // --- Comando de chat ---
  const HELP = "Uso: /avatarsync (color del equipo sobre los avatares) | /avatarsync sync (sincroniza ahora) | /avatarsync status | /avatarsync clear (quita tu avatar del servidor) | /avatarsync token. Tu avatar se elige en Configuración → Misc → Avatar.";
  removers.push(
    app.addChatCommand(
      "avatarsync",
      (args) => {
        const low = norm((Array.isArray(args) ? args : String(args || "").split(/\s+/)).join(" ")).toLowerCase();
        if (low === "") {
          openPanel();
        } else if (low === "sync") {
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
      { description: "Avatares: /avatarsync abre el color del equipo; /avatarsync sync, status, clear, token." }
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
