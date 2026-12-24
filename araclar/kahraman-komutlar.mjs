// Ücretsiz yapay zekâ sohbetleriyle (Gemini uygulaması vb.) elle 3D kahraman resmi üretmek için
// kahraman-elle/ klasörünü hazırlar: KOMUTLAR.txt + yüklenecek asıl sayfa resimleri.
// Kullanım: npm run kahraman-komutlar
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const HEDEF = path.join(KOK, 'kahraman-elle');
const c = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(KOK, 'js/hikayeler.js'), 'utf8'), c);
const hikayeler = c.window.HIKAYELER.filter((h) => h.sayfalar.some((s) => s.resim));

fs.mkdirSync(path.join(HEDEF, 'asil-resimler'), { recursive: true });
fs.mkdirSync(path.join(HEDEF, 'hazir'), { recursive: true });

const ad = (h, i) => `${h.id}-sayfa-${String(i).padStart(2, '0')}`;
for (const h of hikayeler) {
  h.sayfalar.forEach((s, i) => {
    if (s.resim) fs.copyFileSync(path.join(KOK, s.resim), path.join(HEDEF, 'asil-resimler', ad(h, i) + '.jpg'));
  });
}
const kapak = ad(hikayeler[0], 0);

const KARAKTER = `Create a single character design of the child in the first image, rendered as a high-quality 3D animated feature film character (soft global illumination, rounded friendly shapes, expressive big eyes, subtle skin shading, gentle cinematic lighting).
Keep the child clearly recognizable: same face shape, skin tone, hair colour and hairstyle, eye colour, freckles, glasses or other distinctive features. Keep the child's own gender presentation. Age: a young child of about 5-7 years.
Outfit: simple, cheerful children's clothes in colours similar to the main boy character in the second image (a storybook illustration).
Full body, standing, front three-quarter view, warm smile, plain soft cream background. No text, no letters, no logos. Portrait format (3:4).`;

const SAYFA = `The first image is our hero character (a 3D animated child). The second image is a page from a children's storybook.
Recreate the second image as a still from a high-quality 3D animated feature film: keep exactly the same composition, framing, setting, objects, colours, time of day, mood, and the same characters with the same poses, actions and facial expressions.
Wherever Yusufi (the boy who is the main character of the story) appears, replace him with the hero character from the first image — keep the hero's face, hair, skin tone and outfit exactly consistent. If Yusufi is not in the scene, do not add him.
Render every other character (his friends Özi and Elo, his mother, his teacher, animals) in the same 3D style but otherwise unchanged.
Child-friendly, warm and gentle. Keep the same image proportions as the second image. Do not add any text, letters, title lettering, captions, speech bubbles or watermarks.`;

let metin = `İYİLEŞTİREN HİKAYELER – 3D KAHRAMANI ÜCRETSİZ, ELLE HAZIRLAMA
================================================================

Bu yöntemde resimleri ücretsiz bir yapay zekâ sohbetinde (önerilen: gemini.google.com ya da
telefondaki Gemini uygulaması) siz üretirsiniz; sonra tek komutla uygulamaya yerleştirilir.

ÖNEMLİ
- Fotoğraf, yüklediğiniz sitenin şirketine (ör. Google) gider; çocuğun velisinin onayı olmalı.
- Ücretsiz kullanımda günlük resim sınırı vardır. Sınır dolarsa ertesi gün kaldığınız yerden devam edin.
- Komutları (İngilizce kısmı) olduğu gibi kopyalayın; İngilizce komutlar daha iyi sonuç verir.
- Karakterin her sayfada aynı görünmesi için HEP AYNI SOHBETTE devam edin.
- Beğenmediğiniz resmi yeniden ürettirebilirsiniz ("Try again" / "Yeniden oluştur").

KLASÖRLER (bu klasörün içinde)
- asil-resimler\\  → sohbete yükleyeceğiniz hikâye sayfaları
- hazir\\          → ürettiğiniz resimleri buraya, aşağıdaki adlarla kaydedin

────────────────────────────────────────────────────────────────
ADIM 1 – KARAKTERİ OLUŞTUR
────────────────────────────────────────────────────────────────
Sohbete şu iki resmi yükleyin (sırası önemli):
  1) Çocuğun fotoğrafı (yüz önden ve net, tek kişi)
  2) asil-resimler\\${kapak}.jpg

Şu komutu yapıştırın:

${KARAKTER}

Çıkan resmi indirip  hazir\\karakter.png  (ya da .jpg) adıyla kaydedin.

────────────────────────────────────────────────────────────────
ADIM 2 – SAYFALARI ÇİZDİR (aynı sohbette, her sayfa için tekrarla)
────────────────────────────────────────────────────────────────
Her sayfa için sohbete şu iki resmi yükleyin:
  1) hazir\\karakter.png
  2) aşağıdaki listede yazan asıl sayfa resmi

ve her seferinde şu komutu yapıştırın:

${SAYFA}

Çıkan resmi indirip listede yazan adla hazir\\ klasörüne kaydedin.

SAYFA LİSTESİ  (yüklenecek asıl resim  →  kaydedilecek ad)
`;
let sayac = 0;
for (const h of hikayeler) {
  metin += `\n${h.baslik}\n`;
  h.sayfalar.forEach((s, i) => {
    if (!s.resim) return;
    sayac++;
    metin += `  [ ] ${String(sayac).padStart(2, ' ')}. asil-resimler\\${ad(h, i)}.jpg  →  hazir\\${ad(h, i)}.png${i === 0 ? '   (kapak)' : ''}\n`;
  });
}
metin += `
────────────────────────────────────────────────────────────────
ADIM 3 – UYGULAMAYA YERLEŞTİR
────────────────────────────────────────────────────────────────
1) Uygulamada Ayarlar → "Kahraman sen ol" kartındaki "Kahraman kodu"nu kopyalayın.
2) Proje klasöründe PowerShell açıp şunu yazın (KOD yerine kopyaladığınız kodu yapıştırın):

     npm run kahraman-yerlestir -- KOD

Tüm sayfaları bitirmeniz gerekmez: hazır olanlar hemen görünür, kalanları sonra ekleyip
aynı komutu tekrar çalıştırabilirsiniz.
`;
fs.writeFileSync(path.join(HEDEF, 'KOMUTLAR.txt'), '﻿' + metin.replace(/\n/g, '\r\n'));
console.log(`Hazır: kahraman-elle\\KOMUTLAR.txt  (${sayac} sayfa, asıl resimler kahraman-elle\\asil-resimler içinde)`);
