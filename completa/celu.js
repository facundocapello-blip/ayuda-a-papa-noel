// Platos y copas cuando un regalo cae en la mesa.
const Vajilla = () => { Comun.sonar('golpe', { vol: .45 }); const c = Comun.audio(); [2093, 2637, 1760, 3136, 2349].forEach((f, i) => { const t = c.currentTime + .03 + i * .07, o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.09, t); g.gain.exponentialRampToValueAtTime(.0008, t + .28); o.connect(g).connect(c.destination); o.start(t); o.stop(t + .3); }); };

// Botones de las órdenes en la misma pantalla: el celular hace de control, sin PC ni teclado.
(() => {
  const barra = document.createElement('nav'); barra.id = 'botonera'; barra.setAttribute('aria-label', 'Órdenes para Papá Noel');
  const botones = ['Seguir', 'Pausa', 'Rebobinar', 'Lento', 'Bailar', 'Dormir', 'Abuela'].map((nombre, i) => {
    Enlace.tap(i);                                          // deja el dibujo de esa orden en #glyph
    const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-pressed', 'false');
    b.innerHTML = `<svg viewBox="0 0 48 48" aria-hidden="true"><path d="${document.getElementById('glyph').getAttribute('d')}"/></svg>${nombre}`;
    b.onclick = () => { Enlace.tap(i); marcar(i); }; barra.append(b); return b;
  });
  const marcar = i => botones.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
  const salir = document.createElement('button'); salir.type = 'button'; salir.className = 'salir'; salir.textContent = 'Menú';
  salir.onclick = () => { marcar(-1); dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); }; barra.append(salir);
  document.body.append(barra); Enlace.phase('menu');
  addEventListener('keydown', e => { if (document.body.classList.contains('enVivo') && /^[1-7]$/.test(e.key)) marcar(e.key - 1); });
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
})();
