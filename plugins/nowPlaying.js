// nowPlaying.js  (v2.0)
// Muestra la canción que estás escuchando (Spotify, YouTube Music, navegador, etc.)
// dentro del HaxBall, con la carátula del álbum, arrastrable y con colores configurables.
//
// Detección:
//   - Windows: SMTC (controles multimedia de Windows), vía PowerShell.
//   - Linux:   playerctl (sudo apt install playerctl).
//
// Chat: /musica ocultar | mostrar | reset | temas | debug
//   reset = vuelve el widget a su lugar original
//   debug = muestra por qué no aparece la portada, si pasa

module.exports = function (API) {
  const { Plugin, VariableType } = API;
  Object.setPrototypeOf(this, Plugin.prototype);
  Plugin.call(this, "nowPlaying", false, {
    version: "2.0",
    author: "you",
    description:
      "Muestra la música que estás escuchando (carátula, título, artista) en un widget arrastrable.",
  });

  this.defineVariable({
    name: "theme",
    description:
      "Tema base: 0 Clásico, 1 Agua, 2 Neón, 3 Atardecer, 4 Hielo, 5 Bosque, 6 Dorado, 7 Blanco, 8 Consola. Los colores que elijas abajo tienen prioridad sobre el tema. También: /musica temas",
    type: VariableType.Integer,
    value: 0,
    range: { min: 0, max: 8, step: 1 },
  });
  this.defineVariable({
    name: "customBackground",
    description: "Color de fondo propio. Vacío (none) = el del tema.",
    type: VariableType.Color,
    value: -1,
  });
  this.defineVariable({
    name: "bgOpacity",
    description: "Opacidad del color de fondo (0 = sin fondo, 1 = sólido). Vale para todos los temas.",
    type: VariableType.Number,
    value: 0.5,
    range: { min: 0, max: 1, step: 0.05 },
  });
  this.defineVariable({
    name: "widgetOpacity",
    description: "Opacidad general de todo el widget: portada, texto y fondo juntos.",
    type: VariableType.Number,
    value: 1,
    range: { min: 0.1, max: 1, step: 0.05 },
  });
  this.defineVariable({
    name: "customText",
    description: "Color del texto y los botones. Vacío (none) = el del tema.",
    type: VariableType.Color,
    value: -1,
  });
  this.defineVariable({
    name: "customAccent",
    description: "Color de la línea de progreso. Vacío (none) = el del tema.",
    type: VariableType.Color,
    value: -1,
  });
  this.defineVariable({
    name: "size",
    description: "Tamaño del widget.",
    type: VariableType.Number,
    value: 1,
    range: { min: 0.6, max: 2, step: 0.1 },
  });
  this.defineVariable({
    name: "showProgress",
    description: "Mostrar la línea fina de progreso abajo del widget.",
    type: VariableType.Boolean,
    value: true,
  });
  this.defineVariable({
    name: "showControls",
    description: "Mostrar los botones anterior / pausa / siguiente a la derecha.",
    type: VariableType.Boolean,
    value: true,
  });
  this.defineVariable({
    name: "showOutsideRoom",
    description: "Mostrar el widget también fuera de las salas (lista de servers, menús). Apagado = solo dentro de una sala.",
    type: VariableType.Boolean,
    value: true,
  });
  this.defineVariable({
    name: "hideWhenPaused",
    description: "Ocultar el widget cuando la música está en pausa.",
    type: VariableType.Boolean,
    value: false,
  });
  this.defineVariable({
    name: "uppercase",
    description: "Título en MAYÚSCULAS. Apagado = tal cual viene la canción.",
    type: VariableType.Boolean,
    value: true,
  });
  this.defineVariable({
    name: "artistFirst",
    description: "Poner el artista arriba (grande) y el nombre de la canción abajo.",
    type: VariableType.Boolean,
    value: false,
  });
  this.defineVariable({
    name: "updateMs",
    description: "Cada cuántos ms revisa si cambió la canción (menos = más instantáneo, usa un poco más de CPU). Cambiarlo reinicia el detector al reactivar el plugin.",
    type: VariableType.Integer,
    value: 250,
    range: { min: 100, max: 1000, step: 50 },
  });
  this.defineVariable({
    name: "blurAmount",
    description: "Fuerza del desenfoque (px) cuando blur está activado.",
    type: VariableType.Integer,
    value: 14,
    range: { min: 2, max: 40, step: 1 },
  });
  this.defineVariable({
    name: "blur",
    description: "Desenfocar lo que hay detrás del widget. Es lindo pero gasta GPU: déjalo apagado si buscas máximos FPS.",
    type: VariableType.Boolean,
    value: false,
  });
};

