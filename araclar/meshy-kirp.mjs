// Meshy'ye yüklenecek karakter görsellerini sayfa resimlerinden kırpar.
// Kullanım: node araclar/meshy-kirp.mjs
// Koordinatlar küçük önizleme (480 px genişlik) ölçeğindedir.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const KAYNAK = 'hikayeler/minik-eller/';
const HEDEF = 'meshy/minik-eller/';
mkdirSync(HEDEF, { recursive: true });

const KIRPMALAR = [
  { ad: 'yusufi', sayfa: '00', x: 55, y: 250, g: 185, y2: 330 },
  { ad: 'ozi', sayfa: '00', x: 228, y: 268, g: 190, y2: 312 },
  { ad: 'anne', sayfa: '04', x: 240, y: 45, g: 175, y2: 225 },
  { ad: 'ayicik', sayfa: '08', x: 170, y: 118, g: 120, y2: 152 },
  { ad: 'yildiz', sayfa: '09', x: 250, y: 50, g: 85, y2: 80 },
];

for (const k of KIRPMALAR) {
  const dosya = `${KAYNAK}sayfa-${k.sayfa}.jpg`;
  const { width, height } = await sharp(dosya).metadata();
  const o = width / 480;
  const left = Math.round(k.x * o), top = Math.round(k.y * o);
  const w = Math.min(Math.round(k.g * o), width - left);
  const h = Math.min(Math.round(k.y2 * o), height - top);
  // Kare tuval üzerine beyaz kenar boşluğuyla yerleştir (Meshy kare görselleri sever)
  const kenar = Math.round(Math.max(w, h) * 1.1);
  const parca = await sharp(dosya).extract({ left, top, width: w, height: h }).toBuffer();
  await sharp({ create: { width: kenar, height: kenar, channels: 3, background: '#ffffff' } })
    .composite([{ input: parca, gravity: 'center' }])
    .png()
    .toFile(`${HEDEF}${k.ad}.png`);
  console.log('✓', k.ad);
}
