// Yerel sunucu: uygulamayı http://localhost:5173 adresinde açar.
// Aynı Wi-Fi'deki telefonlar da (karekodla fotoğraf yüklemek için) bilgisayarın yerel ağ adresinden bağlanabilir.
import http from 'http';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { exec } from 'child_process';
import { fileURLToPath } from 'url';
import QRCode from 'qrcode';
import { kahramanKur } from './kahraman.mjs';

const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PORT = Number(process.env.PORT) || 5173;
const TIPLER = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
  '.mp3': 'audio/mpeg', '.m4a': 'audio/mp4', '.ogg': 'audio/ogg', '.webm': 'audio/webm', '.ico': 'image/x-icon',
  '.mp4': 'video/mp4', '.glb': 'model/gltf-binary', '.gltf': 'model/gltf+json', '.bin': 'application/octet-stream',
};
// Dışarıya hiç açılmayan klasörler (fotoğraflar ve anahtarlar "gizli" içinde)
const YASAK = /[\\/](node_modules|araclar|ses-klonlama|gizli|kahraman-elle|meshy|\.git|\.claude)([\\/]|$)/;
const kahraman = kahramanKur(KOK);

// Telefonun bağlanacağı yerel ağ adresi (192.168.x.x gibi)
function yerelAdres() {
  const adaylar = Object.values(os.networkInterfaces()).flat().filter((a) => a && a.family === 'IPv4' && !a.internal);
  const oncelik = (ip) => (ip.startsWith('192.168.') ? 0 : ip.startsWith('10.') ? 1 : ip.startsWith('172.') ? 2 : 3);
  const ip = adaylar.map((a) => a.address).sort((a, b) => oncelik(a) - oncelik(b))[0];
  return ip ? `http://${ip}:${PORT}` : null;
}

const json = (yanit, kod, veri) => { yanit.writeHead(kod, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }); yanit.end(JSON.stringify(veri)); };

function govdeOku(istek, sinir) {
  return new Promise((coz, red) => {
    const parcalar = [];
    let boy = 0;
    istek.on('data', (p) => { boy += p.length; if (boy > sinir) { red(new Error('Dosya çok büyük')); istek.destroy(); } else parcalar.push(p); });
    istek.on('end', () => coz(Buffer.concat(parcalar)));
    istek.on('error', red);
  });
}

async function api(istek, yanit, yol) {
  const [, , ad, kimlik] = yol.split('/'); // /api/<ad>/<kimlik>
  if (kimlik && !kahraman.KIMLIK.test(kimlik)) return json(yanit, 400, { hata: 'Geçersiz kimlik' });
  try {
    if (ad === 'adres' && istek.method === 'GET') return json(yanit, 200, { yerel: yerelAdres(), anahtar: kahraman.anahtarVar() });
    if (ad === 'karekod' && istek.method === 'GET') {
      const metin = new URL(istek.url, 'http://x').searchParams.get('metin') || '';
      if (!/^https?:\/\//.test(metin) || metin.length > 300) return json(yanit, 400, { hata: 'Geçersiz adres' });
      const svg = await QRCode.toString(metin, { type: 'svg', margin: 1, color: { dark: '#16142e', light: '#ffffff' } });
      yanit.writeHead(200, { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'no-store' });
      return yanit.end(svg);
    }
    if (!kimlik) return json(yanit, 404, { hata: 'Bulunamadı' });
    if (ad === 'durum' && istek.method === 'GET') return json(yanit, 200, kahraman.durum(kimlik));
    if (ad === 'uret' && istek.method === 'POST') return json(yanit, 200, { basladi: kahraman.baslat(kimlik) });
    if (ad === 'foto' && istek.method === 'POST') {
      if (istek.headers['x-veli-onayi'] !== 'evet') return json(yanit, 400, { hata: 'Veli onayı gerekli' });
      if (!/^image\//.test(istek.headers['content-type'] || '')) return json(yanit, 415, { hata: 'Yalnızca fotoğraf yüklenebilir' });
      const govde = await govdeOku(istek, 12 * 1024 * 1024);
      await kahraman.fotoKaydet(kimlik, govde, decodeURIComponent(istek.headers['x-ad'] || ''));
      return json(yanit, 200, { tamam: true });
    }
    if (ad === 'profil' && istek.method === 'DELETE') { kahraman.sil(kimlik); return json(yanit, 200, { silindi: true }); }
    return json(yanit, 404, { hata: 'Bulunamadı' });
  } catch (e) {
    return json(yanit, 500, { hata: /Input buffer|unsupported image/i.test(e.message) ? 'Bu dosya okunamadı. Lütfen bir fotoğraf seçin.' : e.message });
  }
}

http.createServer((istek, yanit) => {
  let yol = decodeURIComponent(new URL(istek.url, 'http://x').pathname);
  if (yol.startsWith('/api/')) return api(istek, yanit, yol);
  if (yol.endsWith('/')) yol += 'index.html';
  const dosya = path.join(KOK, path.normalize(yol));
  if (!dosya.startsWith(KOK) || YASAK.test(dosya.slice(KOK.length))) {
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
}).listen(PORT, '0.0.0.0', () => {
  const adres = `http://localhost:${PORT}`;
  console.log(`İyileştiren Hikayeler çalışıyor: ${adres}  (kapatmak için Ctrl+C)`);
  const ag = yerelAdres();
  if (ag) console.log(`Aynı Wi-Fi'deki telefonlar için: ${ag}`);
  if (!kahraman.anahtarVar()) console.log('Not: 3D kahraman için gizli/gemini-anahtar.txt dosyasına Gemini API anahtarını ekleyin.');
  if (!process.argv.includes('--acma')) exec(process.platform === 'win32' ? `start "" ${adres}` : `open ${adres}`);
});
