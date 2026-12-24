# İyileştiren Hikayeler

Kalbe dokunan, resimli **sesli hikâye** uygulaması. Hikâyeler sayfa sayfa resimleriyle gösterilir,
**Özlem Şerife BİLGİN**'in seslendirmesiyle dinlenir ve okunan cümle ekranda vurgulanır.

## Künye

- **Seslendiren:** Özlem Şerife BİLGİN
- **Hazırlayan özel eğitim öğretmenleri:** Özlem Şerife BİLGİN, Elif YILDIZTEPE, Yusuf KAYA, Pınar ARIK

Künye bilgileri `js/hikayeler.js` dosyasının başındaki `KUNYE` bölümünden değiştirilebilir.

## Çalıştırma

`Baslat.bat` dosyasına çift tıkla. Uygulama tarayıcıda `http://localhost:5173` adresinde açılır.
(Bilgisayarda [Node.js](https://nodejs.org) kurulu olmalı. Terminalden: `npm run baslat`)

## Özellikler

- **Keşfet**: öne çıkan hikâye, "Dinlemeye devam et", temalara göre filtreleme
- **Oynatıcı**: sayfa resimleri, cümle cümle vurgulanan metin (cümleye dokununca oradan devam eder),
  sayfa şeridi, ilerleme çubuğu, önceki/sonraki cümle ve sayfa, kilit ekranı kontrolleri
- **Seslendirme**: yalnızca yüklenen ses kayıtları çalınır (`hikayeler/<id>/ses/`);
  okunan cümle sesle eş zamanlı vurgulanır (zamanlar `js/hikayeler.js` içindeki `sesZaman` alanında).
  Ses kaydı olmayan hikâyeler "Seslendirmesi yakında" olarak görünür.
- **Hız** (0,75× – 1,3×) ve **uyku zamanlayıcısı** (5/10/15/30 dk veya hikâye bitince)
- **Kitaplığım**: favoriler ve başlanan hikâyeler; kaldığın yer otomatik kaydedilir
- Telefona/bilgisayara **uygulama olarak yüklenebilir** (PWA), internetsiz de açılır

## Yeni hikâye ekleme

Hikâye kitabını önceki gibi PDF olarak hazırla (her sayfada bir resim ve metin), sonra:

```powershell
npm install
npm run hikaye-ekle -- "C:\Users\...\Yeni Hikayem.pdf" --id yeni-hikayem --davranis tirnak-yeme
```

Araç resimleri `hikayeler/yeni-hikayem/` klasörüne çıkarır ve metni `js/hikayeler.js` dosyasına ekler.
Ardından `js/hikayeler.js` içinde yeni hikâyenin `aciklama`, `mesaj`, `temalar` ve `yas` alanlarını doldur.
Metinde düzeltmek istediğin bir yer olursa yine aynı dosyadan değiştirebilirsin.

### Ses kaydını ekleme (`araclar/ses/`)

1. `node araclar/ses/dokum.mjs "<kayıt.m4a>" <hikaye-id> <çalışma-klasörü>`: kaydın gürültüsünü alır ve yazıya döker. Hikâyenin cümlelerini, sessizlikleri ve okunanı yan yana yazar.
2. `node araclar/ses/parca.mjs <çalışma-klasörü> 12.5-18.2 40-44~41.2-42.0`: kuşkulu yerleri yakından dinletir. `~` ile bir kesimin sonucu denenir.
3. Çalışma klasörüne `ayar.json` yazılır: sayfa başına cümle başlangıçları, kesilecek hatalı yerler ve gerekirse `anlatici`. Örnek, `isle.mjs` dosyasının başında.
4. `node araclar/ses/isle.mjs <ayar.json>`: sayfalara böler, hataları keser ve ses düzeyini -20 LUFS'a eşitler. Ardından `ses`, `sesZaman` ve `sesSure` alanlarını doldurur.
5. `node araclar/ses/kontrol.mjs <hikaye-id> --yazi`: her sayfanın ses düzeyini ve okunan metni gösterir.

Hikâyeyi varsayılandan (künyedeki seslendiren) farklı biri okuduysa adı `sesAnlatici` alanına yazılır.

## Kahraman sen ol (fotoğraftan 3D karakter)

Giriş ekranının son adımında (ve Ayarlar → **Kahraman sen ol**) bir karekod çıkar. Telefonla okutulunca
fotoğraf yükleme sayfası açılır; veli onayıyla yüklenen fotoğraftan Google Gemini yapay zekâsı
3D animasyon tarzı bir karakter üretir ve hikâyelerin bütün sayfalarını, kahraman (Yusufi) bu karakter olacak şekilde yeniden çizer.

- Uygulama **Baslat.bat** ile açılmış olmalı; telefon bilgisayarla **aynı Wi-Fi** ağında olmalı.
  İlk açılışta Windows Güvenlik Duvarı sorarsa **Özel ağlar** için izin verin.
- Gemini API anahtarı `gizli/gemini-anahtar.txt` dosyasına yazılır (ücretli: resim başına yaklaşık 0,03 $).
  Model ve boyut `gizli/ayar.json` ile değiştirilebilir, örn. `{ "model": "gemini-nano-banana-3", "boyut": "1K" }`.
- Fotoğraflar `gizli/profiller/` içinde durur ve dışarıya açılmaz; üretilen resimler `kisisel/` altındadır.
  Ayarlar → **Fotoğrafı ve karakteri sil** ile hepsi silinir.
- Yeni hikâye eklendiğinde, uygulama açılınca eksik sayfalar kendiliğinden üretilir.

**Ücretsiz, elle yöntem:** Resimler Gemini uygulaması gibi ücretsiz bir sohbette elle üretilebilir.
`npm run kahraman-komutlar` → `kahraman-elle\KOMUTLAR.txt` (adım adım komutlar) ve `kahraman-elle\asil-resimler\` hazırlanır.
Üretilen resimler `kahraman-elle\hazir\` klasörüne kaydedilip `npm run kahraman-yerlestir -- KOD` ile uygulamaya eklenir
(KOD: Ayarlar → "Kahraman sen ol" kartındaki kahraman kodu).

## Giriş ekranı ve kişiselleştirme

Uygulama ilk açıldığında kısa bir giriş ekranı gelir: dinleyecek kişinin adı (isteğe bağlı) ve
üzerinde çalışılmak istenen davranış(lar) seçilir. Ana sayfada yalnızca o davranışa ait hikâyeler görünür.
Davranışın adı uygulamada hiçbir yerde yazmaz; yalnızca giriş ekranında ve Ayarlar → **Seçimi değiştir** içinde görünür.

- Davranış listesi: `js/hikayeler.js` başındaki `DAVRANISLAR` (yeni davranış eklemek için buraya bir satır ekle).
- Her hikâyenin hangi davranış için olduğu: hikâyenin `davranislar` alanı, örn. `["tirnak-yeme"]`.
  Bu alan boş olan hikâyeler herkese gösterilir.
- Seçilen davranış için henüz hikâye yoksa ana sayfada “Sana özel hikâyeler hazırlanıyor” notuyla tüm hikâyeler gösterilir.

## Klasörler

| Yol | İçerik |
| --- | --- |
| `index.html`, `css/`, `js/uygulama.js` | Uygulama |
| `js/hikayeler.js` | Hikâye kitaplığı (metinler, açıklamalar) |
| `hikayeler/<id>/` | Sayfa resimleri (`kucuk/` küçük önizlemeler) |
| `araclar/` | PDF içe aktarma aracı ve yerel sunucu |

## Web sitesi

Site, tanıtım sayfası (`site/`) ile uygulamanın birleşimidir: ana sayfa tanıtım, uygulama `/uygulama/` adresindedir.

```
npm run site                                  # yayin/ klasörünü üretir
npm run site -- --adres https://alanadi.com   # paylaşım önizlemesi ve site haritası bu adresle yazılır
npm run site-onizle                           # üretir ve http://localhost:5180 adresinde açar
```

- Yeni hikâye eklendikten sonra `npm run site` yeniden çalıştırılır; kapaklar, hikâye listesi ve sayılar kendiliğinden güncellenir.
- `yayin/` klasörü olduğu gibi herhangi bir statik barındırmaya yüklenir (Netlify, Cloudflare Pages, GitHub Pages, sıradan hosting).
- `gizli/`, `kisisel/`, `kahraman-elle/` ve `ses-klonlama/` yayına girmez; araç bunu son adımda ayrıca denetler.
- Fotoğraftan 3D kahraman özelliği yerel sunucu (`npm run baslat`) gerektirir; yayındaki sitede bu adım kendiliğinden gizlenir.

## 3D sahneler ve karekodlar

Her sayfanın bir **3D sahnesi** var: `3d/?h=<hikaye-id>&s=<sayfa-no>` (örn. `3d/?h=minik-eller&s=2`).
Sahnede çizgi film tarzı karakterler hikâyeye uygun hareket eder; seslendirme çalar, okunan cümle vurgulanır,
sahne parmakla çevrilip yakınlaştırılabilir.

- **Sahne düzeni:** `3d/sahneler.js` (karakterlerin yeri, hareketleri, eşyalar, efektler)
- **3D modeller (GLB):** `modeller/<hikaye-id>/` – Meshy'den indirilen dosyalar buraya, `3d/sahneler.js`'deki
  adlarla konur (örn. `yusufi.glb`, `yusufi-el-salla.glb`). Dosya yoksa kodla çizilen yer tutucu karakter görünür.
- **Meshy için karakter görselleri:** `npm run meshy-kirp` → `meshy/<hikaye-id>/` (sitede yayınlanmaz)
- **Karekodlu sayfalar:** `npm run karekod` → `karekodlu/<hikaye-id>/`
  (`sayfa-XX.jpg` karekod eklenmiş resim, `karekod-XX.png` yalnız karekod, `karekodlar.png` hepsi bir arada).
  Site adresi `araclar/karekod.mjs` içindeki `VARSAYILAN_ADRES`'tedir; değişirse karekodları yeniden üret.
