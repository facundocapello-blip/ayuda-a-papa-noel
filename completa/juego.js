// Une los dos juegos: menú, teclas, música y pasaje de uno a otro.
const Efecto = (() => {
  const nota = (f, en, d, vol, tipo = 'triangle', f2) => { const c = Comun.audio(), t = c.currentTime + en, o = c.createOscillator(), g = c.createGain(); o.type = tipo; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + .012); g.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(g).connect(c.destination); o.start(t); o.stop(t + d + .03); return o; };
  // Jingle Bells (1857, dominio público): [nota, tiempos]
  const F = { G4: 392, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 }, M = 'E5 1 E5 1 E5 2 E5 1 E5 1 E5 2 E5 1 G5 1 C5 1.5 D5 .5 E5 4 F5 1 F5 1 F5 1.5 F5 .5 F5 1 E5 1 E5 1 E5 .5 E5 .5 E5 1 D5 1 D5 1 E5 1 D5 2 G5 2 E5 1 E5 1 E5 2 E5 1 E5 1 E5 2 E5 1 G5 1 C5 1.5 D5 .5 E5 4 F5 1 F5 1 F5 1.5 F5 .5 F5 1 E5 1 E5 1 E5 .5 E5 .5 G5 1 G5 1 F5 1 D5 1 C5 4'.split(' ');
  let reloj = 0, i = 0, prox = 0, vol = .05, muda = false;
  function musica(si) { clearInterval(reloj); reloj = 0; if (!si) return; const c = Comun.audio(), T = .29; i = 0; prox = c.currentTime + .4; reloj = setInterval(() => { if (prox < c.currentTime - 1) prox = c.currentTime + .1; while (prox < c.currentTime + .35) { const f = F[M[i]], d = +M[i + 1] * T; if (!muda) { nota(f, prox - c.currentTime, Math.max(.3, d), vol); nota(f * 2, prox - c.currentTime, .22, vol * .35, 'sine'); if (d >= T) nota(f / 4, prox - c.currentTime, .25, vol * .8, 'sine'); } prox += d; i = (i + 2) % M.length; } }, 90); }
  return { musica, callarMusica: () => (muda = !muda), cae: () => nota(950, 0, .5, .09, 'sine', 300), toc: () => { nota(520, 0, .09, .16, 'square', 240); }, gol: () => [523, 659, 784, 1047].forEach((f, k) => nota(f, k * .07, .35, .11)), fanfarria: () => [[523, 0], [523, .14], [523, .28], [698, .42], [880, .7], [1047, .98]].forEach(([f, t]) => nota(f, t, .5, .1, 'sawtooth')), paso: () => nota(300, 0, .9, .06, 'sine', 700) };
})();

