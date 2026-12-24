// Uygulamadaki hikâye metnini PDF'teki metinle kelime kelime karşılaştırır.
// Kullanım: node araclar/metin-kontrol.mjs <hikaye-id> "C:\yol\Hikaye.pdf"
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const [id, pdf] = process.argv.slice(2);
const c = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(KOK, 'js/hikayeler.js'), 'utf8'), c);
const h = c.window.HIKAYELER.find((x) => x.id === id);
if (!h || !pdf) { console.error('Hikâye ya da PDF belirtilmedi.'); process.exit(1); }

const duz = (s) => s.replace(/\s+/g, ' ').trim();
const doc = await getDocument({ data: new Uint8Array(fs.readFileSync(pdf)) }).promise;
let hata = doc.numPages === h.sayfalar.length ? 0 : 1;
if (hata) console.log(`Sayfa sayısı farklı: PDF ${doc.numPages}, uygulama ${h.sayfalar.length}`);
for (let i = 0; i < Math.min(doc.numPages, h.sayfalar.length); i++) {
  const tc = await (await doc.getPage(i + 1)).getTextContent();
  let ham = duz(tc.items.map((t) => t.str + (t.hasEOL ? '\n' : '')).join(''));
  ham = duz(ham.replace(/^.*?Sayfa\s+\d+\s*\/\s*\d+/i, ''));
  if (i === 0) ham = duz(ham.replace(/^OKUL ÖNCESİ .*?HİKÂYELERİ/, '').trim().replace(h.baslik, ''));
  // Kapakta uygulama, PDF'te resmin içinde olan başlığı metnin başına ekler; aile kutusu son sayfadadır
  const aile = h.aile && i === h.sayfalar.length - 1 ? [h.aile.baslik, ...h.aile.maddeler, h.aile.kapanis] : [];
  const uyg = duz([...(i === 0 ? h.sayfalar[i].metin.slice(1) : h.sayfalar[i].metin), ...aile].join(' '));
  if (ham !== uyg) { hata++; console.log(`Sayfa ${i} farklı:\n  PDF : ${ham}\n  Uyg.: ${uyg}`); }
}
console.log(hata ? `${hata} fark bulundu.` : `✔ ${h.baslik}: ${doc.numPages} sayfanın metni PDF ile aynı.`);
process.exit(hata ? 1 : 0);
