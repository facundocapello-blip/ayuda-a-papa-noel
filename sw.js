// Guarda todo en la primera visita: después anda sin internet. Al publicar cambios, subir VERSION.
const VERSION = 'v1', TODO = ['./', 'index.html', 'estilo.css', 'comun.js', 'sonidos.js', 'arte.js', 'sombra.js', 'chimenea.js', 'despertar.js', 'juego.js', 'icono.svg', 'manifest.webmanifest'];
self.addEventListener('install', e => e.waitUntil(caches.open('noel-' + VERSION).then(c => c.addAll(TODO.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('noel-') && n !== 'noel-' + VERSION).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method === 'GET' && new URL(e.request.url).origin === location.origin) e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });
