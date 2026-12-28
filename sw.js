// Bir marta ochilgan o‘yin keyingi safar internetsiz ham ochiladi; yangi versiya chiqsa, sahifa avval tarmoqdan olinadi
const CACHE = 'shahar-taksi-b08d3eccbb', FILES = ['./', './app.b08d3eccbb.js', './manifest.webmanifest', './icon-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('shahar-taksi-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const q = e.request; if (q.method !== 'GET' || new URL(q.url).origin !== location.origin) return;
  if (q.mode === 'navigate') { const saved = caches.match('./'); e.respondWith(Promise.race([fetch(q), new Promise((_, no) => setTimeout(no, 3500))]).catch(() => saved.then(r => r || fetch(q)))); return; }
  e.respondWith(caches.match(q).then(r => r || fetch(q)));
});
