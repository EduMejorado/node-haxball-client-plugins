/*
 * PilotoIA — piloto automático para node-haxball-client                      v1.3.1
 * ------------------------------------------------------------------------------
 * Una IA juega con tu jugador en la sala en la que estés (como host o como invitado):
 * cancha clásica, futsal, x3, x5, x7... lee los arcos, los límites y la velocidad de cada mapa.
 * Es VISIBLE a propósito: mientras está activa tu avatar pasa a ser 🤖 y se avisa en el chat
 * que está jugando un bot, así los demás saben que no sos vos.
 *
 * Comandos (los escribís vos en el chat; prefijo configurable, por defecto "#ia"):
 *   #ia on | off            activa / desactiva (también "#ia" solo)
 *   También: la tecla configurable (por defecto F8) o el botón "activarDesactivar" del plugin.
 *   Los comandos se procesan en tu cliente antes de mandarse, así que funcionan aunque la sala
 *   bloquee u oculte el chat (salas con login, muteo o scripts que esconden comandos).
 *   #ia modo normal|1v1|defensor|arquero
 *   #ia pase 0-100          probabilidad de pasarla a un compañero
 *   #ia pared 0-100         probabilidad de picarla contra la pared
 *   #ia ole 0-100           probabilidad de olear (aguantarla y gambetear sin patear)
 *   #ia estado              muestra la configuración (solo a vos)
 *
 * Los mismos valores se pueden cambiar en las variables del plugin.
 * En los mensajes de gol y de victoria se pueden usar: {jugador} {nuestros} {ellos} {rojo} {azul}
 */
