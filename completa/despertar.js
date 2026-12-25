// Juego 2: despertar a Papá Noel. Alguien mantiene apretado mientras los chicos gritan.
const Despertar = (() => {
  const LLENA = [1.5, 1.9, 2.3]; let E, suena = [], capa = null;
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
  function dibujar(g) {
    cortina(g, E.t); const u = E.t - E.desde;
    if (E.modo !== 'vacia') {
      capa ||= Object.assign(document.createElement('canvas'), { width: 640, height: 360 }); const c = capa.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 640, 360); c.setTransform(.5, 0, 0, .5, 0, 0); c.fillStyle = c.strokeStyle = '#2a1004';   // a media resolución: borde suave de sombra
      SOMBRA.dibujar(c, E.modo, u); g.globalAlpha = .94 * Math.min(1, E.t * 1.4); g.drawImage(capa, 0, 0, 1280, 720); g.globalAlpha = 1;
    }
    if (escucha() && E.t > 1) medidor(g);
  }
  return { entrar, accion, soltar, mover, dibujar, callar, get e() { return E; } };
})();
