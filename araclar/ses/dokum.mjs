// Bir hikâye kaydını temizler, yazıya döker ve hikâyenin cümleleriyle yan yana yazar.
// Kullanım: node araclar/ses/dokum.mjs <kayıt.m4a> <hikaye-id> <çalışma-klasörü>
// Çıktı: <klasör>/temiz.wav (gürültüsü alınmış 44.1 kHz), <klasör>/t16.wav (yazıya dökme için 16 kHz),
//        <klasör>/dokum.json (konuşma parçaları + metin) ve ekrana cümle listesi.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { FF, FILTRE, cumleler, hikaye, wavOku, yaziyaDok } from './ortak.mjs';

const [, , girdi, id, klasor] = process.argv;
fs.mkdirSync(klasor, { recursive: true });
const temiz = path.join(klasor, 'temiz.wav');
const t16 = path.join(klasor, 't16.wav');
const ff = (a) => { const r = spawnSync(FF, ['-hide_banner', '-y', ...a], { encoding: 'utf8', maxBuffer: 1e9 }); if (r.status) throw new Error(r.stderr.slice(-800)); return r.stderr; };
ff(['-i', girdi, '-ac', '1', '-af', FILTRE, temiz]);
ff(['-i', temiz, '-ac', '1', '-ar', '16000', t16]);

// Konuşma parçaları: sessizliklerden bölünür, parçalar en fazla ~14 sn olacak şekilde birleştirilir
const o = ff(['-i', temiz, '-af', 'silencedetect=noise=-38dB:d=0.16', '-f', 'null', '-']);
const sessiz = [...o.matchAll(/silence_end: ([\d.]+) \| silence_duration: ([\d.]+)/g)].map((m) => [+m[1] - +m[2], +m[1]]);
const x = wavOku(t16);
const sure = x.length / 16000;
const konusma = [];
let bas = 0;
for (const [s0, s1] of [...sessiz, [sure, sure]]) { if (s0 - bas > 0.12) konusma.push([bas, s0]); bas = s1; }
const parcalar = [];
for (const k of konusma) {
  const son = parcalar[parcalar.length - 1];
  if (son && k[1] - son[0] < 14 && k[0] - son[1] < 0.7) son[1] = k[1]; else parcalar.push([...k]);
}
console.log(`## ${id}  süre ${sure.toFixed(1)} sn, ${parcalar.length} parça`);
const h = hikaye(id);
h.sayfalar.forEach((s, i) => cumleler(s).forEach((c, n) => console.log(`  ${i}.${n} ${c}`)));
console.log('## Sessizlikler (≥0.16 sn): ' + sessiz.map(([a, b]) => `${a.toFixed(2)}-${b.toFixed(2)}`).join(' '));
const sonuc = [];
for (const [a, b] of parcalar) {
  const t = await yaziyaDok(x.slice(Math.round(Math.max(0, a - 0.1) * 16000), Math.round(Math.min(sure, b + 0.1) * 16000)));
  sonuc.push({ a: +a.toFixed(2), b: +b.toFixed(2), t });
  console.log(`${a.toFixed(2)}-${b.toFixed(2)}: ${t}`);
}
fs.writeFileSync(path.join(klasor, 'dokum.json'), JSON.stringify({ sure, sessiz, parcalar: sonuc }, null, 1));
