// Elle (ücretsiz sohbetlerde) üretilen 3D kahraman resimlerini uygulamaya yerleştirir.
// Kullanım: npm run kahraman-yerlestir -- <kahraman-kodu> [klasör]
//   Kahraman kodu: uygulamada Ayarlar → "Kahraman sen ol" kartında yazar.
//   Klasör (varsayılan kahraman-elle\hazir): karakter.png + <hikaye>-sayfa-NN.png/jpg/webp
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';

const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [kod, klasorArg] = process.argv.slice(2);
if (!/^[a-f0-9]{16,40}$/.test(kod || '')) {
  console.error('Kahraman kodu eksik ya da hatalı. Uygulamada Ayarlar → "Kahraman sen ol" kartındaki kodu yazın:');
  console.error('  npm run kahraman-yerlestir -- KOD');
  process.exit(1);
}
const klasor = path.resolve(KOK, klasorArg || 'kahraman-elle/hazir');
if (!fs.existsSync(klasor)) { console.error('Klasör bulunamadı: ' + klasor); process.exit(1); }

const c = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(KOK, 'js/hikayeler.js'), 'utf8'), c);
const hikayeler = c.window.HIKAYELER;
const hedef = path.join(KOK, 'kisisel', kod);

let yerlesen = 0;
const atlanan = [];
for (const dosya of fs.readdirSync(klasor)) {
  if (!/\.(png|jpe?g|webp)$/i.test(dosya)) continue;
  const kaynak = path.join(klasor, dosya);
  const ad = dosya.replace(/\.[^.]+$/, '').toLocaleLowerCase('tr');
  if (ad === 'karakter') {
    fs.mkdirSync(hedef, { recursive: true });
    await sharp(kaynak).rotate().resize({ width: 900, withoutEnlargement: true }).jpeg({ quality: 86 }).toFile(path.join(hedef, 'karakter.jpg'));
    console.log('✔ karakter');
    continue;
  }
  const m = /^(.+?)[-_ ]+sayfa[-_ ]*(\d+)/.exec(ad);
  const h = m && hikayeler.find((x) => x.id === m[1]);
  const i = m ? Number(m[2]) : -1;
  if (!h || !h.sayfalar[i]?.resim) { atlanan.push(dosya); continue; }
  const asil = await sharp(path.join(KOK, h.sayfalar[i].resim)).metadata();
  const isim = `sayfa-${String(i).padStart(2, '0')}.jpg`;
  fs.mkdirSync(path.join(hedef, h.id, 'kucuk'), { recursive: true });
  // Asıl resimle aynı en-boy oranına getir ki uygulamadaki yerleşim bozulmasın
  await sharp(kaynak).rotate().resize(1400, Math.round(1400 * asil.height / asil.width), { fit: 'cover' }).jpeg({ quality: 84, mozjpeg: true }).toFile(path.join(hedef, h.id, isim));
  await sharp(kaynak).rotate().resize(480, Math.round(480 * asil.height / asil.width), { fit: 'cover' }).jpeg({ quality: 76, mozjpeg: true }).toFile(path.join(hedef, h.id, 'kucuk', isim));
  yerlesen++;
  console.log(`✔ ${h.baslik} – ${i === 0 ? 'kapak' : 'sayfa ' + i}`);
}

// Uygulama yeni resimleri hemen görsün (önbellek sürümü)
const durumKlasoru = path.join(KOK, 'gizli', 'profiller', kod);
fs.mkdirSync(durumKlasoru, { recursive: true });
let d = {};
try { d = JSON.parse(fs.readFileSync(path.join(durumKlasoru, 'durum.json'), 'utf8')); } catch {}
fs.writeFileSync(path.join(durumKlasoru, 'durum.json'), JSON.stringify({ ...d, elle: true, hata: null, surum: Date.now() }));

const toplam = hikayeler.reduce((t, h) => t + h.sayfalar.filter((s) => s.resim).length, 0);
const mevcut = hikayeler.reduce((t, h) => t + h.sayfalar.filter((s, i) => s.resim && fs.existsSync(path.join(hedef, h.id, `sayfa-${String(i).padStart(2, '0')}.jpg`))).length, 0);
console.log(`\n${yerlesen} sayfa yerleştirildi. Kahramanlı sayfa: ${mevcut}/${toplam}. Uygulamayı yenileyince görünür.`);
if (atlanan.length) console.log('Adı tanınmadığı için atlananlar (ör. sihirli-eller-sayfa-03.png olmalı): ' + atlanan.join(', '));
