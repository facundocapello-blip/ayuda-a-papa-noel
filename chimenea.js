// Juego 1: regalos a la chimenea. Un solo botón.
const Chimenea = (() => {
  const C = ARTE.CASA, BOCA = 297, TOTAL = 5, NIVEL = { 1: { vel: 150, ancho: 128, ayuda: true, arrastre: 0 }, 2: { vel: 215, ancho: 112, arrastre: .12 }, 3: { vel: 320, ancho: 88, arrastre: .3, mudanza: true } };
  let nivel = 2, E, fondo = null, fallasSeguidas = 0; const pick = a => a[Math.random() * a.length | 0];
  const nuevo = () => ({ t: 0, x: -200, dir: 1, reg: null, resultados: [], chx: 640, chDest: 640, chw: NIVEL[nivel].ancho, estira: 0, humo: 0, tio: { ay: 0, pila: E?.tio.pila.slice(-2) || [] }, flot: [], splash: 0, salta: 0, fin: 0, espera: .4, sale: 0, confeti: [], n: (E?.n || 0) });
  function entrar(n) { if (n) nivel = n; E = nuevo(); fallasSeguidas = 0; Comun.sonar('jo', { en: .5 }); }
  const xBolsa = () => E.x - 46 * E.dir, yTrineo = () => 168;

  function accion() {
    if (E.sale) return;
    if (E.fin) { if (E.t - E.fin > 2.2) entrar(); return; }
    if (E.reg || E.espera > 0 || E.resultados.length >= TOTAL) return;
    const x = xBolsa(); if (x < 40 || x > 1240) return;
    E.reg = { x, y: yTrineo() - 20, vx: E.dir * NIVEL[nivel].vel * NIVEL[nivel].arrastre, vy: 0, r: 0, vr: E.dir * 3, c: E.n++, modo: 'cae', rebotes: 0 }; Efecto.cae();
  }
  function terminar(bien, tipo) {
    E.resultados.push(bien); E.reg = null; E.espera = bien ? .55 : .9; fallasSeguidas = bien ? 0 : fallasSeguidas + 1;
    if (bien) { E.humo = 1; E.estira = 1; Efecto.gol(); Comun.sonar(pick(['bien1', 'bien2', 'bien3'])); let x; do x = 400 + Math.random() * 480; while (Math.abs(x - E.chx) < 130); E.chDest = x; E.mudar = E.t + .7; for (let i = 0; i < 26; i++) E.confeti.push({ x: E.chx, y: BOCA - 10, vx: (Math.random() - .5) * 420, vy: -260 - Math.random() * 330, c: i % 6, r: Math.random() * 6 }); }
    else if (tipo === 'tio') { E.tio.ay = 1; Comun.sonar('golpe', { vol: .5 }); Comun.sonar(pick(E.tio.pila.length > 1 ? ['ay1', 'ay3', 'ay3'] : ['ay1', 'ay2']), { en: .1 }); E.salta = 1; Comun.sonar('ladrido', { en: 1.1, vol: .5 }); }
    else { E.splash = 1; Comun.sonar('chapuzon'); Comun.sonar('agua', { en: .35 }); }
    if (E.resultados.length >= TOTAL) E.cierre = E.t + 1.7;
  }
  // La chimenea se ensancha sola si vienen errando: nadie se va sin embocar.
  const anchoActual = () => NIVEL[nivel].ancho + Math.min(3, fallasSeguidas) * 34;

  function mover(dt) {
    E.t += dt; const N = NIVEL[nivel]; for (const k of ['humo', 'splash']) E[k] = Math.max(0, E[k] - dt * 1.1); E.tio.ay = Math.max(0, E.tio.ay - dt * .6); E.salta = Math.max(0, E.salta - dt * .7); E.estira *= Math.exp(-dt * 6); E.espera -= dt;
    if (!E.sale) { E.x += E.dir * N.vel * dt; if (E.x * E.dir > (E.dir > 0 ? 1500 : 220)) { E.dir *= -1; Comun.sonar('cascabel', { vol: .12 }); } }
    E.chw += (anchoActual() - E.chw) * Math.min(1, dt * 6);
    if (E.mudar && E.t > E.mudar) { const d = E.chDest - E.chx; E.chx += d * Math.min(1, dt * 7); if (Math.abs(d) < 1) E.mudar = 0; } else if (N.mudanza && !E.reg) E.chx = Math.min(880, Math.max(400, E.chx + Math.sin(E.t * 1.1) * 70 * dt));
    for (const p of E.confeti) { p.vy += 620 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.r += dt * 6; } E.confeti = E.confeti.filter(p => p.y < 740);
    if (E.cierre && E.t > E.cierre) { E.cierre = 0; E.fin = E.t; Efecto.fanfarria(); Comun.sonar('bravo', { en: .3 }); }
    const r = E.reg; if (!r) return;
    if (r.modo === 'adentro') { r.y += 190 * dt; r.x += (E.chx - r.x) * Math.min(1, dt * 14); r.k = Math.max(.3, 1 - (r.y - BOCA) / 90); if (r.y > BOCA + 46) terminar(true); return; }
    r.vy += 900 * dt; const y0 = r.y; r.x += r.vx * dt; r.y += r.vy * dt; r.r += r.vr * dt;
    if (N.ayuda && !r.rebotes && r.x > 170 && r.x < 1110) { E.chx += (Math.min(880, Math.max(400, r.x)) - E.chx) * Math.min(1, dt * 12); r.x += (E.chx - r.x) * Math.min(1, dt * 5); }       // nivel chiquitos: la chimenea lo ataja
    if (!r.rebotes && y0 <= BOCA && r.y > BOCA - 6 && Math.abs(r.x - E.chx) < E.chw / 2 + 4) { r.modo = 'adentro'; return; }
    const a = E.chw / 2 + 30; if (r.y > BOCA && r.y < C.cumY && Math.abs(r.x - E.chx) < a) { const s = Math.sign(r.x - E.chx) || 1; r.x = E.chx + s * a; r.vx = s * 200; }
    if (r.x > C.izq && r.x < C.der) { const yt = r.x < C.cumI ? C.cumY + (C.cumI - r.x) : r.x > C.cumD ? C.cumY + (r.x - C.cumD) : C.cumY; if (r.y > yt - 18) { r.y = yt - 18; r.rebotes++; const s = r.lado ||= r.x < E.chx ? -1 : 1; if (Math.sign(E.chx - r.x) === s && Math.abs(E.chx - r.x) < a + 30) r.lado = -s; r.vx = r.lado * 330; r.vy = -Math.max(130, 290 - r.rebotes * 45); r.vr = r.lado * 7; Efecto.toc(); } }
    if (r.y > 560 && r.x < C.izq + 40) { r.x += (112 - r.x) * Math.min(1, dt * 14); if (r.y > 585) { E.tio.pila.push(r.c); if (E.tio.pila.length > 5) E.tio.pila.shift(); terminar(false, 'tio'); } }
    else if (r.y > 560 && r.x > C.der - 40) { r.x += (1140 - r.x) * Math.min(1, dt * 10); if (r.y > 648) { E.flot.push(r.c); if (E.flot.length > 4) E.flot.shift(); terminar(false, 'pileta'); } }
    else if (r.y > 700) terminar(false, r.x < 640 ? 'tio' : 'pileta');
  }

  function dibujar(g, marcador = true) {
    if (!fondo) { fondo = document.createElement('canvas'); fondo.width = 1280; fondo.height = 720; ARTE.fondo(fondo.getContext('2d')); }
    const t = E.t; g.drawImage(fondo, 0, 0); ARTE.cielo(g, t);
    const r = E.reg, detras = r?.modo === 'adentro';
    if (!E.sale && !E.fin && !r && E.resultados.length < TOTAL) { const x = xBolsa(), listo = Math.abs(x + E.dir * NIVEL[nivel].vel * NIVEL[nivel].arrastre * .52 - E.chx) < E.chw / 2; g.setLineDash([4, 16]); g.lineCap = 'round'; g.lineWidth = 6; g.strokeStyle = listo ? '#7dff8a' : 'rgba(255,255,255,.5)'; g.beginPath(); g.moveTo(x, yTrineo() + 40); g.lineTo(x, 385); g.stroke(); g.setLineDash([]); }
    if (E.sale) { const u = Math.min(1, (t - E.sale) / 3.2), k = u * u * (3 - 2 * u); if (u < 1) ARTE.trineo(g, E.sx + (640 - E.sx) * k, 168 + 345 * k * k, E.sdir, t, Math.min(1, u * 2)); }   // aterriza detrás de la casa
    ARTE.casa(g, t, { chx: E.chx, chw: E.chw, estira: E.estira, humo: E.humo, luz: E.sale ? Math.min(1, Math.max(.35, (t - E.sale - 3.5) * 3)) : .35 });
    if (detras) { g.save(); g.beginPath(); g.rect(E.chx - E.chw / 2, 0, E.chw, BOCA + 6); g.clip(); ARTE.regalo(g, r.x, r.y, r.r, r.c, r.k); g.restore(); }
    ARTE.tio(g, t, E.tio); ARTE.pileta(g, t, E.flot, E.splash); ARTE.perro(g, t, E.salta);
    if (r && !detras) ARTE.regalo(g, r.x, r.y, r.r, r.c);
    if (!E.sale) ARTE.trineo(g, E.x, yTrineo(), E.dir, t);
    for (const p of E.confeti) { g.save(); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = ARTE.COLORES[p.c][0]; g.fillRect(-6, -4, 12, 8); g.restore(); }
    // marcador sin palabras: cinco regalos
    if (marcador && !E.sale) { const f = E.fin ? Math.min(1, (t - E.fin) * 2.5) : 0, k = 1 + f * 1.5, x0 = 56 + f * 330, y = 52 + f * 250, paso = 50 * k; if (f) { g.fillStyle = `rgba(13,28,60,${.62 * f})`; g.fillRect(0, 0, 1280, 720); }
      for (let i = 0; i < TOTAL; i++) { const h = E.resultados[i], x = x0 + i * paso, b = f && h ? Math.abs(Math.sin(t * 4 + i * .7)) * 18 : 0; g.globalAlpha = h === undefined ? .38 : 1; if (h === false) { g.fillStyle = 'rgba(255,255,255,.85)'; ARTE.disco(g, x, y, 13 * k); g.fillStyle = '#e5383b'; g.font = `800 ${20 * k}px system-ui,sans-serif`; g.textAlign = 'center'; g.fillText('✕', x, y + 7 * k); g.textAlign = 'start'; } else if (h) { g.fillStyle = '#ffd23f'; ARTE.estrella(g, x, y - b, 23 * k, Math.sin(t * 3 + i) * .15); } else ARTE.regalo(g, x, y, 0, i, .85); g.globalAlpha = 1; } }
  }
  function dormir() { if (E.sale) return false; E.sale = E.t; E.fin = 0; E.cierre = 0; E.reg = null; E.sdir = E.dir; E.sx = Math.min(1180, Math.max(100, E.x)); Comun.sonar('sueno', { en: .3 }); return true; }
  return { entrar, accion, mover, dibujar, dormir, get e() { return E; }, get nivel() { return nivel; }, listo: () => E.sale && E.t - E.sale > 4.6, finDe: () => E.fin && E.t - E.fin > 1.2 };
})();
