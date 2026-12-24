// Bir hikâyenin sayfa seslerini denetler: ses düzeyi (LUFS), süre ve yazıya dökülmüş hâli.
// Kullanım: node araclar/ses/kontrol.mjs <hikaye-id> [--yazi]
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { FF, KOK, cumleler, hikaye, yaziyaDok } from './ortak.mjs';

const [, , id, ...sec] = process.argv;
const h = hikaye(id);
for (const [i, s] of h.sayfalar.entries()) {
  const yol = path.join(KOK, s.ses);
  const r = spawnSync(FF, ['-hide_banner', '-i', yol, '-af', 'ebur128', '-f', 'null', '-'], { encoding: 'utf8' });
  const lufs = r.stderr.match(/Integrated loudness:\s+I:\s+(-?[\d.]+) LUFS/)?.[1];
  const sorun = cumleler(s).length !== s.sesZaman.length ? '  !! cümle/zaman sayısı tutmuyor' : '';
  let satir = `${i}: ${lufs} LUFS, ${s.sesSure} sn${sorun}`;
  if (sec.includes('--yazi')) {
    const w = spawnSync(FF, ['-hide_banner', '-i', yol, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], { maxBuffer: 1e9 });
    const b = w.stdout;
    const x = new Float32Array(b.buffer.slice(b.byteOffset, b.byteOffset + b.length));
    for (let p = 0; p < x.length; p += 22 * 16000) satir += `\n   ${await yaziyaDok(x.slice(Math.max(0, p - 8000), p + 22 * 16000))}`;
  }
  console.log(satir);
}
