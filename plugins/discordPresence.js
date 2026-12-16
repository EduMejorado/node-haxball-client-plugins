// discordPresence: Discord Rich Presence for node-haxball-client. Built from its sources into one file.
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: !0 });
}, __copyProps = (to, from, except, desc) => {
  if (from && typeof from == "object" || typeof from == "function")
    for (let key of __getOwnPropNames(from))
      !__hasOwnProp.call(to, key) && key !== except && __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: !0 }), mod);

// plugins-src/discordPresence/plugin.js
var plugin_exports = {};
__export(plugin_exports, {
  default: () => plugin_default
});
module.exports = __toCommonJS(plugin_exports);

// plugins-src/discordPresence/ipc.js
var OP = { HANDSHAKE: 0, FRAME: 1, CLOSE: 2, PING: 3, PONG: 4 };
function encode(Buffer2, op, data) {
  let body = Buffer2.from(JSON.stringify(data), "utf8"), header = Buffer2.alloc(8);
  return header.writeInt32LE(op, 0), header.writeInt32LE(body.length, 4), Buffer2.concat([header, body]);
}
function decode(buffer, onMessage) {
  let rest = buffer;
  for (; rest.length >= 8; ) {
    let length = rest.readInt32LE(4);
    if (rest.length < 8 + length) break;
    let op = rest.readInt32LE(0), data = null;
    try {
      data = JSON.parse(rest.subarray(8, 8 + length).toString("utf8"));
    } catch {
    }
    onMessage(op, data), rest = rest.subarray(8 + length);
  }
  return rest;
}
function ipcPaths(platform = process.platform, env = process.env) {
  let paths = [];
  if (platform === "win32") {
    for (let i = 0; i < 10; i++) paths.push(`\\\\?\\pipe\\discord-ipc-${i}`);
    return paths;
  }
  let base = (env.XDG_RUNTIME_DIR || env.TMPDIR || env.TMP || env.TEMP || "/tmp").replace(/\/+$/, "");
  for (let dir of ["", "/app/com.discordapp.Discord", "/snap.discord", "/.flatpak/dev.vencord.Vesktop/xdg-run"])
    for (let i = 0; i < 10; i++) paths.push(`${base}${dir}/discord-ipc-${i}`);
  return paths;
}
function toRpcActivity(activity) {
  if (!activity) return;
  let out = {};
  activity.details && (out.details = String(activity.details).slice(0, 128)), activity.state && (out.state = String(activity.state).slice(0, 128)), activity.startTimestamp && (out.timestamps = { start: Math.floor(activity.startTimestamp) });
  let assets = {};
  return activity.largeImageKey && (assets.large_image = activity.largeImageKey), activity.largeImageText && (assets.large_text = String(activity.largeImageText).slice(0, 128)), Object.keys(assets).length && (out.assets = assets), activity.partyId && (out.party = { id: activity.partyId }, activity.partySize && activity.partyMax && (out.party.size = [activity.partySize, Math.max(activity.partySize, activity.partyMax)])), activity.buttons?.length && (out.buttons = activity.buttons.slice(0, 2)), activity.instance !== void 0 && (out.instance = !!activity.instance), out;
}
var CONNECT_TIMEOUT_MS = 5e3;
function connect({ net, Buffer: Buffer2, clientId, onClose = () => {
}, paths = ipcPaths(), pid = process.pid }) {
  return new Promise((resolve, reject) => {
    let index = 0, lastError = null, tryNext = () => {
      if (index >= paths.length) {
        reject(lastError ?? new Error("Discord is not running"));
        return;
      }
      let socket = net.createConnection(paths[index++]), settled = !1, buffer = Buffer2.alloc(0), nonce = 0, waiting = /* @__PURE__ */ new Map(), timer = setTimeout(() => fail(new Error("Discord did not answer")), CONNECT_TIMEOUT_MS), fail = (error) => {
        settled || (settled = !0, clearTimeout(timer), lastError = error, socket.destroy(), tryNext());
      }, client = {
        request(cmd, args) {
          let id = String(++nonce);
          return new Promise((done, failed) => {
            waiting.set(id, { done, failed }), socket.write(encode(Buffer2, OP.FRAME, { cmd, args, nonce: id }));
          });
        },
        setActivity(activity) {
          return client.request("SET_ACTIVITY", { pid, activity: toRpcActivity(activity) });
        },
        clearActivity() {
          return client.request("SET_ACTIVITY", { pid });
        },
        destroy() {
          settled = !0, closed = !0;
          try {
            socket.end(encode(Buffer2, OP.CLOSE, {}));
          } catch {
          }
          socket.destroy();
        }
      }, closed = !1;
      socket.on("error", (error) => {
        settled || fail(error);
      }), socket.on("close", () => {
        for (let { failed } of waiting.values()) failed(new Error("Discord closed the connection"));
        waiting.clear(), settled && !closed && (closed = !0, onClose()), settled || fail(lastError ?? new Error("Discord closed the connection"));
      }), socket.on("connect", () => socket.write(encode(Buffer2, OP.HANDSHAKE, { v: 1, client_id: String(clientId) }))), socket.on("data", (chunk) => {
        buffer = decode(Buffer2.concat([buffer, chunk]), (op, data) => {
          if (op === OP.PING) socket.write(encode(Buffer2, OP.PONG, data ?? {}));
          else if (op === OP.CLOSE)
            settled ? socket.destroy() : fail(new Error(data?.message || "Discord refused the connection"));
          else if (op === OP.FRAME) {
            if (!settled && data?.evt === "READY")
              settled = !0, clearTimeout(timer), resolve(client);
            else if (!settled && data?.evt === "ERROR")
              fail(new Error(data?.data?.message || "Discord refused the connection"));
            else if (data?.nonce && waiting.has(data.nonce)) {
              let { done, failed } = waiting.get(data.nonce);
              waiting.delete(data.nonce), data.evt === "ERROR" ? failed(new Error(data?.data?.message || "Discord error")) : done(data.data);
            }
          }
        });
      });
    };
    tryNext();
  });
}

