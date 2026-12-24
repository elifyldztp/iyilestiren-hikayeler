// "Kahraman sen ol": çocuğun fotoğrafından 3D animasyon tarzı bir karakter üretir ve
// hikâye sayfalarını, ana kahraman (Yusufi) bu karakter olacak şekilde yeniden çizdirir.
// Yapay zekâ: Google Gemini (Nano Banana) – anahtar gizli/gemini-anahtar.txt dosyasında.
//
// Klasörler:
//   gizli/profiller/<kimlik>/foto.jpg      → yüklenen fotoğraf (dışarıya açılmaz)
//   gizli/profiller/<kimlik>/durum.json    → üretim durumu
//   kisisel/<kimlik>/karakter.jpg          → 3D karakter
//   kisisel/<kimlik>/<hikaye>/sayfa-NN.jpg → kişiye özel sayfa resimleri (+ kucuk/)
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import sharp from 'sharp';

export function kahramanKur(KOK) {
  const GIZLI = path.join(KOK, 'gizli');
  const KISISEL = path.join(KOK, 'kisisel');
  const KIMLIK = /^[a-f0-9]{16,40}$/;

  const ayar = () => {
    let a = {};
    try { a = JSON.parse(fs.readFileSync(path.join(GIZLI, 'ayar.json'), 'utf8')); } catch {}
    return { model: 'gemini-nano-banana-3', boyut: '1K', ...a };
  };
  const anahtar = () => {
    try { return (process.env.GEMINI_API_KEY || fs.readFileSync(path.join(GIZLI, 'gemini-anahtar.txt'), 'utf8')).trim(); } catch { return ''; }
  };
  const profilKlasoru = (k) => path.join(GIZLI, 'profiller', k);
  const kisiselKlasoru = (k) => path.join(KISISEL, k);
  const fotoYolu = (k) => path.join(profilKlasoru(k), 'foto.jpg');
  const karakterYolu = (k) => path.join(kisiselKlasoru(k), 'karakter.jpg');
  const sayfaYolu = (k, h, i, kucuk) => path.join(kisiselKlasoru(k), h, kucuk ? 'kucuk' : '', `sayfa-${String(i).padStart(2, '0')}.jpg`);

  function hikayeler() {
    const c = { window: {} };
    vm.runInNewContext(fs.readFileSync(path.join(KOK, 'js/hikayeler.js'), 'utf8'), c);
    return c.window.HIKAYELER || [];
  }

  const durumOku = (k) => { try { return JSON.parse(fs.readFileSync(path.join(profilKlasoru(k), 'durum.json'), 'utf8')); } catch { return null; } };
  const durumYaz = (k, d) => { fs.mkdirSync(profilKlasoru(k), { recursive: true }); fs.writeFileSync(path.join(profilKlasoru(k), 'durum.json'), JSON.stringify(d)); };

  // Uygulamaya giden özet: hangi sayfalar hazır, kaç sayfa kaldı
  function durum(k) {
    const d = durumOku(k) || {};
    const foto = fs.existsSync(fotoYolu(k));
    const hazir = {};
    let toplam = 0, biten = 0;
    for (const h of hikayeler()) {
      h.sayfalar.forEach((s, i) => {
        if (!s.resim) return;
        toplam++;
        if (fs.existsSync(sayfaYolu(k, h.id, i))) { biten++; (hazir[h.id] ||= []).push(i); }
      });
    }
    // Deneme için sınır: gizli/ayar.json → "enFazlaSayfa" (ör. 1) kadar sayfa otomatik üretilir
    const sinir = Number(ayar().enFazlaSayfa) || 0;
    const hedef = sinir ? Math.min(toplam, sinir) : toplam;
    const calisiyor = kuyruk.includes(k) || simdiki === k;
    return {
      foto, karakter: fs.existsSync(karakterYolu(k)), hazir, toplam, biten, elle: !!d.elle,
      durum: !foto ? (biten ? 'elle' : 'foto-yok') : calisiyor ? 'hazirlaniyor' : biten >= hedef ? 'tamam' : d.hata ? 'hata' : 'bekliyor',
      hata: d.hata || null, anahtar: !!anahtar(), surum: d.surum || 0, ad: d.ad || '',
    };
  }

  /* ---------- Gemini ---------- */
  const ORANLAR = [[1, 1], [2, 3], [3, 2], [3, 4], [4, 3], [4, 5], [5, 4], [9, 16], [16, 9], [21, 9]];
  const enYakinOran = (g, y) => ORANLAR.reduce((a, b) => (Math.abs(Math.log(b[0] / b[1]) - Math.log(g / y)) < Math.abs(Math.log(a[0] / a[1]) - Math.log(g / y)) ? b : a)).join(':');

  async function resimUret(metin, resimler, oran) {
    const a = ayar();
    const y = await fetch('https://generativelanguage.googleapis.com/v1beta/interactions', {
      method: 'POST',
      headers: { 'x-goog-api-key': anahtar(), 'Content-Type': 'application/json', 'Api-Revision': '2026-05-20' },
      body: JSON.stringify({
        model: a.model,
        input: [{ type: 'text', text: metin }, ...resimler.map((r) => ({ type: 'image', mime_type: 'image/jpeg', data: r.toString('base64') }))],
        response_format: { type: 'image', aspect_ratio: oran, image_size: a.boyut, mime_type: 'image/jpeg' },
      }),
      signal: AbortSignal.timeout(180000),
    });
    const veri = await y.json().catch(() => ({}));
    if (!y.ok) {
      const m = veri?.error?.message || veri?.message || `HTTP ${y.status}`;
      if (/Free Tier|limit: 0/i.test(m)) throw new Error('Gemini projesinde faturalandırma açık değil; resim üretimi ücretsiz katmanda yok. AI Studio’da “Set up billing” ile açın.');
      throw new Error(y.status === 401 || y.status === 403 || /API key/i.test(m) ? 'Gemini anahtarı geçersiz ya da yetkisiz.' : y.status === 429 ? 'Gemini kotası doldu, biraz sonra tekrar denenecek.' : m);
    }
    const bloklar = (veri.steps || []).filter((s) => s.type === 'model_output').flatMap((s) => s.content || []);
    const parca = veri.candidates?.[0]?.content?.parts?.find((p) => p.inlineData || p.inline_data);
    const b64 = bloklar.find((b) => b.type === 'image')?.data || veri.output_image?.data || (parca?.inlineData || parca?.inline_data)?.data;
    if (!b64) {
      const yazi = bloklar.find((b) => b.type === 'text')?.text;
      throw new Error('Gemini resim döndürmedi' + (yazi ? ': ' + yazi.slice(0, 160) : ' (güvenlik filtresine takılmış olabilir).'));
    }
    return Buffer.from(b64, 'base64');
  }

  const ISTEM_KARAKTER = `Create a single character design of the child in IMAGE 1, rendered as a high-quality 3D animated feature film character (soft global illumination, rounded friendly shapes, expressive big eyes, subtle subsurface skin shading, cinematic but gentle lighting).
Keep the child clearly recognizable: same face shape, skin tone, hair colour and hairstyle, eye colour, freckles, glasses or other distinctive features. Keep the child's own gender presentation. Age: a young child of about 5–7 years.
Outfit: simple, cheerful children's clothes in colours similar to the main boy character in IMAGE 2 (an illustration from the storybook).
Full body, standing, front three-quarter view, warm smile, plain soft cream background. No text, no letters, no logos.`;

  const istemSayfa = (kapak) => `IMAGE 1 is the hero character (a 3D animated child). IMAGE 2 is the storybook cover showing the original hero, a boy named Yusufi. IMAGE 3 is a ${kapak ? 'storybook cover' : 'page from the storybook'}.
Recreate IMAGE 3 as a still from a high-quality 3D animated feature film: keep exactly the same composition, framing, setting, objects, colours, time of day, mood, and the same characters with the same poses, actions and facial expressions.
Wherever Yusufi (the boy who is the main character, as on the cover in IMAGE 2) appears, replace him with the hero character from IMAGE 1 — keep that character's face, hair, skin tone and outfit consistent with IMAGE 1. If Yusufi is not in the scene, do not add him.
Render every other character (his friends Özi and Elo, his mother, his teacher, animals) in the same 3D style but otherwise unchanged.
Child-friendly, warm and gentle. Do not add any text, letters, title lettering, captions, speech bubbles or watermarks${kapak ? ' (leave the area of the original title as clean background)' : ''}.`;

  /* ---------- Üretim kuyruğu (aynı anda tek iş) ---------- */
  const kuyruk = [];
  let simdiki = null;

  // zorla: aynı profilin işi sürerken yeni fotoğraf geldiyse iş bittikten sonra baştan başlasın
  function baslat(k, zorla = false) {
    if (!KIMLIK.test(k) || !fs.existsSync(fotoYolu(k))) return false;
    if (!kuyruk.includes(k) && (simdiki !== k || zorla)) kuyruk.push(k);
    if (!simdiki) sonraki();
    return true;
  }

  async function sonraki() {
    simdiki = kuyruk.shift() || null;
    if (!simdiki) return;
    const k = simdiki;
    const d = durumOku(k) || {};
    // Fotoğraf silindi ya da değiştiyse bu iş yarıda bırakılır
    const gecerli = () => (durumOku(k)?.onay) === d.onay && fs.existsSync(fotoYolu(k));
    try {
      if (!anahtar()) throw new Error('Gemini anahtarı eklenmemiş (gizli/gemini-anahtar.txt).');
      const liste = hikayeler();
      if (!fs.existsSync(karakterYolu(k))) {
        const ilk = liste.find((h) => h.sayfalar[0]?.resim);
        const kapak = await sharp(path.join(KOK, ilk.sayfalar[0].resim)).resize({ width: 1024, withoutEnlargement: true }).jpeg().toBuffer();
        const sonuc = await resimUret(ISTEM_KARAKTER, [fs.readFileSync(fotoYolu(k)), kapak], '3:4');
        if (!gecerli()) return;
        fs.mkdirSync(kisiselKlasoru(k), { recursive: true });
        await sharp(sonuc).resize({ width: 900, withoutEnlargement: true }).jpeg({ quality: 86 }).toFile(karakterYolu(k));
      }
      const karakter = fs.readFileSync(karakterYolu(k));
      const sinir = Number(ayar().enFazlaSayfa) || Infinity;
      let mevcut = liste.reduce((t, h) => t + h.sayfalar.filter((s, i) => s.resim && fs.existsSync(sayfaYolu(k, h.id, i))).length, 0);
      hikayeDongusu:
      for (const h of liste) {
        const kapakYolu = h.sayfalar[0]?.resim && path.join(KOK, h.sayfalar[0].resim);
        const kapak = kapakYolu ? await sharp(kapakYolu).resize({ width: 1024, withoutEnlargement: true }).jpeg().toBuffer() : null;
        for (let i = 0; i < h.sayfalar.length; i++) {
          const s = h.sayfalar[i];
          if (!s.resim || fs.existsSync(sayfaYolu(k, h.id, i))) continue;
          if (mevcut >= sinir) break hikayeDongusu;
          mevcut++;
          const asil = path.join(KOK, s.resim);
          const m = await sharp(asil).metadata();
          const girdi = await sharp(asil).resize({ width: 1280, withoutEnlargement: true }).jpeg().toBuffer();
          const sonuc = await resimUret(istemSayfa(i === 0), [karakter, kapak || girdi, girdi], enYakinOran(m.width, m.height));
          if (!gecerli()) return;
          fs.mkdirSync(path.dirname(sayfaYolu(k, h.id, i, true)), { recursive: true });
          // Asıl resimle aynı ölçüye getir ki uygulamadaki yerleşim değişmesin
          await sharp(sonuc).resize(1400, Math.round(1400 * m.height / m.width), { fit: 'cover' }).jpeg({ quality: 84, mozjpeg: true }).toFile(sayfaYolu(k, h.id, i));
          await sharp(sonuc).resize(480, Math.round(480 * m.height / m.width), { fit: 'cover' }).jpeg({ quality: 76, mozjpeg: true }).toFile(sayfaYolu(k, h.id, i, true));
          durumYaz(k, { ...d, hata: null, surum: Date.now() });
        }
      }
      durumYaz(k, { ...d, hata: null, surum: Date.now() });
    } catch (e) {
      console.error('Kahraman üretimi:', e.message);
      if (gecerli()) durumYaz(k, { ...d, hata: e.message, surum: d.surum || 0 });
    } finally {
      simdiki = null;
      sonraki();
    }
  }

  /* ---------- İstek işleyicileri ---------- */
  async function fotoKaydet(k, govde, ad) {
    const resim = await sharp(govde).rotate().resize(1024, 1024, { fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 90 }).toBuffer();
    // Yeni fotoğraf: eski karakter ve sayfalar silinir, baştan üretilir
    fs.rmSync(kisiselKlasoru(k), { recursive: true, force: true });
    fs.mkdirSync(profilKlasoru(k), { recursive: true });
    fs.writeFileSync(fotoYolu(k), resim);
    durumYaz(k, { ad: String(ad || '').slice(0, 24), onay: Date.now(), surum: Date.now(), hata: null });
    baslat(k, true);
  }

  function sil(k) {
    const i = kuyruk.indexOf(k);
    if (i >= 0) kuyruk.splice(i, 1);
    fs.rmSync(profilKlasoru(k), { recursive: true, force: true });
    fs.rmSync(kisiselKlasoru(k), { recursive: true, force: true });
  }

  return { KIMLIK, durum, baslat, fotoKaydet, sil, anahtarVar: () => !!anahtar() };
}
