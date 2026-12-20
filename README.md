# İyileştiren Hikayeler

Kalbe dokunan, resimli **sesli hikâye** uygulaması. Hikâyeler sayfa sayfa resimleriyle gösterilir,
**Özlem Şerife BİLGİN**'in seslendirmesiyle dinlenir ve okunan cümle ekranda vurgulanır.

## Künye

- **Seslendiren:** Özlem Şerife BİLGİN
- **Hazırlayan özel eğitim öğretmenleri:** Özlem Şerife BİLGİN, Elif YILDIZTEPE, Yusuf KAYA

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
npm run hikaye-ekle -- "C:\Users\...\Yeni Hikayem.pdf" --id yeni-hikayem
```

Araç resimleri `hikayeler/yeni-hikayem/` klasörüne çıkarır ve metni `js/hikayeler.js` dosyasına ekler.
Ardından `js/hikayeler.js` içinde yeni hikâyenin `aciklama`, `mesaj`, `temalar` ve `yas` alanlarını doldur.
Metinde düzeltmek istediğin bir yer olursa yine aynı dosyadan değiştirebilirsin.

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

## Klasörler

| Yol | İçerik |
| --- | --- |
| `index.html`, `css/`, `js/uygulama.js` | Uygulama |
| `js/hikayeler.js` | Hikâye kitaplığı (metinler, açıklamalar) |
| `hikayeler/<id>/` | Sayfa resimleri (`kucuk/` küçük önizlemeler) |
| `araclar/` | PDF içe aktarma aracı ve yerel sunucu |
