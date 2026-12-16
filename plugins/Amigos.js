// Amigos: agregá amigos por su auth y mirá cuándo están conectados y en qué sala están.
//
// Funciona entre jugadores de node-haxball-client que usan este plugin, a través de un servidor de
// presencia: https://github.com/fedro47/amigos-haxball-server (cualquiera puede hostear uno y
// cambiarlo en la opción "servidor").
// Probás quién sos firmando un desafío con tu auth key de Haxball: la clave nunca sale de tu
// computadora, solo la firma. Agregar a alguien le manda una solicitud: son amigos cuando la acepta.
// Los amigos ven si estás conectado, en qué sala, tu nombre y tu avatar (el de Ajustes → Misc).
//
// Con la API v4 del cliente (app.getMyPlayer, app.signWithAuth) el cliente firma y el plugin nunca ve
// la clave. En clientes anteriores (2.1.0, API v3) el plugin lee el auth de los datos del jugador y
// firma él mismo, así funciona con la versión publicada del cliente.

// El servidor que usa todo el mundo (la versión para Cloudflare de amigos-haxball-server).
const DEFAULT_SERVER = "wss://amigos-haxball.fedro.workers.dev";
// El valor por defecto de versiones anteriores: quien lo tenga guardado pasa al servidor publicado.
const OLD_DEFAULT_SERVER = "ws://localhost:8787";

let onRoomEvent = null; // la parte del cliente lo define mientras corre: parte de la sala → cliente

module.exports = function (API) {
  const { Plugin, VariableType } = API;
  Object.setPrototypeOf(this, Plugin.prototype);
  Plugin.call(this, "Amigos", false, {
    version: "1.8",
    author: "fedro47",
    description: `Agregá amigos por su auth y mirá cuándo están conectados, en qué sala y con qué avatar, con un botón para unirte a su sala. Mandales mensajes privados desde el panel o con /md en el chat.
Agregar a alguien le manda una solicitud que tiene que aceptar. Desde tu sala podés invitar a un amigo conectado.
Funciona entre jugadores de este cliente que tengan este plugin y usen el mismo servidor.
Abrí la lista con el botón "Amigos" o con la tecla F6.`,
  });

  this.defineVariable({
    name: "servidor",
    description: "Servidor de presencia (ws:// o wss://). Todos tienen que usar el mismo; dejalo vacío para usar el de siempre.",
    type: VariableType.String,
    value: DEFAULT_SERVER,
    range: { max: 200 },
  });
  this.defineVariable({
    name: "compartirSala",
    description: "Mostrarles a tus amigos la sala en la que estás. Apagado: solo ven que estás conectado.",
    type: VariableType.Boolean,
    value: true,
  });
  this.defineVariable({
    name: "compartirAvatar",
    description: "Mostrarles a tus amigos tu avatar (el que elegís en Ajustes → Misc).",
    type: VariableType.Boolean,
    value: true,
  });
  this.defineVariable({
    name: "aparecerEnSala",
    description: "Que los jugadores de tu misma sala que tienen este plugin te vean en \"En tu sala\" para agregarte (necesita compartirSala).",
    type: VariableType.Boolean,
    value: true,
  });
  // Cada aviso se puede apagar por separado.
  const aviso = (name, description) => this.defineVariable({ name, description, type: VariableType.Boolean, value: true });
  aviso("avisarConexion", "Avisar cuando un amigo se conecta.");
  aviso("avisarSala", "Avisar cuando un amigo entra a una sala.");
  aviso("avisarSolicitudes", "Avisar cuando te mandan una solicitud o te aceptan una.");
  aviso("avisarInvitaciones", "Avisar cuando un amigo te invita a su sala (la invitación aparece igual en el panel).");
  aviso("avisarMensajes", "Mostrar los mensajes privados en el chat de la sala (o arriba si no estás en una).");
  this.defineVariable({
    name: "teclas",
    description: "Teclas que abren o cierran la lista de amigos.",
    type: VariableType.Keys,
    value: ["F6"],
  });

  // Los jugadores que entran o salen cambian la cantidad que ven tus amigos.
  this.onPlayerJoin = () => onRoomEvent?.();
  this.onPlayerLeave = () => onRoomEvent?.();
  this.onRoomPropertiesChange = () => onRoomEvent?.();
};

