// Copia del arte.js de nochebuena-unificada con el fondo y la casa cambiados: galería con tejas y columnas, persiana, muro de piedra, macetas, reflector y jardín de noche.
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

  const flores = (g, x0, x1, y, alto, n, cols = ['#ef3e4a', '#ef3e4a', '#ff7d93', '#d9263a']) => {   // mata verde con malvones
    for (let i = 0; i < n; i++) { g.fillStyle = ['#2c6b3d', '#3d8a4c', '#4fa35a'][i % 3]; disco(g, x0 + azar() * (x1 - x0), y + azar() * alto, 9 + azar() * 6, 7 + azar() * 4, azar() * 3); }
    for (let i = 0; i < n * .55; i++) { const x = x0 + azar() * (x1 - x0), yy = y - 2 + azar() * alto; g.fillStyle = cols[i % cols.length]; for (const [a, b] of [[-3, 0], [3, 0], [0, -3.4], [0, 3]]) disco(g, x + a, yy + b, 3.3); }
  };
  function fondo(g) {
    let l = g.createLinearGradient(0, 0, 0, 560); l.addColorStop(0, '#0d1f4a'); l.addColorStop(.55, '#1f437f'); l.addColorStop(1, '#4a7aa8'); g.fillStyle = l; g.fillRect(0, 0, 1280, 720);
    l = g.createRadialGradient(985, 112, 36, 985, 112, 170); l.addColorStop(0, 'rgba(255,246,205,.5)'); l.addColorStop(1, 'rgba(255,246,205,0)'); g.fillStyle = l; g.fillRect(800, 0, 370, 300);
    g.fillStyle = '#fff6d2'; disco(g, 985, 112, 56); g.fillStyle = 'rgba(214,190,140,.55)'; disco(g, 968, 95, 14, 11); disco(g, 1003, 117, 18, 14); disco(g, 975, 136, 10, 7); disco(g, 1012, 85, 7);
    const mata = (x, y, rx, ry, c, h, n) => { g.fillStyle = c; disco(g, x, y, rx, ry); for (let i = 0; i < n; i++) { const a = azar() * TAU, k = .35 + azar() * .72; g.fillStyle = h[i % h.length]; disco(g, x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k, 10 + azar() * 7, 5 + azar() * 3, azar() * 3); } };
    const V1 = ['#2b6b47', '#357d52', '#225a3b'], V2 = ['#34784f', '#43905d', '#2a6a45'], V3 = ['#3c7f4b', '#55995a', '#2a6540', '#8f9f45'];
    mata(255, 480, 80, 100, '#1f5438', V1, 70);
    // planta alta: pared clara, techo a dos aguas hacia la derecha, ventana con rejas y el ala de al lado
    g.fillStyle = '#e6d3bb'; poli(g, [384, 640], [384, 352], [800, 352], [1062, 268], [1290, 341], [1290, 640]); l = g.createRadialGradient(912, 350, 20, 912, 350, 420); l.addColorStop(0, 'rgba(255,255,255,.7)'); l.addColorStop(1, 'rgba(80,60,90,.3)'); g.fillStyle = l; poli(g, [384, 640], [384, 352], [800, 352], [1062, 268], [1290, 341], [1290, 640]);
    trazo(g, 11, '#7d4534', [376, 350], [802, 350], [1062, 266], [1290, 339]); trazo(g, 3, '#b87459', [376, 346], [802, 346], [1062, 262], [1290, 335]);
    g.fillStyle = '#4b382f'; g.fillRect(1062, 372, 78, 66); g.fillStyle = '#23242f'; g.fillRect(1068, 378, 66, 54); g.fillStyle = '#6d625c'; for (let x = 1074; x < 1132; x += 11) g.fillRect(x, 378, 3, 54);
    g.fillStyle = '#9a5740'; poli(g, [1030, 456], [1230, 456], [1230, 506], [1030, 506]); for (let r = 0; r < 3; r++) for (let x = 1030; x < 1230; x += 17) { g.fillStyle = ['#a9634a', '#b8735a', '#96543d'][(azar() * 3) | 0]; caja(g, x + 1, 454 + r * 17, 15, 18, 6); } g.fillStyle = '#6b4a3c'; g.fillRect(1030, 504, 200, 5);
    // cerco, arbusto de la izquierda y árbol grande de la derecha
    g.fillStyle = '#1f5438'; g.fillRect(0, 560, 380, 70); g.fillRect(990, 578, 290, 50); for (let i = 0; i < 190; i++) { const x = azar() * 1280; if (x > 380 && x < 985) continue; g.fillStyle = V2[i % 3]; disco(g, x, (x < 400 ? 556 : 576) + azar() * 50, 13, 7, azar() * 3); }
    mata(40, 400, 105, 110, '#1c4d34', V1, 100); mata(95, 510, 135, 118, '#28623f', V3, 170);
    trazo(g, 20, '#4a3626', [1290, 640], [1262, 420], [1246, 190]); trazo(g, 9, '#4a3626', [1254, 330], [1200, 250]); trazo(g, 7, '#4a3626', [1262, 430], [1206, 380]);
    mata(1262, 150, 92, 130, '#1d4a34', V3, 150); mata(1225, 250, 78, 78, '#1d4a34', V3, 100); mata(1262, 372, 74, 100, '#1d4a34', V3, 110);
    for (let i = 0; i < 46; i++) { const x = 1150 + azar() * 130, y = 250 + azar() * 190; trazo(g, 5, V3[i % 4], [x, y], [x - 5 + azar() * 8, y + 22 + azar() * 20]); }
    // césped cortito, con la luz de la galería encima
    l = g.createLinearGradient(0, 600, 0, 720); l.addColorStop(0, '#5ba54a'); l.addColorStop(1, '#3a8440'); g.fillStyle = l; g.fillRect(0, 612, 1280, 108);
    g.save(); g.translate(640, 672); g.scale(1, .16); l = g.createRadialGradient(0, 0, 30, 0, 0, 420); l.addColorStop(0, 'rgba(255,226,140,.6)'); l.addColorStop(1, 'rgba(255,226,140,0)'); g.fillStyle = l; g.fillRect(-420, -420, 840, 840); g.restore();
    g.lineWidth = 2.5; for (let i = 0; i < 260; i++) { const x = azar() * 1280, y = 620 + azar() * 98; g.strokeStyle = i % 2 ? 'rgba(205,245,150,.28)' : 'rgba(18,72,38,.25)'; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 3, y - 8); g.stroke(); }
    // reflector arriba de la galería
    trazo(g, 6, '#4d4a52', [912, 404], [912, 352]); l = g.createRadialGradient(912, 342, 4, 912, 342, 92); l.addColorStop(0, 'rgba(235,244,255,.95)'); l.addColorStop(.25, 'rgba(190,215,255,.5)'); l.addColorStop(1, 'rgba(150,190,255,0)'); g.fillStyle = l; disco(g, 912, 342, 92);
    l = g.createLinearGradient(616, 0, 1208, 0); l.addColorStop(0, 'rgba(190,215,255,0)'); l.addColorStop(.5, 'rgba(225,238,255,.75)'); l.addColorStop(1, 'rgba(190,215,255,0)'); g.fillStyle = l; g.fillRect(616, 340, 592, 4); g.fillStyle = '#fff'; caja(g, 899, 333, 26, 18, 5);
  }
  function cielo(g, t) { for (const [x, y, r, f] of ESTRELLAS) { g.globalAlpha = (.45 + .45 * Math.sin(t * 1.6 + f)) * (1 - y / 340); g.fillStyle = '#fff'; disco(g, x, y, r); } g.globalAlpha = 1; }

  function chimenea(g, x, ancho, estira, humo, t) {
    const y = 305 - 14 * estira, a = ancho / 2 + 14, h = 125 + 14 * estira;
    if (humo > 0) for (let i = 0; i < 7; i++) { const u = (1 - humo) * 1.2 + i * .1; if (u > 1) continue; g.globalAlpha = 1 - u; g.fillStyle = ['#ffd23f', '#ff5d8f', '#7bdff2', '#ffffff'][i % 4]; estrella(g, x + Math.sin(i * 2.4) * 90 * u, y - 150 * u, 15 * (1 - u * .4), u * 5 + i); } g.globalAlpha = 1;
    g.fillStyle = '#b84a32'; g.fillRect(x - a, y, a * 2, h); g.strokeStyle = '#e08a6c'; g.lineWidth = 2.5;
    for (let r = 0; r < 6; r++) { const yy = y + 28 + r * 19; g.beginPath(); g.moveTo(x - a, yy); g.lineTo(x + a, yy); for (let k = -4; k < 5; k++) { const xx = x + k * 32 + (r % 2) * 16; if (Math.abs(xx - x) < a - 2) { g.moveTo(xx, yy); g.lineTo(xx, yy + 19); } } g.stroke(); }
    g.fillStyle = '#f4ede1'; caja(g, x - a - 9, y - 10, a * 2 + 18, 26, 7); g.fillStyle = '#3a1710'; disco(g, x, y - 8, ancho / 2, 9);
  }
  // Lo que no se mueve de la casa se dibuja una sola vez en dos capas: la chimenea va entre medio.
  const CAPA = { x: 220, y: 380, w: 840, h: 300, k: 2 }; let frente = null, techo = null;
  const capa = f => { const c = document.createElement('canvas'); c.width = CAPA.w * CAPA.k; c.height = CAPA.h * CAPA.k; const g = c.getContext('2d'); g.scale(CAPA.k, CAPA.k); g.translate(-CAPA.x, -CAPA.y); f(g); return c; };
  const poner = (g, c) => g.drawImage(c, CAPA.x, CAPA.y, CAPA.w, CAPA.h);
  function dibujarFrente(g) {
    g.fillStyle = '#f0d3a8'; g.fillRect(290, 488, 700, 130); let l = g.createRadialGradient(640, 560, 60, 640, 560, 260); l.addColorStop(0, 'rgba(255,190,90,.6)'); l.addColorStop(1, 'rgba(255,190,90,0)'); g.fillStyle = l; g.fillRect(290, 488, 700, 130);
    l = g.createLinearGradient(0, 495, 0, 560); l.addColorStop(0, 'rgba(38,46,84,.42)'); l.addColorStop(1, 'rgba(38,46,84,0)'); g.fillStyle = l; g.fillRect(290, 488, 700, 130);
    // muro bajo de piedra
    g.fillStyle = '#7d7566'; g.fillRect(278, 618, 724, 46); const P = ['#b9b09c', '#a79e8b', '#c6bda9', '#9c9484', '#b2a68f'];
    for (let r = 0; r < 3; r++) for (let x = 278 - (r % 2) * 22, i = 0; x < 1002; i++) { const w = 34 + azar() * 34, a = Math.max(278, x), b = Math.min(1002, x + w); if (b - a > 4) { g.fillStyle = P[(azar() * 5) | 0]; caja(g, a + 1, 619.5 + r * 15, b - a - 2, 13, 2.5); g.fillStyle = 'rgba(255,255,255,.16)'; g.fillRect(a + 3, 620.5 + r * 15, b - a - 6, 2.5); } x += w; }
    g.fillStyle = '#ded6c5'; caja(g, 272, 611, 736, 10, 3); g.fillStyle = 'rgba(40,40,50,.22)'; g.fillRect(278, 621, 724, 3);
    // columnas anchas
    for (const x of [298, 440, 786, 946]) { g.fillStyle = '#fdfaf3'; g.fillRect(x, 488, 38, 126); g.fillStyle = '#d5d0c6'; g.fillRect(x + 27, 488, 11, 126); g.fillStyle = '#fdfaf3'; caja(g, x - 5, 604, 48, 11, 2); caja(g, x - 5, 497, 48, 9, 2); g.fillStyle = 'rgba(38,46,84,.18)'; g.fillRect(x, 506, 38, 6); }
    // canteros en los costados, macetas colgantes y malvones que caen por el muro
    for (const x of [344, 832]) { const w = x < 400 ? 90 : 106; flores(g, x + 5, x + w - 5, 582, 20, 36); g.fillStyle = '#a9a08f'; caja(g, x, 598, w, 14, 2); g.fillStyle = '#c4bba8'; g.fillRect(x, 598, w, 4); }
    for (const x of [389, 508, 766, 886]) { trazo(g, 1.6, '#6b5a48', [x - 14, 545], [x, 500], [x + 14, 545]); g.fillStyle = '#d2603a'; poli(g, [x - 15, 543], [x + 15, 543], [x + 10, 562], [x - 10, 562]); flores(g, x - 19, x + 19, 532, 12, 15, ['#ff6b52', '#ef3e4a', '#ffa07d']); }
    flores(g, 484, 530, 600, 26, 22); flores(g, 752, 782, 600, 26, 16); flores(g, 520, 770, 626, 14, 74); flores(g, 574, 606, 636, 18, 9); flores(g, 690, 724, 636, 14, 9);
  }
  function dibujarTecho(g) {
    const C = CASA; g.save(); g.beginPath(); g.moveTo(C.izq, C.alero); g.lineTo(C.cumI, C.cumY); g.lineTo(C.cumD, C.cumY); g.lineTo(C.der, C.alero); g.closePath(); g.fillStyle = '#8f4a35'; g.fill(); g.clip();
    const T = ['#c9775a', '#d48a6c', '#bd6c50', '#d99c82', '#c58068'];                   // tejas coloniales, cada una con su tono
    for (let r = 0; r < 6; r++) for (let x = C.izq - 10 + (r % 2) * 10; x < C.der + 20; x += 20) { const y = C.cumY - 14 + r * 20; g.fillStyle = T[(azar() * 5) | 0]; caja(g, x + 1, y, 18, 30, 9); g.fillStyle = 'rgba(255,240,225,.33)'; caja(g, x + 5, y + 6, 4.5, 20, 2); g.fillStyle = 'rgba(60,20,10,.3)'; g.fillRect(x + 1, y - 1, 18, 5); }
    const l = g.createRadialGradient(880, 400, 10, 880, 400, 420); l.addColorStop(0, 'rgba(240,246,255,.62)'); l.addColorStop(1, 'rgba(240,246,255,0)'); g.fillStyle = l; g.fillRect(C.izq, C.cumY, C.der - C.izq, 100);   // el reflector blanquea las tejas
    g.restore(); for (let x = C.cumI - 8; x < C.cumD; x += 31) { g.fillStyle = '#dd9478'; caja(g, x, C.cumY - 8, 34, 15, 7); g.fillStyle = 'rgba(60,20,10,.25)'; g.fillRect(x + 30, C.cumY - 5, 2.5, 10); }
    g.fillStyle = '#4f3427'; caja(g, C.izq - 6, C.alero - 3, C.der - C.izq + 12, 10, 3); for (let x = C.izq; x < C.der - 6; x += 20) { g.fillStyle = '#e3b7a2'; disco(g, x + 10, C.alero - 3, 9, 7); g.fillStyle = '#8f4a35'; disco(g, x + 10, C.alero - 1.5, 5.5, 4); }
  }
  // Guirnalda de lamparitas cálidas entre columnas y lucecitas en el arbusto
  const FOCOS = [[262, 317], [317, 459], [459, 632], [632, 805], [805, 965], [965, 1022]].flatMap(([a, b], k) => { const n = Math.max(2, Math.round((b - a) / 38)); return Array.from({ length: n }, (_, i) => { const u = (i + .5) / n; return [a + (b - a) * u, 509 + Math.sin(u * Math.PI) * 15, k + i]; }); });
  const BICHITOS = Array.from({ length: 34 }, () => { const a = azar() * TAU, k = Math.sqrt(azar()) * .92; return [95 + Math.cos(a) * 128 * k, 505 + Math.sin(a) * 108 * k, azar() * 6]; });
  let persiana = 1, antes = 0;                              // 1 = a medio bajar; sube cuando Papá Noel se va a dormir
  function casa(g, t, s) {
    frente ||= capa(dibujarFrente); techo ||= capa(dibujarTecho); const dt = Math.min(.05, Math.max(0, t - antes)); antes = t; persiana = s.luz > .4 ? Math.max(0, persiana - dt * 1.7) : 1;
    for (const [x, y, f] of BICHITOS) { const b = .55 + .45 * Math.sin(t * 2.2 + f); g.fillStyle = '#ffe9a0'; g.globalAlpha = b; disco(g, x, y, 3); g.globalAlpha = b * .22; disco(g, x, y, 9); } g.globalAlpha = 1;
    poner(g, frente); ventana(g, t, s.luz);
    if (persiana > 0) { const V = VENTANA, h = V.h * .55 * persiana; g.fillStyle = '#7b3b2b'; g.fillRect(V.x - 3, V.y - 3, V.w + 6, h + 3); g.fillStyle = '#94503c'; for (let y = V.y + h - 6; y > V.y - 3; y -= 7) g.fillRect(V.x - 3, y, V.w + 6, 4); g.fillStyle = '#5b281c'; g.fillRect(V.x - 3, V.y + h - 1, V.w + 6, 3.5); }
    chimenea(g, s.chx, s.chw, s.estira, s.humo, t); poner(g, techo);
    g.lineWidth = 1.6; g.strokeStyle = '#3a2a22'; g.beginPath(); FOCOS.forEach(([x, y], i) => i ? g.lineTo(x, y - 7) : g.moveTo(x, y - 7)); g.stroke();
    for (const [x, y, f] of FOCOS) { const b = .82 + .18 * Math.sin(t * 2.4 + f * 1.9); g.globalAlpha = .3 * b; g.fillStyle = '#ffb83d'; disco(g, x, y, 15); g.globalAlpha = 1; g.fillStyle = '#ffc95c'; disco(g, x, y, 6.5); g.fillStyle = '#fff6d8'; disco(g, x, y, 3.4); }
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

  // El que duerme en la reposera con el disfraz puesto. s.ay: 1 → 0 después del golpe; s.pila: regalos que juntó
  function tio(g, t, s) {
    const a = Math.min(1, s.ay * 3), sac = s.ay > 0 ? Math.sin(t * 38) * 3 * s.ay : 0, res = Math.sin(t * 1.7) * 2.5 * (1 - a), ROJO = '#e02f35', PIEL = '#f3c09a', PELO = '#b5854a', CLARO = '#d6ab67';
    g.save(); g.translate(150 + sac, 668); g.scale(1.2, 1.2); g.translate(0, -668);
    trazo(g, 6, '#e8e8e8', [-72, 668], [-58, 618], [66, 624], [74, 668]); trazo(g, 15, '#3a86ff', [-86, 566], [-52, 622], [80, 628]); trazo(g, 5, '#fff', [-86, 566], [-52, 622], [80, 628]);
    trazo(g, 21, '#c5262d', [16, 606], [50, 601], [74, 609]); trazo(g, 21, ROJO, [12, 603], [46, 598], [70, 606]); trazo(g, 9, '#fff', [76, 599], [73, 616]); trazo(g, 15, '#23242b', [86, 612], [94, 594]); trazo(g, 5, '#3d3f4a', [92, 616], [101, 596]);
    g.save(); g.translate(-46, 612); g.rotate(a * .5);
    // saco abierto, remera negra con el sol y cinturón
    g.fillStyle = ROJO; disco(g, 24, -17, 45, 27 + res); g.save(); g.beginPath(); g.ellipse(24, -17, 45, 27 + res, 0, 0, TAU); g.clip(); g.fillStyle = '#fff'; disco(g, 20, -40 - res, 31, 25); g.fillStyle = '#1b2030'; disco(g, 20, -42 - res, 25, 22);
    g.fillStyle = '#fff'; estrella(g, 21, -31 - res, 8.5, t * .1); estrella(g, 21, -31 - res, 8.5, t * .1 + .31); g.fillStyle = '#1b2030'; disco(g, 21, -31 - res, 3.6); g.fillStyle = '#fff'; disco(g, 21, -31 - res, 2); trazo(g, 8, '#23242b', [52, -50], [56, 14]); g.restore(); g.fillStyle = '#ffd23f'; caja(g, 47, -36 - res * .5, 13, 12, 3); g.fillStyle = '#23242b'; caja(g, 50.5, -32.5 - res * .5, 6, 5, 1);
    // cabeza: rubio, barba corta y sonrisa
    g.fillStyle = PELO; disco(g, -34, -50, 11, 16, .2); g.fillStyle = PIEL; disco(g, -12, -46, 26, 27); disco(g, -34, -42, 6, 8); g.fillStyle = '#e3a57e'; disco(g, -34, -42, 3, 4.5);
    g.save(); g.beginPath(); g.ellipse(-12, -46, 26, 27, 0, 0, TAU); g.clip(); g.fillStyle = 'rgba(190,130,70,.42)'; g.beginPath(); g.moveTo(-38, -46); g.quadraticCurveTo(-26, -32, -12, -39); g.quadraticCurveTo(2, -45, 16, -38); g.lineTo(16, -14); g.lineTo(-40, -14); g.fill(); g.restore();
    g.fillStyle = PELO; for (const [x, y, r] of [[-34, -60, 9], [-25, -67, 10], [-13, -70, 10], [-1, -69, 9], [8, -64, 7]]) disco(g, x, y, r, r * .85); g.fillStyle = CLARO; for (const [x, y, k] of [[-22, -65, .5], [-9, -67, .2], [3, -65, -.3], [-32, -56, .9]]) disco(g, x, y, 7, 3, k);
    // gorro caído para atrás
    g.fillStyle = ROJO; g.beginPath(); g.moveTo(-42, -66); g.quadraticCurveTo(-46, -100, -22, -103); g.quadraticCurveTo(2, -104, 9, -78); g.closePath(); g.fill(); g.fillStyle = '#c5262d'; g.beginPath(); g.moveTo(-20, -103); g.quadraticCurveTo(-58, -110, -66, -72); g.quadraticCurveTo(-54, -84, -41, -72); g.closePath(); g.fill(); g.fillStyle = '#fff'; disco(g, -66, -67 + res, 8); trazo(g, 11, '#fff', [-41, -67], [-18, -79], [10, -76]);
    if (a > .2) { g.fillStyle = '#fff'; disco(g, -9, -50, 7); disco(g, 8, -51, 7); g.fillStyle = '#2f5d7c'; disco(g, -8, -50, 3.4); disco(g, 8, -51, 3.4); trazo(g, 3, '#8f6a3a', [-17, -61], [-6, -62]); trazo(g, 3, '#8f6a3a', [4, -63], [14, -61]); g.fillStyle = '#6b1a1a'; disco(g, 0, -30, 6.5, 8.5); }
    else { g.lineWidth = 2.6; g.strokeStyle = '#4b2f1c'; g.lineCap = 'round'; for (const x of [-9, 8]) { g.beginPath(); g.arc(x, -52, 5.5, .25, Math.PI - .25); g.stroke(); } trazo(g, 3, '#8f6a3a', [-15, -58], [-5, -59]); trazo(g, 3, '#8f6a3a', [4, -59], [13, -58]);
      g.fillStyle = '#7d2a25'; g.beginPath(); g.moveTo(-11, -36); g.quadraticCurveTo(1, -16, 12, -37); g.quadraticCurveTo(1, -32, -11, -36); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(-9, -35); g.quadraticCurveTo(1, -24, 10, -36); g.quadraticCurveTo(1, -32, -9, -35); g.fill(); }
    g.fillStyle = '#e7a883'; disco(g, 2, -43, 5, 4); for (let i = 0; i < Math.min(5, s.pila.length); i++) regalo(g, -18 + (i % 2) * 4, -114 - i * 22, .12 * (i % 2 ? 1 : -1), s.pila[i], .66);
    g.restore(); const m = [a ? -72 : 0, a ? 556 : 608]; trazo(g, 14, '#c5262d', [-32, 588], m); trazo(g, 15, '#fff', m, [m[0] + (a ? -1 : 3), m[1] + (a ? -4 : 1)]); g.fillStyle = PIEL; disco(g, m[0] + (a ? -3 : 11), m[1] + (a ? -13 : 2), 7.5);
    if (s.ay > 0) { g.fillStyle = '#ffd23f'; for (let i = 0; i < 5; i++) { const b = t * 5 + i * TAU / 5; estrella(g, -40 + Math.cos(b) * 52, 516 + Math.sin(b) * 13, 9, b); } }
    else { g.fillStyle = '#fff'; g.font = '800 24px system-ui,sans-serif'; for (let i = 0; i < 2; i++) { const u = (t * .45 + i * .5) % 1; g.globalAlpha = Math.sin(u * Math.PI) * (s.pila.length ? 0 : .9); g.fillText('Z', -20 + u * 26, 512 - u * 46); } g.globalAlpha = 1; }
    g.restore();
  }
  function silla(g, x, y, k = 1) {                         // silla blanca de plástico
    g.save(); g.translate(x, y); g.scale(k, 1); trazo(g, 5, '#d9dbe0', [-17, 28], [-21, 66]); trazo(g, 5, '#d9dbe0', [17, 28], [21, 66]); g.fillStyle = '#f7f8fa'; caja(g, -22, -26, 44, 52, 13); g.fillStyle = 'rgba(40,60,90,.34)'; for (const a of [-12, -3, 6]) caja(g, a, -17, 5, 30, 2.5); g.fillStyle = '#fff'; caja(g, -25, 21, 50, 10, 5); g.restore();
  }
  function mesa(g, t, regalos, golpe) {                    // golpe: 1 → 0 cuando cae un regalo; todo pega un saltito
    const u = 1 - golpe, j = golpe > 0 ? Math.abs(Math.sin(u * 11)) * 20 * golpe : 0, X = 1142; silla(g, X - 62, 618); silla(g, X + 58, 618); silla(g, X - 122, 640, .8);
    trazo(g, 6, '#cfd2d8', [X - 74, 680], [X - 80, 710]); trazo(g, 6, '#cfd2d8', [X + 74, 680], [X + 80, 710]);
    g.fillStyle = '#f3efe6'; g.beginPath(); g.moveTo(X - 112, 656); g.lineTo(X - 106, 692); for (let k = 0; k < 8; k++) { const a = X - 106 + k * 26.5; g.quadraticCurveTo(a + 13, 704, a + 26.5, 692); } g.lineTo(X + 112, 656); g.closePath(); g.fill();
    g.save(); g.clip(); g.fillStyle = 'rgba(229,56,59,.85)'; for (let k = -4; k < 5; k++) g.fillRect(X + k * 28 - 4, 650, 8, 60); g.restore(); g.fillStyle = '#fffdf7'; disco(g, X, 656, 112, 19); g.strokeStyle = '#e5383b'; g.lineWidth = 3; g.beginPath(); g.ellipse(X, 656, 105, 15.5, 0, 0, TAU); g.stroke();
    for (const [a, b] of [[-70, 658], [-22, 664], [30, 664], [78, 657]]) { g.fillStyle = '#d5dae3'; disco(g, X + a, b - j * .4 + 1.5, 17, 5.5); g.fillStyle = '#fff'; disco(g, X + a, b - j * .4, 16, 5); }
    const b = 648 - j; g.fillStyle = '#1f6b3d'; caja(g, X + 47, b - 38, 15, 42, 5); caja(g, X + 51.5, b - 56, 6, 22, 3); g.fillStyle = '#ffd23f'; caja(g, X + 50.5, b - 58, 8, 10, 3); g.fillStyle = '#fff6d8'; g.fillRect(X + 47, b - 25, 15, 13);
    g.fillStyle = '#a8602c'; disco(g, X, b - 20, 25, 17); g.fillStyle = '#e9c48a'; poli(g, [X - 21, b - 18], [X + 21, b - 18], [X + 16, b + 5], [X - 16, b + 5]); for (const [a, k, h] of [[-12, -26, '#e5383b'], [2, -31, '#59b84f'], [12, -24, '#ffd23f'], [-3, -23, '#e5383b']]) { g.fillStyle = h; disco(g, X + a, b + k, 3); }
    for (const a of [-44, 82]) { g.fillStyle = 'rgba(214,236,255,.75)'; caja(g, X + a, b - 11, 11, 15, 2.5); g.fillStyle = '#8e2440'; caja(g, X + a + 1.5, b - 4, 8, 7, 2); } g.fillStyle = '#ffe04a'; disco(g, X + 28, b + 6, 7, 5);
    regalos.forEach((c, k) => regalo(g, X + [-78, 76, -30, 32][k], 641 - j * .7, [-.12, .1, .08, -.1][k], c, .8));
    if (golpe > 0) { for (let k = 0; k < 15; k++) { const a = -Math.PI * (k + .5) / 15, v = 140 + (k % 3) * 45; g.globalAlpha = golpe; g.fillStyle = ['#ffd23f', '#fff', '#e5383b', '#7ddc6b', '#e9c48a'][k % 5]; disco(g, X + Math.cos(a) * v * u, 640 + Math.sin(a) * v * u * 1.4 + 210 * u * u, 6.5 - 3 * u); } g.globalAlpha = 1; }
  }
  function perro(g, t, salta) {
    const y = 676 - Math.abs(Math.sin(t * 11)) * 34 * salta; g.save(); g.translate(352, y); trazo(g, 8, '#8a5a34', [-32, -14], [-46, -28 + Math.sin(t * 14) * 8]); g.fillStyle = '#b57a48'; disco(g, -8, -16, 29, 19); trazo(g, 10, '#b57a48', [-24, -6], [-26, 14]); trazo(g, 10, '#b57a48', [10, -6], [12, 14]); g.fillStyle = '#c98b58'; disco(g, 18, -40, 19, 17); disco(g, 34, -35, 12, 8); g.fillStyle = '#7a4a26'; disco(g, 7, -40, 7, 14, .3); g.fillStyle = '#1d120b'; disco(g, 43, -38, 4.5); disco(g, 23, -45, 2.6); g.fillStyle = '#ff6b81'; if (salta > .1) disco(g, 34, -25, 5, 7); trazo(g, 5, '#e5383b', [6, -26], [24, -24]); g.restore();
  }
  return { CASA, VENTANA, COLORES, fondo, cielo, casa, regalo, estrella, trineo, tio, mesa, perro, disco, caja };
})();
