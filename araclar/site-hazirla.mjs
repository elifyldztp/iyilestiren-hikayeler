// Web sitesini yayına hazırlar: yayin/ klasörüne tanıtım sayfası (site/) + uygulama (yayin/uygulama/) yazılır.
// Kullanım:  npm run site                      → yayin/ klasörünü üretir
//            npm run site -- --adres https://alanadi.com   → paylaşım önizlemesi (resim, adres) bu adresle yazılır
//            npm run site-onizle               → üretir ve http://localhost:5180 adresinde açar
// yayin/ klasörü olduğu gibi herhangi bir statik barındırmaya (Netlify, GitHub Pages, Cloudflare Pages, hosting) yüklenebilir.
// Çocuk fotoğrafları (gizli/), kişiye özel resimler (kisisel/), anahtarlar ve araçlar KESİNLİKLE kopyalanmaz.
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CIKTI = path.join(KOK, 'yayin');
const args = process.argv.slice(2);
const opt = (ad) => { const i = args.indexOf(ad); return i >= 0 ? args[i + 1] : undefined; };
const adres = (opt('--adres') || '').replace(/\/+$/, '');
if (adres && !/^https:\/\/[^\s"<>]+$/.test(adres)) { console.error('--adres https:// ile başlamalı'); process.exit(1); }

// Uygulamadan yayına giden dosyalar (yukle.html sunucu gerektirdiği için alınmaz)
const UYGULAMA = ['index.html', 'manifest.webmanifest', 'sw.js', 'css', 'js', 'ikonlar', 'hikayeler'];

const kacis = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const dakika = (sn) => `${Math.max(1, Math.round(sn / 60))} dk`;

// ---- Hikâye verisi
const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(KOK, 'js', 'hikayeler.js'), 'utf8'), ctx);
const { HIKAYELER, KUNYE, DAVRANISLAR } = ctx.window;
const sesli = (h) => h.sayfalar.every((s) => s.ses);
const sure = (h) => h.sayfalar.reduce((t, s) => t + (s.sesSure || 0) + 1.2, 0);
// Sesli olanlar önce, sonra yeni eklenenler
const sirali = [...HIKAYELER].sort((a, b) => (sesli(b) - sesli(a)) || String(b.eklenme).localeCompare(String(a.eklenme)));
const kucukKapak = (h) => `uygulama/${h.sayfalar[0].kucuk || h.sayfalar[0].resim}`;

const konular = DAVRANISLAR.map((d) => ({ ...d, sayi: HIKAYELER.filter((h) => (h.davranislar || []).includes(d.id)).length })).filter((d) => d.sayi);
const sesliSayi = HIKAYELER.filter(sesli).length;
const yaslar = HIKAYELER.flatMap((h) => (h.yas || '').match(/\d+/g) || []).map(Number);

const parcalar = {
  SAYILAR: [
    [HIKAYELER.length, 'hikâye'],
    [sesliSayi, 'sesli hikâye hazır'],
    [yaslar.length ? `${Math.min(...yaslar)}–${Math.max(...yaslar)}` : '', 'yaş için'],
  ].filter(([s]) => s !== '').map(([s, a]) => `<li><b>${kacis(s)}</b><span>${kacis(a)}</span></li>`).join('\n            '),

  YIGIN: sirali.slice(0, 3).map((h) => `<img src="uygulama/${kacis(h.sayfalar[0].resim)}" alt="" width="1400" height="1798">`).join('\n          '),

  FILTRELER: [`<button type="button" data-konu="" aria-pressed="true">Hepsi <small>${HIKAYELER.length}</small></button>`,
    ...konular.map((d) => `<button type="button" data-konu="${kacis(d.id)}" aria-pressed="false">${kacis(d.ad)} <small>${d.sayi}</small></button>`)].join('\n          '),

  KARTLAR: sirali.map((h) => {
    const rozet = sesli(h)
      ? `<span class="rozet sesli"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 14v-2a9 9 0 0 1 18 0v2"/><path d="M21 15a2 2 0 0 1-2 2h-1v-6h3zM3 15a2 2 0 0 0 2 2h1v-6H3z"/></svg>${dakika(sure(h))}</span>`
      : '<span class="rozet yakinda">Sesi yakında</span>';
    return `<a class="kart" href="uygulama/#/hikaye/${kacis(h.id)}" data-konular="${kacis((h.davranislar || []).join(' '))}">
            <div class="kart-kapak"><img src="${kacis(kucukKapak(h))}" alt="${kacis(h.baslik)} kapağı" loading="lazy" width="480" height="616">${rozet}</div>
            <strong>${kacis(h.baslik)}</strong>
            <small>${kacis([h.yas, ...(h.temalar || []).slice(0, 2)].filter(Boolean).join(' · '))}</small>
          </a>`;
  }).join('\n          '),

  AILE: (() => {
    const h = sirali.find((x) => x.aile?.maddeler?.length);
    if (!h) return '';
    const madde = (m) => { const e = /^([^:?.!]{3,45}):\s+(.+)$/s.exec(m); return `<li>${e ? `<b>${kacis(e[1])}</b>${kacis(e[2])}` : kacis(m)}</li>`; };
    return `<aside class="aile-ornek">
          <p class="kaynak">${kacis(h.baslik)}</p>
          <h3>${kacis(h.aile.baslik)}</h3>
          <ul>${h.aile.maddeler.map(madde).join('')}</ul>
          ${h.aile.kapanis ? `<p class="son">${kacis(h.aile.kapanis)}</p>` : ''}
        </aside>`;
  })(),

  KUNYE: `<h2>Hazırlayanlar</h2>
          ${KUNYE.ogretmenler?.length ? `<dl><dt>Özel eğitim öğretmenleri</dt><dd><ul>${KUNYE.ogretmenler.map((o) => `<li>${kacis(o)}</li>`).join('')}</ul></dd></dl>` : ''}
          ${(() => {
            const okuyanlar = [...new Set(HIKAYELER.filter(sesli).map((h) => h.sesAnlatici || KUNYE.seslendiren).filter(Boolean))];
            if (!okuyanlar.length) return KUNYE.seslendiren ? `<dl><dt>Seslendiren</dt><dd>${kacis(KUNYE.seslendiren)}</dd></dl>` : '';
            return `<dl><dt>${okuyanlar.length > 1 ? 'Seslendirenler' : 'Seslendiren'}</dt><dd><ul>${okuyanlar.map((o) => `<li>${kacis(o)}</li>`).join('')}</ul></dd></dl>`;
          })()}`,

  YIL: String(new Date().getFullYear()),

  ADRES: adres ? [
    `<link rel="canonical" href="${kacis(adres)}/">`,
    `<meta property="og:url" content="${kacis(adres)}/">`,
    `<meta property="og:image" content="${kacis(adres)}/uygulama/${kacis(sirali[0].sayfalar[0].resim)}">`,
  ].join('\n  ') : '',
};

