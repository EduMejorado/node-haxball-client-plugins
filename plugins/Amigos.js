// Amigos: agregá amigos por su auth y mirá cuándo están conectados y en qué sala están.
// Friends: add friends by their auth and see when they are online and in which room.
//
// Funciona entre jugadores de node-haxball-client que usan este plugin, a través de un servidor de
// presencia: https://github.com/fedro47/amigos-haxball-server (cualquiera puede hostear uno y
// cambiarlo en la opción "servidor").
// Probás quién sos firmando un desafío con tu auth key de Haxball: la clave nunca sale de tu
// computadora, solo la firma. Agregar a alguien le manda una solicitud: son amigos cuando la acepta.
// Los amigos ven si estás conectado, en qué sala, tu nombre y tu avatar (el de Ajustes → Misc).
//
// Usa internet: un WebSocket al servidor de presencia, y HTTP al mismo servidor para subir tu avatar
// y mostrar el de tus amigos. Al servidor van tu auth (la parte pública), tu nombre, tu lista de
// amigos, tu avatar, tu sala si la compartís y los mensajes privados: pasan por el servidor y, si tu
// amigo no está conectado, quedan guardados ahí (hasta 50) hasta que se conecta.
// La lista pública ("Todos") y aparecer en "En tu sala" son opcionales: la lista pública viene apagada.
//
// Uses the internet: a WebSocket to the presence server, and HTTP to the same server for avatars.
// Private messages go through the server and, if your friend is offline, are kept there (up to 50)
// until they come online. The public list ("Everyone") is opt-in: it is off by default.
//
// Con la API v4 del cliente (app.getMyPlayer, app.signWithAuth) el cliente firma y el plugin nunca ve
// la clave. En clientes anteriores (2.1.0, API v3) el plugin lee el auth de los datos del jugador y
// firma él mismo, así funciona con la versión publicada del cliente.
//
// La interfaz usa las clases del propio cliente (.dialog, sus botones, campos e iconos), así se ve
// como el resto del cliente y sigue al tema elegido.

// El servidor que usa todo el mundo (la versión para Cloudflare de amigos-haxball-server).
const DEFAULT_SERVER = "wss://amigos-haxball.fedro.workers.dev";
// El valor por defecto de versiones anteriores: quien lo tenga guardado pasa al servidor publicado.
const OLD_DEFAULT_SERVER = "ws://localhost:8787";

let onRoomEvent = null; // la parte del cliente lo define mientras corre: parte de la sala → cliente

module.exports = function (API) {
  const { Plugin, VariableType } = API;
  Object.setPrototypeOf(this, Plugin.prototype);
  Plugin.call(this, "Amigos", false, {
    version: "1.8.9",
    author: "fedro47",
    description: `Agregá amigos por su auth y mirá cuándo están conectados, en qué sala y con qué avatar. Unite a su sala, invitalos a la tuya o mandales mensajes privados (desde el panel o con /md). En "Todos" está la lista pública de los que se anotaron (opción listaPublica, apagada al principio).
Los mensajes privados pasan por el servidor: si tu amigo no está conectado, quedan guardados ahí (hasta 50) hasta que se conecta.
Funciona entre jugadores de este cliente que tengan este plugin y usen el mismo servidor. Abrí la lista con el botón "Amigos" o con F6.

Add friends by their auth and see when they are online, in which room and with which avatar. Join their room, invite them to yours or send them private messages (from the panel or with /dm). "Everyone" has the public list of those who joined it (listaPublica setting, off at first).
Private messages go through the server: if your friend is offline, they are kept there (up to 50) until they come online.
Works between players of this client who have this plugin and use the same server. Open the list with the "Friends" button or F6.`,
  });

  this.defineVariable({
    name: "servidor",
    description: "Servidor de presencia (ws:// o wss://); todos tienen que usar el mismo, vacío = el de siempre. / Presence server (ws:// or wss://); everyone must use the same one, empty = the default.",
    type: VariableType.String,
    value: DEFAULT_SERVER,
    range: { max: 200 },
  });
  this.defineVariable({
    name: "compartirSala",
    description: "Mostrarles a tus amigos en qué sala estás (apagado: solo ven que estás conectado). / Show your friends which room you are in (off: they only see you are online).",
    type: VariableType.Boolean,
    value: true,
  });
  this.defineVariable({
    name: "compartirAvatar",
    description: "Mostrarles a tus amigos tu avatar (Ajustes → Misc). / Show your friends your avatar (Settings → Misc).",
    type: VariableType.Boolean,
    value: true,
  });
  this.defineVariable({
    name: "avisarConexion",
    description: "Avisar cuando un amigo se conecta. / Notify when a friend comes online.",
    type: VariableType.Boolean,
    value: true,
  });
  this.defineVariable({
    name: "avisarSala",
    description: "Avisar cuando un amigo entra a una sala. / Notify when a friend joins a room.",
    type: VariableType.Boolean,
    value: true,
  });
  this.defineVariable({
    name: "avisarSolicitudes",
    description: "Avisar cuando te mandan una solicitud o aceptan la tuya. / Notify about friend requests you get and requests accepted.",
    type: VariableType.Boolean,
    value: true,
  });
  this.defineVariable({
    name: "avisarInvitaciones",
    description: "Avisar cuando un amigo te invita a su sala (la invitación aparece en la lista igual). / Notify when a friend invites you (the invite shows in the list anyway).",
    type: VariableType.Boolean,
    value: true,
  });
  this.defineVariable({
    name: "avisarMensajes",
    description: "Mostrar los mensajes privados en el chat de la sala (o arriba si no estás en una). / Show private messages in the room chat (or at the top outside a room).",
    type: VariableType.Boolean,
    value: true,
  });
  this.defineVariable({
    name: "aparecerEnSala",
    description: "Que los jugadores de tu misma sala que tienen este plugin te vean en \"En tu sala\" para agregarte (necesita compartirSala). / Let players of your room who have this plugin see you in \"In your room\" to add you (needs compartirSala).",
    type: VariableType.Boolean,
    value: true,
  });
  this.defineVariable({
    name: "listaPublica",
    description: "Aparecer en la lista pública de los que usan el plugin: cualquiera que tenga el plugin ve tu nombre, tu avatar y tu última conexión. / Appear in the public list of plugin users: anyone with the plugin sees your name, avatar and last seen.",
    type: VariableType.Boolean,
    value: false,
  });
  this.defineVariable({
    name: "salaEnListaPublica",
    description: "Mostrar también tu sala en la lista pública: cualquiera con el plugin ve en qué sala estás (necesita listaPublica y compartirSala). / Also show your room in the public list: anyone with the plugin sees which room you are in (needs listaPublica and compartirSala).",
    type: VariableType.Boolean,
    value: false,
  });
  this.defineVariable({
    name: "teclas",
    description: "Teclas que abren o cierran la lista de amigos. / Keys that open or close the friends list.",
    type: VariableType.Keys,
    value: ["F6"],
  });

  // Los jugadores que entran o salen cambian la cantidad que ven tus amigos.
  this.onPlayerJoin = () => onRoomEvent?.();
  this.onPlayerLeave = () => onRoomEvent?.();
  this.onRoomPropertiesChange = () => onRoomEvent?.();
};

