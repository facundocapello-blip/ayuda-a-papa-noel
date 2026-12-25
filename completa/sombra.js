// Sombra dibujada de Papá Noel (reserva por si no hay grabación).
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

  function dibujar(g, modo, t) {
    const p = pose(modo, t); if (!p) return;
    const pt = (x, y, a, l) => [x + Math.sin(a * R) * l * p.dir, y + Math.cos(a * R) * l];
    const linea = (w, ...q) => { g.lineWidth = w; g.beginPath(); q.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); };
    const disco = (x, y, rx, ry = rx, rot = 0) => { g.beginPath(); g.ellipse(x, y, rx, ry, rot, 0, 7); g.fill(); };
    g.save(); g.lineCap = g.lineJoin = 'round';
    // silla: gira sobre la pata trasera al caerse
    g.save(); g.translate(p.sx - 78, PISO); g.rotate(p.silla * R); g.lineCap = 'butt';
    linea(15, [8, 0], [2, -128], [-34, -330]); linea(15, [142, 0], [142, -118]); linea(19, [-4, -118], [152, -118]); linea(12, [-30, -300], [-30, -302]); g.restore();
    const cadera = [p.x, p.y], hombro = pt(p.x, p.y, 180 - p.tor, 172);
    const pierna = (a, b) => {
      const r = pt(...cadera, a, 112), o = pt(...r, b, 112); linea(74, cadera, r); linea(62, r, o); linea(74, pt(...r, b, 92), pt(...r, b, 96));
      g.save(); g.translate(...o); g.scale(p.dir, 1); g.rotate(-b * R); g.beginPath(); g.roundRect(-30, -14, 98, 46, 20); g.fill(); g.restore();
    };
    const brazo = (a, b, bolsa) => {
      const h = pt(...hombro, p.tor * -1, 22), c = pt(...h, a, 88), m = pt(...c, b, 84); linea(54, h, c); linea(46, c, m); linea(58, pt(...c, b, 66), pt(...c, b, 69)); disco(...m, 25);
      if (p.gorro === 2 && !bolsa) gorro(m[0], m[1] - 6, p.tor * .3, 1);
    };
    const gorro = (x, y, ang, caida) => {
      g.save(); g.translate(x, y); g.scale(p.dir, 1); g.rotate(ang * R);
      const k = p.gor * caida, tx = -98 + 26 * k, ty = -18 - 62 * -k * .9 - 30;
      g.beginPath(); g.moveTo(-54, -18); g.quadraticCurveTo(-50, -92, 4, -88); g.quadraticCurveTo(50, -80, 56, -26); g.closePath(); g.fill();
      g.beginPath(); g.moveTo(30, -76); g.quadraticCurveTo(-30, -122, tx, ty); g.quadraticCurveTo(-60, -40, -48, -24); g.closePath(); g.fill();
      disco(tx - 6, ty + 8, 21); g.lineWidth = 27; g.beginPath(); g.moveTo(-54, -14); g.quadraticCurveTo(0, -36, 56, -24); g.stroke(); g.restore();
    };
    // bolsa: en el piso hasta que la agarra al pasar corriendo
    if (p.x < 720) { disco(905, PISO - 78, 104, 90); linea(44, [905, PISO - 150], [893, PISO - 190]); linea(30, [893, PISO - 196], [868, PISO - 214]); linea(30, [893, PISO - 196], [916, PISO - 218]); }
    else { disco(hombro[0] - 112, hombro[1] + 72, 88, 112, .25); linea(40, [hombro[0] - 70, hombro[1] - 10], [hombro[0] + 20, hombro[1] + 6]); }
    brazo(p.bb, p.cb, true); pierna(p.pb, p.rb);
    // torso y panza
    g.save(); g.translate(...cadera); g.scale(p.dir, 1); g.rotate(p.tor * R);
    g.beginPath(); g.moveTo(-64, 26); g.bezierCurveTo(-86, -60, -66, -150, -40, -188); g.quadraticCurveTo(4, -212, 44, -178); g.bezierCurveTo(70, -140, 60, -40, 66, 30); g.closePath(); g.fill();
    disco(24, -66, 82 * p.panza, 96 * (1 + (p.panza - 1) * .5)); disco(0, 6, 76, 40); g.restore();
    pierna(p.pa, p.ra);
    // cabeza, nariz y barba
    const cab = pt(...hombro, 180 - p.cab, 62);
    linea(60, hombro, cab);
    g.save(); g.translate(...cab); g.scale(p.dir, 1); g.rotate(p.cab * R); disco(0, 0, 53, 55); disco(56, -4, 17, 14);
    g.beginPath(); g.moveTo(44, 8); g.bezierCurveTo(98, 10, 122, 70, 98, 142); g.bezierCurveTo(84, 118, 74, 124, 62, 132); g.bezierCurveTo(48, 112, 20, 116, -8, 88); g.bezierCurveTo(-34, 60, -46, 30, -40, 4); g.closePath(); g.fill(); g.restore();
    if (p.gorro === 1) gorro(...cab, p.cab, 1);
    if (p.gorro === 0 && t > 1.7 && t < 10.76) { const c = Math.min(1, (t - 1.7) / .7); gorro(330 + 330 * c, PISO + 12 - 260 * Math.sin(Math.PI * c) * (c < 1 ? 1 : 0), c * 360, 0); }
    brazo(p.ba, p.ca, false);
    g.restore();
  }
  return { dibujar, D };
})();
