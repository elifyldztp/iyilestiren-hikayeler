// Temizlenmiş kaydı sayfalara böler, hatalı yerleri keser ve hikâyenin ses alanlarını doldurur.
// Kullanım: node araclar/ses/isle.mjs <ayar.json>
// ayar.json:
// {
//   "id": "mavi-kus",
//   "klasor": "<dokum.mjs çalışma klasörü>",      // içinde temiz.wav olmalı
//   "hatalar": [[3.2, 5.7]],                        // kaydın kesilip atılacak aralıkları (sn)
//   "sayfalar": [[0.95, 5.95, 12.07], ...],         // her sayfa: cümle başlangıçları (okunmayan cümle: null), en sonda sayfanın bittiği an
//   "anlatici": "Elif YILDIZTEPE"                   // isteğe bağlı: varsayılan seslendirenden farklıysa
// }
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { FF, KOK, VERI, cumleler } from './ortak.mjs';

const ayar = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
const ONCE = 0.3; // sayfanın ilk cümlesinden önce bırakılan sessizlik
const SONRA = 0.5; // sayfanın son sözünden sonra bırakılan sessizlik
const temiz = path.join(ayar.klasor, 'temiz.wav');
const hatalar = (ayar.hatalar || []).map(([a, b]) => [a, b]).sort((p, q) => p[0] - q[0]);

const metin = fs.readFileSync(VERI, 'utf8');
const bas = metin.indexOf(`  {\n    "id": "${ayar.id}",`);
if (bas < 0) throw new Error(`${ayar.id} hikayeler.js içinde bulunamadı`);
const son = metin.indexOf('\n  }', bas) + 4;
const h = JSON.parse(metin.slice(bas, son));
if (h.sayfalar.length !== ayar.sayfalar.length) throw new Error(`Sayfa sayısı tutmuyor: hikâyede ${h.sayfalar.length}, ayarda ${ayar.sayfalar.length}`);

// Ses düzeyi: diğer hikâyelerle aynı duyulsun diye okunan kısmın tamamı yaklaşık -20 LUFS'a getirilir
const HEDEF = -20;
const ilkAn = ayar.sayfalar[0].find((t) => t != null);
const olcum = spawnSync(FF, ['-hide_banner', '-ss', String(ilkAn), '-to', String(ayar.sayfalar.at(-1).at(-1)), '-i', temiz, '-af', 'ebur128', '-f', 'null', '-'], { encoding: 'utf8' });
const olculen = +olcum.stderr.match(/Integrated loudness:\s+I:\s+(-?[\d.]+) LUFS/)[1];
const kazanc = Math.max(-6, Math.min(12, HEDEF - olculen));
console.log(`Ölçülen ${olculen} LUFS, kazanç ${kazanc.toFixed(1)} dB`);
const duzey = Math.abs(kazanc) < 0.5 ? '' : `,volume=${kazanc.toFixed(2)}dB,alimiter=limit=0.89:level=false`;

const klasor = path.join(KOK, 'hikayeler', ayar.id, 'ses');
fs.mkdirSync(klasor, { recursive: true });

ayar.sayfalar.forEach((z, i) => {
  const cumle = cumleler(h.sayfalar[i]);
  const zamanlar = z.slice(0, -1);
  if (zamanlar.length !== cumle.length) throw new Error(`Sayfa ${i}: ${cumle.length} cümle var, ${zamanlar.length} zaman verildi`);
  const ilk = zamanlar.find((t) => t != null);
  const onceki = i ? ayar.sayfalar[i - 1].at(-1) : 0;
  const sonraki = ayar.sayfalar[i + 1]?.find((t) => t != null) ?? Infinity;
  const a = Math.max(ilk - ONCE, onceki + 0.05, 0);
  const b = Math.min(z.at(-1) + SONRA, sonraki - 0.1);

  // Sayfanın içinde kalan hatalar çıkarılır, geriye kalan parçalar birleştirilir
  const parcalar = [];
  let t = a;
  for (const [c, d] of hatalar) {
    if (d <= a || c >= b) continue;
    if (c > t) parcalar.push([t, c]);
    t = Math.max(t, d);
  }
  if (t < b) parcalar.push([t, b]);
  const kayma = (x) => { // kaynaktaki x anının sayfa sesindeki karşılığı
    let s = 0;
    for (const [p, q] of parcalar) { if (x <= q) return s + Math.max(0, x - p); s += q - p; }
    return s;
  };
  const sure = parcalar.reduce((s, [p, q]) => s + q - p, 0);
  const suz = parcalar.map(([p, q], n) => `[0:a]atrim=${p.toFixed(3)}:${q.toFixed(3)},asetpts=PTS-STARTPTS[p${n}]`);
  const fc = `${suz.join(';')};${parcalar.map((_, n) => `[p${n}]`).join('')}concat=n=${parcalar.length}:v=0:a=1${duzey},afade=t=in:d=0.04,afade=t=out:st=${(sure - 0.08).toFixed(3)}:d=0.08[c]`;
  const dosya = `sayfa-${String(i).padStart(2, '0')}.m4a`;
  const r = spawnSync(FF, ['-hide_banner', '-y', '-i', temiz, '-filter_complex', fc, '-map', '[c]', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', path.join(klasor, dosya)], { encoding: 'utf8' });
  if (r.status) throw new Error(r.stderr.slice(-1000));

  const s = h.sayfalar[i];
  s.ses = `hikayeler/${ayar.id}/ses/${dosya}`;
  s.sesZaman = zamanlar.map((x) => (x == null ? null : +kayma(x).toFixed(2)));
  s.sesSure = +sure.toFixed(2);
  console.log(`${dosya}  ${sure.toFixed(2)} sn  ${JSON.stringify(s.sesZaman)}`);
});

if (ayar.anlatici) h.sesAnlatici = ayar.anlatici;
else delete h.sesAnlatici;
const yeni = JSON.stringify(h, null, 2).split('\n').map((l) => '  ' + l).join('\n');
fs.writeFileSync(VERI, metin.slice(0, bas) + yeni + metin.slice(son));
console.log(`${ayar.id}: ${h.sayfalar.length} sayfa yazıldı.`);
