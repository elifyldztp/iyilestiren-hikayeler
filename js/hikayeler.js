// İyileştiren Hikayeler – hikaye kitaplığı.
// Yeni hikaye eklemek için:  npm run hikaye-ekle -- "Hikayem.pdf"
// (araç, aşağıdaki işaretin yerine yeni kaydı kendisi yazar)
// Uygulamanın künyesi
window.KUNYE = {
  seslendiren: 'Özlem Şerife BİLGİN',
  ogretmenler: ['Özlem Şerife BİLGİN', 'Elif YILDIZTEPE', 'Yusuf KAYA', 'Pınar ARIK'],
};

// Giriş ekranında seçilebilen davranışlar.
// Her hikâyenin "davranislar" alanına buradaki id'ler yazılır; kişi hangi davranışı seçtiyse o hikâyeleri görür.
// "davranislar" alanı boş olan hikâyeler herkese gösterilir.
// Davranış adları uygulamada yalnızca giriş ekranında ve Ayarlar > "Seçimi değiştir" içinde görünür.
window.DAVRANISLAR = [
  { id: 'tirnak-yeme', ad: 'Tırnak yeme', aciklama: 'Tırnak, parmak ucu veya et yeme' },
  { id: 'duygular', ad: 'Duygularını tanıma', aciklama: 'Korku, öfke, kaygı, kıskançlık, sevgi, empati' },
  { id: 'parmak-emme', ad: 'Parmak emme', aciklama: 'Başparmak ya da parmak emme' },
  { id: 'ofke', ad: 'Öfke patlamaları', aciklama: 'Bağırma, vurma, eşya fırlatma' },
  { id: 'uyku', ad: 'Uykuya dalmakta zorlanma', aciklama: 'Gece korkuları, yalnız uyuyamama' },
  { id: 'yatak-islatma', ad: 'Yatak ıslatma', aciklama: 'Gece tuvalet kontrolü' },
  { id: 'ayrilik', ad: 'Ayrılık kaygısı', aciklama: 'Anne babadan ayrılmakta zorlanma' },
  { id: 'paylasma', ad: 'Paylaşmakta zorlanma', aciklama: 'Oyuncak ve sıra paylaşımı' },
  { id: 'ekran', ad: 'Ekrana fazla bağlılık', aciklama: 'Tablet, telefon, televizyon' },
];

window.HIKAYELER = [
  {
    "id": "minik-eller",
    "baslik": "Minik Eller, Kocaman Bir Kalp",
    "altBaslik": "Empati ve öz şefkat üzerine resimli bir çocuk hikâyesi",
    "aciklama": "Yusufi, çevresindekilerin ne hissettiğini anlamaya çalışan sevimli bir çocuktur. Bir gün sınıf arkadaşı Özi'nin üzgün olduğunu fark eder ve ona elini uzatır. Akşam annesiyle sohbet ederken minik ellerinin ne kadar değerli olduğunu keşfeder; ellerine nazik davranmayı, onlarla iyilik yapmayı ve zor duygularla baş etmeyi öğrenir.",
    "mesaj": "Birinin ne hissettiğini anlamaya çalışmak, ona verilebilecek en güzel hediyelerden biridir. Kendimize de başkalarına davrandığımız kadar nazik davranmalıyız.",
    "temalar": [
      "Empati",
      "Öz şefkat",
      "Duygular",
      "İyilik"
    ],
    "davranislar": [
      "tirnak-yeme"
    ],
    "yas": "4–8 yaş",
    "eklenme": "2026-12-08",
    "sayfalar": [
      {
        "resim": "hikayeler/minik-eller/sayfa-00.jpg",
        "kucuk": "hikayeler/minik-eller/kucuk/sayfa-00.jpg",
        "metin": [
          "Minik Eller, Kocaman Bir Kalp.",
          "Empati ve öz şefkat üzerine resimli bir çocuk hikâyesi"
        ],
        "ses": "hikayeler/minik-eller/ses/sayfa-00.m4a", "video": "video/minik-eller/sayfa-00-flow.mp4",
        "sesZaman": [
          0,
          null
        ],
        "sesSure": 2.86
      },
      {
        "resim": "hikayeler/minik-eller/sayfa-01.jpg",
        "kucuk": "hikayeler/minik-eller/kucuk/sayfa-01.jpg",
        "metin": [
          "Bir varmış, bir yokmuş… Uzak olmayan, rengârenk çiçeklerle dolu küçük bir kasabada Yusufi adında sevimli bir çocuk yaşarmış.",
          "Yusufi'nin en sevdiği şey, çevresindeki insanları gözlemlemekmiş. Arkadaşlarının yüz ifadelerine bakar, onların ne hissettiğini anlamaya çalışırmış."
        ],
        "ses": "hikayeler/minik-eller/ses/sayfa-01.m4a", "video": "video/minik-eller/sayfa-01-flow.mp4",
        "sesZaman": [
          0,
          2.39,
          9.87,
          14.5
        ],
        "sesSure": 20.17
      },
      {
        "resim": "hikayeler/minik-eller/sayfa-02.jpg",
        "kucuk": "hikayeler/minik-eller/kucuk/sayfa-02.jpg",
        "metin": [
          "Bir gün okulda sınıf arkadaşlarından Özi'nin sessizce pencereden dışarı baktığını fark etmiş. Yusufi yanına yaklaşmış.",
          "— Özi, bugün biraz üzgün gibisin. Bir şey mi oldu?",
          "Özi başını eğmiş.",
          "— Resim yaparken herkes benim resmime güldü. Sanırım güzel çizemiyorum, demiş."
        ],
        "ses": "hikayeler/minik-eller/ses/sayfa-02.m4a", "video": "video/minik-eller/sayfa-02-flow.mp4",
        "sesZaman": [
          0,
          6.55,
          8.63,
          10.77,
          12.62,
          14.42,
          17.91
        ],
        "sesSure": 20.63
      },
      {
        "resim": "hikayeler/minik-eller/sayfa-03.jpg",
        "kucuk": "hikayeler/minik-eller/kucuk/sayfa-03.jpg",
        "metin": [
          "Yusufi, Özi'nin gözlerindeki üzüntüyü görünce onun nasıl hissettiğini düşünmüş.",
          "Kendisi de bazen bir şeyleri başaramadığında üzülürmüş.",
          "— Biliyor musun, demiş Yusufi, herkesin güzel yaptığı şeyler farklıdır. Belki senin resmin henüz tamamlanmamıştır. İstersen birlikte bitirebiliriz.",
          "Özi'nin yüzünde küçük bir gülümseme belirmiş. O gün Yusufi çok önemli bir şey öğrenmiş: Birinin ne hissettiğini anlamaya çalışmak, ona verilebilecek en güzel hediyelerden biriymiş."
        ],
        "ses": "hikayeler/minik-eller/ses/sayfa-03.m4a", "video": "video/minik-eller/sayfa-03-flow.mp4",
        "sesZaman": [
          0,
          5.89,
          9.94,
          15.22,
          17.99,
          20.6,
          23.72,
          27.02
        ],
        "sesSure": 33.64
      },
      {
        "resim": "hikayeler/minik-eller/sayfa-04.jpg",
        "kucuk": "hikayeler/minik-eller/kucuk/sayfa-04.jpg",
        "metin": [
          "Akşam eve geldiğinde Yusufi, ellerine bakmış. Küçük parmaklarıyla neler yapabildiğini düşünmüş. Bu ellerle resim yapabiliyor, çiçekleri sulayabiliyor, annesine sarılabiliyor, arkadaşlarının elinden tutabiliyormuş. Ellerinin ne kadar özel olduğunu fark etmiş."
        ],
        "ses": "hikayeler/minik-eller/ses/sayfa-04.m4a", "video": "video/minik-eller/sayfa-04-flow.mp4",
        "sesZaman": [
          0,
          4.03,
          7.59,
          17.31
        ],
        "sesSure": 20.43
      },
      {
        "resim": "hikayeler/minik-eller/sayfa-05.jpg",
        "kucuk": "hikayeler/minik-eller/kucuk/sayfa-05.jpg",
        "metin": [
          "Tam o sırada annesi yanına gelmiş.",
          "— Yusufi, sence ellerimiz de bizimle konuşabilseydi bize ne söylerdi?",
          "Yusufi biraz düşünmüş.",
          "— Bizi sevdiğini söylerdi belki, demiş.",
          "Annesi gülümsemiş.",
          "— Belki de şöyle derdi: “Biz senin en yakın arkadaşınız. Bize nazik davranırsan birlikte çok güzel işler başarabiliriz.”",
          "Yusufi ellerini birbirine nazikçe dokundurmuş.",
          "— O zaman ben de ellerime iyi bakacağım. Çünkü onlar benim en iyi yardımcılarım!"
        ],
        "ses": "hikayeler/minik-eller/ses/sayfa-05.m4a",
        "video": "video/minik-eller/sayfa-05-flow.mp4",
        "sesZaman": [
          0,
          3.2,
          9.38,
          11.41,
          15.43,
          17.11,
          18.89,
          21.47,
          26.32,
          30.26,
          32.84
        ],
        "sesSure": 36.35
      },
      {
        "resim": "hikayeler/minik-eller/sayfa-06.jpg",
        "kucuk": "hikayeler/minik-eller/kucuk/sayfa-06.jpg",
        "metin": [
          "Ertesi gün okulda öğretmeni çocuklara küçük bir etkinlik hazırlamış.",
          "— Bugün herkes elleriyle bir iyilik yapsın, demiş.",
          "Yusufi arkadaşının düşen kalemlerini toplamış. Bir başka arkadaşının montunu giymesine yardım etmiş. Bahçedeki küçük bir çiçeğe su vermiş. Sonra ellerini incelemiş ve kendi kendine şöyle demiş:",
          "“Benim ellerim sevgi vermek, güzellikler yapmak ve iyiliklere dokunmak için var. Onlara nazik davranmak benim sorumluluğum.”"
        ],
        "ses": "hikayeler/minik-eller/ses/sayfa-06.m4a", "video": "video/minik-eller/sayfa-06-flow.mp4",
        "sesZaman": [
          0,
          5.4,
          8.31,
          11.41,
          14.82,
          17.48,
          22.18,
          28.4
        ],
        "sesSure": 31.57
      },
      {
        "resim": "hikayeler/minik-eller/sayfa-07.jpg",
        "kucuk": "hikayeler/minik-eller/kucuk/sayfa-07.jpg",
        "metin": [
          "O günden sonra Yusufi, heyecanlandığında, üzüldüğünde ya da düşüncelere daldığında ellerine küçük görevler vermeye başlamış. Bazen avuçlarını birleştirip derin bir nefes almış, bazen parmaklarıyla havada şekiller çizmiş, bazen de yumuşacık oyuncak ayısına sarılmış."
        ],
        "ses": "hikayeler/minik-eller/ses/sayfa-07.m4a", "video": "video/minik-eller/sayfa-07-flow.mp4",
        "sesZaman": [
          0,
          9.43
        ],
        "sesSure": 19.62
      },
      {
        "resim": "hikayeler/minik-eller/sayfa-08.jpg",
        "kucuk": "hikayeler/minik-eller/kucuk/sayfa-08.jpg",
        "metin": [
          "Çünkü artık biliyormuş ki her duygunun bir yolu, her küçük elin de yapabileceği kocaman iyilikler varmış. Ve Yusufi'nin elleri her geçen gün daha çok güzelliğe dokunmuş."
        ],
        "ses": "hikayeler/minik-eller/ses/sayfa-08.m4a", "video": "video/minik-eller/sayfa-08-flow.mp4",
        "sesZaman": [
          0,
          8.2
        ],
        "sesSure": 12.78
      },
      {
        "resim": "hikayeler/minik-eller/sayfa-09.jpg",
        "kucuk": "hikayeler/minik-eller/kucuk/sayfa-09.jpg",
        "metin": [
          "Gökten üç sevgi dolu yıldız düşmüş: Biri kendini anlamaya çalışan çocuklara, biri başkalarının duygularını önemseyenlere, biri de elleriyle dünyaya güzellik katanlara…"
        ],
        "ses": "hikayeler/minik-eller/ses/sayfa-09.m4a", "video": "video/minik-eller/sayfa-09-flow.mp4",
        "sesZaman": [
          0,
          3.5
        ],
        "sesSure": 13.96
      }
    ],
    "sesAnlatici": "Özlem Şerife BİLGİN"
  },
  {
    "id": "sihirli-eller",
    "baslik": "Yusufi'nin Sihirli Elleri",
    "altBaslik": "Empati, anlayış ve iyilik dolu eller üzerine resimli bir hikâye",
    "aciklama": "Yusufi, arkadaşları Özi ve Elo ile ormanda renkli bloklardan kocaman bir kale yapar. Kule yanlışlıkla yıkılınca önce kızar, sonra arkadaşının ne hissettiğini merak eder. Ellerinin sevgi dağıtmak için ne kadar özel olduğunu keşfeder.",
    "mesaj": "En güçlü eller, başkalarına iyilik yapan ellerdir. Bir arkadaşımızın davranışını beğenmediğimizde onun da duyguları olduğunu hatırlamalıyız.",
    "temalar": [
      "Empati",
      "İyilik",
      "Duygular",
      "Arkadaşlık"
    ],
    "davranislar": [
      "tirnak-yeme"
    ],
    "yas": "4–8 yaş",
    "eklenme": "2026-12-09",
    "sayfalar": [
      {
        "resim": "hikayeler/sihirli-eller/sayfa-00.jpg",
        "kucuk": "hikayeler/sihirli-eller/kucuk/sayfa-00.jpg",
        "metin": [
          "Yusufi'nin Sihirli Elleri.",
          "Empati, anlayış ve iyilik dolu eller üzerine resimli bir hikâye"
        ],
        "ses": "hikayeler/sihirli-eller/ses/sayfa-00.m4a",
        "sesZaman": [
          0,
          2.73
        ],
        "sesSure": 7.7
      },
      {
        "resim": "hikayeler/sihirli-eller/sayfa-01.jpg",
        "kucuk": "hikayeler/sihirli-eller/kucuk/sayfa-01.jpg",
        "metin": [
          "Bir varmış, bir yokmuş. Rengârenk çiçeklerin açtığı, kuşların neşeyle şarkı söylediği güzel bir ormanda Yusufi adında sevimli bir çocuk yaşarmış.",
          "Yusufi oyun oynamayı, arkadaşları Özi ve Elo ile gülmeyi, yeni şeyler keşfetmeyi çok severmiş. Ama bazen bir şey istediğinde hemen olmasını beklermiş. Bazen de arkadaşları onun istediği gibi davranmadığında içinde kocaman bir bulut oluşurmuş.",
          "Bir gün Yusufi, ormandaki arkadaşları Özi ve Elo ile birlikte renkli bloklardan kocaman bir kale yapmaya başlamış."
        ],
        "ses": "hikayeler/sihirli-eller/ses/sayfa-01.m4a",
        "sesZaman": [
          0,
          2.76,
          11.85,
          19.36,
          23.4,
          30.4
        ],
        "sesSure": 37.87
      },
      {
        "resim": "hikayeler/sihirli-eller/sayfa-02.jpg",
        "kucuk": "hikayeler/sihirli-eller/kucuk/sayfa-02.jpg",
        "metin": [
          "Yusufi kalenin en yüksek kulesini yapıyormuş. Tam son bloğu yerleştirecekken arkadaşı Özi yanlışlıkla kuleye dokunmuş ve bloklar yere dağılmış. Yusufi çok şaşırmış. Kaşları çatılmış, elleri sıkılmış.",
          "Özi'nin yüzüne bakmış. Özi'nin gözleri dolmuş, başı öne eğilmiş. Yusufi bir an durmuş. Özi'nin neden böyle göründüğünü merak etmiş.",
          "“Acaba Özi şimdi ne hissediyor?” diye düşünmüş.",
          "Biraz önce neşeyle gülümseyen arkadaşının şimdi üzgün olduğunu fark etmiş."
        ],
        "ses": "hikayeler/sihirli-eller/ses/sayfa-02.m4a",
        "sesZaman": [
          0,
          3.82,
          11.44,
          13.1,
          16.69,
          18.39,
          21.31,
          22.93,
          25.66,
          27.71,
          29.12
        ],
        "sesSure": 34.37
      },
      {
        "resim": "hikayeler/sihirli-eller/sayfa-03.jpg",
        "kucuk": "hikayeler/sihirli-eller/kucuk/sayfa-03.jpg",
        "metin": [
          "Yusufi'nin aklına öğretmeninin bir gün söylediği söz gelmiş:",
          "“Her insanın kalbinde görünmeyen bir duygu bahçesi vardır. Güzel sözler ve sevgi bu bahçede çiçekler açtırır. Anlayış ve şefkat ise o çiçekleri büyütür.”",
          "Yusufi ellerine bakmış. Öğretmeni ona ellerinin ne kadar özel olduğunu anlatmıştı.",
          "Ellerimizle bir arkadaşımıza yardım edebilir, düşen bir oyuncağı yerden alabilir, sevdiğimiz birine sarılabilir ve birinin yüzünü güldürebilirmişiz."
        ],
        "ses": "hikayeler/sihirli-eller/ses/sayfa-03.m4a",
        "sesZaman": [
          0,
          4.62,
          8.63,
          12.51,
          16.45,
          18.39,
          21.93
        ],
        "sesSure": 31.33
      },
      {
        "resim": "hikayeler/sihirli-eller/sayfa-04.jpg",
        "kucuk": "hikayeler/sihirli-eller/kucuk/sayfa-04.jpg",
        "metin": [
          "Yusufi yavaşça Özi'ye yaklaşmış. “Üzüldün mü Özi?” diye sormuş. Özi başını sallamış:",
          "“Ben de seninle ve Elo ile güzel bir kale yapmak istiyordum. Yanlışlıkla oldu.”",
          "“Üzülme Özi, birlikte yeniden yapabiliriz.” demiş Yusufi.",
          "Üç arkadaş blokları toplamaya başlamış. Yusufi büyük parçaları taşımış, Özi ve Elo da renkli parçaları yerleştirmiş. Bir süre sonra kale eskisinden bile güzel olmuş. Yusufi o gün çok önemli bir şey öğrenmiş: Bir arkadaşımızın davranışını beğenmediğimizde onun da duyguları olduğunu hatırlamalıymışız. Çünkü herkes bazen üzülür, bazen heyecanlanır, bazen de istemeden hata yapabilirmiş."
        ],
        "ses": "hikayeler/sihirli-eller/ses/sayfa-04.m4a",
        "sesZaman": [
          0,
          2.77,
          3.57,
          4.98,
          6.9,
          10.47,
          12.42,
          14.8,
          16.17,
          19.13,
          24.59,
          28.22,
          31.71,
          37.72
        ],
        "sesSure": 44.81
      },
      {
        "resim": "hikayeler/sihirli-eller/sayfa-05.jpg",
        "kucuk": "hikayeler/sihirli-eller/kucuk/sayfa-05.jpg",
        "metin": [
          "Akşam eve dönerken Yusufi ellerini açmış, parmaklarını tek tek incelemiş. “Benim ellerim ne kadar güzel işler yapabiliyor!” demiş.",
          "Annesi gülümseyerek sormuş: “Bugün ellerinle neler yaptın Yusufi?”",
          "Yusufi heyecanla anlatmış: “Arkadaşlarıma yardım ettim, blokları topladım, kalemizi yeniden yaptım. Bir de Özi'nin üzgün olduğunu fark ettim.”",
          "Annesi Yusufi'ye sarılmış: “İşte benim güzel yürekli Yusufi'm. Başkalarının kalbini anlayabilmek çok özel bir yetenektir.”"
        ],
        "ses": "hikayeler/sihirli-eller/ses/sayfa-05.m4a",
        "sesZaman": [
          0,
          6.74,
          9.33,
          10.9,
          13.36,
          16.3,
          18.37,
          23.44,
          26.52,
          28.45,
          31.07
        ],
        "sesSure": 35.18
      },
      {
        "resim": "hikayeler/sihirli-eller/sayfa-06.jpg",
        "kucuk": "hikayeler/sihirli-eller/kucuk/sayfa-06.jpg",
        "metin": [
          "Yusufi o gece yatağına uzanırken kendi kendine söz vermiş: “Ellerim sevgi dağıtacak, arkadaşlarıma mutluluk verecek. Birinin duygularını merak edeceğim ve onları anlamaya çalışacağım.” Ve Yusufi, o günden sonra ellerinin ne kadar güzel şeyler yapabildiğini her gün yeniden keşfetmiş. Çünkü artık biliyormuş: En güçlü eller, başkalarına iyilik yapan ellerdir.",
          "Gökten üç yıldız düşmüş. Biri Yusufi'ye, biri Özi ile Elo'ya, biri de arkadaşlarının kalbini anlamayı öğrenen bütün çocuklara…"
        ],
        "ses": "hikayeler/sihirli-eller/ses/sayfa-06.m4a",
        "sesZaman": [
          0,
          4.92,
          8.8,
          13.31,
          19.82,
          21.79,
          26.33,
          28.73
        ],
        "sesSure": 37
      }
    ],
    "sesAnlatici": "Özlem Şerife BİLGİN"
  },
  {
    "id": "elo-iyilik-eller",
    "baslik": "Elo ve İyilik Yapan Eller",
    "altBaslik": "Yardımlaşma, paylaşma ve iyilik dolu eller üzerine resimli bir hikâye",
    "aciklama": "Elo, elleriyle oyun oynamayı ve resim yapmayı çok seven meraklı bir çocuktur. Sınıfta makasını bulamayan Özi'nin üzüldüğünü fark edince kendi makasını onunla paylaşır, ardından oyuncak kutusunu taşımakta zorlanan Yusufi'ye yardım eder. Elleriyle yapabileceği en güzel şeyin bir başkasını mutlu etmek olduğunu keşfeder.",
    "mesaj": "Ellerimiz bize verilmiş çok güzel bir hediyedir. Onlarla yaptığımız en güzel şey, bir başkasının kalbini mutlu etmektir.",
    "temalar": [
      "Yardımlaşma",
      "Paylaşma",
      "İyilik",
      "Arkadaşlık"
    ],
    "davranislar": [
      "tirnak-yeme"
    ],
    "yas": "4–8 yaş",
    "eklenme": "2026-12-18",
    "sayfalar": [
      {
        "resim": "hikayeler/elo-iyilik-eller/sayfa-00.jpg",
        "kucuk": "hikayeler/elo-iyilik-eller/kucuk/sayfa-00.jpg",
        "metin": [
          "Elo ve İyilik Yapan Eller.",
          "Yardımlaşma, paylaşma ve iyilik dolu eller üzerine resimli bir hikâye"
        ],
        "ses": "hikayeler/elo-iyilik-eller/ses/sayfa-00.m4a",
        "sesZaman": [
          0,
          2.61
        ],
        "sesSure": 7.62
      },
      {
        "resim": "hikayeler/elo-iyilik-eller/sayfa-01.jpg",
        "kucuk": "hikayeler/elo-iyilik-eller/kucuk/sayfa-01.jpg",
        "metin": [
          "Bir varmış, bir yokmuş… Elo adında meraklı, sevimli bir çocuk varmış. Elo elleriyle oyun oynamayı, resim yapmayı ve oyuncaklarını keşfetmeyi çok severmiş.",
          "Bir gün öğretmeni sınıfa rengârenk kâğıtlar getirmiş.",
          "“Çocuklar, bugün ellerimizle birbirinden güzel şeyler hazırlayacağız.” demiş.",
          "Elo hemen kâğıtların başına geçmiş."
        ],
        "ses": "hikayeler/elo-iyilik-eller/ses/sayfa-01.m4a",
        "sesZaman": [
          0,
          2.61,
          6.77,
          12.68,
          16.92,
          21.46,
          22.5
        ],
        "sesSure": 24.95
      },
      {
        "resim": "hikayeler/elo-iyilik-eller/sayfa-02.jpg",
        "kucuk": "hikayeler/elo-iyilik-eller/kucuk/sayfa-02.jpg",
        "metin": [
          "Yanındaki arkadaşı Özi ise makasını bulamadığı için üzgünmüş. Bir süre etrafına bakınmış ama kimse fark etmemiş.",
          "Elo, Özi'nin üzgün olduğunu görünce ona yaklaşmış.",
          "“Bir şey mi oldu?” diye sormuş.",
          "Özi, “Ben de güzel bir resim yapmak istiyorum ama makasımı bulamıyorum.” demiş."
        ],
        "ses": "hikayeler/elo-iyilik-eller/ses/sayfa-02.m4a",
        "sesZaman": [
          0,
          4.37,
          9.25,
          12.97,
          14.29,
          15.44,
          20.84
        ],
        "sesSure": 21.65
      },
      {
        "resim": "hikayeler/elo-iyilik-eller/sayfa-03.jpg",
        "kucuk": "hikayeler/elo-iyilik-eller/kucuk/sayfa-03.jpg",
        "metin": [
          "Elo hemen kendi makasını uzatmış. Özi'nin yüzünde kocaman bir gülümseme belirmiş.",
          "İki arkadaş aynı masada neşeyle kâğıtlarını kesip birbirinden güzel resimler hazırlamaya başlamış."
        ],
        "ses": "hikayeler/elo-iyilik-eller/ses/sayfa-03.m4a",
        "sesZaman": [
          0,
          2.98,
          6.23
        ],
        "sesSure": 13.78
      },
      {
        "resim": "hikayeler/elo-iyilik-eller/sayfa-04.jpg",
        "kucuk": "hikayeler/elo-iyilik-eller/kucuk/sayfa-04.jpg",
        "metin": [
          "Öğretmeni bu güzel davranışı görünce gülümseyerek şöyle demiş:",
          "“Biliyor musunuz çocuklar, ellerimiz bize çok güzel bir hediye. Onlarla arkadaşlarımıza yardım edebilir, birinin düşen eşyasını alabilir, sevdiklerimize sarılabilir ve güzellikler oluşturabiliriz.”"
        ],
        "ses": "hikayeler/elo-iyilik-eller/ses/sayfa-04.m4a",
        "sesZaman": [
          0,
          4.42,
          9.04
        ],
        "sesSure": 18.34
      },
      {
        "resim": "hikayeler/elo-iyilik-eller/sayfa-05.jpg",
        "kucuk": "hikayeler/elo-iyilik-eller/kucuk/sayfa-05.jpg",
        "metin": [
          "Biraz sonra sınıfa yeni gelen Yusufi adındaki bir çocuk, oyuncak kutusunu taşımakta zorlanmış.",
          "Elo hemen yanına gitmiş ve kutunun diğer ucundan tutmuş. Yusufi sevinçle gülümsemiş.",
          "Elo o gün çok önemli bir şey öğrenmiş: Ellerimizle yaptığımız en güzel şey, bir başkasının kalbini mutlu etmekmiş."
        ],
        "ses": "hikayeler/elo-iyilik-eller/ses/sayfa-05.m4a",
        "sesZaman": [
          0,
          6.69,
          10.35,
          12.93,
          15.87
        ],
        "sesSure": 21.06
      },
      {
        "resim": "hikayeler/elo-iyilik-eller/sayfa-06.jpg",
        "kucuk": "hikayeler/elo-iyilik-eller/kucuk/sayfa-06.jpg",
        "metin": [
          "Eve dönerken annesinin elini tutmuş ve heyecanla konuşmuş:",
          "“Anneciğim, ellerimle bugün iki kişiyi mutlu ettim. Yarın daha çok iyilik yapmak istiyorum!” demiş.",
          "Annesi gülümseyerek Elo'ya sarılmış."
        ],
        "ses": "hikayeler/elo-iyilik-eller/ses/sayfa-06.m4a",
        "sesZaman": [
          0,
          5,
          8.46,
          10.75,
          12.08
        ],
        "sesSure": 14.67
      },
      {
        "resim": "hikayeler/elo-iyilik-eller/sayfa-07.jpg",
        "kucuk": "hikayeler/elo-iyilik-eller/kucuk/sayfa-07.jpg",
        "metin": [
          "O günden sonra Elo ellerini sevgiyle, dikkatle ve iyilik yapmak için kullanmış.",
          "Çünkü Elo artık biliyormuş: En güzel izler, başkalarının kalbinde bıraktığımız güzel izlerdir."
        ],
        "ses": "hikayeler/elo-iyilik-eller/ses/sayfa-07.m4a",
        "sesZaman": [
          0,
          6.48,
          8.48
        ],
        "sesSure": 13.69
      }
    ],
    "sesAnlatici": "Özlem Şerife BİLGİN"
  },
  {
    "id": "yardimsever-eller",
    "baslik": "Yusufi, Özi, Elo ve Yardımsever Eller",
    "altBaslik": "Yardımlaşma, dayanışma ve iyilik dolu eller üzerine resimli bir hikâye",
    "aciklama": "Yusufi, Özi ve Elo okulda elleriyle birbirinden güzel şeyler hazırlarken hem birbirlerine hem de sınıfa yeni gelen küçük bir öğrenciye yardım eder. Bahçede oyuncak arabasını kaybeden bir çocuğu da mutlu eden üç arkadaş, ellerini iyilik yapmak için kullanacaklarına söz verir.",
    "mesaj": "Ellerimizle sevgi gösterebilir, iyilik yapabilir ve arkadaşlarımıza destek olabiliriz. En güzel mutluluk, bir başkasının gülümsemesine sebep olabilmektir.",
    "temalar": [
      "Yardımlaşma",
      "Dayanışma",
      "İyilik",
      "Arkadaşlık"
    ],
    "davranislar": [
      "tirnak-yeme"
    ],
    "yas": "4–8 yaş",
    "eklenme": "2026-12-18",
    "sayfalar": [
      {
        "resim": "hikayeler/yardimsever-eller/sayfa-00.jpg",
        "kucuk": "hikayeler/yardimsever-eller/kucuk/sayfa-00.jpg",
        "metin": [
          "Yusufi, Özi, Elo ve Yardımsever Eller.",
          "Yardımlaşma, dayanışma ve iyilik dolu eller üzerine resimli bir hikâye"
        ],
        "ses": "hikayeler/yardimsever-eller/ses/sayfa-00.m4a",
        "sesZaman": [
          0,
          4.7
        ],
        "sesSure": 10.32
      },
      {
        "resim": "hikayeler/yardimsever-eller/sayfa-01.jpg",
        "kucuk": "hikayeler/yardimsever-eller/kucuk/sayfa-01.jpg",
        "metin": [
          "Bir varmış, bir yokmuş… Uzaklarda, rengârenk çiçeklerin açtığı, kuşların neşeyle şarkı söylediği güzel bir mahallede Yusufi, Özi ve Elo adında üç arkadaş yaşarmış.",
          "Birlikte oyun oynamayı, resim yapmayı ve yeni şeyler keşfetmeyi çok severlermiş."
        ],
        "ses": "hikayeler/yardimsever-eller/ses/sayfa-01.m4a",
        "sesZaman": [
          0,
          2.8,
          14.22
        ],
        "sesSure": 20.39
      },
      {
        "resim": "hikayeler/yardimsever-eller/sayfa-02.jpg",
        "kucuk": "hikayeler/yardimsever-eller/kucuk/sayfa-02.jpg",
        "metin": [
          "Bir sabah okula gittiklerinde öğretmenleri masaların üzerine rengârenk kartonlar, boyalar, yapıştırıcılar ve süslemeler yerleştirmiş.",
          "“Bugün ellerimizi kullanarak çok güzel bir etkinlik yapacağız. Birbirimizi mutlu edecek güzellikler hazırlayacağız.” demiş.",
          "Yusufi bir çiçek, Özi bir kelebek, Elo ise küçük bir ev yapmaya başlamış."
        ],
        "ses": "hikayeler/yardimsever-eller/ses/sayfa-02.m4a",
        "sesZaman": [
          0,
          10.98,
          15.36,
          18.17,
          19.77
        ],
        "sesSure": 26.45
      },
      {
        "resim": "hikayeler/yardimsever-eller/sayfa-03.jpg",
        "kucuk": "hikayeler/yardimsever-eller/kucuk/sayfa-03.jpg",
        "metin": [
          "Tam o sırada Özi'nin kalemleri yere düşmüş, Elo da yapıştırıcının kapağını açmakta zorlanmış.",
          "Yusufi kendi çalışmasını bir kenara bırakmış. Özi'nin kalemlerini birlikte toplamış, ardından Elo'ya da yardım etmiş. Özi ve Elo teşekkür ederek gülümsemişler."
        ],
        "ses": "hikayeler/yardimsever-eller/ses/sayfa-03.m4a",
        "sesZaman": [
          0,
          7.27,
          10.76,
          15.68
        ],
        "sesSure": 19.26
      },
      {
        "resim": "hikayeler/yardimsever-eller/sayfa-04.jpg",
        "kucuk": "hikayeler/yardimsever-eller/kucuk/sayfa-04.jpg",
        "metin": [
          "Bir süre sonra sınıfa yeni gelen küçük bir öğrenci, yaptığı resmi panoya asmak istemiş ama resmini tutmakta zorlanıyormuş.",
          "Özi bunu hemen fark etmiş ve yanına gitmiş. Elo da gerekli malzemeleri getirmiş, Yusufi resmin düzgün durmasına yardım etmiş. Küçük çocuk resmini panoda görünce çok sevinmiş."
        ],
        "ses": "hikayeler/yardimsever-eller/ses/sayfa-04.m4a",
        "sesZaman": [
          0,
          8.88,
          12.43,
          18.57
        ],
        "sesSure": 22.63
      },
      {
        "resim": "hikayeler/yardimsever-eller/sayfa-05.jpg",
        "kucuk": "hikayeler/yardimsever-eller/kucuk/sayfa-05.jpg",
        "metin": [
          "Öğretmenleri bu dayanışmayı görünce gülümseyerek şöyle demiş:",
          "“Ellerimiz yalnızca kendimiz için değil, başkalarının hayatını güzelleştirmek için de var. Bir arkadaşımıza yardım etmek, bir çiçeği sulamak, sevdiklerimize sarılmak ve güzel şeyler üretmek ellerimizle yapabileceğimiz iyiliklerdir.”"
        ],
        "ses": "hikayeler/yardimsever-eller/ses/sayfa-05.m4a",
        "sesZaman": [
          0,
          5.05,
          11.23
        ],
        "sesSure": 21.57
      },
      {
        "resim": "hikayeler/yardimsever-eller/sayfa-06.jpg",
        "kucuk": "hikayeler/yardimsever-eller/kucuk/sayfa-06.jpg",
        "metin": [
          "Öğle arasında bahçede oyuncak arabasını kaybettiği için üzgün oturan küçük bir çocuk görmüşler. Elo onun üzgün yüzünü fark etmiş. Üç arkadaş yanına gidip nasıl yardımcı olabileceklerini sormuşlar.",
          "Birlikte bahçeyi aramışlar. Ardından Elo arabayı çalılıkların yanında bulmuş. Yusufi arabayı çocuğa uzatmış, Özi de onun sevincine ortak olmuş."
        ],
        "ses": "hikayeler/yardimsever-eller/ses/sayfa-06.m4a",
        "sesZaman": [
          0,
          6.6,
          9.05,
          13.78,
          16.14,
          19.8
        ],
        "sesSure": 25.32
      },
      {
        "resim": "hikayeler/yardimsever-eller/sayfa-07.jpg",
        "kucuk": "hikayeler/yardimsever-eller/kucuk/sayfa-07.jpg",
        "metin": [
          "Günün sonunda öğretmenleri çocuklara elleriyle yaptıkları en güzel şeyi sormuş.",
          "Yusufi arkadaşlarına yardım ettiğini, Özi küçük çocuğun resmini asmasına destek olduğunu, Elo ise kaybolan oyuncağı bulduklarını heyecanla anlatmış."
        ],
        "ses": "hikayeler/yardimsever-eller/ses/sayfa-07.m4a",
        "sesZaman": [
          0,
          5.77
        ],
        "sesSure": 16.8
      },
      {
        "resim": "hikayeler/yardimsever-eller/sayfa-08.jpg",
        "kucuk": "hikayeler/yardimsever-eller/kucuk/sayfa-08.jpg",
        "metin": [
          "Okuldan sonra üç arkadaş birlikte yürürken ellerini birbirlerinin ellerinin üzerine koymuşlar ve söz vermişler:",
          "“Ellerimizi iyilik yapmak, yardım etmek, paylaşmak ve sevgimizi göstermek için kullanacağız!”",
          "Çünkü artık biliyorlarmış: Ellerimizle sevgi gösterebilir, iyilik yapabilir ve arkadaşlarımıza destek olabiliriz. En güzel mutluluk, bir başkasının yüzündeki gülümsemeye sebep olabilmektir."
        ],
        "ses": "hikayeler/yardimsever-eller/ses/sayfa-08.m4a",
        "sesZaman": [
          0,
          8.03,
          14.6,
          17.17,
          23.16
        ],
        "sesSure": 28.89
      }
    ],
    "sesAnlatici": "Özlem Şerife BİLGİN"
  },
  {
    "id": "mavi-kus",
    "baslik": "Mavi Kuşun Parlak Tüyleri",
    "altBaslik": "Kendini sevme, paylaşma ve herkesin özel olduğunu keşfetme üzerine sıcak bir hikâye",
    "aciklama": "Neşeli Orman'da yaşayan minik mavi kuş Pırpır, ormana yeni gelen Gökkuşağı'nın parlak tüylerini görünce kendisinin de yeterince özel olup olmadığını merak eder. Bilge Kaplumbağa ile konuşunca başkasının parlaklığının kendi güzelliğini azaltmadığını anlar ve Gökkuşağı ile arkadaş olur.",
    "mesaj": "Başkalarının güzel özellikleri bizim güzelliğimizi azaltmaz. Herkes kendine göre özeldir.",
    "temalar": [
      "Duygular",
      "Öz şefkat",
      "Arkadaşlık"
    ],
    "davranislar": [
      "duygular"
    ],
    "yas": "3–6 yaş",
    "eklenme": "2026-12-19",
    "aile": {
      "baslik": "Aileler ve Eğitimciler İçin Sohbet Soruları",
      "maddeler": [
        "Pırpır, Gökkuşağı'nın parlak tüylerini gördüğünde ne hissetti? Sence bu duygu nasıl bir histir?",
        "Bilge Kaplumbağa, gökyüzü ve güneş örneğini verirken Pırpır'a ne anlatmak istedi?",
        "Senin arkadaşlarının çok sevdiğin hangi güzel özellikleri var? Peki, senin en sevdiğin ve seni özel kılan özelliğin nedir?"
      ],
      "kapanis": ""
    },
    "sayfalar": [
      {
        "resim": "hikayeler/mavi-kus/sayfa-00.jpg",
        "kucuk": "hikayeler/mavi-kus/kucuk/sayfa-00.jpg",
        "metin": [
          "Mavi Kuşun Parlak Tüyleri.",
          "Kendini sevme, paylaşma ve herkesin özel olduğunu keşfetme üzerine sıcak bir hikâye"
        ],
        "ses": "hikayeler/mavi-kus/ses/sayfa-00.m4a",
        "sesZaman": [
          0.3,
          2.8
        ],
        "sesSure": 9.42
      },
      {
        "resim": "hikayeler/mavi-kus/sayfa-01.jpg",
        "kucuk": "hikayeler/mavi-kus/kucuk/sayfa-01.jpg",
        "metin": [
          "Bir varmış, bir yokmuş. Yemyeşil ağaçların, rengârenk çiçeklerin ve pırıl pırıl derelerin olduğu Neşeli Orman'da minik bir mavi kuş yaşarmış.",
          "Adı Pırpır'mış. Pırpır'ın kanatları gökyüzü gibi mavi, sesi ise rüzgârda sallanan ziller gibi tatlıymış. Her sabah erkenden uyanır, dalların arasında neşeyle şarkı söylermiş."
        ],
        "ses": "hikayeler/mavi-kus/ses/sayfa-01.m4a",
        "sesZaman": [
          0.3,
          2.8,
          12.41,
          14.33,
          22.29
        ],
        "sesSure": 28.52
      },
      {
        "resim": "hikayeler/mavi-kus/sayfa-02.jpg",
        "kucuk": "hikayeler/mavi-kus/kucuk/sayfa-02.jpg",
        "metin": [
          "Bir bahar sabahı ormana yeni bir kuş gelmiş. Bu kuşun adı Gökkuşağı'ymış.",
          "Gökkuşağı'nın tüyleri güneş ışığı gibi sapsarı, uçları ise çiçek yaprakları gibi turuncuymuş. Güneş doğduğunda tüyleri pırıl pırıl parlıyormuş. Ormandaki tüm hayvanlar onun yanına toplanıp “Ne kadar güzel parlıyorsun!” diye gülümsemişler.",
          "Pırpır da dalın üzerinden onlara bakmış. Gökkuşağı'nın parlak tüylerini çok beğenmiş. İçinde minik, sıcak bir merak ve hafif bir kıpırtı uyanmış. Kendi kendine,",
          "“Acaba benim de öyle parlak sarı tüylerim olsa nasıl olurdu? Arkadaşlarım en çok onunla mı oynayacak?” diye düşünmüş. Bir an için kanatlarını hafifçe toplamış ve sessizce etrafı izlemiş."
        ],
        "ses": "hikayeler/mavi-kus/ses/sayfa-02.m4a",
        "sesZaman": [
          0.3,
          3.6,
          6.48,
          13.53,
          17.9,
          23.47,
          25.44,
          28.33,
          31.51,
          36.58,
          38.16,
          41.91,
          45.15,
          46.75
        ],
        "sesSure": 52.43
      },
      {
        "resim": "hikayeler/mavi-kus/sayfa-03.jpg",
        "kucuk": "hikayeler/mavi-kus/kucuk/sayfa-03.jpg",
        "metin": [
          "O sırada ağacın altındaki yosunlu taşta dinlenen Bilge Kaplumbağa, Pırpır'ın bu hâlini fark etmiş. Gülümseyerek ona seslenmiş:",
          "“Merhaba sevgili Pırpır! Bugün sesin her zamankinden biraz daha sessiz gibi. Gel, birlikte güneşte ısınalım ve sohbet edelim.”",
          "Pırpır süzülerek yanına konmuş ve içindeki o minik düşünceyi paylaşmış:",
          "“Gökkuşağı'nın tüyleri güneş gibi parlıyor. Herkes ona bakıp hayran kalıyor. Ben de onun gibi parlak olmak isterdim. Acaba ben yeterince özel miyim?”"
        ],
        "ses": "hikayeler/mavi-kus/ses/sayfa-03.m4a",
        "sesZaman": [
          0.3,
          6.75,
          10.04,
          12.14,
          15.6,
          20.17,
          25.71,
          28.83,
          31.15,
          33.96
        ],
        "sesSure": 36.97
      },
      {
        "resim": "hikayeler/mavi-kus/sayfa-04.jpg",
        "kucuk": "hikayeler/mavi-kus/kucuk/sayfa-04.jpg",
        "metin": [
          "Bilge Kaplumbağa yumuşak bir sesle yanıt vermiş:",
          "“Sevgili Pırpır, hissettiğin bu duygu çok doğal. Bazen bir arkadaşımızın güzel bir özelliğini görünce bizim de öyle olmasını isteyebiliriz. Şimdi gözlerini kapat ve gökyüzüne bak. Gökyüzünde hem parlak bir güneş hem de masmavi bir gökyüzü var, değil mi? Güneş ışığıyla ısıtır, mavi gökyüzü ise herkese huzur verir. İkisi bir arada olduğunda gün daha da güzelleşir.”"
        ],
        "ses": "hikayeler/mavi-kus/ses/sayfa-04.m4a",
        "sesZaman": [
          0.3,
          4.25,
          8.19,
          14.43,
          17.64,
          23.41,
          28.31
        ],
        "sesSure": 32.15
      },
      {
        "resim": "hikayeler/mavi-kus/sayfa-05.jpg",
        "kucuk": "hikayeler/mavi-kus/kucuk/sayfa-05.jpg",
        "metin": [
          "Pırpır gülümseyerek başını sallamış. Kendi tüylerine bakmış; gökyüzü gibi serin ve yumuşacıkmış.",
          "Derin bir nefes almış ve:",
          "“Demek ki onun parlaklığı benim güzelliğimi azaltmıyor!” demiş.",
          "İçindeki o minik kıpırtı yerini büyük bir neşeye bırakmış."
        ],
        "ses": "hikayeler/mavi-kus/ses/sayfa-05.m4a",
        "sesZaman": [
          0.3,
          2.97,
          7.97,
          10,
          13.55,
          14.76
        ],
        "sesSure": 19.85
      },
      {
        "resim": "hikayeler/mavi-kus/sayfa-06.jpg",
        "kucuk": "hikayeler/mavi-kus/kucuk/sayfa-06.jpg",
        "metin": [
          "Hemen kanat çırpıp Gökkuşağı'nın yanına uçmuş.",
          "“Merhaba Gökkuşağı! Neşeli Orman'a hoş geldin. Tüylerin güneş gibi harika görünüyor! İstersen sana en güzel şarkımı söyleyeyim, birlikte ormanı gezelim mi?” demiş.",
          "Gökkuşağı sevinçle kanatlarını açmış: “Çok teşekkür ederim Pırpır! Senin sesin de dere suyu gibi huzurlu. Seninle arkadaş olmak harika olacak!”"
        ],
        "ses": "hikayeler/mavi-kus/ses/sayfa-06.m4a",
        "sesZaman": [
          0.3,
          3.34,
          4.78,
          6.46,
          9.27,
          13.8,
          14.81,
          17.26,
          18.88,
          21.6
        ],
        "sesSure": 24.76
      },
      {
        "resim": "hikayeler/mavi-kus/sayfa-07.jpg",
        "kucuk": "hikayeler/mavi-kus/kucuk/sayfa-07.jpg",
        "metin": [
          "O günden sonra Gökkuşağı parlak tüyleriyle ormana neşe saçmış, Pırpır ise tatlı şarkılarıyla herkesin yüzünü güldürmüş.",
          "İki dost el ele verince Neşeli Orman eskisinden de güzel bir yer olmuş."
        ],
        "ses": "hikayeler/mavi-kus/ses/sayfa-07.m4a",
        "sesZaman": [
          0.3,
          9.14
        ],
        "sesSure": 15.55
      },
      {
        "resim": "hikayeler/mavi-kus/sayfa-08.jpg",
        "kucuk": "hikayeler/mavi-kus/kucuk/sayfa-08.jpg",
        "metin": [
          "Gökten üç elma düşmüş; biri kendini sevene, biri arkadaşını kutlayana, biri de bu masalı gülümseyerek dinleyene…"
        ],
        "ses": "hikayeler/mavi-kus/ses/sayfa-08.m4a",
        "sesZaman": [
          0.3
        ],
        "sesSure": 10.04
      }
    ]
  },
  {
    "id": "ruzgarli-gun",
    "baslik": "Rüzgârlı Günün Sıcak Nefesi",
    "altBaslik": "Öfke duygusunu tanıma, yavaşlama ve yeniden gülümseme üzerine sıcacık bir hikâye",
    "aciklama": "Yusufi'nin özenle yaptığı kâğıt yelkenli, rüzgârla uçup ıslanınca içinde sıcak ve hızlı bir duygu yükselir: öfke. Anneannesi ona çiçek koklar gibi nefes alıp mum serinletir gibi üflemeyi öğretir. Sakinleşen Yusufi, yelkenlisini onarıp yeniden yüzdürür.",
    "mesaj": "Öfkelenmek çok doğaldır. Yavaşlayıp derin nefes aldığımızda içimizdeki sıcak enerjiyi yumuşatabiliriz.",
    "temalar": [
      "Duygular",
      "Sakinleşme"
    ],
    "davranislar": [
      "duygular"
    ],
    "yas": "3–6 yaş",
    "eklenme": "2026-12-19",
    "aile": {
      "baslik": "Aileler ve Eğitimciler İçin Oyun ve Sohbet Önerileri",
      "maddeler": [
        "Çiçek ve Mum Oyunu: Öfke hissettiğinde burnundan derin bir çiçek kokusu al, ardından ağzından yavaşça bir mum söndürür gibi üfle.",
        "Sohbet Sorusu: Yusufi'nin yelkenlisi rüzgârda uçtuğunda bedeninde neler değişti? Sen de bazen böyle sıcak bir duygu hisseder misin?",
        "Birlikte Keşfet: Sakinleşmek için nefes almak dışında neler yapabiliriz? (Sarılmak, biraz su içmek, pencereden bulutları izlemek gibi.)"
      ],
      "kapanis": "Derin bir nefes alan, kalbini dinleyen ve her zaman yeniden deneyen tüm çocuklara…"
    },
    "sayfalar": [
      {
        "resim": "hikayeler/ruzgarli-gun/sayfa-00.jpg",
        "kucuk": "hikayeler/ruzgarli-gun/kucuk/sayfa-00.jpg",
        "metin": [
          "Rüzgârlı Günün Sıcak Nefesi.",
          "Öfke duygusunu tanıma, yavaşlama ve yeniden gülümseme üzerine sıcacık bir hikâye"
        ]
      },
      {
        "resim": "hikayeler/ruzgarli-gun/sayfa-01.jpg",
        "kucuk": "hikayeler/ruzgarli-gun/kucuk/sayfa-01.jpg",
        "metin": [
          "Deniz kıyısındaki küçük kasabada, el becerisi çok güzel olan ve her gün yeni şeyler üretmeyi seven minik bir çocuk yaşarmış. Adı Yusufi'ymiş.",
          "Bir cumartesi sabahı Yusufi, anneannesiyle birlikte mutfak masasına oturmuş ve rengârenk kâğıtlardan kocaman bir yelkenli tekne yapmış. Teknenin direğine minik bir yıldız bile çizmiş."
        ]
      },
      {
        "resim": "hikayeler/ruzgarli-gun/sayfa-02.jpg",
        "kucuk": "hikayeler/ruzgarli-gun/kucuk/sayfa-02.jpg",
        "metin": [
          "Yusufi, yelkenlisini kucağına alıp bahçedeki su dolu mavi leğenin yanına koşmuş.",
          "Tam teknesini suya bırakacakken, denizden esen neşeli ve güçlü bir rüzgâr çıkmış.",
          "Rüzgâr, Yusufi'nin elindeki yelkenliyi hafifçe havalandırmış ve çimlerin üzerine, çamurlu bir çukurun tam kenarına kondurmuş."
        ]
      },
      {
        "resim": "hikayeler/ruzgarli-gun/sayfa-03.jpg",
        "kucuk": "hikayeler/ruzgarli-gun/kucuk/sayfa-03.jpg",
        "metin": [
          "Yusufi teknesini yerden aldığında kanatlarının ıslandığını ve ucunun birazcık büküldüğünü görmüş. Tam o anda Yusufi'nin yanakları ılımaya, kalbi hızlı hızlı atmaya başlamış. İçinde tıpkı fokurdayan sıcak bir süt gibi güçlü bir enerji yükselmiş.",
          "Ayaklarını yere hafifçe vurup “Of ya! Tam da yüzdürecektim, şimdi bozuldu!” diye seslenmiş.",
          "Bu, onun içindeki öfke duygusuydu."
        ]
      },
      {
        "resim": "hikayeler/ruzgarli-gun/sayfa-04.jpg",
        "kucuk": "hikayeler/ruzgarli-gun/kucuk/sayfa-04.jpg",
        "metin": [
          "Bahçede çiçekleri sulayan anneannesi, Yusufi'nin yanına gelip çömelmiş. Onun omzuna yumuşacık dokunarak gülümsemiş:",
          "“Görüyorum ki şu an içinde çok sıcak ve hızlı bir duygu dolaşıyor. Emek verdiğin bir şey istediğin gibi olmayınca böyle hissetmen çok normal. Gel, seninle bu sıcak enerjiyi serin bir rüzgâra çevirelim.”"
        ]
      },
      {
        "resim": "hikayeler/ruzgarli-gun/sayfa-05.jpg",
        "kucuk": "hikayeler/ruzgarli-gun/kucuk/sayfa-05.jpg",
        "metin": [
          "Anneannesi ellerini karnına koymuş ve Yusufi'ye göstermiş: “Şimdi burnumuzdan derin bir nefes alalım, tıpkı koca bir çiçek koklar gibi. Sonra da dudaklarımızı büzüp yavaşça üfleyelim, sanki bir mumu serinletir gibi.”",
          "Yusufi önce bir kez, sonra bir kez daha derin nefes almış. İçindeki o sıcak ve hızlı kıpırtı, yavaş yavaş yerini serin bir esintiye bırakmış. Kalbi sakinleşmiş, yanakları rahatlamış ve yüzüne tatlı bir ferahlık gelmiş."
        ]
      },
      {
        "resim": "hikayeler/ruzgarli-gun/sayfa-06.jpg",
        "kucuk": "hikayeler/ruzgarli-gun/kucuk/sayfa-06.jpg",
        "metin": [
          "Derin nefeslerin ardından Yusufi, elindeki yelkenliye dikkatlice bakmış.",
          "“Aa, aslında sadece birazcık ıslanmış!” demiş gülümseyerek.",
          "Anneannesiyle birlikte yelkenliyi güneşin altına, düz bir taşın üzerine koymuşlar.",
          "Beklerken de kurumuş yapraklardan ve minik dallardan yepyeni bir bayrak hazırlamışlar."
        ]
      },
      {
        "resim": "hikayeler/ruzgarli-gun/sayfa-07.jpg",
        "kucuk": "hikayeler/ruzgarli-gun/kucuk/sayfa-07.jpg",
        "metin": [
          "Çok geçmeden yelkenli güneşle birlikte kurumuş, eskisinden de sağlam olmuş. Yusufi teknesini mavi suyun üzerine bırakmış ve tatlı bir rüzgârla ilerleyişini neşeyle izlemiş.",
          "O gün Yusufi, öfkesinin içinde biriken sıcak bir enerji olduğunu ve derin nefeslerle o enerjiyi her zaman yumuşatabileceğini öğrenmiş."
        ]
      }
    ]
  },
  {
    "id": "buyuk-tren",
    "baslik": "Büyük Trenin Yeni Vagonu",
    "altBaslik": "Nazik sözler, sınırlarımızı sevgiyle söyleme ve herkese yer açma üzerine sıcak bir hikâye",
    "aciklama": "Yusufi ile Elo kum havuzunda uzun bir tren yolu yaparken sınıfa yeni gelen Özi de oyuna katılmak ister ama geri çevrilir. Ayşe Öğretmen'in yardımıyla Özi'nin ne hissettiğini anlayan Yusufi özür diler ve onu trenin en güzel vagonunu yapmaya çağırır.",
    "mesaj": "Oyunumuzu korumak isterken arkadaşımızın kalbini de koruyan nazik sözler seçebiliriz. Birbirimize yer açtıkça oyunumuz güzelleşir.",
    "temalar": [
      "Duygular",
      "Paylaşma",
      "Arkadaşlık"
    ],
    "davranislar": [
      "duygular"
    ],
    "yas": "3–6 yaş",
    "eklenme": "2026-12-19",
    "aile": {
      "baslik": "Aileler ve Eğitimciler İçin Nazik İletişim Önerileri",
      "maddeler": [
        "Kalbini Korumak ve İfade Etmek: Bir arkadaşının sözü seni üzdüğünde “Bu söz beni üzdü, lütfen nazikçe söyle” diyerek kendi sınırını sevgiyle çizebilirsin.",
        "Sohbet Sorusu: Özi'nin yerinde olsaydın ne hissederdin? Yusufi ve Elo, Özi'yi oyuna davet edince oyunları nasıl değişti?",
        "Birlikte Keşfet: Bir arkadaşımızı oyuna davet etmek için hangi sıcak cümleleri kullanabiliriz? (Örn: “İstersen sen de katıl!”, “Birlikte deneyelim mi?”)"
      ],
      "kapanis": "Birbirine yer açan, nazik sözlerle kalpleri ısıtan ve birlikte büyüyen tüm çocuklara…"
    },
    "sayfalar": [
      {
        "resim": "hikayeler/buyuk-tren/sayfa-00.jpg",
        "kucuk": "hikayeler/buyuk-tren/kucuk/sayfa-00.jpg",
        "metin": [
          "Büyük Trenin Yeni Vagonu.",
          "Nazik sözler, sınırlarımızı sevgiyle söyleme ve herkese yer açma üzerine sıcak bir hikâye"
        ],
        "ses": "hikayeler/buyuk-tren/ses/sayfa-00.m4a",
        "sesZaman": [
          0.3,
          2.67
        ],
        "sesSure": 9.39
      },
      {
        "resim": "hikayeler/buyuk-tren/sayfa-01.jpg",
        "kucuk": "hikayeler/buyuk-tren/kucuk/sayfa-01.jpg",
        "metin": [
          "Güneşli bir salı günü, Papatya Anaokulu'nun bahçesinde tatlı bir hareketlilik vardı.",
          "Yusufi ve Elo, büyük çınar ağacının altındaki yumuşak kum havuzunda buluşmuşlardı.",
          "Önlerinde rengârenk ahşap bloklardan yaptıkları uzun bir tren yolu uzanıyordu.",
          "“Çuf çuf! İstasyonumuz açılıyor!” diye neşeyle sesleniyorlardı."
        ],
        "ses": "hikayeler/buyuk-tren/ses/sayfa-01.m4a",
        "sesZaman": [
          0.3,
          6.12,
          12.39,
          18.69,
          20.03,
          22
        ],
        "sesSure": 24.51
      },
      {
        "resim": "hikayeler/buyuk-tren/sayfa-02.jpg",
        "kucuk": "hikayeler/buyuk-tren/kucuk/sayfa-02.jpg",
        "metin": [
          "Tam o sırada sınıfa yeni katılan Özi, elinde minik sarı bir tahta küple yanlarına geldi.",
          "Gözleri merakla parlıyordu.",
          "“Merhaba! Ben de treninize vagon ekleyebilir miyim?” diye yumuşacık bir sesle sordu."
        ],
        "ses": "hikayeler/buyuk-tren/ses/sayfa-02.m4a",
        "sesZaman": [
          0.3,
          7.37,
          9.7,
          11.33,
          14.45
        ],
        "sesSure": 17.27
      },
      {
        "resim": "hikayeler/buyuk-tren/sayfa-03.jpg",
        "kucuk": "hikayeler/buyuk-tren/kucuk/sayfa-03.jpg",
        "metin": [
          "Yusufi, oyunlarının bozulacağını düşünerek bir an duraksadı ve kaşlarını hafifçe çattı.",
          "“Hayır, bu tren sadece ikimizin. Sen başka yerde oyna,” dedi.",
          "Özi'nin omuzları hafifçe düştü. İçinde sessiz ve serin bir üzüntü hissetti."
        ],
        "ses": "hikayeler/buyuk-tren/ses/sayfa-03.m4a",
        "sesZaman": [
          0.3,
          7.02,
          9.3,
          12.76,
          15.62
        ],
        "sesSure": 19.39
      },
      {
        "resim": "hikayeler/buyuk-tren/sayfa-04.jpg",
        "kucuk": "hikayeler/buyuk-tren/kucuk/sayfa-04.jpg",
        "metin": [
          "Özi bir şey söylemeden sarı küpünü sıkıca tuttu ve kenardaki tahta banka doğru yavaşça yürüdü.",
          "Bahçedeki güneş hâlâ parlıyordu ama Özi'nin kalbi birazcık üşümüştü."
        ],
        "ses": "hikayeler/buyuk-tren/ses/sayfa-04.m4a",
        "sesZaman": [
          0.3,
          8.59
        ],
        "sesSure": 14.77
      },
      {
        "resim": "hikayeler/buyuk-tren/sayfa-05.jpg",
        "kucuk": "hikayeler/buyuk-tren/kucuk/sayfa-05.jpg",
        "metin": [
          "Bahçede onları uzaktan izleyen öğretmenleri Ayşe Öğretmen, yumuşak adımlarla geldi.",
          "Önce tahta bankın yanına çömelip Özi'ye şefkatle gülümsedi ve elini uzatarak onun yanında olduğunu hissettirdi."
        ],
        "ses": "hikayeler/buyuk-tren/ses/sayfa-05.m4a",
        "sesZaman": [
          0.3,
          7.17
        ],
        "sesSure": 15.59
      },
      {
        "resim": "hikayeler/buyuk-tren/sayfa-06.jpg",
        "kucuk": "hikayeler/buyuk-tren/kucuk/sayfa-06.jpg",
        "metin": [
          "Ardından Ayşe Öğretmen, kum havuzunda oynayan Yusufi ve Elo'nun yanına çömeldi.",
          "“Çocuklar, bu tren yolu çok güzel olmuş,” dedi Ayşe Öğretmen. “Peki size bir şey sorabilir miyim? Bazen oyunumuzu paylaşmak istemediğimizde veya biri bizi oyununa almadığında kalbimiz nasıl hisseder?”"
        ],
        "ses": "hikayeler/buyuk-tren/ses/sayfa-06.m4a",
        "sesZaman": [
          0.3,
          7.08,
          12.89,
          15.13
        ],
        "sesSure": 22.62
      },
      {
        "resim": "hikayeler/buyuk-tren/sayfa-07.jpg",
        "kucuk": "hikayeler/buyuk-tren/kucuk/sayfa-07.jpg",
        "metin": [
          "Elo kumlara baktı ve yavaşça yanıtladı: “O zaman kalbimiz birazcık üşür, tıpkı güneşin bulutun arkasına saklanması gibi.”",
          "Yusufi de Özi'nin oturduğu banka baktı. “Aslında ben sadece trenimizin devrilmesinden endişelenmiştim,” dedi dürüstçe. “Ama onu üzgün görmek istemem.”",
          "Ayşe Öğretmen gülümsedi: “Kendi oyunumuzu korumak istememiz çok anlaşılır.",
          "Bunu söylerken arkadaşımızın kalbini de koruyan nazik sözler seçebiliriz. Hem bakın, büyük trenlerin hep yeni vagonlara ihtiyacı vardır.”"
        ],
        "ses": "hikayeler/buyuk-tren/ses/sayfa-07.m4a",
        "sesZaman": [
          0.3,
          3.94,
          11.51,
          14.91,
          22.89,
          26.25,
          28.36,
          32.69,
          38.3
        ],
        "sesSure": 43.04
      },
      {
        "resim": "hikayeler/buyuk-tren/sayfa-08.jpg",
        "kucuk": "hikayeler/buyuk-tren/kucuk/sayfa-08.jpg",
        "metin": [
          "Yusufi ayağa kalktı, ellerindeki kumları çırptı ve Özi'nin yanına yürüdü.",
          "“Özi, az önce söylediğim söz için özür dilerim. İstersen sarı küpünü alıp trenimizin en güzel vagonu yapar mısın?” diye sordu.",
          "Özi'nin yüzü güneş gibi aydınlandı: “Evet, çok isterim!”"
        ],
        "ses": "hikayeler/buyuk-tren/ses/sayfa-08.m4a",
        "sesZaman": [
          0.3,
          6.35,
          10.72,
          16.07,
          17.67,
          20.18
        ],
        "sesSure": 22.84
      },
      {
        "resim": "hikayeler/buyuk-tren/sayfa-09.jpg",
        "kucuk": "hikayeler/buyuk-tren/kucuk/sayfa-09.jpg",
        "metin": [
          "Üç arkadaş el ele verip kum havuzuna doğru neşeyle yürüdüler.",
          "Ayşe Öğretmen de arkalarından gülümseyerek onları sevgiyle izliyordu. Artık güneş yeniden tüm bahçeyi ısıtıyordu."
        ],
        "ses": "hikayeler/buyuk-tren/ses/sayfa-09.m4a",
        "sesZaman": [
          0.3,
          4.85,
          10.21
        ],
        "sesSure": 14
      },
      {
        "resim": "hikayeler/buyuk-tren/sayfa-10.jpg",
        "kucuk": "hikayeler/buyuk-tren/kucuk/sayfa-10.jpg",
        "metin": [
          "Sarı küpü trenin en önüne koydular; yeni vagonla birlikte tren eskisinden de uzun, eskisinden de neşeli oldu. Çınar ağacının altından yükselen “Çuf çuf!” sesleri tüm bahçeyi sardı."
        ],
        "ses": "hikayeler/buyuk-tren/ses/sayfa-10.m4a",
        "sesZaman": [
          0.3,
          8.97,
          13.95
        ],
        "sesSure": 16.7
      }
    ],
    "sesAnlatici": "Nurhan UĞUR"
  },
  {
    "id": "pencere-surpriz",
    "baslik": "Pencere Kenarındaki Sürpriz",
    "altBaslik": "Dürüstlüğün hafifliği, güven ve birlikte çözüm bulma üzerine sıcacık bir hikâye",
    "aciklama": "Özi topuyla oynarken yanlışlıkla babasının fesleğen saksısını devirir ve çekindiği için rüzgârın devirdiğini söyler. İçinde küçük, ağır bir taş varmış gibi hisseder. Akşamüstü babasına doğruyu anlatınca hem rahatlar hem de babasının güvenini hisseder.",
    "mesaj": "Doğruyu söylemek kalbimizi hafifletir. Küçük kazalar olabilir; önemli olan birbirimize gerçeği söyleyebilmektir.",
    "temalar": [
      "Duygular",
      "Dürüstlük"
    ],
    "davranislar": [
      "duygular"
    ],
    "yas": "3–6 yaş",
    "eklenme": "2026-12-19",
    "aile": {
      "baslik": "Aileler ve Eğitimciler İçin Sohbet Önerileri",
      "maddeler": [
        "Duyguyu Fark Etmek: Özi doğruyu söylemeden önce içinde nasıl bir his vardı? Doğruyu söyledikten sonra ne değişti?",
        "Güven Veren Sözler: Bir hata veya küçük bir kaza olduğunda büyüklerimize rahatça söyleyebileceğimizi bilmek bize nasıl hissettirir?",
        "Birlikte Keşfet: Bir dahaki sefere çekindiğimiz bir şey olursa, gerçeği söylemeden önce nasıl bir cümle kurabiliriz? (Örn: “Sana doğruyu söylemek istiyorum…”)"
      ],
      "kapanis": "Doğruyu söyleyen, yüreğini hafifleten ve güvenle büyüyen tüm çocuklara…"
    },
    "sayfalar": [
      {
        "resim": "hikayeler/pencere-surpriz/sayfa-00.jpg",
        "kucuk": "hikayeler/pencere-surpriz/kucuk/sayfa-00.jpg",
        "metin": [
          "Pencere Kenarındaki Sürpriz.",
          "Dürüstlüğün hafifliği, güven ve birlikte çözüm bulma üzerine sıcacık bir hikâye"
        ]
      },
      {
        "resim": "hikayeler/pencere-surpriz/sayfa-01.jpg",
        "kucuk": "hikayeler/pencere-surpriz/kucuk/sayfa-01.jpg",
        "metin": [
          "Pazar sabahı evin içi taze ekmek ve portakal kokuyordu. Beş yaşındaki Özi, neşeyle oturma odasındaki yumuşak topunu havaya atıp tutuyordu.",
          "Pencere kenarındaki masada ise babasının çok sevdiği, yeni filizlenmiş minik bir fesleğen saksısı duruyordu."
        ]
      },
      {
        "resim": "hikayeler/pencere-surpriz/sayfa-02.jpg",
        "kucuk": "hikayeler/pencere-surpriz/kucuk/sayfa-02.jpg",
        "metin": [
          "Özi topu bir kez daha havaya attı. Top hafifçe sekip pencere kenarındaki saksıya dokundu ve saksı masanın üzerine yan yattı.",
          "Toprağın bir kısmı masaya, birazı da halının kenarına döküldü. Neyse ki minik fesleğenin yaprakları sapasağlamdı."
        ]
      },
      {
        "resim": "hikayeler/pencere-surpriz/sayfa-03.jpg",
        "kucuk": "hikayeler/pencere-surpriz/kucuk/sayfa-03.jpg",
        "metin": [
          "Tam o sırada babası elinde çay tepsisiyle odaya girdi. “Aa, buradaki saksı devrilmiş!” dedi şaşırarak.",
          "Özi bir an duraksadı. İçinde minicik bir çekinme hissetti ve hemen “Rüzgâr devirmiş olabilir baba,” diye yanıtladı."
        ]
      },
      {
        "resim": "hikayeler/pencere-surpriz/sayfa-04.jpg",
        "kucuk": "hikayeler/pencere-surpriz/kucuk/sayfa-04.jpg",
        "metin": [
          "Babası pencereye baktı ama pencere kapalıydı. Yine de hiçbir şey söylemeden gülümsedi ve Özi'ye “O zaman gel birlikte toplayalım,” dedi.",
          "Toprağı kürekle saksıya doldurdular, masayı temizlediler."
        ]
      },
      {
        "resim": "hikayeler/pencere-surpriz/sayfa-05.jpg",
        "kucuk": "hikayeler/pencere-surpriz/kucuk/sayfa-05.jpg",
        "metin": [
          "Ama Özi'nin içinde küçük, ağır bir taş varmış gibi bir his kaldı.",
          "Oynadığı oyunlar bile eskisi kadar keyifli gelmedi."
        ]
      },
      {
        "resim": "hikayeler/pencere-surpriz/sayfa-06.jpg",
        "kucuk": "hikayeler/pencere-surpriz/kucuk/sayfa-06.jpg",
        "metin": [
          "Akşamüstü babası balkonda oturmuş bulutları izlerken Özi yavaşça yanına geldi.",
          "Derin bir nefes aldı ve babasının elini tuttu.",
          "“Baba,” dedi yumuşak bir sesle. “Sana bir şey söylemek istiyorum. Sabahki saksıyı rüzgâr devirmedi. Topumla oynarken yanlışlıkla ben dokundum. Biraz çekindiğim için doğruyu söyleyemedim.”"
        ]
      },
      {
        "resim": "hikayeler/pencere-surpriz/sayfa-07.jpg",
        "kucuk": "hikayeler/pencere-surpriz/kucuk/sayfa-07.jpg",
        "metin": [
          "Özi bu sözleri söylediğinde, içindeki o küçük taş bir anda uçup gitmiş gibi hissetti.",
          "Göğsü hafifledi, omuzları rahatladı. Babası Özi'ye sıcacık sarıldı.",
          "“Doğruyu söylediğin için sana çok teşekkür ederim Özi,” dedi babası gülümseyerek. “Evde bazen böyle küçük kazalar olabilir. Önemli olan bir şey olduğunda birbirimize gerçeği söyleyebilmemiz. Çünkü sen doğruyu söylediğinde ben sana her zaman yardım edebilirim ve sana hep güvenebilirim.”"
        ]
      },
      {
        "resim": "hikayeler/pencere-surpriz/sayfa-08.jpg",
        "kucuk": "hikayeler/pencere-surpriz/kucuk/sayfa-08.jpg",
        "metin": [
          "Özi'nin yüzü pırıl pırıl aydınlandı.",
          "Babasıyla birlikte fesleğen saksısına biraz su verdiler ve onu pencere kenarının daha güvenli bir köşesine yerleştirdiler."
        ]
      },
      {
        "resim": "hikayeler/pencere-surpriz/sayfa-09.jpg",
        "kucuk": "hikayeler/pencere-surpriz/kucuk/sayfa-09.jpg",
        "metin": [
          "Ardından oturma odasının ortasında yastıklardan yumuşacık bir top oynama alanı kurdular. O akşam Özi, gerçeği söylemenin tıpkı derin bir nefes almak gibi insanı hafiflettiğini keşfetti."
        ]
      }
    ]
  },
  {
    "id": "yeni-istasyon",
    "baslik": "Küçük Adımlarla Yeni İstasyon",
    "altBaslik": "Yeni şeylere başlarken duyulan kelebekleri sevgiyle karşılama üzerine sıcak bir hikâye",
    "aciklama": "Yusufi ilk kez trene binip dedesinin kasabasına gidecektir ama istasyona gelince karnında minik kelebekler uçuşur. Annesi ona çevresinden üç güzel şey bulma oyununu öğretir. Yusufi küçük, güvenli adımlarla trene biner ve yolculuğun tadını çıkarır.",
    "mesaj": "Yeni bir şeye başlarken kaygılanmak çok doğaldır. Küçük adımlar atmak ve çevremizdeki güzel şeyleri fark etmek bize iyi gelir.",
    "temalar": [
      "Duygular",
      "Cesaret"
    ],
    "davranislar": [
      "duygular"
    ],
    "yas": "3–6 yaş",
    "eklenme": "2026-12-19",
    "aile": {
      "baslik": "Aileler ve Eğitimciler İçin Rahatlama Önerileri",
      "maddeler": [
        "Üç Güzel Şey Oyunu: Yeni bir ortama girdiğinizde çevredeki tanıdık, yumuşak ya da sevdiğiniz üç şeyi birlikte bulun ve adlarını söyleyin.",
        "Sohbet Sorusu: Yusufi istasyonun önünde durduğunda karnında ne hissetti? Annesinin oyunu ona nasıl yardımcı oldu?",
        "Birlikte Keşfet: Yeni bir şeye başlamadan önce bize güven veren en sevdiğimiz eşyamız ya da cümlemiz nedir?"
      ],
      "kapanis": "Yeni yolları küçük adımlarla keşfeden, kalbindeki kelebeklere gülümseyen tüm çocuklara…"
    },
    "sayfalar": [
      {
        "resim": "hikayeler/yeni-istasyon/sayfa-00.jpg",
        "kucuk": "hikayeler/yeni-istasyon/kucuk/sayfa-00.jpg",
        "metin": [
          "Küçük Adımlarla Yeni İstasyon.",
          "Yeni şeylere başlarken duyulan kelebekleri sevgiyle karşılama üzerine sıcak bir hikâye"
        ],
        "ses": "hikayeler/yeni-istasyon/ses/sayfa-00.m4a",
        "sesZaman": [
          0.3,
          2.91
        ],
        "sesSure": 8.62
      },
      {
        "resim": "hikayeler/yeni-istasyon/sayfa-01.jpg",
        "kucuk": "hikayeler/yeni-istasyon/kucuk/sayfa-01.jpg",
        "metin": [
          "Cumartesi sabahı, minik Yusufi'nin evinde tatlı bir hazırlık vardı. Bugün ilk kez annesiyle birlikte büyük bir mavi trene binip dedesinin yaşadığı yeşil kasabaya gideceklerdi.",
          "Yusufi küçük sırt çantasını hazırlamıştı; içinde en sevdiği peluş ayısı, iki renkli kalemi ve bir defteri vardı."
        ],
        "ses": "hikayeler/yeni-istasyon/ses/sayfa-01.m4a",
        "sesZaman": [
          0.3,
          4.57,
          11.8
        ],
        "sesSure": 19.45
      },
      {
        "resim": "hikayeler/yeni-istasyon/sayfa-02.jpg",
        "kucuk": "hikayeler/yeni-istasyon/kucuk/sayfa-02.jpg",
        "metin": [
          "İstasyonun kapısına geldiklerinde Yusufi durdu ve annesinin elini biraz daha sıkı tuttu.",
          "Rayların üzerinde parlayan uzun mavi tren, daha önce hiç görmediği kadar büyüktü."
        ],
        "ses": "hikayeler/yeni-istasyon/ses/sayfa-02.m4a",
        "sesZaman": [
          0.3,
          6.17
        ],
        "sesSure": 12.01
      },
      {
        "resim": "hikayeler/yeni-istasyon/sayfa-03.jpg",
        "kucuk": "hikayeler/yeni-istasyon/kucuk/sayfa-03.jpg",
        "metin": [
          "İçinde hafif, kıpır kıpır bir duygu belirdi; sanki karnında minik kelebekler uçuşuyordu.",
          "“Anne,” dedi fısıldayarak, “trenin içi nasıl olacak? Koltuklar rahat mıdır? Ya pencere kenarında yer yoksa?”",
          "Bu, yeni bir yere giderken kalbimizin bizi hazırlamak için fısıldadığı kaygı duygusuydu."
        ],
        "ses": "hikayeler/yeni-istasyon/ses/sayfa-03.m4a",
        "sesZaman": [
          0.3,
          6.41,
          10.34,
          11.87,
          14.51
        ],
        "sesSure": 20.69
      },
      {
        "resim": "hikayeler/yeni-istasyon/sayfa-04.jpg",
        "kucuk": "hikayeler/yeni-istasyon/kucuk/sayfa-04.jpg",
        "metin": [
          "Annesi gülümseyerek Yusufi'nin hizasına çömeldi ve ellerini ısıttı.",
          "“Yeni bir yolculuğa çıkarken karnında böyle kelebeklerin uçuşması çok doğal Yusufi. Kalbin sana sadece ‘Acaba nasıl olacak?’ diye soruyor. Gel, birlikte bu kelebeklere minik bir oyunla merhaba diyelim.”",
          "“Nasıl bir oyun?” diye sordu Yusufi merakla."
        ],
        "ses": "hikayeler/yeni-istasyon/ses/sayfa-04.m4a",
        "sesZaman": [
          0.3,
          5.11,
          9.41,
          11.02,
          13.2,
          17.32,
          18.17
        ],
        "sesSure": 20.34
      },
      {
        "resim": "hikayeler/yeni-istasyon/sayfa-05.jpg",
        "kucuk": "hikayeler/yeni-istasyon/kucuk/sayfa-05.jpg",
        "metin": [
          "“İstasyonda ve trende sadece üç tane tanıdık ve güzel şey bulalım,” dedi annesi.",
          "Yusufi etrafına baktı. İlk olarak annesinin yumuşacık elini gösterdi:",
          "“Bir, senin sıcak elin!”"
        ],
        "ses": "hikayeler/yeni-istasyon/ses/sayfa-05.m4a",
        "sesZaman": [
          0.3,
          5.56,
          7.21,
          10.7
        ],
        "sesSure": 12.65
      },
      {
        "resim": "hikayeler/yeni-istasyon/sayfa-06.jpg",
        "kucuk": "hikayeler/yeni-istasyon/kucuk/sayfa-06.jpg",
        "metin": [
          "Sonra sırt çantasındaki peluş ayısına sevgiyle dokundu:",
          "“İki, en sevdiğim arkadaşım!”"
        ],
        "ses": "hikayeler/yeni-istasyon/ses/sayfa-06.m4a",
        "sesZaman": [
          0.3,
          3.55
        ],
        "sesSure": 6.21
      },
      {
        "resim": "hikayeler/yeni-istasyon/sayfa-07.jpg",
        "kucuk": "hikayeler/yeni-istasyon/kucuk/sayfa-07.jpg",
        "metin": [
          "Tam o sırada istasyonun kenarındaki çiçeklikte güneş gibi parlayan bir papatya gördü:",
          "“Üç, şu minik sarı çiçek!”"
        ],
        "ses": "hikayeler/yeni-istasyon/ses/sayfa-07.m4a",
        "sesZaman": [
          0.3,
          5.93
        ],
        "sesSure": 8.37
      },
      {
        "resim": "hikayeler/yeni-istasyon/sayfa-08.jpg",
        "kucuk": "hikayeler/yeni-istasyon/kucuk/sayfa-08.jpg",
        "metin": [
          "Yusufi bu üç güzel şeyi saydığında karnındaki kelebeklerin hızla yavaşladığını ve tatlı bir huzura dönüştüğünü hissetti.",
          "Birlikte küçük, güvenli adımlarla trene bindiler."
        ],
        "ses": "hikayeler/yeni-istasyon/ses/sayfa-08.m4a",
        "sesZaman": [
          0.3,
          8.27
        ],
        "sesSure": 12.21
      },
      {
        "resim": "hikayeler/yeni-istasyon/sayfa-09.jpg",
        "kucuk": "hikayeler/yeni-istasyon/kucuk/sayfa-09.jpg",
        "metin": [
          "İçerisi sıcacık ve aydınlıktı. Pencere kenarındaki yumuşak koltuklara oturdular. Tren yavaşça hareket ettiğinde Yusufi, dışarıda geçen yeşil tepeleri, beyaz bulutları ve el sallayan ağaçları hayranlıkla izledi.",
          "Defterini çıkarıp o gün gördüğü en güzel şeyleri çizmeye başladı. Yusufi o yolculukta, yeni şeylere başlarken küçük adımlar atmanın ve etrafındaki güzel şeyleri fark etmenin kalbini her zaman ısıttığını öğrendi."
        ],
        "ses": "hikayeler/yeni-istasyon/ses/sayfa-09.m4a",
        "sesZaman": [
          0.3,
          2.49,
          5.58,
          14.17,
          18.64
        ],
        "sesSure": 27.53
      }
    ],
    "sesAnlatici": "Yusuf KAYA"
  },
  {
    "id": "buyuk-sarkilar",
    "baslik": "Kalbi Büyük Şarkılar Söyleyen Yusufi",
    "altBaslik": "Duyguları derin, renkli ve kocaman hisseden çocuklar için sıcacık bir hikâye",
    "aciklama": "Yusufi her duyguyu çok canlı, çok parlak ve çok büyük yaşar. Teyzesiyle gittiği çiçek serasında sesler, kokular ve renkler bir anda kalbine fazla gelir. Yumuşak kulaklığı, sevdiği yastığı ve sessiz bir köşe sayesinde dinlenir, sonra çiçeklerin güzelliğini yeniden keşfeder.",
    "mesaj": "Duyguları büyük yaşamak çok özeldir. Her şey fazla geldiğinde sessiz bir köşede, kendi hızımızda dinlenebiliriz.",
    "temalar": [
      "Duygular",
      "Sakinleşme",
      "Öz şefkat"
    ],
    "davranislar": [
      "duygular"
    ],
    "yas": "3–6 yaş",
    "eklenme": "2026-12-19",
    "aile": {
      "baslik": "Aileler ve Eğitimciler İçin Destekleyici Öneriler",
      "maddeler": [
        "Duyusal Mola Alanı: Duygular ve sesler çok yoğun geldiğinde çocuğun kendi isteğiyle dinlenebileceği yumuşak bir köşe, kulaklık veya sevdiği dokulu bir nesne hazırlayın.",
        "Sohbet Sorusu: Yusufi'nin sevinci büyüdüğünde bunu nasıl gösterdi? Sesler ve renkler çok fazla geldiğinde ona ne iyi geldi?",
        "Farklılıkları Kutlamak: Her çocuğun duygularını hissetme ve ifade etme şekli kendine özeldir. Kimi zıplayarak, kimi sarılarak, kimi sessizce dinlenerek rahatlar."
      ],
      "kapanis": "Dünyayı tüm renkleriyle ve kocaman bir kalple hisseden tüm özel çocuklara…"
    },
    "sayfalar": [
      {
        "resim": "hikayeler/buyuk-sarkilar/sayfa-00.jpg",
        "kucuk": "hikayeler/buyuk-sarkilar/kucuk/sayfa-00.jpg",
        "metin": [
          "Kalbi Büyük Şarkılar Söyleyen Yusufi.",
          "Duyguları derin, renkli ve kocaman hisseden çocuklar için sıcacık bir hikâye"
        ],
        "ses": "hikayeler/buyuk-sarkilar/ses/sayfa-00.m4a",
        "sesZaman": [
          0.3,
          3.28
        ],
        "sesSure": 8.75
      },
      {
        "resim": "hikayeler/buyuk-sarkilar/sayfa-01.jpg",
        "kucuk": "hikayeler/buyuk-sarkilar/kucuk/sayfa-01.jpg",
        "metin": [
          "Yusufi, dünyayı kocaman bir büyülü pencereden izleyen özel bir çocuktu.",
          "Başkalarının sadece kısık sesle duyduğu bir yaprak hışırtısı, Yusufi'nin kulağında tatlı bir ninni gibi yankılanırdı."
        ],
        "ses": "hikayeler/buyuk-sarkilar/ses/sayfa-01.m4a",
        "sesZaman": [
          0.3,
          5.4
        ],
        "sesSure": 12.44
      },
      {
        "resim": "hikayeler/buyuk-sarkilar/sayfa-02.jpg",
        "kucuk": "hikayeler/buyuk-sarkilar/kucuk/sayfa-02.jpg",
        "metin": [
          "Bir çiçeğin sarısını gördüğünde ise içi sımsıcak güneş ışığıyla dolardı.",
          "Yusufi'nin kalbi her duyguyu çok canlı, çok parlak ve çok büyük yaşardı."
        ],
        "ses": "hikayeler/buyuk-sarkilar/ses/sayfa-02.m4a",
        "sesZaman": [
          0.3,
          5.31
        ],
        "sesSure": 10.9
      },
      {
        "resim": "hikayeler/buyuk-sarkilar/sayfa-03.jpg",
        "kucuk": "hikayeler/buyuk-sarkilar/kucuk/sayfa-03.jpg",
        "metin": [
          "Bir ilkbahar günü Yusufi, teyzesiyle birlikte büyük cam seraya, yani dev çiçek bahçesine gitti.",
          "Kapıdan içeri girdiklerinde etraf bir anda rengârenk oldu. Kuşlar neşeyle ötüyor, fıskiyelerden serin sular şırıldıyordu."
        ],
        "ses": "hikayeler/buyuk-sarkilar/ses/sayfa-03.m4a",
        "sesZaman": [
          0.3,
          7.65,
          11.77
        ],
        "sesSure": 16.72
      },
      {
        "resim": "hikayeler/buyuk-sarkilar/sayfa-04.jpg",
        "kucuk": "hikayeler/buyuk-sarkilar/kucuk/sayfa-04.jpg",
        "metin": [
          "Yüzlerce çiçek aynı anda parlıyordu. Yusufi çok mutlu oldu!",
          "Sevinci o kadar büyüdü ki, ellerini kuş kanatları gibi neşeyle çırptı ve ayak uçlarında zıplamaya başladı."
        ],
        "ses": "hikayeler/buyuk-sarkilar/ses/sayfa-04.m4a",
        "sesZaman": [
          0.3,
          3.11,
          4.92
        ],
        "sesSure": 11.65
      },
      {
        "resim": "hikayeler/buyuk-sarkilar/sayfa-05.jpg",
        "kucuk": "hikayeler/buyuk-sarkilar/kucuk/sayfa-05.jpg",
        "metin": [
          "Fakat hemen ardından tüm sesler, kokular ve ışıklar bir anda kalbine doluştu.",
          "Sanki aynı anda on farklı şarkı birden çalıyordu. Bu kadar çok güzelliği aynı anda hissetmek Yusufi'nin kalbine biraz fazla geldi."
        ],
        "ses": "hikayeler/buyuk-sarkilar/ses/sayfa-05.m4a",
        "sesZaman": [
          0.3,
          6.31,
          10.23
        ],
        "sesSure": 15.43
      },
      {
        "resim": "hikayeler/buyuk-sarkilar/sayfa-06.jpg",
        "kucuk": "hikayeler/buyuk-sarkilar/kucuk/sayfa-06.jpg",
        "metin": [
          "Teyzesi, Yusufi'nin duygularının kocaman bir dalga gibi kabardığını sevgiyle fark etti.",
          "Ona gülümseyerek yaklaştı ve elindeki yumuşacık kulaklığı ile en sevdiği dokulu yastığı uzattı.",
          "“Senin kalbin her şeyi çok parlak ve derin hissediyor Yusufi,” dedi teyzesi kısık ve sakin bir sesle. “Bazen bütün renkler aynı anda parladığında, biraz dinlenmek çok iyi gelir.”"
        ],
        "ses": "hikayeler/buyuk-sarkilar/ses/sayfa-06.m4a",
        "sesZaman": [
          0.3,
          6.17,
          12.32,
          18.78
        ],
        "sesSure": 23.63
      },
      {
        "resim": "hikayeler/buyuk-sarkilar/sayfa-07.jpg",
        "kucuk": "hikayeler/buyuk-sarkilar/kucuk/sayfa-07.jpg",
        "metin": [
          "Yusufi yumuşak kulaklığını taktı. Bir anda etraftaki tüm yüksek sesler uzaklaştı, yerini huzurlu bir sessizliğe bıraktı.",
          "Yastığa sımsıkı sarıldı ve büyük yaprakların altındaki sessiz bankta teyzesinin yanında huzurla oturdu."
        ],
        "ses": "hikayeler/buyuk-sarkilar/ses/sayfa-07.m4a",
        "sesZaman": [
          0.3,
          2.7,
          8.35
        ],
        "sesSure": 14.86
      },
      {
        "resim": "hikayeler/buyuk-sarkilar/sayfa-08.jpg",
        "kucuk": "hikayeler/buyuk-sarkilar/kucuk/sayfa-08.jpg",
        "metin": [
          "Gözlerini kapatıp sadece parmaklarının arasındaki pürüzsüz bir çakıl taşını hissetti.",
          "Birkaç dakika sonra Yusufi'nin içindeki o büyük dalga, yumuşacık bir göl gibi duruldu."
        ],
        "ses": "hikayeler/buyuk-sarkilar/ses/sayfa-08.m4a",
        "sesZaman": [
          0.3,
          5.69
        ],
        "sesSure": 11.13
      },
      {
        "resim": "hikayeler/buyuk-sarkilar/sayfa-09.jpg",
        "kucuk": "hikayeler/buyuk-sarkilar/kucuk/sayfa-09.jpg",
        "metin": [
          "Gözlerini açtığında cam seradaki çiçekler yine oradaydı ama artık her biri ona tek tek gülümsüyor gibiydi. Yusufi kulaklığını hafifçe indirdi ve teyzesine döndü.",
          "“Teyze, şu kırmızı çiçeğe bak! Tıpkı kadife gibi,” dedi neşeyle.",
          "Teyzesi onun elini tuttu: “Seninle dünyaya bakmak çok güzel Yusufi. Çünkü sen herkesin hızlıca geçip gittiği o harika detayları kalbinle görüyorsun.”"
        ],
        "ses": "hikayeler/buyuk-sarkilar/ses/sayfa-09.m4a",
        "sesZaman": [
          0.3,
          7.17,
          10.97,
          12.96,
          15.9,
          17.78,
          20.6
        ],
        "sesSure": 25.81
      },
      {
        "resim": "hikayeler/buyuk-sarkilar/sayfa-10.jpg",
        "kucuk": "hikayeler/buyuk-sarkilar/kucuk/sayfa-10.jpg",
        "metin": [
          "Yusufi o gün kendi hızında dinlenmenin, büyük duygularını sevgiyle kucaklamanın ve gerektiğinde sessiz bir köşeye geçmenin ne kadar güzel olduğunu bir kez daha hissetti."
        ],
        "ses": "hikayeler/buyuk-sarkilar/ses/sayfa-10.m4a",
        "sesZaman": [
          0.3
        ],
        "sesSure": 10.31
      }
    ],
    "sesAnlatici": "Elif YILDIZTEPE"
  },
  {
    "id": "gece-feneri",
    "baslik": "Gece Fenerinin Sıcak Işığı",
    "altBaslik": "Korku duygusunu sevgiyle karşılama, merakla bakma ve güvenle büyüme üzerine sıcacık bir hikâye",
    "aciklama": "Özi ile abisi Yusufi bir yaz akşamı bahçedeki oyun çadırındayken duvarda kocaman bir gölge belirir ve Özi ürperir. Fenerlerini alıp birlikte dışarı bakınca gölgenin eski elma ağacının dalı olduğunu görürler. Sonra kendi gölge hayvanlarını yaparlar.",
    "mesaj": "Korku bizi korumak isteyen bir duygudur. Sevdiğimiz biriyle birlikte merakla baktığımızda korktuğumuz şeyi daha iyi tanırız.",
    "temalar": [
      "Duygular",
      "Cesaret"
    ],
    "davranislar": [
      "duygular"
    ],
    "yas": "3–6 yaş",
    "eklenme": "2026-12-19",
    "aile": {
      "baslik": "Aileler ve Eğitimciler İçin Güven ve Sohbet Önerileri",
      "maddeler": [
        "Gölge Oyunu: Akşamları odanızda bir el feneriyle duvara ellerinizi tutup hayvan şekilleri oluşturun; gölgelerin eğlenceli ve tanıdık olduğunu birlikte keşfedin.",
        "Sohbet Sorusu: Özi çadırın duvarındaki gölgeyi ilk gördüğünde ne hissetti? Feneri dışarı tutup gerçeği görünce duygusu nasıl değişti?",
        "Güven Veren Sözler: Bir şeyden çekindiğimizde veya korktuğumuzda bunu sevdiğimiz bir büyüğümüze söylemek bize nasıl hissettirir?"
      ],
      "kapanis": "Karanlıkta bile sıcak bir ışık bulan, merakla bakan ve sevgiyle büyüyen tüm çocuklara…"
    },
    "sayfalar": [
      {
        "resim": "hikayeler/gece-feneri/sayfa-00.jpg",
        "kucuk": "hikayeler/gece-feneri/kucuk/sayfa-00.jpg",
        "metin": [
          "Gece Fenerinin Sıcak Işığı.",
          "Korku duygusunu sevgiyle karşılama, merakla bakma ve güvenle büyüme üzerine sıcacık bir hikâye"
        ],
        "ses": "hikayeler/gece-feneri/ses/sayfa-00.m4a",
        "sesZaman": [
          0.3,
          2.93
        ],
        "sesSure": 11.17
      },
      {
        "resim": "hikayeler/gece-feneri/sayfa-01.jpg",
        "kucuk": "hikayeler/gece-feneri/kucuk/sayfa-01.jpg",
        "metin": [
          "Sıcak bir yaz akşamı, Özi ve abisi Yusufi, evlerinin bahçesine kurdukları rengârenk oyun çadırında buluşmuşlardı.",
          "Güneş yavaşça dağların arkasına çekilmiş, gökyüzü kadife gibi koyu mavi bir renge bürünmüştü. Çadırın içi yumuşacık minderler ve en sevdikleri hikâye kitaplarıyla doluydu."
        ],
        "ses": "hikayeler/gece-feneri/ses/sayfa-01.m4a",
        "sesZaman": [
          0.3,
          9.74,
          18.31
        ],
        "sesSure": 24.57
      },
      {
        "resim": "hikayeler/gece-feneri/sayfa-02.jpg",
        "kucuk": "hikayeler/gece-feneri/kucuk/sayfa-02.jpg",
        "metin": [
          "Yusufi, küçük sarı kamp fenerini açıp çadırın ortasına koydu.",
          "Fener etrafa bal rengi, ılık bir ışık saçtı. Çadırın içi sıcacık ve huzurlu bir masal dünyasına dönüştü."
        ],
        "ses": "hikayeler/gece-feneri/ses/sayfa-02.m4a",
        "sesZaman": [
          0.3,
          6.95,
          12.3
        ],
        "sesSure": 17.43
      },
      {
        "resim": "hikayeler/gece-feneri/sayfa-03.jpg",
        "kucuk": "hikayeler/gece-feneri/kucuk/sayfa-03.jpg",
        "metin": [
          "Tam o sırada dışarıda tatlı bir akşam rüzgârı esti.",
          "Çadırın bez duvarında kocaman, dallı budaklı bir gölge belirdi ve hafifçe sağa sola sallandı."
        ],
        "ses": "hikayeler/gece-feneri/ses/sayfa-03.m4a",
        "sesZaman": [
          0.3,
          5.06
        ],
        "sesSure": 15.14
      },
      {
        "resim": "hikayeler/gece-feneri/sayfa-04.jpg",
        "kucuk": "hikayeler/gece-feneri/kucuk/sayfa-04.jpg",
        "metin": [
          "Özi gölgeyi görünce bir an duraksadı. Abisine biraz daha yaklaştı ve yastığını kucakladı.",
          "İçinde minik bir ürperti ve “Acaba o ne?” diyen bir duygu uyanmıştı. Bu, bizi korumak için etrafa dikkatli bakmamızı sağlayan korku duygusuydu."
        ],
        "ses": "hikayeler/gece-feneri/ses/sayfa-04.m4a",
        "sesZaman": [
          0.3,
          4.26,
          9.44,
          14.16,
          17.03
        ],
        "sesSure": 23.8
      },
      {
        "resim": "hikayeler/gece-feneri/sayfa-05.jpg",
        "kucuk": "hikayeler/gece-feneri/kucuk/sayfa-05.jpg",
        "metin": [
          "Yusufi, Özi'nin sessizce duvarı izlediğini fark etti. Gülümseyerek kardeşinin omzuna yumuşacık dokundu.",
          "“O gölgeyi ben de gördüm Özi,” dedi sakin ve neşeli bir sesle. “Hissettiğin o minik çekinme çok doğal. Bilmediğimiz bir şey gördüğümüzde kalbimiz bazen meraklanıp bizi uyarır. Gel, fenerimizi alıp onunla tanışalım mı?”"
        ],
        "ses": "hikayeler/gece-feneri/ses/sayfa-05.m4a",
        "sesZaman": [
          0.3,
          5.37,
          10.43,
          17.45,
          20.73,
          27.34
        ],
        "sesSure": 31.04
      },
      {
        "resim": "hikayeler/gece-feneri/sayfa-06.jpg",
        "kucuk": "hikayeler/gece-feneri/kucuk/sayfa-06.jpg",
        "metin": [
          "Özi başını salladı.",
          "İkisi birlikte çadırın fermuarını yavaşça açıp sarı fenerle dışarıya ışık tuttular."
        ],
        "ses": "hikayeler/gece-feneri/ses/sayfa-06.m4a",
        "sesZaman": [
          0.3,
          2.56
        ],
        "sesSure": 10.24
      },
      {
        "resim": "hikayeler/gece-feneri/sayfa-07.jpg",
        "kucuk": "hikayeler/gece-feneri/kucuk/sayfa-07.jpg",
        "metin": [
          "Sarı ışık bahçeye yayılınca ikisi de gülmeye başladı!",
          "O kocaman gölge, bahçedeki eski elma ağacının yapraklı dalıymış. Rüzgâr estikçe sanki onlara “İyi akşamlar!” diye el sallıyormuş."
        ],
        "ses": "hikayeler/gece-feneri/ses/sayfa-07.m4a",
        "sesZaman": [
          0.3,
          5.32,
          11.84,
          14.9
        ],
        "sesSure": 18.29
      },
      {
        "resim": "hikayeler/gece-feneri/sayfa-08.jpg",
        "kucuk": "hikayeler/gece-feneri/kucuk/sayfa-08.jpg",
        "metin": [
          "Özi'nin içindeki ürperti bir anda sıcacık bir neşeye dönüştü.",
          "Çadırın içine döndüklerinde bu kez Yusufi feneri duvara doğru tuttu. Özi de ellerini ışığın önüne getirip duvarda zıplayan kocaman bir tavşan gölgesi yaptı."
        ],
        "ses": "hikayeler/gece-feneri/ses/sayfa-08.m4a",
        "sesZaman": [
          0.3,
          6.63,
          13.32
        ],
        "sesSure": 21.32
      },
      {
        "resim": "hikayeler/gece-feneri/sayfa-09.jpg",
        "kucuk": "hikayeler/gece-feneri/kucuk/sayfa-09.jpg",
        "metin": [
          "Ardından kanat çırpan bir kelebek gölgesi yaptılar. O akşam Özi, çadırın duvarında dans eden her şeyin aslında bildiği ve sevdiği dünyanın bir parçası olduğunu keşfetti."
        ],
        "ses": "hikayeler/gece-feneri/ses/sayfa-09.m4a",
        "sesZaman": [
          0.3,
          4.42
        ],
        "sesSure": 15.41
      }
    ],
    "sesAnlatici": "Pınar ARIK"
  },
  {
    "id": "sicak-pogaca",
    "baslik": "Fırıncı Dedenin Sıcak Poğaçası",
    "altBaslik": "Sevginin paylaştıkça nasıl büyüdüğü ve kalplerimizi nasıl ısıttığı üzerine sıcacık bir hikâye",
    "aciklama": "Yusufi, Fırıncı Dedesine poğaçalarının neden bu kadar lezzetli olduğunu sorar. Dedesi en önemli malzemenin sevgi olduğunu söyler. Fırından çıkan sıcacık poğaçalar ve güzel sözler bütün sokağın yüzünü güldürünce Yusufi sevginin nasıl çoğaldığını anlar.",
    "mesaj": "Sevgi bir kavanozda durmaz. Gülümseyerek, güzel sözler söyleyerek ve paylaşarak verdikçe büyür.",
    "temalar": [
      "Duygular",
      "Sevgi",
      "Paylaşma"
    ],
    "davranislar": [
      "duygular"
    ],
    "yas": "3–6 yaş",
    "eklenme": "2026-12-19",
    "aile": {
      "baslik": "Aileler ve Eğitimciler İçin Sohbet Önerileri",
      "maddeler": [
        "Sevgiyi Fark Etmek: Yusufi'nin dedesi sevgiyi poğaçaların içine nasıl koydu? Sence sevgiyi başka hangi yollarla gösterebiliriz?",
        "Sohbet Sorusu: Sana biri gülümsediğinde ya da güzel bir söz söylediğinde kalbinde nasıl bir his uyanır?",
        "Küçük Bir İyilik: Bugün sevdiğimiz birine (ailemizden biri, arkadaşımız ya da bir hayvan dostumuz) sevgimizi göstermek için ne yapabiliriz?"
      ],
      "kapanis": "Gülümsemesiyle etrafını ısıtan ve sevgisini paylaşan tüm güzel kalpli çocuklara…"
    },
    "sayfalar": [
      {
        "resim": "hikayeler/sicak-pogaca/sayfa-00.jpg",
        "kucuk": "hikayeler/sicak-pogaca/kucuk/sayfa-00.jpg",
        "metin": [
          "Fırıncı Dedenin Sıcak Poğaçası.",
          "Sevginin paylaştıkça nasıl büyüdüğü ve kalplerimizi nasıl ısıttığı üzerine sıcacık bir hikâye"
        ]
      },
      {
        "resim": "hikayeler/sicak-pogaca/sayfa-01.jpg",
        "kucuk": "hikayeler/sicak-pogaca/kucuk/sayfa-01.jpg",
        "metin": [
          "Her sabah güneş doğarken küçük sokağın köşesindeki fırından mis gibi bir koku yayılırdı.",
          "Bu fırının sahibi Fırıncı Dede ile hafta sonları ona yardıma gelen torunu Yusufi, hamurları neşeyle yoğururdu. Yusufi, dedesinin unlu önlüğünü ve sıcacık gülümsemesini çok severdi."
        ]
      },
      {
        "resim": "hikayeler/sicak-pogaca/sayfa-02.jpg",
        "kucuk": "hikayeler/sicak-pogaca/kucuk/sayfa-02.jpg",
        "metin": [
          "Bir pazar sabahı Yusufi, dedesinin yanına gelip merakla sordu: “Dede, senin yaptığın poğaçalar neden bu kadar lezzetli oluyor? İçine gizli bir şey mi koyuyorsun?”",
          "Dedesi unlu elleriyle Yusufi'nin burnuna hafifçe dokunup güldü. “Evet Yusufi, hamurun içine en önemli malzemeyi koyuyorum: Sevgi!” dedi."
        ]
      },
      {
        "resim": "hikayeler/sicak-pogaca/sayfa-03.jpg",
        "kucuk": "hikayeler/sicak-pogaca/kucuk/sayfa-03.jpg",
        "metin": [
          "Yusufi şaşırdı ve masanın üzerindeki cam kavanozlara, un kaselerine dikkatle baktı.",
          "“Ama dede, sevgi bir kavanozda durmuyor ki! Onu hamurun içine nasıl koyuyorsun?” diye sordu."
        ]
      },
      {
        "resim": "hikayeler/sicak-pogaca/sayfa-04.jpg",
        "kucuk": "hikayeler/sicak-pogaca/kucuk/sayfa-04.jpg",
        "metin": [
          "Dedesi fırından yeni çıkmış, dumanı üstünde tüten yumuşacık bir tepsi poğaçayı tezgâha bıraktı.",
          "“Şimdi dikkatlice izle bakalım Yusufi,” dedi gülümseyerek."
        ]
      },
      {
        "resim": "hikayeler/sicak-pogaca/sayfa-05.jpg",
        "kucuk": "hikayeler/sicak-pogaca/kucuk/sayfa-05.jpg",
        "metin": [
          "Az sonra fırının kapısı açıldı; mahalledeki çiçekçi teyze içeri girdi.",
          "Dedesi gülümseyerek “Günaydın! Bugün senin için en yumuşak poğaçayı ayırdım,” dedi. Çiçekçi teyzenin gözleri parladı, teşekkür ederek masanın üzerine taze bir papatya bıraktı."
        ]
      },
      {
        "resim": "hikayeler/sicak-pogaca/sayfa-06.jpg",
        "kucuk": "hikayeler/sicak-pogaca/kucuk/sayfa-06.jpg",
        "metin": [
          "Ardından postacı abi geldi; dedesi ona da sıcak bir poğaça uzattı.",
          "Postacı abi sıcacık gülümseyip Yusufi'ye neşeyle el salladı."
        ]
      },
      {
        "resim": "hikayeler/sicak-pogaca/sayfa-07.jpg",
        "kucuk": "hikayeler/sicak-pogaca/kucuk/sayfa-07.jpg",
        "metin": [
          "Yusufi kapının önüne çıkıp sokağa baktı. Çiçekçi teyze o güzel papatyayı dükkânının vitrinine koymuştu.",
          "Postacı abi ise ıslık çalarak mektupları dağıtıyordu. Fırından çıkan o küçücük sıcaklık, bir anda tüm sokağın yüzünü güldürmüştü."
        ]
      },
      {
        "resim": "hikayeler/sicak-pogaca/sayfa-08.jpg",
        "kucuk": "hikayeler/sicak-pogaca/kucuk/sayfa-08.jpg",
        "metin": [
          "Yusufi koşarak dedesinin yanına döndü ve ona sımsıkı sarıldı.",
          "“Anladım dede!” dedi neşeyle. “Sevgi bir kavanozda durmaz ama biz onu gülümseyerek, güzel sözler söyleyerek ve paylaşarak veririz. Verdikçe de hiç bitmez, daha çok büyür!”",
          "Dedesi de Yusufi'ye sarıldı: “Aferin benim akıllı torunum. Kalbimizdeki sevgi de tıpkı fırının sıcaklığı gibidir; paylaştığımız her yerde çiçek açar.”"
        ]
      },
      {
        "resim": "hikayeler/sicak-pogaca/sayfa-09.jpg",
        "kucuk": "hikayeler/sicak-pogaca/kucuk/sayfa-09.jpg",
        "metin": [
          "O gün Yusufi, kendi eliyle yaptığı minik bir poğaçayı mahalledeki en yakın arkadaşı Özi'ye götürdü ve sevginin ne kadar tatlı bir duygu olduğunu bir kez daha hissetti."
        ]
      }
    ]
  },
  {
    "id": "paylasan-ucurtma",
    "baslik": "Rüzgârı Paylaşan Uçurtma",
    "altBaslik": "Arkadaşımızın gözünden bakmak, onu anlamak ve neşeyi çoğaltmak üzerine sıcak bir hikâye",
    "aciklama": "Özi parkta mavi uçurtmasını uçururken bankta tek başına oturan arkadaşı Yusufi'yi fark eder. Kendini onun yerine koyunca ne hissettiğini anlar ve onu uçurtmayı birlikte uçurmaya çağırır. İki arkadaş rüzgârı ve neşeyi paylaşır.",
    "mesaj": "Arkadaşımızın gözünden bakıp ne hissettiğini anladığımızda oyunlar da dostluklar da güzelleşir.",
    "temalar": [
      "Duygular",
      "Empati",
      "Paylaşma"
    ],
    "davranislar": [
      "duygular"
    ],
    "yas": "3–6 yaş",
    "eklenme": "2026-12-19",
    "aile": {
      "baslik": "Aileler ve Eğitimciler İçin Sohbet Önerileri",
      "maddeler": [
        "Yer Değiştirme Oyunu: Özi, Yusufi'nin yerinde olsaydı ne hissedeceğini nasıl anladı? Sen hiç bir arkadaşının ne hissettiğini tahmin etmeye çalıştın mı?",
        "Sohbet Sorusu: Özi uçurtmasını paylaşmayı teklif ettiğinde Yusufi nasıl hissetmiş olabilir? Peki Özi ne hissetti?",
        "Birlikte Keşfet: Gün içinde etrafımızdaki kişilerin yüzüne bakıp “Acaba şu an neye ihtiyacı var?” diye düşünmek bize neler kazandırır?"
      ],
      "kapanis": "Başkasının gözünden dünyaya bakan, kalbiyle anlayan ve neşesini paylaşan tüm çocuklara…"
    },
    "sayfalar": [
      {
        "resim": "hikayeler/paylasan-ucurtma/sayfa-00.jpg",
        "kucuk": "hikayeler/paylasan-ucurtma/kucuk/sayfa-00.jpg",
        "metin": [
          "Rüzgârı Paylaşan Uçurtma.",
          "Arkadaşımızın gözünden bakmak, onu anlamak ve neşeyi çoğaltmak üzerine sıcak bir hikâye"
        ]
      },
      {
        "resim": "hikayeler/paylasan-ucurtma/sayfa-01.jpg",
        "kucuk": "hikayeler/paylasan-ucurtma/kucuk/sayfa-01.jpg",
        "metin": [
          "Hafif rüzgârlı, güneşli bir sonbahar öğleden sonrasıydı. Parkın yeşil çimleri altın sarısı ve turuncu yapraklarla süslenmişti.",
          "Özi, yeni yaptığı uzun kuyruklu mavi uçurtmasını gökyüzüne bırakmak için heyecanla tepedeki açık alana çıktı."
        ]
      },
      {
        "resim": "hikayeler/paylasan-ucurtma/sayfa-02.jpg",
        "kucuk": "hikayeler/paylasan-ucurtma/kucuk/sayfa-02.jpg",
        "metin": [
          "Özi koşmaya başladı ve mavi uçurtma tatlı bir rüzgârla gökyüzüne yükseldi.",
          "Rengârenk kurdeleleri bulutlara doğru dans ediyordu.",
          "Özi neşeyle güldü; kalbi tıpkı uçurtması gibi hafif ve mutluydu."
        ]
      },
      {
        "resim": "hikayeler/paylasan-ucurtma/sayfa-03.jpg",
        "kucuk": "hikayeler/paylasan-ucurtma/kucuk/sayfa-03.jpg",
        "metin": [
          "Tam o sırada Özi'nin gözü, parkın kenarındaki bankta oturan arkadaşı Yusufi'ye takıldı.",
          "Yusufi'nin elinde küçük bir kâğıt rüzgârgülü vardı ama o gün uçurtması yanında değildi. Başını hafifçe yana eğmiş, gökyüzünde süzülen mavi uçurtmayı meraklı ve sessiz gözlerle izliyordu."
        ]
      },
      {
        "resim": "hikayeler/paylasan-ucurtma/sayfa-04.jpg",
        "kucuk": "hikayeler/paylasan-ucurtma/kucuk/sayfa-04.jpg",
        "metin": [
          "Özi bir an durdu ve kendi kendine düşündü: “Acaba şu an ben Yusufi'nin yerinde olsaydım ve elimde uçurtmam olmasaydı nasıl hissederdim?”",
          "Özi gözlerini hafifçe kıstı ve kendini bankta hayal etti. İşte tam o anda kalbinde sıcacık bir anlama duygusu uyandı. Bu, başkasının nasıl hissettiğini kalbimizle görebilmek, yani empatiydi."
        ]
      },
      {
        "resim": "hikayeler/paylasan-ucurtma/sayfa-05.jpg",
        "kucuk": "hikayeler/paylasan-ucurtma/kucuk/sayfa-05.jpg",
        "metin": [
          "Özi uçurtmasının ipini dikkatlice toplayarak Yusufi'nin yanına yürüdü ve sıcacık gülümsedi.",
          "“Merhaba Yusufi! Bu uçurtmanın ipi tek kişiyle tutmak için biraz uzun. İstersen benimle birlikte uçurur musun?” diye sordu."
        ]
      },
      {
        "resim": "hikayeler/paylasan-ucurtma/sayfa-06.jpg",
        "kucuk": "hikayeler/paylasan-ucurtma/kucuk/sayfa-06.jpg",
        "metin": [
          "Yusufi'nin gözleri yıldız gibi parladı.",
          "“Gerçekten mi? Çok isterim!” diyerek hemen ayağa kalktı. Özi ipin makarasını Yusufi'ye uzattı, kendisi de elindeki küçük kâğıt rüzgârgülünü aldı."
        ]
      },
      {
        "resim": "hikayeler/paylasan-ucurtma/sayfa-07.jpg",
        "kucuk": "hikayeler/paylasan-ucurtma/kucuk/sayfa-07.jpg",
        "metin": [
          "İkisi birlikte çimlerin üzerinde neşeyle koştular.",
          "Tatlı sonbahar rüzgârı hem mavi uçurtmayı hem de küçük rüzgârgülünü aynı anda döndürdü."
        ]
      },
      {
        "resim": "hikayeler/paylasan-ucurtma/sayfa-08.jpg",
        "kucuk": "hikayeler/paylasan-ucurtma/kucuk/sayfa-08.jpg",
        "metin": [
          "Mavi gökyüzünün altında gülüşleri rüzgâra karıştı.",
          "Bir arkadaşının gözünden baktığında ve onun ne hissettiğini anladığında, gökyüzü bile daha mavi, oyunlar ise çok daha güzel oluyordu."
        ]
      },
      {
        "resim": "hikayeler/paylasan-ucurtma/sayfa-09.jpg",
        "kucuk": "hikayeler/paylasan-ucurtma/kucuk/sayfa-09.jpg",
        "metin": [
          "Gün batımına doğru ikisi de uçurtmanın ipini sırayla tutarak aynı rüzgârın ve dostluğun tadını çıkardılar."
        ]
      }
    ]
  },
  // <<YENI-HIKAYE>>
];
