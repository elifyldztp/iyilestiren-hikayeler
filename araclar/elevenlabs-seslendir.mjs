// Özlem Hanım'ın klon sesiyle bir hikâyeyi ElevenLabs üzerinden seslendirir.
// Kullanım:  node araclar/elevenlabs-seslendir.mjs <hikaye-id> [sayfa numaraları, örn. 1 veya 0-6]
// Anahtar:   ses-klonlama/elevenlabs-anahtar.txt dosyasına (ya da ELEVENLABS_API_KEY ortam değişkenine) yazılır.
// Çıktı:     ses-klonlama/uretilen/<hikaye-id>/sayfa-NN.mp3 + sayfa-NN.json (karakter zamanlamaları)
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const KLASOR = path.join(KOK, 'ses-klonlama');
const API = 'https://api.elevenlabs.io/v1';
const SES_ADI = 'Özlem Şerife BİLGİN';

const [id, aralik] = process.argv.slice(2);
if (!id) { console.error('Kullanım: node araclar/elevenlabs-seslendir.mjs <hikaye-id> [sayfalar]'); process.exit(1); }

const anahtarDosyasi = path.join(KLASOR, 'elevenlabs-anahtar.txt');
const anahtar = (process.env.ELEVENLABS_API_KEY || (fs.existsSync(anahtarDosyasi) ? fs.readFileSync(anahtarDosyasi, 'utf8') : '')).trim();
if (!anahtar) { console.error('Anahtar bulunamadı: ses-klonlama/elevenlabs-anahtar.txt'); process.exit(1); }
const basliklar = { 'xi-api-key': anahtar };

async function istek(yol, secenek = {}) {
  const y = await fetch(API + yol, { ...secenek, headers: { ...basliklar, ...(secenek.headers || {}) } });
  if (!y.ok) {
    let ayrinti = await y.text();
    try { ayrinti = JSON.stringify(JSON.parse(ayrinti).detail ?? ayrinti); } catch {}
    throw new Error(`${y.status} ${yol}: ${ayrinti}`);
  }
  return y;
}

// Klon ses: daha önce oluşturulduysa yeniden kullan
async function sesKimligi() {
  const kayit = path.join(KLASOR, 'ses-kimligi.txt');
  if (fs.existsSync(kayit)) return fs.readFileSync(kayit, 'utf8').trim();
  const { voices } = await (await istek('/voices')).json();
  const var_ = voices.find((v) => v.name === SES_ADI);
  if (var_) { fs.writeFileSync(kayit, var_.voice_id); return var_.voice_id; }
  console.log('Klon ses oluşturuluyor…');
  const form = new FormData();
  form.append('name', SES_ADI);
  form.append('description', 'İyileştiren Hikayeler – çocuk hikâyesi anlatıcısı, Türkçe, sıcak ve sakin');
  form.append('labels', JSON.stringify({ language: 'tr', use_case: 'narrative_story' }));
  const ornek = path.join(KLASOR, 'ozlem-ses-ornegi.mp3');
  form.append('files', new Blob([fs.readFileSync(ornek)], { type: 'audio/mpeg' }), 'ozlem-ses-ornegi.mp3');
  const { voice_id } = await (await istek('/voices/add', { method: 'POST', body: form })).json();
  fs.writeFileSync(kayit, voice_id);
  return voice_id;
}

function hikaye() {
  const c = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(KOK, 'js/hikayeler.js'), 'utf8'), c);
  const h = c.window.HIKAYELER.find((x) => x.id === id);
  if (!h) throw new Error('Hikâye bulunamadı: ' + id);
  return h;
}

function sayfalar(n) {
  if (!aralik) return [...Array(n).keys()];
  const m = /^(\d+)(?:-(\d+))?$/.exec(aralik);
  if (!m) throw new Error('Sayfa aralığı anlaşılamadı: ' + aralik);
  const a = +m[1], b = m[2] ? +m[2] : a;
  return [...Array(b - a + 1).keys()].map((i) => a + i).filter((i) => i < n);
}

const h = hikaye();
const ses = await sesKimligi();
const cikti = path.join(KLASOR, 'uretilen', id);
fs.mkdirSync(cikti, { recursive: true });

for (const i of sayfalar(h.sayfalar.length)) {
  const metin = h.sayfalar[i].metin.join('\n\n');
  const ad = 'sayfa-' + String(i).padStart(2, '0');
  process.stdout.write(`${ad} üretiliyor… `);
  const y = await istek(`/text-to-speech/${ses}/with-timestamps?output_format=mp3_44100_128`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text: metin,
      model_id: 'eleven_multilingual_v2',
      voice_settings: { stability: 0.5, similarity_boost: 0.75, style: 0, use_speaker_boost: true, speed: 0.92 },
    }),
  });
  const veri = await y.json();
  fs.writeFileSync(path.join(cikti, ad + '.mp3'), Buffer.from(veri.audio_base64, 'base64'));
  fs.writeFileSync(path.join(cikti, ad + '.json'), JSON.stringify({ metin, hizalama: veri.alignment }, null, 1));
  console.log('tamam');
}
console.log('Bitti →', cikti);
