// İyileştiren Hikayeler – çevrimdışı önbellek.
// Önce ağ, olmazsa önbellek: yeni eklenen hikayeler hemen görünür, internet / sunucu yokken de uygulama açılır.
// Ses dosyaları da önbelleğe alınır; böylece sunucu kapalıyken de hikayeler dinlenebilir.
const ONBELLEK = 'ih-v24';
const TEMEL = ['./', 'index.html', 'css/stil.css', 'js/uygulama.js', 'js/hikayeler.js', 'manifest.webmanifest', 'ikonlar/ikon.svg', 'ikonlar/ikon-192.png'];

// Hikaye verisindeki tüm resim ve ses dosyalarını bul
async function hikayeDosyalari() {
  try {
    const metin = await (await fetch('js/hikayeler.js', { cache: 'no-cache' })).text();
    return [...new Set([...metin.matchAll(/"(?:ses|resim|kucuk)":\s*"([^"]+)"/g)].map((m) => m[1]))];
  } catch { return []; }
}

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(ONBELLEK);
    await c.addAll(TEMEL);
    // Hikaye dosyaları tek tek eklenir: biri eksik olsa da kurulum bozulmaz
    await Promise.all((await hikayeDosyalari()).map((d) => c.add(d).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x !== ONBELLEK).map((x) => caches.delete(x)))).then(() => self.clients.claim()));
});

// Ses çalarken tarayıcı dosyanın parçalarını (Range) ister; önbellekteki tam dosyadan istenen parçayı kesip veriyoruz
async function parcaYaniti(tam, aralik) {
  const veri = await tam.arrayBuffer();
  const tip = tam.headers.get('Content-Type') || 'audio/mp4';
  const m = /^bytes=(\d*)-(\d*)$/.exec(aralik || '');
  if (!m) return new Response(veri, { status: 200, headers: { 'Content-Type': tip, 'Accept-Ranges': 'bytes', 'Content-Length': String(veri.byteLength) } });
  let bas = m[1] === '' ? veri.byteLength - Number(m[2]) : Number(m[1]);
  let son = m[1] !== '' && m[2] !== '' ? Number(m[2]) : veri.byteLength - 1;
  bas = Math.max(0, bas); son = Math.min(son, veri.byteLength - 1);
  if (bas > son) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${veri.byteLength}` } });
  return new Response(veri.slice(bas, son + 1), {
    status: 206,
    headers: { 'Content-Type': tip, 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${bas}-${son}/${veri.byteLength}`, 'Content-Length': String(son - bas + 1) },
  });
}

async function sesGetir(istek) {
  const url = istek.url.split('#')[0];
  const c = await caches.open(ONBELLEK);
  // Önce sunucudan tam dosyayı almaya çalış (yeniden kaydedilmiş ses hemen gelsin), olmazsa önbellekten
  try {
    const yanit = await fetch(url, { cache: 'no-cache' });
    if (yanit.status === 200) {
      await c.put(url, yanit.clone());
      return parcaYaniti(yanit, istek.headers.get('range'));
    }
  } catch { /* sunucu kapalı */ }
  const kayitli = await c.match(url, { ignoreSearch: true });
  if (kayitli) return parcaYaniti(kayitli, istek.headers.get('range'));
  return new Response(null, { status: 504, statusText: 'Ses dosyasına ulaşılamadı' });
}

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  // Kahraman API'si (durum, karekod) hep canlı olmalı, önbelleğe alınmaz
  if (url.origin === location.origin && url.pathname.startsWith('/api/')) return;
  if (url.origin === location.origin && /\.(m4a|mp3|ogg|webm)$/i.test(url.pathname)) {
    e.respondWith(sesGetir(e.request));
    return;
  }
  e.respondWith(
    fetch(e.request)
      .then((yanit) => {
        if (yanit.status === 200 && !e.request.headers.has('range') && (url.origin === location.origin || e.request.url.includes('fonts.g'))) {
          const kopya = yanit.clone();
          caches.open(ONBELLEK).then((c) => c.put(e.request, kopya));
        }
        return yanit;
      })
      .catch(async () => (await caches.match(e.request, { ignoreSearch: true })) || new Response('Çevrimdışı', { status: 503 }))
  );
});