(() => {
  const lienzo = $('#c'), g = lienzo.getContext('2d'), menu = $('#menu'), fin = $('#fin'); let escena = 'menu', zoom = 0, prev = 0, estabaCompleta = false, pDesde = 0;
  function medir() { const k = Math.min(1.5, Math.max(1, Math.min(innerWidth / 1280, innerHeight / 720) * (devicePixelRatio || 1))); lienzo.width = Math.round(1280 * k); lienzo.height = Math.round(720 * k); g.setTransform(k, 0, 0, k, 0, 0); }
  addEventListener('resize', medir); medir();

  function empezar(cual) { Enlace.phase('juego'); pDesde=0; menu.hidden = true; fin.hidden = true; document.body.classList.add('jugando'); Comun.completa().then(() => estabaCompleta = !!document.fullscreenElement); Comun.despierto(); Despertar.callar(0);
    if (cual === 'chimenea') { escena = 'chimenea'; Chimenea.entrar(+$('input[name=nivel]:checked').value); Efecto.musica(true); } else { escena = 'despertar'; Efecto.musica(false); Despertar.entrar(); } }
  function volver() { if (escena === 'menu') return; pDesde=0; Enlace.phase('menu'); Comun.silencio(); escena = 'menu'; Efecto.musica(false); Despertar.callar(.1); menu.hidden = false; fin.hidden = true; document.body.classList.remove('jugando'); estabaCompleta = false; Comun.completa(false); $('#b1').focus(); }
  function aDormir() { if (escena === 'chimenea' && Chimenea.dormir()) { fin.hidden = true; Efecto.musica(false); } }
  function otroTurno() { fin.hidden = true; Chimenea.entrar(); }
  function apretar() { if (escena === 'chimenea') { const f = Chimenea.e.fin; Chimenea.accion(); if (f && !Chimenea.e.fin) fin.hidden = true; } else if (escena === 'despertar') Despertar.accion(); }

  lienzo.addEventListener('pointerdown', e => { e.preventDefault(); apretar(); }); addEventListener('pointerup', () => Despertar.soltar()); addEventListener('pointercancel', () => Despertar.soltar()); addEventListener('blur', () => Despertar.soltar()); addEventListener('contextmenu', e => e.preventDefault());
  addEventListener('keydown', e => {
    if (escena === 'menu') return; const k = e.key.toLowerCase(); if (k === 'escape') return volver(); if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (k === 'r' && !e.repeat && e.shiftKey) { entregar(); return; }
    if (escena === 'orden') {
      if(e.repeat)return;
      if(/^[1-7]$/.test(k)) Enlace.tap(Number(k)-1);
      if(k===' '){e.preventDefault();Enlace.tap(Enlace.state===1?0:1)}
      return;
    }
    if (k === ' ' || k === 'enter' || k.startsWith('arrow')) { e.preventDefault(); if (!e.repeat) apretar(); return; } if (e.repeat) return;
    if (k === 'p') pDesde = performance.now(); else if (k === 'm') Efecto.callarMusica(); else if (k === 'f') Comun.completa(!document.fullscreenElement).then(() => estabaCompleta = !!document.fullscreenElement);
    else if ('123'.includes(k) && escena === 'chimenea' && (Chimenea.e.fin || !Chimenea.e.resultados.length)) { $(`input[value="${k}"]`).checked = true; fin.hidden = true; Chimenea.entrar(+k); }
  });
  addEventListener('keyup', e => { if (e.key.toLowerCase() === 'p') pDesde = 0; else Despertar.soltar(); });
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && estabaCompleta) volver(); });
  $('#b1').onclick = () => empezar('chimenea'); $('#b2').onclick = () => empezar('despertar'); $('#otro').onclick = otroTurno; $('#dormir').onclick = aDormir;

  function entregar(){
    if(escena==='orden')return;
    escena='orden';pDesde=0;
    Efecto.musica(false);Despertar.callar(0);Comun.silencio();
    menu.hidden=fin.hidden=true;
    document.body.classList.add('jugando');
    Enlace.phase('orden');Comun.despierto();
  }
  document.getElementById('directo').onclick=()=>{entregar();Comun.completa().then(()=>estabaCompleta=!!document.fullscreenElement)};
  function cuadro(ms) {
    requestAnimationFrame(cuadro); const dt = Math.min(.05, (ms - prev) / 1000 || 0); prev = ms;
    if (escena==='orden')return; if (pDesde && performance.now() - pDesde > 600) { pDesde = 0; aDormir(); }
    if (escena === 'menu') { Chimenea.mover(dt * .6); Chimenea.dibujar(g, false); return; }
    if (escena === 'chimenea') { Chimenea.mover(dt); Chimenea.dibujar(g); if (Chimenea.finDe() && fin.hidden) fin.hidden = false; if (Chimenea.listo()) { escena = 'zoom'; zoom = 0; Efecto.paso(); } return; }
    if (escena === 'zoom') {                                // la cámara entra por la ventana iluminada
      zoom = Math.min(1, zoom + dt / 1.7); const V = ARTE.VENTANA, u = zoom * zoom * (3 - 2 * zoom), k = Math.pow(1280 / V.w, u), cx = 640 + (V.x + V.w / 2 - 640) * u, cy = 360 + (V.y + V.h / 2 - 360) * (1 - 1 / k) / (1 - V.w / 1280);
      Chimenea.mover(dt); g.save(); g.translate(640, 360); g.scale(k, k); g.translate(-cx, -cy); Chimenea.dibujar(g); g.restore(); if (zoom >= 1) { escena = 'despertar'; Despertar.entrar(); } return;
    }
    Despertar.mover(dt); Despertar.dibujar(g); if(Despertar.e.modo==='vacia' && Comun.audio().currentTime>=Despertar.e.finCascabel+.08) entregar();
  }
  const muda = Comun.sonar; Comun.sonar = () => ({ parar() { } }); Chimenea.entrar(2); Comun.sonar = muda;   // fondo del menú, en silencio
  Comun.cargar(SONIDOS).then(() => { for (const b of [$('#b1'), $('#b2')]) b.disabled = false; $('#aviso').textContent = ''; }, () => { $('#aviso').textContent = 'No se pudo cargar el sonido. Recargá la página.'; });
  requestAnimationFrame(cuadro);
  window.JUEGO = { estado: () => ({ escena, chim: Chimenea.e, desp: Despertar.e }) };
})();
