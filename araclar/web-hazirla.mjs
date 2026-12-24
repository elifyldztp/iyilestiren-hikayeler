// Akıllı tahta adresi (Firebase, iyilestiren-hikayeler.web.app) için yayın klasörünü hazırlar: yayin-web/public
// Yalnızca uygulamanın kullandığı dosyalar tek tek seçilip kopyalanır; gizli/, kisisel/ vb. hiç okunmaz.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const UST = path.join(KOK, 'yayin-web');
const D = path.join(UST, 'public');
fs.rmSync(D, { recursive: true, force: true });
const kopya = (ad) => fs.cpSync(path.join(KOK, ad), path.join(D, ad), { recursive: true });

const ctx = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(KOK, 'js', 'hikayeler.js'), 'utf8'), ctx);
const medya = new Set(ctx.window.HIKAYELER.flatMap((h) => h.sayfalar.flatMap((s) => [s.resim, s.kucuk, s.ses, s.video])).filter(Boolean));
['index.html', 'manifest.webmanifest', 'css/stil.css', 'js/hikayeler.js', 'js/uygulama.js', 'ikonlar', '3d', 'modeller', ...medya].forEach(kopya);

// Ücretsiz Firebase'de günlük indirme sınırı var: tüm hikâyeler ilk açılışta değil, dinlendikçe saklanır
const sw = fs.readFileSync(path.join(KOK, 'sw.js'), 'utf8');
const satir = '    await Promise.all((await hikayeDosyalari()).map((d) => c.add(d).catch(() => {})));\n';
if (!sw.includes(satir)) throw new Error('sw.js değişmiş, web-hazirla.mjs güncellenmeli');
fs.writeFileSync(path.join(D, 'sw.js'), sw.replace(satir, ''));

fs.writeFileSync(path.join(UST, 'firebase.json'), JSON.stringify({
  hosting: {
    public: 'public',
    headers: [
      { source: '**/*.@(mp4|jpg|png|m4a|glb)', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }] },
      { source: '**/*.@(html|js|css)', headers: [{ key: 'Cache-Control', value: 'no-cache' }] },
    ],
  },
}, null, 2));
const tum = fs.readdirSync(D, { recursive: true }).map(String).filter((f) => fs.statSync(path.join(D, f)).isFile());
const kotu = tum.filter((f) => /gizli|kisisel|kahraman-elle|ses-klonlama|anahtar|-ham\.|GUNLUGU/i.test(f));
if (kotu.length) { fs.rmSync(D, { recursive: true, force: true }); throw new Error('Yayına girmemesi gereken dosya: ' + kotu.join(', ')); }
console.log(`✔ ${tum.length} dosya, ${(tum.reduce((t, f) => t + fs.statSync(path.join(D, f)).size, 0) / 1048576).toFixed(0)} MB → ${D}`);
