// Gemini sahnelerini hikâyenin sesiyle tek filmde birleştirir: filmler/<id>-gemini.mp4
// Kullanım: node araclar/film/gemini-birlestir.mjs <hikaye-id> [--sure]
// Eksik sahnede başlangıç resmi yavaş yakınlaşmayla kullanılır ve listelenir.
import { spawnSync, spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import sharp from 'sharp';
import { FF, KOK, hikaye } from '../ses/ortak.mjs';

const id = process.argv[2], h = hikaye(id);
const { sahneler } = (await import(`./sahneler/${id}-gemini.mjs`)).default;
const kok = path.join(KOK, 'filmler', 'gemini', id);
const ON = 0.5, ARKA = 0.7, GECIS = 0.4, FPS = 24, W = 1280, H = 720;
const gec = path.join(os.tmpdir(), `gemini-film-${id}`);
fs.mkdirSync(gec, { recursive: true });
const kos = (a) => new Promise((ok, hata) => {
  const p = spawn(FF, ['-v', 'error', '-y', ...a]); let e = '';
  p.stderr.on('data', (d) => (e += d)); p.on('close', (k) => (k ? hata(new Error(e)) : ok()));
});
const sure = (f) => {
  const m = /Duration: (\d+):(\d+):([\d.]+)/.exec(spawnSync(FF, ['-hide_banner', '-i', f], { encoding: 'utf8' }).stderr);
  return +m[1] * 3600 + +m[2] * 60 + +m[3];
};

// Zaman çizelgesi
let t = 0; const parca = [], sayfaBas = [];
h.sayfalar.forEach((s, i) => {
  sayfaBas.push(t);
  const top = ON + s.sesSure + ARKA, sn = sahneler.filter((x) => x.sayfa === i);
  sn.forEach((x, k) => {
    const a = k ? ON + x.bas : 0, b = k < sn.length - 1 ? ON + sn[k + 1].bas : top;
    if (!k && x.bas > 0) { // sayfa başlığı: aynı resimden başlık kartı
      parca.push({ no: 'baslik', resim: x.no, bas: t, sure: ON + x.bas });
      parca.push({ no: x.no, bas: t + ON + x.bas, sure: b - ON - x.bas, x });
    } else parca.push({ no: x.no, bas: t + a, sure: b - a, x });
  });
  t += top;
});
const toplam = t, eksik = [];
for (const p of parca) {
  p.dosya = path.join(kok, `${p.no}.mp4`);
  p.var = fs.existsSync(p.dosya);
  if (!p.var && p.no !== 'baslik') eksik.push(p.no);
  p.gerek = p.sure + (p === parca.at(-1) ? 0 : GECIS);
  p.oran = p.var ? Math.max(1, (p.gerek + 0.05) / sure(p.dosya)) : 1;
}
console.log(parca.map((p) => `${p.no} ${p.bas.toFixed(1)} sure ${p.sure.toFixed(1)}${p.oran > 1 ? ` x${p.oran.toFixed(2)}` : ''}`).join('\n'), `\ntoplam ${toplam.toFixed(1)} eksik: ${eksik.join(',') || 'yok'}`);
if (process.argv.includes('--sure')) process.exit(0);

// Başlık katmanı
const kac = (s) => s.replace(/&/g, '&amp;');
await sharp(Buffer.from(`<svg width="${W}" height="${H}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0.55" stop-color="#1a1030" stop-opacity="0"/><stop offset="1" stop-color="#1a1030" stop-opacity="0.85"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><text x="50%" y="650" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="54" fill="#fff4d6">${kac(h.baslik)}</text></svg>`)).png().toFile(path.join(gec, 'baslik.png'));

// Parçaları tek boya getir (4'er 4'er)
const isler = parca.map((p, i) => async () => {
  const kaynak = p.var ? p.dosya : path.join(kok, 'girdi', `${p.resim ?? p.no}.jpg`);
  p.ara = path.join(gec, `${p.no}-${p.gerek.toFixed(3)}-${Math.round(fs.statSync(kaynak).mtimeMs)}.mp4`);
  if (fs.existsSync(p.ara)) return; // önbellek
  const kod = ['-r', String(FPS), '-t', p.gerek.toFixed(3), '-an', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '15', '-pix_fmt', 'yuv420p', p.ara + '.tmp.mp4'];
  if (p.var) {
    const yavas = p.oran > 1.01 ? `setpts=${p.oran.toFixed(4)}*PTS,minterpolate=fps=${FPS}:mi_mode=mci:mc_mode=aobmc:vsbmc=1,` : '';
    await kos(['-i', p.dosya, '-vf', `${yavas}scale=${W}:${H},fps=${FPS},tpad=stop_mode=clone:stop_duration=1,setsar=1`, ...kod]);
  } else {
    const resim = path.join(kok, 'girdi', `${p.resim ?? p.no}.jpg`);
    if (p.no === 'baslik') await kos(['-loop', '1', '-r', String(FPS), '-i', resim, '-loop', '1', '-r', String(FPS), '-i', path.join(gec, 'baslik.png'), '-filter_complex', `[0]scale=${W}:${H},setsar=1[a];[1]format=rgba,fade=in:st=0.3:d=0.8:alpha=1[b];[a][b]overlay,format=yuv420p`, ...kod]);
    else await kos(['-loop', '1', '-r', String(FPS), '-i', resim, '-vf', `scale=3840:2160,zoompan=z='1+0.0004*on':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d=1:s=${W}x${H}:fps=${FPS},setsar=1`, ...kod]);
  }
  fs.renameSync(p.ara + '.tmp.mp4', p.ara);
});
await Promise.all([0, 1, 2, 3].map(async () => { while (isler.length) await isler.shift()(); }));

// Görüntü: yumuşak geçişler. Ses: anlatım + sahnelerin kısık ortam sesi
const g = [], f = [];
parca.forEach((p) => g.push('-i', p.ara));
let son = '0:v';
parca.slice(1).forEach((p, i) => { f.push(`[${son}][${i + 1}:v]xfade=transition=fade:duration=${GECIS}:offset=${p.bas.toFixed(3)}[v${i}]`); son = `v${i}`; });
f.push(`[${son}]fade=in:st=0:d=0.5,fade=out:st=${(toplam - 0.7).toFixed(2)}:d=0.7,format=yuv420p[vson]`);
let n = parca.length; const ses = [];
h.sayfalar.forEach((s, i) => {
  g.push('-i', path.join(KOK, s.ses)); const ms = Math.round((sayfaBas[i] + ON) * 1000);
  f.push(`[${n}:a]aresample=48000,aformat=channel_layouts=stereo,adelay=${ms}:all=1[s${n}]`); ses.push(`[s${n++}]`);
});
parca.filter((p) => p.var && p.x?.ses !== 0).forEach((p) => {
  g.push('-i', p.dosya); const d = Math.min(p.gerek, 10);
  f.push(`[${n}:a]aresample=48000,aformat=channel_layouts=stereo,atrim=0:${d.toFixed(2)},afade=in:d=0.4,afade=out:st=${(d - 0.6).toFixed(2)}:d=0.6,volume=${p.x?.ses ?? 0.2},adelay=${Math.round(p.bas * 1000)}:all=1[s${n}]`); ses.push(`[s${n++}]`);
});
f.push(`${ses.join('')}amix=inputs=${ses.length}:duration=longest:normalize=0,alimiter=limit=0.9:level=0,apad=whole_dur=${toplam.toFixed(2)}[ason]`);
const cikti = path.join(KOK, 'filmler', `${id}-gemini.mp4`);
fs.writeFileSync(path.join(gec, 'filtre.txt'), f.join(';\n'));
await kos([...g, '-filter_complex_script', path.join(gec, 'filtre.txt'), '-map', '[vson]', '-map', '[ason]', '-t', toplam.toFixed(2), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-c:a', 'aac', '-b:a', '160k', '-movflags', '+faststart', cikti]);
console.log(cikti, (fs.statSync(cikti).size / 1e6).toFixed(1) + ' MB');
