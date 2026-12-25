// Copia de sombra.js de nochebuena-unificada con las mismas poses, pero a color: rubio, barba corta y disfraz de Papá Noel.
// Escenario de 1280x720. Ángulos en grados. Torso y cabeza: 0 = derecho, + = hacia adelante.
// Piernas y brazos: 0 = colgando, + = hacia adelante. "dir" 1 = mira a la derecha.
const SOMBRA = (() => {
  const R = Math.PI / 180, PISO = 690;
  const DORMIDO = { x: 560, y: 535, tor: -30, cab: -52, gor: 0, pa: 80, ra: 30, pb: 70, rb: 18, ba: 42, ca: 88, bb: 30, cb: 70, panza: 1, silla: 0, sx: 560, gorro: 1, bolsa: 0, dir: 1 };
  const PARADO = { x: 520, y: 440, tor: 4, cab: 0, gor: 0, pa: 8, ra: -2, pb: -10, rb: -14, ba: 14, ca: 40, bb: -6, cb: 20, panza: 1 };
  const CAIDO = { x: 400, y: 640, tor: -84, cab: -80, gor: 0, pa: 160, ra: 175, pb: 140, rb: 120, ba: 150, ca: 170, bb: 120, cb: 150, silla: -90 };

  const suave = u => u * u * (3 - 2 * u), sale = u => 1 - (1 - u) ** 3, entra = u => u * u * u;
  const pasa = u => { const c = 1.9; return 1 + (c + 1) * (u - 1) ** 3 + c * (u - 1) ** 2; };

  // [segundo, pose parcial, curva]
  const DESPIERTA = [
    [0, DORMIDO], [.35, { cab: -60, panza: 1.16 }, sale], [.75, { cab: -60, panza: 1.16 }],
    [1.0, { tor: 8, cab: 12, ba: 150, ca: 165, bb: 130, cb: 150, pa: 95, ra: 88, pb: 84, rb: 74, panza: 1, y: 515, gor: -1 }, pasa],
    [1.35, { tor: -20, cab: -20, silla: -14 }, suave], [1.75, { ...CAIDO, gorro: 0 }, entra],
    [2.0, { y: 622, pa: 150, pb: 170 }, sale], [2.2, { y: 642 }, entra],
    [2.6, { pa: 120, ra: 100, pb: 175, rb: 190 }], [3.0, { pa: 178, ra: 195, pb: 125, rb: 100 }], [3.4, { pa: 122, ra: 98, pb: 172, rb: 185 }], [3.8, { pa: 172, ra: 180, pb: 130, rb: 110 }], [4.3, { pa: 100, ra: 20, pb: 90, rb: 5, tor: -50, cab: -20 }],
    [5.0, { x: 470, y: 560, tor: 38, cab: 10, pa: 95, ra: -10, pb: 20, rb: -70, ba: 40, ca: 30, bb: 20, cb: 20 }, suave], [5.7, { ...PARADO }, pasa],
    [6.1, { cab: -14, ba: 60, ca: 130 }, suave], [6.6, { cab: 0 }],
    [6.75, { y: 415, tor: -6, cab: -10, ba: 160, ca: 185, bb: 150, cb: 175 }, sale], [7.0, { y: 440 }, entra], [7.2, { y: 420 }, sale], [7.45, { y: 440 }, entra], [7.9, { ba: 150, ca: 200, bb: 140, cb: 195 }],
    [8.3, { ba: 120, ca: 200, bb: 110, cb: 190, cab: 8, tor: 6 }, suave],               // se toca la cabeza: no hay gorro
    [8.8, { cab: 20, dir: 1 }], [8.81, { dir: -1 }], [9.35, { cab: 24, x: 505 }], [9.36, { dir: 1 }],
    [9.8, { cab: 30, tor: 20, ba: 30, ca: 40, bb: 20, cb: 30 }, suave], [10.4, { x: 600, tor: 88, cab: 78, ba: 8, ca: 4, bb: -10, cb: 0, pa: 14, ra: -6, pb: -12, rb: -16 }, suave],
    [10.75, { tor: 90, gorro: 0 }], [10.76, { gorro: 2 }], [11.2, { tor: 0, cab: -4, ba: 150, ca: 195 }, pasa], [11.35, { gorro: 1, gor: 1 }], [11.6, { ba: 20, ca: 60, cab: 4, gor: 0 }, suave],
    [11.9, { tor: 14, bolsa: 1, bb: 150, cb: 215, dir: 1 }, suave], [12.1, { x: 585, tor: -8 }, suave],
    [14.0, { x: 1560, tor: 20, cab: 10 }, entra],
  ];
  const VUELTA = [
    [0, DORMIDO], [.18, { cab: 6, tor: -14, ba: 80, ca: 120, panza: 1.1, gor: -1 }, pasa], [.7, { cab: 2, tor: -16 }],
    [1.2, { cab: -8, ba: 38, ca: 70, panza: 1 }, suave], [1.45, { ca: 92 }], [1.65, { ca: 68 }], [1.85, { ca: 92 }], [2.05, { ca: 70 }],
    [2.7, { tor: -10, cab: 34, gor: 1, ba: 48, ca: 95 }, suave], [3.4, { cab: 40, tor: -12 }], [4.2, { ...DORMIDO }, suave], [4.6, {}],
  ];
  const D = { vuelta: 4.6, despierta: 14.0 };

  function interp(K, t) {
    const p = {}, prop = new Set(K.flatMap(k => Object.keys(k[1])));
    for (const q of prop) {
      let a = null, b = null;
      for (const k of K) if (q in k[1]) { if (k[0] <= t) a = k; else { b = k; break; } }
      if (!a) { p[q] = b[1][q]; continue; }
      if (!b || q === 'dir' || q === 'gorro' || q === 'bolsa') { p[q] = a[1][q]; continue; }
      p[q] = a[1][q] + (b[1][q] - a[1][q]) * (b[2] || suave)((t - a[0]) / (b[0] - a[0]));
    }
    return p;
  }

  function pose(modo, t) {
    if (modo === 'ronca' || modo === 'fuerte') {
      const f = modo === 'fuerte', per = f ? 2.9 : 3.8, ins = f ? 1.35 : 1.55, exh = f ? 1.05 : 1.35, u = t % per;
      const aire = u < ins ? suave(u / ins) : u < ins + .18 ? 1 : u < ins + .18 + exh ? 1 - suave((u - ins - .18) / exh) : 0;
      const sopla = u > ins + .18 && u < ins + .18 + exh ? Math.sin(Math.PI * (u - ins - .18) / exh) : 0, g = f ? 1 : .45;
      const temblor = f && u < ins ? Math.sin(t * 95) * aire : 0;
      return { ...DORMIDO, panza: 1 + (f ? .24 : .12) * aire, cab: DORMIDO.cab - 14 * g * aire + temblor * 1.6, tor: DORMIDO.tor - 3 * g * aire, gor: -1.5 * sopla * (f ? 1.5 : .8) + (f ? Math.sin(t * 40) * .12 * sopla : 0), y: DORMIDO.y - (f ? 7 : 2) * aire + temblor * 1.5, x: DORMIDO.x + temblor * 2, sx: 560 + temblor * 2.5, ca: 88 + 8 * aire, pa: 80 + (f ? 7 : 1.5) * aire, silla: f ? -2.2 * aire : 0 };
    }
    if (modo === 'vuelta') return interp(VUELTA, t);
    if (modo === 'despierta') {
      const p = interp(DESPIERTA, t);
      if (t > 12.1) { const w = (t - 12.1) * 15, s = Math.sin(w), c = Math.cos(w); p.pa = 52 * s; p.ra = p.pa - 45 - 35 * c; p.pb = -52 * s; p.rb = p.pb - 45 + 35 * c; p.ba = -55 * s; p.ca = p.ba + 75; p.y = 432 - 20 * Math.abs(c); p.gor = -.8 + .5 * c; }
      if (t > .36 && t < .75) p.x += Math.sin(t * 90) * 2;
      return p;
    }
    return null;
  }

  const ROJO = '#e02f35', ATRAS = '#b8242c', PIEL = '#f3c09a', PELO = '#b5854a', CLARO = '#d6ab67', NEGRO = '#23242b';
  function dibujarSilla(g, x, ang) {
    const l = (c, w, ...q) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); q.forEach(([a, b], i) => i ? g.lineTo(a, b) : g.moveTo(a, b)); g.stroke(); };
    g.save(); g.lineCap = g.lineJoin = 'round'; g.translate(x - 78, PISO); g.rotate(ang * R); l('#6b3b20', 17, [8, 0], [2, -128], [-34, -330]); l('#6b3b20', 17, [142, 0], [142, -112]); l('#8a5230', 9, [-14, -200], [-8, -150]); l('#c9493f', 20, [-14, -176], [-30, -296]); l('#8a5230', 21, [-4, -118], [150, -118]); l('#c9493f', 14, [6, -131], [144, -131]); g.restore();
  }
  const HABLA = [[2.3, 4.4], [6.65, 7.8], [8.2, 10.2], [11.75, 13.9]];
  function dibujar(g, modo, t) {
    const p = pose(modo, t); if (!p) return;
    const pt = (x, y, a, l) => [x + Math.sin(a * R) * l * p.dir, y + Math.cos(a * R) * l];
    const linea = (c, w, ...q) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); q.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); };
    const disco = (c, x, y, rx, ry = rx, rot = 0) => { g.fillStyle = c; g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, 7); g.fill(); };
    const puño = (w, a, b) => { g.lineCap = 'butt'; linea('#fff', w, a, b); g.lineCap = 'round'; };
    g.save(); g.lineCap = g.lineJoin = 'round';
    disco('rgba(60,25,10,.25)', p.sx + 10, PISO + 16, 150, 13); if (p.x < 1300) disco('rgba(60,25,10,.2)', p.x + 40, PISO + 24, 130, 11);
    dibujarSilla(g, p.sx, p.silla);
    const cadera = [p.x, p.y], hombro = pt(p.x, p.y, 180 - p.tor, 172);
    const pierna = (a, b, c) => {
      const r = pt(...cadera, a, 112), o = pt(...r, b, 112); linea(c, 74, cadera, r); linea(c, 60, r, o);
      g.save(); g.translate(...o); g.scale(p.dir, 1); g.rotate(-b * R); g.fillStyle = NEGRO; g.beginPath(); g.roundRect(-31, -20, 100, 52, 21); g.fill(); g.fillStyle = '#4a4c59'; g.beginPath(); g.roundRect(-31, 22, 100, 10, 5); g.fill(); g.restore(); puño(76, pt(...r, b, 74), pt(...r, b, 98));
    };
    const gorro = (x, y, ang, caida) => {
      g.save(); g.translate(x, y); g.scale(p.dir, 1); g.rotate(ang * R);
      const k = p.gor * caida, tx = -98 + 26 * k, ty = -18 - 62 * -k * .9 - 30;
      g.fillStyle = ROJO; g.beginPath(); g.moveTo(-54, -18); g.quadraticCurveTo(-50, -92, 4, -88); g.quadraticCurveTo(50, -80, 56, -26); g.closePath(); g.fill();
      g.fillStyle = '#c5262d'; g.beginPath(); g.moveTo(30, -76); g.quadraticCurveTo(-30, -122, tx, ty); g.quadraticCurveTo(-60, -40, -48, -24); g.closePath(); g.fill();
      disco('#fff', tx - 6, ty + 8, 21); g.strokeStyle = '#fff'; g.lineWidth = 27; g.beginPath(); g.moveTo(-54, -14); g.quadraticCurveTo(0, -36, 56, -24); g.stroke(); g.restore();
    };
    const brazo = (a, b, bolsa, col) => {
      const h = pt(...hombro, p.tor * -1, 22), c = pt(...h, a, 88), m = pt(...c, b, 84); linea(col, 54, h, c); linea(col, 46, c, m); disco(PIEL, ...pt(...m, b, 8), 24); puño(58, pt(...c, b, 58), pt(...c, b, 78));
      if (p.gorro === 2 && !bolsa) gorro(m[0], m[1] - 6, p.tor * .3, 1);
    };
    // bolsa: en el piso hasta que la agarra al pasar corriendo
    const B = '#c98b4f', B2 = '#a66e38';
    if (p.x < 720) { ARTE.regalo(g, 868, PISO - 158, -.3, 2, 1.7); ARTE.regalo(g, 944, PISO - 160, .3, 1, 1.6); disco(B, 905, PISO - 70, 104, 92); disco('rgba(255,255,255,.13)', 875, PISO - 95, 40, 50, .3); linea(B2, 26, [850, PISO - 146], [905, PISO - 138], [960, PISO - 146]); linea('#ffd23f', 7, [846, PISO - 132], [905, PISO - 124], [964, PISO - 132]); }
    else { disco(B, hombro[0] - 112, hombro[1] + 72, 88, 112, .25); linea(B2, 34, [hombro[0] - 70, hombro[1] - 10], [hombro[0] + 20, hombro[1] + 6]); }
    brazo(p.bb, p.cb, true, ATRAS); pierna(p.pb, p.rb, ATRAS);
    // saco abierto, remera negra con el sol y cinturón
    g.save(); g.translate(...cadera); g.scale(p.dir, 1); g.rotate(p.tor * R); const T = new Path2D(), k = p.panza;
    T.moveTo(-64, 26); T.bezierCurveTo(-86, -60, -66, -150, -40, -188); T.quadraticCurveTo(4, -212, 44, -178); T.bezierCurveTo(70, -140, 60, -40, 66, 30); T.closePath(); T.moveTo(24 + 82 * k, -66); T.ellipse(24, -66, 82 * k, 96 * (1 + (k - 1) * .5), 0, 0, Math.PI * 2);
    disco(ROJO, 0, 6, 76, 40); g.fillStyle = ROJO; g.fill(T); g.save(); g.clip(T); disco('#fff', 64, -98, 62 * k, 96); disco('#1b2030', 76, -100, 60 * k, 88);
    g.fillStyle = '#fff'; const sx = 62 * k; ARTE.estrella(g, sx, -104, 24, 0); ARTE.estrella(g, sx, -104, 24, .314); disco('#1b2030', sx, -104, 10); disco('#fff', sx, -104, 5.5);
    g.fillStyle = NEGRO; g.fillRect(-100, -30, 240, 25); g.restore(); g.fillStyle = '#ffd23f'; g.beginPath(); g.roundRect(48 * k, -36, 38, 36, 7); g.fill(); g.fillStyle = NEGRO; g.beginPath(); g.roundRect(48 * k + 10, -26, 18, 16, 3); g.fill(); g.restore();
    pierna(p.pa, p.ra, ROJO);
    // cabeza
    const cab = pt(...hombro, 180 - p.cab, 66); linea('#e0a57f', 44, hombro, cab); linea('#fff', 30, pt(...hombro, 90, -26), pt(...hombro, 90, 26));
    const duerme = modo !== 'despierta' || t < .36, habla = modo === 'vuelta' ? t > .9 && t < 2.6 : modo === 'despierta' && HABLA.some(([a, b]) => t > a && t < b);
    g.save(); g.translate(...cab); g.scale(p.dir, 1); g.rotate(p.cab * R);
    disco(PELO, -24, -12, 42, 47); disco(PIEL, 6, 0, 54, 57); g.save(); g.beginPath(); g.ellipse(6, 0, 54, 57, 0, 0, 7); g.clip(); g.fillStyle = 'rgba(190,130,70,.42)'; g.beginPath(); g.moveTo(-50, 0); g.quadraticCurveTo(-20, 32, 10, 14); g.quadraticCurveTo(38, 6, 62, 16); g.lineTo(62, 70); g.lineTo(-50, 70); g.fill(); g.restore();
    disco(PIEL, -26, 6, 12, 16); disco('#e3a57e', -26, 6, 6, 9);
    for (const [x, y, r] of [[-46, -26, 17], [-34, -42, 19], [-12, -52, 19], [12, -53, 18], [33, -45, 15], [46, -33, 10]]) disco(PELO, x, y, r, r * .85); for (const [x, y, a] of [[-32, -34, .6], [-8, -44, .2], [16, -46, -.1], [36, -38, .5]]) disco(CLARO, x, y, 14, 5.5, a);
    if (duerme) for (const x of [16, 43]) { g.strokeStyle = '#4b2f1c'; g.lineWidth = 5; g.beginPath(); g.arc(x, -14, 9, .25, Math.PI - .25); g.stroke(); }
    else for (const x of [16, 43]) { const z = t < 2.2 ? 1.2 : 1, cierra = t > 4.5 && t % 2.6 < .12; if (cierra) linea('#4b2f1c', 5, [x - 9, -10], [x + 9, -10]); else { disco('#fff', x, -11, 12 * z, 13 * z); disco('#2f5d7c', x + 3, -11, 6.5); disco('#10202c', x + 3, -11, 3.2); } }
    const ceja = duerme ? -28 : -34; linea('#8f6a3a', 6, [7, ceja], [24, ceja - 3]); linea('#8f6a3a', 6, [36, ceja - 3], [52, ceja]); disco('#e7a883', 34, 6, 11, 8.5);
    if (modo === 'ronca' || modo === 'fuerte') { const a = Math.min(1.3, (p.panza - 1) / .14); disco('#7d2a25', 28, 30, 10 + 5 * a, 5 + 12 * a); if (a > .35) disco('#e5737b', 28, 34 + 7 * a, 8, 4 * a); }
    else if (habla) disco('#7d2a25', 28, 30, 15, 4 + 11 * Math.abs(Math.sin(t * 13)));
    else if (!duerme && t < 5) disco('#7d2a25', 28, 31, 10, 14);
    else { g.fillStyle = '#7d2a25'; g.beginPath(); g.moveTo(4, 23); g.quadraticCurveTo(28, 58, 52, 21); g.quadraticCurveTo(28, 30, 4, 23); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.moveTo(8, 25); g.quadraticCurveTo(28, 43, 48, 23); g.quadraticCurveTo(28, 30, 8, 25); g.fill(); }
    g.restore();
    if (p.gorro === 1) gorro(...pt(...cab, 180 - p.cab, 24), p.cab, 1);
    if (p.gorro === 0 && t > 1.7 && t < 10.76) { const c = Math.min(1, (t - 1.7) / .7); gorro(330 + 330 * c, PISO + 12 - 260 * Math.sin(Math.PI * c) * (c < 1 ? 1 : 0), c * 360, 0); }
    brazo(p.ba, p.ca, false, ROJO);
    if (modo === 'ronca' || modo === 'fuerte') { g.textAlign = 'center'; for (let i = 0; i < 3; i++) { const u = (t * .32 + i / 3) % 1, s = (modo === 'fuerte' ? 84 : 58) * (.5 + u); g.globalAlpha = Math.sin(u * Math.PI); g.font = '800 ' + s + 'px Fredoka,system-ui,sans-serif'; g.lineWidth = 9; g.strokeStyle = '#7a3d12'; g.strokeText('Z', 470 - u * 60 + Math.sin(u * 7 + i) * 14, 270 - u * 170); g.fillStyle = '#fff'; g.fillText('Z', 470 - u * 60 + Math.sin(u * 7 + i) * 14, 270 - u * 170); } g.globalAlpha = 1; }
    g.restore();
  }
  return { dibujar, dibujarSilla, D };
})();
