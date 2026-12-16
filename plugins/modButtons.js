// modButtons.js (v2.0) — API cliente v1
// Botones K (kick) y B (ban) junto a cada jugador de la lista de la sala. Solo admins/host, nunca sobre vos.
// También: /mod kick|ban <nombre|#id> [motivo].
//
// Optimización vs 1.x: sin iframes, sin intervalo de 1 s, sin selectores configurables. Solo corre dentro de
// una sala; cada fila se empareja con su jugador por equipo + posición (no por nombre, así los nombres
// repetidos no se confunden). Colores y hover por CSS (nada de listeners mouseenter/mouseleave).
// Una sola pasada cada 150 ms como máximo ante cambios del DOM.
module.exports = function (API) {
  const { Plugin, AllowFlags, VariableType } = API;
  Object.setPrototypeOf(this, Plugin.prototype);
  Plugin.call(this, "modButtons", true, {
    version: "2.0",
    author: "PAPURRI",
    description: "Botones K / B (kick / ban) junto a cada jugador para moderadores",
    allowFlags: AllowFlags.CreateRoom | AllowFlags.JoinRoom,
  });
  this.defineVariable({ name: "showButtons", description: "Mostrar los botones K / B", type: VariableType.Boolean, value: true });
  this.defineVariable({ name: "doubleClick", description: "Hace falta doble click para kick/ban (por defecto: un solo click)", type: VariableType.Boolean, value: false });
  this.defineVariable({ name: "onlyIfAdmin", description: "Mostrar solo si sos admin o host", type: VariableType.Boolean, value: true });
  this.defineVariable({ name: "toggleKeys", description: "Teclas opcionales para mostrar/ocultar los botones", type: VariableType.Keys, value: [] });
  this.defineVariable({ name: "kickColor", description: "Color del botón K", type: VariableType.Color, value: 0x2f7a3b });
  this.defineVariable({ name: "kickHoverColor", description: "Color del botón K al pasar el mouse", type: VariableType.Color, value: 0x5fd36f });
  this.defineVariable({ name: "banColor", description: "Color del botón B", type: VariableType.Color, value: 0x9b2c2c });
  this.defineVariable({ name: "banHoverColor", description: "Color del botón B al pasar el mouse", type: VariableType.Color, value: 0xff6b6b });
  this.defineVariable({ name: "kickReason", description: "Motivo del kick", type: VariableType.String, value: "" });
  this.defineVariable({ name: "banReason", description: "Motivo del ban", type: VariableType.String, value: "" });
};

