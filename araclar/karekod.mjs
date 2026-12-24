// Hikâye sayfalarına "3D izle" karekodu ekler.
// Kullanım:  npm run karekod                      (tüm hikâyeler)
//            npm run karekod -- minik-eller       (tek hikâye)
//            npm run karekod -- --adres https://ornek.github.io/site/
// Çıktı:  karekodlu/<hikaye-id>/sayfa-XX.jpg   (karekod eklenmiş sayfa resmi)
//         karekodlu/<hikaye-id>/karekod-XX.png (yalnız karekod, baskı için)
//         karekodlu/<hikaye-id>/karekodlar.png (tüm karekodlar tek sayfada)
import sharp from 'sharp';
import QRCode from 'qrcode';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

// Sitenin yayındaki adresi (Firebase; okul tahtasında github.io açılmıyor). Değişirse burayı ya da --adres seçeneğini kullan.
const VARSAYILAN_ADRES = 'https://iyilestiren-hikayeler.web.app/';

const arg = process.argv.slice(2);
const adresIndeks = arg.indexOf('--adres');
let ADRES = adresIndeks >= 0 ? arg[adresIndeks + 1] : VARSAYILAN_ADRES;
if (!ADRES.endsWith('/')) ADRES += '/';
const secilen = arg.filter((a, i) => !a.startsWith('--') && (adresIndeks < 0 || i !== adresIndeks + 1));

// js/hikayeler.js dosyasını oku (window.HIKAYELER)
const pencere = {};
vm.runInNewContext(fs.readFileSync('js/hikayeler.js', 'utf8'), { window: pencere });
// Yalnız 3D sahnesi hazır hikâyeler: sahnesi olmayanın karekodu boş sayfaya gider
const sahneler = fs.readFileSync('3d/sahneler.js', 'utf8');
const hikayeler = pencere.HIKAYELER.filter((h) => sahneler.includes(`'${h.id}': {`) && (!secilen.length || secilen.includes(h.id)));

const kacis = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

for (const h of hikayeler) {
  const hedef = path.join('karekodlu', h.id);
  fs.mkdirSync(hedef, { recursive: true });
  const kucukler = [];

  for (const [no, sayfa] of h.sayfalar.entries()) {
    const ad = String(no).padStart(2, '0');
    const url = `${ADRES}3d/?h=${encodeURIComponent(h.id)}&s=${no}`;
    const { width, height } = await sharp(sayfa.resim).metadata();

    // Rozet: beyaz yuvarlak köşeli kart + karekod + "3D İZLE" yazısı
    const kenar = Math.round(Math.min(width, height) * 0.2);
    const pay = Math.round(kenar * 0.08);
    const yaziH = Math.round(kenar * 0.2);
    const rw = kenar + pay * 2, rh = kenar + pay * 2 + yaziH;
    const kare = await QRCode.toBuffer(url, { width: kenar, margin: 1, errorCorrectionLevel: 'M', color: { dark: '#1d1a3b', light: '#ffffff' } });
    const rozetSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${rw}" height="${rh}">
      <rect x="0" y="0" width="${rw}" height="${rh}" rx="${pay * 2}" fill="#ffffff" stroke="#f2924a" stroke-width="${Math.max(3, pay / 2)}"/>
      <text x="${rw / 2}" y="${rh - pay * 1.2}" text-anchor="middle" font-family="Arial Rounded MT Bold, Arial, sans-serif" font-weight="bold" font-size="${Math.round(yaziH * 0.72)}" fill="#1d1a3b">${kacis('3D İZLE')}</text>
    </svg>`;
    const rozet = await sharp(Buffer.from(rozetSvg)).composite([{ input: kare, left: pay, top: pay }]).png().toBuffer();
    const bosluk = Math.round(Math.min(width, height) * 0.03);

    await sharp(sayfa.resim)
      .composite([{ input: rozet, left: width - rw - bosluk, top: height - rh - bosluk }])
      .jpeg({ quality: 88 })
      .toFile(path.join(hedef, `sayfa-${ad}.jpg`));

    const tekKare = await QRCode.toBuffer(url, { width: 600, margin: 2, errorCorrectionLevel: 'M' });
    fs.writeFileSync(path.join(hedef, `karekod-${ad}.png`), tekKare);
    kucukler.push({ no, kare: await QRCode.toBuffer(url, { width: 300, margin: 1 }) });
    console.log(`✓ ${h.id} sayfa ${no}  →  ${url}`);
  }

  // Tüm karekodlar tek sayfada (baskı için)
  const sutun = 4, hucreW = 340, hucreH = 380, satir = Math.ceil(kucukler.length / sutun);
  const etiketler = kucukler.map((k, i) =>
    `<text x="${(i % sutun) * hucreW + hucreW / 2}" y="${70 + Math.floor(i / sutun) * hucreH + 340}" text-anchor="middle" font-family="Arial" font-size="24" font-weight="bold" fill="#1d1a3b">${k.no === 0 ? 'Kapak' : 'Sahne ' + k.no}</text>`).join('');
  const sayfaSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${sutun * hucreW}" height="${satir * hucreH + 80}">
    <rect width="100%" height="100%" fill="#ffffff"/>
    <text x="${(sutun * hucreW) / 2}" y="48" text-anchor="middle" font-family="Arial" font-size="32" font-weight="bold" fill="#1d1a3b">${kacis(h.baslik)} · 3D</text>${etiketler}</svg>`;
  await sharp(Buffer.from(sayfaSvg))
    .composite(kucukler.map((k, i) => ({ input: k.kare, left: (i % sutun) * hucreW + 20, top: 70 + Math.floor(i / sutun) * hucreH })))
    .png()
    .toFile(path.join(hedef, 'karekodlar.png'));
  console.log(`✓ ${hedef}${path.sep}karekodlar.png`);
}
