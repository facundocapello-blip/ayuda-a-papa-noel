// Dibujos del juego de la chimenea. Escenario de 1280x720, colores claros para que el proyector los levante.
const ARTE = (() => {
  const TAU = Math.PI * 2, CASA = { izq: 240, der: 1040, cumI: 340, cumD: 940, cumY: 400, alero: 500, piso: 640 }, VENTANA = { x: 540, y: 505, w: 200, h: 112.5 };
  const COLORES = [['#e5383b', '#ffe066'], ['#2a9d5c', '#ffffff'], ['#3a86ff', '#ffd23f'], ['#8f4fd1', '#ffe5f1'], ['#ff8c1a', '#ffffff'], ['#ff5d8f', '#fff3b0']];
  const disco = (g, x, y, rx, ry = rx, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, TAU); g.fill(); };
  const poli = (g, ...p) => { g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fill(); };
  const trazo = (g, w, c, ...p) => { g.lineWidth = w; g.strokeStyle = c; g.lineCap = g.lineJoin = 'round'; g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); };
  const caja = (g, x, y, w, h, r = 0) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); };
  const azar = (() => { let s = 7; return () => (s = s * 16807 % 2147483647) / 2147483647; })();
  const ESTRELLAS = Array.from({ length: 60 }, () => [azar() * 1280, azar() * 300, .8 + azar() * 1.8, azar() * 6]);

  function fondo(g) {
    let l = g.createLinearGradient(0, 0, 0, 620); l.addColorStop(0, '#17336b'); l.addColorStop(.45, '#3d74ac'); l.addColorStop(.78, '#f2a65e'); l.addColorStop(1, '#ffd08a'); g.fillStyle = l; g.fillRect(0, 0, 1280, 720);
    l = g.createRadialGradient(1080, 118, 40, 1080, 118, 190); l.addColorStop(0, 'rgba(255,246,205,.55)'); l.addColorStop(1, 'rgba(255,246,205,0)'); g.fillStyle = l; g.fillRect(860, 0, 420, 330);
    g.fillStyle = '#fff6d2'; disco(g, 1080, 118, 66); g.fillStyle = 'rgba(214,190,140,.55)'; disco(g, 1060, 98, 17, 13); disco(g, 1101, 124, 21, 16); disco(g, 1068, 146, 12, 8); disco(g, 1112, 86, 8);
    const copa = (x, y, r, c) => { g.fillStyle = c; for (const [a, b, k] of [[0, 0, 1], [-.75, .25, .72], [.78, .2, .7], [-.35, -.5, .66], [.42, -.46, .68]]) disco(g, x + a * r, y + b * r, r * k); };
    for (const [x, y, r] of [[40, 440, 88], [205, 470, 70], [1130, 455, 78], [1250, 430, 96], [330, 490, 52], [980, 485, 56]]) copa(x, y, r, '#2c6b4b');
    g.fillStyle = '#23573d'; caja(g, -20, 505, 1320, 160, 26); g.fillStyle = '#2f7350'; for (let x = 0; x < 1300; x += 34) disco(g, x, 512 + (x * 7 % 13), 25, 20);
    l = g.createLinearGradient(0, 600, 0, 720); l.addColorStop(0, '#6bb655'); l.addColorStop(1, '#3c8541'); g.fillStyle = l; g.fillRect(0, 612, 1280, 108);
    g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 3; for (let i = 0; i < 70; i++) { const x = azar() * 1280, y = 628 + azar() * 86; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 3, y - 9); g.stroke(); }
  }
  function cielo(g, t) { for (const [x, y, r, f] of ESTRELLAS) { g.globalAlpha = (.45 + .45 * Math.sin(t * 1.6 + f)) * (1 - y / 340); g.fillStyle = '#fff'; disco(g, x, y, r); } g.globalAlpha = 1; }

  function chimenea(g, x, ancho, estira, humo, t) {
    const y = 305 - 14 * estira, a = ancho / 2 + 14, h = 125 + 14 * estira;
    if (humo > 0) for (let i = 0; i < 7; i++) { const u = (1 - humo) * 1.2 + i * .1; if (u > 1) continue; g.globalAlpha = 1 - u; g.fillStyle = ['#ffd23f', '#ff5d8f', '#7bdff2', '#ffffff'][i % 4]; estrella(g, x + Math.sin(i * 2.4) * 90 * u, y - 150 * u, 15 * (1 - u * .4), u * 5 + i); } g.globalAlpha = 1;
    g.fillStyle = '#b84a32'; g.fillRect(x - a, y, a * 2, h); g.strokeStyle = '#e08a6c'; g.lineWidth = 2.5;
    for (let r = 0; r < 6; r++) { const yy = y + 28 + r * 19; g.beginPath(); g.moveTo(x - a, yy); g.lineTo(x + a, yy); for (let k = -4; k < 5; k++) { const xx = x + k * 32 + (r % 2) * 16; if (Math.abs(xx - x) < a - 2) { g.moveTo(xx, yy); g.lineTo(xx, yy + 19); } } g.stroke(); }
    g.fillStyle = '#f4ede1'; caja(g, x - a - 9, y - 10, a * 2 + 18, 26, 7); g.fillStyle = '#3a1710'; disco(g, x, y - 8, ancho / 2, 9);
  }
  function casa(g, t, s) {
    const C = CASA; g.fillStyle = '#f3ead9'; g.fillRect(290, 488, 700, 152); g.fillStyle = '#ddcfb6'; g.fillRect(290, 612, 700, 28); g.strokeStyle = '#c9b896'; g.lineWidth = 2; for (let x = 306; x < 985; x += 46) { g.beginPath(); g.moveTo(x, 612); g.lineTo(x, 640); g.stroke(); }
    ventana(g, t, s.luz); g.fillStyle = '#7a4a2b'; caja(g, 826, 520, 66, 120, 6); g.fillStyle = '#94603a'; caja(g, 835, 530, 48, 46, 4); caja(g, 835, 584, 48, 46, 4); g.fillStyle = '#ffd23f'; disco(g, 882, 586, 4);
    g.fillStyle = '#2f7d47'; disco(g, 859, 505, 19); g.fillStyle = '#f3ead9'; disco(g, 859, 505, 9); g.fillStyle = '#e5383b'; disco(g, 859, 520, 6);
    for (const x of [322, 470, 790, 942]) { g.fillStyle = '#fffaf0'; g.fillRect(x, 488, 20, 152); g.fillStyle = '#e4d9c4'; g.fillRect(x + 14, 488, 6, 152); g.fillRect(x - 5, 632, 30, 8); }
    for (const [x, c] of [[396, '#ff5d8f'], [432, '#ffd23f']]) { g.fillStyle = '#c86a42'; poli(g, [x - 17, 610], [x + 17, 610], [x + 11, 640], [x - 11, 640]); g.fillStyle = '#3f9a55'; disco(g, x, 598, 21, 16); g.fillStyle = c; for (let i = 0; i < 5; i++) disco(g, x - 14 + i * 7, 592 + (i % 2) * 9, 5); }
    chimenea(g, s.chx, s.chw, s.estira, s.humo, t);
    g.fillStyle = '#cf5f3a'; poli(g, [C.izq, C.alero], [C.cumI, C.cumY], [C.cumD, C.cumY], [C.der, C.alero]); g.strokeStyle = '#a94626'; g.lineWidth = 3;
    for (let r = 1; r < 5; r++) { const y = C.cumY + r * 20, k = r * 20; g.beginPath(); for (let x = C.cumI - k + 8; x < C.cumD + k - 12; x += 26) { g.moveTo(x, y); g.quadraticCurveTo(x + 13, y + 11, x + 26, y); } g.stroke(); }
    g.fillStyle = '#e98a5f'; caja(g, C.cumI - 8, C.cumY - 7, C.cumD - C.cumI + 16, 13, 6); g.fillStyle = '#8f3a20'; caja(g, C.izq - 6, C.alero - 5, C.der - C.izq + 12, 12, 5);
    for (let i = 0; i < 27; i++) { const x = C.izq + 10 + i * 30, y = C.alero + 13 + Math.sin(i * 1.5) * 4, on = Math.sin(t * 3 + i * 2.1) > -.3; g.fillStyle = ['#ffd23f', '#ff4d4d', '#59e07a', '#5cc8ff'][i % 4]; g.globalAlpha = on ? 1 : .35; disco(g, x, y, 5.5, 7.5); if (on) { g.globalAlpha = .22; disco(g, x, y, 14); } g.globalAlpha = 1; }
  }
  function ventana(g, t, luz = 1) {
    const V = VENTANA; g.fillStyle = '#fffaf0'; caja(g, V.x - 9, V.y - 9, V.w + 18, V.h + 18, 4); const l = g.createRadialGradient(640, 565, 10, 640, 562, 130); l.addColorStop(0, '#ffe2a6'); l.addColorStop(.55, '#ffb84d'); l.addColorStop(1, '#d67c1c'); g.fillStyle = l; g.fillRect(V.x, V.y, V.w, V.h);
    g.fillStyle = `rgba(60,25,0,${.45 * (1 - luz)})`; g.fillRect(V.x, V.y, V.w, V.h); g.fillStyle = 'rgba(150,70,0,.16)'; for (let i = 0; i < 26; i++) if (i < 5 || i > 20 || i % 2) g.fillRect(V.x + i * 8, V.y, 4, V.h);
  }

  function regalo(g, x, y, rot, c, k = 1) {
    const [a, b] = COLORES[c % COLORES.length]; g.save(); g.translate(x, y); g.rotate(rot); g.scale(k, k); g.fillStyle = a; caja(g, -20, -17, 40, 35, 4); g.fillStyle = 'rgba(0,0,0,.14)'; g.fillRect(-20, 10, 40, 8); g.fillStyle = b; g.fillRect(-4, -17, 8, 35); g.fillRect(-20, -4, 40, 7); disco(g, -8, -22, 9, 6, .5); disco(g, 8, -22, 9, 6, -.5); disco(g, 0, -19, 4); g.restore();
  }
  function estrella(g, x, y, r, a = 0) { g.beginPath(); for (let i = 0; i < 10; i++) { const k = i % 2 ? r * .45 : r, b = a + i * Math.PI / 5 - Math.PI / 2; g.lineTo(x + Math.cos(b) * k, y + Math.sin(b) * k); } g.closePath(); g.fill(); }

  function reno(g, x, y, t, nariz) {
    const c = '#9a6236', o = '#7a4a26'; g.save(); g.translate(x, y + Math.sin(t * 9) * 3);
    [[-22, 0], [-14, 2.2], [20, 1], [28, 3.4]].forEach(([dx, f], i) => { const a = Math.sin(t * 9 + f) * .8, k = [dx + Math.sin(a) * 20, 14 + Math.cos(a) * 20]; trazo(g, 7, i % 2 ? c : o, [dx, 10], k, [k[0] - 5 + Math.sin(a) * 9, k[1] + 15]); });
    g.fillStyle = c; disco(g, 2, 4, 37, 19); trazo(g, 17, c, [28, 0], [43, -26]); g.fillStyle = '#fff3e0'; disco(g, -35, -3, 8, 6); g.fillStyle = c; disco(g, 52, -34, 19, 12, .25); g.fillStyle = o; disco(g, 36, -42, 9, 5, -.7);
    trazo(g, 4, '#f0d7a8', [44, -44], [36, -64], [26, -70]); trazo(g, 4, '#f0d7a8', [38, -58], [47, -69]); trazo(g, 4, '#f0d7a8', [52, -44], [54, -65], [64, -74]); g.fillStyle = '#1d120b'; disco(g, 53, -37, 3); g.fillStyle = nariz ? '#ff3030' : '#1d120b'; disco(g, 69, -30, nariz ? 7 : 5); if (nariz) { g.globalAlpha = .3; disco(g, 69, -30, 15); g.globalAlpha = 1; }
    trazo(g, 5, '#e5383b', [32, 12], [38, -12]); g.fillStyle = '#ffd23f'; disco(g, 38, 2, 5); g.restore();
  }
  function trineo(g, x, y, dir, t, cansado = 0) {
    g.save(); g.translate(x, y + Math.sin(t * 2.6) * 7); g.scale(dir, 1); g.rotate(Math.sin(t * 2.6 + 1) * .03 + cansado * .12);
    trazo(g, 3, '#ffe9a8', [66, 6], [130, 4], [250, -4]); reno(g, 246, 4, t + .4, true); reno(g, 142, 8, t, false);
    trazo(g, 7, '#ffd23f', [-84, 42], [62, 42], [86, 26], [84, 8]); trazo(g, 5, '#ffd23f', [-50, 40], [-46, 22]); trazo(g, 5, '#ffd23f', [36, 40], [32, 22]);
    g.fillStyle = '#c98b4f'; disco(g, -46, -30, 38, 42); g.fillStyle = '#b47740'; disco(g, -46, -68, 20, 9); regalo(g, -60, -72, -.3, 2, .62); regalo(g, -36, -78, .25, 1, .62);
    // Papá Noel
    g.save(); g.translate(16, 0); g.rotate(cansado * .35); g.fillStyle = '#e02f35'; disco(g, 0, -20, 34, 36); g.fillStyle = '#fff'; g.fillRect(-30, -6, 62, 9); g.fillStyle = '#f6c9a4'; disco(g, 8, -62, 20); g.fillStyle = '#fff'; disco(g, 13, -46, 21, 20); disco(g, 23, -55, 9, 5); g.fillStyle = '#f19a86'; disco(g, 27, -62, 6);
    if (cansado > .3) trazo(g, 2.5, '#2b1a12', [12, -67], [20, -66]); else { g.fillStyle = '#2b1a12'; disco(g, 17, -68, 2.8); } g.fillStyle = '#e02f35'; g.beginPath(); g.moveTo(-13, -72); g.quadraticCurveTo(-6, -106, 14, -92); g.quadraticCurveTo(26, -84, 26, -74); g.closePath(); g.fill();
    const f = Math.sin(t * 7) * 6; g.beginPath(); g.moveTo(4, -97); g.quadraticCurveTo(-20, -108, -40, -84 + f); g.quadraticCurveTo(-20, -90, -12, -74); g.closePath(); g.fill(); g.fillStyle = '#fff'; disco(g, -41, -82 + f, 8); trazo(g, 11, '#fff', [-14, -74], [27, -76]);
    trazo(g, 16, '#e02f35', [4, -32], [30, -20]); g.fillStyle = '#fff'; disco(g, 34, -18, 8); g.restore();
    g.fillStyle = '#c5202b'; g.beginPath(); g.moveTo(-86, -26); g.quadraticCurveTo(-96, -40, -106, -36); g.quadraticCurveTo(-88, 26, -56, 26); g.lineTo(44, 26); g.quadraticCurveTo(74, 24, 78, -14); g.quadraticCurveTo(50, 2, 20, 0); g.lineTo(-52, 0); g.quadraticCurveTo(-76, -4, -86, -26); g.fill(); trazo(g, 5, '#ffd23f', [-84, -20], [-52, 3], [20, 3], [74, -10]); g.restore();
  }

  function tio(g, t, s) {                                   // s.ay: 1 → 0 después del golpe; s.pila: regalos que juntó
    const a = Math.min(1, s.ay * 3), sac = s.ay > 0 ? Math.sin(t * 38) * 3 * s.ay : 0, res = Math.sin(t * 1.7) * 2.5 * (1 - a); g.save(); g.translate(150 + sac, 0);
    trazo(g, 6, '#e8e8e8', [-72, 668], [-58, 618], [66, 624], [74, 668]); trazo(g, 15, '#3a86ff', [-86, 566], [-52, 622], [80, 628]); trazo(g, 5, '#fff', [-86, 566], [-52, 622], [80, 628]);
    trazo(g, 17, '#eeb48c', [22, 606], [56, 602], [88, 612]); trazo(g, 9, '#2a9d5c', [92, 616], [98, 598]); trazo(g, 25, '#ff8c1a', [-4, 606], [34, 603]);
    g.save(); g.translate(-46, 612); g.rotate(a * .5); g.fillStyle = '#fff'; disco(g, 24, -17, 42, 26 + res); g.fillStyle = '#eeb48c'; disco(g, -14, -44, 21); g.fillStyle = '#4b2f1c'; disco(g, -24, -50, 11, 16, .3); disco(g, 0, -36, 10, 4, .1);
    if (a > .2) { g.fillStyle = '#fff'; disco(g, -9, -50, 6); disco(g, 5, -50, 6); g.fillStyle = '#1d120b'; disco(g, -8, -50, 2.6); disco(g, 5, -50, 2.6); g.fillStyle = '#6b1a1a'; disco(g, -2, -29, 6, 8); } else { g.fillStyle = '#1d120b'; caja(g, -17, -56, 13, 9, 3); caja(g, -1, -56, 13, 9, 3); trazo(g, 2.5, '#1d120b', [-5, -53], [0, -53]); }
    for (let i = 0; i < Math.min(5, s.pila.length); i++) regalo(g, -14 + (i % 2) * 4, -74 - i * 24, .12 * (i % 2 ? 1 : -1), s.pila[i], .72);
    g.restore(); trazo(g, 12, '#eeb48c', [-30, 590], [a ? -66 : -4, a ? 566 : 606]);
    if (s.ay > 0) { g.fillStyle = '#ffd23f'; for (let i = 0; i < 5; i++) { const b = t * 5 + i * TAU / 5; estrella(g, -52 + Math.cos(b) * 52, 540 + Math.sin(b) * 14, 10, b); } }
    else { g.fillStyle = '#fff'; g.font = '800 26px system-ui,sans-serif'; for (let i = 0; i < 2; i++) { const u = (t * .45 + i * .5) % 1; g.globalAlpha = Math.sin(u * Math.PI) * (s.pila.length ? 0 : .9); g.fillText('Z', -34 + u * 26, 530 - u * 46); } g.globalAlpha = 1; }
    g.restore();
  }
  function pileta(g, t, flot, splash) {
    g.fillStyle = '#f4ede1'; disco(g, 1150, 664, 132, 44); g.fillStyle = '#35b7e8'; disco(g, 1150, 662, 118, 35); g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 3; for (let i = 0; i < 4; i++) { const x = 1078 + i * 42, y = 652 + (i % 2) * 17 + Math.sin(t * 2 + i) * 2; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 10, y - 6, x + 20, y); g.quadraticCurveTo(x + 30, y + 6, x + 38, y); g.stroke(); }
    flot.forEach((c, i) => regalo(g, 1080 + i * 34, 654 + Math.sin(t * 2.2 + i) * 4 + (i % 2) * 10, Math.sin(t * 1.6 + i) * .2, c, .78));
    const px = 1222 + Math.sin(t * .8) * 6, py = 650 + Math.sin(t * 2) * 3; g.fillStyle = '#ffd23f'; disco(g, px, py, 21, 13); disco(g, px - 13, py - 17, 12); g.fillStyle = '#ff8c1a'; disco(g, px - 26, py - 15, 6, 3.5); g.fillStyle = '#1d120b'; disco(g, px - 16, py - 20, 2.3);
    if (splash > 0) { const u = 1 - splash; g.fillStyle = '#c9f1ff'; for (let i = 0; i < 13; i++) { const a = -Math.PI * (i + .5) / 13, v = 150 + (i % 3) * 45; g.globalAlpha = splash; disco(g, 1140 + Math.cos(a) * v * u, 650 + Math.sin(a) * v * u * 1.4 + 210 * u * u, 9 - 5 * u); } g.globalAlpha = 1; }
  }
  function perro(g, t, salta) {
    const y = 676 - Math.abs(Math.sin(t * 11)) * 34 * salta; g.save(); g.translate(352, y); trazo(g, 8, '#8a5a34', [-32, -14], [-46, -28 + Math.sin(t * 14) * 8]); g.fillStyle = '#b57a48'; disco(g, -8, -16, 29, 19); trazo(g, 10, '#b57a48', [-24, -6], [-26, 14]); trazo(g, 10, '#b57a48', [10, -6], [12, 14]); g.fillStyle = '#c98b58'; disco(g, 18, -40, 19, 17); disco(g, 34, -35, 12, 8); g.fillStyle = '#7a4a26'; disco(g, 7, -40, 7, 14, .3); g.fillStyle = '#1d120b'; disco(g, 43, -38, 4.5); disco(g, 23, -45, 2.6); g.fillStyle = '#ff6b81'; if (salta > .1) disco(g, 34, -25, 5, 7); trazo(g, 5, '#e5383b', [6, -26], [24, -24]); g.restore();
  }
  return { CASA, VENTANA, COLORES, fondo, cielo, casa, regalo, estrella, trineo, tio, pileta, perro, disco, caja };
})();
