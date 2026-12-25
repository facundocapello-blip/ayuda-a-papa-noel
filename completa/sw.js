// Guarda la versión completa en la primera visita. Al publicar cambios, subir VERSION.
const VERSION = 'v4', TODO = ['./', 'index.html', 'estilo.css', 'noche.css', 'celu.css', 'enlace.js', 'comun.js', 'sonidos.js', 'arte.js', 'sombra.js', 'chimenea.js', 'despertar.js', 'juego.js', 'celu.js', 'fredoka-latin-700-normal.woff2', 'nunito-latin-800-normal.woff2'];
self.addEventListener('install', e => e.waitUntil(caches.open('completa-' + VERSION).then(c => c.addAll(TODO.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
// Si había una versión vieja guardada, recarga la página abierta para que se vea la nueva sin tener que hacer nada.
self.addEventListener('activate', e => e.waitUntil((async () => {
  const viejas = (await caches.keys()).filter(n => n.startsWith('completa-') && n !== 'completa-' + VERSION); await Promise.all(viejas.map(n => caches.delete(n))); await self.clients.claim();
  if (viejas.length) for (const c of await self.clients.matchAll({ type: 'window' })) if (c.url.startsWith(self.registration.scope)) c.navigate(c.url).catch(() => { });
})()));
self.addEventListener('fetch', e => { if (e.request.method === 'GET' && new URL(e.request.url).origin === location.origin) e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });
