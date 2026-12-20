// İyileştiren Hikayeler 3D – her hikâye sayfasının 3D sahnesi.
//
// modeller:  Meshy'den indirilen GLB dosyaları. Dosya yoksa kodla çizilen yer tutucu karakter görünür.
//   dosya        : karakterin GLB dosyası (araclar/blender-rigle.py ile iskeletlenmiş)
//   boy          : sahnedeki boyu (metre; çocuk ≈ 1)
//   yerTutucu    : model yokken çizilecek karakter (yusufi, ozi, anne, ayicik, yildiz, cocuk)
//
// sahneler[sayfaNo]:
//   ortam     : bahce | gece | oda | gece-oda | sinif
//   kamera    : [x, y, z] başlangıç konumu,  hedef: [x, y, z]
//   oyuncular : { m: model, x, z, y, yon (derece), hareket: [...], adimlar: [...] }
//       hareket: bekle | zipla | salla | uzgun | egil | konus (ağız da oynar) | elSalla | alkis | nefes | ciz
//                bak (ellerine) | dusun | sula | saril | topla | kalpCiz | dokun | yardim | don | yuzer | dus | parla
//       adimlar: anlatımla birlikte ilerleyen adımlar. c = seslendirmedeki cümle numarası (0'dan; 2.5 = 2. ile 3. cümle arası)
//                { c, hareket, x, z, y, yon, kay }  → x/z/y verilirse oraya yürür (kay: yürümeden süzülür)
//   esyalar   : { tip, x, y, z, yon, olcek, c, bitis, tut, sadece, dy }  (aksesuar.js içindeki ESYALAR)
//       c/bitis: bu cümlede görünür / kaybolur;  tut: oyuncu sırası → eşya o oyuncunun elinde durur
//       sadece : elde tutulan eşya yalnızca bu hareketlerde görünür (ör. ['sula'])
//   efektler  : kalpler | kayanYildizlar | kelebekler | parilti | havadaKalp | nefes   ({ ad, x, y, z, c, bitis, ... })
//
// Hikâye zamanı seslendirmeyi izler: anlatıcı hangi cümledeyse karakterler o cümlenin hareketini yapar,
// sayfanın anlatımı bitince sahne kendiliğinden bir sonrakine geçer.

const M = 'modeller/minik-eller/';
const KAB = { tip: 'sulamaKabi', tut: 0, sadece: ['sula'], dy: -0.1, olcek: 0.85 };

export const SAHNELER = {
  'minik-eller': {
    modeller: {
      yusufi: { dosya: M + 'yusufi.glb', boy: 1, yerTutucu: 'yusufi' },
      ozi: { dosya: M + 'ozi.glb', boy: 0.95, yerTutucu: 'ozi' },
      anne: { dosya: M + 'anne.glb', boy: 1.6, yerTutucu: 'anne' },
      ayicik: { dosya: M + 'ayicik.glb', boy: 0.45, yerTutucu: 'ayicik' },
      yildiz: { dosya: M + 'yildiz.glb', boy: 0.7, yerTutucu: 'yildiz' },
      cocuk: { boy: 0.92, yerTutucu: 'cocuk' },
    },

    sahneler: [
      // 0 · Kapak: Yusufi ve Özi yan yana, gökyüzünde gülümseyen yıldızlar
      {
        ortam: 'bahce', kamera: [0, 1.3, 4], hedef: [0, 0.7, 0],
        oyuncular: [
          { m: 'yusufi', x: -0.35, yon: 10, hareket: ['elSalla', 'bekle'] },
          { m: 'ozi', x: 0.35, yon: -10, hareket: ['zipla'] },
          { m: 'yildiz', x: -1.4, y: 2.2, z: -1, boy: 0.35, hareket: ['yuzer', 'don'] },
          { m: 'yildiz', x: 1.5, y: 2.5, z: -1.2, boy: 0.4, hareket: ['yuzer', 'don'] },
        ],
        efektler: [{ ad: 'kalpler' }, { ad: 'kelebekler' }],
      },

      // 1 · Çiçekli kasabada Yusufi; arkadaşlarının ne hissettiğini gözlemler
      //   c0 Bir varmış… · c1 kasabada Yusufi yaşarmış · c2 insanları gözlemlemek · c3 yüz ifadelerine bakar
      {
        ortam: 'bahce', kamera: [0, 1.3, 4], hedef: [0, 0.6, -0.2],
        oyuncular: [
          { m: 'yusufi', x: 0, z: 0.2, hareket: ['bekle'], adimlar: [
            { c: 1, hareket: ['elSalla'] },
            { c: 2, hareket: ['bekle'], yon: 40 },
            { c: 3, hareket: ['dusun'], yon: -40 },
          ] },
          { m: 'ozi', x: 1.3, z: -0.6, yon: -20, hareket: ['zipla'], adimlar: [{ c: 2.5, hareket: ['elSalla'] }] },
          { m: 'cocuk', x: -1.3, z: -0.5, yon: 20, hareket: ['salla'], adimlar: [{ c: 3, hareket: ['zipla'] }] },
        ],
        esyalar: [{ tip: 'ev', x: -2.4, z: -2, olcek: 1.3, yon: 20 }],
        efektler: [{ ad: 'kelebekler', adet: 4 }],
      },

      // 2 · Sınıf: Özi pencereden bakıyor, Yusufi yaklaşıp soruyor, Özi başını eğip anlatıyor
      //   c0 Özi'nin pencereden baktığını fark etmiş · c1 Yusufi yaklaşmış · c2–3 "Özi, üzgün gibisin…"
      //   c4 Özi başını eğmiş · c5–6 "Resmime güldüler…"
      {
        ortam: 'sinif', kamera: [0.4, 1.4, 3.6], hedef: [0, 0.6, 0],
        oyuncular: [
          { m: 'ozi', x: -0.35, z: -0.1, yon: 130, hareket: ['bekle'], adimlar: [
            { c: 2, yon: 25 },
            { c: 4, hareket: ['uzgun'] },
            { c: 5, hareket: ['uzgun', 'konus'] },
          ] },
          { m: 'yusufi', x: 2.2, z: 1, yon: -60, hareket: ['bekle'], adimlar: [
            { c: 0.5, yon: -110 },
            { c: 1, x: 0.55, z: 0.3, yon: -60 },
            { c: 2, hareket: ['konus'] },
            { c: 4, hareket: ['bekle'] },
            { c: 5, hareket: ['dusun'] },
          ] },
        ],
        esyalar: [
          { tip: 'masa', x: -0.35, z: 0.45, olcek: 0.9 },
          { tip: 'resimKagidi', x: -0.35, y: 0.52, z: 0.45, olcek: 0.8 },
          { tip: 'masa', x: 1.6, z: -0.9, olcek: 0.8 },
          { tip: 'sandalye', x: 1.6, z: -0.4, yon: 180, olcek: 0.8 },
        ],
      },

      // 3 · Yusufi anlar, önerir; birlikte resmi bitirirler, Özi gülümser
      //   c0 nasıl hissettiğini düşünmüş · c1 kendisi de üzülürmüş · c2–4 "Birlikte bitirebiliriz"
      //   c5 Özi gülümsemiş · c6–7 Yusufi önemli bir şey öğrenmiş
      {
        ortam: 'oda', kamera: [0, 1.6, 3.2], hedef: [0, 0.55, 0],
        oyuncular: [
          { m: 'yusufi', x: -0.4, z: -0.35, yon: 15, hareket: ['dusun'], adimlar: [
            { c: 1, hareket: ['bak'] },
            { c: 2, hareket: ['konus'], yon: 40 },
            { c: 4, hareket: ['ciz', 'konus'] },
            { c: 5, hareket: ['ciz', 'salla'], yon: 15 },
          ] },
          { m: 'ozi', x: 0.4, z: -0.35, yon: -15, hareket: ['uzgun'], adimlar: [
            { c: 2, yon: -40 },
            { c: 4.5, hareket: ['ciz'], yon: -15 },
            { c: 5, hareket: ['ciz', 'salla'] },
          ] },
        ],
        esyalar: [
          { tip: 'masa', x: 0, z: 0.2, olcek: 0.85 },
          { tip: 'resimKagidi', x: 0, y: 0.48, z: 0.2, olcek: 1.2 },
          { tip: 'kalem', x: -0.35, y: 0.49, z: 0.35, yon: 30 },
          { tip: 'kalem', x: 0.4, y: 0.49, z: 0.4, yon: -20 },
        ],
        efektler: [{ ad: 'kalpler', adet: 6, genislik: 1.6, c: 5 }, { ad: 'parilti', c: 6 }],
      },

      // 4 · Akşam, bahçede: Yusufi ellerine bakar; resim, çiçek sulama, annesine sarılma…
      //   c0 ellerine bakmış · c1 neler yapabildiğini düşünmüş · c2 resim / sulama / sarılma / el tutma · c3 özel olduğunu fark etmiş
      {
        ortam: 'bahce', kamera: [0.5, 1.4, 3.6], hedef: [0, 0.6, 0],
        oyuncular: [
          { m: 'yusufi', x: -0.3, z: 0, yon: 20, hareket: ['bak'], adimlar: [
            { c: 1, hareket: ['dusun'] },
            { c: 2, hareket: ['kalpCiz'] },
            { c: 2.25, hareket: ['sula'], yon: 35 },
            { c: 2.55, hareket: ['saril'], x: 0.2, z: -0.05, yon: 75 },
            { c: 2.85, hareket: ['elSalla'], yon: 10 },
            { c: 3, hareket: ['bak'] },
            { c: 3.4, hareket: ['zipla'] },
          ] },
          { m: 'anne', x: 0.6, z: -0.35, yon: -25, hareket: ['egil'], adimlar: [
            { c: 2.6, hareket: ['saril', 'egil'], yon: -65 },
            { c: 2.85, hareket: ['egil'], yon: -25 },
          ] },
        ],
        esyalar: [
          { tip: 'saksi', x: 0.02, z: 0.5 },
          KAB,
        ],
        efektler: [{ ad: 'kelebekler', adet: 2 }, { ad: 'kalpler', adet: 5, genislik: 1.2, c: 2.55 }],
      },

      // 5 · Annesi gelir: "Ellerimiz konuşabilseydi…"
      //   c0 annesi yanına gelmiş · c1 anne soruyor · c2 Yusufi düşünmüş · c3 "Bizi sevdiğini söylerdi" · c4 annesi gülümsemiş
      //   c5–7 anne: "Biz senin en yakın arkadaşınız…" · c8 ellerini dokundurmuş · c9–10 "Ellerime iyi bakacağım!"
      {
        ortam: 'gece-oda', kamera: [0.2, 1.4, 3.6], hedef: [0, 0.75, -0.1],
        oyuncular: [
          { m: 'yusufi', x: -0.35, z: 0.05, yon: 15, hareket: ['bak'], adimlar: [
            { c: 0.4, hareket: ['bekle'], yon: 45 },
            { c: 2, hareket: ['dusun'] },
            { c: 3, hareket: ['konus'] },
            { c: 4, hareket: ['bekle'] },
            { c: 8, hareket: ['dokun'], yon: 20 },
            { c: 9, hareket: ['konus'], yon: 40 },
            { c: 10, hareket: ['zipla', 'konus'] },
          ] },
          { m: 'anne', x: 2.2, z: 0.4, yon: -90, hareket: ['bekle'], adimlar: [
            { c: 0, x: 0.5, z: -0.2, yon: -40 },
            { c: 1, hareket: ['egil', 'konus'] },
            { c: 2, hareket: ['egil'] },
            { c: 4, hareket: ['egil', 'salla'] },
            { c: 5, hareket: ['egil', 'konus'] },
            { c: 8, hareket: ['egil'] },
          ] },
        ],
        esyalar: [{ tip: 'hali', x: 0, z: 0.1, olcek: 1.4 }],
        efektler: [{ ad: 'kalpler', adet: 6, genislik: 1.4, c: 8 }],
      },

      // 6 · Okulda iyilik etkinliği: kalemleri toplar, montu giydirir, çiçeği sular
      //   c0 öğretmen etkinlik hazırlamış · c1 "Herkes elleriyle bir iyilik yapsın" · c2 kalemleri toplamış
      //   c3 montunu giymesine yardım · c4 çiçeğe su vermiş · c5 ellerini incelemiş · c6–7 "Benim ellerim sevgi vermek için var"
      {
        ortam: 'bahce', kamera: [0, 1.5, 4.2], hedef: [0, 0.55, 0],
        oyuncular: [
          { m: 'yusufi', x: -0.1, z: 0.1, hareket: ['bekle'], adimlar: [
            { c: 1, hareket: ['bak'] },
            { c: 2, hareket: ['topla'], x: -0.75, z: 0.35, yon: -30 },
            { c: 3, hareket: ['yardim'], x: 0.15, z: -0.3, yon: 100 },
            { c: 4, hareket: ['sula'], x: 0.55, z: 0.45, yon: 65 },
            { c: 5, hareket: ['bak'], x: 0.2, z: 0.3, yon: 0 },
            { c: 6, hareket: ['konus'] },
            { c: 7, hareket: ['dokun', 'konus'] },
          ] },
          { m: 'ozi', x: -1.2, z: 0.1, yon: 35, hareket: ['uzgun'], adimlar: [
            { c: 2.6, hareket: ['elSalla'] },
            { c: 3.2, hareket: ['zipla'] },
          ] },
          { m: 'cocuk', x: 0.75, z: -0.45, yon: -40, hareket: ['bekle'], adimlar: [
            { c: 3, hareket: ['salla'], yon: -90 },
            { c: 3.7, hareket: ['elSalla'], yon: -20 },
          ] },
        ],
        esyalar: [
          { tip: 'saksi', x: 1.1, z: 0.75 },
          KAB,
          { tip: 'kalem', x: -0.85, y: 0.02, z: 0.65, yon: 10, bitis: 2.6 },
          { tip: 'kalem', x: -0.7, y: 0.02, z: 0.8, yon: 70, bitis: 2.6 },
          { tip: 'kalem', x: -1.0, y: 0.02, z: 0.85, yon: -30, bitis: 2.6 },
        ],
        efektler: [{ ad: 'kalpler', adet: 7, c: 6 }],
      },

      // 7 · Ellere küçük görevler: derin nefes, havada kalp çizmek, ayıcığa sarılmak
      //   c0 ellerine görevler vermeye başlamış · c1 nefes → havada şekil → ayıcığa sarılmış
      {
        ortam: 'oda', kamera: [0, 1.4, 3.6], hedef: [0, 0.7, 0],
        oyuncular: [
          { m: 'yusufi', x: -0.2, z: 0, yon: 10, hareket: ['bak'], adimlar: [
            { c: 1, hareket: ['nefes'] },
            { c: 1.33, hareket: ['kalpCiz'] },
            { c: 1.66, hareket: ['saril'], yon: 0 },
          ] },
          { m: 'ayicik', x: -0.95, z: 0.2, yon: 30, golgesiz: true, hareket: ['salla'], adimlar: [
            { c: 1.66, hareket: ['bekle'], x: -0.2, y: 0.32, z: 0.2, yon: 0, kay: true },
          ] },
        ],
        esyalar: [{ tip: 'hali', x: -0.2, z: 0.1, olcek: 1.2 }, { tip: 'yatak', x: 1.8, z: -0.9, yon: -90, olcek: 0.9 }],
        efektler: [
          { ad: 'nefes', x: -0.2, y: 0.6, z: 0, c: 1, bitis: 1.33 },
          { ad: 'havadaKalp', x: -0.55, y: 1.25, z: 0.3, c: 1.33 },
        ],
      },

      // 8 · Gece: Yusufi ayıcığına sarılıyor, gökten yıldızlar kayıyor
      //   c0 her duygunun bir yolu varmış · c1 elleri her gün daha çok güzelliğe dokunmuş
      {
        ortam: 'gece-oda', kamera: [0, 1.3, 3.2], hedef: [0, 0.7, 0],
        oyuncular: [
          { m: 'yusufi', x: -0.2, z: 0.35, yon: 15, hareket: ['saril'], adimlar: [{ c: 1, hareket: ['saril', 'salla'] }] },
          { m: 'ayicik', x: -0.14, y: 0.32, z: 0.57, yon: 10, golgesiz: true, hareket: ['bekle'] },
        ],
        esyalar: [{ tip: 'yatak', x: 0.3, z: -0.4, yon: 90, olcek: 0.95 }],
        efektler: [{ ad: 'kalpler', adet: 5, genislik: 1, c: 1 }, { ad: 'kayanYildizlar', x: 0, y: -2, z: 4, adet: 3 }],
      },

      // 9 · Gökten üç sevgi dolu yıldız düşer; her biri anlatıldığında bir çocuğa gider
      //   c0 üç yıldız düşmüş · c1 kendini anlamaya çalışanlara · c1.33 başkalarını önemseyenlere · c1.66 güzellik katanlara
      {
        ortam: 'gece', kamera: [0, 1.5, 4.4], hedef: [0, 1, 0],
        oyuncular: [
          { m: 'yusufi', x: -0.5, z: 0.2, yon: 10, hareket: ['bekle'], adimlar: [{ c: 1, hareket: ['zipla', 'elSalla'] }] },
          { m: 'ozi', x: 0.45, z: 0.1, yon: -15, hareket: ['bekle'], adimlar: [{ c: 1.33, hareket: ['zipla'] }] },
          { m: 'cocuk', x: 1.35, z: -0.4, yon: -25, hareket: ['bekle'], adimlar: [{ c: 1.66, hareket: ['zipla'] }] },
          { m: 'yildiz', x: -1, y: 2.1, z: -0.8, boy: 0.45, hareket: ['dus', 'yuzer'], gecikme: 0, adimlar: [
            { c: 1, hareket: ['yuzer', 'parla'], x: -0.5, y: 1.35, z: 0.2, kay: true },
          ] },
          { m: 'yildiz', x: 0.1, y: 2.5, z: -1, boy: 0.45, hareket: ['dus', 'yuzer'], gecikme: 0.8, adimlar: [
            { c: 1.33, hareket: ['yuzer', 'parla'], x: 0.45, y: 1.3, z: 0.1, kay: true },
          ] },
          { m: 'yildiz', x: 1.2, y: 2.1, z: -0.8, boy: 0.45, hareket: ['dus', 'yuzer'], gecikme: 1.6, adimlar: [
            { c: 1.66, hareket: ['yuzer', 'parla'], x: 1.35, y: 1.25, z: -0.4, kay: true },
          ] },
        ],
        efektler: [{ ad: 'kayanYildizlar', adet: 5 }, { ad: 'parilti' }, { ad: 'kalpler', adet: 6, c: 1 }],
      },
    ],
  },
};