module.exports = function(API){
  const { VariableType, AllowFlags, Utils, Plugin } = API;

  Object.setPrototypeOf(this, Plugin.prototype);
  Plugin.call(this, "PilotoIA", true, {
    version: "1.3.1",
    author: "@prodsvnto",
    description: `Una IA juega por vos ("#ia on" / "#ia off") en cualquier sala. Modos normal/1v1/defensor/arquero, pases, paredes y olé configurables. Mientras juega, tu avatar es 🤖 y se avisa en el chat que es un bot.`,
    allowFlags: AllowFlags.CreateRoom | AllowFlags.JoinRoom
  });

  this.defineVariable({ name: "comando", description: "Prefijo del comando de chat.", type: VariableType.String, value: "#ia" });
  this.defineVariable({ name: "tecla", description: "Tecla para activar/desactivar la IA (ej.: F8, F9, Insert). Vacío = sin tecla.", type: VariableType.String, value: "F8" });
  this.defineVariable({ name: "activarDesactivar", description: "Activa o desactiva la IA.", type: VariableType.Void, value: function(){ toggle(); } });
  this.defineVariable({ name: "modo", description: "normal = juega en toda la cancha · 1v1 = para mano a mano: marca de frente al rival y le tapa el tiro · defensor = no pasa de mitad de cancha y prioriza despejar · arquero = se queda en el arco y sale solo si la pelota está cerca.", type: VariableType.String, value: "normal" });
  this.defineVariable({ name: "probPase", description: "Probabilidad (%) de buscar un pase a un compañero al recuperar la pelota.", type: VariableType.Integer, value: 25, range: { min: 0, max: 100, step: 1 } });
  this.defineVariable({ name: "probPared", description: "Probabilidad (%) de tirar picándola contra la pared lateral.", type: VariableType.Integer, value: 10, range: { min: 0, max: 100, step: 1 } });
  this.defineVariable({ name: "probOle", description: "Probabilidad (%) de olear: aguantar la pelota y gambetear unos segundos antes de tirar (solo en modo normal).", type: VariableType.Integer, value: 10, range: { min: 0, max: 100, step: 1 } });
  this.defineVariable({ name: "mensajesChat", description: "Escribir en el chat cuando la IA mete un gol o gana un partido.", type: VariableType.Boolean, value: true });
  this.defineVariable({ name: "mensajeGol", description: "Mensaje cuando la IA mete un gol.", type: VariableType.String, value: "⚽ ¡GOOOL! 🤖" });
  this.defineVariable({ name: "mensajeVictoria", description: "Mensaje cuando el equipo de la IA gana el partido.", type: VariableType.String, value: "🏆 ¡Ganamos {nuestros} a {ellos}! 🤖" });

  const that = this, BOT_AVATAR = "🤖", REMIND_MS = 90000, MODOS = ["normal", "1v1", "defensor", "arquero"];

  // ===================== CEREBRO DE LA IA =====================
  // createBrain(getCfg) -> { decide(state, myId) -> {x,y,kick,...} | null, notifyKick() }
  // getCfg() -> { modo: "normal"|"1v1"|"defensor"|"arquero", pase: 0-100, pared: 0-100, ole: 0-100 }
  function createBrain(getCfg){
    getCfg = getCfg || function(){ return {}; };
    var vmax = 2.4, kickCooldown = 0, lastKick = false, lastBallSpeed = 0, prevTeam = 0, kickHeld = 0;
    var stuck = 0, stuckSide = 1, hist = [], retreat = 0, poss = null, lostTicks = 0, geomFor = null, geom = null;
    var rnd = Math.random, kickSpeed = 5, DAMP = 0.96, heldDir = -1, heldTicks = 0, prevIn = { x: 0, y: 0 }, cruise = -1;
    function len(x, y){ return Math.sqrt(x*x+y*y); }
    function clamp(v, a, b){ return v<a ? a : v>b ? b : v; }

    // ---- geometría de la cancha, leída del mapa (sirve para cualquier sala: x3, x5, x7, futsal...) ----
    function readGeometry(st, ball){
      var g = { goals: { 1: null, 2: null }, W: st.width || 400, H: st.height || 200 };
      (st.goals || []).forEach(function(go){
        var t = go.team && go.team.id;
        if ((t===1 || t===2) && !g.goals[t]) g.goals[t] = { x: (go.p0.x+go.p1.x)/2, y: (go.p0.y+go.p1.y)/2, p0: { x: go.p0.x, y: go.p0.y }, p1: { x: go.p1.x, y: go.p1.y } };
      });
      var bm = ball.cGroup || 1, top = -Infinity, bot = Infinity;
      (st.planes || []).forEach(function(p){
        if (!(p.cMask & bm)) return;
        if (Math.abs(p.normal.x) < 0.01){ if (p.normal.y > 0) top = Math.max(top, p.dist); else bot = Math.min(bot, -p.dist); }
      });
      var segTop = null, segBot = null;
      (st.segments || []).forEach(function(s){
        if (!(s.cMask & bm) || !s.v0 || !s.v1) return;
        var a = s.v0.pos, b = s.v1.pos;
        if (Math.abs(a.y-b.y) > 1 || Math.abs(a.x-b.x) < 80) return;
        var L = Math.abs(a.x-b.x);
        if (a.y < 0){ if (!segTop || L > segTop.L) segTop = { y: a.y, L: L }; }
        else if (a.y > 0){ if (!segBot || L > segBot.L) segBot = { y: a.y, L: L }; }
      });
      if (segTop) top = Math.max(top, segTop.y);
      if (segBot) bot = Math.min(bot, segBot.y);
      var H = Math.min(isFinite(top) ? -top : g.H, isFinite(bot) ? bot : g.H);
      if (!(H > 30)) H = g.H;
      var gx = 0; [1, 2].forEach(function(t){ if (g.goals[t]) gx = Math.max(gx, Math.abs(g.goals[t].x)); });
      g.Wb = gx > 50 ? gx : g.W; g.Hb = H;
      return g;
    }
    function goalsOf(teamId){
      var own = geom.goals[teamId], opp = geom.goals[3-teamId], W = geom.Wb;
      if (!own) own = { x: teamId===1 ? -W : W, y: 0 };
      if (!opp) opp = { x: teamId===1 ? W : -W, y: 0 };
      if (!own.p0){ own.p0 = { x: own.x, y: -40 }; own.p1 = { x: own.x, y: 40 }; }
      if (!opp.p0){ opp.p0 = { x: opp.x, y: -40 }; opp.p1 = { x: opp.x, y: 40 }; }
      return { own: own, opp: opp };
    }
    // trayectoria aproximada de la pelota con rebotes en los laterales
    function predict(ball, n){
      var W = geom.Wb, H = geom.Hb - ball.radius, px = ball.pos.x, py = ball.pos.y, vx = ball.speed.x, vy = ball.speed.y, d = ball.damping || 0.99, pts = [];
      for (var k=0;k<n;k++){
        pts.push({ x: px, y: py });
        px += vx; py += vy; vx *= d; vy *= d;
        if (py > H){ py = 2*H-py; vy = -vy*0.5; } else if (py < -H){ py = -2*H-py; vy = -vy*0.5; }
        if (px > W+30){ px = W+30; vx = 0; } else if (px < -W-30){ px = -W-30; vx = 0; }
      }
      return pts;
    }
    function interceptTime(disc, pts, reach){
      for (var k=0;k<pts.length;k++){
        if (len(pts[k].x-disc.pos.x, pts[k].y-disc.pos.y) - reach <= vmax*k*0.85 + 2) return k;
      }
      return pts.length;
    }
    function laneClear(ax, ay, bx, by, opps, margin){
      var vx = bx-ax, vy = by-ay, vl = len(vx, vy) || 1;
      for (var i=0;i<opps.length;i++){
        var ox = opps[i].pos.x-ax, oy = opps[i].pos.y-ay, along = (ox*vx+oy*vy)/vl;
        if (along < 0 || along > vl) continue;
        if (Math.abs(ox*vy-oy*vx)/vl < opps[i].radius + margin) return false;
      }
      return true;
    }

    function decide(state, myId){
      var gs = state.gameState, players = state.players || [], me = null;
      for (var i=0;i<players.length;i++) if (players[i].id===myId){ me = players[i]; break; }
      if (!gs || !me || !me.disc || !me.team || me.team.id===0) return null;
      var ball = gs.physicsState.discs[0];
      if (!ball || !isFinite(ball.pos.x) || !isFinite(ball.pos.y)) return { x: 0, y: 0, kick: false };
      if (geomFor!==state.stadium){ geomFor = state.stadium; geom = readGeometry(state.stadium, ball); hist = []; }
      var cfg = getCfg() || {}, modo = cfg.modo || "normal";
      var teamId = me.team.id;
      if (teamId!==prevTeam){ prevTeam = teamId; kickCooldown = 0; poss = null; }
      var Wb = geom.Wb, Hb = geom.Hb, md = me.disc, r = md.radius, rb = ball.radius, reach = r + rb;
      var G = goalsOf(teamId), O = G.own, T = G.opp, pos = md.pos, vel = md.speed;
      var fwdx = T.x-O.x, fwdy = T.y-O.y, fwl = len(fwdx, fwdy) || 1; fwdx /= fwl; fwdy /= fwl;

      // velocidad máxima real de esta sala (cada mapa tiene su física)
      // se mide solo corriendo libre (misma tecla un rato, sin nadie cerca): los choques no cuentan
      var mySpeed = len(vel.x, vel.y), alone = true;
      players.forEach(function(p){ if (p.id!==myId && p.disc && len(p.disc.pos.x-pos.x, p.disc.pos.y-pos.y) < 60) alone = false; });
      if (len(ball.pos.x-pos.x, ball.pos.y-pos.y) < 50) alone = false;
      if (alone && heldTicks > 45 && (prevIn.x || prevIn.y)) vmax = clamp(Math.max(vmax*0.999, mySpeed*(prevIn.x && prevIn.y ? 1 : 1)), 1.2, 6);

      var bs = len(ball.speed.x, ball.speed.y), gapNow = len(ball.pos.x-pos.x, ball.pos.y-pos.y) - reach;
      if (lastKick && bs > lastBallSpeed + 1.5 && gapNow < 12){ kickCooldown = 5; kickSpeed = kickSpeed*0.7 + bs*0.3; }
      lastBallSpeed = bs;
      if (kickCooldown > 0) kickCooldown--;

      var pts = predict(ball, 120), myT = interceptTime(md, pts, reach), mateBest = 1e9, oppBest = 1e9, mates = [], opps = [];
      players.forEach(function(p){
        if (p.id===myId || !p.disc || !p.team || p.team.id===0) return;
        var t = interceptTime(p.disc, pts, p.disc.radius + rb);
        if (p.team.id===teamId){ mateBest = Math.min(mateBest, t); mates.push(p.disc); }
        else { oppBest = Math.min(oppBest, t); opps.push(p.disc); }
      });
      var I = pts[Math.min(myT, pts.length-1)];
      var ownDist = len(I.x-O.x, I.y-O.y), danger = ownDist < Wb*0.45;
      var ballProg = (ball.pos.x-O.x)*fwdx + (ball.pos.y-O.y)*fwdy; // 0 = arco propio, fwl = arco rival

      // ---- al ganar la pelota se sortea la jugada: pase / pared / olé / tiro ----
      var haveBall = gapNow < 9 && myT <= oppBest + 2;
      if (haveBall){
        lostTicks = 0;
        if (!poss){
          poss = { plan: "tiro", t: 0 };
          if (modo!=="arquero" && !danger){
            if (modo!=="1v1" && mates.length && rnd()*100 < (cfg.pase||0)) poss.plan = "pase";
            else if (rnd()*100 < (cfg.pared||0)) poss.plan = "pared";
            else if ((modo==="normal" || modo==="1v1") && rnd()*100 < (cfg.ole||0)) poss.plan = "ole";
          }
        }
        poss.t++;
        if (poss.plan==="ole" && poss.t > 170) poss.plan = "tiro";
      }
      else if (poss && ++lostTicks > 25) poss = null;
      var plan = poss ? poss.plan : "tiro";

      function aimGoal(){
        var best = null, bestScore = -1e9;
        for (var a=0;a<5;a++){
          var f = 0.15 + a*0.175, ax = T.p0.x + (T.p1.x-T.p0.x)*f, ay = T.p0.y + (T.p1.y-T.p0.y)*f;
          var vx = ax-I.x, vy = ay-I.y, vl = len(vx, vy) || 1, score = 0;
          opps.forEach(function(o){
            var ox = o.pos.x-I.x, oy = o.pos.y-I.y, along = (ox*vx+oy*vy)/vl;
            if (along < 0 || along > vl) return;
            score -= Math.max(0, 60 - Math.abs(ox*vy-oy*vx)/vl);
          });
          score -= Math.abs(f-0.5)*10;
          if (score > bestScore){ bestScore = score; best = { x: ax, y: ay }; }
        }
        return best;
      }
      // ticks que tarda la pelota pateada en recorrer d (frena con el damping de la pelota)
      function travelTicks(d){
        var db = ball.damping || 0.99, x = d*(1-db)/kickSpeed;
        return x >= 0.95 ? 1e9 : Math.log(1-x)/Math.log(db);
      }
      // ¿algún rival llega a cortar una pelota que va de (ax,ay) a (bx,by) saliendo en t0 ticks?
      function safeLane(ax, ay, bx, by, t0){
        var d = len(bx-ax, by-ay) || 1, vx = (bx-ax)/d, vy = (by-ay)/d, safe = 1e9;
        for (var j=0;j<opps.length;j++){
          var o = opps[j], ox = o.pos.x-ax, oy = o.pos.y-ay, along = clamp(ox*vx+oy*vy, 0, d);
          var perp = len(ox - vx*along, oy - vy*along) - o.radius - rb;
          safe = Math.min(safe, Math.max(0, perp)/(vmax*0.9) - (t0 + travelTicks(along) + 3));
        }
        return safe;
      }
      function aimPass(){
        // pase al pie: al lugar donde va a estar el compañero cuando llegue la pelota
        var best = null, bestScore = -1e9, bx0 = ball.pos.x, by0 = ball.pos.y;
        mates.forEach(function(m){
          var lx = m.pos.x, ly = m.pos.y, t = 0;
          for (var it=0; it<3; it++){
            t = travelTicks(len(lx-bx0, ly-by0)); if (t > 200) break;
            var lead = Math.min(t, 60)*0.7;                    // el receptor también va hacia la pelota
            lx = m.pos.x + m.speed.x*lead; ly = m.pos.y + m.speed.y*lead;
          }
          lx = clamp(lx, -Wb+15, Wb-15); ly = clamp(ly, -Hb+15, Hb-15);
          var d = len(lx-bx0, ly-by0);
          if (d < 60 || t > 150) return;
          var marked = 1e9; opps.forEach(function(o){ marked = Math.min(marked, len(o.pos.x-lx, o.pos.y-ly)); });
          var prog = (lx-O.x)*fwdx + (ly-O.y)*fwdy;
          var safe = safeLane(bx0, by0, lx, ly, 0);
          if (safe >= 0){
            var sc = prog - d*0.25 + Math.min(marked, 120)*0.8 + Math.min(safe, 30);
            if (sc > bestScore){ bestScore = sc; best = { x: lx, y: ly, bank: false }; }
          }
          else {
            // directo está tapado: probar una pared contra el lateral (solo si ese camino está libre)
            var side = ly >= by0 ? 1 : -1, wy = side*(Hb - rb), my2 = 2*wy - ly;
            var kx = bx0 + (lx-bx0)*((wy-by0)/((my2-by0)||1)), legs = len(kx-bx0, wy-by0) + len(lx-kx, ly-wy);
            if (Math.abs(kx) < Wb-20 && legs < Wb*1.2){
              var s1 = safeLane(bx0, by0, kx, wy, 0), s2 = safeLane(kx, wy, lx, ly, travelTicks(len(kx-bx0, wy-by0)));
              if (Math.min(s1, s2) >= 2){
                var sc2 = prog - legs*0.3 + Math.min(marked, 120)*0.8 - 40;   // preferimos el pase directo
                if (sc2 > bestScore){ bestScore = sc2; best = { x: lx, y: my2, bank: true, rx: lx, ry: ly }; }
              }
            }
          }
        });
        return best;
      }
      function aimWall(){
        // la pica contra la pared lateral más cercana: apunta al reflejo del arco
        var side = I.y >= 0 ? 1 : -1, wy = side*(Hb - rb), A = aimGoal();
        if (Math.abs(A.x - I.x) < 60) return null;
        return { x: A.x, y: 2*wy - A.y };
      }
      var sx, sy, noKick = false, strict = false, passT = null;
      var clearing = danger && (oppBest < myT + 15 || (modo!=="normal" && modo!=="1v1"));
      if (clearing){
        var ax0 = I.x-O.x, ay0 = I.y-O.y, al0 = len(ax0, ay0) || 1;
        sx = ax0/al0 + fwdx*0.9; sy = ay0/al0 + fwdy*0.9;               // despejar: lejos del arco y hacia adelante
      }
      else {
        var A = null;
        if (plan==="pase"){
          A = aimPass(); strict = true; passT = A;
          // sin pase seguro: seguir llevando la pelota un rato buscando el pase, después tirar
          if (!A){ strict = false; noKick = true; if (poss.t > 110){ poss.plan = plan = "tiro"; noKick = false; } }
        }
        if (plan==="pared"){ A = aimWall(); strict = true; if (!A) poss.plan = plan = "tiro"; }
        if (plan==="ole"){
          // olé: aguantar la pelota alejándola del rival más cercano, sin patear
          var no = null, nd = 1e9;
          opps.forEach(function(o){ var d = len(o.pos.x-I.x, o.pos.y-I.y); if (d < nd){ nd = d; no = o; } });
          var ex = fwdx*0.5, ey = fwdy*0.5;
          if (no && nd < 120){ var ox = I.x-no.pos.x, oy = I.y-no.pos.y, ol = len(ox, oy) || 1; ex += ox/ol; ey += oy/ol; }
          A = { x: I.x + ex*100, y: I.y + ey*100 }; noKick = true;
        }
        if (!A) A = aimGoal();
        sx = A.x-I.x; sy = A.y-I.y;
      }
      var sl = len(sx, sy) || 1; sx /= sl; sy /= sl;
      if ((plan!=="pared" && plan!=="pase") || clearing){
        if (I.y > Hb-30 && sy > 0) sy *= -0.3; else if (I.y < -Hb+30 && sy < 0) sy *= -0.3;
        if (Math.abs(I.x) > Wb-30 && Math.abs(I.y) > 70 && sx*I.x > 0) sx *= -0.3;
        var l2 = len(sx, sy) || 1; sx /= l2; sy /= l2;
      }

      // ¿un rival tapa la pelota en esa dirección? gambetear por el costado libre
      var blocked = false;
      if (!clearing && plan!=="pase"){
        opps.forEach(function(o){
          var ox = o.pos.x-I.x, oy = o.pos.y-I.y, along = ox*sx+oy*sy, perp = ox*sy-oy*sx;
          if (along > 0 && along < 70 && Math.abs(perp) < o.radius+rb+6){
            blocked = true;
            var a2 = (perp > 0 ? -1 : 1)*0.95, c2 = Math.cos(a2), s2 = Math.sin(a2), nx2 = sx*c2 - sy*s2, ny2 = sx*s2 + sy*c2;
            if (Math.abs(I.y + ny2*60) > Hb-10){ a2 = -a2; c2 = Math.cos(a2); s2 = Math.sin(a2); nx2 = sx*c2 - sy*s2; ny2 = sx*s2 + sy*c2; }
            sx = nx2; sy = ny2;
          }
        });
      }

      // trabados: la pelota casi no se movió en ~1 s y estamos encima
      hist.push({ x: ball.pos.x, y: ball.pos.y }); if (hist.length > 60) hist.shift();
      var h0 = hist[0], still = hist.length >= 60 && len(ball.pos.x-h0.x, ball.pos.y-h0.y) < 18;
      if (still && gapNow < 16) stuck++; else stuck = Math.max(0, stuck-3);
      if (stuck > 10 && stuck <= 60 && !passT){
        var ang = stuckSide*1.1, c = Math.cos(ang), sn = Math.sin(ang), nx = sx*c - sy*sn, ny = sx*sn + sy*c; sx = nx; sy = ny;
      }
      if (stuck > 60){ stuck = 0; stuckSide = -stuckSide; retreat = 45; hist = []; }
      if (retreat > 0) retreat--;

      // ---- a dónde ir según el modo ----
      var engage, tx, ty, sprint = false, coverF = ballProg > fwl*0.5 ? 0.35 : 0.5;
      if (modo==="arquero") engage = ownDist < Wb*0.4 && myT <= oppBest + 10 && myT <= mateBest + 4;
      else if (modo==="defensor"){ engage = ballProg < fwl*0.55 && myT < mateBest + 8; coverF = Math.min(coverF, 0.3); }
      else engage = myT <= mateBest + 8;
      if (modo==="1v1") engage = true;
      if (retreat > 0) engage = false;

      if (!engage){
        if (modo==="arquero"){
          // pararse en el arco, a la altura por la que va a llegar la pelota
          var gy0 = Math.min(O.p0.y, O.p1.y), gy1 = Math.max(O.p0.y, O.p1.y), cross = ball.pos.y;
          for (var k=0;k<pts.length;k++){ if ((pts[k].x-O.x)*fwdx + (pts[k].y-O.y)*fwdy < r*2){ cross = pts[k].y; break; } }
          tx = O.x + fwdx*(r+10); ty = clamp(cross*0.85 + ball.pos.y*0.15, gy0 + r*0.6, gy1 - r*0.6);
          sprint = Math.abs(ty-pos.y) > 25;
        }
        else {
          tx = O.x + (ball.pos.x-O.x)*coverF; ty = O.y + (ball.pos.y-O.y)*coverF*0.8;
          if (modo==="defensor"){ var p2 = (tx-O.x)*fwdx + (ty-O.y)*fwdy; if (p2 > fwl*0.45){ tx -= fwdx*(p2-fwl*0.45); ty -= fwdy*(p2-fwl*0.45); } }
        }
      }
      else {
        // acercarse a la pelota en curva (sin frenar): el punto de llegada se va corriendo
        // hacia atrás de la pelota según qué tan mal alineados estemos con la dirección del tiro
        var push = plan==="ole" ? 3 : 6;
        var tbx = I.x-pos.x, tby = I.y-pos.y, tbl = len(tbx, tby) || 1, align = (tbx*sx + tby*sy)/tbl;
        if (align > 0.85 || tbl < reach + 3){ tx = I.x + sx*push; ty = I.y + sy*push; sprint = plan!=="ole"; }
        else {
          var px = -sy, py = sx, side = ((pos.x-I.x)*px + (pos.y-I.y)*py) >= 0 ? 1 : -1;
          var mis = (1 - align)/2;                            // 0 = alineados … 1 = del lado contrario
          var back = (reach + 4) + mis*(reach + 30), lat = mis > 0.45 ? (reach + 14)*Math.min(1, (mis-0.45)*3) : 0;
          tx = I.x - sx*back + px*side*lat; ty = I.y - sy*back + py*side*lat;
          sprint = tbl > reach + 60;                            // lejos: a fondo; cerca: frenar lo justo
        }
        if (modo==="1v1" && oppBest + 3 < myT && !passT){
          // 1v1: el rival llega primero → marcarlo de frente, entre la pelota y el arco,
          // cerca para tapar el tiro y quitársela apenas se le escape
          var gx1 = ball.pos.x-O.x, gy1 = ball.pos.y-O.y, gl1 = len(gx1, gy1) || 1;
          var k1 = clamp(gl1*0.3, reach + 14, 75);
          tx = ball.pos.x - gx1/gl1*k1; ty = ball.pos.y - gy1/gl1*k1; sprint = len(tx-pos.x, ty-pos.y) > 40;
          if (bs > 1.2){ var into = (ball.speed.x*(pos.x-ball.pos.x) + ball.speed.y*(pos.y-ball.pos.y)) > 0; if (into && oppBest > 3){ tx = I.x; ty = I.y; sprint = true; } }
        }
        else if (oppBest + 20 < myT){
          var gx = ball.pos.x-O.x, gy = ball.pos.y-O.y, gl = len(gx, gy) || 1, k2 = Math.min(gl*0.5, 90);
          tx = ball.pos.x - gx/gl*k2; ty = ball.pos.y - gy/gl*k2; sprint = false;
        }
        if (passT && gapNow < 60){
          // pase: ubicarse exactamente detrás de la pelota en la línea del pase y recién ahí tocarla
          var qx = passT.x-ball.pos.x, qy = passT.y-ball.pos.y, ql = len(qx, qy) || 1; qx /= ql; qy /= ql;
          var hx = ball.pos.x-pos.x, hy = ball.pos.y-pos.y, hl = len(hx, hy) || 1, al2 = (hx*qx + hy*qy)/hl;
          if (al2 > 0.985){ tx = ball.pos.x + qx*8; ty = ball.pos.y + qy*8; sprint = false; }
          else {
            var bk = reach + 3 + (1-al2)*25, pqx = -qy, pqy = qx, sd = ((pos.x-ball.pos.x)*pqx + (pos.y-ball.pos.y)*pqy) >= 0 ? 1 : -1;
            tx = ball.pos.x - qx*bk + (al2 < 0.3 ? pqx*sd*(reach+10) : 0); ty = ball.pos.y - qy*bk + (al2 < 0.3 ? pqy*sd*(reach+10) : 0);
            sprint = false;
          }
        }
        if (stuck > 25 && retreat===0){ tx = ball.pos.x; ty = ball.pos.y; sprint = true; }
      }
      tx = clamp(tx, -Wb-20, Wb+20); ty = clamp(ty, -Hb-20, Hb+20);

      // ---- movimiento: probar las 9 teclas con la física de Haxball y elegir la mejor ----
      // velocidad deseada: a fondo hacia el objetivo, frenando solo lo justo para no pasarse
      var acc = vmax*(1-DAMP)/DAMP, dx = tx-pos.x, dy = ty-pos.y, dl = len(dx, dy);
      var vt = sprint ? vmax : Math.min(vmax, Math.sqrt(2*acc*1.6*Math.max(0, dl-1)));
      if (plan==="ole" && engage) vt = Math.min(vt, vmax*0.75);
      var wx = dl > 0.5 ? dx/dl*vt : 0, wy = dl > 0.5 ? dy/dl*vt : 0;
      var bestC = 1e9, mx = 0, my = 0, DIRS = [[1,0],[1,1],[0,1],[-1,1],[-1,0],[-1,-1],[0,-1],[1,-1]];
      if (dl > 55 && vt >= vmax*0.9 && (sprint || dl > 120) && !(passT && gapNow < 80)){
        // en carrera: elegir una de las 8 direcciones y sostenerla (sin zigzag); se corrige un poco
        // la velocidad lateral que traemos, y se cambia de rumbo solo si el objetivo se va de verdad
        var hx = wx + (wx-vel.x)*0.5, hy = wy + (wy-vel.y)*0.5, ang = Math.atan2(hy, hx);
        var best8 = ((Math.round(ang/(Math.PI/4)) % 8) + 8) % 8;
        if (cruise >= 0){
          var ca = Math.atan2(DIRS[cruise][1], DIRS[cruise][0]), dif = Math.abs(Math.atan2(Math.sin(ang-ca), Math.cos(ang-ca)));
          if (dif < Math.PI/8 + 0.28) best8 = cruise;   // 22,5° + ~16° de margen
        }
        cruise = best8; mx = DIRS[best8][0]; my = DIRS[best8][1]; bestC = -1;
      }
      else cruise = -1;
      if (bestC >= 0) for (var ix=-1; ix<=1; ix++) for (var iy=-1; iy<=1; iy++){
        var n = (ix && iy) ? Math.SQRT1_2 : 1;
        var nvx = (vel.x + ix*n*acc)*DAMP, nvy = (vel.y + iy*n*acc)*DAMP;
        var cst = len(nvx-wx, nvy-wy);
        if (ix===prevIn.x && iy===prevIn.y && (ix || iy)) cst -= acc*0.35; // un poco de inercia: evita cambiar de tecla por nada
        if (cst < bestC){ bestC = cst; mx = ix; my = iy; }
      }
      var dirCode = (mx+1)*3 + (my+1);
      if (dirCode===heldDir) heldTicks++; else { heldDir = dirCode; heldTicks = 0; }
      prevIn = { x: mx, y: my };

      // ---- patear ----
      var bdx = ball.pos.x-pos.x, bdy = ball.pos.y-pos.y, bl = len(bdx, bdy), kick = false;
      if (kickCooldown===0 && bl - reach < 5){
        var dirOk = (bdx*sx + bdy*sy)/(bl||1);
        if (passT){ var qx = passT.x-ball.pos.x, qy = passT.y-ball.pos.y, ql = len(qx, qy) || 1; dirOk = (bdx*qx + bdy*qy)/((bl||1)*ql); }
        var towardOwn = (bdx*(O.x-ball.pos.x) + bdy*(O.y-ball.pos.y)) > 0 && len(O.x-ball.pos.x, O.y-ball.pos.y) < Wb*0.6;
        kick = (dirOk > (passT ? 0.985 : strict ? 0.8 : 0.55) && !towardOwn && !blocked && !noKick) || (stuck > 25 && !towardOwn);
      }
      if (kick){ kickHeld++; if (kickHeld > 4){ kick = false; kickHeld = 0; } } else kickHeld = 0;
      if (kick && poss && (plan==="pase" || plan==="pared")) poss.done = plan;
      lastKick = kick;
      return { x: mx, y: my, kick: kick, plan: plan, engage: engage, passT: passT };
    }
    return { decide: decide, notifyKick: function(){ kickCooldown = 5; }, setRandom: function(f){ rnd = f; } };
  }


  var active = false, brain = null, savedAvatar = null, lastNotice = 0;
  var pending = null;      // activación esperando confirmar que la sala ve el aviso
  var origSendChat = null, patchedRoom = null, keyHandler = null;
  var lastToucher = null, score = { 1: 0, 2: 0 };

  function myPlayer(){ try { return that.room.currentPlayer || null; } catch(e){ return null; } }
  function rawChat(msg, target){
    try { if (origSendChat && patchedRoom===that.room) origSendChat.call(that.room, msg, target); else that.room.sendChat(msg, target); } catch(e){}
  }
  function chat(msg){ rawChat(msg); }
  // mensajes solo para vos (no pasan por la sala): cartelito en pantalla o consola
  function local(msg){
    try {
      if (typeof document!=="undefined" && document.body){
        var d = document.createElement("div");
        d.textContent = msg;
        d.style.cssText = "position:fixed;left:50%;top:18px;transform:translateX(-50%);z-index:99999;background:#111d;color:#fff;font:14px sans-serif;padding:8px 14px;border-radius:6px;border:1px solid #555;pointer-events:none;max-width:80vw;text-align:center";
        document.body.appendChild(d);
        setTimeout(function(){ try { d.remove(); } catch(e){} }, 4500);
        return;
      }
    } catch(e){}
    try { console.log("[PilotoIA] "+msg); } catch(e){}
  }
  function cfg(){
    var m = String(that.modo || "normal").toLowerCase();
    return { modo: MODOS.indexOf(m)>=0 ? m : "normal", pase: that.probPase|0, pared: that.probPared|0, ole: that.probOle|0 };
  }
  function notice(force){
    var now = Date.now();
    if (!force && now - lastNotice < REMIND_MS) return;
    lastNotice = now;
    chat(noticeText());
  }
  // Al activar: se avisa en el chat y se pone el avatar 🤖. La IA empieza a jugar recién cuando
  // la sala confirma que los demás ven el aviso (vuelve el mensaje o el avatar). Si la sala no deja
  // avisar de ninguna de las dos formas, no se activa.
  function setOn(on){
    var me = myPlayer();
    if (on){
      if (active || pending) return;
      savedAvatar = me ? (me.avatar || "") : "";
      var text = noticeText();
      var p = pending = { text: text };
      p.timer = setTimeout(function(){ if (pending===p) failActivation(); }, 6000);
      local("🤖 Activando la IA…");
      lastNotice = Date.now();
      try { that.room.setAvatar(BOT_AVATAR); } catch(e){}
      rawChat(text);
    }
    else {
      if (pending){ cancelPending(); local("🤖 Activación cancelada."); return; }
      if (!active) return;
      active = false; brain = null;
      try { that.room.setKeyState(0); } catch(e){}
      try { that.room.setAvatar(savedAvatar || ""); } catch(e){}
      chat(BOT_AVATAR+" Piloto automático desactivado: vuelve a jugar "+(me ? me.name : "el jugador")+".");
      local("🤖 IA desactivada.");
    }
  }
  function toggle(){ setOn(!(active || pending)); }
  function noticeText(){ var me = myPlayer(); return BOT_AVATAR+" Aviso: está jugando una IA (piloto automático) en lugar de "+(me ? me.name : "este jugador")+"."; }
  function confirmActivation(how){
    if (!pending) return;
    clearTimeout(pending.timer); pending = null;
    active = true; brain = createBrain(cfg);
    var me = myPlayer();
    local("🤖 IA activada ("+how+")."+(me && me.team && me.team.id===0 ? " Estás de espectador: juega cuando entres a un equipo." : ""));
  }
  function cancelPending(){
    if (!pending) return;
    clearTimeout(pending.timer); pending = null;
    try { that.room.setAvatar(savedAvatar || ""); } catch(e){}
  }
  function failActivation(){
    cancelPending();
    local("🤖 No se activó: esta sala no muestra tu chat ni tu avatar, así que no hay forma de avisar que juega un bot.");
  }
  function fill(tpl){
    var me = myPlayer(), t = me && me.team ? me.team.id : 1;
    return String(tpl || "").replace(/\{jugador\}/g, me ? me.name : "")
      .replace(/\{nuestros\}/g, score[t]).replace(/\{ellos\}/g, score[3-t])
      .replace(/\{rojo\}/g, score[1]).replace(/\{azul\}/g, score[2]);
  }

  // vista del estado extrapolada (compensa el ping), con la forma que espera el cerebro
  function view(){
    var r = that.room;
    try { r.extrapolate(); } catch(e){}
    var st = r.state, gs = r.gameStateExt || r.gameState;
    if (!st || !gs) return null;
    var players = (st.players || []).map(function(p){
      return { id: p.id, team: p.team, disc: p.disc ? (p.disc.ext || p.disc) : null };
    });
    return { gameState: gs, players: players, stadium: st.stadium };
  }

  // quién tocó la pelota por última vez (para saber si el gol es de la IA)
  function trackTouch(){
    var st = that.room.state, gs = that.room.gameState;
    if (!st || !gs) return;
    var b = gs.physicsState.discs[0], best = null, bd = 1e9;
    (st.players || []).forEach(function(p){
      if (!p.disc) return;
      var d = Math.hypot(p.disc.pos.x-b.pos.x, p.disc.pos.y-b.pos.y) - p.disc.radius - b.radius;
      if (d < 1.5 && d < bd){ bd = d; best = p.id; }
    });
    if (best!=null) lastToucher = best;
  }

  this.onGameTick = function(){
    if (patchedRoom!==that.room) patchChat();
    trackTouch();
    if (!active || !brain) return;
    var v = view(), me = myPlayer();
    if (!v || !me) return;
    var d = brain.decide(v, me.id);
    if (!d) return; // espectador o sin disco
    that.room.setKeyState(Utils.keyState(d.x, d.y, d.kick));
  };

  this.onPlayerBallKick = function(playerId){
    lastToucher = playerId;
    var me = myPlayer(); if (active && brain && me && playerId===me.id) brain.notifyKick();
  };

  this.onGameStart = function(){ score = { 1: 0, 2: 0 }; lastToucher = null; if (active) notice(false); };
  this.onPositionsReset = function(){ lastToucher = null; };
  this.onPlayerJoin = function(){ if (active) notice(false); };

  this.onTeamGoal = function(teamId){
    if (teamId===1 || teamId===2) score[teamId]++;
    var me = myPlayer();
    if (active && that.mensajesChat && me && me.team && teamId===me.team.id && lastToucher===me.id) chat(fill(that.mensajeGol));
  };
  this.onGameEnd = function(winningTeamId){
    var me = myPlayer();
    if (active && that.mensajesChat && me && me.team && winningTeamId===me.team.id) chat(fill(that.mensajeVictoria));
  };

  // mientras juega la IA, el avatar se mantiene en 🤖
  this.onPlayerAvatarChange = function(id, value){
    var me = myPlayer();
    if (pending && me && id===me.id && value===BOT_AVATAR){ confirmActivation("avatar 🤖 visible"); return; }
    if (active && me && id===me.id && value!==BOT_AVATAR){ savedAvatar = value || ""; try { that.room.setAvatar(BOT_AVATAR); } catch(e){} }
  };

  function setProb(name, label, v){
    var n = parseInt(v);
    if (!(n>=0 && n<=100)) return local("Uso: "+that.comando+" "+label+" 0-100");
    that[name] = n; local("🤖 IA: "+label+" "+n+"%");
  }
  // procesa "#ia ..." escrito por vos; devuelve true si era un comando
  function handleCommand(message){
    if (typeof message!=="string") return false;
    var pre = String(that.comando || "#ia").toLowerCase(), m = message.trim().toLowerCase();
    if (m!==pre && m.indexOf(pre+" ")!==0) return false;
    var args = m.slice(pre.length).trim().split(/\s+/).filter(Boolean), a = args[0] || "";
    if (a==="on" || a==="activar") setOn(true);
    else if (a==="off" || a==="desactivar") setOn(false);
    else if (a==="") toggle();
    else if (a==="modo"){
      var mm = (args[1]||"").replace("defensa", "defensor");
      if (MODOS.indexOf(mm)<0) local("Uso: "+that.comando+" modo normal|1v1|defensor|arquero");
      else { that.modo = mm; local("🤖 IA en modo "+mm+"."); }
    }
    else if (a==="pase") setProb("probPase", "pase", args[1]);
    else if (a==="pared") setProb("probPared", "pared", args[1]);
    else if (a==="ole" || a==="olé" || a==="olear") setProb("probOle", "olé", args[1]);
    else if (a==="estado"){ var c = cfg(); local("🤖 IA "+(active?"activa":pending?"activándose":"apagada")+" · modo "+c.modo+" · pase "+c.pase+"% · pared "+c.pared+"% · olé "+c.ole+"%"); }
    else local("Comandos: "+that.comando+" on|off · modo normal|1v1|defensor|arquero · pase/pared/ole 0-100 · estado");
    return true;
  }
  this.onPlayerChat = function(id, message){
    var me = myPlayer();
    if (!me || id!==me.id || typeof message!=="string") return;
    if (pending && message===pending.text){ confirmActivation("aviso visible en el chat"); return; }
    if (!origSendChat) handleCommand(message); // solo si no pudimos interceptar el envío
  };

  // interceptar tus mensajes ANTES de que salgan a la sala: los comandos no se envían
  function patchChat(){
    var r = that.room;
    if (!r || patchedRoom===r || typeof r.sendChat!=="function") return;
    unpatchChat();
    origSendChat = r.sendChat; patchedRoom = r;
    r.sendChat = function(msg, targetId){
      try { if (targetId==null && handleCommand(msg)) return; } catch(e){}
      return origSendChat.apply(r, arguments);
    };
  }
  function unpatchChat(){
    if (patchedRoom && origSendChat){ try { if (patchedRoom.sendChat!==origSendChat) patchedRoom.sendChat = origSendChat; } catch(e){} }
    patchedRoom = null; origSendChat = null;
  }
  function keyName(e){ return (e.key || "").length===1 ? e.key.toUpperCase() : (e.key || ""); }
  function bindKey(){
    if (keyHandler || typeof document==="undefined") return;
    keyHandler = function(e){
      var want = String(that.tecla || "").trim(); if (!want) return;
      var t = e.target, tag = t && t.tagName;
      if (tag==="INPUT" || tag==="TEXTAREA" || (t && t.isContentEditable)) return;
      if (keyName(e).toLowerCase()===want.toLowerCase()){ e.preventDefault(); toggle(); }
    };
    document.addEventListener("keydown", keyHandler, true);
  }
  function unbindKey(){ if (keyHandler && typeof document!=="undefined") document.removeEventListener("keydown", keyHandler, true); keyHandler = null; }

  this.initialize = function(){ patchChat(); bindKey(); };
  this.finalize = function(){ if (active) setOn(false); cancelPending(); unpatchChat(); unbindKey(); };
};
