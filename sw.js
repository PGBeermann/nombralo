/* Al publicar cambios, aumente VERSION para que los teléfonos descarguen la nueva versión. */
const VERSION = 'nombralo-1.1.1';
const ARCHIVOS = ['./','index.html','manifest.json','css/app.css','js/datos.js','js/motor.js','js/lecciones.js','js/voz.js','js/app.js','fonts/lexend.woff2','fonts/lexend-ext.woff2','icons/icon-192.png','icons/icon-512.png','icons/apple-180.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS.map(a => new Request(a, { cache:'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('nombralo-') && x !== VERSION).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(c => c.match(e.request, { ignoreSearch:true })).then(r => r || fetch(e.request).catch(() => e.request.mode === 'navigate' ? caches.match('index.html') : Response.error())));
});