// plugins-src/discordPresence/plugin.js
var DEFAULT_APPLICATION_ID = "1546333305178169374", DEFAULT_IMAGE = "https://cdn.discordapp.com/avatars/332892690934923265/efa0f5eb63d09930f81ea19ba03f93e3.webp?size=1024", DOWNLOAD_BUTTON = { label: "Download", url: "https://github.com/wxyz-abcd/node-haxball-client" }, APP_NAME = "node-haxball-client", UPDATE_MS = 5e3, UPLOAD_URL = "https://catbox.moe/user/api.php", MAX_IMAGE_BYTES = 10 * 1024 * 1024, IMAGE_KEY = "discordPresence.imageFile";
function DiscordPresence(API) {
  let { Plugin, VariableType } = API;
  Object.setPrototypeOf(this, Plugin.prototype), Plugin.call(this, "discordPresence", !1, {
    version: "2.3",
    author: "EduMejorado",
    description: "Shows your HaxBall activity in Discord (Rich Presence). Discord must be open on this PC. No token or password is used.",
    allowFlags: 0
    // only the client part
  }), this.defineVariable({ name: "showRoomName", description: "Show the room name.", type: VariableType.Boolean, value: !0 }), this.defineVariable({ name: "showPlayerCount", description: "Show how many players the room has.", type: VariableType.Boolean, value: !0 }), this.defineVariable({ name: "showElapsedTime", description: "Show the time since you entered the room or screen.", type: VariableType.Boolean, value: !0 }), this.defineVariable({
    name: "largeImage",
    description: "Image: a public HTTPS URL or the key of an asset of your Discord application. Empty: the chosen image file, or the default one.",
    type: VariableType.String,
    value: "",
    range: { max: 512 }
  }), this.defineVariable({
    name: "imageFile",
    description: "Image from your computer (PNG, JPG, GIF or WebP, up to 10 MB). It is uploaded to catbox.moe, where anyone with the link can see it, because Discord shows only images on the web.",
    type: VariableType.File,
    value: null
  }), this.defineVariable({ name: "useImageFile", description: "Show the image chosen from your computer (when Image is empty).", type: VariableType.Boolean, value: !0 }), this.defineVariable({
    name: "applicationId",
    description: "Advanced: your own Discord application ID (17-20 digits). Empty: the client's.",
    type: VariableType.String,
    value: "",
    range: { max: 20 }
  });
}
function createPresenceManager(require2) {
  let net = require2("net"), { Buffer: Buffer2 } = require2("buffer"), nodeProcess = require2("process"), paths = ipcPaths(nodeProcess.platform, nodeProcess.env), instances = /* @__PURE__ */ new Map(), activeId = null, client = null, connectedClientId = null, revision = 0, pending = Promise.resolve(), retryTimer = null, lastSent = null, scheduleRetry = () => {
    clearTimeout(retryTimer), retryTimer = setTimeout(() => refresh(), 15e3);
  }, disconnect = async () => {
    let previous = client;
    if (client = null, connectedClientId = null, lastSent = null, !!previous) {
      try {
        await previous.clearActivity();
      } catch {
      }
      previous.destroy();
    }
  }, apply = async (expected) => {
    let presence = instances.get(activeId), clientId = `${presence?.clientId || ""}`.trim();
    if (!presence || !/^\d{17,20}$/.test(clientId)) {
      await disconnect();
      return;
    }
    if (!client || connectedClientId !== clientId) {
      await disconnect();
      let next = null, onClose = () => {
        !next || client !== next || (client = null, connectedClientId = null, lastSent = null, scheduleRetry());
      };
      try {
        next = await connect({ net, Buffer: Buffer2, clientId, paths, pid: nodeProcess.pid, onClose });
      } catch (error) {
        console.warn("Discord Rich Presence unavailable:", error?.message || error), expected === revision && scheduleRetry();
        return;
      }
      if (expected !== revision) {
        next.destroy();
        return;
      }
      client = next, connectedClientId = clientId;
    }
    if (expected !== revision || !client) return;
    let json = JSON.stringify(presence.activity);
    if (json !== lastSent)
      try {
        await client.setActivity(presence.activity), lastSent = json;
      } catch (error) {
        console.warn("Could not update Discord Rich Presence:", error?.message || error);
      }
  };
  function refresh() {
    clearTimeout(retryTimer), retryTimer = null;
    let expected = ++revision;
    pending = pending.then(() => apply(expected), () => apply(expected));
  }
  return {
    update(id, presence, active) {
      instances.set(id, presence), active && (activeId = id), id === activeId && refresh();
    },
    remove(id) {
      instances.delete(id), id === activeId && (activeId = instances.keys().next().value ?? null), refresh();
    }
  };
}
function partyId(value) {
  let hash = 2166136261;
  for (let character of `${value || "haxball-room"}`)
    hash ^= character.codePointAt(0), hash = Math.imul(hash, 16777619);
  return `haxball-${(hash >>> 0).toString(16)}`;
}
var SCREEN_DETAILS = {
  roomList: "Browsing public rooms",
  joining: "Joining a room",
  createRoom: "Creating a room",
  sandbox: "Playing in sandbox",
  replay: "Watching a replay"
};
function readImageFile() {
  try {
    return JSON.parse(localStorage.getItem(IMAGE_KEY) ?? "null");
  } catch {
    return null;
  }
}
var sameFile = (saved, file) => saved?.name === file.name && saved.size === file.size && saved.lastModified === file.lastModified;
async function uploadImage(file) {
  if (!/^image\/(png|jpeg|gif|webp)$/.test(file.type)) throw new Error("choose a PNG, JPG, GIF or WebP image");
  if (file.size > MAX_IMAGE_BYTES) throw new Error("the image is over 10 MB");
  let form = new FormData();
  form.append("reqtype", "fileupload"), form.append("fileToUpload", file, file.name);
  let response = await fetch(UPLOAD_URL, { method: "POST", body: form }), text = (await response.text()).trim();
  if (!response.ok || !/^https:\/\/files\.catbox\.moe\/\S+$/.test(text)) throw new Error(text.slice(0, 120) || `HTTP ${response.status}`);
  return text;
}
function activityFor(app, startedAt, roomMax) {
  let settings = app.variables, chosen = settings.useImageFile ? readImageFile()?.url : "", image = `${settings.largeImage || chosen || DEFAULT_IMAGE}`.trim(), common = {
    name: APP_NAME,
    ...settings.showElapsedTime ? { startTimestamp: startedAt } : {},
    ...image ? { largeImageKey: image } : {},
    largeImageText: APP_NAME,
    buttons: [DOWNLOAD_BUTTON],
    instance: !0
  }, room = app.room;
  if (!room) return { ...common, details: SCREEN_DETAILS[app.screen] ?? "In the menu", state: APP_NAME };
  let players = room.players?.length ?? 0, max = (room.isHost ? Number(room.maxPlayerCount) : Number(roomMax)) || 0, details = room.currentPlayer?.team?.id === 0 ? "Spectating" : room.gameState ? "Playing a match" : "In a room";
  return {
    ...common,
    details,
    state: settings.showRoomName && room.name ? room.name : "HaxBall room",
    ...settings.showPlayerCount && players > 0 ? { partyId: partyId(room.name), partySize: players, ...max ? { partyMax: max } : {} } : {}
  };
}
DiscordPresence.client = function(app) {
  let nodeGlobal = typeof global < "u" ? global : globalThis, manager;
  try {
    manager = nodeGlobal.__hbDiscordPresence ??= createPresenceManager(require);
  } catch (error) {
    app.toast("Discord Rich Presence needs the desktop app"), console.warn("Discord Rich Presence unavailable:", error);
    return;
  }
  let instance = () => app.instance ?? { id: "main", active: !0 }, id = String(instance().id ?? "main"), startedAt = Date.now(), checkedFile = null, uploading = !1, joiningRoomId = null, roomMax = null, checkImageFile = () => {
    let file = app.variables.imageFile;
    !file || typeof file != "object" || file === checkedFile || uploading || (checkedFile = file, !sameFile(readImageFile(), file) && (uploading = !0, app.toast("Uploading the image for Discord\u2026"), uploadImage(file).then((url) => {
      localStorage.setItem(IMAGE_KEY, JSON.stringify({ url, name: file.name, size: file.size, lastModified: file.lastModified })), app.toast("Image ready: Discord shows it now"), update();
    }).catch((error) => app.toast(`Could not upload the image: ${error?.message || error}`)).finally(() => {
      uploading = !1;
    })));
  }, update = () => {
    checkImageFile();
    let clientId = `${app.variables.applicationId || DEFAULT_APPLICATION_ID}`.replace(/\D/g, "");
    manager.update(id, { clientId, activity: activityFor(app, startedAt, roomMax) }, instance().active);
  }, restart = () => {
    startedAt = Date.now(), update();
  };
  app.on("beforeJoin", ({ roomId } = {}) => {
    joiningRoomId = roomId ?? null;
  }), app.on("roomJoined", async () => {
    roomMax = null, update();
    let roomId = joiningRoomId;
    if (roomId)
      try {
        let rooms = await globalThis.API?.Utils?.getRoomList?.() ?? [], max = Number(rooms.find((r) => r.id === roomId)?.data?.maxPlayers) || null;
        roomId === joiningRoomId && (roomMax = max), update();
      } catch {
      }
  }), app.on("roomLeft", () => {
    joiningRoomId = null, roomMax = null;
  }), app.on("screenChanged", restart), app.instance !== void 0 && app.on("instanceChanged", update);
  let timer = setInterval(update, UPDATE_MS);
  return update(), () => {
    clearInterval(timer), manager.remove(id);
  };
};
var plugin_default = DiscordPresence;
module.exports = module.exports.default;
