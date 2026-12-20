// İyileştiren Hikayeler – çevrimdışı önbellek.
// Önce ağ, olmazsa önbellek: yeni eklenen hikayeler hemen görünür, internet yokken de uygulama açılır.
const ONBELLEK = 'ih-v6';
const TEMEL = ['./', 'index.html', 'css/stil.css', 'js/uygulama.js', 'js/hikayeler.js', 'manifest.webmanifest', 'ikonlar/ikon.svg', 'ikonlar/ikon-192.png'];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(ONBELLEK).then((c) => c.addAll(TEMEL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== ONBELLEK).map((x) => caches.delete(x)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request)
      .then((yanit) => {
        if (yanit.status === 200 && !e.request.headers.has('range') && (new URL(e.request.url).origin === location.origin || e.request.url.includes('fonts.g'))) {
          const kopya = yanit.clone();
          caches.open(ONBELLEK).then((c) => c.put(e.request, kopya));
        }
        return yanit;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});