module.exports.client = function (app) {
  const MARK = "data-modbuttons", STYLE_ID = "modButtons-style";
  const TEAM = { "t-red": 1, "t-blue": 2, "t-spec": 0 };
  const hex = (c, d) => (c >= 0 ? "#" + (c & 0xffffff).toString(16).padStart(6, "0") : d);

  let showFlag = !!app.variables.showButtons, lastVarShow = showFlag;
  let sig = "", styleEl = null, observer = null, timer = 0, lastPass = 0;

  // ---------- estilos (colores y hover por CSS)
  function applyStyle(v) {
    const s = v.kickColor + "|" + v.kickHoverColor + "|" + v.banColor + "|" + v.banHoverColor;
    if (s === sig && styleEl && styleEl.isConnected) return;
    sig = s;
    if (!styleEl || !styleEl.isConnected) {
      document.querySelectorAll("#" + STYLE_ID).forEach((n) => n.remove());
      styleEl = document.createElement("style");
      styleEl.id = STYLE_ID;
      document.head.appendChild(styleEl);
    }
    styleEl.textContent =
      "[" + MARK + "]{display:inline-flex;flex:none;margin:0 4px 0 6px}" +
      "[" + MARK + "] i{display:inline-block;margin-left:3px;min-width:16px;padding:0 4px;text-align:center;cursor:pointer;" +
      "border-radius:3px;font:bold 11px/16px sans-serif;font-style:normal;color:#fff;user-select:none;pointer-events:auto}" +
      "[" + MARK + "] i.mb-k{background:" + hex(v.kickColor, "#2f7a3b") + "}[" + MARK + "] i.mb-k:hover{background:" + hex(v.kickHoverColor, "#5fd36f") + "}" +
      "[" + MARK + "] i.mb-b{background:" + hex(v.banColor, "#9b2c2c") + "}[" + MARK + "] i.mb-b:hover{background:" + hex(v.banHoverColor, "#ff6b6b") + "}";
  }

  // ---------- sala
  function canModerate(v) {
    if (!v.onlyIfAdmin) return true;
    const r = app.room;
    if (!r) return false;
    if (r.isHost) return true;
    const me = r.currentPlayer;
    return me ? !!me.isAdmin : true;      // si no se puede saber, se muestran (el servidor rechaza si no)
  }
  function doKick(id, ban) {
    const r = app.room;
    if (!r) return;
    const v = app.variables;
    try { r.kickPlayer(id, String((ban ? v.banReason : v.kickReason) || ""), !!ban); }
    catch (e) { console.error("[modButtons] kick/ban:", e); }
  }

  // ---------- botones
  function makeBox() {
    const box = document.createElement("span");
    box.setAttribute(MARK, "1");
    box.innerHTML = '<i class="mb-k" title="Kick">K</i><i class="mb-b" title="Ban">B</i>';
    // el cliente arma el drag de jugadores con pointerdown: se corta antes de que llegue
    ["pointerdown", "pointerup", "mousedown", "mouseup", "touchstart", "contextmenu"].forEach((t) =>
      box.addEventListener(t, (e) => e.stopPropagation()));
    const act = (e) => {
      const b = e.target.closest("i");
      if (!b) return;
      e.stopPropagation(); e.preventDefault();
      if (box._pid !== undefined && box._pid !== null) doKick(box._pid, b.classList.contains("mb-b"));
    };
    box.addEventListener("click", (e) => { if (!app.variables.doubleClick) act(e); else e.stopPropagation(); });
    box.addEventListener("dblclick", (e) => { if (app.variables.doubleClick) act(e); else e.stopPropagation(); });
    return box;
  }

  function pass() {
    timer = 0;
    lastPass = performance.now();
    const r = app.room;
    if (!r) return;
    const v = app.variables;
    applyStyle(v);
    const views = document.querySelectorAll(".room-view .player-list-view");
    if (!views.length) return;
    const show = showFlag && canModerate(v);
    const all = Array.from(r.players || []);
    const me = r.currentPlayerId;
    const title = v.doubleClick ? " (doble click)" : "";

    views.forEach((view) => {
      let tid = null;
      for (const k in TEAM) if (view.classList.contains(k)) { tid = TEAM[k]; break; }
      const list = view.querySelector(":scope > .list");
      if (tid === null || !list) return;
      const plist = all.filter((p) => p.team && p.team.id === tid);   // mismo orden que las filas
      const rows = list.children;
      for (let i = 0; i < rows.length; i++) {
        const row = rows[i];
        let box = row.querySelector("[" + MARK + "]");
        const nameEl = row.querySelector('[data-hook="name"]');
        const p = plist[i];
        // el React del cliente puede ir un frame detrás: si el nombre no coincide, no se pone nada
        if (!show || !nameEl || !p || p.id === me || nameEl.textContent !== p.name) { if (box) box.remove(); continue; }
        if (!box) {
          box = makeBox();
          nameEl.after(box);               // justo después del nombre: entra en filas angostas
        }
        box._pid = p.id;
        const tk = "Kick" + title, tb = "Ban" + title;
        if (box.firstChild.title !== tk) { box.firstChild.title = tk; box.lastChild.title = tb; }
      }
    });
    if (observer) observer.takeRecords();   // descarta lo que provocamos nosotros: no hay bucle
  }
  function schedule() {
    if (timer) return;
    timer = setTimeout(pass, Math.max(0, 150 - (performance.now() - lastPass)));
  }

  // ---------- observer: solo dentro de una sala
  function startWatch() {
    if (observer) return;
    observer = new MutationObserver(schedule);
    observer.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
    schedule();
  }
  function stopWatch() {
    if (observer) observer.disconnect();
    observer = null;
    clearTimeout(timer); timer = 0;
    document.querySelectorAll("[" + MARK + "]").forEach((n) => n.remove());
  }

  // ---------- variables cambiadas desde Settings (cada 500 ms) + tecla opcional
  const poll = setInterval(() => {
    if (!observer) return;
    const v = app.variables;
    if (!!v.showButtons !== lastVarShow) { lastVarShow = !!v.showButtons; showFlag = lastVarShow; }
    schedule();
  }, 500);
  const onKey = (e) => {
    if (e.repeat || e.ctrlKey || e.altKey || e.metaKey) return;
    const k = app.variables.toggleKeys;
    if (!Array.isArray(k) || !k.includes(e.code)) return;
    const t = e.target;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
    showFlag = !showFlag;
    schedule();
  };
  window.addEventListener("keydown", onKey, true);

  // ---------- /mod kick|ban <nombre|#id> [motivo]
  let cmd = null;
  try {
    cmd = app.addChatCommand("mod", (args) => {
      const act = (args[0] || "").toLowerCase();
      const who = args[1];
      if ((act !== "kick" && act !== "ban") || !who) return app.notice("Uso: /mod kick|ban <nombre|#id> [motivo]");
      const r = app.room;
      if (!r) return;
      const ps = Array.from(r.players || []);
      const low = who.toLowerCase();
      let hit = who[0] === "#" ? ps.filter((p) => String(p.id) === who.slice(1)) : ps.filter((p) => p.name.toLowerCase() === low);
      if (!hit.length) hit = ps.filter((p) => p.name.toLowerCase().startsWith(low));
      if (hit.length !== 1) return app.notice(hit.length ? "Hay varios jugadores que coinciden: usá #id" : "No encontré a ese jugador");
      const reason = args.slice(2).join(" ");
      try { r.kickPlayer(hit[0].id, reason, act === "ban"); app.notice((act === "ban" ? "Ban: " : "Kick: ") + hit[0].name); }
      catch (e) { console.error("[modButtons]", e); }
    }, { description: "Kick/ban por comando: /mod kick|ban <nombre|#id> [motivo]" });
  } catch (e) { console.error("[modButtons]", e); }

  const offJ = app.on("roomJoined", startWatch);
  const offL = app.on("roomLeft", stopWatch);
  if (app.room) startWatch();

  return () => {
    clearInterval(poll);
    window.removeEventListener("keydown", onKey, true);
    offJ(); offL();
    if (cmd) cmd();
    stopWatch();
    if (styleEl) styleEl.remove();
  };
};
