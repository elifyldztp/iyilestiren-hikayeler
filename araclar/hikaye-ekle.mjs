// Bir PDF hikaye kitabını "İyileştiren Hikayeler" uygulamasına ekler.
// Kullanım:  npm run hikaye-ekle -- "C:\yol\Hikayem.pdf" [--id kisa-ad] [--baslik "Başlık"] [--davranis tirnak-yeme] [--kuru]
//   --davranis : hikâyenin hangi davranış için olduğu (js/hikayeler.js > DAVRANISLAR); virgülle birden fazla yazılabilir.
//   --resim-yenile : hikâye zaten ekliyse metne dokunmadan yalnızca görsellerini PDF'ten yeniden üretir (--id ile).
//   --kuru : hiçbir şey yazmaz, sadece çıkacak hikaye kaydını gösterir.
import { getDocument, OPS } from 'pdfjs-dist/legacy/build/pdf.mjs';
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VERI = path.join(KOK, 'js', 'hikayeler.js');
const ISARET = '// <<YENI-HIKAYE>>';

const args = process.argv.slice(2);
const opt = (ad) => { const i = args.indexOf(ad); return i >= 0 ? args[i + 1] : undefined; };
const kuru = args.includes('--kuru');
const resimYenile = args.includes('--resim-yenile');
// Bütün hikâyelerin görselleri aynı ölçüde kaydedilir: [genişlik, yükseklik]
const OLCU = { kapak: [1400, 1798], sayfa: [1400, 788], kucukKapak: [480, 616], kucukSayfa: [480, 270] };
const pdfYolu = args.find((a, i) => !a.startsWith('--') && !['--id', '--baslik', '--davranis'].includes(args[i - 1]));
if (!pdfYolu || !fs.existsSync(pdfYolu)) {
  console.error('PDF bulunamadı. Kullanım: npm run hikaye-ekle -- "Hikayem.pdf" [--id kisa-ad] [--baslik "Başlık"]');
  process.exit(1);
}

const slug = (s) => s.toLocaleLowerCase('tr')
  .replace(/ç/g, 'c').replace(/ğ/g, 'g').replace(/ı/g, 'i').replace(/ö/g, 'o').replace(/ş/g, 's').replace(/ü/g, 'u')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40);

const SAYFA_BASLIGI = /\s*Sayfa\s+\d+\s*\/\s*\d+\s*$/i;
const SERI_ADI = /^OKUL ÖNCESİ .*HİKÂYELERİ$/;
const AILE_BASLIGI = /^Aileler ve Eğitimciler İçin/;

// Sayfadaki "Aileler ve Eğitimciler İçin…" kutusunu hikâye metninden ayırır.
// Kutunun yazısı hikâyeninkinden küçüktür; kutudan sonra yine büyük puntoyla gelen satırlar kapanış sözüdür.
function aileKutusu(satirlar) {
  const b = satirlar.findIndex((x) => AILE_BASLIGI.test(x.s.trim()));
  if (b < 0) return { satirlar, aile: null };
  const aile = { baslik: satirlar[b].s.trim(), maddeler: [], kapanis: '' };
  let oncekiY = null;
  for (const { s, boy, y } of satirlar.slice(b + 1)) {
    if (!s.trim()) continue;
    if (boy > 11.2) { aile.kapanis = (aile.kapanis + ' ' + s.trim()).trim(); continue; }
    if (oncekiY === null || oncekiY - y > 17) aile.maddeler.push(s.trim());
    else aile.maddeler[aile.maddeler.length - 1] += ' ' + s.trim();
    oncekiY = y;
  }
  return { satirlar: satirlar.slice(0, b), aile };
}