module.exports.client = function (app) {
  if (!(app.version >= 2)) {
    app.notice?.("Amigos: este plugin necesita una versión más nueva del cliente.");
    return;
  }

  // ── Identidad ──────────────────────────────────────────────────────────────
  const b64url = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  const readPlayerData = () => {
    try {
      return JSON.parse(localStorage.getItem("playerData")) || {};
    } catch {
      return {};
    }
  };
  const parseKey = (key) => {
    const p = typeof key === "string" ? key.split(".") : [];
    return p.length === 4 && p[0] === "idkey" && p.slice(1).every((v) => /^[A-Za-z0-9_-]+$/.test(v)) ? { x: p[1], y: p[2], d: p[3] } : null;
  };
  // { name, auth } del jugador; auth es la parte pública de su clave (null si todavía no tiene).
  function me() {
    if (typeof app.getMyPlayer === "function") return app.getMyPlayer();
    const data = readPlayerData();
    return { name: data.name ?? null, flag: data.geo?.flag ?? null, auth: parseKey(data.authKey)?.x ?? null };
  }
  // Firma `data` con el auth: { x, y, signature }. Sin clave todavía: error NO_AUTH.
  async function signAuth(data) {
    if (typeof app.signWithAuth === "function") return app.signWithAuth(data);
    const key = parseKey(readPlayerData().authKey);
    if (!key) throw Object.assign(new Error("Todavía no tenés auth"), { code: "NO_AUTH" });
    const privateKey = await crypto.subtle.importKey("jwk", { kty: "EC", crv: "P-256", x: key.x, y: key.y, d: key.d, ext: true, key_ops: ["sign"] },
      { name: "ECDSA", namedCurve: "P-256" }, false, ["sign"]);
    const signature = await crypto.subtle.sign({ name: "ECDSA", hash: { name: "SHA-256" } }, privateKey, new TextEncoder().encode(data));
    return { auth: key.x, x: key.x, y: key.y, signature: b64url(new Uint8Array(signature)) };
  }
  const getMyAvatar = () => (typeof app.getMyAvatar === "function" ? app.getMyAvatar() : Promise.resolve(null));

  // Portapapeles: el de NW.js si está (anda siempre), si no el del navegador.
  async function readClipboard() {
    try {
      const text = globalThis.nw?.Clipboard?.get().get("text");
      if (typeof text === "string") return text;
    } catch {
      // sin NW.js
    }
    try {
      return await navigator.clipboard.readText();
    } catch {
      return "";
    }
  }
  async function writeClipboard(text) {
    try {
      if (globalThis.nw?.Clipboard) {
        globalThis.nw.Clipboard.get().set(String(text), "text");
        return;
      }
    } catch {
      // sin NW.js
    }
    await navigator.clipboard?.writeText(String(text));
  }

  const SCREENS = {
    roomList: "Buscando sala", createRoom: "Creando una sala", joining: "Entrando a una sala",
    sandbox: "En el sandbox", replay: "Viendo una repetición", nickname: "En el menú", game: "En una sala",
  };
  const AUTH = /^[A-Za-z0-9_-]{43}$/;
  const MAX_AVATAR = 10 * 1024 * 1024; // igual que en el servidor (y que el cliente para el avatar)

  // ── Amigos guardados ───────────────────────────────────────────────────────
  // La lista que agregaste (con el nombre que le pusiste) se guarda acá; el servidor sabe cuáles
  // la aceptaron.
  const STORE_KEY = "hbclient.friends";
  const LAYOUT_KEY = "hbclient.friends.layout";
  let store = { friends: [] }; // friends: [{ auth, alias }]
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY));
    if (Array.isArray(saved?.friends)) store.friends = saved.friends.filter((f) => AUTH.test(f?.auth));
  } catch {
    // todavía no hay nada guardado
  }
  const saveStore = () => localStorage.setItem(STORE_KEY, JSON.stringify(store));
  const friendAuths = () => store.friends.map((f) => f.auth);
  const findFriend = (auth) => store.friends.find((f) => f.auth === auth);

  // Lo que dice el servidor (null hasta la primera respuesta):
  // friends: auth → { name, avatar, online, lastSeen } (aceptaron), incoming: auth → { name, avatar },
  // outgoing: Set de auths que todavía no aceptaron.
  let relations = null;
  // auth → { name, avatar, status } de los amigos conectados.
  const presence = new Map();
  let connState = "connecting";

  // ── Conexión ───────────────────────────────────────────────────────────────
  let ws = null;
  let stopped = false;
  let retryTimer = null;
  let retryMs = 2000;
  let welcomed = false;
  let serverAvatar = null; // hash del avatar que el servidor tiene tuyo
  let lastJoinId = null; // id de la sala a la que se está entrando (beforeJoin)
  let lastName = null;
  let noAuth = false; // el jugador todavía no tiene auth (se crea al entrar a una sala por primera vez)
  let elsewhere = false; // el mismo auth se conectó desde otra ventana: esta no reintenta sola
  let lastHeard = 0; // cuándo llegó el último mensaje (para notar una conexión que se cortó sin avisar)

  const serverUrl = () => {
    const url = String(app.variables.servidor || "").trim();
    return !url || url === OLD_DEFAULT_SERVER ? DEFAULT_SERVER : url;
  };
  const httpBase = () => serverUrl().replace(/^ws(s?):\/\//i, "http$1://").replace(/\/+$/, "");
  const avatarUrl = (auth, hash) => (hash ? `${httpBase()}/avatar/${auth}?v=${encodeURIComponent(hash)}` : null);

  const send = (msg) => {
    if (welcomed && ws?.readyState === WebSocket.OPEN) ws.send(JSON.stringify(msg));
  };

  function roomIdOf(room) {
    const link = typeof room?.link === "string" ? room.link : "";
    const match = /[?&]c=([A-Za-z0-9_-]+)/.exec(link);
    return match ? match[1] : (room && !room.isHost ? lastJoinId : null);
  }

  function myStatus() {
    const room = app.room;
    const screen = app.screen;
    if (!room || !app.variables.compartirSala) return { screen: room ? "game" : screen, room: null };
    if (screen === "sandbox") return { screen, room: null };
    const id = roomIdOf(room);
    const listed = id ? app.getRoomList().find((r) => r.id === id) : null;
    return {
      screen: "game",
      room: {
        name: room.name ?? listed?.data?.name ?? null,
        id,
        password: (room.password != null && room.password !== "") || !!listed?.data?.password,
        players: Array.isArray(room.players) ? room.players.length : null,
        maxPlayers: Number.isFinite(listed?.data?.maxPlayers) ? listed.data.maxPlayers : null,
        host: !!room.isHost,
      },
      visible: !!app.variables.aparecerEnSala,
    };
  }

  let lastSentStatus = "";
  let statusTimer = null;
  function sendStatus() {
    clearTimeout(statusTimer);
    statusTimer = setTimeout(() => {
      const status = myStatus();
      const json = JSON.stringify(status);
      if (json === lastSentStatus) return;
      lastSentStatus = json;
      send({ t: "status", status });
    }, 300);
  }

  // Sube tu avatar si el servidor no tiene el mismo (o lo borra si no tenés o no querés compartirlo).
  let avatarJob = 0;
  async function syncAvatar() {
    if (!welcomed) return;
    const job = ++avatarJob;
    let blob = null;
    if (app.variables.compartirAvatar) {
      try {
        blob = await getMyAvatar();
      } catch {
        blob = null;
      }
    }
    if (job !== avatarJob || !welcomed) return;
    if (!blob || blob.size > MAX_AVATAR) {
      if (blob) console.warn("Amigos: tu avatar pesa más de 10 MB, no se comparte");
      if (serverAvatar) {
        send({ t: "avatarClear" });
        serverAvatar = null;
      }
      return;
    }
    const bytes = new Uint8Array(await blob.arrayBuffer());
    const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
    const hash = b64url(digest).slice(0, 16);
    if (job !== avatarJob || !welcomed || hash === serverAvatar) return;
    // Se sube por HTTP con un permiso de un uso que da el servidor (por WebSocket no entran 2 MB).
    pendingUpload = { bytes, hash, job };
    send({ t: "avatarUpload" });
  }

  let pendingUpload = null;
  async function uploadAvatar(ticket) {
    const upload = pendingUpload;
    pendingUpload = null;
    const auth = me().auth;
    if (!upload || upload.job !== avatarJob || !auth) return;
    try {
      const res = await fetch(`${httpBase()}/avatar/${auth}?ticket=${encodeURIComponent(ticket)}`, { method: "PUT", body: upload.bytes });
      if (res.ok) {
        serverAvatar = upload.hash;
        render();
      } else {
        console.warn("Amigos: el servidor no aceptó el avatar:", res.status);
      }
    } catch (e) {
      console.warn("Amigos: no se pudo subir el avatar", e);
    }
  }

  function connect() {
    if (stopped) return;
    const url = serverUrl();
    if (!/^wss?:\/\/[^\s/]+/i.test(url)) {
      connState = "badUrl";
      render();
      return;
    }
    connState = "connecting";
    welcomed = false;
    render();
    let socket;
    try {
      socket = new WebSocket(url);
    } catch (e) {
      console.error("Amigos: dirección de servidor inválida", e);
      connState = "badUrl";
      render();
      return;
    }
    ws = socket;
    elsewhere = false;
    lastHeard = Date.now();
    socket.onmessage = async (event) => {
      if (ws !== socket || typeof event.data !== "string") return;
      lastHeard = Date.now();
      let msg;
      try {
        msg = JSON.parse(event.data);
      } catch {
        return;
      }
      switch (msg.t) {
        case "challenge": {
          let signed;
          try {
            signed = await signAuth("hbfriends:" + msg.nonce);
          } catch (e) {
            if (e?.code !== "NO_AUTH") console.error("Amigos: no se pudo firmar con el auth", e);
            noAuth = e?.code === "NO_AUTH";
            socket.close();
            return;
          }
          if (ws !== socket || socket.readyState !== WebSocket.OPEN) return;
          const status = myStatus();
          lastSentStatus = JSON.stringify(status);
          socket.send(JSON.stringify({
            t: "hello", x: signed.x, y: signed.y, signature: signed.signature,
            name: me().name || "?", friends: friendAuths(), status,
          }));
          break;
        }
        case "welcome":
          welcomed = true;
          noAuth = false;
          retryMs = 2000;
          connState = "connected";
          serverAvatar = msg.avatar ?? null;
          lastName = me().name;
          // El estado pudo cambiar mientras se firmaba.
          sendStatus();
          syncAvatar();
          render();
          break;
        case "relations":
          onRelations(msg);
          break;
        case "avatarTicket":
          if (typeof msg.ticket === "string") uploadAvatar(msg.ticket);
          break;
        case "presence":
          onPresence(msg);
          break;
        case "unfriended":
          if (AUTH.test(msg.auth)) forget(msg.auth);
          break;
        case "invite":
          onInvite(msg);
          break;
        case "dm":
          onDm(msg);
          break;
        case "roomMates":
          onRoomMates(msg);
          break;
        case "dmSent":
        case "dmFailed":
          onDmAck(msg, msg.t === "dmSent");
          break;
        case "error":
          console.warn("Amigos: error del servidor:", msg.message);
          break;
      }
    };
    socket.onclose = (event) => lost(socket, event.code);
    socket.onerror = () => {}; // después viene onclose
  }

  // La conexión se cortó (o se la da por cortada): reintenta, salvo que el mismo auth esté conectado
  // en otra ventana (si no, las dos se echarían una a la otra para siempre).
  function lost(socket, code) {
    if (ws !== socket) return;
    ws = null;
    welcomed = false;
    presence.clear();
    if (relations) for (const f of relations.friends.values()) f.online = false;
    if (stopped) return;
    elsewhere = code === 4000;
    failPending();
    connState = noAuth ? "noAuth" : elsewhere ? "elsewhere" : "disconnected";
    render();
    if (!elsewhere) scheduleRetry();
  }

  // Un ping cada 30 s: así el servidor sabe que seguís y vos notás si la conexión murió sin avisar
  // (la compu se suspendió, se cayó el wifi).
  const keepAlive = setInterval(() => {
    if (!ws || ws.readyState !== WebSocket.OPEN) return;
    if (Date.now() - lastHeard > 75000) {
      const dead = ws;
      lost(dead, 1006);
      dead.close();
      return;
    }
    ws.send(JSON.stringify({ t: "ping" }));
  }, 30000);

  // En el celular la app se suspende en segundo plano y la conexión se corta: al volver (o al volver
  // la red) se reconecta enseguida, sin esperar el próximo reintento (que puede ser de un minuto).
  function wakeUp() {
    if (stopped || document.visibilityState === "hidden") return;
    if (!ws && !elsewhere && connState !== "badUrl") {
      clearTimeout(retryTimer);
      retryMs = 2000;
      connect();
    } else if (ws?.readyState === WebSocket.OPEN && Date.now() - lastHeard > 20000) {
      ws.send(JSON.stringify({ t: "ping" })); // si no contesta, el control de cada 30 s la da por muerta
    }
  }
  document.addEventListener("visibilitychange", wakeUp);
  window.addEventListener("online", wakeUp);
  window.addEventListener("focus", wakeUp);

  function scheduleRetry() {
    clearTimeout(retryTimer);
    if (stopped) return;
    retryTimer = setTimeout(connect, retryMs);
    retryMs = Math.min(retryMs * 2, 60000);
  }

  function reconnect() {
    const old = ws;
    ws = null;
    old?.close();
    clearTimeout(retryTimer);
    retryMs = 2000;
    presence.clear();
    relations = null;
    serverIncoming = serverOutgoing = null;
    connect();
  }

  const text = (v) => String(v ?? "?").slice(0, 25);

  // Lo último que dijo el servidor (el panel cambia `relations` por adelantado al agregar o quitar):
  // los avisos comparan contra esto, no contra lo que el panel supuso.
  let serverIncoming = null;
  let serverOutgoing = null;
  // Los que quitaste hace poco: si te tenían agregado vuelven a ser una solicitud, pero eso no es
  // una solicitud nueva que haya que avisar.
  const justRemoved = new Map(); // auth → hasta cuándo

  function onRelations(msg) {
    const first = serverIncoming === null;
    relations = {
      friends: new Map((msg.friends ?? []).filter((f) => AUTH.test(f?.auth)).map((f) => [f.auth, {
        name: text(f.name), avatar: f.avatar ?? null, online: !!f.online, lastSeen: f.lastSeen ?? null,
      }])),
      incoming: new Map((msg.incoming ?? []).filter((r) => AUTH.test(r?.auth)).map((r) => [r.auth, { name: text(r.name), avatar: r.avatar ?? null }])),
      outgoing: new Set((msg.outgoing ?? []).filter((a) => AUTH.test(a))),
    };
    if (app.variables.avisarSolicitudes && !first) {
      const now = Date.now();
      for (const [auth, r] of relations.incoming) {
        if (serverIncoming.has(auth) || (justRemoved.get(auth) ?? 0) > now) continue;
        app.toast(`${r.name} te mandó una solicitud de amistad`, { duration: 4000 });
      }
      // Alguien aceptó una solicitud tuya que el servidor ya tenía como enviada.
      for (const auth of relations.friends.keys()) {
        if (serverOutgoing.has(auth)) app.toast(`${displayName(auth)} aceptó tu solicitud`, { duration: 4000 });
      }
    }
    serverIncoming = new Set(relations.incoming.keys());
    serverOutgoing = new Set(relations.outgoing);
    for (const auth of [...presence.keys()]) if (!relations.friends.has(auth)) presence.delete(auth);
    render();
  }

  function onPresence(msg) {
    if (!AUTH.test(msg.auth)) return;
    const before = presence.get(msg.auth);
    const friend = relations?.friends.get(msg.auth);
    if (friend) {
      friend.online = !!msg.online;
      friend.name = text(msg.name);
      friend.avatar = msg.avatar ?? null;
      if (!msg.online) friend.lastSeen = Date.now();
    }
    if (!msg.online) {
      presence.delete(msg.auth);
      render();
      return;
    }
    const now = { name: text(msg.name), avatar: msg.avatar ?? null, status: msg.status || {} };
    presence.set(msg.auth, now);
    if (relations && relations.friends.has(msg.auth)) {
      const name = displayName(msg.auth);
      const roomName = now.status.room?.name;
      const { avisarConexion, avisarSala } = app.variables;
      if (!before) {
        if (roomName && avisarSala) app.toast(`${name} está en ${roomName}`, { duration: 3500 });
        else if (avisarConexion) app.toast(`${name} se conectó`, { duration: 3500 });
      } else if (roomName && roomName !== before.status.room?.name && avisarSala) {
        app.toast(`${name} entró a ${roomName}`, { duration: 3500 });
      }
    }
    render();
  }

  // ── Acciones de la lista ───────────────────────────────────────────────────
  // El auth de un texto pegado: el texto entero, o el auth que haya adentro ("mi auth es ...").
  function authIn(text) {
    const t = String(text || "").trim();
    if (AUTH.test(t)) return t;
    const found = t.match(/(?:^|[^A-Za-z0-9_-])([A-Za-z0-9_-]{43})(?![A-Za-z0-9_-])/);
    return found ? found[1] : t;
  }

  function addFriend(auth, alias = "") {
    auth = authIn(auth);
    if (!AUTH.test(auth)) return "Ese auth no es válido (tiene que tener 43 caracteres).";
    if (auth === me().auth) return "Ese es tu propio auth.";
    const existing = findFriend(auth);
    if (existing) {
      if (!alias) return relations?.friends.has(auth) ? "Ya es tu amigo." : "Ya le mandaste una solicitud.";
      existing.alias = alias.slice(0, 25);
    } else {
      store.friends.push({ auth, alias: String(alias || "").slice(0, 25) });
      // Hasta que responda el servidor: aceptada si te había mandado solicitud, si no enviada.
      if (relations) {
        const req = relations.incoming.get(auth);
        relations.incoming.delete(auth);
        if (req) relations.friends.set(auth, { name: req.name, avatar: req.avatar, online: false, lastSeen: null });
        else relations.outgoing.add(auth);
      }
    }
    saveStore();
    send({ t: "friends", friends: friendAuths() });
    render();
    return null;
  }

  function removeFriend(auth) {
    justRemoved.set(auth, Date.now() + 15000);
    store.friends = store.friends.filter((f) => f.auth !== auth);
    presence.delete(auth);
    relations?.friends.delete(auth);
    relations?.outgoing.delete(auth);
    saveStore();
    send({ t: "friends", friends: friendAuths() });
    render();
  }

  // Un amigo te quitó: sale también de tu lista (si no, quedaría como una solicitud tuya).
  function forget(auth) {
    store.friends = store.friends.filter((f) => f.auth !== auth);
    presence.delete(auth);
    relations?.friends.delete(auth);
    relations?.outgoing.delete(auth);
    if (confirmingRemove === auth) confirmingRemove = null;
    if (renaming === auth) renaming = null;
    if (openChat === auth) openChat = null;
    delete chats[auth];
    delete unread[auth];
    saveChats();
    saveStore();
    render();
  }

  // Unirse a una sala aunque ya estés en otra: primero salís de la tuya (los clientes hasta 2.1.0
  // no se mueven de sala si no).
  let joinTimer = null;
  function joinRoom(roomId) {
    if (!roomId) return;
    clearTimeout(joinTimer);
    invites.forEach((inv, from) => { if (inv.room.id === roomId) invites.delete(from); });
    confirmingJoin = null;
    if (app.room && typeof app.navigate === "function") {
      app.navigate("roomList");
      joinTimer = setTimeout(() => app.joinRoom(roomId), 300);
    } else {
      app.joinRoom(roomId);
    }
    render();
  }
  // Si sos el host, irte cierra tu sala: el botón pide confirmación primero.
  let confirmingJoin = null; // auth del amigo (o "inv:" + auth de la invitación) que pidió confirmar
  function joinButton(key, roomId, label = "Unirse") {
    // Se decide al tocarlo (no al dibujarlo): pudiste haber creado tu sala después.
    if (!(app.room?.isHost && confirmingJoin === key)) {
      return button(label, () => {
        if (app.room?.isHost) {
          confirmingJoin = key;
          render();
        } else {
          joinRoom(roomId);
        }
      }, "ok sm");
    }
    return el("span", { class: "hbf-row" },
      button("Cerrar mi sala", () => joinRoom(roomId), "no sm"),
      button("✕", () => { confirmingJoin = null; render(); }, "sm"));
  }

  // Invitaciones: from → { name, room, until }. Duran unos minutos.
  const invites = new Map();
  const INVITE_FOR = 5 * 60000;
  function onInvite(msg) {
    if (!AUTH.test(msg.from) || !relations?.friends.has(msg.from) || !msg.room?.id) return;
    invites.set(msg.from, { name: text(msg.name), room: msg.room, until: Date.now() + INVITE_FOR });
    const who = displayName(msg.from);
    const where = msg.room.name || "su sala";
    if (app.variables.avisarInvitaciones) {
      app.toast(`${who} te invita a ${where}`, { duration: 5000 });
      if (app.room) app.notice(`👥 ${who} te invita a ${where}: abrí Amigos para unirte`);
    }
    render();
  }
  const sentInvites = new Map(); // auth → hasta cuándo se muestra "Invitado"
  function invite(auth) {
    send({ t: "invite", to: auth });
    sentInvites.set(auth, Date.now() + 4000);
    render();
    setTimeout(render, 4100);
  }

  // ── Mensajes privados ──────────────────────────────────────────────────────
  // La conversación con cada amigo se guarda acá (los últimos 100 mensajes): auth → [{ out, text,
  // at, id, state }], con state "sending", "sent", "queued" (le llega cuando se conecte) o "failed".
  const CHATS_KEY = "hbclient.friends.chats";
  const MAX_HISTORY = 100;
  const MAX_DM = 300;
  let chats = {};
  let unread = {}; // auth → mensajes sin leer
  try {
    const saved = JSON.parse(localStorage.getItem(CHATS_KEY));
    if (saved?.chats && typeof saved.chats === "object") chats = saved.chats;
    if (saved?.unread && typeof saved.unread === "object") unread = saved.unread;
  } catch {
    // todavía no hay mensajes
  }
  const saveChats = () => {
    try {
      localStorage.setItem(CHATS_KEY, JSON.stringify({ chats, unread }));
    } catch {
      // sin lugar: se pierde el historial, los mensajes igual llegan
    }
  };
  const unreadTotal = () => Object.values(unread).reduce((a, b) => a + b, 0);
  let openChat = null; // auth de la conversación abierta en el panel
  let chatDraft = "";
  let lastFrom = null; // el último que te escribió (para /r)

  function pushMessage(auth, m) {
    const list = (chats[auth] ||= []);
    list.push(m);
    if (list.length > MAX_HISTORY) list.splice(0, list.length - MAX_HISTORY);
    saveChats();
  }

  // Manda un mensaje; devuelve un error para mostrar, o null.
  function sendDm(auth, text) {
    text = String(text || "").trim().slice(0, MAX_DM);
    if (!text) return "Escribí algo.";
    if (!relations?.friends.has(auth)) return "Solo les podés escribir a tus amigos.";
    const id = Math.random().toString(36).slice(2, 10);
    pushMessage(auth, { out: true, text, at: Date.now(), id, state: welcomed ? "sending" : "failed" });
    if (welcomed) send({ t: "dm", to: auth, text, id });
    render();
    return welcomed ? null : "Sin conexión: el mensaje no se mandó.";
  }

  function onDmAck(msg, ok) {
    const m = (chats[msg.to] || []).find((x) => x.id === msg.id);
    if (!m) return;
    m.state = ok ? (msg.queued ? "queued" : "sent") : "failed";
    saveChats();
    render();
  }

  function failPending() {
    let changed = false;
    for (const list of Object.values(chats)) {
      for (const m of list) {
        if (m.state === "sending") {
          m.state = "failed";
          changed = true;
        }
      }
    }
    if (changed) saveChats();
  }

  function onDm(msg) {
    if (!AUTH.test(msg.from) || typeof msg.text !== "string" || !msg.text.trim()) return;
    const text = msg.text.slice(0, MAX_DM);
    pushMessage(msg.from, { out: false, text, at: Number(msg.at) || Date.now() });
    lastFrom = msg.from;
    const reading = openChat === msg.from && !panel.hidden && !layout.min;
    if (!reading) {
      unread[msg.from] = (unread[msg.from] || 0) + 1;
      saveChats();
    }
    if (app.variables.avisarMensajes && !reading) {
      const line = `[MD] ${displayName(msg.from)}: ${text}`;
      if (app.room) app.notice(line);
      else app.toast(line, { duration: 5000 });
    }
    render();
  }

  function openChatWith(auth) {
    openChat = auth;
    chatDraft = "";
    delete unread[auth];
    saveChats();
    confirmingRemove = null;
    renaming = null;
    focusChat = true;
    if (panel.hidden) toggle();
    else render();
  }
  let focusChat = false;

  // El amigo al que se refiere un nombre escrito en el chat: su auth, o el nombre que le pusiste o
  // el que usa (alcanza con el principio). { auth } o { error }.
  function friendByName(query) {
    const q = String(query || "").trim().toLowerCase();
    if (!q) return { error: "Falta a quién: /md <amigo> <mensaje>" };
    const friends = store.friends.filter((f) => relations?.friends.has(f.auth));
    const names = (f) => [f.alias, liveName(f.auth), displayName(f.auth)].filter(Boolean).map((n) => n.toLowerCase());
    const exact = friends.filter((f) => f.auth.toLowerCase() === q || names(f).includes(q));
    const found = exact.length ? exact : friends.filter((f) => names(f).some((n) => n.startsWith(q)));
    if (found.length === 1) return { auth: found[0].auth };
    if (!found.length) return { error: `No tenés ningún amigo que se llame "${query}".` };
    return { error: `Hay varios: ${found.map((f) => displayName(f.auth)).join(", ")}. Escribí más del nombre.` };
  }

  function dmFromChat(auth, words) {
    const text = words.join(" ");
    const error = sendDm(auth, text);
    app.notice(error ? `Amigos: ${error}` : `[MD] Para ${displayName(auth)}: ${text.trim().slice(0, MAX_DM)}`);
  }

  function declineRequest(auth) {
    relations?.incoming.delete(auth);
    send({ t: "decline", from: auth });
    render();
  }

  function liveName(auth) {
    return presence.get(auth)?.name || relations?.friends.get(auth)?.name || relations?.incoming.get(auth)?.name || knownNames.get(auth) || null;
  }

  // ── En tu sala: los otros jugadores de tu sala que tienen el plugin ─────────
  let roomMates = []; // [{ auth, name, avatar }]
  const knownNames = new Map(); // auth → nombre, de los que viste en una sala (para la lista de enviadas)
  function onRoomMates(msg) {
    const mine = me().auth;
    roomMates = (Array.isArray(msg.players) ? msg.players : [])
      .filter((p) => AUTH.test(p?.auth) && p.auth !== mine)
      .map((p) => ({ auth: p.auth, name: text(p.name), avatar: typeof p.avatar === "string" ? p.avatar : null }));
    for (const p of roomMates) knownNames.set(p.auth, p.name);
    render();
  }
  let lastMatesAsk = 0;
  function askRoomMates(force = false) {
    if (!app.room || !welcomed || panel.hidden) return;
    if (!force && Date.now() - lastMatesAsk < 9000) return;
    lastMatesAsk = Date.now();
    send({ t: "roomMates" });
  }
  // El jugador de tu sala al que se refiere un nombre (para /agregaramigo nombre).
  function mateByName(query) {
    const q = String(query || "").trim().toLowerCase();
    if (!q) return null;
    const exact = roomMates.filter((p) => p.name.toLowerCase() === q);
    const found = exact.length ? exact : roomMates.filter((p) => p.name.toLowerCase().startsWith(q));
    return found.length === 1 ? found[0] : null;
  }

  function displayName(auth) {
    const alias = findFriend(auth)?.alias;
    const live = liveName(auth);
    const name = live && live !== "?" ? live : null;
    if (alias && name && alias !== name) return `${alias} (${name})`;
    return alias || name || auth.slice(0, 8) + "…";
  }

  function ago(ms) {
    if (!ms) return "";
    const s = Math.max(0, (Date.now() - ms) / 1000);
    if (s < 60) return "hace un momento";
    if (s < 3600) return `hace ${Math.floor(s / 60)} min`;
    if (s < 86400) return `hace ${Math.floor(s / 3600)} h`;
    const d = Math.floor(s / 86400);
    return d === 1 ? "ayer" : `hace ${d} días`;
  }

  // ── Estilos: usan las variables del tema, así siguen al tema elegido ───────
  const style = document.createElement("style");
  style.textContent = `
.hbf-panel { position: fixed; z-index: 9999; display: flex; flex-direction: column; box-sizing: border-box;
  background: var(--bg-primary, #1a2125); color: var(--text-primary, #fff);
  backdrop-filter: blur(var(--theme-blur, 0px)); border-radius: 6px; overflow: hidden;
  box-shadow: 0 8px 30px rgba(0,0,0,.55); font-family: "Open Sans", sans-serif; font-size: 13px; user-select: none; }
.hbf-panel[hidden] { display: none; }
.hbf-panel.hbf-dragging { opacity: .92; }
.hbf-head { display: flex; align-items: center; gap: 8px; padding: 8px 8px 6px 12px; cursor: move; flex: none; touch-action: none;
  background: var(--bg-header, #000); border-bottom: 3px solid var(--border-accent, #c13535); }
.hbf-title { font-size: 16px; font-weight: 700; white-space: nowrap; }
.hbf-badge { font-size: 11px; font-weight: 700; padding: 1px 7px; border-radius: 10px;
  background: var(--btn-success, #3a9933); color: var(--text-primary, #fff); }
.hbf-badge.req { background: var(--btn-danger, #c13535); }
.hbf-state { margin-left: auto; display: flex; align-items: center; gap: 5px; font-size: 11px; color: var(--text-secondary, #bfbfbf);
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; min-width: 0; }
.hbf-state i { width: 7px; height: 7px; border-radius: 50%; background: var(--text-muted, #888); flex: none; }
.hbf-state.ok i { background: var(--btn-success, #3a9933); }
.hbf-state.bad i { background: var(--btn-danger, #c13535); }
.hbf-icon { background: none; border: 0; color: var(--text-secondary, #bfbfbf); cursor: pointer; font-size: 15px; flex: none;
  width: 24px; height: 24px; border-radius: 4px; line-height: 1; padding: 0; }
.hbf-icon:hover { background: var(--bg-hover, #2f3c43); color: var(--text-primary, #fff); }
.hbf-panel.hbf-min .hbf-body, .hbf-panel.hbf-min .hbf-grip { display: none; }
.hbf-body { flex: 1; min-height: 0; overflow-y: auto; padding: 10px 12px 14px; display: flex; flex-direction: column; gap: 8px; user-select: text; }
/* Cada parte mide lo que mide: si no entran, se baja con la ruedita (no se achican ni se recortan). */
.hbf-body:not(.hbf-chatmode) > * { flex: none; }
.hbf-body::-webkit-scrollbar { width: 8px; }
.hbf-body::-webkit-scrollbar-thumb { background: var(--scrollbar-thumb, #445661); border-radius: 4px; }
.hbf-body::-webkit-scrollbar-thumb:hover { background: var(--scrollbar-thumb-hover, #59717f); }
.hbf-section { display: flex; align-items: center; gap: 6px; font-size: 11px; font-weight: 700; letter-spacing: .04em;
  text-transform: uppercase; color: var(--text-secondary, #bfbfbf); margin-top: 4px; }
.hbf-section::after { content: ""; flex: 1; height: 1px; background: var(--separator-color, gray); opacity: .35; }
.hbf-row { display: flex; gap: 6px; align-items: center; }
.hbf-panel input { flex: 1; min-width: 0; height: 30px; padding: 0 10px; box-sizing: border-box; border-radius: 5px;
  border: 1px solid var(--bg-secondary, #111619); background: var(--bg-secondary, #111619);
  color: var(--text-primary, #fff); font: inherit; }
.hbf-panel input:focus { outline: none; border-color: var(--border-input-focus, #244967); }
.hbf-panel input::placeholder { color: var(--text-muted, #888); }
.hbf-btn { height: 30px; padding: 0 12px; border: 0; border-radius: 5px; cursor: pointer; white-space: nowrap; flex: none;
  font: 700 13px "Open Sans", sans-serif; color: var(--text-primary, #fff); background: var(--btn-primary, #244967); }
.hbf-btn:hover { background: var(--btn-primary-hover, #2f5e85); }
.hbf-btn:active { background: var(--btn-primary-active, #193449); }
.hbf-btn.ok { background: var(--btn-success, #3a9933); }
.hbf-btn.ok:hover { background: var(--btn-success-hover, #46b83d); }
.hbf-btn.ok:active { background: var(--btn-success-active, #2e7a29); }
.hbf-btn.no { background: var(--btn-danger, #c13535); }
.hbf-btn.no:hover { background: var(--btn-danger-hover, #cf5050); }
.hbf-btn.sm { height: 26px; padding: 0 10px; font-size: 12px; }
.hbf-me { display: flex; align-items: center; gap: 8px; padding: 6px 8px; border-radius: 5px; background: var(--bg-secondary, #111619); }
.hbf-auth { flex: 1; min-width: 0; font-family: monospace; font-size: 11px; color: var(--text-secondary, #bfbfbf);
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hbf-list { display: flex; flex-direction: column; border-radius: 5px; overflow: hidden; }
.hbf-item { display: flex; gap: 10px; align-items: center; padding: 6px 8px; background: var(--bg-primary, #1a2125); }
.hbf-item:nth-child(odd) { background: var(--bg-odd-row, #222c31); }
.hbf-item:hover { background: var(--bg-hover, #2f3c43); }
.hbf-item.req { background: var(--bg-selected, #3a4952); }
.hbf-av { position: relative; width: 34px; height: 34px; flex: none; }
.hbf-av .hbf-pic { width: 100%; height: 100%; border-radius: 50%; overflow: hidden; display: flex; align-items: center; justify-content: center;
  background: var(--btn-primary, #244967); font-weight: 700; font-size: 14px; color: var(--text-primary, #fff); }
.hbf-av img { width: 100%; height: 100%; object-fit: cover; display: block; }
.hbf-av .hbf-dot { position: absolute; right: -1px; bottom: -1px; width: 11px; height: 11px; border-radius: 50%;
  border: 2px solid var(--bg-primary, #1a2125); background: var(--text-muted, #888); }
.hbf-av .hbf-dot.on { background: var(--btn-success-hover, #46b83d); }
.hbf-av .hbf-dot.game { background: var(--text-admin, #ffdb72); }
.hbf-item.off .hbf-pic { filter: grayscale(1); opacity: .55; }
.hbf-me .hbf-av { width: 28px; height: 28px; }
.hbf-info { flex: 1; min-width: 0; }
.hbf-name { font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hbf-sub { font-size: 11px; color: var(--text-secondary, #bfbfbf); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hbf-sub b { color: var(--text-notice, #8ed2ab); font-weight: 600; }
.hbf-item.off .hbf-name { color: var(--text-secondary, #bfbfbf); font-weight: 600; }
.hbf-x { background: none; border: 0; color: var(--text-muted, #888); cursor: pointer; font-size: 13px; padding: 2px 5px; border-radius: 4px; visibility: hidden; flex: none; }
.hbf-item:hover .hbf-x { visibility: visible; }
.hbf-x:hover { color: var(--text-primary, #fff); background: var(--btn-danger, #c13535); }
.hbf-confirm .hbf-name { white-space: normal; }
.hbf-confirm .hbf-sub { white-space: normal; }
.hbf-menu { position: fixed; z-index: 10001; min-width: 170px; padding: 4px; border-radius: 6px; box-sizing: border-box;
  background: var(--bg-header, #000); border: 1px solid var(--bg-hover, #2f3c43); box-shadow: 0 6px 20px rgba(0,0,0,.55);
  font: 13px "Open Sans", sans-serif; color: var(--text-primary, #fff); user-select: none; }
.hbf-menu button { display: block; width: 100%; text-align: left; padding: 6px 10px; border: 0; border-radius: 4px; cursor: pointer;
  background: none; color: inherit; font: inherit; white-space: nowrap; }
.hbf-menu button:hover { background: var(--btn-primary, #244967); }
.hbf-menu button.danger:hover { background: var(--btn-danger, #c13535); }
.hbf-menu button:disabled { color: var(--text-muted, #888); background: none; cursor: default; }
.hbf-menu hr { border: 0; height: 1px; margin: 4px 6px; background: var(--separator-color, gray); opacity: .35; }
.hbf-error { color: var(--team-red-text, #ff8686); font-size: 12px; }
.hbf-empty { color: var(--text-muted, #888); font-size: 12px; text-align: center; padding: 14px 8px; line-height: 1.5; }
.hbf-grip { position: absolute; right: 0; bottom: 0; width: 18px; height: 18px; cursor: nwse-resize; touch-action: none;
  background: linear-gradient(135deg, transparent 50%, var(--text-muted, #888) 50%, var(--text-muted, #888) 58%, transparent 58%, transparent 70%, var(--text-muted, #888) 70%, var(--text-muted, #888) 78%, transparent 78%); opacity: .7; }
.hbf-grip:hover { opacity: 1; }
.hbf-body.hbf-chatmode { overflow: hidden; }
.hbf-chathead { display: flex; gap: 8px; align-items: center; flex: none; }
.hbf-msgs { flex: 1; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; gap: 6px; padding: 4px 2px; }
.hbf-msgs::-webkit-scrollbar { width: 8px; }
.hbf-msgs::-webkit-scrollbar-thumb { background: var(--scrollbar-thumb, #445661); border-radius: 4px; }
.hbf-msg { max-width: 82%; padding: 6px 10px; border-radius: 10px; align-self: flex-start; white-space: pre-wrap; overflow-wrap: anywhere;
  background: var(--bg-odd-row, #222c31); user-select: text; }
.hbf-msg.out { align-self: flex-end; background: var(--btn-primary, #244967); }
.hbf-msg.failed { background: var(--btn-danger, #c13535); }
.hbf-msg small { display: block; margin-top: 2px; font-size: 10px; color: var(--text-secondary, #bfbfbf); }
.hbf-open { cursor: pointer; }
.hbf-sent { font-size: 12px; font-weight: 700; color: var(--btn-success-hover, #46b83d); white-space: nowrap; flex: none; }
.hbf-item .hbf-row { gap: 4px; flex: none; }
/* Pantallas táctiles: sin mouse no hay "pasar por encima", así que todo se ve y es más grande. */
@media (hover: none) {
  .hbf-x { visibility: visible; font-size: 16px; padding: 6px 9px; }
  .hbf-btn { height: 36px; }
  .hbf-btn.sm { height: 32px; padding: 0 12px; }
  .hbf-icon { width: 36px; height: 36px; font-size: 18px; }
  .hbf-panel input { height: 38px; font-size: 16px; }
  .hbf-item { padding: 8px; }
}
/* Pantalla chica (celular): el panel ocupa el costado entero y no se arrastra. */
.hbf-panel.hbf-compact { border-radius: 0; }
.hbf-panel.hbf-compact .hbf-head { cursor: default; }
.hbf-panel.hbf-compact .hbf-grip { display: none; }
`;
  document.head.appendChild(style);

  const panel = document.createElement("div");
  panel.className = "hbf-panel";
  panel.hidden = true;
  // Las teclas que se escriben en el panel no tienen que mover al jugador.
  ["keydown", "keyup"].forEach((type) => panel.addEventListener(type, (e) => e.stopPropagation()));
  // ── Menú del clic derecho (en vez del del navegador) ───────────────────────
  let menu = null;
  function closeMenu() {
    menu?.remove();
    menu = null;
  }
  function openMenu(x, y, items) {
    closeMenu();
    menu = document.createElement("div");
    menu.className = "hbf-menu";
    for (const item of items) {
      if (item === "-") {
        menu.append(document.createElement("hr"));
        continue;
      }
      const b = document.createElement("button");
      b.textContent = item.label;
      if (item.danger) b.className = "danger";
      b.disabled = !!item.disabled;
      b.addEventListener("click", () => {
        closeMenu();
        item.run();
      });
      menu.append(b);
    }
    menu.addEventListener("contextmenu", (e) => e.preventDefault());
    document.body.append(menu);
    // Que no se salga de la ventana.
    const r = menu.getBoundingClientRect();
    menu.style.left = Math.max(4, Math.min(x, window.innerWidth - r.width - 4)) + "px";
    menu.style.top = Math.max(4, Math.min(y, window.innerHeight - r.height - 4)) + "px";
  }
  const onOutside = (e) => {
    if (menu && !menu.contains(e.target)) closeMenu();
  };
  const onMenuKey = (e) => {
    if (menu && e.key === "Escape") closeMenu();
  };
  window.addEventListener("pointerdown", onOutside, true);
  window.addEventListener("keydown", onMenuKey, true);
  window.addEventListener("blur", closeMenu);
  window.addEventListener("resize", closeMenu);

  function inputMenu(input) {
    const start = input.selectionStart ?? 0, end = input.selectionEnd ?? 0;
    const selected = input.value.slice(start, end);
    const put = (text) => {
      input.focus();
      input.setRangeText(text, start, end, "end");
      input.dispatchEvent(new Event("input"));
    };
    return [
      { label: "Pegar", run: async () => put((await readClipboard()).trim()) },
      { label: "Copiar", disabled: !selected, run: () => writeClipboard(selected) },
      { label: "Cortar", disabled: !selected, run: () => { writeClipboard(selected); put(""); } },
      { label: "Seleccionar todo", disabled: !input.value, run: () => { input.focus(); input.select(); } },
    ];
  }

  panel.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    const input = e.target.closest("input");
    const row = e.target.closest(".hbf-item[data-kind]");
    let items;
    if (input) {
      items = inputMenu(input);
    } else if (row) {
      const { auth, kind, room } = row.dataset;
      const copy = { label: "Copiar auth", run: () => writeClipboard(auth).then(() => app.toast("Auth copiado", { duration: 1200 })) };
      if (kind === "friend") {
        items = [
          { label: "Unirse a su sala", disabled: !room, run: () => joinRoom(room) },
          { label: "Invitar a mi sala", disabled: !canInvite(auth), run: () => invite(auth) },
          { label: "Mandar mensaje", run: () => openChatWith(auth) },
          copy,
          { label: "Cambiar nombre", run: () => startRename(auth) },
          "-",
          { label: "Quitar amigo", danger: true, run: () => { confirmingRemove = auth; render(); } },
        ];
      } else if (kind === "incoming") {
        items = [
          { label: "Aceptar", run: () => addFriend(auth) },
          { label: "Rechazar", danger: true, run: () => declineRequest(auth) },
          "-",
          copy,
        ];
      } else if (kind === "mate") {
        items = [{ label: "Agregar amigo", disabled: !!findFriend(auth), run: () => { addError = addFriend(auth) || ""; render(); } }, "-", copy];
      } else if (kind === "invite") {
        items = [
          { label: "Unirse a su sala", run: () => joinRoom(room) },
          { label: "Descartar", run: () => { invites.delete(auth); render(); } },
          "-",
          copy,
        ];
      } else {
        items = [copy, "-", { label: "Cancelar solicitud", danger: true, run: () => removeFriend(auth) }];
      }
    } else {
      items = [
        { label: "Copiar mi auth", disabled: !me().auth, run: () => writeClipboard(me().auth).then(() => app.toast("Auth copiado", { duration: 1200 })) },
        { label: layout.min ? "Expandir" : "Minimizar", run: toggleMin },
        { label: "Cerrar", run: () => { panel.hidden = true; } },
      ];
    }
    openMenu(e.clientX, e.clientY, items);
  });

  panel.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && confirmingRemove) {
      confirmingRemove = null;
      render();
    }
  });
  document.body.appendChild(panel);

  // ── Posición y tamaño (se guardan) ─────────────────────────────────────────
  const MIN_W = 270, MIN_H = 200;
  let layout = { x: null, y: 60, w: 340, h: 480, min: false };
  try {
    Object.assign(layout, JSON.parse(localStorage.getItem(LAYOUT_KEY)) || {});
  } catch {
    // tamaño por defecto
  }
  const saveLayout = () => localStorage.setItem(LAYOUT_KEY, JSON.stringify(layout));

  // Lo deja entero dentro de la ventana (o lo más que se pueda) y lo dibuja ahí.
  const isCompact = () => window.innerWidth < 600 || window.innerHeight < 420;
  function applyLayout() {
    const vw = window.innerWidth, vh = window.innerHeight;
    panel.classList.toggle("hbf-compact", isCompact());
    if (isCompact()) {
      // Pegado a la derecha, alto completo: en el celular no hay lugar para moverlo.
      const w = Math.min(vw, 400);
      Object.assign(panel.style, { left: vw - w + "px", top: "0px", width: w + "px", height: layout.min ? "auto" : vh + "px" });
      panel.classList.toggle("hbf-min", !!layout.min);
      return;
    }
    layout.w = Math.round(Math.max(MIN_W, Math.min(Number(layout.w) || 340, vw - 8)));
    layout.h = Math.round(Math.max(MIN_H, Math.min(Number(layout.h) || 480, vh - 8)));
    if (layout.x == null || !Number.isFinite(Number(layout.x))) layout.x = vw - layout.w - 16;
    layout.x = Math.round(Math.max(0, Math.min(Number(layout.x), vw - layout.w)));
    layout.y = Math.round(Math.max(0, Math.min(Number(layout.y) || 0, vh - (layout.min ? 44 : layout.h))));
    Object.assign(panel.style, {
      left: layout.x + "px", top: layout.y + "px", width: layout.w + "px", height: layout.min ? "auto" : layout.h + "px",
    });
    panel.classList.toggle("hbf-min", !!layout.min);
  }
  applyLayout();
  const onWindowResize = () => applyLayout();
  window.addEventListener("resize", onWindowResize);

  // Arrastre con el puntero. Los movimientos se miden desde donde apretaste y desde cómo estaba el
  // panel en ese momento: el panel queda pegado al punto que agarraste.
  let endDrag = null;
  function drag(e, onMove) {
    if (e.button !== 0 || isCompact()) return;
    e.preventDefault();
    const px = e.clientX, py = e.clientY;
    const start = { ...layout };
    panel.classList.add("hbf-dragging");
    const move = (ev) => {
      onMove(ev.clientX - px, ev.clientY - py, start);
      applyLayout();
    };
    const up = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
      window.removeEventListener("blur", up);
      panel.classList.remove("hbf-dragging");
      endDrag = null;
      saveLayout();
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    window.addEventListener("blur", up);
    endDrag = up;
  }

  function toggleMin() {
    layout.min = !layout.min;
    saveLayout();
    applyLayout();
    render();
  }

  // La barra y la esquina se crean una vez (si se recrearan en cada cambio, un arrastre en curso
  // perdería el elemento que agarraste).
  const el = (tag, props = {}, ...children) => {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (k === "class") node.className = v;
      else if (k === "data") Object.assign(node.dataset, v);
      else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
      else node[k] = v;
    }
    children.flat().forEach((c) => c != null && node.append(c));
    return node;
  };
  const button = (label, onClick, cls = "") => el("button", { class: `hbf-btn ${cls}`, textContent: label, onclick: onClick });

  const headBadge = el("span", { class: "hbf-badge", title: "Amigos conectados" });
  const headReq = el("span", { class: "hbf-badge req", title: "Solicitudes nuevas" });
  const headState = el("span", { class: "hbf-state" });
  const minBtn = el("button", { class: "hbf-icon", onclick: toggleMin });
  const head = el("div", { class: "hbf-head", title: "Arrastrá para mover · doble clic para minimizar" },
    el("span", { class: "hbf-title", textContent: "👥 Amigos" }), headBadge, headReq, headState, minBtn,
    el("button", { class: "hbf-icon", textContent: "✕", title: "Cerrar (F6)", onclick: () => { panel.hidden = true; } }));
  head.addEventListener("pointerdown", (e) => {
    if (e.target.closest("button") || isCompact()) return;
    drag(e, (dx, dy, s) => { layout.x = s.x + dx; layout.y = s.y + dy; });
  });
  head.addEventListener("dblclick", (e) => {
    if (!e.target.closest("button")) toggleMin();
  });
  const body = el("div", { class: "hbf-body" });
  // Mientras apretás algo del panel no se redibuja (cambiaría el botón entre apretar y soltar, y
  // el clic se perdería): lo que llegue en ese momento se dibuja apenas termina el clic.
  let pressing = false;
  let renderLater = false;
  body.addEventListener("pointerdown", () => { pressing = true; });
  const endPress = () => {
    if (!pressing) return;
    pressing = false;
    // Después del clic, que llega justo detrás del pointerup.
    setTimeout(() => {
      if (renderLater && !pressing) {
        renderLater = false;
        render();
      }
    }, 0);
  };
  window.addEventListener("pointerup", endPress, true);
  window.addEventListener("pointercancel", endPress, true);
  const grip = el("div", { class: "hbf-grip", title: "Arrastrá para cambiar el tamaño" });
  grip.addEventListener("pointerdown", (e) => drag(e, (dx, dy, s) => { layout.w = s.w + dx; layout.h = s.h + dy; }));
  panel.append(head, body, grip);

  // Las fotos ya cargadas se reusan (un elemento por foto): un GIF no vuelve a empezar ni se
  // descarga de nuevo cada vez que se redibuja el panel.
  const pics = new Map(); // url → <img>
  const brokenPics = new Set();
  const usedPics = new Set(); // las que ya se pusieron en este redibujo
  // Avatar redondo: la foto, o la inicial si no hay; con el punto de estado si se pide.
  function avatar(auth, hash, dot = null) {
    const name = displayName(auth);
    const pic = el("div", { class: "hbf-pic", textContent: (name.replace(/[^\p{L}\p{N}]/gu, "")[0] || "?").toUpperCase() });
    const url = avatarUrl(auth, hash);
    if (url && !brokenPics.has(url)) {
      let img = pics.get(url);
      // La misma foto dos veces en el panel (invitación y lista): la segunda es una copia.
      if (img && usedPics.has(url)) img = img.cloneNode();
      else if (img) usedPics.add(url);
      if (!img) {
        usedPics.add(url);
        img = el("img", { src: url, alt: "", draggable: false });
        img.onerror = () => {
          brokenPics.add(url);
          pics.delete(url);
          render();
        };
        pics.set(url, img);
      }
      pic.textContent = "";
      pic.append(img);
    }
    return el("div", { class: "hbf-av" }, pic, dot != null ? el("span", { class: `hbf-dot ${dot}` }) : null);
  }

  let addError = "";
  let draftAuth = "";
  let draftAlias = "";

  const STATES = {
    connecting: ["Conectando…", ""],
    connected: ["Conectado", "ok"],
    disconnected: ["Sin conexión, reintentando…", "bad"],
    badUrl: ["Revisá el servidor en Ajustes", "bad"],
    noAuth: ["Entrá a una sala para crear tu auth", "bad"],
    elsewhere: ["Abierto en otra ventana", "bad"],
  };

  // Amigo que se está por quitar (su fila pide confirmación) o renombrar (su fila es un campo).
  let confirmingRemove = null;
  let renaming = null;
  let renameDraft = "";
  let renameJustStarted = false;

  function startRename(auth) {
    renaming = auth;
    renameDraft = findFriend(auth)?.alias || "";
    renameJustStarted = true;
    confirmingRemove = null;
    render();
  }

  function saveRename(auth, alias) {
    const friend = findFriend(auth);
    if (friend) friend.alias = String(alias || "").trim().slice(0, 25);
    saveStore();
    renaming = null;
    render();
  }

  // Se puede invitar a un amigo conectado que no está con vos, si estás en una sala que compartís.
  function canInvite(auth) {
    const mine = myStatus().room?.id;
    return !!(mine && welcomed && presence.has(auth) && presence.get(auth).status?.room?.id !== mine);
  }

  function friendRow(auth) {
    if (renaming === auth) {
      const input = el("input", { value: renameDraft, placeholder: liveName(auth) || "Nombre", maxLength: 25, oninput: (e) => { renameDraft = e.target.value; } });
      input.dataset.hbf = "rename";
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") saveRename(auth, input.value);
        if (e.key === "Escape") { renaming = null; render(); }
      });
      if (renameJustStarted) {
        renameJustStarted = false;
        setTimeout(() => { input.focus(); input.select(); });
      }
      return el("div", { class: "hbf-item req", title: auth },
        avatar(auth, presence.get(auth)?.avatar ?? relations?.friends.get(auth)?.avatar),
        input,
        button("Guardar", () => saveRename(auth, input.value), "ok sm"),
        button("✕", () => { renaming = null; render(); }, "sm"));
    }
    if (confirmingRemove === auth) {
      return el("div", { class: "hbf-item req hbf-confirm", title: auth },
        avatar(auth, presence.get(auth)?.avatar ?? relations?.friends.get(auth)?.avatar),
        el("div", { class: "hbf-info" },
          el("div", { class: "hbf-name", textContent: `¿Quitar a ${displayName(auth)}?` }),
          el("div", { class: "hbf-sub", textContent: "Dejan de verse; para volver hay que mandar otra solicitud." })),
        button("Quitar", () => { confirmingRemove = null; removeFriend(auth); }, "no sm"),
        button("Cancelar", () => { confirmingRemove = null; render(); }, "sm"));
    }
    const p = presence.get(auth);
    const info = relations?.friends.get(auth);
    const room = p?.status?.room;
    const inGame = !!(room || p?.status?.screen === "game");
    const sameRoom = room?.id && app.room && roomIdOf(app.room) === room.id;
    const sub = el("div", { class: "hbf-sub" });
    if (p && room) {
      sub.append(el("b", { textContent: room.name || "Sala" }));
      let extra = "";
      if (room.players != null) extra += ` · ${room.players}${room.maxPlayers ? "/" + room.maxPlayers : ""}`;
      if (room.password) extra += " · 🔒";
      if (sameRoom) extra += " · está con vos";
      sub.append(extra);
      sub.title = room.name || "";
    } else if (p) {
      sub.textContent = SCREENS[p.status?.screen] || "Conectado";
    } else if (connState !== "connected") {
      sub.textContent = "—";
    } else {
      sub.textContent = info?.lastSeen ? `Desconectado · ${ago(info.lastSeen)}` : "Desconectado";
    }
    return el("div", { class: `hbf-item ${p ? "" : "off"}`, title: auth, data: { auth, kind: "friend", room: room?.id && !sameRoom ? room.id : "" } },
      avatar(auth, p?.avatar ?? info?.avatar, p ? (inGame ? "game" : "on") : ""),
      el("div", { class: "hbf-info hbf-open", title: "Mandar mensaje", onclick: () => openChatWith(auth) },
        el("div", { class: "hbf-name", textContent: displayName(auth) }), sub),
      room?.id && !sameRoom ? joinButton(auth, room.id) : null,
      canInvite(auth)
        ? (sentInvites.get(auth) ?? 0) > Date.now()
          ? el("span", { class: "hbf-sent", textContent: "Invitado ✓" })
          : button("Invitar", () => invite(auth), "sm")
        : null,
      el("button", {
        class: `hbf-btn sm ${unread[auth] ? "no" : ""}`, textContent: unread[auth] ? `💬 ${unread[auth]}` : "💬",
        title: unread[auth] ? `${unread[auth]} mensaje${unread[auth] === 1 ? "" : "s"} sin leer` : "Mensajes",
        onclick: () => openChatWith(auth),
      }),
      el("button", { class: "hbf-x", textContent: "✕", title: "Quitar amigo", onclick: () => {
        confirmingRemove = auth;
        render();
      } }));
  }

  function render() {
    // La barra se actualiza siempre (es chica); el cuerpo solo si se ve.
    const [stateText, stateCls] = STATES[connState] || STATES.connecting;
    headState.className = `hbf-state ${stateCls}`;
    headState.title = serverUrl();
    headState.replaceChildren(el("i"), stateText);
    headBadge.textContent = String(presence.size);
    headBadge.hidden = !presence.size;
    const incomingCount = relations?.incoming.size ?? 0;
    const inviteCount = invites.size;
    headReq.textContent = [
      incomingCount ? `${incomingCount} solicitud${incomingCount === 1 ? "" : "es"}` : "",
      inviteCount ? `${inviteCount} invitación${inviteCount === 1 ? "" : "es"}` : "",
      unreadTotal() ? `💬 ${unreadTotal()}` : "",
    ].filter(Boolean).join(" · ");
    headReq.hidden = !headReq.textContent || !layout.min;
    minBtn.textContent = layout.min ? "▢" : "–";
    minBtn.title = layout.min ? "Expandir" : "Minimizar";
    if (panel.hidden || layout.min) return;
    if (pressing) {
      renderLater = true;
      return;
    }
    renderLater = false;
    usedPics.clear();

    if (openChat && relations && !relations.friends.has(openChat)) openChat = null;
    body.classList.toggle("hbf-chatmode", !!openChat);
    if (openChat) {
      if (unread[openChat]) {
        delete unread[openChat];
        saveChats();
        render(); // la barra, con el contador ya sin estos
        return;
      }
      const hadFocus = document.activeElement?.dataset?.hbf === "chat";
      body.replaceChildren(...chatView(openChat));
      const msgs = body.querySelector(".hbf-msgs");
      msgs.scrollTop = msgs.scrollHeight;
      if (hadFocus || focusChat) {
        focusChat = false;
        const input = body.querySelector('[data-hbf="chat"]');
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
      return;
    }

    const scroll = body.scrollTop;
    const focused = document.activeElement?.dataset?.hbf;
    const myself = me();

    const authInput = el("input", { placeholder: "Pegá el auth de tu amigo", value: draftAuth, oninput: (e) => { draftAuth = e.target.value; } });
    authInput.dataset.hbf = "auth";
    const aliasInput = el("input", { placeholder: "Nombre (opcional)", value: draftAlias, maxLength: 25, oninput: (e) => { draftAlias = e.target.value; } });
    aliasInput.dataset.hbf = "alias";
    const submit = () => {
      addError = addFriend(draftAuth, draftAlias.trim()) || "";
      if (!addError) draftAuth = draftAlias = "";
      render();
    };
    authInput.addEventListener("keydown", (e) => e.key === "Enter" && submit());
    aliasInput.addEventListener("keydown", (e) => e.key === "Enter" && submit());

    const copyBtn = button("Copiar", () => {
      writeClipboard(myself.auth || "").then(() => {
        copyBtn.textContent = "¡Copiado!";
        setTimeout(() => { copyBtn.textContent = "Copiar"; }, 1500);
      });
    }, "sm");

    const now = Date.now();
    for (const [from, inv] of invites) if (inv.until < now || !relations?.friends.has(from)) invites.delete(from);
    const inviteRows = [...invites].map(([from, inv]) =>
      el("div", { class: "hbf-item req", title: inv.room.name || "", data: { auth: from, kind: "invite", room: inv.room.id } },
        avatar(from, presence.get(from)?.avatar ?? relations?.friends.get(from)?.avatar),
        el("div", { class: "hbf-info" },
          el("div", { class: "hbf-name", textContent: displayName(from) }),
          el("div", { class: "hbf-sub" }, "Te invita a ", el("b", { textContent: inv.room.name || "su sala" }), inv.room.password ? " · 🔒" : "")),
        joinButton("inv:" + from, inv.room.id),
        button("✕", () => { invites.delete(from); render(); }, "sm")));

    const incoming = [...(relations?.incoming ?? [])].map(([auth, r]) =>
      el("div", { class: "hbf-item req", title: auth, data: { auth, kind: "incoming" } },
        avatar(auth, r.avatar),
        el("div", { class: "hbf-info" },
          el("div", { class: "hbf-name", textContent: r.name }),
          el("div", { class: "hbf-sub", textContent: "Quiere ser tu amigo" })),
        button("Aceptar", () => addFriend(auth), "ok sm"),
        button("Rechazar", () => declineRequest(auth), "no sm"))
    );

    // Antes de que conteste el servidor no se sabe quién aceptó: se muestran todos como amigos.
    const accepted = store.friends.filter((f) => !relations || relations.friends.has(f.auth));
    const pending = relations ? store.friends.filter((f) => !relations.friends.has(f.auth)) : [];
    // Primero los que están en una sala, después los conectados y al final los desconectados.
    const rank = (auth) => {
      const p = presence.get(auth);
      return !p ? 2 : p.status?.room || p.status?.screen === "game" ? 0 : 1;
    };
    accepted.sort((a, b) => rank(a.auth) - rank(b.auth) || displayName(a.auth).localeCompare(displayName(b.auth)));

    const pendingRows = pending.map(({ auth }) =>
      el("div", { class: "hbf-item off", title: auth, data: { auth, kind: "pending" } },
        avatar(auth, null),
        el("div", { class: "hbf-info" },
          el("div", { class: "hbf-name", textContent: displayName(auth) }),
          el("div", { class: "hbf-sub", textContent: "Esperando que acepte" })),
        button("Cancelar", () => removeFriend(auth), "sm")));

    body.replaceChildren(...[
      ...(inviteRows.length ? [el("div", { class: "hbf-section", textContent: `Invitaciones (${inviteRows.length})` }), el("div", { class: "hbf-list" }, inviteRows)] : []),
      el("div", { class: "hbf-section", textContent: "Vos" }),
      el("div", { class: "hbf-me" },
        avatar(myself.auth || "?", myself.auth && app.variables.compartirAvatar ? serverAvatar : null),
        el("span", { class: "hbf-auth", textContent: myself.auth || "…", title: myself.auth || "" }), copyBtn),
      el("div", { class: "hbf-section", textContent: "Agregar amigo" }),
      el("div", { class: "hbf-row" }, authInput),
      el("div", { class: "hbf-row" }, aliasInput, button("Enviar solicitud", submit, "ok")),
      addError ? el("div", { class: "hbf-error", textContent: addError }) : null,
      ...mateSection(),
      incoming.length ? el("div", { class: "hbf-section", textContent: `Solicitudes recibidas (${incoming.length})` }) : null,
      incoming.length ? el("div", { class: "hbf-list" }, incoming) : null,
      el("div", { class: "hbf-section", textContent: `Amigos · ${presence.size}/${accepted.length} conectados` }),
      accepted.length
        ? el("div", { class: "hbf-list" }, accepted.map((f) => friendRow(f.auth)))
        : el("div", { class: "hbf-empty", textContent: "Todavía no tenés amigos. Pasale tu auth a alguien para que te mande una solicitud, o pegá el suyo arriba." }),
      pendingRows.length ? el("div", { class: "hbf-section", textContent: `Solicitudes enviadas (${pendingRows.length})` }) : null,
      pendingRows.length ? el("div", { class: "hbf-list" }, pendingRows) : null,
    ].filter(Boolean));

    body.scrollTop = scroll;
    const input = focused && body.querySelector(`[data-hbf="${focused}"]`);
    if (input) {
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }
  }

  // Los de tu sala que tienen el plugin y todavía no son tus amigos.
  function mateSection() {
    if (!app.room) return [];
    const rows = roomMates.filter((p) => !relations?.friends.has(p.auth)).map((p) => {
      const sent = !!findFriend(p.auth);
      const asked = relations?.incoming.has(p.auth);
      return el("div", { class: "hbf-item", title: p.auth, data: { auth: p.auth, kind: "mate" } },
        avatar(p.auth, p.avatar),
        el("div", { class: "hbf-info" },
          el("div", { class: "hbf-name", textContent: p.name }),
          el("div", { class: "hbf-sub", textContent: sent ? "Solicitud enviada" : asked ? "Te mandó una solicitud" : "Está en tu sala" })),
        sent ? null : button(asked ? "Aceptar" : "Agregar", () => { addError = addFriend(p.auth) || ""; render(); }, "ok sm"));
    });
    if (!rows.length) return [];
    return [el("div", { class: "hbf-section", textContent: `En tu sala (${rows.length})` }), el("div", { class: "hbf-list" }, rows)];
  }

  const clock = (at) => new Date(at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const STATE_TEXT = { sending: " · enviando…", queued: " · le llega cuando se conecte", failed: " · no se mandó" };

  function chatView(auth) {
    const p = presence.get(auth);
    const where = p ? (p.status?.room?.name ? `En ${p.status.room.name}` : SCREENS[p.status?.screen] || "Conectado") : "Desconectado: le llega cuando entre";
    const head = el("div", { class: "hbf-chathead" },
      button("←", () => { openChat = null; render(); }, "sm"),
      avatar(auth, p?.avatar ?? relations?.friends.get(auth)?.avatar, p ? "on" : ""),
      el("div", { class: "hbf-info" }, el("div", { class: "hbf-name", textContent: displayName(auth) }), el("div", { class: "hbf-sub", textContent: where })));
    const list = chats[auth] || [];
    const msgs = el("div", { class: "hbf-msgs" },
      list.length
        ? list.map((m) => el("div", { class: `hbf-msg ${m.out ? "out" : "in"} ${m.state || ""}` },
          el("span", { textContent: m.text }),
          el("small", { textContent: clock(m.at) + (m.out ? STATE_TEXT[m.state] || "" : "") })))
        : el("div", { class: "hbf-empty", textContent: `Todavía no hay mensajes. En una sala también podés escribir /md ${(findFriend(auth)?.alias || liveName(auth) || "nombre").split(" ")[0]} hola` }));
    const input = el("input", { placeholder: "Escribí un mensaje…", value: chatDraft, maxLength: MAX_DM, oninput: (e) => { chatDraft = e.target.value; } });
    input.dataset.hbf = "chat";
    let chatError = "";
    const go = () => {
      if (!chatDraft.trim()) return;
      chatError = sendDm(auth, chatDraft) || "";
      chatDraft = "";
      focusChat = true;
      render();
      if (chatError) app.toast(chatError, { duration: 3000 });
    };
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") go();
      if (e.key === "Escape") { openChat = null; render(); }
    });
    return [head, msgs, el("div", { class: "hbf-row" }, input, button("Enviar", go, "ok"))];
  }

  function toggle() {
    panel.hidden = !panel.hidden;
    addError = "";
    confirmingRemove = null;
    renaming = null;
    closeMenu();
    if (!panel.hidden) applyLayout();
    // Abrirlo acá lo vuelve a conectar acá (y la otra ventana queda como "abierto en otra ventana").
    if (!panel.hidden && elsewhere) reconnect();
    if (!panel.hidden) askRoomMates(true);
    render();
  }

  // Con mouse, "lo estás usando" es tenerlo encima; en el celular (donde :hover queda pegado
  // después de tocar) es haberlo tocado hace poco.
  const canHover = window.matchMedia?.("(hover: hover)").matches ?? true;
  let lastTouch = 0;
  const touched = () => { lastTouch = Date.now(); };
  panel.addEventListener("pointerdown", touched);
  panel.addEventListener("wheel", touched, { passive: true });
  body.addEventListener("scroll", touched, { passive: true });

  // Si cambiás el nick, tus amigos ven el nuevo. Y "hace X min" se actualiza solo.
  const everyFewSeconds = setInterval(() => {
    const name = me().name;
    if (welcomed && name && name !== lastName) {
      lastName = name;
      send({ t: "name", name });
    }
    askRoomMates();
    // No mientras lo usás: un redibujo entre apretar y soltar el mouse se comería el clic.
    const usingIt = Date.now() - lastTouch < 4000 || (canHover && panel.matches(":hover"));
    if (!panel.hidden && !endDrag && !usingIt && document.activeElement?.closest?.(".hbf-panel") == null) render();
  }, 5000);

  // ── Conexiones con el cliente ──────────────────────────────────────────────
  app.addButton({ place: "roomList", label: "👥 Amigos", title: "Lista de amigos (F6)", onClick: toggle });
  app.addButton({ place: "game", label: "👥", title: "Lista de amigos (F6)", onClick: toggle });
  app.addHotkey("teclas", toggle);
  app.addChatCommand("amigos", toggle, { description: "Abre la lista de amigos" });
  app.addChatCommand("agregaramigo", (words) => {
    // Un auth (con un nombre opcional), o el nombre de alguien de tu sala que tiene el plugin.
    const isAuth = AUTH.test(authIn(words[0]));
    const mate = isAuth ? null : mateByName(words.join(" "));
    if (!isAuth && !mate) {
      app.notice(`Amigos: no hay nadie en tu sala que se llame "${words.join(" ")}" y tenga el plugin. También podés pegar su auth.`);
      return;
    }
    const auth = mate ? mate.auth : words[0];
    const error = addFriend(auth, mate ? "" : words.slice(1).join(" "));
    app.notice(error || `Le mandaste una solicitud a ${displayName(authIn(auth))}`);
  }, { description: "/agregaramigo <auth o nombre de alguien de la sala>" });
  app.addChatCommand("miauth", () => app.notice(`Tu auth: ${me().auth || "-"}`), { description: "Muestra tu auth" });
  app.addChatCommand("md", ([who, ...words]) => {
    const found = friendByName(who);
    if (found.error) app.notice(`Amigos: ${found.error}`);
    else dmFromChat(found.auth, words);
  }, { description: "/md <amigo> <mensaje>: mensaje privado a un amigo" });
  app.addChatCommand("r", (words) => {
    if (!lastFrom || !relations?.friends.has(lastFrom)) app.notice("Amigos: todavía nadie te mandó un mensaje.");
    else dmFromChat(lastFrom, words);
  }, { description: "/r <mensaje>: le responde al último que te escribió" });

  app.on("beforeJoin", ({ roomId }) => { lastJoinId = roomId; });
  app.on("screenChanged", () => { sendStatus(); render(); });
  app.on("roomJoined", () => {
    confirmingJoin = null;
    if (noAuth) reconnect();
    else sendStatus();
    render(); // aparecen los botones de invitar
    setTimeout(() => askRoomMates(true), 1500); // cuando el servidor ya sabe en qué sala estás
  });
  app.on("roomLeft", () => { lastJoinId = null; confirmingJoin = null; roomMates = []; sendStatus(); render(); });
  try {
    app.on("avatarChanged", () => { syncAvatar().then(render); }); // API v3
  } catch {
    // cliente sin avatares
  }
  onRoomEvent = sendStatus;

  // Cambios en Ajustes: otro servidor, compartir sala o compartir avatar.
  let lastUrl = app.variables.servidor;
  let lastShare = app.variables.compartirSala;
  let lastVisible = app.variables.aparecerEnSala;
  let lastShareAvatar = app.variables.compartirAvatar;
  const watchSettings = setInterval(() => {
    const vars = app.variables;
    if (vars.servidor !== lastUrl) {
      lastUrl = vars.servidor;
      reconnect();
    }
    if (vars.compartirSala !== lastShare || vars.aparecerEnSala !== lastVisible) {
      lastShare = vars.compartirSala;
      lastVisible = vars.aparecerEnSala;
      sendStatus();
      setTimeout(() => askRoomMates(true), 600);
    }
    if (vars.compartirAvatar !== lastShareAvatar) {
      lastShareAvatar = vars.compartirAvatar;
      syncAvatar().then(render);
    }
  }, 1000);

  connect();

  return () => {
    stopped = true;
    onRoomEvent = null;
    endDrag?.();
    clearTimeout(retryTimer);
    clearTimeout(statusTimer);
    clearInterval(watchSettings);
    clearInterval(everyFewSeconds);
    clearInterval(keepAlive);
    clearTimeout(joinTimer);
    document.removeEventListener("visibilitychange", wakeUp);
    window.removeEventListener("online", wakeUp);
    window.removeEventListener("focus", wakeUp);
    window.removeEventListener("resize", onWindowResize);
    window.removeEventListener("pointerdown", onOutside, true);
    window.removeEventListener("pointerup", endPress, true);
    window.removeEventListener("pointercancel", endPress, true);
    window.removeEventListener("keydown", onMenuKey, true);
    window.removeEventListener("blur", closeMenu);
    window.removeEventListener("resize", closeMenu);
    closeMenu();
    const socket = ws;
    ws = null;
    socket?.close();
    panel.remove();
    style.remove();
  };
};
