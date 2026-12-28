// Bir marta ochilgan o‘yin keyingi safar tez va internetsiz ochiladi; sahifaning o‘zi avval tarmoqdan olinadi, shunda yangi versiya darhol chiqadi
// Nom boshidagi «shahar-taksi-» atayin qoldi: shu manzilda turgan eski o‘yinning xotirasi ham tozalanadi
const NAME = 'shahar-taksi-', CACHE = NAME + '26effba83d', FILES = ['./', './app.26effba83d.js', './manifest.webmanifest', './icon-192.png', './data/map/tash.json'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith(NAME) && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const q = e.request; if (q.method !== 'GET' || new URL(q.url).origin !== location.origin) return; const box = caches.open(CACHE);
  if (q.mode === 'navigate') { const saved = box.then(c => c.match('./')); e.respondWith(Promise.race([fetch(q.url, { cache: 'no-cache' }), new Promise((_, no) => setTimeout(no, 3500))]).catch(() => saved.then(r => r || fetch(q)))); return; }
  e.respondWith(box.then(c => c.match(q).then(r => r || fetch(q).then(n => { if (n.ok && n.status === 200) { const copy = n.clone(); e.waitUntil(c.put(q, copy).catch(() => {})); } return n; }))));
});
