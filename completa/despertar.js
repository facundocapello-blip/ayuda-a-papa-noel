// Copia de despertar.js de nochebuena-unificada: la cortina se abre y se ve el living, en vez de la sombra.
// Juego 2: despertar a Papá Noel. Alguien mantiene apretado mientras los chicos gritan.
const Despertar = (() => {
  const LLENA = [1.5, 1.9, 2.3]; let E, suena = [], sala = null, tela = null;
  const callar = (f = .2) => { suena.forEach(s => s.parar(f)); suena = []; }, voz = (k, en = 0, o = {}) => suena.push(Comun.sonar(k, { en, ...o }));
  function modo(m) { E.modo = m; E.desde = E.t; }
  function entrar() { callar(0); E = { t: 0, etapa: 0, nivel: 0, ap: false, onda: 0, modo: 'ronca', desde: 0, abre: 0, ondas: [] }; voz('ronca', 0, { bucle: true, vol: .8 }); voz('shh', 1.3); voz('griten', 6); }
  const escucha = () => E.modo === 'ronca' || E.modo === 'fuerte';
  function accion() { E.ap = true; if (escucha()) { E.nivel = Math.min(1, E.nivel + .06); E.ondas.push(E.t); } }
  function soltar() { if (E) E.ap = false; }
  function lleno() {
    callar(.12); E.nivel = 0; E.ondas = []; E.etapa++;
    if (E.etapa === 1) { modo('vuelta'); voz('s5', .9); }
    else if (E.etapa === 2) { modo('fuerte'); voz('fuerte', 0, { bucle: true }); voz('ultima', 3.2); }
    else { modo('despierta'); voz('golpe', 1.72); voz('s1', 2.3); voz('s2', 6.65); voz('s3', 8.2); voz('s4', 11.75); }
  }
  function mover(dt) {
    E.t += dt; const u = E.t - E.desde;
    if (escucha()) { if (E.ap) { E.nivel += dt / LLENA[E.etapa]; if (!E.ondas.length || E.t - E.ondas[E.ondas.length - 1] > .22) E.ondas.push(E.t); } else E.nivel = Math.max(0, E.nivel - dt * .22); if (E.nivel >= 1) lleno(); }
    E.ondas = E.ondas.filter(o => E.t - o < .9);
    if (E.modo === 'vuelta' && u > SOMBRA.D.vuelta) { modo('ronca'); voz('ronca', 0, { bucle: true, vol: .8 }); voz('masfuerte', .5); }
    if (E.modo === 'despierta' && u > SOMBRA.D.despierta) { modo('vacia'); voz('cascabel', 1.2); E.finCascabel = suena[suena.length - 1].fin || Comun.audio().currentTime + 5.3; }
  }
  function cortina(g, t) {
    const r = g.createRadialGradient(640, 410, 60, 640, 395, 830); r.addColorStop(0, '#ffe2a6'); r.addColorStop(.55, '#ffb84d'); r.addColorStop(1, '#d67c1c'); g.fillStyle = r; g.fillRect(0, 0, 1280, 720);
    for (let i = 0; i < 26; i++) { const x = i * 51 + Math.sin(t * .5 + i * .7) * 3, b = i < 5 || i > 20 ? .3 : .09, l = g.createLinearGradient(x, 0, x + 44, 0); l.addColorStop(0, 'rgba(150,70,0,0)'); l.addColorStop(.5, `rgba(150,70,0,${b})`); l.addColorStop(1, 'rgba(150,70,0,0)'); g.fillStyle = l; g.fillRect(x, 0, 44, 720); }
  }
  function medidor(g) {                                     // una cara que abre la boca y un tubo que se llena
    const n = E.nivel, t = E.t, x = 1160, y = 590, tiembla = E.ap ? Math.sin(t * 60) * 3 * n : 0; g.save(); g.translate(x + tiembla, 0);
    for (const o of E.ondas) { const k = (t - o) / .9; g.globalAlpha = (1 - k) * .8; g.lineWidth = 9; g.lineCap = 'round'; g.strokeStyle = '#fff'; g.beginPath(); g.arc(0, y, 70 + k * 120, Math.PI * .8, Math.PI * 1.2); g.stroke(); } g.globalAlpha = 1;
    g.fillStyle = '#fff'; ARTE.caja(g, -33, 96, 66, 440, 33); g.fillStyle = '#f3d9b0'; ARTE.caja(g, -22, 107, 44, 418, 22); const h = 418 * Math.min(1, n); g.save(); g.beginPath(); g.roundRect(-22, 107, 44, 418, 22); g.clip(); g.fillStyle = n > .7 ? '#e5383b' : n > .35 ? '#ff8c1a' : '#ffc21a'; g.fillRect(-22, 525 - h, 44, h + 4); g.restore();
    for (let i = 0; i < 3; i++) { g.fillStyle = i < E.etapa ? '#ffd23f' : 'rgba(255,255,255,.65)'; ARTE.estrella(g, (i - 1) * 44, 56, 21); }
    g.fillStyle = '#fff'; ARTE.disco(g, 0, y, 66); g.fillStyle = '#ffd23f'; ARTE.disco(g, 0, y, 58); g.fillStyle = '#3a1710'; ARTE.disco(g, -20, y - 18, 6.5, 6.5 - n * 3); ARTE.disco(g, 20, y - 18, 6.5, 6.5 - n * 3); ARTE.disco(g, 0, y + 17, 15 + n * 13, 4 + (E.ap ? 8 : 0) + n * 20); if (n > .15) { g.fillStyle = '#e5636b'; ARTE.disco(g, 0, y + 24 + n * 9, 9 + n * 9, 2 + n * 9); } g.restore();
  }
  const LUCES = Array.from({ length: 30 }, (_, i) => { const f = i / 30, y = 235 + f * 345; return [196 + Math.sin(i * 2.4) * (18 + f * 118), y, i]; });
  function living(g) {                                      // no se mueve: se dibuja una vez
    const { disco, caja } = ARTE, tri = (c, ...q) => { g.fillStyle = c; g.beginPath(); q.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); };
    let l = g.createRadialGradient(560, 330, 60, 600, 380, 860); l.addColorStop(0, '#ffeabf'); l.addColorStop(.6, '#f2c98a'); l.addColorStop(1, '#c98a4e'); g.fillStyle = l; g.fillRect(0, 0, 1280, 720);
    g.fillStyle = 'rgba(190,110,50,.1)'; for (let x = 0; x < 1280; x += 64) g.fillRect(x, 0, 30, 640);
    l = g.createLinearGradient(0, 640, 0, 720); l.addColorStop(0, '#9a5b33'); l.addColorStop(1, '#7a4325'); g.fillStyle = l; g.fillRect(0, 640, 1280, 80); g.fillStyle = 'rgba(40,15,5,.25)'; for (const y of [662, 688]) g.fillRect(0, y, 1280, 2.5); for (let i = 0; i < 16; i++) g.fillRect(40 + i * 84, i % 2 ? 640 : 664, 2.5, 24); g.fillStyle = '#fff6e4'; g.fillRect(0, 624, 1280, 17); g.fillStyle = 'rgba(90,45,15,.25)'; g.fillRect(0, 640, 1280, 4);
    // alfombra
    g.fillStyle = '#a32a32'; disco(g, 610, 706, 430, 36); g.strokeStyle = '#ffd98a'; g.lineWidth = 5; g.beginPath(); g.ellipse(610, 706, 405, 29, 0, 0, 7); g.stroke();
    // ventana con la noche y el reflector del jardín
    g.fillStyle = '#fffaf0'; caja(g, 806, 108, 236, 262, 8); l = g.createLinearGradient(0, 120, 0, 356); l.addColorStop(0, '#0d1f4a'); l.addColorStop(1, '#3a6a9c'); g.fillStyle = l; g.fillRect(818, 120, 212, 238); g.fillStyle = '#fff6d2'; disco(g, 980, 170, 24); g.fillStyle = '#fff'; for (const [x, y] of [[850, 150], [890, 190], [930, 140], [1000, 230], [870, 236]]) disco(g, x, y, 2.4);
    g.fillStyle = '#1f5438'; for (const [x, y, r] of [[830, 350, 40], [880, 360, 46], [940, 356, 40], [1000, 350, 48]]) { g.save(); g.beginPath(); g.rect(818, 120, 212, 238); g.clip(); disco(g, x, y, r); g.restore(); } g.fillStyle = '#ffe9a0'; for (const [x, y] of [[842, 328], [872, 338], [900, 326], [950, 334], [990, 322], [1012, 336]]) disco(g, x, y, 3.4); g.fillStyle = '#fffaf0'; g.fillRect(919, 120, 10, 238); g.fillRect(818, 234, 212, 9); caja(g, 794, 366, 260, 16, 5);
    // cuadro con un corazón
    g.fillStyle = '#8a5230'; caja(g, 610, 96, 128, 104, 6); g.fillStyle = '#fff6e4'; g.fillRect(622, 108, 104, 80); g.fillStyle = '#e5383b'; disco(g, 662, 140, 14); disco(g, 686, 140, 14); tri('#e5383b', [649, 146], [699, 146], [674, 174]);
    // arbolito y regalos
    g.fillStyle = '#6b3b20'; g.fillRect(180, 580, 32, 66); for (const [y, w, h, c] of [[590, 176, 200, '#1f6b3d'], [480, 142, 180, '#267a47'], [375, 106, 150, '#2f8a52']]) { tri(c, [196, y - h], [196 - w, y], [196 + w, y]); for (let x = 196 - w + 16; x < 196 + w; x += 27) { g.fillStyle = c; disco(g, x, y, 17, 11); } }
    g.fillStyle = '#ffd23f'; ARTE.estrella(g, 196, 214, 36); for (const [x, y, r, c, k] of [[92, 636, -.06, 0, 1.7], [160, 648, .05, 2, 1.4], [262, 640, .04, 3, 1.8], [330, 654, -.05, 1, 1.3]]) ARTE.regalo(g, x, y, r, c, k);
  }
  const lienzo = f => { const c = Object.assign(document.createElement('canvas'), { width: 1280, height: 720 }); f(c.getContext('2d')); return c; };
  function dibujar(g) {
    sala ||= lienzo(living); tela ||= lienzo(c => cortina(c, 0)); const u = E.t - E.desde, s = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
    g.drawImage(sala, 0, 0, 1280, 720);
    for (const [x, y, i] of LUCES) { const b = .55 + .45 * Math.sin(E.t * 3 + i * 1.7); g.fillStyle = ['#ffd23f', '#ff5d5d', '#7bdff2', '#ff9ece'][i % 4]; g.globalAlpha = b; ARTE.disco(g, x, y, 7); g.globalAlpha = b * .25; ARTE.disco(g, x, y, 17); } g.globalAlpha = 1;
    if (E.modo === 'vacia') SOMBRA.dibujarSilla(g, 560, -90); else SOMBRA.dibujar(g, E.modo, u);
    const abre = E.modo === 'vacia' ? 1 - s((u - .5) / 1.3) : s((E.t - .25) / 1.3), w = 640 - 548 * abre;   // cortina: se abre al llegar y se cierra cuando se va
    g.drawImage(tela, 0, 0, 640, 720, 0, 0, w, 720); g.drawImage(tela, 640, 0, 640, 720, 1280 - w, 0, w, 720);
    if (abre > .02) { g.fillStyle = 'rgba(120,55,5,.35)'; g.fillRect(w - 5, 0, 5, 720); g.fillRect(1280 - w, 0, 5, 720); }
    if (escucha() && E.t > 1.6) medidor(g);
  }
  return { entrar, accion, soltar, mover, dibujar, callar, get e() { return E; } };
})();
