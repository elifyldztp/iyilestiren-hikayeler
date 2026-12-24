// Ses araçlarının ortak parçaları.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import wavefile from 'wavefile';

export const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export const VERI = path.join(KOK, 'js', 'hikayeler.js');
export const FF = createRequire(import.meta.url)('ffmpeg-static');

// İlk hikâyelerde kullanılan temizleme zinciri: uğultu, tıkırtı ve arka gürültü alınır, ses düzeyi eşitlenir
// (sonuç yaklaşık -20 LUFS; konuşma araları hafifçe kısılır).
export const FILTRE = 'highpass=f=80,adeclick,afftdn=nr=16:nf=-70:tn=1,acompressor=threshold=0.04:ratio=3:attack=5:release=150:knee=4,volume=14dB,alimiter=limit=0.85:level=false,agate=threshold=0.011:ratio=3:attack=3:release=250:range=0.06,aresample=44100';

// Uygulamadaki (js/uygulama.js) cümle bölme kuralının aynısı
export const CUMLE = /[^.!?…:]+(?:[.!?…:]+[”"’]*|$)/g;
export const cumleler = (sayfa) => sayfa.metin.flatMap((p) => p.match(CUMLE) || []).map((x) => x.trim()).filter(Boolean);

export function veriOku() {
  const c = { window: {} };
  vm.runInNewContext(fs.readFileSync(VERI, 'utf8'), c);
  return c.window;
}
export const hikaye = (id) => {
  const h = veriOku().HIKAYELER.find((x) => x.id === id);
  if (!h) throw new Error(`${id} bulunamadı`);
  return h;
};

export function wavOku(yol) {
  const w = new wavefile.WaveFile(fs.readFileSync(yol));
  w.toBitDepth('32f');
  let x = w.getSamples();
  if (Array.isArray(x)) x = x[0];
  return Float32Array.from(x);
}

let asr;
export async function yaziyaDok(ornekler) {
  if (!asr) {
    const { pipeline } = await import('@huggingface/transformers');
    asr = await pipeline('automatic-speech-recognition', 'onnx-community/whisper-small', { dtype: { encoder_model: 'fp32', decoder_model_merged: 'q8' } });
  }
  const uzun = ornekler.length > 28 * 16000;
  return (await asr(ornekler, { language: 'turkish', task: 'transcribe', ...(uzun ? { chunk_length_s: 28, stride_length_s: 4 } : {}) })).text.trim();
}
