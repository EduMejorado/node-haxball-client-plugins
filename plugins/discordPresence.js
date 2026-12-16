// discordPresence: built from plugins-src/discordPresence of haxballcito 2.1.0 (npm run build:plugins). Edit the sources, not this file.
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
  return activity.largeImageKey && (assets.large_image = activity.largeImageKey), activity.largeImageText && (assets.large_text = String(activity.largeImageText).slice(0, 128)), Object.keys(assets).length && (out.assets = assets), activity.partyId && (out.party = { id: activity.partyId }, activity.partySize && (out.party.size = [activity.partySize, Math.max(activity.partySize, activity.partyMax || 0)])), activity.buttons?.length && (out.buttons = activity.buttons.slice(0, 2)), activity.instance !== void 0 && (out.instance = !!activity.instance), out;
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

// plugins-src/_shared/compat.js
var LOCAL_EVENTS = ["dataChanged", "instanceChanged"], SCREEN_OF_PLACE = { game: (screen) => screen === "game", roomList: (screen) => screen === "roomList", app: () => !0 };
function readJson(key, fallback) {
  try {
    let value = localStorage.getItem(key);
    return value == null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}
function promptDialog({ title = "", message = "", placeholder = "", inputType = "text", submitText = "OK", cancelText = "Cancel" } = {}) {
  return new Promise((resolve) => {
    let back = document.createElement("div");
    back.style.cssText = "position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.45);font:14px 'Segoe UI',system-ui,sans-serif";
    let box = document.createElement("form");
    box.style.cssText = "min-width:300px;max-width:90vw;padding:14px 16px;border-radius:6px;background:#1a2125;color:#fff;box-shadow:0 6px 24px rgba(0,0,0,.5)";
    let heading = document.createElement("h3");
    heading.textContent = title, heading.style.cssText = "margin:0 0 6px;font-size:16px";
    let text = document.createElement("p");
    text.textContent = message, text.style.cssText = "margin:0 0 10px;opacity:.85";
    let input = document.createElement("input");
    input.type = inputType === "password" ? "password" : "text", input.placeholder = placeholder, input.style.cssText = "width:100%;box-sizing:border-box;padding:6px 8px;border:1px solid #3a4a55;border-radius:4px;background:#11171a;color:#fff";
    let row = document.createElement("div");
    row.style.cssText = "display:flex;gap:8px;justify-content:flex-end;margin-top:12px";
    let cancel = document.createElement("button");
    cancel.type = "button", cancel.textContent = cancelText;
    let ok = document.createElement("button");
    ok.type = "submit", ok.textContent = submitText;
    for (let button of [cancel, ok]) button.style.cssText = "padding:5px 12px;border:0;border-radius:4px;background:#244967;color:#fff;cursor:pointer";
    row.append(cancel, ok), box.append(...title ? [heading] : [], ...message ? [text] : [], input, row), back.append(box);
    let finish = (value) => {
      back.remove(), resolve(value);
    };
    box.addEventListener("submit", (event) => {
      event.preventDefault(), finish(input.value);
    }), cancel.addEventListener("click", () => finish(null)), input.addEventListener("keydown", (event) => {
      event.stopPropagation(), event.key === "Escape" && finish(null);
    }), document.body.append(back), input.focus();
  });
}
async function selectedRoomFromList() {
  let row = document.querySelector("tr.selected");
  if (!row) return null;
  let name = row.querySelector('[data-hook="name"]')?.textContent ?? "", players = row.querySelector('[data-hook="players"]')?.textContent ?? "", flag = (row.querySelector('[data-hook="flag"]')?.className.match(/\bf-(\S+)/) ?? [])[1], rooms = [];
  try {
    rooms = await globalThis.API?.Utils?.getRoomList?.() ?? [];
  } catch {
    return null;
  }
  let same = rooms.filter((room) => room.data?.name === name);
  return same.find((room) => `${room.data.players}/${room.data.maxPlayers}` === players && (!flag || room.data.flag === flag)) ?? same[0] ?? null;
}
var holdNote = null;
function showHold(lines) {
  holdNote || (holdNote = document.createElement("div"), holdNote.style.cssText = "position:fixed;left:50%;bottom:18%;transform:translateX(-50%);z-index:2147482000;padding:8px 14px;border-radius:6px;background:rgba(0,0,0,.7);color:#fff;font:14px 'Segoe UI',system-ui,sans-serif;text-align:center;pointer-events:none;white-space:pre-line", document.body.append(holdNote)), holdNote.textContent = [].concat(lines ?? []).join(`
`);
}
function hideHold() {
  holdNote?.remove(), holdNote = null;
}
function withCompat(app, name) {
  if (!app || app.instance !== void 0) return app;
  let listeners = new Map(LOCAL_EVENTS.map((event) => [event, /* @__PURE__ */ new Set()])), cleanups = /* @__PURE__ */ new Set(), dataKey = `haxballcito-plugin:${name}`, panels = /* @__PURE__ */ new Set(), showPanels = () => {
    let screen = app.screen;
    for (let panel of panels) {
      let visible = SCREEN_OF_PLACE[panel.place]?.(screen) ?? !1;
      if (visible && !panel.container) {
        panel.container = document.createElement("div"), panel.container.className = `plugin-panel plugin-panel--${name}`, panel.container.style.cssText = `position:fixed;inset:0;pointer-events:none;z-index:${1e3 + (panel.order ?? 0)}`, document.body.append(panel.container);
        try {
          panel.cleanup = panel.render(panel.container);
        } catch (error) {
          console.error(`[plugin ${name}] panel failed`, error);
        }
      } else if (!visible && panel.container) {
        try {
          panel.cleanup?.();
        } catch (error) {
          console.error(`[plugin ${name}] panel cleanup failed`, error);
        }
        panel.container.remove(), panel.container = panel.cleanup = null;
      }
    }
  }, offScreen = null, poly = {
    get instance() {
      return { id: "main", active: !0 };
    },
    get data() {
      return readJson(dataKey, null);
    },
    setData(value) {
      localStorage.setItem(dataKey, JSON.stringify(value ?? null)), listeners.get("dataChanged").forEach((fn) => fn({}));
    },
    get player() {
      return readJson("playerData", {});
    },
    get selectedRoom() {
      return null;
    },
    get gameAudio() {
      return null;
    },
    get plugins() {
      return null;
    },
    get ui() {
      return globalThis.__nodeHaxballClientUi ?? null;
    },
    getNetworkStats: async () => null,
    prompt: promptDialog,
    addSettingsTab: () => () => {
    },
    hideScoreboard() {
      let style = document.createElement("style");
      style.textContent = ".game-state-view .bar-container{visibility:hidden!important}", document.head.append(style);
      let remove = () => {
        style.remove(), cleanups.delete(remove);
      };
      return cleanups.add(remove), remove;
    },
    addPanel({ place, render, order = 0 }) {
      if (typeof render != "function") throw new Error("addPanel: render must be a function");
      let panel = { place, render, order, container: null, cleanup: null };
      panels.add(panel), offScreen ??= app.on("screenChanged", showPanels), showPanels();
      let remove = () => {
        if (panels.delete(panel), panel.container) {
          try {
            panel.cleanup?.();
          } catch {
          }
          panel.container.remove();
        }
        cleanups.delete(remove);
      };
      return cleanups.add(remove), remove;
    },
    addButton(options) {
      let onClick = options?.onClick;
      return typeof onClick != "function" || options.place !== "roomList" ? app.addButton(options) : app.addButton({ ...options, onClick: async () => onClick({ selectedRoom: await selectedRoomFromList() }) });
    },
    on(event, fn) {
      return listeners.has(event) ? (listeners.get(event).add(fn), () => listeners.get(event).delete(fn)) : event === "joinFailed" ? app.on(event, (e) => fn(e.hold ? e : { ...e, hold: showHold })) : event === "screenChanged" || event === "roomJoined" ? app.on(event, (e) => {
        (event === "roomJoined" || e?.screen !== "joining") && hideHold(), fn(e);
      }) : app.on(event, fn);
    },
    // Everything the stand-ins added, removed when the plugin stops (its client part returns this too).
    disposeCompat() {
      [...cleanups].forEach((remove) => remove()), hideHold(), offScreen?.(), offScreen = null;
    }
  };
  return new Proxy(app, {
    get(target, prop) {
      return prop === "on" || prop === "addButton" || prop === "disposeCompat" ? poly[prop] : prop in target ? Reflect.get(target, prop) : prop in poly ? poly[prop] : void 0;
    }
  });
}

// plugins-src/discordPresence/plugin.js
var DEFAULT_APPLICATION_ID = "1546333305178169374", DEFAULT_IMAGE = "https://cdn.discordapp.com/avatars/332892690934923265/efa0f5eb63d09930f81ea19ba03f93e3.webp?size=1024", DOWNLOAD_BUTTON = { label: "Descargar", url: "https://github.com/EduMejorado/node-haxball-client" }, APP_NAME = "Haxballcito", UPDATE_MS = 5e3;
function DiscordPresence(API) {
  let { Plugin, VariableType } = API;
  Object.setPrototypeOf(this, Plugin.prototype), Plugin.call(this, "discordPresence", !1, {
    version: "2.1",
    author: "EduMejorado",
    description: "Shows your HaxBall activity in Discord (Rich Presence). Discord must be open on this PC. No token or password is used.",
    allowFlags: 0
    // only the client part
  }), this.defineVariable({ name: "showRoomName", description: "Show the room name.", type: VariableType.Boolean, value: !0 }), this.defineVariable({ name: "showPlayerCount", description: "Show how many players the room has.", type: VariableType.Boolean, value: !0 }), this.defineVariable({ name: "showElapsedTime", description: "Show the time since you entered the room or screen.", type: VariableType.Boolean, value: !0 }), this.defineVariable({
    name: "largeImage",
    description: "Image: a public HTTPS URL or the key of an asset of your Discord application. Empty: the default one.",
    type: VariableType.String,
    value: "",
    range: { max: 512 }
  }), this.defineVariable({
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
function activityFor(app, startedAt) {
  let settings = app.variables, image = `${settings.largeImage || DEFAULT_IMAGE}`.trim(), common = {
    name: APP_NAME,
    ...settings.showElapsedTime ? { startTimestamp: startedAt } : {},
    ...image ? { largeImageKey: image } : {},
    largeImageText: APP_NAME,
    buttons: [DOWNLOAD_BUTTON],
    instance: !0
  }, room = app.room;
  if (!room) return { ...common, details: SCREEN_DETAILS[app.screen] ?? "In the menu", state: APP_NAME };
  let players = room.players?.length ?? 0, max = Math.max(players, Number(room.maxPlayerCount) || 0), details = room.currentPlayer?.team?.id === 0 ? "Spectating" : room.gameState ? "Playing a match" : "In a room";
  return {
    ...common,
    details,
    state: settings.showRoomName && room.name ? room.name : "HaxBall room",
    ...settings.showPlayerCount && players > 0 ? { partyId: partyId(room.name), partySize: players, partyMax: max } : {}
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
  app = withCompat(app, "discordPresence");
  let instance = () => app.instance, id = String(instance().id ?? "main"), startedAt = Date.now(), update = () => {
    let clientId = `${app.variables.applicationId || DEFAULT_APPLICATION_ID}`.replace(/\D/g, "");
    manager.update(id, { clientId, activity: activityFor(app, startedAt) }, instance().active);
  }, restart = () => {
    startedAt = Date.now(), update();
  };
  app.on("screenChanged", restart), app.on("instanceChanged", update);
  let timer = setInterval(update, UPDATE_MS);
  return update(), () => {
    clearInterval(timer), manager.remove(id), app.disposeCompat?.();
  };
};
var plugin_default = DiscordPresence;
module.exports = module.exports.default;
