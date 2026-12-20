// Basit yerel sunucu: uygulamayı http://localhost:5173 adresinde açar.
// (Mikrofonla kayıt ve "uygulama olarak yükle" özellikleri localhost üzerinden çalışır.)
import http from 'http';
import fs from 'fs';
import path from 'path';
import { exec } from 'child_process';
import { fileURLToPath } from 'url';

const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.env.PORT) || 5173;
const TIPLER = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4', '.ogg': 'audio/ogg', '.webm': 'audio/webm', '.ico': 'image/x-icon',
  '.glb': 'model/gltf-binary', '.gltf': 'model/gltf+json', '.bin': 'application/octet-stream',
};

http.createServer((istek, yanit) => {
  let yol = decodeURIComponent(new URL(istek.url, 'http://x').pathname);
  if (yol.endsWith('/')) yol += 'index.html';
  const dosya = path.join(KOK, path.normalize(yol));
  if (!dosya.startsWith(KOK) || /[\\/](node_modules|araclar)[\\/]/.test(dosya.slice(KOK.length))) {
    yanit.writeHead(403); return yanit.end();
  }
  fs.stat(dosya, (hata, bilgi) => {
    if (hata || !bilgi.isFile()) { yanit.writeHead(404); return yanit.end('Bulunamadı'); }
    const baslik = {
      'Content-Type': TIPLER[path.extname(dosya).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
      'Accept-Ranges': 'bytes',
    };
    // Ses dosyalarında ileri/geri sarabilmek için Range desteği
    const aralik = /^bytes=(\d*)-(\d*)$/.exec(istek.headers.range || '');
    if (aralik) {
      let bas = aralik[1] === '' ? bilgi.size - Number(aralik[2]) : Number(aralik[1]);
      let son = aralik[1] !== '' && aralik[2] !== '' ? Number(aralik[2]) : bilgi.size - 1;
      bas = Math.max(0, bas); son = Math.min(son, bilgi.size - 1);
      if (bas > son) { yanit.writeHead(416, { 'Content-Range': `bytes */${bilgi.size}` }); return yanit.end(); }
      yanit.writeHead(206, { ...baslik, 'Content-Range': `bytes ${bas}-${son}/${bilgi.size}`, 'Content-Length': son - bas + 1 });
      return fs.createReadStream(dosya, { start: bas, end: son }).pipe(yanit);
    }
    yanit.writeHead(200, { ...baslik, 'Content-Length': bilgi.size });
    fs.createReadStream(dosya).pipe(yanit);
  });
}).listen(PORT, '127.0.0.1', () => {
  const adres = `http://localhost:${PORT}`;
  console.log(`İyileştiren Hikayeler çalışıyor: ${adres}  (kapatmak için Ctrl+C)`);
  if (!process.argv.includes('--acma')) exec(process.platform === 'win32' ? `start "" ${adres}` : `open ${adres}`);
});
