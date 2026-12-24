// Gemini'de canlandırılacak sahnelerin başlangıç resimlerini hazırlar: filmler/gemini/<id>/girdi/NN.jpg
// Kullanım: node araclar/film/gemini-girdi.mjs <hikaye-id>
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { FF, KOK, hikaye } from '../ses/ortak.mjs';

const id = process.argv[2], h = hikaye(id);
const { sahneler } = (await import(`./sahneler/${id}-gemini.mjs`)).default;
const kok = path.join(KOK, 'filmler', 'gemini', id), girdi = path.join(kok, 'girdi');
fs.mkdirSync(girdi, { recursive: true });
const baslangic = (no) => h.sayfalar.slice(0, no).reduce((t, s) => t + Math.ceil((0.5 + s.sesSure + 0.7) * 24) / 24, 0);
const kucuk = [];
for (const s of sahneler) {
  const cikti = path.join(girdi, `${s.no}.jpg`);
  let r;
  if (s.kare != null) { // canlandir.mjs filminden kare (ör. gölgesiz duvar, sönük fener)
    const x = spawnSync(FF, ['-v', 'error', '-ss', String(baslangic(s.sayfa) + 0.5 + s.kare), '-i', path.join(KOK, 'filmler', `${id}.mp4`), '-frames:v', '1', '-f', 'image2pipe', '-c:v', 'png', '-'], { maxBuffer: 1e8 });
    r = sharp(x.stdout);
  } else {
    r = sharp(path.join(KOK, h.sayfalar[s.sayfa].resim));
    if (s.kes) { const [left, top, width] = s.kes; r = r.extract({ left, top, width, height: Math.round(width * 9 / 16) }); }
  }
  await r.resize(1920, 1080, { fit: 'cover', kernel: 'lanczos3' }).jpeg({ quality: 93 }).toFile(cikti);
  kucuk.push({ input: await sharp(cikti).resize(476, 268).composite([{ input: Buffer.from(`<svg width="476" height="268"><text x="8" y="44" font-size="44" fill="#ff0" stroke="#000">${s.no}</text></svg>`) }]).toBuffer(), left: ((kucuk.length) % 4) * 480, top: Math.floor(kucuk.length / 4) * 272 });
}
await sharp({ create: { width: 1920, height: Math.ceil(kucuk.length / 4) * 272, channels: 3, background: '#000' } }).composite(kucuk).jpeg({ quality: 85 }).toFile(path.join(kok, 'girdi-tablo.jpg'));