// PDF satırlarını paragraflara çevirir: diyalog (—) ve tırnakla başlayan satırlar yeni paragraf açar,
// cümle sonu ile biten satırdan sonra büyük harfle başlayan satır da yeni paragraf sayılır.
function paragraflar(satirlar) {
  const out = [];
  for (const ham of satirlar) {
    const s = ham.trim();
    if (!s) continue;
    const onceki = out[out.length - 1];
    const yeni = !onceki || /^[—–“"]/.test(s) ||
      (/[.!?…”"]$/.test(onceki) && /^[A-ZÇĞİÖŞÜ]/.test(s));
    if (yeni) out.push(s); else out[out.length - 1] = onceki + ' ' + s;
  }
  return out;
}

const doc = await getDocument({ data: new Uint8Array(fs.readFileSync(pdfYolu)) }).promise;
const sayfalar = [];
let baslik = opt('--baslik');
let aile = null;

for (let i = 1; i <= doc.numPages; i++) {
  const p = await doc.getPage(i);
  const tc = await p.getTextContent();
  const bilgili = [];
  let satir = { s: '', boy: 0, y: 0 };
  for (const it of tc.items) {
    if (it.str.trim() && !satir.s.trim()) { satir.boy = it.transform[3]; satir.y = it.transform[5]; }
    satir.s += it.str;
    if (it.hasEOL) { bilgili.push(satir); satir = { s: '', boy: 0, y: 0 }; }
  }
  bilgili.push(satir);
  const kutu = aileKutusu(bilgili);
  if (kutu.aile) aile = kutu.aile;
  const satirlar = kutu.satirlar.map((x) => x.s);
  const ilk = satirlar.findIndex((s) => s.trim());
  if (ilk >= 0 && SAYFA_BASLIGI.test(satirlar[ilk])) {
    if (!baslik) baslik = satirlar[ilk].replace(SAYFA_BASLIGI, '').trim();
    satirlar.splice(ilk, 1);
  }

  const ops = await p.getOperatorList();
  let resim = null;
  for (let k = 0; k < ops.fnArray.length; k++) {
    if (ops.fnArray[k] !== OPS.paintImageXObject) continue;
    const ad = ops.argsArray[k][0];
    const img = await new Promise((r) => (ad.startsWith('g_') ? p.commonObjs : p.objs).get(ad, r));
    if (img?.data && (!resim || img.width * img.height > resim.width * resim.height)) resim = img;
  }
  sayfalar.push({ satirlar, paragraflar: paragraflar(satirlar), resim });
}

if (!baslik) baslik = path.basename(pdfYolu, '.pdf').replace(/\s*-\s*Hikaye Kitab[ıi]\s*$/i, '').trim();
const id = opt('--id') || slug(baslik);
// Kapakta seri adı ve başlık zaten ayrıca gösterildiği için alt başlıktan çıkarılır
if (sayfalar[0]) {
  sayfalar[0].paragraflar = paragraflar(sayfalar[0].satirlar.filter((s) => !SERI_ADI.test(s.trim()) && s.trim() !== baslik));
}
const kapakMetni = sayfalar[0]?.paragraflar.join(' ') || '';
const klasor = path.join(KOK, 'hikayeler', id);

const kayit = {
  id,
  baslik,
  altBaslik: kapakMetni,
  aciklama: '',
  mesaj: '',
  temalar: [],
  davranislar: (opt('--davranis') || '').split(',').map((x) => x.trim()).filter(Boolean),
  yas: '',
  eklenme: new Date().toISOString().slice(0, 10),
  ...(aile ? { aile } : {}),
  sayfalar: sayfalar.map((s, i) => {
    const ad = `sayfa-${String(i).padStart(2, '0')}.jpg`;
    return {
      resim: s.resim ? `hikayeler/${id}/${ad}` : null,
      kucuk: s.resim ? `hikayeler/${id}/kucuk/${ad}` : null,
      // Kapak sayfası, başlığı ve alt başlığı seslendirir.
      metin: i === 0 ? [baslik + '.', ...s.paragraflar] : s.paragraflar,
    };
  }),
};

if (kuru) { console.log(JSON.stringify(kayit, null, 2)); process.exit(0); }

const veri = fs.readFileSync(VERI, 'utf8');
const ekli = new RegExp(`"id":\\s*"${id}"`).test(veri);
if (resimYenile && !ekli) {
  console.error(`"${id}" kimlikli bir hikaye yok. --resim-yenile yalnızca eklenmiş hikâyelerde kullanılır.`);
  process.exit(1);
}
if (ekli && !resimYenile) {
  console.error(`"${id}" kimlikli bir hikaye zaten var. Başka bir --id ver ya da önce js/hikayeler.js içinden sil.`);
  process.exit(1);
}

fs.mkdirSync(path.join(klasor, 'kucuk'), { recursive: true });
for (let i = 0; i < sayfalar.length; i++) {
  const r = sayfalar[i].resim;
  if (!r) continue;
  const ad = `sayfa-${String(i).padStart(2, '0')}.jpg`;
  const kanal = Math.round(r.data.length / (r.width * r.height));
  const kaynak = () => sharp(Buffer.from(r.data), { raw: { width: r.width, height: r.height, channels: kanal } });
  const boyutla = ([width, height]) => kaynak().resize({ width, height, fit: 'cover', kernel: 'lanczos3' });
  await boyutla(i === 0 ? OLCU.kapak : OLCU.sayfa).jpeg({ quality: 82, mozjpeg: true }).toFile(path.join(klasor, ad));
  await boyutla(i === 0 ? OLCU.kucukKapak : OLCU.kucukSayfa).jpeg({ quality: 76, mozjpeg: true }).toFile(path.join(klasor, 'kucuk', ad));
}

if (resimYenile) { console.log(`✔ "${baslik}" görselleri yenilendi (${sayfalar.length})`); process.exit(0); }

const girinti = JSON.stringify(kayit, null, 2).split('\n').map((l) => '  ' + l).join('\n');
fs.writeFileSync(VERI, veri.replace(ISARET, `${girinti.trimStart()},\n  ${ISARET}`));

console.log(`✔ "${baslik}" eklendi (${sayfalar.length} sayfa) → hikayeler/${id}/`);
console.log('  js/hikayeler.js içinde açıklama, mesaj, temalar, davranışlar ve yaş alanlarını doldurmayı unutma.');
