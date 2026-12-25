// Piezas compartidas. Sin módulos ni fetch: todo anda también abriendo el archivo con doble clic.
const $ = (s, r = document) => r.querySelector(s);
const Comun = (() => {
  const fuentes = new Set(); function silencio(){ for(const s of fuentes){try{s.stop()}catch{}} fuentes.clear() }
  let candado = null, quiere = false, ctx = null; const bufs = {};
  async function despierto(si = true) {
    quiere = si;
    try { if (si && !candado && navigator.wakeLock) { candado = await navigator.wakeLock.request('screen'); candado.addEventListener('release', () => candado = null); } else if (!si && candado) await candado.release(); } catch { candado = null; }
    return !!candado;
  }
  document.addEventListener('visibilitychange', () => { if (quiere && document.visibilityState === 'visible') { despierto(); if (ctx && ctx.state !== 'running') ctx.resume(); } });
  async function completa(si = true) {
    try { if (si && !document.fullscreenElement) await document.documentElement.requestFullscreen({ navigationUI: 'hide' }); else if (!si && document.fullscreenElement) await document.exitFullscreen(); } catch { }
  }
  function audio() { ctx ||= new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state !== 'running') ctx.resume(); return ctx; }
  async function cargar(sonidos) {
    const c = audio();
    await Promise.all(Object.entries(sonidos).map(async ([k, v]) => {
      const b = atob(v.u.slice(v.u.indexOf(',') + 1)), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i);
      bufs[k] = await c.decodeAudioData(a.buffer);
    }));
  }
  function sonar(k, { bucle = false, vol = 1, en = 0 } = {}) {
    const c = audio(); if (!bufs[k]) return { parar() { } };
    const s = c.createBufferSource(), g = c.createGain(); s.buffer = bufs[k]; s.loop = bucle; g.gain.value = vol; s.connect(g).connect(c.destination); fuentes.add(s); s.onended=()=>fuentes.delete(s); s.start(c.currentTime + en);
    return { fin: c.currentTime + en + s.buffer.duration, parar(f = .35) { try { const t = c.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(0, t + f); s.stop(t + f + .02); } catch { } } };
  }
  // Archivos privados: quedan en este aparato, nunca se suben.
  const db = () => new Promise((ok, no) => { const r = indexedDB.open('utileria', 1); r.onupgradeneeded = () => r.result.createObjectStore('a'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
  const op = async (m, f) => { const d = await db(); return new Promise((ok, no) => { const t = d.transaction('a', m), r = f(t.objectStore('a')); t.oncomplete = () => ok(r.result); t.onerror = t.onabort = () => no(t.error); }); };
  const guardar = (k, file) => file.arrayBuffer().then(b => op('readwrite', s => s.put({ b, tipo: file.type || 'video/mp4', nombre: file.name }, k)));
  const leer = async k => { try { const r = await op('readonly', s => s.get(k)); return r ? new Blob([r.b], { type: r.tipo }) : null; } catch { return null; } };
  const borrar = k => op('readwrite', s => s.delete(k));
  const memo = (k, v) => { try { if (v === undefined) return JSON.parse(localStorage.getItem('ut:' + k)); localStorage.setItem('ut:' + k, JSON.stringify(v)); } catch { return null; } };
  return { silencio, despierto, completa, audio, cargar, sonar, guardar, leer, borrar, memo };
})();