module.exports.client = function (app) {
  // ── Idioma ─────────────────────────────────────────────────────────────────
  // Español si el cliente está en español; inglés en cualquier otro idioma.
  const STRINGS = {
    es: {
      needNewer: "Amigos: este plugin necesita una versión más nueva del cliente.",
      title: "Amigos",
      openTitle: "Lista de amigos ({keys})",
      close: "Cerrar ({keys})",
      // Pantallas
      s_roomList: "Buscando sala", s_createRoom: "Creando una sala", s_joining: "Entrando a una sala",
      s_sandbox: "En el sandbox", s_replay: "Viendo una repetición", s_nickname: "En el menú", s_game: "En una sala",
      online: "Conectado", offline: "Desconectado",
      // Conexión
      c_connecting: "Conectando…", c_connected: "Conectado", c_disconnected: "Sin conexión, reintentando…",
      c_badUrl: "Revisá el servidor en Ajustes", c_noAuth: "Entrá a una sala para crear tu auth", c_elsewhere: "Abierto en otra ventana",
      // Secciones
      avNotShared: "Tu avatar no les llega a tus amigos: {why}.", avTooBig: "pesa más de 10 MB",
      avType: "el servidor no acepta ese formato", avServer: "el servidor no lo aceptó ({code})", avNet: "no se pudo subir, se reintenta al abrir el panel",
      pAdd: "Enviar solicitud de amistad", pAccept: "Aceptar solicitud de amistad", pFriend: "Ya es tu amigo",
      pSent: "Solicitud enviada", pLooking: "Buscando su auth…", pNoPlugin: "No usa Amigos o no deja que lo encuentren en la sala", pNeedShare: "Para buscarlo, activá compartirSala",
      pUnknown: "No se pudo saber su auth",
      tabFriends: "Amigos", tabAll: "Todos", dirSearch: "Buscar por nombre", dirAdd: "Agregar", dirFriend: "Amigo",
      dirSent: "Enviada", dirLoading: "Cargando…", dirNone: "Nadie con ese nombre.", dirCount: "{n} jugadores", dirCount1: "1 jugador",
      dirUnsupported: "Este servidor todavía no tiene lista pública.", dirOffline: "Sin conexión con el servidor.",
      dirMore: "Se muestran {n} de {total}: buscá por nombre para ver el resto.", dirHidden: "Vos no aparecés en la lista. Para aparecer, activá listaPublica en los ajustes del plugin.",
      secRoom: "En tu sala", mateHere: "Está en tu sala", mateSent: "Solicitud enviada", mateAsks: "Te mandó una solicitud",
      noMate: "no hay nadie en tu sala que se llame \"{name}\" y tenga el plugin. También podés pegar su auth.",
      secInvites: "Invitaciones", secYou: "Vos", secAdd: "Agregar amigo", secIncoming: "Solicitudes",
      secFriends: "Amigos", secOutgoing: "Enviadas", nOnline: "{on}/{all} conectados",
      // Agregar
      phAuth: "Pegá el auth de tu amigo", phAlias: "Nombre (opcional)", send: "Enviar solicitud",
      errInvalid: "Ese auth no es válido (tiene que tener 43 caracteres).", errSelf: "Ese es tu propio auth.",
      errFriend: "Ya es tu amigo.", errPending: "Ya le mandaste una solicitud.",
      empty: "Todavía no tenés amigos. Pasale tu auth a alguien para que te mande una solicitud, o pegá el suyo arriba.",
      // Filas
      join: "Unirse", invite: "Invitar", invited: "Invitado", accept: "Aceptar", decline: "Rechazar",
      cancel: "Cancelar", save: "Guardar", remove: "Quitar", copy: "Copiar", copied: "¡Copiado!", name: "Nombre",
      room: "Sala", theirRoom: "su sala", withYou: "está con vos", wantsFriend: "Quiere ser tu amigo",
      waiting: "Esperando que acepte", invitesYou: "Te invita a ", dismiss: "Descartar",
      removeQ: "¿Quitar a {name}?", removeSub: "Dejan de verse; para volver hay que mandar otra solicitud.",
      hostQ: "Sos el host de tu sala", hostSub: "Unirte a otra sala la cierra.", closeMyRoom: "Cerrar mi sala",
      justNow: "hace un momento", minAgo: "hace {n} min", hAgo: "hace {n} h", yesterday: "ayer", daysAgo: "hace {n} días",
      // Avisos
      tRequest: "{name} te mandó una solicitud de amistad", tRequests: "Tenés {n} solicitudes de amistad nuevas", tAccepted: "{name} aceptó tu solicitud",
      tOnline: "{name} se conectó", tIsIn: "{name} está en {room}", tEntered: "{name} entró a {room}",
      tInvite: "{name} te invita a {room}", tInviteChat: "{name} te invita a {room}: abrí Amigos para unirte",
      tSent: "Le mandaste una solicitud a {name}", tYourAuth: "Tu auth: {auth}", tAuthCopied: "Auth copiado",
      // Menú
      mJoin: "Unirse a su sala", mInvite: "Invitar a mi sala", mCopyAuth: "Copiar auth", mRename: "Cambiar nombre",
      mRemove: "Quitar amigo", mCancelReq: "Cancelar solicitud", mCopyMine: "Copiar mi auth",
      mPaste: "Pegar", mCut: "Cortar", mSelectAll: "Seleccionar todo", mClose: "Cerrar",
      // Contraseña
      pwTitle: "Contraseña de la sala", pwMsg: "{room} tiene contraseña:", pwPh: "Contraseña…",
      // Comandos
      cmdOpen: "Abre la lista de amigos", cmdAdd: "/agregaramigo <auth o nombre de alguien de tu sala>", cmdMyAuth: "Muestra tu auth",
      // Mensajes privados
      dmEmpty: "Escribí algo.", dmNotFriend: "Solo les podés escribir a tus amigos.", dmOffline: "Sin conexión: el mensaje no se mandó.",
      dmMissing: "Falta a quién: /md <amigo> <mensaje>", dmNone: "No tenés ningún amigo que se llame \"{q}\".",
      dmMany: "Hay varios: {list}. Escribí más del nombre.", dmTo: "[MD] Para {name}: {text}", dmFrom: "[MD] {name}: {text}",
      dmNoLast: "Todavía nadie te mandó un mensaje.", dmBtn: "MD", dmTitle: "Mensajes", dmUnread: "{n} sin leer",
      mMessage: "Mandar mensaje", chatIn: "En {room}", chatOff: "Desconectado: le llega cuando entre",
      chatEmpty: "Todavía no hay mensajes. En una sala también podés escribir /md {name} hola", chatPh: "Escribí un mensaje…",
      chatSend: "Enviar", back: "Volver", st_sending: " · enviando…", st_queued: " · le llega cuando se conecte", st_failed: " · no se mandó",
      cmdMd: "/md <amigo> <mensaje>: mensaje privado a un amigo", cmdR: "/r <mensaje>: le responde al último que te escribió",
    },
    en: {
      needNewer: "Friends: this plugin needs a newer version of the client.",
      title: "Friends",
      openTitle: "Friends list ({keys})",
      close: "Close ({keys})",
      s_roomList: "Browsing rooms", s_createRoom: "Creating a room", s_joining: "Joining a room",
      s_sandbox: "In the sandbox", s_replay: "Watching a replay", s_nickname: "In the menu", s_game: "In a room",
      online: "Online", offline: "Offline",
      c_connecting: "Connecting…", c_connected: "Connected", c_disconnected: "Offline, retrying…",
      c_badUrl: "Check the server in Settings", c_noAuth: "Join a room to create your auth", c_elsewhere: "Open in another window",
      avNotShared: "Your avatar does not reach your friends: {why}.", avTooBig: "it is over 10 MB",
      avType: "the server does not take that format", avServer: "the server refused it ({code})", avNet: "it could not be uploaded, it is retried when you open the panel",
      pAdd: "Send friend request", pAccept: "Accept friend request", pFriend: "Already your friend",
      pSent: "Request sent", pLooking: "Looking up their auth…", pNoPlugin: "Does not use Friends or does not let the room find them", pNeedShare: "To look them up, turn on compartirSala",
      pUnknown: "Could not get their auth",
      tabFriends: "Friends", tabAll: "Everyone", dirSearch: "Search by name", dirAdd: "Add", dirFriend: "Friend",
      dirSent: "Sent", dirLoading: "Loading…", dirNone: "Nobody with that name.", dirCount: "{n} players", dirCount1: "1 player",
      dirUnsupported: "This server has no public list yet.", dirOffline: "Not connected to the server.",
      dirMore: "Showing {n} of {total}: search by name to see the rest.", dirHidden: "You are not in the list. To appear in it, turn on listaPublica in the plugin settings.",
      secRoom: "In your room", mateHere: "In your room", mateSent: "Request sent", mateAsks: "Sent you a request",
      noMate: "nobody in your room called \"{name}\" has the plugin. You can also paste their auth.",
      secInvites: "Invites", secYou: "You", secAdd: "Add a friend", secIncoming: "Requests",
      secFriends: "Friends", secOutgoing: "Sent", nOnline: "{on}/{all} online",
      phAuth: "Paste your friend's auth", phAlias: "Name (optional)", send: "Send request",
      errInvalid: "That auth is not valid (it must be 43 characters long).", errSelf: "That is your own auth.",
      errFriend: "Already your friend.", errPending: "You already sent them a request.",
      empty: "No friends yet. Give someone your auth so they send you a request, or paste theirs above.",
      join: "Join", invite: "Invite", invited: "Invited", accept: "Accept", decline: "Decline",
      cancel: "Cancel", save: "Save", remove: "Remove", copy: "Copy", copied: "Copied!", name: "Name",
      room: "Room", theirRoom: "their room", withYou: "is with you", wantsFriend: "Wants to be your friend",
      waiting: "Waiting for them to accept", invitesYou: "Invites you to ", dismiss: "Dismiss",
      removeQ: "Remove {name}?", removeSub: "You stop seeing each other; to undo it, send a new request.",
      hostQ: "You are hosting a room", hostSub: "Joining another room closes it.", closeMyRoom: "Close my room",
      justNow: "just now", minAgo: "{n} min ago", hAgo: "{n} h ago", yesterday: "yesterday", daysAgo: "{n} days ago",
      tRequest: "{name} sent you a friend request", tRequests: "You have {n} new friend requests", tAccepted: "{name} accepted your request",
      tOnline: "{name} is online", tIsIn: "{name} is in {room}", tEntered: "{name} joined {room}",
      tInvite: "{name} invites you to {room}", tInviteChat: "{name} invites you to {room}: open Friends to join",
      tSent: "Request sent to {name}", tYourAuth: "Your auth: {auth}", tAuthCopied: "Auth copied",
      mJoin: "Join their room", mInvite: "Invite to my room", mCopyAuth: "Copy auth", mRename: "Rename",
      mRemove: "Remove friend", mCancelReq: "Cancel request", mCopyMine: "Copy my auth",
      mPaste: "Paste", mCut: "Cut", mSelectAll: "Select all", mClose: "Close",
      pwTitle: "Room password", pwMsg: "{room} requires a password:", pwPh: "Password…",
      cmdOpen: "Opens the friends list", cmdAdd: "/addfriend <auth or name of someone in your room>", cmdMyAuth: "Shows your auth",
      dmEmpty: "Write something.", dmNotFriend: "You can only message your friends.", dmOffline: "Offline: the message was not sent.",
      dmMissing: "Missing who: /dm <friend> <message>", dmNone: "You have no friend called \"{q}\".",
      dmMany: "Several match: {list}. Type more of the name.", dmTo: "[DM] To {name}: {text}", dmFrom: "[DM] {name}: {text}",
      dmNoLast: "Nobody has messaged you yet.", dmBtn: "DM", dmTitle: "Messages", dmUnread: "{n} unread",
      mMessage: "Send message", chatIn: "In {room}", chatOff: "Offline: they get it when they come online",
      chatEmpty: "No messages yet. In a room you can also type /dm {name} hi", chatPh: "Write a message…",
      chatSend: "Send", back: "Back", st_sending: " · sending…", st_queued: " · delivered when they come online", st_failed: " · not sent",
      cmdMd: "/dm <friend> <message>: private message to a friend", cmdR: "/r <message>: reply to the last one who wrote you",
    },
  };
  const lang = () => (/^(es|spanish)/i.test(String(app.language ?? "")) ? "es" : "en");
  function t(key, vars) {
    const s = STRINGS[lang()][key] ?? STRINGS.en[key] ?? key;
    return vars ? s.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? "")) : s;
  }

  if (!(app.version >= 2)) {
    app.notice?.(t("needNewer"));
    return;
  }

  // Todo lo que hay que deshacer al apagar el plugin.
  const cleanups = [];
  const listen = (target, type, fn, options) => {
    target.addEventListener(type, fn, options);
    cleanups.push(() => target.removeEventListener(type, fn, options));
  };
  const every = (ms, fn) => {
    const id = setInterval(fn, ms);
    cleanups.push(() => clearInterval(id));
  };
  const on = (event, fn) => {
    try {
      app.on(event, fn);
    } catch {
      // un cliente sin ese evento
    }
  };
  const keysLabel = () => {
    const keys = app.variables.teclas;
    return (Array.isArray(keys) ? keys : [keys]).filter(Boolean).join(", ") || "-";
  };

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
  const copyAuth = (auth) => writeClipboard(auth).then(() => app.toast(t("tAuthCopied"), { duration: 1200 }));

  const AUTH = /^[A-Za-z0-9_-]{43}$/;
  const MAX_AVATAR = 10 * 1024 * 1024; // igual que en el servidor (y que el cliente para el avatar)
  const text = (v) => String(v ?? "?").slice(0, 25);

  // ── Amigos guardados ───────────────────────────────────────────────────────
  // La lista que agregaste (con el nombre que le pusiste) se guarda acá; el servidor sabe cuáles
  // la aceptaron.
  const STORE_KEY = "hbclient.friends";
  localStorage.removeItem("hbclient.friends.layout"); // posición de la ventana flotante de versiones anteriores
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

  // ── Estado ─────────────────────────────────────────────────────────────────
  // Lo que dice el servidor (null hasta la primera respuesta):
  // friends: auth → { name, avatar, online, lastSeen } (aceptaron), incoming: auth → { name, avatar },
  // outgoing: Set de auths que todavía no aceptaron.
  let relations = null;
  const presence = new Map(); // auth → { name, avatar, status } de los amigos conectados
  const invites = new Map(); // from → { name, room, until }
  const INVITE_FOR = 5 * 60000;
  const sentInvites = new Map(); // auth → hasta cuándo se muestra "Invitado"
  // Lo último que dijo el servidor (el panel cambia `relations` por adelantado al agregar o quitar):
  // los avisos comparan contra esto, no contra lo que el panel supuso.
  let serverIncoming = null;
  let serverOutgoing = null;
  // Los que quitaste hace poco: si te tenían agregado vuelven a ser una solicitud, pero eso no es
  // una solicitud nueva que haya que avisar.
  const justRemoved = new Map(); // auth → hasta cuándo

  let connState = "connecting";
  let ws = null;
  let stopped = false;
  let retryTimer = null;
  let retryMs = 2000;
  let welcomed = false;
  let serverAvatar = null; // hash del avatar que el servidor tiene tuyo
  let pendingUpload = null;
  let lastJoinId = null; // id de la sala a la que se está entrando (beforeJoin)
  let lastName = null;
  let noAuth = false; // el jugador todavía no tiene auth (se crea al entrar a una sala por primera vez)
  let elsewhere = false; // el mismo auth se conectó desde otra ventana: esta no reintenta sola
  let lastHeard = 0; // cuándo llegó el último mensaje (para notar una conexión que se cortó sin avisar)
  // Al conectarse el servidor manda la presencia de cada amigo que ya estaba en línea: eso no es
  // "se conectó", así que hasta este momento no se avisa.
  let quietUntil = 0;

  // ── Conexión ───────────────────────────────────────────────────────────────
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
        me: Number.isInteger(room.currentPlayer?.id) ? room.currentPlayer.id : null, // para que te encuentren desde la sala
      },
      visible: !!app.variables.aparecerEnSala, // que te vean en "En tu sala" los de tu sala con el plugin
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

  // Tu avatar: se muestra en "Vos" desde tu compu (no depende del servidor) y se sube si el servidor
  // no tiene el mismo (o se borra si no tenés o no querés compartirlo). Lo que el servidor no acepta
  // (otro formato, o más de 10 MB salvo un GIF) se pasa a PNG antes de subirlo.
  let myAvatarUrl = null; // object URL de tu avatar, para "Vos"
  let myAvatarKey = null;
  let avatarProblem = ""; // por qué no se pudo compartir, para mostrarlo en "Vos"
  const SERVER_TYPES = ["image/png", "image/jpeg", "image/gif", "image/webp"];
  function imageType(b) {
    const ascii = (from, to) => String.fromCharCode(...b.subarray(from, to));
    if (b.length >= 8 && b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return "image/png";
    if (b.length >= 3 && b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
    if (b.length >= 6 && ascii(0, 4) === "GIF8") return "image/gif";
    if (b.length >= 12 && ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return "image/webp";
    return null;
  }
  // Un PNG de hasta 512 px de lo que el navegador sepa dibujar; null si no puede.
  async function toPng(blob) {
    try {
      const bitmap = await createImageBitmap(blob);
      const scale = Math.min(1, 512 / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      canvas.getContext("2d").drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      bitmap.close?.();
      return await new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
    } catch {
      return null;
    }
  }
  function showMyAvatar(blob) {
    const key = blob ? `${blob.size}:${blob.type}:${blob.lastModified ?? ""}` : null;
    if (key === myAvatarKey) return;
    myAvatarKey = key;
    if (myAvatarUrl) URL.revokeObjectURL(myAvatarUrl);
    myAvatarUrl = blob ? URL.createObjectURL(blob) : null;
    render();
  }
  cleanups.push(() => myAvatarUrl && URL.revokeObjectURL(myAvatarUrl));

  let avatarJob = 0;
  async function syncAvatar() {
    const job = ++avatarJob;
    let blob = null;
    try {
      blob = await getMyAvatar();
    } catch {
      blob = null;
    }
    if (job !== avatarJob) return;
    showMyAvatar(blob);
    if (!welcomed) return;
    if (!blob || !app.variables.compartirAvatar) {
      avatarProblem = "";
      if (serverAvatar) {
        send({ t: "avatarClear" });
        serverAvatar = null;
      }
      return render();
    }
    let bytes = new Uint8Array(await blob.arrayBuffer());
    const type = imageType(bytes);
    if (!SERVER_TYPES.includes(type) || (bytes.length > MAX_AVATAR && type !== "image/gif")) {
      const png = await toPng(blob);
      if (png) bytes = new Uint8Array(await png.arrayBuffer());
    }
    if (job !== avatarJob || !welcomed) return;
    if (bytes.length > MAX_AVATAR || !imageType(bytes)) {
      avatarProblem = t(bytes.length > MAX_AVATAR ? "avTooBig" : "avType");
      console.warn("Amigos: tu avatar no se comparte:", avatarProblem);
      return render();
    }
    const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", bytes));
    const hash = b64url(digest).slice(0, 16);
    if (job !== avatarJob || !welcomed) return;
    if (hash === serverAvatar) {
      avatarProblem = "";
      return render();
    }
    // Se sube por HTTP con un permiso de un uso que da el servidor (por WebSocket no entra).
    pendingUpload = { bytes, hash, job };
    send({ t: "avatarUpload" });
    // El servidor da pocos permisos seguidos: si no llega, se dice y se reintenta al abrir el panel.
    setTimeout(() => {
      if (pendingUpload?.job !== job) return;
      pendingUpload = null;
      avatarProblem = t("avNet");
      render();
    }, 10000);
  }

  async function uploadAvatar(ticket) {
    const upload = pendingUpload;
    pendingUpload = null;
    const auth = me().auth;
    if (!upload || upload.job !== avatarJob || !auth) return;
    try {
      const res = await fetch(`${httpBase()}/avatar/${auth}?ticket=${encodeURIComponent(ticket)}`, { method: "PUT", body: upload.bytes });
      if (res.ok) {
        serverAvatar = upload.hash;
        avatarProblem = "";
      } else {
        avatarProblem = res.status === 413 ? t("avTooBig") : res.status === 415 ? t("avType") : t("avServer", { code: res.status });
        console.warn("Amigos: el servidor no aceptó el avatar:", res.status);
      }
    } catch (e) {
      avatarProblem = t("avNet");
      console.warn("Amigos: no se pudo subir el avatar", e);
    }
    render();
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
    socket.onmessage = (event) => {
      if (ws !== socket || typeof event.data !== "string") return;
      lastHeard = Date.now();
      let msg;
      try {
        msg = JSON.parse(event.data);
      } catch {
        return;
      }
      onMessage(socket, msg);
    };
    socket.onclose = (event) => lost(socket, event.code);
    socket.onerror = () => {}; // después viene onclose
  }

  async function onMessage(socket, msg) {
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
          name: me().name || "?", friends: friendAuths(), status, ...listing(),
        }));
        break;
      }
      case "welcome":
        welcomed = true;
        noAuth = false;
        retryMs = 2000;
        connState = "connected";
        quietUntil = Date.now() + 3000;
        serverAvatar = msg.avatar ?? null;
        lastName = me().name;
        sendStatus(); // el estado pudo cambiar mientras se firmaba
        if (tab === "all") askDirectory(0);
        syncAvatar();
        render();
        break;
      case "relations":
        onRelations(msg);
        break;
      case "roomMates":
        onRoomMates(msg);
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
      case "dmSent":
      case "dmFailed":
        onDmAck(msg, msg.t === "dmSent");
        break;
      case "directory":
        onDirectory(msg);
        break;
      case "whois":
        onWhois(msg);
        break;
      case "error":
        console.warn("Amigos: error del servidor:", msg.message);
        break;
    }
  }

  // La conexión se cortó (o se la da por cortada): reintenta, salvo que el mismo auth esté conectado
  // en otra ventana (si no, las dos se echarían una a la otra para siempre).
  function lost(socket, code) {
    if (ws !== socket) return;
    ws = null;
    welcomed = false;
    presence.clear();
    if (relations) for (const f of relations.friends.values()) f.online = false;
    failPending();
    if (stopped) return;
    elsewhere = code === 4000;
    connState = noAuth ? "noAuth" : elsewhere ? "elsewhere" : "disconnected";
    render();
    if (!elsewhere) scheduleRetry();
  }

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

  // Un ping cada 30 s: así el servidor sabe que seguís y vos notás si la conexión murió sin avisar
  // (la compu se suspendió, se cayó el wifi).
  every(30000, () => {
    if (!ws || ws.readyState !== WebSocket.OPEN) return;
    if (Date.now() - lastHeard > 75000) {
      const dead = ws;
      lost(dead, 1006);
      dead.close();
      return;
    }
    ws.send(JSON.stringify({ t: "ping" }));
  });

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
  listen(document, "visibilitychange", wakeUp);
  listen(window, "online", wakeUp);
  listen(window, "focus", wakeUp);

  // ── Mensajes del servidor ──────────────────────────────────────────────────
  // Solicitudes que ya te avisó (de esta o de otra vez): las que llegaron mientras no estabas se
  // avisan al conectarte, y las que ya viste no se repiten en cada conexión.
  const SEEN_KEY = "hbclient.friends.seenRequests";
  let seenRequests;
  try {
    seenRequests = new Set(JSON.parse(localStorage.getItem(SEEN_KEY)) || []);
  } catch {
    seenRequests = new Set();
  }

  function onRelations(msg) {
    const first = serverIncoming === null;
    relations = {
      friends: new Map((msg.friends ?? []).filter((f) => AUTH.test(f?.auth)).map((f) => [f.auth, {
        name: text(f.name), avatar: f.avatar ?? null, online: !!f.online, lastSeen: f.lastSeen ?? null,
      }])),
      incoming: new Map((msg.incoming ?? []).filter((r) => AUTH.test(r?.auth)).map((r) => [r.auth, { name: text(r.name), avatar: r.avatar ?? null }])),
      outgoing: new Set((msg.outgoing ?? []).filter((a) => AUTH.test(a))),
    };
    const now = Date.now();
    const fresh = [...relations.incoming].filter(([auth]) => !seenRequests.has(auth) && !serverIncoming?.has(auth) && !((justRemoved.get(auth) ?? 0) > now));
    if (app.variables.avisarSolicitudes) {
      if (fresh.length > 2) app.toast(t("tRequests", { n: fresh.length }), { duration: 5000 });
      else for (const [, r] of fresh) app.toast(t("tRequest", { name: r.name }), { duration: 4000 });
    }
    // Se guardan las de ahora: una que rechazaste y te vuelve a llegar se avisa otra vez.
    const seenNow = [...relations.incoming.keys()];
    if (seenNow.length !== seenRequests.size || seenNow.some((auth) => !seenRequests.has(auth))) {
      seenRequests = new Set(seenNow);
      try {
        localStorage.setItem(SEEN_KEY, JSON.stringify(seenNow));
      } catch {
        // sin espacio: a lo sumo se repite un aviso
      }
    }
    if (app.variables.avisarSolicitudes && !first) {
      // Alguien aceptó una solicitud tuya que el servidor ya tenía como enviada.
      for (const auth of relations.friends.keys()) {
        if (serverOutgoing.has(auth)) app.toast(t("tAccepted", { name: displayName(auth) }), { duration: 4000 });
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
    if (relations?.friends.has(msg.auth) && Date.now() >= quietUntil) {
      const name = displayName(msg.auth);
      const room = now.status.room?.name;
      const { avisarConexion, avisarSala } = app.variables;
      if (!before) {
        if (room && avisarSala) app.toast(t("tIsIn", { name, room }), { duration: 3500 });
        else if (avisarConexion) app.toast(t("tOnline", { name }), { duration: 3500 });
      } else if (room && room !== before.status.room?.name && avisarSala) {
        app.toast(t("tEntered", { name, room }), { duration: 3500 });
      }
    }
    render();
  }

  function onInvite(msg) {
    if (!AUTH.test(msg.from) || !relations?.friends.has(msg.from) || !msg.room?.id) return;
    invites.set(msg.from, { name: text(msg.name), room: msg.room, until: Date.now() + INVITE_FOR });
    if (app.variables.avisarInvitaciones) {
      const vars = { name: displayName(msg.from), room: msg.room.name || t("theirRoom") };
      app.toast(t("tInvite", vars), { duration: 5000 });
      if (app.room) app.notice(t("tInviteChat", vars));
    }
    render();
  }

  // ── Acciones ───────────────────────────────────────────────────────────────
  // El auth de un texto pegado: el texto entero, o el auth que haya adentro ("mi auth es ...").
  function authIn(value) {
    const s = String(value || "").trim();
    if (AUTH.test(s)) return s;
    const found = s.match(/(?:^|[^A-Za-z0-9_-])([A-Za-z0-9_-]{43})(?![A-Za-z0-9_-])/);
    return found ? found[1] : s;
  }

  // Agrega (o acepta) a alguien; devuelve el error o null.
  function addFriend(value, alias = "") {
    const auth = authIn(value);
    if (!AUTH.test(auth)) return t("errInvalid");
    if (auth === me().auth) return t("errSelf");
    const existing = findFriend(auth);
    if (existing) {
      if (!alias) return relations?.friends.has(auth) ? t("errFriend") : t("errPending");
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
    forget(auth);
    send({ t: "friends", friends: friendAuths() });
  }

  // Sale de tu lista (lo quitaste, o un amigo te quitó: si no, quedaría como una solicitud tuya).
  function forget(auth) {
    store.friends = store.friends.filter((f) => f.auth !== auth);
    presence.delete(auth);
    relations?.friends.delete(auth);
    relations?.outgoing.delete(auth);
    if (confirming?.key === auth) confirming = null;
    if (renaming === auth) renaming = null;
    if (openChat === auth) openChat = null;
    delete chats[auth];
    delete unread[auth];
    saveChats();
    saveStore();
    render();
  }

  function declineRequest(auth) {
    relations?.incoming.delete(auth);
    send({ t: "decline", from: auth });
    render();
  }

  // Se puede invitar a un amigo conectado que no está con vos, si estás en una sala que compartís.
  function canInvite(auth) {
    const mine = myStatus().room?.id;
    return !!(mine && welcomed && presence.has(auth) && presence.get(auth).status?.room?.id !== mine);
  }
  function invite(auth) {
    send({ t: "invite", to: auth });
    sentInvites.set(auth, Date.now() + 4000);
    render();
    setTimeout(render, 4100);
  }

  // Unirse a una sala aunque ya estés en otra: primero salís de la tuya (los clientes hasta 2.1.0
  // no se mueven de sala si no). Si tiene contraseña se pide antes, con el diálogo del cliente.
  let joinTimer = null;
  async function joinRoom(room) {
    if (!room?.id) return;
    confirming = null;
    let password = null;
    if (room.password) {
      password = await askPassword(room.name);
      if (password === null) return render();
    }
    clearTimeout(joinTimer);
    for (const [from, inv] of invites) if (inv.room.id === room.id) invites.delete(from);
    const go = () => app.joinRoom(room.id, { password });
    if (app.room && typeof app.navigate === "function") {
      app.navigate("roomList");
      joinTimer = setTimeout(go, 300);
    } else {
      go();
    }
    render();
  }
  cleanups.push(() => clearTimeout(joinTimer));

  // Si sos el host, irte cierra tu sala: se pide confirmación (se decide al tocar, no al dibujar:
  // pudiste haber creado tu sala después).
  function tryJoin(key, room) {
    if (!app.room?.isHost) return joinRoom(room);
    confirming = { key, join: true, title: t("hostQ"), sub: t("hostSub"), ok: t("closeMyRoom"), run: () => joinRoom(room) };
    render();
  }
  function askRemove(auth) {
    renaming = null;
    confirming = { key: auth, title: t("removeQ", { name: displayName(auth) }), sub: t("removeSub"), ok: t("remove"), run: () => removeFriend(auth) };
    render();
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
  const unreadTotal = () => Object.values(unread).reduce((a, b) => a + (Number(b) || 0), 0);
  let openChat = null; // auth de la conversación abierta en el panel
  let chatDraft = "";
  let focusChat = false;
  let lastFrom = null; // el último que te escribió (para /r)

  function pushMessage(auth, m) {
    const list = (chats[auth] ||= []);
    list.push(m);
    if (list.length > MAX_HISTORY) list.splice(0, list.length - MAX_HISTORY);
    saveChats();
  }

  // Manda un mensaje; devuelve un error para mostrar, o null.
  function sendDm(auth, value) {
    const body = String(value || "").trim().slice(0, MAX_DM);
    if (!body) return t("dmEmpty");
    if (!relations?.friends.has(auth)) return t("dmNotFriend");
    const id = Math.random().toString(36).slice(2, 10);
    pushMessage(auth, { out: true, text: body, at: Date.now(), id, state: welcomed ? "sending" : "failed" });
    if (welcomed) {
      send({ t: "dm", to: auth, text: body, id });
      // Un servidor que no contesta (o no sabe de mensajes) no lo deja "enviando" para siempre.
      setTimeout(() => onDmAck({ to: auth, id, timeout: true }, false), 15000);
    }
    render();
    return welcomed ? null : t("dmOffline");
  }

  function onDmAck(msg, ok) {
    const m = (chats[msg.to] || []).find((x) => x.id === msg.id);
    if (!m || (msg.timeout && m.state !== "sending")) return;
    m.state = ok ? (msg.queued ? "queued" : "sent") : "failed";
    saveChats();
    render();
  }

  // Lo que se estaba mandando cuando se cortó la conexión no llegó.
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
    const body = msg.text.slice(0, MAX_DM);
    pushMessage(msg.from, { out: false, text: body, at: Number(msg.at) || Date.now() });
    lastFrom = msg.from;
    const reading = openChat === msg.from && !panel.hidden;
    if (!reading) {
      unread[msg.from] = (unread[msg.from] || 0) + 1;
      saveChats();
      if (app.variables.avisarMensajes) {
        const line = t("dmFrom", { name: displayName(msg.from), text: body });
        if (app.room) app.notice(line);
        else app.toast(line, { duration: 5000 });
      }
    }
    render();
  }

  function openChatWith(auth) {
    openChat = auth;
    chatDraft = "";
    delete unread[auth];
    saveChats();
    confirming = renaming = null;
    focusChat = true;
    if (panel.hidden) show();
    else render();
  }

  // El amigo al que se refiere un nombre escrito en el chat: su auth, o el nombre que le pusiste o
  // el que usa (alcanza con el principio). { auth } o { error }.
  function friendByName(query) {
    const q = String(query || "").trim().toLowerCase();
    if (!q) return { error: t("dmMissing") };
    const friends = store.friends.filter((f) => relations?.friends.has(f.auth));
    const names = (f) => [f.alias, liveName(f.auth), displayName(f.auth)].filter(Boolean).map((n) => n.toLowerCase());
    const exact = friends.filter((f) => f.auth.toLowerCase() === q || names(f).includes(q));
    const found = exact.length ? exact : friends.filter((f) => names(f).some((n) => n.startsWith(q)));
    if (found.length === 1) return { auth: found[0].auth };
    if (!found.length) return { error: t("dmNone", { q: query }) };
    return { error: t("dmMany", { list: found.map((f) => displayName(f.auth)).join(", ") }) };
  }

  function dmFromChat(auth, words) {
    const body = words.join(" ");
    const error = sendDm(auth, body);
    app.notice(error ? `${t("title")}: ${error}` : t("dmTo", { name: displayName(auth), text: body.trim().slice(0, MAX_DM) }));
  }

  // ── Lista pública ──────────────────────────────────────────────────────────
  // Todos los que usan el plugin (salvo los que se salieron), con lo que el servidor deja ver.
  // Servidores sin lista pública no contestan: después de unos segundos se dice eso.
  const listing = () => ({
    listed: !!app.variables.listaPublica,
    publicRoom: !!(app.variables.listaPublica && app.variables.salaEnListaPublica && app.variables.compartirSala),
  });
  const sendListing = () => {
    const { listed, publicRoom } = listing();
    send({ t: "listing", listed, room: publicRoom });
  };
  let tab = "friends"; // "friends" o "all"
  let directory = null; // { q, total, players } de la última respuesta
  let dirQuery = "";
  let dirTimer = null;
  let dirAskedAt = 0;
  let dirWaitingSince = 0;
  const DIR_EVERY = 2100; // el servidor contesta una vez cada 2 s
  cleanups.push(() => clearTimeout(dirTimer));

  function askDirectory(delay = 400) {
    clearTimeout(dirTimer);
    const wait = Math.max(delay, DIR_EVERY - (Date.now() - dirAskedAt));
    dirTimer = setTimeout(() => {
      if (!welcomed) return;
      dirAskedAt = Date.now();
      if (!dirWaitingSince) dirWaitingSince = dirAskedAt;
      send({ t: "directory", q: dirQuery.trim() });
      setTimeout(render, 5200); // por si no contesta
    }, wait);
  }

  function onDirectory(msg) {
    if (!Array.isArray(msg.players)) return;
    dirWaitingSince = 0;
    directory = {
      q: String(msg.q ?? ""),
      total: Number(msg.total) || msg.players.length,
      players: msg.players.filter((p) => AUTH.test(p?.auth)).map((p) => ({
        auth: p.auth, name: text(p.name), avatar: p.avatar ?? null, online: !!p.online,
        lastSeen: Number(p.lastSeen) || null, room: p.room && typeof p.room === "object" ? p.room : null,
      })),
    };
    render();
  }

  // ── Solicitud desde la lista de jugadores de la sala ───────────────────────
  // El clic derecho a un jugador abre el menú del cliente (dar admin, expulsar…): ahí se agrega un
  // botón para mandarle una solicitud. El host ve el auth de cada jugador; los demás no, así que se
  // le pregunta al servidor quién es ese jugador de esa sala (sale si usa el plugin y comparte su sala).
  const whoisWaiting = new Map(); // "sala:id" → [resolve]
  // Resuelve el auth, null si nadie con el plugin es ese jugador, o undefined si no se pudo saber.
  function whoIs(roomId, id) {
    return new Promise((resolve) => {
      if (!welcomed || !roomId || !Number.isInteger(id)) return resolve(undefined);
      const key = roomId + ":" + id;
      const list = whoisWaiting.get(key) ?? [];
      list.push(resolve);
      whoisWaiting.set(key, list);
      if (list.length === 1) send({ t: "whois", room: roomId, id });
      setTimeout(() => {
        const waiting = whoisWaiting.get(key);
        if (!waiting?.includes(resolve)) return;
        waiting.splice(waiting.indexOf(resolve), 1);
        if (!waiting.length) whoisWaiting.delete(key);
        resolve(undefined); // un servidor sin whois no contesta
      }, 4000);
    });
  }
  function onWhois(msg) {
    const key = msg.room + ":" + msg.id;
    const list = whoisWaiting.get(key);
    whoisWaiting.delete(key);
    list?.forEach((resolve) => resolve(AUTH.test(msg.auth ?? "") ? msg.auth : null));
  }
  const authOfPlayer = (player) => (AUTH.test(player?.auth ?? "") ? Promise.resolve(player.auth) : whoIs(roomIdOf(app.room), player?.id));

  // El jugador al que le hiciste clic derecho (o tocaste) en la lista, para reconocer su menú.
  let pickedPlayer = null; // { player, at }
  function pickPlayer(e) {
    const item = e.target?.closest?.(".player-list-item");
    const players = app.room?.players;
    if (!item || !Array.isArray(players)) return;
    const name = item.querySelector('[data-hook="name"]')?.textContent ?? "";
    const flag = /\bf-(\S+)/.exec(item.querySelector('[data-hook="flag"]')?.className ?? "")?.[1];
    const same = players.filter((p) => p?.name === name);
    const player = same.find((p) => !flag || p.flag === flag) ?? same[0];
    pickedPlayer = player ? { player, at: Date.now() } : null;
  }
  listen(document, "contextmenu", pickPlayer, true);
  listen(document, "pointerup", (e) => e.pointerType !== "mouse" && pickPlayer(e), true);

  function addPlayerButton(dialog, player) {
    const buttons = [...dialog.querySelectorAll(":scope > button")];
    const close = buttons[buttons.length - 1];
    const btn = el("button", { type: "button", textContent: t("pLooking"), disabled: true });
    dialog.insertBefore(btn, close ?? null);
    // Si no sos el host, el servidor solo te dice quién es si vos también compartís la sala.
    if (!AUTH.test(player?.auth ?? "") && !app.variables.compartirSala) {
      btn.textContent = t("pNeedShare");
      return;
    }
    authOfPlayer(player).then((auth) => {
      if (!btn.isConnected) return;
      const set = (label, enabled, run) => {
        btn.textContent = label;
        btn.disabled = !enabled;
        btn.onclick = run ?? null;
      };
      if (auth === undefined) return set(t("pUnknown"), false);
      if (auth === null) return set(t("pNoPlugin"), false);
      if (auth === me().auth) return btn.remove();
      if (relations?.friends.has(auth)) return set(t("pFriend"), false);
      if (findFriend(auth)) return set(t("pSent"), false);
      set(relations?.incoming.has(auth) ? t("pAccept") : t("pAdd"), true, () => {
        const error = addFriend(auth, "");
        app.toast(error || t("tSent", { name: player.name || displayName(auth) }), { duration: 3000 });
        close?.click(); // cierra el menú, como sus otros botones
      });
    });
  }

  // Cuando aparece el menú del jugador elegido (un .dialog con su nombre de título), se le agrega
  // el botón. Solo se mira un momento después del clic.
  const playerMenus = new MutationObserver(() => {
    if (!pickedPlayer || Date.now() - pickedPlayer.at > 3000) return;
    for (const dialog of document.querySelectorAll(".dialog")) {
      if (dialog.dataset.hbfAdd || dialog.closest(".hbf-panel, .hbf-overlay")) continue;
      if (dialog.querySelector(":scope > h1")?.textContent !== pickedPlayer.player.name) continue;
      dialog.dataset.hbfAdd = "1";
      const { player } = pickedPlayer;
      pickedPlayer = null;
      if (player.id === app.room?.currentPlayer?.id) return;
      addPlayerButton(dialog, player);
      return;
    }
  });
  playerMenus.observe(document.body, { childList: true, subtree: true });
  cleanups.push(() => playerMenus.disconnect());

  // ── Nombres ────────────────────────────────────────────────────────────────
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
    if (s < 60) return t("justNow");
    if (s < 3600) return t("minAgo", { n: Math.floor(s / 60) });
    if (s < 86400) return t("hAgo", { n: Math.floor(s / 3600) });
    const d = Math.floor(s / 86400);
    return d === 1 ? t("yesterday") : t("daysAgo", { n: d });
  }

  // ── Estilos ────────────────────────────────────────────────────────────────
  // La base es la del cliente (.dialog con su título, botones y campos; los iconos fontello): acá
  // solo va lo propio del panel, con las variables del tema.
  const style = document.createElement("style");
  style.textContent = `
.hbf-panel { position: fixed; top: 0; right: 0; bottom: 0; width: 360px; max-width: 100vw; z-index: 900; display: flex;
  font-family: "Open Sans", sans-serif; font-size: 14px; color: var(--text-primary, #fff); box-shadow: -6px 0 24px rgba(0,0,0,.45); }
.hbf-panel[hidden] { display: none; }
.hbf-panel > .dialog { flex: 1; min-width: 0; border-radius: 0; padding: 8px 12px 0; }
.hbf-panel .dialog > h1.hbf-head { display: flex; align-items: center; gap: 8px; flex: none; margin-bottom: 8px !important; }
.hbf-head .hbf-title { white-space: nowrap; }
.hbf-state { margin-left: auto; display: flex; align-items: center; gap: 5px; min-width: 0; font-size: 12px; font-weight: 400;
  color: var(--text-secondary, #bfbfbf); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.hbf-state i, .hbf-st { font-size: 9px; color: var(--text-muted, #888); }
.hbf-state.ok i, .hbf-st.on { color: var(--btn-success-hover, #46b83d); }
.hbf-state.bad i { color: var(--btn-danger, #c13535); }
.hbf-st.game { color: var(--text-admin, #ffdb72); }
.hbf-body { flex: 1; min-height: 0; overflow-y: auto; margin: 0 -12px; padding: 0 12px 14px; user-select: text; }
.hbf-body::-webkit-scrollbar { width: 8px; }
.hbf-body::-webkit-scrollbar-thumb { background: var(--scrollbar-thumb, #445661); border-radius: 4px; }
.hbf-body::-webkit-scrollbar-thumb:hover { background: var(--scrollbar-thumb-hover, #59717f); }
.hbf-section { display: flex; justify-content: space-between; gap: 8px; margin-top: 10px; line-height: 25px; font-weight: 600;
  color: var(--text-secondary, #bfbfbf); border-bottom: 2px solid var(--separator-color, gray); user-select: none; }
.hbf-section span:last-child { font-weight: 400; }
.hbf-row { display: flex; gap: 6px; align-items: center; margin-top: 6px; }
.hbf-panel input:not([type=range]) { flex: 1; min-width: 0; height: 30px; font: inherit; }
.hbf-panel input::placeholder { color: var(--text-muted, #888); }
.hbf-panel input:focus { outline: none; }
.hbf-panel .dialog button { flex: none; white-space: nowrap; }
.hbf-panel .dialog button.hbf-sm { padding: 5px 10px; font-size: 13px; }
.hbf-panel .dialog button.hbf-ok { background-color: var(--btn-success, #3a9933); }
.hbf-panel .dialog button.hbf-ok:hover { background-color: var(--btn-success-hover, #46b83d); }
.hbf-panel .dialog button.hbf-ok:active { background-color: var(--btn-success-active, #2e7a29); }
.hbf-panel .dialog button.hbf-no { background-color: var(--btn-danger, #c13535); }
.hbf-panel .dialog button.hbf-no:hover { background-color: var(--btn-danger-hover, #cf5050); }
.hbf-panel .dialog button.hbf-no:active { background-color: var(--btn-danger-active, #a12c2c); }
.hbf-panel .dialog button.hbf-icon { background: none; padding: 4px 6px; font-size: 14px; color: var(--text-secondary, #bfbfbf); }
.hbf-panel .dialog button.hbf-icon:hover { background-color: var(--bg-hover, #2f3c43); color: var(--text-primary, #fff); }
.hbf-panel .dialog button.hbf-x { visibility: hidden; }
.hbf-panel .dialog button.hbf-x:hover { background-color: var(--btn-danger, #c13535); }
.hbf-item:hover .hbf-x { visibility: visible; }
.hbf-me { display: flex; align-items: center; gap: 8px; margin-top: 6px; }
.hbf-auth { flex: 1; min-width: 0; font-family: monospace; font-size: 12px; color: var(--text-secondary, #bfbfbf);
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hbf-error { margin-top: 6px; color: var(--team-red-text, #ff8686); font-size: 13px; }
.hbf-empty { padding: 14px 8px; color: var(--text-secondary, #bfbfbf); font-size: 13px; text-align: center; line-height: 1.5; }
.hbf-list { display: flex; flex-direction: column; user-select: none; }
.hbf-item { display: flex; gap: 8px; align-items: center; padding: 4px 6px; min-height: 30px; }
.hbf-item:nth-child(odd) { background-color: var(--bg-odd-row, #222c31); }
.hbf-item:hover { background-color: var(--bg-hover, #2f3c43); }
.hbf-item.hl { background-color: var(--bg-selected, #3a4952); }
.hbf-item.off { color: var(--text-secondary, #bfbfbf); }
.hbf-item.off .hbf-pic { filter: grayscale(1); opacity: .6; }
.hbf-info { flex: 1; min-width: 0; line-height: 18px; }
.hbf-name { font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hbf-sub { font-size: 12px; color: var(--text-secondary, #bfbfbf); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hbf-sub b { color: var(--text-notice, #8ed2ab); font-weight: 600; }
.hbf-sub .hbf-st { margin-right: 3px; }
.hbf-sub .icon-lock { font-size: 11px; }
.hbf-pic { width: 28px; height: 28px; flex: none; border-radius: 3px; overflow: hidden; display: flex; align-items: center; justify-content: center;
  background-color: var(--btn-primary, #244967); color: var(--text-primary, #fff); font-weight: 700; font-size: 13px; }
.hbf-pic img { width: 100%; height: 100%; object-fit: cover; display: block; }
.hbf-confirm { flex-wrap: wrap; }
.hbf-confirm .hbf-name, .hbf-confirm .hbf-sub { white-space: normal; }
.hbf-actions { display: flex; gap: 4px; flex: none; align-items: center; }
.hbf-confirm .hbf-actions { width: 100%; justify-content: flex-end; }
.hbf-sent { font-size: 13px; font-weight: 700; color: var(--btn-success-hover, #46b83d); white-space: nowrap; }
.hbf-body.hbf-chatmode { overflow: hidden; display: flex; flex-direction: column; padding-bottom: 12px; }
.hbf-chathead { display: flex; gap: 8px; align-items: center; flex: none; padding-bottom: 6px; border-bottom: 2px solid var(--separator-color, gray); }
.hbf-msgs { flex: 1; min-height: 0; overflow-y: auto; display: flex; flex-direction: column; gap: 6px; padding: 8px 2px; }
.hbf-msgs::-webkit-scrollbar { width: 8px; }
.hbf-msgs::-webkit-scrollbar-thumb { background: var(--scrollbar-thumb, #445661); border-radius: 4px; }
.hbf-msg { max-width: 82%; padding: 5px 10px; border-radius: 5px; align-self: flex-start; white-space: pre-wrap; overflow-wrap: anywhere;
  background-color: var(--bg-odd-row, #222c31); user-select: text; }
.hbf-msg.out { align-self: flex-end; background-color: var(--btn-primary, #244967); }
.hbf-msg.failed { background-color: var(--btn-danger, #c13535); }
.hbf-msg small { display: block; margin-top: 2px; font-size: 10px; color: var(--text-secondary, #bfbfbf); }
.hbf-open { cursor: pointer; }
.hbf-panel .hbf-tabs { display: flex; gap: 4px; flex: none; margin-bottom: 8px; }
.hbf-panel .hbf-tabs[hidden] { display: none; }
.hbf-panel .dialog .hbf-tabs button { flex: 1; padding: 6px 10px; font-size: 14px; background-color: var(--bg-secondary, #111619);
  color: var(--text-secondary, #bfbfbf); }
.hbf-panel .dialog .hbf-tabs button:hover { background-color: var(--bg-hover, #2f3c43); color: var(--text-primary, #fff); }
.hbf-panel .dialog .hbf-tabs button.sel { background-color: var(--btn-primary, #244967); color: var(--text-primary, #fff); }
.hbf-muted { font-size: 13px; color: var(--text-secondary, #bfbfbf); white-space: nowrap; }
.hbf-menu { position: fixed; z-index: 1001; min-width: 170px; padding: 4px 0; box-sizing: border-box; border-radius: 5px;
  background-color: var(--bg-primary, #1a2125); backdrop-filter: blur(var(--theme-blur, 0px)); box-shadow: 0 6px 20px rgba(0,0,0,.55);
  font: 14px "Open Sans", sans-serif; color: var(--text-primary, #fff); user-select: none; }
.hbf-menu button { display: block; width: 100%; padding: 6px 14px; border: 0; background: none; color: inherit; font: inherit;
  text-align: left; white-space: nowrap; cursor: pointer; }
.hbf-menu button:hover { background-color: var(--bg-hover, #2f3c43); }
.hbf-menu button.danger:hover { background-color: var(--btn-danger, #c13535); }
.hbf-menu button:disabled { color: var(--text-muted, #888); background: none; cursor: default; }
.hbf-menu hr { height: 2px; margin: 4px 0; border: 0; background-color: var(--separator-color, gray); }
.hbf-overlay { position: fixed; inset: 0; z-index: 1002; background-color: rgba(0, 0, 0, .4); }
.hbf-overlay p { line-height: 1.4em; margin-bottom: 8px; }
.hbf-overlay input { height: 30px; }
.hbf-overlay .buttons { margin-top: 8px; }
/* Pantallas táctiles: sin mouse no hay "pasar por encima", así que todo se ve y es más grande. */
@media (hover: none) {
  .hbf-panel .dialog button.hbf-x { visibility: visible; }
  .hbf-panel .dialog button.hbf-sm { padding: 8px 12px; }
  .hbf-panel .dialog button.hbf-icon { padding: 8px 10px; font-size: 18px; }
  .hbf-panel input:not([type=range]) { height: 38px; font-size: 16px; }
  .hbf-item { padding: 6px; }
}
/* Pantallas chicas (celular): el panel ocupa el ancho, respeta el notch, y una fila con muchos
   botones los pasa abajo del nombre para que el nombre y la sala se lean. */
.hbf-panel > .dialog { padding-top: max(8px, env(safe-area-inset-top)); padding-right: max(12px, env(safe-area-inset-right));
  padding-bottom: env(safe-area-inset-bottom); }
@media (max-width: 600px) { .hbf-panel { width: min(100vw, 420px); } }
@media (max-width: 480px) {
  .hbf-item:has(> .hbf-actions > :nth-child(4)) { flex-wrap: wrap; }
  .hbf-item:has(> .hbf-actions > :nth-child(4)) > .hbf-info { flex-basis: calc(100% - 44px); }
  .hbf-item:has(> .hbf-actions > :nth-child(4)) > .hbf-actions { width: 100%; justify-content: flex-end; }
  .hbf-body > .hbf-row:has(> button) { flex-wrap: wrap; }
  .hbf-body > .hbf-row > input:not([type=range]) { flex-basis: 140px; }
}
/* Poca altura (celular acostado): título y pestañas más chicos para dejarle lugar a la lista. */
@media (max-height: 500px) {
  .hbf-panel .dialog > h1.hbf-head { font-size: 16px; padding-top: 2px; padding-bottom: 3px; margin-bottom: 6px !important; }
  .hbf-panel .hbf-tabs { margin-bottom: 4px; }
  .hbf-panel .dialog .hbf-tabs button { padding: 4px 10px; font-size: 13px; }
  .hbf-section { margin-top: 6px; line-height: 22px; }
}
`;
  document.head.appendChild(style);
  cleanups.push(() => style.remove());

  // ── Elementos ──────────────────────────────────────────────────────────────
  const el = (tag, props = {}, ...children) => {
    const node = document.createElement(tag);
    for (const [k, v] of Object.entries(props)) {
      if (k === "class") node.className = v;
      else if (k === "data") Object.assign(node.dataset, v);
      else if (k.startsWith("on")) node.addEventListener(k.slice(2), v);
      else node[k] = v;
    }
    children.flat().forEach((c) => c != null && c !== false && node.append(c));
    return node;
  };
  const icon = (name, cls = "") => el("i", { class: `icon-${name} ${cls}`.trim() });
  const button = (label, onClick, cls = "hbf-sm") => el("button", { type: "button", class: cls, textContent: label, onclick: onClick });
  const iconButton = (name, title, onClick, cls = "") => el("button", { type: "button", class: `hbf-icon ${cls}`.trim(), title, onclick: onClick }, icon(name));
  // Las teclas que se escriben en algo del plugin no tienen que mover al jugador.
  const keepKeys = (node) => ["keydown", "keyup", "keypress"].forEach((type) => node.addEventListener(type, (e) => e.stopPropagation()));

  // ── Diálogo de contraseña (el mismo que usa el cliente al entrar a una sala) ─
  let closePassword = null;
  function askPassword(roomName) {
    closePassword?.(null);
    return new Promise((resolve) => {
      const input = el("input", { type: "password", placeholder: t("pwPh") });
      const overlay = el("div", { class: "hbf-overlay" });
      const finish = (value) => {
        if (closePassword !== finish) return;
        closePassword = null;
        overlay.remove();
        resolve(value);
      };
      closePassword = finish;
      overlay.append(el("div", { class: "room-password-view" },
        el("form", { class: "dialog", onsubmit: (e) => { e.preventDefault(); finish(input.value); } },
          el("h1", { textContent: t("pwTitle") }),
          el("p", { textContent: t("pwMsg", { room: roomName || t("theirRoom") }) }),
          input,
          el("div", { class: "buttons" },
            el("button", { type: "submit", textContent: t("join") }),
            el("button", { type: "button", textContent: t("cancel"), onclick: () => finish(null) })))));
      keepKeys(overlay);
      overlay.addEventListener("keydown", (e) => e.key === "Escape" && finish(null));
      overlay.addEventListener("pointerdown", (e) => e.target === overlay.firstChild && finish(null));
      document.body.append(overlay);
      setTimeout(() => input.focus());
    });
  }
  cleanups.push(() => closePassword?.(null));

  // ── Menú del clic derecho ──────────────────────────────────────────────────
  let menu = null;
  function closeMenu() {
    menu?.remove();
    menu = null;
  }
  function openMenu(x, y, items) {
    closeMenu();
    menu = el("div", { class: "hbf-menu", oncontextmenu: (e) => e.preventDefault() },
      items.map((item) => (item === "-" ? el("hr") : el("button", {
        type: "button", textContent: item.label, className: item.danger ? "danger" : "", disabled: !!item.disabled,
        onclick: () => { closeMenu(); item.run(); },
      }))));
    document.body.append(menu);
    // Que no se salga de la ventana.
    const r = menu.getBoundingClientRect();
    menu.style.left = Math.max(4, Math.min(x, window.innerWidth - r.width - 4)) + "px";
    menu.style.top = Math.max(4, Math.min(y, window.innerHeight - r.height - 4)) + "px";
  }
  listen(window, "pointerdown", (e) => menu && !menu.contains(e.target) && closeMenu(), true);
  listen(window, "keydown", (e) => menu && e.key === "Escape" && closeMenu(), true);
  listen(window, "blur", closeMenu);
  listen(window, "resize", closeMenu);
  cleanups.push(closeMenu);

  function inputMenu(input) {
    const start = input.selectionStart ?? 0, end = input.selectionEnd ?? 0;
    const selected = input.value.slice(start, end);
    const put = (value) => {
      input.focus();
      input.setRangeText(value, start, end, "end");
      input.dispatchEvent(new Event("input"));
    };
    return [
      { label: t("mPaste"), run: async () => put((await readClipboard()).trim()) },
      { label: t("copy"), disabled: !selected, run: () => writeClipboard(selected) },
      { label: t("mCut"), disabled: !selected, run: () => { writeClipboard(selected); put(""); } },
      { label: t("mSelectAll"), disabled: !input.value, run: () => { input.focus(); input.select(); } },
    ];
  }

  function rowMenu(auth, kind) {
    if (kind === "friend") {
      const room = presence.get(auth)?.status?.room;
      const sameRoom = room?.id && app.room && roomIdOf(app.room) === room.id;
      return [
        { label: t("mJoin"), disabled: !room?.id || sameRoom, run: () => tryJoin(auth, room) },
        { label: t("mInvite"), disabled: !canInvite(auth), run: () => invite(auth) },
        { label: t("mMessage"), run: () => openChatWith(auth) },
        { label: t("mCopyAuth"), run: () => copyAuth(auth) },
        { label: t("mRename"), run: () => startRename(auth) },
        "-",
        { label: t("mRemove"), danger: true, run: () => askRemove(auth) },
      ];
    }
    if (kind === "invite") {
      const room = invites.get(auth)?.room;
      return [
        { label: t("join"), disabled: !room, run: () => tryJoin("inv:" + auth, room) },
        { label: t("dismiss"), run: () => { invites.delete(auth); render(); } },
      ];
    }
    if (kind === "incoming") {
      return [
        { label: t("accept"), run: () => addFriend(auth) },
        { label: t("decline"), danger: true, run: () => declineRequest(auth) },
        "-",
        { label: t("mCopyAuth"), run: () => copyAuth(auth) },
      ];
    }
    if (kind === "mate") {
      const known = !!findFriend(auth);
      return [{ label: t("dirAdd"), disabled: known, run: () => addFriend(auth) }, "-", { label: t("mCopyAuth"), run: () => copyAuth(auth) }];
    }
    if (kind === "public") {
      const known = !!findFriend(auth);
      return [{ label: t("dirAdd"), disabled: known, run: () => addFriend(auth) }, { label: t("mCopyAuth"), run: () => copyAuth(auth) }];
    }
    return [{ label: t("mCopyAuth"), run: () => copyAuth(auth) }, "-", { label: t("mCancelReq"), danger: true, run: () => removeFriend(auth) }];
  }

  // ── Panel ──────────────────────────────────────────────────────────────────
  const panel = el("div", { class: "hbf-panel", hidden: true });
  keepKeys(panel);
  const headTitle = el("span", { class: "hbf-title" });
  const headState = el("span", { class: "hbf-state" });
  const closeBtn = iconButton("cancel", "", () => hide());
  const body = el("div", { class: "hbf-body" });
  const tabs = el("div", { class: "hbf-tabs" });
  function setTab(next) {
    tab = next;
    confirming = renaming = null;
    body.scrollTop = 0;
    if (tab === "all") askDirectory(0);
    render();
  }
  panel.append(el("div", { class: "dialog" }, el("h1", { class: "hbf-head" }, headTitle, headState, closeBtn), tabs, body));
  document.body.appendChild(panel);
  cleanups.push(() => panel.remove());

  panel.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    const input = e.target.closest("input");
    const row = e.target.closest(".hbf-item[data-kind]");
    let items;
    if (input) items = inputMenu(input);
    else if (row) items = rowMenu(row.dataset.auth, row.dataset.kind);
    else items = [
      { label: t("mCopyMine"), disabled: !me().auth, run: () => copyAuth(me().auth) },
      { label: t("mClose"), run: hide },
    ];
    openMenu(e.clientX, e.clientY, items);
  });
  // Escape cancela lo que estés haciendo en una fila; si no hay nada, cierra el panel.
  panel.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || menu) return;
    if (confirming || renaming || openChat) {
      if (confirming || renaming) confirming = renaming = null;
      else openChat = null;
      render();
    } else {
      hide();
    }
  });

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
      if (renderLater && !pressing) render();
    }, 0);
  };
  listen(window, "pointerup", endPress, true);
  listen(window, "pointercancel", endPress, true);

  // Las fotos ya cargadas se reusan (un elemento por foto): un GIF no vuelve a empezar ni se
  // descarga de nuevo cada vez que se redibuja el panel.
  const pics = new Map(); // url → <img>
  const brokenPics = new Set();
  const usedPics = new Set(); // las que ya se pusieron en este redibujo
  function avatar(auth, hash, name = displayName(auth), ownUrl = null) {
    const pic = el("div", { class: "hbf-pic", textContent: (String(name).replace(/[^\p{L}\p{N}]/gu, "")[0] || "?").toUpperCase() });
    const url = ownUrl ?? avatarUrl(auth, hash);
    if (!url || brokenPics.has(url)) return pic;
    let img = pics.get(url);
    // La misma foto dos veces en el panel (invitación y lista): la segunda es una copia.
    if (img && usedPics.has(url)) img = img.cloneNode();
    if (!img) {
      img = el("img", { src: url, alt: "", draggable: false });
      img.onerror = () => {
        brokenPics.add(url);
        pics.delete(url);
        render();
      };
      pics.set(url, img);
    }
    usedPics.add(url);
    pic.textContent = "";
    pic.append(img);
    return pic;
  }
  const friendPic = (auth) => presence.get(auth)?.avatar ?? relations?.friends.get(auth)?.avatar ?? null;

  // ── Filas ──────────────────────────────────────────────────────────────────
  let addError = "";
  let draftAuth = "";
  let draftAlias = "";
  // Una fila que pide confirmación ({ key, title, sub, ok, run }) y la del amigo que se renombra.
  let confirming = null;
  let renaming = null;
  let renameDraft = "";
  let renameJustStarted = false;

  function startRename(auth) {
    renaming = auth;
    renameDraft = findFriend(auth)?.alias || "";
    renameJustStarted = true;
    confirming = null;
    render();
  }
  function saveRename(auth, alias) {
    const friend = findFriend(auth);
    if (friend) friend.alias = String(alias || "").trim().slice(0, 25);
    saveStore();
    renaming = null;
    render();
  }

  const info = (name, sub) => el("div", { class: "hbf-info" },
    el("div", { class: "hbf-name", textContent: name }),
    sub instanceof Node ? sub : el("div", { class: "hbf-sub", textContent: sub }));

  function confirmRow(auth, c) {
    return el("div", { class: "hbf-item hl hbf-confirm" },
      avatar(auth, friendPic(auth)), info(c.title, c.sub),
      el("div", { class: "hbf-actions" },
        button(c.ok, () => { confirming = null; c.run(); }, "hbf-sm hbf-no"),
        button(t("cancel"), () => { confirming = null; render(); })));
  }

  // "Sala X 3/12 🔒" de la línea de abajo.
  function roomLine(sub, room) {
    sub.append(el("b", { textContent: room.name || t("room") }));
    if (room.players != null) sub.append(` ${room.players}${room.maxPlayers ? "/" + room.maxPlayers : ""}`);
    if (room.password) sub.append(" ", icon("lock"));
    sub.title = room.name || "";
  }

  function friendRow(auth) {
    if (confirming?.key === auth) return confirmRow(auth, confirming);
    if (renaming === auth) {
      const input = el("input", { value: renameDraft, placeholder: liveName(auth) || t("name"), maxLength: 25, oninput: (e) => { renameDraft = e.target.value; } });
      input.dataset.hbf = "rename";
      input.addEventListener("keydown", (e) => e.key === "Enter" && saveRename(auth, input.value));
      if (renameJustStarted) {
        renameJustStarted = false;
        setTimeout(() => { input.focus(); input.select(); });
      }
      return el("div", { class: "hbf-item hl", title: auth },
        avatar(auth, friendPic(auth)), input,
        el("div", { class: "hbf-actions" },
          button(t("save"), () => saveRename(auth, input.value), "hbf-sm hbf-ok"),
          iconButton("cancel", t("cancel"), () => { renaming = null; render(); })));
    }
    const p = presence.get(auth);
    const room = p?.status?.room;
    const inGame = !!(room || p?.status?.screen === "game");
    const sameRoom = !!(room?.id && app.room && roomIdOf(app.room) === room.id);
    const sub = el("div", { class: "hbf-sub" }, icon("circle", `hbf-st ${p ? (inGame ? "game" : "on") : ""}`));
    if (p && room) {
      roomLine(sub, room);
      if (sameRoom) sub.append(` · ${t("withYou")}`);
    } else if (p) {
      sub.append(STRINGS.en["s_" + p.status?.screen] ? t("s_" + p.status.screen) : t("online"));
    } else if (connState !== "connected") {
      sub.append("—");
    } else {
      const seen = relations?.friends.get(auth)?.lastSeen;
      sub.append(seen ? `${t("offline")} · ${ago(seen)}` : t("offline"));
    }
    const invited = (sentInvites.get(auth) ?? 0) > Date.now();
    return el("div", { class: `hbf-item ${p ? "" : "off"}`, title: auth, data: { auth, kind: "friend" } },
      avatar(auth, friendPic(auth)),
      el("div", { class: "hbf-info hbf-open", title: t("mMessage"), onclick: () => openChatWith(auth) },
        el("div", { class: "hbf-name", textContent: displayName(auth) }), sub),
      el("div", { class: "hbf-actions" },
        room?.id && !sameRoom ? button(t("join"), () => tryJoin(auth, room), "hbf-sm hbf-ok") : null,
        canInvite(auth) ? (invited ? el("span", { class: "hbf-sent", textContent: t("invited") }) : button(t("invite"), () => invite(auth))) : null,
        el("button", {
          type: "button", class: `hbf-sm ${unread[auth] ? "hbf-no" : ""}`.trim(), onclick: () => openChatWith(auth),
          textContent: unread[auth] ? `${t("dmBtn")} ${unread[auth]}` : t("dmBtn"),
          title: unread[auth] ? t("dmUnread", { n: unread[auth] }) : t("dmTitle"),
        }),
        iconButton("cancel", t("mRemove"), () => askRemove(auth), "hbf-x")));
  }

  const clock = (at) => new Date(at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  function chatView(auth) {
    const p = presence.get(auth);
    const where = p ? (p.status?.room?.name ? t("chatIn", { room: p.status.room.name })
      : STRINGS.en["s_" + p.status?.screen] ? t("s_" + p.status.screen) : t("online")) : t("chatOff");
    const head = el("div", { class: "hbf-chathead" },
      iconButton("left-dir", t("back"), () => { openChat = null; render(); }),
      avatar(auth, friendPic(auth)),
      info(displayName(auth), el("div", { class: "hbf-sub" }, icon("circle", `hbf-st ${p ? "on" : ""}`), where)));
    const list = chats[auth] || [];
    const first = (findFriend(auth)?.alias || liveName(auth) || t("name")).split(" ")[0];
    const msgs = el("div", { class: "hbf-msgs" },
      list.length
        ? list.map((m) => el("div", { class: `hbf-msg ${m.out ? "out" : "in"} ${m.state || ""}` },
          el("span", { textContent: m.text }),
          el("small", { textContent: clock(m.at) + (m.out && m.state && m.state !== "sent" ? t("st_" + m.state) : "") })))
        : el("div", { class: "hbf-empty", textContent: t("chatEmpty", { name: first }) }));
    const input = el("input", { placeholder: t("chatPh"), value: chatDraft, maxLength: MAX_DM, oninput: (e) => { chatDraft = e.target.value; } });
    input.dataset.hbf = "chat";
    const go = () => {
      if (!chatDraft.trim()) return;
      const error = sendDm(auth, chatDraft);
      chatDraft = "";
      focusChat = true;
      render();
      if (error) app.toast(error, { duration: 3000 });
    };
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") go();
    });
    return [head, msgs, el("div", { class: "hbf-row" }, input, button(t("chatSend"), go, "hbf-ok"))];
  }

  function inviteRow(from, inv) {
    const key = "inv:" + from;
    if (confirming?.key === key) return confirmRow(from, confirming);
    const sub = el("div", { class: "hbf-sub" }, t("invitesYou"));
    roomLine(sub, { ...inv.room, players: null });
    return el("div", { class: "hbf-item hl", data: { auth: from, kind: "invite" } },
      avatar(from, friendPic(from)), info(displayName(from), sub),
      el("div", { class: "hbf-actions" },
        button(t("join"), () => tryJoin(key, inv.room), "hbf-sm hbf-ok"),
        iconButton("cancel", t("dismiss"), () => { invites.delete(from); render(); })));
  }

  const incomingRow = (auth, r) => el("div", { class: "hbf-item hl", title: auth, data: { auth, kind: "incoming" } },
    avatar(auth, r.avatar, r.name), info(r.name, t("wantsFriend")),
    el("div", { class: "hbf-actions" },
      button(t("accept"), () => addFriend(auth), "hbf-sm hbf-ok"),
      button(t("decline"), () => declineRequest(auth), "hbf-sm hbf-no")));

  const pendingRow = (auth) => el("div", { class: "hbf-item off", title: auth, data: { auth, kind: "pending" } },
    avatar(auth, null), info(displayName(auth), t("waiting")),
    el("div", { class: "hbf-actions" }, button(t("cancel"), () => removeFriend(auth))));

  const section = (title, extra = "") => el("div", { class: "hbf-section" }, el("span", { textContent: title }), extra ? el("span", { textContent: extra }) : null);

  // ── Dibujo ─────────────────────────────────────────────────────────────────
  const STATE_CLASS = { connected: "ok", disconnected: "bad", badUrl: "bad", noAuth: "bad", elsewhere: "bad" };

  function render() {
    // La barra y los botones del cliente se actualizan siempre; el resto solo si se ve.
    headTitle.textContent = t("title");
    headState.className = `hbf-state ${STATE_CLASS[connState] ?? ""}`;
    headState.title = serverUrl();
    headState.replaceChildren(icon("circle"), t("c_" + connState));
    closeBtn.title = t("close", { keys: keysLabel() });
    syncButtons();
    if (panel.hidden) return;
    if (pressing) {
      renderLater = true;
      return;
    }
    renderLater = false;
    usedPics.clear();

    if (openChat && relations && !relations.friends.has(openChat)) openChat = null;
    tabs.hidden = !!openChat;
    tabs.replaceChildren(...[["friends", t("tabFriends")], ["all", t("tabAll")]].map(([id, label]) =>
      el("button", { type: "button", class: tab === id ? "sel" : "", textContent: label, onclick: () => setTab(id) })));

    body.classList.toggle("hbf-chatmode", !!openChat);
    if (openChat) {
      if (unread[openChat]) {
        delete unread[openChat];
        saveChats();
        syncButtons();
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
    const now = Date.now();
    const restore = () => {
      body.scrollTop = scroll;
      const input = focused && body.querySelector(`[data-hbf="${focused}"]`);
      if (input) {
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
    };

    if (tab === "all") {
      body.replaceChildren(...directoryView());
      restore();
      return;
    }

    const authInput = el("input", { placeholder: t("phAuth"), value: draftAuth, oninput: (e) => { draftAuth = e.target.value; } });
    authInput.dataset.hbf = "auth";
    const aliasInput = el("input", { placeholder: t("phAlias"), value: draftAlias, maxLength: 25, oninput: (e) => { draftAlias = e.target.value; } });
    aliasInput.dataset.hbf = "alias";
    const submit = () => {
      addError = addFriend(draftAuth, draftAlias.trim()) || "";
      if (!addError) draftAuth = draftAlias = "";
      render();
    };
    authInput.addEventListener("keydown", (e) => e.key === "Enter" && submit());
    aliasInput.addEventListener("keydown", (e) => e.key === "Enter" && submit());
    const copyBtn = button(t("copy"), () => {
      writeClipboard(myself.auth || "").then(() => {
        copyBtn.textContent = t("copied");
        setTimeout(() => { copyBtn.textContent = t("copy"); }, 1500);
      });
    });

    for (const [from, inv] of invites) if (inv.until < now || !relations?.friends.has(from)) invites.delete(from);
    // Antes de que conteste el servidor no se sabe quién aceptó: se muestran todos como amigos.
    const accepted = store.friends.filter((f) => !relations || relations.friends.has(f.auth));
    const pending = relations ? store.friends.filter((f) => !relations.friends.has(f.auth)) : [];
    // Primero los que están en una sala, después los conectados y al final los desconectados.
    const rank = (auth) => {
      const p = presence.get(auth);
      return !p ? 2 : p.status?.room || p.status?.screen === "game" ? 0 : 1;
    };
    accepted.sort((a, b) => rank(a.auth) - rank(b.auth) || displayName(a.auth).localeCompare(displayName(b.auth)));
    const incoming = [...(relations?.incoming ?? [])];

    body.replaceChildren(...[
      invites.size ? section(t("secInvites"), String(invites.size)) : null,
      invites.size ? el("div", { class: "hbf-list" }, [...invites].map(([from, inv]) => inviteRow(from, inv))) : null,
      incoming.length ? section(t("secIncoming"), String(incoming.length)) : null,
      incoming.length ? el("div", { class: "hbf-list" }, incoming.map(([auth, r]) => incomingRow(auth, r))) : null,
      ...mateSection(),
      section(t("secFriends"), accepted.length ? t("nOnline", { on: presence.size, all: accepted.length }) : ""),
      accepted.length
        ? el("div", { class: "hbf-list" }, accepted.map((f) => friendRow(f.auth)))
        : el("div", { class: "hbf-empty", textContent: t("empty") }),
      pending.length ? section(t("secOutgoing"), String(pending.length)) : null,
      pending.length ? el("div", { class: "hbf-list" }, pending.map((f) => pendingRow(f.auth))) : null,
      section(t("secAdd")),
      el("div", { class: "hbf-row" }, authInput),
      el("div", { class: "hbf-row" }, aliasInput, button(t("send"), submit, "hbf-ok")),
      addError ? el("div", { class: "hbf-error", textContent: addError }) : null,
      section(t("secYou")),
      el("div", { class: "hbf-me" },
        avatar(myself.auth || "?", serverAvatar, myself.name || "?", myAvatarUrl),
        el("span", { class: "hbf-auth", textContent: myself.auth || "…", title: myself.auth || "" }),
        myself.auth ? copyBtn : null),
      avatarProblem && app.variables.compartirAvatar ? el("div", { class: "hbf-error", textContent: t("avNotShared", { why: avatarProblem }) }) : null,
    ].filter(Boolean));

    body.scrollTop = scroll;
    const input = focused && body.querySelector(`[data-hbf="${focused}"]`);
    if (input) {
      input.focus();
      input.setSelectionRange(input.value.length, input.value.length);
    }
  }

  // Los de tu sala con el plugin que todavía no son tus amigos, para agregarlos.
  function mateSection() {
    if (!app.room) return [];
    const rows = roomMates.filter((p) => !relations?.friends.has(p.auth)).map((p) => {
      const sent = !!findFriend(p.auth);
      const asksMe = !!relations?.incoming.has(p.auth);
      const sub = el("div", { class: "hbf-sub", textContent: sent ? t("mateSent") : asksMe ? t("mateAsks") : t("mateHere") });
      return el("div", { class: "hbf-item", title: p.auth, data: { auth: p.auth, kind: "mate" } },
        avatar(p.auth, p.avatar, p.name), info(p.name, sub),
        el("div", { class: "hbf-actions" },
          sent ? el("span", { class: "hbf-muted", textContent: t("dirSent") })
            : button(asksMe ? t("accept") : t("dirAdd"), () => { addError = addFriend(p.auth) || ""; render(); }, asksMe ? "hbf-sm hbf-ok" : "hbf-sm")));
    });
    if (!rows.length) return [];
    return [section(t("secRoom"), String(rows.length)), el("div", { class: "hbf-list" }, rows)];
  }

  function dirRow(p) {
    const key = "dir:" + p.auth;
    if (confirming?.key === key) return confirmRow(p.auth, confirming);
    const isFriend = !!relations?.friends.has(p.auth);
    const sentReq = !isFriend && !!findFriend(p.auth);
    const asksMe = !!relations?.incoming.has(p.auth);
    const sameRoom = !!(p.room?.id && app.room && roomIdOf(app.room) === p.room.id);
    const sub = el("div", { class: "hbf-sub" }, icon("circle", `hbf-st ${p.online ? (p.room ? "game" : "on") : ""}`));
    if (p.online && p.room) roomLine(sub, p.room);
    else if (p.online) sub.append(t("online"));
    else sub.append(p.lastSeen ? `${t("offline")} · ${ago(p.lastSeen)}` : t("offline"));
    return el("div", { class: `hbf-item ${p.online ? "" : "off"}`, title: p.auth, data: { auth: p.auth, kind: "public" } },
      avatar(p.auth, p.avatar, p.name), info(isFriend ? displayName(p.auth) : p.name, sub),
      el("div", { class: "hbf-actions" },
        p.room?.id && !sameRoom ? button(t("join"), () => tryJoin(key, p.room), "hbf-sm hbf-ok") : null,
        isFriend ? el("span", { class: "hbf-muted", textContent: t("dirFriend") })
          : sentReq ? el("span", { class: "hbf-muted", textContent: t("dirSent") })
          : button(asksMe ? t("accept") : t("dirAdd"), () => addFriend(p.auth), asksMe ? "hbf-sm hbf-ok" : "hbf-sm")));
  }

  function directoryView() {
    const search = el("input", { placeholder: t("dirSearch"), value: dirQuery, maxLength: 25, oninput: (e) => { dirQuery = e.target.value; askDirectory(); } });
    search.dataset.hbf = "dirq";
    const out = [el("div", { class: "hbf-row" }, search)];
    const note = (key, vars) => el("div", { class: "hbf-empty", textContent: t(key, vars) });
    if (!directory) {
      const silent = dirWaitingSince && Date.now() - dirWaitingSince > 5000;
      out.push(note(connState !== "connected" ? "dirOffline" : silent ? "dirUnsupported" : "dirLoading"));
      return out;
    }
    const players = directory.players.filter((p) => p.auth !== me().auth);
    out.push(section(t("tabAll"), directory.total === 1 ? t("dirCount1") : t("dirCount", { n: directory.total })));
    out.push(players.length ? el("div", { class: "hbf-list" }, players.map(dirRow)) : note("dirNone"));
    if (directory.total > players.length + 1) out.push(note("dirMore", { n: players.length, total: directory.total }));
    if (!app.variables.listaPublica) out.push(note("dirHidden"));
    return out;
  }

  function show() {
    panel.hidden = false;
    if (avatarProblem || !serverAvatar) syncAvatar();
    // Abrirlo acá lo vuelve a conectar acá (y la otra ventana queda como "abierto en otra ventana").
    if (elsewhere) reconnect();
    askRoomMates(true);
    render();
  }
  function hide() {
    panel.hidden = true;
    addError = "";
    confirming = renaming = null;
    closeMenu();
    render();
  }
  const toggle = () => (panel.hidden ? show() : hide());

  // ── Botones del cliente ────────────────────────────────────────────────────
  // "Amigos (2)" cuando hay solicitudes, invitaciones o mensajes sin ver. Se vuelven a poner cuando cambia el
  // texto (o el idioma), si el cliente deja sacarlos.
  let buttonsLabel = null;
  let removeButtons = [];
  function syncButtons() {
    const waiting = (relations?.incoming.size ?? 0) + invites.size + unreadTotal();
    const label = waiting ? `${t("title")} (${waiting})` : t("title");
    const title = t("openTitle", { keys: keysLabel() });
    if (label + title === buttonsLabel) return;
    if (buttonsLabel !== null && !removeButtons.every((f) => typeof f === "function")) return;
    removeButtons.forEach((f) => f());
    buttonsLabel = label + title;
    removeButtons = ["roomList", "game"].map((place) => app.addButton({ place, label, title, onClick: toggle }));
  }

  // Si cambiás el nick, tus amigos ven el nuevo. Y "hace X min" se actualiza solo.
  // Con mouse, "lo estás usando" es tenerlo encima; en el celular (donde :hover queda pegado
  // después de tocar) es haberlo tocado hace poco.
  const canHover = window.matchMedia?.("(hover: hover)").matches ?? true;
  let lastTouch = 0;
  const touched = () => { lastTouch = Date.now(); };
  panel.addEventListener("pointerdown", touched);
  panel.addEventListener("wheel", touched, { passive: true });
  body.addEventListener("scroll", touched, { passive: true });
  every(5000, () => {
    const name = me().name;
    if (welcomed && name && name !== lastName) {
      lastName = name;
      send({ t: "name", name });
    }
    // No mientras lo usás: un redibujo entre apretar y soltar el mouse se comería el clic.
    const usingIt = Date.now() - lastTouch < 4000 || (canHover && panel.matches(":hover"));
    if (!panel.hidden && !usingIt && !panel.contains(document.activeElement)) render();
    // La lista pública se pide de nuevo cada tanto mientras se ve.
    if (!panel.hidden && tab === "all" && !openChat && welcomed && Date.now() - dirAskedAt > 20000) askDirectory(0);
  });

  // ── Conexiones con el cliente ──────────────────────────────────────────────
  app.addHotkey("teclas", toggle);
  const command = (name, run, description) => {
    try {
      app.addChatCommand(name, run, { description });
    } catch (e) {
      console.warn(`Amigos: no se pudo registrar /${name}:`, e?.message);
    }
  };
  // Por auth, o por el nombre de alguien de tu sala que tenga el plugin.
  const addByCommand = (words) => {
    const isAuth = AUTH.test(authIn(words[0]));
    const mate = isAuth ? null : mateByName(words.join(" "));
    if (!isAuth && !mate) {
      app.notice(`Amigos: ${t("noMate", { name: words.join(" ") })}`);
      return;
    }
    const auth = mate ? mate.auth : words[0];
    const error = addFriend(auth, mate ? "" : words.slice(1).join(" "));
    app.notice(error || t("tSent", { name: displayName(authIn(auth)) }));
  };
  const showAuth = () => app.notice(t("tYourAuth", { auth: me().auth || "-" }));
  command("amigos", toggle, t("cmdOpen"));
  command("friends", toggle, t("cmdOpen"));
  command("agregaramigo", addByCommand, t("cmdAdd"));
  command("addfriend", addByCommand, t("cmdAdd"));
  command("miauth", showAuth, t("cmdMyAuth"));
  command("myauth", showAuth, t("cmdMyAuth"));
  const dmCommand = ([who, ...words]) => {
    const found = friendByName(who);
    if (found.error) app.notice(`${t("title")}: ${found.error}`);
    else dmFromChat(found.auth, words);
  };
  command("md", dmCommand, t("cmdMd"));
  command("dm", dmCommand, t("cmdMd"));
  command("r", (words) => {
    if (!lastFrom || !relations?.friends.has(lastFrom)) app.notice(`${t("title")}: ${t("dmNoLast")}`);
    else dmFromChat(lastFrom, words);
  }, t("cmdR"));

  on("beforeJoin", ({ roomId }) => { lastJoinId = roomId; });
  on("screenChanged", () => { sendStatus(); render(); });
  on("roomJoined", () => {
    if (confirming?.join) confirming = null;
    if (noAuth) reconnect();
    else sendStatus();
    setTimeout(() => askRoomMates(true), 1500); // cuando el servidor ya sabe en qué sala estás
    render(); // aparecen los botones de invitar
  });
  on("roomLeft", () => {
    lastJoinId = null;
    roomMates = [];
    if (confirming?.join) confirming = null;
    sendStatus();
    render();
  });
  on("avatarChanged", () => { syncAvatar().then(render); }); // API v3
  on("languageChanged", render);
  onRoomEvent = sendStatus;

  // Cambios en Ajustes: otro servidor, compartir sala o compartir avatar, otras teclas.
  let lastUrl = app.variables.servidor;
  let lastShare = app.variables.compartirSala;
  let lastVisible = app.variables.aparecerEnSala;
  let lastShareAvatar = app.variables.compartirAvatar;
  let lastKeys = keysLabel();
  let lastListing = JSON.stringify(listing());
  every(1000, () => {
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
    askRoomMates(); // con el panel abierto en una sala, cada 9 s
    const nowListing = JSON.stringify(listing());
    if (nowListing !== lastListing) {
      lastListing = nowListing;
      sendListing();
      if (tab === "all") askDirectory(0);
    }
    if (vars.compartirAvatar !== lastShareAvatar) {
      lastShareAvatar = vars.compartirAvatar;
      syncAvatar().then(render);
    }
    if (keysLabel() !== lastKeys) {
      lastKeys = keysLabel();
      render();
    }
  });

  connect();
  syncAvatar(); // tu avatar en "Vos" aunque todavía no haya conexión

  return () => {
    stopped = true;
    onRoomEvent = null;
    clearTimeout(retryTimer);
    clearTimeout(statusTimer);
    cleanups.forEach((f) => f());
    removeButtons.forEach((f) => typeof f === "function" && f());
    const socket = ws;
    ws = null;
    socket?.close();
  };
};