// ---- Yayın klasörü
fs.rmSync(CIKTI, { recursive: true, force: true });
fs.mkdirSync(path.join(CIKTI, 'uygulama'), { recursive: true });
const YASAK = /(^|[\\/])(kisisel|gizli|kahraman-elle|ses-klonlama|node_modules|araclar)([\\/]|$)/;
for (const ad of UYGULAMA) {
  fs.cpSync(path.join(KOK, ad), path.join(CIKTI, 'uygulama', ad), { recursive: true, filter: (k) => !YASAK.test(path.relative(KOK, k)) });
}
// Yalnızca hikâyelerde kullanılan sayfa videoları (ham ve deneme videoları alınmaz)
for (const v of HIKAYELER.flatMap((h) => h.sayfalar.map((s) => s.video)).filter(Boolean)) {
  fs.cpSync(path.join(KOK, v), path.join(CIKTI, 'uygulama', v));
}
let sayfa = fs.readFileSync(path.join(KOK, 'site', 'index.html'), 'utf8');
for (const [ad, deger] of Object.entries(parcalar)) {
  const isaret = `<!--${ad}-->`;
  if (!sayfa.includes(isaret)) throw new Error(`site/index.html içinde ${isaret} yok`);
  sayfa = sayfa.replace(isaret, () => deger);
}
fs.writeFileSync(path.join(CIKTI, 'index.html'), sayfa);
fs.copyFileSync(path.join(KOK, 'site', 'site.css'), path.join(CIKTI, 'site.css'));
fs.writeFileSync(path.join(CIKTI, '.nojekyll'), ''); // GitHub Pages için
fs.writeFileSync(path.join(CIKTI, 'robots.txt'), `User-agent: *\nAllow: /\n${adres ? `Sitemap: ${adres}/sitemap.xml\n` : ''}`);
if (adres) fs.writeFileSync(path.join(CIKTI, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${adres}/</loc></url></urlset>\n`);

// Son güvenlik kontrolü: yayına özel bilgi girmesin
const tum = fs.readdirSync(CIKTI, { recursive: true }).map(String);
const sizan = tum.filter((f) => YASAK.test(f) || /anahtar|\.env$|ayar\.json$/i.test(f));
if (sizan.length) { fs.rmSync(CIKTI, { recursive: true, force: true }); throw new Error('Yayına girmemesi gereken dosyalar bulundu: ' + sizan.join(', ')); }
const boy = tum.reduce((t, f) => { const s = fs.statSync(path.join(CIKTI, f)); return t + (s.isFile() ? s.size : 0); }, 0);
console.log(`✔ yayin/ hazır: ${tum.length} öğe, ${(boy / 1048576).toFixed(1)} MB, ${HIKAYELER.length} hikâye (${sesliSayi} sesli)`);

// ---- İsteğe bağlı önizleme sunucusu
if (args.includes('--onizle')) {
  const PORT = Number(process.env.PORT) || 5180;
  const TIP = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.m4a': 'audio/mp4', '.mp3': 'audio/mpeg', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml' };
  http.createServer((istek, yanit) => {
    let yol = decodeURIComponent(new URL(istek.url, 'http://x').pathname);
    if (yol.endsWith('/')) yol += 'index.html';
    const dosya = path.join(CIKTI, path.normalize(yol));
    if (!dosya.startsWith(CIKTI) || !fs.existsSync(dosya) || !fs.statSync(dosya).isFile()) { yanit.writeHead(404); return yanit.end('Bulunamadı'); }
    const boyut = fs.statSync(dosya).size;
    const tip = TIP[path.extname(dosya).toLowerCase()] || 'application/octet-stream';
    const m = /^bytes=(\d*)-(\d*)$/.exec(istek.headers.range || '');
    if (m) {
      const bas = m[1] ? +m[1] : boyut - +m[2]; const son = m[1] && m[2] ? +m[2] : boyut - 1;
      yanit.writeHead(206, { 'Content-Type': tip, 'Accept-Ranges': 'bytes', 'Content-Range': `bytes ${bas}-${son}/${boyut}`, 'Content-Length': son - bas + 1 });
      return fs.createReadStream(dosya, { start: bas, end: son }).pipe(yanit);
    }
    yanit.writeHead(200, { 'Content-Type': tip, 'Accept-Ranges': 'bytes', 'Content-Length': boyut });
    fs.createReadStream(dosya).pipe(yanit);
  }).listen(PORT, () => console.log(`  Önizleme: http://localhost:${PORT}`));
}