module.exports.client = function (app) {
  const { spawn, execFile } = require("child_process");
  const platform = (typeof process !== "undefined" && process.platform) || "win32";

  // Temas: [nombre, fondo, texto, acento, fuente (opcional)]
  const THEMES = [
    ["Clásico", 0x000000, 0x40c9a2, 0x40c9a2],
    ["Agua", 0x201e2b, 0x40c9a2, 0x40c9a2],
    ["Neón", 0x0b0014, 0xff4fd8, 0x00e5ff],
    ["Atardecer", 0x2a1018, 0xffb86b, 0xff5e62],
    ["Hielo", 0x0d1b2a, 0xcdefff, 0x4cc9f0],
    ["Bosque", 0x0f1f14, 0xb7f5c2, 0x57d26f],
    ["Dorado", 0x000000, 0xf5d27a, 0xd4a017],
    ["Blanco", 0xffffff, 0x111111, 0x111111],
    ["Consola", 0x000000, 0x39ff14, 0x39ff14, '"Cascadia Mono",Consolas,"Courier New",monospace'],
  ];

  // ───────────────────────────── Detección de música ─────────────────────────────

  let np = null; // { key, title, artist, album, playing, pos, dur, thumb, at }
  let lastError = ""; // para /musica debug

  let stdinReady = false; // el detector de Windows avisa cuando ya puede recibir comandos
  let renderNow = () => {};

  function onData(d) {
    if (d && d.ready) {
      stdinReady = true;
      return;
    }
    if (!d || !d.ok || !(d.title || d.artist)) {
      np = null;
      return;
    }
    const key = d.title + "|" + d.artist + "|" + d.album;
    const prev = np;
    np = {
      key,
      title: d.title || "",
      artist: d.artist || "",
      album: d.album || "",
      playing: !!d.playing,
      pos: Number(d.pos) || 0,
      dur: Number(d.dur) || 0,
      thumb: d.thumb !== undefined ? d.thumb : prev && prev.key === key ? prev.thumb : "",
      at: Date.now(),
    };
    lastError = d.terr || "";
    // si cambió la canción, el play/pausa o la portada, se dibuja ya (sin esperar al reloj de 500 ms)
    if (!prev || prev.key !== key || prev.playing !== np.playing || prev.thumb !== np.thumb) renderNow();
  }

  // PowerShell compartido: carga las APIs de WinRT
  const PS_PRELUDE = String.raw`
$ErrorActionPreference = 'SilentlyContinue'
[Console]::OutputEncoding = New-Object System.Text.UTF8Encoding $false
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$asTask = ([System.WindowsRuntimeSystemExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -like 'IAsyncOperation*' })[0]
function Await($op, $type) {
  $t = $asTask.MakeGenericMethod($type).Invoke($null, @($op))
  $t.Wait(-1) | Out-Null
  $t.Result
}
$null = [Windows.Media.Control.GlobalSystemMediaTransportControlsSessionManager,Windows.Media.Control,ContentType=WindowsRuntime]
$null = [Windows.Media.Control.GlobalSystemMediaTransportControlsSessionMediaProperties,Windows.Media.Control,ContentType=WindowsRuntime]
$null = [Windows.Storage.Streams.IRandomAccessStreamWithContentType,Windows.Storage.Streams,ContentType=WindowsRuntime]
$mgr = Await ([Windows.Media.Control.GlobalSystemMediaTransportControlsSessionManager]::RequestAsync()) ([Windows.Media.Control.GlobalSystemMediaTransportControlsSessionManager])
function Pick {
  foreach ($s in @($mgr.GetSessions())) {
    if ($s.GetPlaybackInfo().PlaybackStatus.ToString() -eq 'Playing') { return $s }
  }
  return $mgr.GetCurrentSession()
}
`;

  const PS_WATCH = (poll) => String.raw`
try { [System.Diagnostics.Process]::GetCurrentProcess().PriorityClass = 'BelowNormal' } catch {}
$readM = [System.IO.WindowsRuntimeStreamExtensions].GetMethods() | Where-Object { $_.Name -eq 'AsStreamForRead' -and $_.GetParameters().Count -eq 1 } | Select-Object -First 1
$lastKey = ''; $thumb = ''; $sentThumb = ''; $tries = 0; $terr = ''
$poll = ${poll}
$maxTries = [int](15000 / $poll)
# Comandos desde el cliente (toggle / next / prev) por la entrada estándar: sin abrir otro PowerShell
$cmdTask = $null
try {
  $stdin = New-Object System.IO.StreamReader([Console]::OpenStandardInput())
  $cmdTask = $stdin.ReadLineAsync()
  [Console]::Out.WriteLine('{"ready":1}')
} catch {}
while ($true) {
  if ($cmdTask -and $cmdTask.IsCompleted) {
    $c = $cmdTask.Result
    if ($null -eq $c) { break }
    $cmdTask = $stdin.ReadLineAsync()
    try {
      $cs = Pick
      if ($cs) {
        switch ($c.Trim()) {
          'toggle' { $null = Await ($cs.TryTogglePlayPauseAsync()) ([bool]) }
          'next' { $null = Await ($cs.TrySkipNextAsync()) ([bool]) }
          'prev' { $null = Await ($cs.TrySkipPreviousAsync()) ([bool]) }
        }
      }
    } catch {}
    Start-Sleep -Milliseconds 120
  }
  $o = @{ ok = $false }
  try {
    $s = Pick
    if ($s) {
      $p = Await ($s.TryGetMediaPropertiesAsync()) ([Windows.Media.Control.GlobalSystemMediaTransportControlsSessionMediaProperties])
      $key = "$($p.Title)|$($p.Artist)|$($p.AlbumTitle)"
      if ($key -ne $lastKey) { $lastKey = $key; $thumb = ''; $sentThumb = ''; $tries = 0; $terr = '' }
      if (-not $thumb -and $tries -lt $maxTries) {
        $tries++
        if (-not $p.Thumbnail) { $terr = 'la app no entrega portada (todavia)' }
        else {
          try {
            $st = Await ($p.Thumbnail.OpenReadAsync()) ([Windows.Storage.Streams.IRandomAccessStreamWithContentType])
            $net = $readM.Invoke($null, @($st))
            $ms = New-Object System.IO.MemoryStream
            $net.CopyTo($ms)
            $b = $ms.ToArray()
            if ($b.Length -gt 0) {
              $mime = 'image/jpeg'
              if ($b[0] -eq 0x89) { $mime = 'image/png' }
              elseif ($b[0] -eq 0x47) { $mime = 'image/gif' }
              elseif ($b[0] -eq 0x52) { $mime = 'image/webp' }
              elseif ($b[0] -eq 0x42) { $mime = 'image/bmp' }
              $thumb = 'data:' + $mime + ';base64,' + [Convert]::ToBase64String($b)
              $terr = ''
            } else { $terr = 'la portada vino vacia' }
            $st.Dispose()
          } catch { $terr = [string]$_.Exception.Message }
        }
      }
      $tl = $s.GetTimelineProperties()
      $o = @{
        ok = $true
        title = [string]$p.Title
        artist = [string]$p.Artist
        album = [string]$p.AlbumTitle
        playing = ($s.GetPlaybackInfo().PlaybackStatus.ToString() -eq 'Playing')
        pos = $tl.Position.TotalSeconds
        dur = ($tl.EndTime - $tl.StartTime).TotalSeconds
        terr = $terr
      }
      if ($thumb -and $thumb -ne $sentThumb) { $o.thumb = $thumb; $sentThumb = $thumb }
    }
  } catch {}
  [Console]::Out.WriteLine(($o | ConvertTo-Json -Compress))
  if ($o.ok -and $o.playing) { Start-Sleep -Milliseconds $poll }
  elseif ($o.ok) { Start-Sleep -Milliseconds ($poll * 2) }
  else { Start-Sleep -Milliseconds ($poll * 4) }
}
`;

  function runPowerShell(script) {
    const encoded = Buffer.from(script, "utf16le").toString("base64");
    return spawn(
      "powershell.exe",
      ["-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-EncodedCommand", encoded],
      { windowsHide: true }
    );
  }

  let stopped = false;
  let proc = null;
  let restartTimer = null;
  let linuxTimer = null;

  function startWindows() {
    if (stopped) return;
    let buf = "";
    const ms = Math.max(100, Math.min(1000, Number(app.variables && app.variables.updateMs) || 250));
    proc = runPowerShell(PS_PRELUDE + PS_WATCH(ms));
    proc.stdout.setEncoding("utf8");
    proc.stdout.on("data", (chunk) => {
      buf += chunk;
      let i;
      while ((i = buf.indexOf("\n")) >= 0) {
        const line = buf.slice(0, i).replace(/^\uFEFF/, "").trim();
        buf = buf.slice(i + 1);
        if (!line) continue;
        try {
          onData(JSON.parse(line));
        } catch (e) {}
      }
    });
    proc.on("error", (e) => {
      lastError = "no se pudo abrir PowerShell: " + (e && e.message);
    });
    proc.on("exit", () => {
      proc = null;
      stdinReady = false;
      np = null;
      if (!stopped) restartTimer = setTimeout(startWindows, 5000);
    });
  }

  function startLinux() {
    const tick = () => {
      execFile(
        "playerctl",
        [
          "metadata",
          "--format",
          "{{status}}\t{{title}}\t{{artist}}\t{{album}}\t{{mpris:artUrl}}\t{{position}}\t{{mpris:length}}",
        ],
        { timeout: 3000 },
        (err, out) => {
          if (err) return onData({ ok: false });
          const [status, title, artist, album, art, pos, len] = String(out).replace(/\n$/, "").split("\t");
          onData({
            ok: true,
            title,
            artist,
            album,
            playing: status === "Playing",
            pos: (Number(pos) || 0) / 1e6,
            dur: (Number(len) || 0) / 1e6,
            thumb: art || "",
          });
        }
      );
    };
    tick();
    linuxTimer = setInterval(tick, 2000);
  }

  function currentPos() {
    if (!np) return 0;
    let p = np.pos + (np.playing ? (Date.now() - np.at) / 1000 : 0);
    if (np.dur > 0) p = Math.min(p, np.dur);
    return Math.max(0, p);
  }

  function control(cmd) {
    try {
      if (platform === "win32") {
        if (stdinReady && proc && proc.stdin && proc.stdin.writable) {
          proc.stdin.write(cmd + "\n"); // el detector ya está abierto: responde al instante
          if (cmd === "toggle" && np) {
            np.pos = currentPos();
            np.at = Date.now();
            np.playing = !np.playing;
          }
          return;
        }
        const method = { toggle: "TryTogglePlayPauseAsync", next: "TrySkipNextAsync", prev: "TrySkipPreviousAsync" }[cmd];
        if (!method) return;
        const p = runPowerShell(PS_PRELUDE + "\n$s = Pick\nif ($s) { $null = Await ($s." + method + "()) ([bool]) }\n");
        p.on("error", () => {});
      } else if (platform === "linux") {
        const a = { toggle: "play-pause", next: "next", prev: "previous" }[cmd];
        if (a) execFile("playerctl", [a], () => {});
      }
    } catch (e) {}
    if (cmd === "toggle" && np) {
      np.pos = currentPos();
      np.at = Date.now();
      np.playing = !np.playing;
    }
  }

  if (platform === "win32") startWindows();
  else if (platform === "linux") startLinux();

  // ───────────────────────────── Widget (DOM) ─────────────────────────────
  // Barra compacta: portada cuadrada + tarjeta. Al pasar el mouse por el widget aparecen los
  // controles y el tiempo sobre la portada. Pensado para no costar FPS: capa propia de GPU, se mueve con transform,
  // sin sombras ni blur por defecto y solo toca el DOM cuando algo cambia.

  const POS_KEY = "nowPlaying.pos";
  let hiddenByUser = false;

  const style = document.createElement("style");
  style.textContent = `
.npw{position:fixed;left:0;top:0;z-index:2147483000;display:none;box-sizing:border-box;width:27em;height:4.7em;
  user-select:none;-webkit-user-select:none;touch-action:none;cursor:grab;
  font-family:"Montserrat","Segoe UI",system-ui,-apple-system,sans-serif;font-size:16px;line-height:1.2;
  color:var(--np-fg);contain:layout paint style;will-change:transform}
.npw.drag{cursor:grabbing}
.npw .box{position:absolute;left:0;top:0;right:0;bottom:0;display:flex;overflow:hidden;
  background:var(--np-bg)}
.npw .box{opacity:var(--np-wo,1)}
.npw.blur .box{backdrop-filter:blur(var(--np-blur,14px));-webkit-backdrop-filter:blur(var(--np-blur,14px))}
.npw .art{position:relative;flex:none;width:4.7em;height:4.7em;background:rgba(255,255,255,.12) center/cover no-repeat}
.npw .card{flex:1;min-width:0;display:flex;align-items:center;padding:0 .5em 0 1.1em}
.npw .txt{flex:1;min-width:0}
.npw .title,.npw .artist{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.npw .title{font-weight:800;font-size:1.1em;letter-spacing:.03em;text-transform:uppercase}
.npw.nouc .title{text-transform:none;font-weight:700;letter-spacing:0}
.npw .artist{font-size:.92em;font-weight:600;opacity:.8;margin-top:.1em}
.npw .btns{flex:none;display:flex;align-items:center;margin-left:.4em}
.npw.noctl .btns{display:none}
.npw button{all:unset;display:flex;align-items:center;justify-content:center;cursor:pointer;color:var(--np-fg);padding:.35em}
.npw button:hover{opacity:.65}
.npw button:active{transform:scale(.9)}
.npw button svg{width:1.5em;height:1.5em;fill:none;stroke:currentColor;stroke-width:2;stroke-linejoin:round;stroke-linecap:round}
.npw .bar{position:absolute;left:0;right:0;bottom:0;height:.14em;background:var(--np-tr)}
.npw .fill{width:100%;height:100%;background:var(--np-ac);transform-origin:left;transform:scaleX(0)}
`;
  document.head.appendChild(style);

  const ICON_PAUSE =
    "M7.5 5h1A1.5 1.5 0 0 1 10 6.5v11A1.5 1.5 0 0 1 8.5 19h-1A1.5 1.5 0 0 1 6 17.5v-11A1.5 1.5 0 0 1 7.5 5zM15.5 5h1A1.5 1.5 0 0 1 18 6.5v11a1.5 1.5 0 0 1-1.5 1.5h-1a1.5 1.5 0 0 1-1.5-1.5v-11A1.5 1.5 0 0 1 15.5 5z";
  const ICON_PLAY = "M8 5.5v13L19 12z";

  const root = document.createElement("div");
  root.className = "npw";
  root.innerHTML =
    '<div class="box">' +
    '<div class="art"></div>' +
    '<div class="card"><div class="txt"><div class="title"></div><div class="artist"></div></div>' +
    '<div class="btns">' +
    '<button class="prev" title="Anterior"><svg viewBox="0 0 24 24"><path d="M11 6.5v11L3.5 12zM20.5 6.5v11L13 12z"/></svg></button>' +
    '<button class="play" title="Pausa / Play"><svg viewBox="0 0 24 24"><path class="ic" d="' + ICON_PAUSE + '"/></svg></button>' +
    '<button class="next" title="Siguiente"><svg viewBox="0 0 24 24"><path d="M13 6.5v11L20.5 12zM3.5 6.5v11L11 12z"/></svg></button>' +
    "</div></div>" +
    '<div class="bar"><div class="fill"></div></div>' +
    "</div>";
  document.body.appendChild(root);

  const $ = (s) => root.querySelector(s);
  const el = {
    art: $(".art"),
    title: $(".title"),
    artist: $(".artist"),
    bar: $(".bar"),
    fill: $(".fill"),
    icon: $(".ic"),
  };


  $(".prev").addEventListener("click", () => control("prev"));
  $(".next").addEventListener("click", () => control("next"));
  $(".play").addEventListener("click", () => control("toggle"));

  // Posición (se mueve con transform: no dispara layout)
  let pos = null; // { x, y } o null = abajo a la derecha
  try {
    const saved = JSON.parse(localStorage.getItem(POS_KEY) || "null");
    if (saved && isFinite(saved.x) && isFinite(saved.y)) pos = saved;
  } catch (e) {}

  function place(x, y) {
    const w = root.offsetWidth || 400;
    const h = root.offsetHeight || 75;
    x = Math.round(Math.max(0, Math.min(window.innerWidth - w, x)));
    y = Math.round(Math.max(0, Math.min(window.innerHeight - h, y)));
    root.style.transform = "translate3d(" + x + "px," + y + "px,0)";
    return { x, y };
  }

  function applyPosition() {
    if (pos) pos = place(pos.x, pos.y);
    else {
      const w = root.offsetWidth || 400;
      const h = root.offsetHeight || 75;
      place(window.innerWidth - w - 24, window.innerHeight - h - 24);
    }
  }

  let drag = null;
  const onDown = (e) => {
    if (e.button !== 0 || e.target.closest("button")) return;
    const r = root.getBoundingClientRect();
    drag = { dx: e.clientX - r.left, dy: e.clientY - r.top };
    root.classList.add("drag");
    try {
      root.setPointerCapture(e.pointerId);
    } catch (err) {}
    e.preventDefault();
  };
  const onMove = (e) => {
    if (drag) pos = place(e.clientX - drag.dx, e.clientY - drag.dy);
  };
  const onUp = () => {
    if (!drag) return;
    drag = null;
    root.classList.remove("drag");
    try {
      localStorage.setItem(POS_KEY, JSON.stringify(pos));
    } catch (e) {}
  };
  root.addEventListener("pointerdown", onDown);
  root.addEventListener("pointermove", onMove);
  root.addEventListener("pointerup", onUp);
  root.addEventListener("pointercancel", onUp);
  const onResize = () => applyPosition();
  window.addEventListener("resize", onResize);

  // ───────────────────────────── Render ─────────────────────────────

  const fmt = (s) => {
    s = Math.max(0, Math.floor(s || 0));
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  };
  const toRgb = (c, fallback) =>
    c == null || c < 0 ? fallback : [(c >> 16) & 255, (c >> 8) & 255, c & 255];

  // Reduce la portada a 160px una sola vez por canción (menos memoria de GPU)
  function shrink(src, cb) {
    const img = new Image();
    img.onload = () => {
      try {
        const S = 160;
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        const m = Math.min(w, h);
        const c = document.createElement("canvas");
        c.width = c.height = S;
        c.getContext("2d").drawImage(img, (w - m) / 2, (h - m) / 2, m, m, 0, 0, S, S);
        cb(c.toDataURL("image/jpeg", 0.88));
      } catch (e) {
        cb(src);
      }
    };
    img.onerror = () => cb(null);
    img.src = src;
  }

  const shown = { tk: null, thumb: null, playing: null, sig: "", t1: "", fill: -1, vis: false, prog: null };

  function render() {
    const v = app.variables || {};
    const visible =
      !hiddenByUser && np && (v.showOutsideRoom !== false || app.room) && !(v.hideWhenPaused && !np.playing);

    if (!visible) {
      if (shown.vis) {
        root.style.display = "none";
        shown.vis = false;
      }
      return;
    }

    // Estilos configurables (solo si cambió algo)
    const sig = [v.theme, v.customBackground, v.bgOpacity, v.widgetOpacity, v.customText, v.customAccent, v.size, v.blur, v.blurAmount, v.showControls, v.uppercase].join("|");
    const styleChanged = sig !== shown.sig;
    if (styleChanged) {
      shown.sig = sig;
      const T = THEMES[v.theme | 0] || THEMES[0];
      const pick = (own, base) => (own != null && own !== "" && Number(own) >= 0 ? Number(own) : base);
      const bg = toRgb(pick(v.customBackground, T[1]), null);
      const op = v.bgOpacity == null ? 0.5 : Math.max(0, Math.min(1, Number(v.bgOpacity)));
      const fg = toRgb(pick(v.customText, T[2]), [255, 255, 255]);
      const ac = toRgb(pick(v.customAccent, T[3]), fg);
      root.style.setProperty("--np-bg", bg ? "rgba(" + bg.join(",") + "," + op + ")" : "transparent");
      root.style.setProperty("--np-fg", "rgb(" + fg.join(",") + ")");
      root.style.setProperty("--np-ac", "rgb(" + ac.join(",") + ")");
      root.style.setProperty("--np-tr", "rgba(" + fg.join(",") + ",.2)");
      root.style.fontFamily = T[4] || "";
      // la opacidad va en la caja y no en el contenedor: con opacity < 1 en el contenedor el navegador desactiva el desenfoque
      root.style.setProperty("--np-wo", String(v.widgetOpacity == null ? 1 : Math.max(0.1, Math.min(1, v.widgetOpacity))));
      root.style.setProperty("--np-blur", (v.blurAmount || 14) + "px");
      root.style.fontSize = 16 * (v.size || 1) + "px";
      root.classList.toggle("blur", !!v.blur);
      root.classList.toggle("noctl", v.showControls === false);
      root.classList.toggle("nouc", v.uppercase === false);
    }

    if (!shown.vis) {
      root.style.display = "block";
      shown.vis = true;
      applyPosition();
    } else if (styleChanged) applyPosition();

    // Texto
    const tk = np.key + "|" + !!v.artistFirst;
    if (tk !== shown.tk) {
      shown.tk = tk;
      const second = np.artist + (np.artist && np.album ? " · " : "") + np.album;
      el.title.textContent = (v.artistFirst ? np.artist : np.title) || "—";
      el.artist.textContent = v.artistFirst ? np.title : second;
    }

    // Portada
    if (np.thumb !== shown.thumb) {
      const t = np.thumb;
      shown.thumb = t;
      if (!t) el.art.style.backgroundImage = "none";
      else
        shrink(t, (url) => {
          if (shown.thumb !== t) return; // ya cambió la canción
          if (url) el.art.style.backgroundImage = 'url("' + url.replace(/"/g, "%22") + '")';
          else lastError = "el navegador no pudo decodificar/cargar la portada (¿CSP bloquea data:?)";
        });
    }

    // Play / pausa (ícono)
    if (np.playing !== shown.playing) {
      shown.playing = np.playing;
      el.icon.setAttribute("d", np.playing ? ICON_PAUSE : ICON_PLAY);
    }

    // Progreso (línea fina abajo)
    const showProg = v.showProgress !== false && np.dur > 0;
    if (showProg !== shown.prog) {
      shown.prog = showProg;
      el.bar.style.display = showProg ? "" : "none";
    }
    const p = currentPos();
    if (showProg) {
      const f = Math.round(Math.min(1, p / np.dur) * 500) / 500;
      if (f !== shown.fill) {
        shown.fill = f;
        el.fill.style.transform = "scaleX(" + f + ")";
      }
    }
  }

  const renderTimer = setInterval(render, 500);
  render();
  renderNow = () => {
    try {
      render();
    } catch (e) {}
  };

  // ───────────────────────────── Comandos y limpieza ─────────────────────────────

  const offCmd = app.addChatCommand(
    "musica",
    (args) => {
      const a = String((args && args[0]) || "").toLowerCase();
      if (a === "ocultar" || a === "hide") {
        hiddenByUser = true;
        app.notice("Widget de música oculto. Usá /musica mostrar para verlo de nuevo.");
      } else if (a === "mostrar" || a === "show") {
        hiddenByUser = false;
        app.notice("Widget de música visible.");
      } else if (a === "reset") {
        pos = null;
        try {
          localStorage.removeItem(POS_KEY);
        } catch (e) {}
        applyPosition();
        app.notice("Widget de música devuelto a su lugar.");
      } else if (a === "temas" || a === "themes") {
        app.notice(
          "Temas (variable theme en Settings → Plugins): " +
            THEMES.map((t, i) => i + " " + t[0]).join(" · ")
        );
      } else if (a === "debug") {
        app.notice(
          "nowPlaying · sistema: " + platform +
            " · canción: " + (np ? np.title + " - " + np.artist : "ninguna detectada") +
            " · portada: " + (np && np.thumb ? "recibida (" + Math.round(String(np.thumb).length / 1024) + " KB)" : "no") +
            " · tema: " + (app.variables && app.variables.theme) +
            " · fondo: " + (app.variables && app.variables.customBackground) +
            " · opacidad: " + (app.variables && app.variables.bgOpacity) +
            (lastError ? " · motivo: " + lastError : "")
        );
      } else {
        app.notice("Uso: /musica ocultar | mostrar | reset | temas | debug");
      }
    },
    { description: "Widget de música: ocultar, mostrar, reset de posición o debug." }
  );

  return () => {
    stopped = true;
    clearInterval(renderTimer);
    clearInterval(linuxTimer);
    clearTimeout(restartTimer);
    try {
      if (proc) proc.kill();
    } catch (e) {}
    window.removeEventListener("resize", onResize);
    offCmd();
    root.remove();
    style.remove();
  };
};
