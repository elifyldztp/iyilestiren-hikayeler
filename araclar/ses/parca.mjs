// Kaydın seçilen aralıklarını yazıya döker ve içlerindeki ince sessizlikleri listeler.
// Kullanım: node araclar/ses/parca.mjs <çalışma-klasörü> 12.5-18.2 40-44 ...
//   a-b       : aralığı yazıya döker
//   a-b~c-d   : a-b aralığından c-d kesilmiş hâlini yazıya döker (kesim denemesi)
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { FF, wavOku, yaziyaDok } from './ortak.mjs';

const [, , klasor, ...araliklar] = process.argv;
const x = wavOku(path.join(klasor, 't16.wav'));
const dilim = (a, b) => x.slice(Math.round(a * 16000), Math.round(b * 16000));
for (const ar of araliklar) {
  const [ana, kes] = ar.split('~');
  const [a, b] = ana.split('-').map(Number);
  let v = dilim(a, b);
  if (kes) {
    const [c, d] = kes.split('-').map(Number);
    v = Float32Array.from([...dilim(a, c), ...dilim(d, b)]);
  }
  const r = spawnSync(FF, ['-hide_banner', '-ss', String(a), '-to', String(b), '-i', path.join(klasor, 'temiz.wav'), '-af', 'silencedetect=noise=-36dB:d=0.07', '-f', 'null', '-'], { encoding: 'utf8' });
  const ince = [...r.stderr.matchAll(/silence_end: ([\d.]+) \| silence_duration: ([\d.]+)/g)].map((m) => `${(a + +m[1] - +m[2]).toFixed(2)}-${(a + +m[1]).toFixed(2)}`).join(' ');
  console.log(`${ar}: ${await yaziyaDok(v)}\n   sessiz: ${ince}`);
}
