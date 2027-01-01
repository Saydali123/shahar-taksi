// Bir marta ochilgan o‘yin keyingi safar tez va internetsiz ochiladi; sahifaning o‘zi avval tarmoqdan olinadi, shunda yangi versiya darhol chiqadi
// Nom boshidagi «shahar-taksi-» atayin qoldi: shu manzilda turgan eski o‘yinning xotirasi ham tozalanadi
// BASE — nomida versiyasi bor fayllar: sahifa hozirgina yuklab olgani qayta yuklanmaydi. Shahar bo‘laklari va joy rasmlari esa ochilganda saqlanadi
const NAME = 'shahar-taksi-', CACHE = NAME + '5f7995d957', FILES = ['./', './manifest.webmanifest', './icon-192.png'], BASE = ["./app.SKHA7ASG.js","./worker.BWQ4YQCX.js","./lib.PRUMF2V4.js","./cars.2HF6RLVG.js","./lib.IBSABANS.js","./lib.RJEAZBAN.js","./lib.XIVF32AQ.js","./lib.QZEXTVOK.js","./lib.3NGZZETK.js","./lib.PLHL2KMG.js","./lib.PZFCYNPY.js","./data/city/tash/roads.bin?v=14982c7e","./data/city/tash/far.bin?v=14982c7e","./data/city/tash/names.bin?v=14982c7e","./data/city/tash/p_-1_-1.bin?v=14982c7e","./data/city/tash/p_-1_0.bin?v=14982c7e","./data/city/tash/p_0_-1.bin?v=14982c7e","./data/city/tash/p_0_0.bin?v=14982c7e"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => Promise.all([c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))), c.addAll(BASE)])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith(NAME) && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const q = e.request; if (q.method !== 'GET' || new URL(q.url).origin !== location.origin) return; const box = caches.open(CACHE);
  if (q.mode === 'navigate') { const saved = box.then(c => c.match('./')); e.respondWith(Promise.race([fetch(q.url, { cache: 'no-cache' }), new Promise((_, no) => setTimeout(no, 3500))]).catch(() => saved.then(r => r || fetch(q)))); return; }
  e.respondWith(box.then(c => c.match(q).then(r => r || fetch(q).then(n => { if (n.ok && n.status === 200) { const copy = n.clone(); e.waitUntil(c.put(q, copy).catch(() => {})); } return n; }))));
});
