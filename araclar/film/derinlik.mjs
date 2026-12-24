// Bir hikâyenin sayfa resimlerinden derinlik haritası çıkarır (kamera hareketinde öndekiler arkadakilerden fazla kaysın diye).
// Kullanım: node araclar/film/derinlik.mjs <hikaye-id> <çalışma-klasörü>
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { pipeline } from '@huggingface/transformers';
import { KOK, hikaye } from '../ses/ortak.mjs';

const [, , id, klasor] = process.argv;
fs.mkdirSync(klasor, { recursive: true });
const d = await pipeline('depth-estimation', 'onnx-community/depth-anything-v2-small', { dtype: 'fp32' });
for (const [i, s] of hikaye(id).sayfalar.entries()) {
  const { depth } = await d(path.join(KOK, s.resim));
  await sharp(Buffer.from(depth.data), { raw: { width: depth.width, height: depth.height, channels: 1 } }).png().toFile(path.join(klasor, `d${i}.png`));
  console.log(i, depth.width, depth.height);
}
