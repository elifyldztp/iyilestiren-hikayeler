/* İyileştiren Hikayeler – sesli hikaye uygulaması
   Hikayeler yalnızca yüklenen ses kayıtlarıyla dinlenir (seslendiren: künyeye bakın). */
(() => {
  'use strict';

  /* ---------- Yardımcılar ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const kacis = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const LS = {
    al(k, v) { try { const x = localStorage.getItem('ih:' + k); return x == null ? v : JSON.parse(x); } catch { return v; } },
    koy(k, v) { try { localStorage.setItem('ih:' + k, JSON.stringify(v)); } catch { /* kota dolu */ } },
  };
  const sure = (sn) => {
    sn = Math.max(0, Math.round(sn));
    return `${Math.floor(sn / 60)}:${String(sn % 60).padStart(2, '0')}`;
  };
  const dakika = (sn) => (sn < 60 ? '1 dk’dan kısa' : `${Math.round(sn / 60)} dk`);

  const IKON = {
    ev: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    kitap: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z"/>',
    ayar: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
    asagi: '<path d="m6 9 6 6 6-6"/>',
    sol: '<path d="m15 18-6-6 6-6"/>',
    metin: '<path d="M4 6h16M4 10h16M4 14h10M4 18h12"/>',
    onceki: '<path d="M19 20 9 12l10-8zM5 19V5"/>',
    sonraki: '<path d="m5 4 10 8-10 8zM19 5v14"/>',
    geri: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    ileri: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
    hiz: '<path d="M12 14 16 9"/><path d="M3.3 19a10 10 0 1 1 17.4 0"/>',
    ay: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    tahta: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21l4-4 4 4"/>',
    mikrofon: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10a7 7 0 0 1-14 0M12 17v4M8 21h8"/>',
    oynat: '<path d="M7 4.5v15a1 1 0 0 0 1.5.9l12-7.5a1 1 0 0 0 0-1.8l-12-7.5A1 1 0 0 0 7 4.5z" fill="currentColor" stroke="none"/>',
    duraklat: '<rect x="6" y="4" width="4.5" height="16" rx="1.2" fill="currentColor" stroke="none"/><rect x="13.5" y="4" width="4.5" height="16" rx="1.2" fill="currentColor" stroke="none"/>',
    kalp: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21.2l8.8-8.8a5.5 5.5 0 0 0 0-7.8z"/>',
    saat: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    yildiz: '<path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/>',
    cop: '<path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/>',
    tik: '<path d="m5 12 5 5 9-10"/>',
    kulaklik: '<path d="M3 14v-2a9 9 0 0 1 18 0v2"/><path d="M21 15a2 2 0 0 1-2 2h-1v-6h3zM3 15a2 2 0 0 0 2 2h1v-6H3z"/>',
    isik: '<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
    yas: '<circle cx="12" cy="7" r="3.5"/><path d="M5 21a7 7 0 0 1 14 0"/>',
  };
  const ikon = (ad) => `<svg class="ik" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IKON[ad] || ''}</svg>`;
  const ikonlariDoldur = (kok = document) => $$('i[data-ikon]', kok).forEach((i) => { i.outerHTML = ikon(i.dataset.ikon); });

  let bildirimZaman;
  function bildir(m) {
    const b = $('#bildirim');
    b.textContent = m;
    b.classList.add('goster');
    clearTimeout(bildirimZaman);
    bildirimZaman = setTimeout(() => b.classList.remove('goster'), m.length > 40 ? 5000 : 2800);
  }

  /* ---------- Hikaye verisini hazırla ---------- */
  const KARAKTER_SN = 13.5; // sesi olmayan sayfalarda süre tahmini için (karakter / saniye)
  const SAYFA_ARASI_SN = 1.1;
  const KUNYE = Object.assign({ seslendiren: '', ogretmenler: [] }, window.KUNYE);
  const ANLATICI = KUNYE.seslendiren;

  const cumlelereBol = (par) => (par.match(/[^.!?…:]+(?:[.!?…:]+[”"’]*|$)/g) || [par]).map((s) => s.trim()).filter(Boolean);
  const okunacakMetin = (s) => s.replace(/^[—–-]\s*/, '').replace(/[“”"]/g, '').trim();

  const HIKAYELER = (window.HIKAYELER || []).map((h) => {
    let toplam = 0;
    const sayfalar = h.sayfalar.map((s, si) => {
      const cumleler = [];
      (s.metin || []).forEach((par, pi) => cumlelereBol(par).forEach((c) => cumleler.push({ metin: c, par: pi })));
      const karakter = cumleler.reduce((t, c) => t + okunacakMetin(c.metin).length, 0);
      const sayfa = { ...s, no: si, cumleler, ilkCumle: toplam, karakter };
      toplam += cumleler.length;
      return sayfa;
    });
    const sesli = sayfalar.length > 0 && sayfalar.every((s) => s.ses);
    return { ...h, sayfalar, sesli, anlatici: h.sesAnlatici || ANLATICI, toplamCumle: toplam, kapak: sayfalar[0]?.resim, kapakKucuk: sayfalar[0]?.kucuk || sayfalar[0]?.resim };
  });
  const hikayeBul = (id) => HIKAYELER.find((h) => h.id === id);
  const DAVRANISLAR = (window.DAVRANISLAR || []).map((d) => ({ ...d, hikayeSayisi: HIKAYELER.filter((h) => (h.davranislar || []).includes(d.id)).length }));
  const sesSuresi = (s) => s.sesSure || s.karakter / KARAKTER_SN;
  const sayfaSuresi = (s, hiz = 1) => (sesSuresi(s) + SAYFA_ARASI_SN) / hiz;
  const tahminiSure = (h, hiz = 1) => h.sayfalar.reduce((t, s) => t + sayfaSuresi(s, hiz), 0);

  /* ---------- Kalıcı durum ---------- */
  const Durum = {
    ilerleme: LS.al('ilerleme', {}), // id -> {sayfa, cumle, oran, bitti, dinlendi, zaman}
    favoriler: LS.al('favoriler', []),
    ayar: Object.assign({ hiz: 1, metin: true }, LS.al('ayar', {})),
    profil: LS.al('profil', null), // {ad, davranislar: [id], tarih} – giriş ekranında seçilir
    kaydet() { LS.koy('ilerleme', this.ilerleme); LS.koy('favoriler', this.favoriler); LS.koy('ayar', this.ayar); LS.koy('profil', this.profil); },
  };

  /* ---------- Kahraman sen ol: fotoğraftan 3D karakter ---------- */
  // Sunucu (araclar/sunucu.mjs) çalışıyorsa karekodla fotoğraf yüklenir; üretilen kişiye özel sayfalar kisisel/<kimlik>/ altındadır.
  const Kahraman = { api: null, adres: null, durum: null, izle: null };
  const yeniKimlik = () => [...crypto.getRandomValues(new Uint8Array(12))].map((b) => b.toString(16).padStart(2, '0')).join('');

  async function kahramanApi() {
    if (Kahraman.api !== null) return Kahraman.api;
    if (!location.protocol.startsWith('http')) return (Kahraman.api = false);
    try {
      const y = await fetch('api/adres', { cache: 'no-store' });
      if (!y.ok) throw new Error();
      const v = await y.json();
      Kahraman.adres = v.yerel;
      Kahraman.api = true;
    } catch { Kahraman.api = false; }
    return Kahraman.api;
  }

  async function kahramanDurumAl(kimlik = Durum.profil?.kimlik) {
    if (!kimlik || !(await kahramanApi())) return null;
    try { Kahraman.durum = await (await fetch(`api/durum/${kimlik}`, { cache: 'no-store' })).json(); } catch { /* sunucu kapandı */ }
    return Kahraman.durum;
  }

  // Sayfa resmi: kişiye özel 3D sürümü hazırsa onu, değilse asıl resmi ver
  function sayfaResmi(h, i, kucuk = false) {
    const d = Kahraman.durum, k = Durum.profil?.kimlik;
    if (k && d?.hazir?.[h.id]?.includes(i)) return `kisisel/${k}/${h.id}/${kucuk ? 'kucuk/' : ''}sayfa-${String(i).padStart(2, '0')}.jpg?v=${d.surum}`;
    const s = h.sayfalar[i] || h.sayfalar[0];
    return kucuk ? (s.kucuk || s.resim || h.kapakKucuk) : (s.resim || h.kapak);
  }

  // Üretim sürerken durumu izle; yeni sayfa hazır oldukça ekranı tazele
  function kahramanIzle() {
    clearTimeout(Kahraman.izle);
    Kahraman.izle = setTimeout(async () => {
      const once = Kahraman.durum?.biten;
      const d = await kahramanDurumAl();
      if (!d) return;
      if (d.biten !== once) ekraniTazele();
      if (d.durum === 'hazirlaniyor') kahramanIzle();
    }, 4000);
  }

  function ekraniTazele() {
    if (document.body.classList.contains('giris-modu')) return;
    if (P.hikaye) { seritCiz(); sayfaCiz(true); }
    if (oy.kok.hidden) rotaCiz();
  }

  // Kişinin seçtiği davranışa uygun hikâyeler (davranış etiketi olmayan hikâyeler herkese açık).
  // Seçilen davranış için henüz hikâye yoksa tüm hikâyeler gösterilir.
  function kisiselHikayeler() {
    const sec = Durum.profil?.davranislar || [];
    if (!sec.length) return { liste: HIKAYELER, hazirlaniyor: false };
    const liste = HIKAYELER.filter((h) => !(h.davranislar || []).length || h.davranislar.some((d) => sec.includes(d)));
    return liste.length ? { liste, hazirlaniyor: false } : { liste: HIKAYELER, hazirlaniyor: true };
  }
  const HIZLAR = [0.75, 0.9, 1, 1.15, 1.3];
  if (!HIZLAR.includes(Durum.ayar.hiz)) Durum.ayar.hiz = 1; // bozuk kayıtlı değeri onar
  function hizKoy(h) {
    if (!HIZLAR.includes(h)) return;
    Durum.ayar.hiz = h;
    Durum.kaydet();
    P.audio.playbackRate = h;
    arayuzGuncelle();
  }

  /* ---------- Oynatıcı motoru ---------- */
  const P = {
    hikaye: null, sayfa: 0, cumle: 0, caliyor: false, token: 0,
    audio: new Audio(), audioSayfa: null,
    uyku: null, // {bitis: ms} | {son: true}
  };
  P.audio.preload = 'auto';
  let kaydiriliyor = false; // kullanıcı zaman çubuğunu sürüklüyor mu

  function konum() {
    const h = P.hikaye;
    if (!h) return { gecen: 0, toplam: 0, oran: 0 };
    const hiz = Durum.ayar.hiz;
    const s = h.sayfalar[P.sayfa];
    let gecen = h.sayfalar.slice(0, P.sayfa).reduce((t, x) => t + sesSuresi(x) + SAYFA_ARASI_SN, 0);
    if (P.audioSayfa === P.sayfa) gecen += P.audio.currentTime;
    else if (s.sesZaman) gecen += s.sesZaman[Math.min(P.cumle, s.sesZaman.length - 1)] || 0;
    const toplam = h.sayfalar.reduce((t, x) => t + sesSuresi(x) + SAYFA_ARASI_SN, 0);
    return { gecen: gecen / hiz, toplam: toplam / hiz, oran: Math.min(1, gecen / toplam) };
  }

  function ilerlemeKaydet(bitti = false) {
    if (!P.hikaye) return;
    const k = konum();
    Durum.ilerleme[P.hikaye.id] = { sayfa: P.sayfa, cumle: P.cumle, oran: bitti ? 1 : k.oran, bitti, dinlendi: bitti || !!Durum.ilerleme[P.hikaye.id]?.dinlendi, zaman: Date.now() };
    LS.koy('son', P.hikaye.id);
    Durum.kaydet();
  }

  function hikayeYukle(id, sayfa, cumle, oynasin = true) {
    const h = hikayeBul(id);
    if (!h) return;
    if (!h.sesli) { bildir('Bu hikâyenin seslendirmesi henüz hazır değil.'); return; }
    if (P.hikaye && P.hikaye.id !== id) duraklat();
    const degisti = P.hikaye?.id !== id;
    P.hikaye = h;
    if (sayfa == null) {
      const ilr = Durum.ilerleme[id];
      if (ilr && !ilr.bitti) { sayfa = ilr.sayfa; cumle = ilr.cumle; } else { sayfa = 0; cumle = 0; }
    }
    P.sayfa = Math.min(sayfa, h.sayfalar.length - 1);
    P.cumle = cumle || 0;
    sesiSifirla();
    if (degisti) seritCiz();
    $('#oynatici .bitti')?.remove();
    oynaticiyiAc();
    sayfaCiz(true);
    if (oynasin) oynat(); else arayuzGuncelle();
  }

  function sesiSifirla() {
    P.audio.pause();
    P.audioSayfa = null;
    if (P.audio.getAttribute('src')) P.audio.removeAttribute('src');
  }

  function oynat() {
    if (!P.hikaye) return;
    $('#oynatici .bitti')?.remove();
    const h = P.hikaye, son = h.sayfalar.length - 1;
    if (P.sayfa === son && P.cumle >= h.sayfalar[son].cumleler.length) { git(0, 0, true); return; }
    P.caliyor = true;
    arayuzGuncelle();
    anlat();
  }

  function duraklat() {
    P.caliyor = false;
    P.token++;
    P.audio.pause();
    arayuzGuncelle();
    ilerlemeKaydet();
  }

  const oynatDurdur = () => (P.caliyor ? duraklat() : oynat());

  async function anlat() {
    const t = ++P.token;
    const s = P.hikaye.sayfalar[P.sayfa];
    sayfaCiz();
    if (P.audioSayfa !== P.sayfa) {
      sesiSifirla();
      P.audio.src = s.ses;
      P.audioSayfa = P.sayfa;
      // Kalınan cümleden başla (cümle zamanları js/hikayeler.js içindeki sesZaman alanında)
      const hedef = P.cumle > 0 ? s.sesZaman?.[P.cumle] : null;
      if (hedef != null) {
        if (P.audio.readyState < 1) {
          await new Promise((coz) => { P.audio.addEventListener('loadedmetadata', coz, { once: true }); setTimeout(coz, 4000); });
        }
        if (t !== P.token) return;
        P.audio.currentTime = hedef;
      }
    }
    vurgula();
    P.audio.playbackRate = Durum.ayar.hiz;
    P.audio.onended = () => { if (t === P.token && P.caliyor) sayfaBitti(t); };
    try { await P.audio.play(); } catch (e) {
      if (t === P.token && e.name !== 'AbortError') {
        // Ses yüklenemediyse kaynağı sıfırla ki tekrar denendiğinde yeniden yüklensin
        sesiSifirla();
        bildir(navigator.onLine === false || e.name === 'NotSupportedError'
          ? 'Ses yüklenemedi. Uygulamayı Baslat.bat ile yeniden açıp tekrar deneyin.'
          : 'Ses çalınamadı. Lütfen tekrar deneyin.');
        duraklat();
      }
    }
  }

  function sayfaBitti(t) {
    const h = P.hikaye;
    if (P.sayfa >= h.sayfalar.length - 1) { hikayeBitti(); return; }
    arayuzGuncelle();
    setTimeout(() => {
      if (t !== P.token || !P.caliyor) return;
      P.sayfa++;
      P.cumle = 0;
      ilerlemeKaydet();
      anlat();
    }, SAYFA_ARASI_SN * 1000 / Durum.ayar.hiz);
  }

  function hikayeBitti() {
    P.caliyor = false;
    P.token++;
    const h = P.hikaye;
    P.cumle = h.sayfalar[P.sayfa].cumleler.length;
    ilerlemeKaydet(true);
    arayuzGuncelle();
    vurgula();
    const uykuSonu = P.uyku?.son;
    if (uykuSonu) { uykuKur(null); bildir('İyi uykular 🌙'); }
    const div = document.createElement('div');
    div.className = 'bitti';
    div.innerHTML = `<div class="bitti-ic">
      <div class="yildiz3">${ikon('yildiz')}${ikon('yildiz')}${ikon('yildiz')}</div>
      <h2>${uykuSonu ? 'İyi uykular…' : 'Hikâye bitti'}</h2>
      <p>${kacis(h.mesaj || 'Dinlediğin için teşekkürler.')}</p>
      <div class="dugmeler">
        <button class="dugme ana" data-is="bastan">${ikon('geri')} Baştan dinle</button>
        <button class="dugme ikincil" data-is="kapat">Kitaplığa dön</button>
      </div></div>`;
    div.addEventListener('click', (e) => {
      const is = e.target.closest('[data-is]')?.dataset.is;
      if (is === 'bastan') { div.remove(); git(0, 0, true); }
      if (is === 'kapat') { div.remove(); oynaticiyiKapat(); location.hash = '#/'; }
    });
    $('#oynatici').appendChild(div);
  }

  function git(sayfa, cumle = 0, oynasin = P.caliyor) {
    const h = P.hikaye;
    if (!h) return;
    P.token++;
    sesiSifirla();
    P.sayfa = Math.max(0, Math.min(sayfa, h.sayfalar.length - 1));
    P.cumle = Math.max(0, Math.min(cumle, h.sayfalar[P.sayfa].cumleler.length - 1));
    $('#oynatici .bitti')?.remove();
    ilerlemeKaydet();
    if (oynasin) { P.caliyor = true; anlat(); } else { P.caliyor = false; sayfaCiz(); }
    arayuzGuncelle();
  }

  // Önceki / sonraki cümleye git (sesi olmayan cümleleri atlar)
  function cumleAdim(yon) {
    const h = P.hikaye;
    if (!h) return;
    let s = P.sayfa, c = P.cumle;
    do {
      c += yon;
      if (c < 0) { if (s === 0) { c = 0; break; } s--; c = h.sayfalar[s].cumleler.length - 1; }
      if (c >= h.sayfalar[s].cumleler.length) { if (s === h.sayfalar.length - 1) return; s++; c = 0; }
    } while (h.sayfalar[s].sesZaman?.[c] === null);
    git(s, c);
  }

  /* ---------- Uyku zamanlayıcısı ---------- */
  let uykuSayac = null;
  function uykuKur(dk) {
    clearInterval(uykuSayac);
    P.uyku = null;
    if (dk === 'son') P.uyku = { son: true };
    else if (dk) {
      P.uyku = { bitis: Date.now() + dk * 60000 };
      uykuSayac = setInterval(() => {
        if (!P.uyku?.bitis) return;
        if (Date.now() >= P.uyku.bitis) { uykuKur(null); duraklat(); bildir('İyi uykular 🌙'); }
        arayuzGuncelle();
      }, 1000);
    }
    arayuzGuncelle();
  }

  /* ---------- Oynatıcı arayüzü ---------- */
  const oy = {
    kok: $('#oynatici'), resim: $('#oyResim'), kutu: $('#oyResimKutu'), video: $('#oyVideo'), metin: $('#oyMetin'), oynat: $('#oyOynat'), kaydirici: $('#oyKaydirici'),
  };

  function oynaticiyiAc() {
    oy.kok.hidden = false;
    document.body.classList.add('kilitli');
    $('#mini').hidden = true;
    oy.kok.classList.toggle('metinsiz', !Durum.ayar.metin);
    $('#oyMetinDugme').setAttribute('aria-pressed', String(Durum.ayar.metin));
    setTimeout(() => { vurgula(); seritiOrtala(); }, 50);
  }
  /* ---------- Tahta görünümü ---------- */
  let dugmeSayaci = null;
  function dugmeleriGoster() {
    clearTimeout(dugmeSayaci);
    oy.kok.classList.remove('dugmesiz');
    if (!oy.kok.classList.contains('tahta')) return;
    dugmeSayaci = setTimeout(() => {
      if (P.caliyor && $('#secim').hidden) oy.kok.classList.add('dugmesiz'); else dugmeleriGoster();
    }, 3000);
  }
  function tahtaKoy(acik) {
    if (oy.kok.classList.contains('tahta') === acik) return;
    oy.kok.classList.toggle('tahta', acik);
    $('#oyTahta').classList.toggle('aktif', acik);
    $('#oyTahta').setAttribute('aria-pressed', String(acik));
    $('#oyTahta span').textContent = acik ? 'Tahtadan çık' : 'Tahta görünümü';
    if (acik) document.documentElement.requestFullscreen?.().catch(() => { /* tam ekran izni yoksa pencere içinde kalır */ });
    else if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    dugmeleriGoster();
  }
  $('#oyTahta').addEventListener('click', () => tahtaKoy(!oy.kok.classList.contains('tahta')));
  ['pointermove', 'pointerdown', 'focusin'].forEach((o) => oy.kok.addEventListener(o, dugmeleriGoster));
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement) tahtaKoy(false); });

  function oynaticiyiKapat() {
    tahtaKoy(false);
    oy.kok.hidden = true;
    document.body.classList.remove('kilitli');
    if (P.hikaye) $('#mini').hidden = false;
    arayuzGuncelle();
    rotaCiz();
  }

  function seritCiz() {
    const h = P.hikaye;
    $('#oySerit').innerHTML = h.sayfalar.map((s, i) =>
      `<button data-sayfa="${i}" aria-label="${i === 0 ? 'Kapak' : 'Sayfa ' + i}"><img src="${kacis(sayfaResmi(h, i, true))}" alt="" loading="lazy"></button>`).join('');
  }

  /* Sayfa videosu (sessiz): her zaman anlatım sesini izler. Video yoksa ya da yüklenemezse resim görünür. */
  function videoKur(s) {
    const yeni = s.video || '';
    if ((oy.video.getAttribute('src') || '') === yeni) return;
    oy.kutu.classList.remove('videolu');
    oy.video.pause();
    if (yeni) oy.video.src = yeni; else oy.video.removeAttribute('src');
    oy.video.load();
  }
  function videoEsle() {
    const v = oy.video, a = P.audio;
    if (!v.getAttribute('src') || v.readyState < 1) return;
    if (P.audioSayfa !== P.sayfa || a.paused || oy.kok.hidden) { v.pause(); return; }
    const hedef = Math.min(a.currentTime, v.duration - 0.05);
    v.playbackRate = a.playbackRate;
    if (!v.seeking && Math.abs(v.currentTime - hedef) > 0.3) v.currentTime = hedef;
    if (v.paused && hedef < v.duration - 0.1) v.play().catch(() => { /* resim görünmeye devam eder */ });
  }
  ['playing', 'pause', 'timeupdate', 'seeked', 'ratechange'].forEach((o) => P.audio.addEventListener(o, videoEsle));
  oy.video.addEventListener('loadedmetadata', videoEsle);
  oy.video.addEventListener('playing', () => oy.kutu.classList.add('videolu'));
  oy.video.addEventListener('error', () => oy.kutu.classList.remove('videolu'));

  let cizilenSayfa = null;
  function sayfaCiz(zorla = false) {
    const h = P.hikaye;
    const s = h.sayfalar[P.sayfa];
    const anahtar = h.id + ':' + P.sayfa + ':' + (Kahraman.durum?.surum || 0);
    if (cizilenSayfa !== anahtar || zorla) {
      cizilenSayfa = anahtar;
      const yeni = sayfaResmi(h, P.sayfa);
      videoKur(yeni.startsWith('kisisel/') ? {} : s); // kişiye özel resim varsa video gösterilmez
      if (oy.resim.getAttribute('src') !== yeni) {
        oy.resim.classList.add('degisiyor');
        const onYukle = new Image();
        onYukle.onload = onYukle.onerror = () => {
          oy.resim.src = yeni;
          requestAnimationFrame(() => oy.resim.classList.remove('degisiyor'));
        };
        onYukle.src = yeni;
      }
      oy.resim.alt = `${h.baslik} – ${P.sayfa === 0 ? 'kapak' : 'sayfa ' + P.sayfa}`;
      $('#oyArka').style.backgroundImage = `url("${sayfaResmi(h, P.sayfa, true)}")`;
      $('#oySayfaNo').textContent = P.sayfa === 0 ? 'Kapak' : `Sayfa ${P.sayfa} / ${h.sayfalar.length - 1}`;
      $('#oyBaslik').textContent = h.baslik;
      const paragraflar = [];
      s.cumleler.forEach((c, i) => {
        (paragraflar[c.par] ||= []).push(`<span class="c" data-c="${i}">${kacis(c.metin)}</span>`);
      });
      oy.metin.innerHTML = paragraflar.filter(Boolean).map((p) => `<p>${p.join(' ')}</p>`).join('');
      oy.metin.scrollTop = 0;
      $$('#oySerit button').forEach((b) => b.classList.toggle('simdi', Number(b.dataset.sayfa) === P.sayfa));
      seritiOrtala();
    }
    vurgula();
    arayuzGuncelle();
  }

  // scrollIntoView tüm oynatıcıyı kaydırabildiği için şeridi elle ortalıyoruz
  function seritiOrtala() {
    const serit = $('#oySerit'), b = $('#oySerit .simdi');
    if (b) serit.scrollTo({ left: b.offsetLeft - serit.clientWidth / 2 + b.offsetWidth / 2, behavior: 'smooth' });
  }

  function vurgula() {
    $$('.c', oy.metin).forEach((el) => {
      const i = Number(el.dataset.c);
      el.classList.toggle('simdi', i === P.cumle);
      el.classList.toggle('okundu', i < P.cumle);
    });
    const simdi = $('.c.simdi', oy.metin);
    if (simdi && !oy.kok.hidden) {
      const k = oy.metin.getBoundingClientRect(), r = simdi.getBoundingClientRect();
      if (r.top < k.top + 30 || r.bottom > k.bottom - 30) oy.metin.scrollTop += r.top - k.top - k.height / 3;
    }
  }

  function arayuzGuncelle() {
    const h = P.hikaye;
    if (!h) return;
    const k = konum();
    const ikonAd = P.caliyor ? 'duraklat' : 'oynat';
    oy.oynat.innerHTML = ikon(ikonAd);
    oy.oynat.setAttribute('aria-label', P.caliyor ? 'Duraklat' : 'Oynat');
    $('#miniOynat').innerHTML = ikon(ikonAd);
    $('#miniOynat').setAttribute('aria-label', P.caliyor ? 'Duraklat' : 'Oynat');
    $('#oyGecen').textContent = sure(k.gecen);
    $('#oyKalan').textContent = '-' + sure(k.toplam - k.gecen);
    if (!kaydiriliyor) {
      oy.kaydirici.max = String(h.toplamCumle);
      oy.kaydirici.value = String(h.sayfalar[P.sayfa].ilkCumle + Math.min(P.cumle, h.sayfalar[P.sayfa].cumleler.length));
    }
    oy.kaydirici.style.setProperty('--dolu', (k.oran * 100).toFixed(2) + '%');
    $('#oyOncekiSayfa').disabled = P.sayfa === 0 && P.cumle === 0;
    $('#oySonrakiSayfa').disabled = P.sayfa >= h.sayfalar.length - 1;
    $('#oyHiz span').textContent = `${String(Durum.ayar.hiz).replace('.', ',')}×`;
    $('#oyHiz').classList.toggle('aktif', Durum.ayar.hiz !== 1);
    const uykuYazi = P.uyku?.son ? 'Hikâye sonunda' : P.uyku?.bitis ? sure((P.uyku.bitis - Date.now()) / 1000) : 'Uyku';
    $('#oyUyku span').textContent = uykuYazi;
    $('#oyUyku').classList.toggle('aktif', !!P.uyku);
    $('#oyAnlatici span').textContent = `Seslendiren: ${h.anlatici}`;
    // Mini oynatıcı
    const miniResim = sayfaResmi(h, P.sayfa, true);
    if ($('#miniKapak').getAttribute('src') !== miniResim) $('#miniKapak').src = miniResim;
    $('#miniBaslik').textContent = h.baslik;
    $('#miniAlt').textContent = `${P.sayfa === 0 ? 'Kapak' : 'Sayfa ' + P.sayfa} · ${sure(k.toplam - k.gecen)} kaldı`;
    $('#miniCubuk').style.width = (k.oran * 100).toFixed(1) + '%';
    medyaOturumu();
  }

  // Okunan cümleyi sesin zamanına göre izle
  P.audio.addEventListener('timeupdate', () => {
    if (!P.caliyor || !P.hikaye || P.audioSayfa !== P.sayfa) return;
    const s = P.hikaye.sayfalar[P.sayfa];
    if (s.sesZaman) {
      let i = 0;
      s.sesZaman.forEach((z, k) => { if (z != null && z <= P.audio.currentTime + 0.05) i = k; });
      if (i !== P.cumle) { P.cumle = i; vurgula(); ilerlemeKaydet(); }
    }
    arayuzGuncelle();
  });

  /* Kilit ekranı / kulaklık kontrolleri */
  let sonMedya = null;
  function medyaOturumu() {
    if (!('mediaSession' in navigator) || !P.hikaye) return;
    const h = P.hikaye;
    const anahtar = h.id + P.sayfa;
    if (sonMedya !== anahtar) {
      sonMedya = anahtar;
      const resim = new URL(sayfaResmi(h, P.sayfa), location.href).href;
      navigator.mediaSession.metadata = new MediaMetadata({
        title: h.baslik, artist: `Seslendiren: ${h.anlatici}`, album: 'İyileştiren Hikayeler',
        artwork: [{ src: resim, sizes: '1200x675', type: 'image/jpeg' }],
      });
    }
    navigator.mediaSession.playbackState = P.caliyor ? 'playing' : 'paused';
  }
  if ('mediaSession' in navigator) {
    const ms = navigator.mediaSession;
    const yap = (a, f) => { try { ms.setActionHandler(a, f); } catch { /* desteklenmiyor */ } };
    yap('play', oynat);
    yap('pause', duraklat);
    yap('previoustrack', () => git(P.sayfa - 1));
    yap('nexttrack', () => git(P.sayfa + 1));
  }

  /* Oynatıcı olayları */
  oy.oynat.addEventListener('click', oynatDurdur);
  $('#miniOynat').addEventListener('click', oynatDurdur);
  $('#miniAc').addEventListener('click', oynaticiyiAc);
  $('#oyKapat').addEventListener('click', oynaticiyiKapat);
  $('#oyGeri').addEventListener('click', () => cumleAdim(-1));
  $('#oyIleri').addEventListener('click', () => cumleAdim(1));
  $('#oyOncekiSayfa').addEventListener('click', () => (P.cumle > 0 ? git(P.sayfa, 0) : git(P.sayfa - 1)));
  $('#oySonrakiSayfa').addEventListener('click', () => git(P.sayfa + 1));
  $('#oySerit').addEventListener('click', (e) => { const b = e.target.closest('[data-sayfa]'); if (b) git(Number(b.dataset.sayfa)); });
  oy.metin.addEventListener('click', (e) => {
    const c = e.target.closest('.c');
    if (!c) return;
    const i = Number(c.dataset.c);
    if (P.hikaye.sayfalar[P.sayfa].sesZaman?.[i] === null) return; // bu cümle kayıtta okunmuyor
    git(P.sayfa, i, true);
  });
  $('#oyMetinDugme').addEventListener('click', () => {
    Durum.ayar.metin = !Durum.ayar.metin;
    Durum.kaydet();
    oy.kok.classList.toggle('metinsiz', !Durum.ayar.metin);
    $('#oyMetinDugme').setAttribute('aria-pressed', String(Durum.ayar.metin));
  });

  oy.kaydirici.addEventListener('input', () => {
    kaydiriliyor = true;
    const h = P.hikaye, v = Number(oy.kaydirici.value);
    const s = [...h.sayfalar].reverse().find((x) => x.ilkCumle <= v) || h.sayfalar[0];
    $('#oyGecen').textContent = s.no === 0 ? 'Kapak' : `Sayfa ${s.no}`;
    oy.kaydirici.style.setProperty('--dolu', (v / h.toplamCumle * 100).toFixed(2) + '%');
  });
  oy.kaydirici.addEventListener('change', () => {
    kaydiriliyor = false;
    const h = P.hikaye, v = Number(oy.kaydirici.value);
    const s = [...h.sayfalar].reverse().find((x) => x.ilkCumle <= v && x.cumleler.length) || h.sayfalar[0];
    let c = Math.min(v - s.ilkCumle, s.cumleler.length - 1);
    while (c > 0 && s.sesZaman?.[c] === null) c--;
    git(s.no, c);
  });

  document.addEventListener('keydown', (e) => {
    if (oy.kok.hidden || e.target.closest('input, textarea') || !$('#secim').hidden) return;
    if (e.code === 'Space') { e.preventDefault(); oynatDurdur(); }
    else if (e.key === 'ArrowRight') cumleAdim(1);
    else if (e.key === 'ArrowLeft') cumleAdim(-1);
    else if (e.key === 'Escape') { if (oy.kok.classList.contains('tahta')) tahtaKoy(false); else oynaticiyiKapat(); }
  });

  /* ---------- Alttan açılan seçim penceresi ---------- */
  // Her pencere tek bir tıklama işleyicisi kullanır (önceki pencerenin işleyicisi silinir)
  function secimAc(baslik, html, tiklaninca) {
    $('#secimBaslik').textContent = baslik;
    $('#secimIcerik').innerHTML = html;
    $('#secimIcerik').onclick = tiklaninca;
    $('#perde').hidden = false;
    $('#secim').hidden = false;
    $('#secim').querySelector('button')?.focus();
  }
  function secimKapat() { $('#perde').hidden = true; $('#secim').hidden = true; }
  $('#perde').addEventListener('click', secimKapat);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !$('#secim').hidden) { e.stopPropagation(); secimKapat(); } }, true);

  const secenekHtml = (deger, baslik, alt, secili) => `<button class="secenek ${secili ? 'secili' : ''}" data-deger="${kacis(deger)}">
    <span class="yazi">${kacis(baslik)}${alt ? `<small>${kacis(alt)}</small>` : ''}</span><span class="tik">${secili ? ikon('tik') : ''}</span></button>`;

  $('#oyHiz').addEventListener('click', () => {
    const ad = { 0.75: 'Çok yavaş', 0.9: 'Yavaş', 1: 'Normal', 1.15: 'Biraz hızlı', 1.3: 'Hızlı' };
    secimAc('Anlatım hızı', `<div class="secenekler">${HIZLAR.map((h) => secenekHtml(h, `${String(h).replace('.', ',')}×`, ad[h], Durum.ayar.hiz === h)).join('')}</div>`, (e) => {
      const b = e.target.closest('[data-deger]');
      if (!b) return;
      hizKoy(Number(b.dataset.deger));
      secimKapat();
    });
  });

  $('#oyUyku').addEventListener('click', () => {
    const sec = [[null, 'Kapalı'], [5, '5 dakika'], [10, '10 dakika'], [15, '15 dakika'], [30, '30 dakika'], ['son', 'Hikâye bitince']];
    const simdiki = P.uyku?.son ? 'son' : P.uyku ? 'x' : null;
    secimAc('Uyku zamanlayıcısı', `<p>Süre dolunca anlatım durur. Uyku öncesi dinlemeler için ideal.</p>
      <div class="secenekler">${sec.map(([d, a]) => secenekHtml(d ?? '', a, '', simdiki === d)).join('')}</div>`, (e) => {
      const b = e.target.closest('[data-deger]');
      if (!b) return;
      const d = b.dataset.deger;
      uykuKur(d === '' ? null : d === 'son' ? 'son' : Number(d));
      if (d) bildir(d === 'son' ? 'Hikâye bitince duracak 🌙' : `${d} dakika sonra duracak 🌙`);
      secimKapat();
    });
  });

  /* ---------- Ekranlar ---------- */
  const ekran = $('#ekran');

  function kartHtml(h) {
    const ilr = Durum.ilerleme[h.id];
    const oran = ilr?.bitti ? 1 : ilr?.oran || 0;
    return `<a class="kart" href="#/hikaye/${h.id}">
      <div class="kart-kapak">
        <img src="${kacis(sayfaResmi(h, 0, true))}" alt="" loading="lazy">
        <span class="rozet">${ilr?.bitti || ilr?.dinlendi ? ikon('tik') + ' Dinlendi' : h.sesli ? ikon('saat') + ' ' + dakika(tahminiSure(h)) : 'Yakında'}</span>
        ${oran > 0 && !ilr?.bitti ? `<div class="ilerleme"><span style="width:${(oran * 100).toFixed(0)}%"></span></div>` : ''}
      </div>
      <strong>${kacis(h.baslik)}</strong>
      <small>${kacis((h.temalar || []).slice(0, 2).join(' · ') || h.altBaslik)}</small>
    </a>`;
  }

  function devamKarti(h) {
    const ilr = Durum.ilerleme[h.id];
    const si = h.sayfalar[ilr.sayfa] ? ilr.sayfa : 0;
    const kalan = tahminiSure(h) * (1 - (ilr.oran || 0));
    return `<button class="devam" data-dinle="${h.id}">
      <img src="${kacis(sayfaResmi(h, si, true))}" alt="">
      <span class="yazi"><strong>${kacis(h.baslik)}</strong>
        <small>${ilr.sayfa === 0 ? 'Kapak' : 'Sayfa ' + ilr.sayfa} · ${dakika(kalan)} kaldı</small>
        <span class="ilerleme"><span style="width:${((ilr.oran || 0) * 100).toFixed(0)}%"></span></span></span>
      <span class="yuvarlak">${ikon('oynat')}</span></button>`;
  }

  function ustHtml() {
    return `<header class="ust"><a class="logo" href="#/"><img src="ikonlar/ikon-192.png" alt="">
      <span><b>İyileştiren Hikayeler</b><small>${Durum.profil?.ad ? `Merhaba ${kacis(Durum.profil.ad)} 🌙` : 'Kalbe dokunan sesli hikâyeler'}</small></span></a></header>`;
  }

  const devamEdiyor = (id) => { const i = Durum.ilerleme[id]; return !!(i && !i.bitti && i.oran > 0); };

  let seciliTema = null;
  function kesfetCiz() {
    const { liste: kisisel, hazirlaniyor } = kisiselHikayeler();
    const devamEdenler = kisisel.filter((h) => h.sesli && devamEdiyor(h.id))
      .sort((a, b) => Durum.ilerleme[b.id].zaman - Durum.ilerleme[a.id].zaman);
    const one = [...kisisel].reverse().find((h) => h.sesli) || kisisel[kisisel.length - 1];
    const temalar = [...new Set(kisisel.flatMap((h) => h.temalar || []))];
    if (seciliTema && !temalar.includes(seciliTema)) seciliTema = null;
    const liste = kisisel.filter((h) => !seciliTema || (h.temalar || []).includes(seciliTema));

    ekran.innerHTML = `${ustHtml()}
      ${hazirlaniyor ? `<div class="not-kutu">${ikon('isik')}<p><b>Sana özel hikâyeler hazırlanıyor.</b> Hazır olduklarında burada görünecek; bu sırada tüm hikâyeleri dinleyebilirsin.</p></div>` : ''}
      ${one ? `<section class="vitrin">
        <a href="#/hikaye/${one.id}" class="vitrin-kapak"><img src="${kacis(sayfaResmi(one, 0))}" alt="${kacis(one.baslik)} kapağı"></a>
        <div>
          <span class="etiket">${ikon('isik')} Yeni hikâye</span>
          <h1>${kacis(one.baslik)}</h1>
          <p>${kacis(one.aciklama || one.altBaslik)}</p>
          <div class="meta">
            <span class="cip">${ikon('saat')} ${dakika(tahminiSure(one))}</span>
            ${one.yas ? `<span class="cip">${ikon('yas')} ${kacis(one.yas)}</span>` : ''}
            <span class="cip">${ikon('mikrofon')} Seslendiren: ${kacis(one.anlatici)}</span>
          </div>
          <div class="dugmeler">
            ${one.sesli ? `<button class="dugme ana" data-dinle="${one.id}">${ikon('oynat')} ${devamEdiyor(one.id) ? 'Devam et' : 'Hemen dinle'}</button>` : ''}
            <a class="dugme ikincil" href="#/hikaye/${one.id}">Detaylar</a>
          </div>
        </div>
      </section>` : ''}
      ${devamEdenler.length ? `<section class="bolum"><div class="bolum-baslik"><h2>Dinlemeye devam et</h2></div>
        <div class="bolumler">${devamEdenler.map(devamKarti).join('')}</div></section>` : ''}
      <section class="bolum">
        <div class="bolum-baslik"><h2>${hazirlaniyor || !(Durum.profil?.davranislar || []).length ? 'Tüm hikâyeler' : (Durum.profil?.ad ? `${kacis(Durum.profil.ad)} için hikâyeler` : 'Senin için hikâyeler')}</h2><small>${kisisel.length} hikâye</small></div>
        ${temalar.length ? `<div class="temalar" style="margin-bottom:16px">
          <button class="cip ${!seciliTema ? 'secili' : ''}" data-tema="">Hepsi</button>
          ${temalar.map((t) => `<button class="cip ${seciliTema === t ? 'secili' : ''}" data-tema="${kacis(t)}">${kacis(t)}</button>`).join('')}
        </div>` : ''}
        <div class="izgara">${liste.map(kartHtml).join('')}
          <div class="yakinda">${ikon('yildiz')}<span>Yeni iyileştiren<br>hikâyeler yolda…</span></div>
        </div>
      </section>
      <section class="bolum">${kunyeHtml()}</section>`;
  }

  function detayCiz(id) {
    const h = hikayeBul(id);
    if (!h) { ekran.innerHTML = `${ustHtml()}<div class="bos">${ikon('kitap')}<p>Bu hikâye bulunamadı.</p><a class="dugme ana" href="#/">Keşfet’e dön</a></div>`; return; }
    const ilr = Durum.ilerleme[id];
    const devam = devamEdiyor(id);
    const fav = Durum.favoriler.includes(id);
    const simdiCalan = P.hikaye?.id === id ? P.sayfa : (devam ? ilr.sayfa : -1);
    ekran.innerHTML = `<button class="geri" data-geri>${ikon('sol')} Geri</button>
      <article class="detay">
        <div class="detay-kapak"><img src="${kacis(sayfaResmi(h, 0))}" alt="${kacis(h.baslik)} kapağı"></div>
        <div>
          <span class="etiket">${ikon('kulaklik')} Sesli hikâye</span>
          <h1>${kacis(h.baslik)}</h1>
          <p class="alt">${kacis(h.altBaslik)}</p>
          <div class="meta">
            <span class="cip">${ikon('saat')} ${dakika(tahminiSure(h))}</span>
            ${h.yas ? `<span class="cip">${ikon('yas')} ${kacis(h.yas)}</span>` : ''}
            <span class="cip">${ikon('kitap')} ${h.sayfalar.length - 1} sayfa</span>
            <span class="cip" style="color:var(--vurgu)">${ikon('mikrofon')} Seslendiren: ${kacis(h.anlatici)}</span>
          </div>
          ${devam ? `<div class="ilerleme" style="max-width:360px;margin:-6px 0 18px"><span style="width:${(ilr.oran * 100).toFixed(0)}%"></span></div>` : ''}
          <div class="dugmeler">
            ${h.sesli ? `<button class="dugme ana" data-dinle="${id}">${ikon('oynat')} ${devam ? 'Devam et' : ilr?.dinlendi ? 'Yeniden dinle' : 'Dinle'}</button>`
              : `<span class="cip">Seslendirmesi yakında</span>`}
            ${devam ? `<button class="dugme ikincil" data-bastan="${id}">${ikon('geri')} Baştan</button>` : ''}
            <button class="dugme ikincil fav ${fav ? 'secili' : ''}" data-fav="${id}" aria-pressed="${fav}">${ikon('kalp')} ${fav ? 'Kitaplığımda' : 'Kitaplığa ekle'}</button>
          </div>
          ${h.aciklama ? `<p class="aciklama">${kacis(h.aciklama)}</p>` : ''}
          ${h.mesaj ? `<div class="mesaj">${ikon('yildiz')}<div><b>Hikâyenin mesajı</b><p>${kacis(h.mesaj)}</p></div></div>` : ''}
          ${(h.temalar || []).length ? `<div class="meta">${h.temalar.map((t) => `<span class="cip">${kacis(t)}</span>`).join('')}</div>` : ''}
          <div class="bolum"><div class="bolum-baslik"><h2>Sayfalar</h2></div>
            <div class="bolumler">${h.sayfalar.map((s, i) => `<button class="bolum-satir ${i === simdiCalan ? 'simdi' : ''}" ${h.sesli ? `data-dinle="${id}" data-sayfa="${i}"` : 'disabled'}>
              <img src="${kacis(sayfaResmi(h, i, true))}" alt="" loading="lazy">
              <span class="yazi"><strong>${i === 0 ? 'Kapak' : 'Sayfa ' + i}</strong>
              <small>${kacis((s.metin || []).join(' '))}</small></span>
              <span class="sure">${sure(sayfaSuresi(s))}</span></button>`).join('')}</div>
          </div>
          ${aileHtml(h.aile)}
          <div class="bolum">${kunyeHtml(h)}</div>
        </div>
      </article>`;
  }

  function kitaplikCiz() {
    const favs = HIKAYELER.filter((h) => Durum.favoriler.includes(h.id));
    const baslanan = HIKAYELER.filter((h) => Durum.ilerleme[h.id] && !Durum.favoriler.includes(h.id));
    const hepsi = [...favs, ...baslanan];
    ekran.innerHTML = `${ustHtml()}
      <section class="bolum"><div class="bolum-baslik"><h2>Kitaplığım</h2><small>${hepsi.length} hikâye</small></div>
      ${hepsi.length ? `<div class="izgara">${hepsi.map(kartHtml).join('')}</div>`
        : `<div class="bos">${ikon('kalp')}<p>Henüz kitaplığında hikâye yok.<br>Sevdiğin hikâyeleri kalp simgesiyle buraya ekleyebilirsin.</p><a class="dugme ana" href="#/">Hikâyeleri keşfet</a></div>`}
      </section>`;
  }

  // Hikâyenin sonundaki "Aileler ve Eğitimciler İçin" sohbet önerileri (seslendirilmez)
  function aileHtml(a) {
    if (!a?.maddeler?.length) return '';
    const madde = (m) => {
      const e = /^([^:?.!]{3,45}):\s+(.+)$/s.exec(m);
      return `<li>${e ? `<b>${kacis(e[1])}</b>${kacis(e[2])}` : kacis(m)}</li>`;
    };
    return `<div class="bolum"><div class="aile">
      <h3>${ikon('kalp')} ${kacis(a.baslik)}</h3>
      <ul>${a.maddeler.map(madde).join('')}</ul>
      ${a.kapanis ? `<p>${kacis(a.kapanis)}</p>` : ''}
    </div></div>`;
  }

  /* ---------- Künye ---------- */
  // Hikâye sayfasında o hikâyeyi okuyan kişi, genel künyede sesi hazır hikâyeleri okuyan herkes yazılır
  function kunyeHtml(h) {
    const okuyanlar = h ? [h.anlatici] : [...new Set(HIKAYELER.filter((x) => x.sesli).map((x) => x.anlatici))];
    if (!okuyanlar.length && KUNYE.seslendiren) okuyanlar.push(KUNYE.seslendiren);
    return `<div class="kunye">
      <h3>${ikon('kitap')} Künye</h3>
      <dl>
        ${okuyanlar.length === 1 ? `<dt>Seslendiren</dt><dd>${kacis(okuyanlar[0])}</dd>`
          : okuyanlar.length ? `<dt>Seslendirenler</dt><dd><ul>${okuyanlar.map((o) => `<li>${kacis(o)}</li>`).join('')}</ul></dd>` : ''}
        ${KUNYE.ogretmenler.length ? `<dt>Hazırlayan özel eğitim öğretmenleri</dt>
          <dd><ul>${KUNYE.ogretmenler.map((o) => `<li>${kacis(o)}</li>`).join('')}</ul></dd>` : ''}
      </dl>
    </div>`;
  }

  function kunyeCiz() {
    ekran.innerHTML = `<button class="geri" data-geri>${ikon('sol')} Geri</button>
      <section class="bolum" style="margin-top:8px"><div class="bolum-baslik"><h2>İyileştiren Hikayeler</h2></div>
        <p style="color:var(--soluk);margin:-4px 0 18px">Kalbe dokunan, iyileştiren sesli hikâyeler.</p>
        ${kunyeHtml()}
      </section>`;
  }

  function kahramanKartiHtml() {
    if (Kahraman.api === false) {
      return `<div class="ayar-kart"><h3>Kahraman sen ol</h3><p>Fotoğraftan 3D kahraman karakteri, uygulama bilgisayarda <b>Baslat.bat</b> ile açıldığında kullanılabilir.</p></div>`;
    }
    // Eski profillerde kahraman kodu yoksa şimdi oluştur
    if (Durum.profil && !Durum.profil.kimlik) { Durum.profil.kimlik = yeniKimlik(); Durum.kaydet(); }
    const d = Kahraman.durum;
    const foto = d?.foto;
    const var_ = foto || d?.biten > 0;
    return `<div class="ayar-kart"><h3>Kahraman sen ol</h3>
      <p>${foto ? 'Hikâyelerin kahramanı, yüklenen fotoğraftan hazırlanan 3D karakter.' : var_ ? 'Hikâyelerin kahramanı, elle hazırlanan 3D karakter.' : 'Karekodla bir fotoğraf yükle; hikâyelerin kahramanı fotoğraftaki çocuğa benzeyen 3D bir karakter olsun.'}</p>
      ${var_ ? `<div class="kahraman-durum ayar">${kahramanDurumHtml(d, Durum.profil.kimlik)}</div>` : ''}
      <div class="dugmeler">
        <a class="dugme ikincil kucuk" href="#/giris/kahraman">${ikon('yildiz')} ${foto ? 'Yeni fotoğraf yükle' : 'Fotoğraf yükle'}</a>
        ${var_ ? `<button class="dugme kirmizi kucuk" data-kahraman="sil">${ikon('cop')} ${foto ? 'Fotoğrafı ve karakteri sil' : 'Kahraman resimlerini sil'}</button>` : ''}
      </div>
      <p class="kahraman-kod">Elle hazırlanan resimler için kahraman kodu: <code>${kacis(Durum.profil?.kimlik || '')}</code>
        <button class="dugme ikincil kucuk" data-kahraman="kopyala">Kopyala</button></p></div>`;
  }

  function ayarlarCiz(tazele = true) {
    // Kahraman durumunu sunucudan tazeleyip kartı bir kez daha çiz
    if (tazele) {
      (Durum.profil?.kimlik ? kahramanDurumAl() : kahramanApi())
        .then(() => { if (location.hash === '#/ayarlar' && oy.kok.hidden) ayarlarCiz(false); });
    }
    ekran.innerHTML = `${ustHtml()}
      <section class="bolum"><div class="bolum-baslik"><h2>Ayarlar</h2></div>
        <div class="ayar-kart"><h3>Kişiselleştirme</h3>
          <p>Hikâyeler ${Durum.profil?.ad ? kacis(Durum.profil.ad) + ' için' : 'sana göre'} seçiliyor; şu an ${kisiselHikayeler().liste.length} hikâye gösteriliyor. Adı veya seçimi buradan değiştirebilirsin.</p>
          <a class="dugme ikincil kucuk" href="#/giris/duzenle">${ikon('kalp')} Seçimi değiştir</a>
        </div>
        ${kahramanKartiHtml()}
        <div class="ayar-kart"><h3>Anlatım hızı</h3><p>Oynatıcıdaki hız düğmesiyle de değiştirebilirsin.</p>
          <div class="temalar">${HIZLAR.map((h) => `<button class="cip ${Durum.ayar.hiz === h ? 'secili' : ''}" data-hiz="${h}">${String(h).replace('.', ',')}×</button>`).join('')}</div>
        </div>
        <div class="ayar-kart"><h3>Dinleme geçmişi</h3><p>Kaldığın yerleri ve kitaplığını bu cihazdan siler.</p>
          <button class="dugme kirmizi kucuk" id="gecmisSil">${ikon('cop')} Geçmişi temizle</button>
        </div>
        <div class="ayar-kart"><h3>Künye</h3><p>Seslendiren ve hikâyeleri hazırlayan özel eğitim öğretmenleri.</p>
          <a class="dugme ikincil kucuk" href="#/kunye">${ikon('kitap')} Künyeyi gör</a>
        </div>
        <div class="ayar-kart"><h3>Uygulama olarak yükle</h3>
          <p>Tarayıcının menüsünden “Uygulamayı yükle” / “Ana ekrana ekle” seçeneğiyle İyileştiren Hikayeler’i telefonuna veya bilgisayarına kurabilirsin.</p>
        </div>
      </section>`;
  }

  /* ---------- Giriş ekranı (ilk açılış, "Seçimi değiştir" ve "Kahraman") ---------- */
  // Adımlar: 0 hoş geldin · 1 ad · 2 davranış seçimi · 3 kahraman (karekodla fotoğraf; yalnızca sunucu varsa)
  // Kip: 'ilk' (0–3), 'duzenle' (1–3), 'kahraman' (yalnızca 3)
  const Giris = { adim: 0, ad: '', secim: new Set(), hepsi: false, kip: 'ilk', kimlik: '', izle: null };

  function girisBaslat(kip) {
    Giris.kip = kip;
    Giris.adim = kip === 'kahraman' ? 3 : kip === 'duzenle' ? 1 : 0;
    Giris.ad = Durum.profil?.ad || '';
    Giris.secim = new Set(Durum.profil?.davranislar || []);
    Giris.hepsi = !!Durum.profil && !(Durum.profil.davranislar || []).length;
    Giris.kimlik = Durum.profil?.kimlik || yeniKimlik();
    // Sunucu var mı? (karekod adımı ona göre gösterilir)
    if (Kahraman.api === null) kahramanApi().then(() => { if (document.body.classList.contains('giris-modu')) girisCiz(); });
  }

  const kahramanAdimiVar = () => Kahraman.api === true;

  function kahramanDurumHtml(d, kimlik = Giris.kimlik) {
    if (!d) return `<span class="bekle-nokta"></span> Bağlantı kuruluyor…`;
    if (d.durum === 'foto-yok') return `<span class="bekle-nokta"></span> Fotoğraf bekleniyor…`;
    const karakter = d.karakter ? `<img class="karakter-resim" src="kisisel/${kimlik}/karakter.jpg?v=${d.surum}" alt="3D kahraman karakteri">` : '';
    let yazi;
    if (d.durum === 'elle' || (d.durum === 'tamam' && d.biten < d.toplam)) yazi = `<b>Kahraman hazır 🎉</b><small>${d.biten}/${d.toplam} sayfada kahraman var; diğer sayfalar asıl resimleriyle görünür.</small>`;
    else if (d.durum === 'tamam') yazi = `<b>Kahraman hazır! 🎉</b><small>Bütün hikâyelerde artık o var.</small>`;
    else if (d.durum === 'hazirlaniyor') yazi = `<b><span class="bekle-nokta"></span> Kahraman hazırlanıyor… ${d.karakter ? `${d.biten}/${d.toplam} sayfa` : ''}</b><small>Birkaç dakika sürebilir. Hikâyeleri dinlemeye başlayabilirsin; resimler hazır oldukça değişir.</small>`;
    else if (!d.anahtar) yazi = `<b>Fotoğraf alındı ✔</b><small>Yapay zekâ anahtarı henüz eklenmediği için karakter hazırlanamadı. Anahtar eklendiğinde kendiliğinden hazırlanır.</small>`;
    else if (d.durum === 'hata') yazi = `<b>Karakter hazırlanamadı</b><small>${kacis(d.hata)}</small><button class="dugme ikincil kucuk" data-kahraman="tekrar">${ikon('geri')} Tekrar dene</button>`;
    else yazi = `<b>Fotoğraf alındı ✔</b><small>Karakter birazdan hazırlanmaya başlayacak.</small>`;
    return `${karakter}<span class="yazi">${yazi}</span>`;
  }

  function girisCiz() {
    const adimlar = Giris.kip === 'kahraman' ? [3] : [Giris.kip === 'duzenle' ? null : 0, 1, 2, kahramanAdimiVar() ? 3 : null].filter((x) => x != null);
    const nokta = adimlar.length > 1 ? `<div class="giris-noktalar" aria-hidden="true">${adimlar.map((i) => `<span class="${i === Giris.adim ? 'simdi' : ''}"></span>`).join('')}</div>` : '';
    let ic = '';
    if (Giris.adim === 0) {
      ic = `<img class="giris-logo" src="ikonlar/ikon-192.png" alt="">
        <h1>İyileştiren Hikayeler’e hoş geldin</h1>
        <p>Kalbe dokunan sesli hikâyelerle küçük adımlar, büyük değişimler. Birkaç kısa soruyla hikâyeleri sana göre seçelim.</p>
        <div class="dugmeler orta"><button class="dugme ana" data-giris="ileri">Başlayalım ${ikon('oynat')}</button></div>`;
    } else if (Giris.adim === 1) {
      ic = `<span class="etiket">${ikon('yas')} Tanışalım</span>
        <h1>Hikâyeleri kim dinleyecek?</h1>
        <p>Adını yazarsan uygulama onu adıyla karşılar. İstersen boş bırakabilirsin.</p>
        <input class="giris-girdi" id="girisAd" type="text" maxlength="24" autocomplete="off" placeholder="Örneğin: Ali" value="${kacis(Giris.ad)}">
        <div class="dugmeler orta">
          <button class="dugme ikincil" data-giris="geri">${ikon('sol')} Geri</button>
          <button class="dugme ana" data-giris="ileri">Devam</button>
        </div>`;
    } else if (Giris.adim === 2) {
      const son = !kahramanAdimiVar();
      ic = `<span class="etiket">${ikon('kalp')} Sana özel</span>
        <h1>Hangi davranış üzerinde çalışmak istersin?</h1>
        <p>Birden fazla seçebilirsin. Seçimine uygun hikâyeler gelir.</p>
        <div class="davranislar">${DAVRANISLAR.map((d) => {
          const secili = Giris.secim.has(d.id);
          return `<button class="davranis ${secili ? 'secili' : ''}" data-davranis="${kacis(d.id)}" aria-pressed="${secili}">
            <span class="yazi"><b>${kacis(d.ad)}</b>${d.aciklama ? `<small>${kacis(d.aciklama)}</small>` : ''}
            ${d.hikayeSayisi ? `<small class="sayi">${d.hikayeSayisi} hikâye</small>` : '<small class="sayi bekliyor">Hikâyeleri yakında</small>'}</span>
            <span class="tik">${secili ? ikon('tik') : ''}</span></button>`;
        }).join('')}</div>
        <div class="gizlilik">${ikon('isik')}<span>Seçimin uygulamanın hiçbir yerinde yazmaz; yalnızca doğru hikâyeleri getirmek için kullanılır. Daha sonra Ayarlar’dan değiştirebilirsin.</span></div>
        <div class="dugmeler orta">
          <button class="dugme ikincil" data-giris="geri">${ikon('sol')} Geri</button>
          <button class="dugme ana" data-giris="${son ? 'bitir' : 'ileri'}" ${Giris.secim.size ? '' : 'disabled'}>${son ? 'Hikâyelerimi göster' : 'Devam'}</button>
        </div>
        <button class="giris-baglanti" data-giris="hepsi">Emin değilim, tüm hikâyeleri göster</button>`;
    } else {
      const ad = Giris.ad.trim();
      const yol = `yukle.html#k=${Giris.kimlik}${ad ? '&ad=' + encodeURIComponent(ad) : ''}`;
      const tamAdres = `${Kahraman.adres || location.origin}/${yol}`;
      ic = `<span class="etiket">${ikon('yildiz')} Kahraman sen ol</span>
        <h1>Hikâyenin kahramanı ${ad ? kacis(ad) : 'sen'} ol!</h1>
        <p>Telefonla karekodu okut ve bir fotoğraf yükle. Hikâyelerdeki kahraman, fotoğraftaki çocuğa benzeyen üç boyutlu bir karaktere dönüşsün.</p>
        <div class="karekod-kutu">
          <img class="karekod" src="api/karekod?metin=${encodeURIComponent(tamAdres)}" alt="Fotoğraf yükleme sayfasının karekodu" width="180" height="180">
          <div class="karekod-yazi">
            <b>Telefonun kamerasıyla karekodu okut</b>
            <small>Telefon bu bilgisayarla aynı Wi-Fi ağında olmalı. Açılmazsa adresi telefona yaz:</small>
            <code>${kacis(tamAdres)}</code>
            <a class="dugme ikincil kucuk" href="${kacis(yol)}" target="_blank" rel="noopener">${ikon('yas')} Bu cihazdan yükle</a>
          </div>
        </div>
        <div class="kahraman-durum" id="kahramanDurum" aria-live="polite">${kahramanDurumHtml(Kahraman.durum && Giris.kimlik === Durum.profil?.kimlik ? Kahraman.durum : null)}</div>
        <div class="dugmeler orta">
          ${Giris.kip === 'kahraman' ? '' : `<button class="dugme ikincil" data-giris="geri">${ikon('sol')} Geri</button>`}
          <button class="dugme ana" data-giris="bitir" id="kahramanBitir">${Giris.kip === 'kahraman' ? 'Tamam' : 'Şimdilik atla'}</button>
        </div>`;
    }
    ekran.innerHTML = `<section class="giris"><div class="giris-kart">${nokta}${ic}</div></section>`;
    if (Giris.adim === 1) {
      const g = $('#girisAd');
      g.addEventListener('input', () => { Giris.ad = g.value; });
      g.addEventListener('keydown', (e) => { if (e.key === 'Enter') { Giris.adim = 2; girisCiz(); } });
      setTimeout(() => g.focus(), 50);
    }
    clearTimeout(Giris.izle);
    if (Giris.adim === 3) girisKahramanIzle();
  }

  // Karekod adımındayken fotoğrafın gelişini ve karakterin hazırlanışını izle
  async function girisKahramanIzle() {
    clearTimeout(Giris.izle);
    if (!document.body.classList.contains('giris-modu') || Giris.adim !== 3) return;
    let d = null;
    try { d = await (await fetch(`api/durum/${Giris.kimlik}`, { cache: 'no-store' })).json(); } catch { /* sunucu kapalı */ }
    if (Giris.adim !== 3 || !$('#kahramanDurum')) return;
    $('#kahramanDurum').innerHTML = kahramanDurumHtml(d);
    if (d?.foto && Giris.kip !== 'kahraman') $('#kahramanBitir').textContent = 'Hikâyelerime geç';
    Giris.izle = setTimeout(girisKahramanIzle, d?.durum === 'foto-yok' ? 2000 : 3500);
  }

  function girisIslem(is) {
    if (is === 'ileri') { if (Giris.adim === 2) Giris.hepsi = false; Giris.adim++; girisCiz(); }
    else if (is === 'geri') {
      if (Giris.adim === 1 && Giris.kip === 'duzenle') { location.hash = '#/ayarlar'; return; }
      Giris.adim--; girisCiz();
    } else if (is === 'hepsi') {
      Giris.hepsi = true;
      if (kahramanAdimiVar()) { Giris.adim = 3; girisCiz(); } else girisIslem('bitir');
    } else if (is === 'bitir') {
      clearTimeout(Giris.izle);
      const ad = Giris.ad.trim().replace(/\s+/g, ' ');
      const yeni = !Durum.profil;
      Durum.profil = { ad, davranislar: Giris.hepsi ? [] : [...Giris.secim], kimlik: Giris.kimlik, tarih: Durum.profil?.tarih || Date.now() };
      Durum.kaydet();
      seciliTema = null;
      location.hash = Giris.kip === 'ilk' ? (Giris.hedef || '#/') : '#/ayarlar';
      Giris.hedef = null;
      bildir(Giris.kip === 'kahraman' ? 'Kahraman ayarları kaydedildi ✨' : !yeni ? 'Seçimin güncellendi ✨' : `Hikâyeler ${ad ? ad + ' için ' : ''}hazır ✨`);
      kahramanDurumAl().then((d) => { ekraniTazele(); if (d?.durum === 'hazirlaniyor') kahramanIzle(); });
    }
  }

  /* ---------- Yönlendirme ---------- */
  function rotaCiz() {
    const yol = location.hash.replace(/^#\/?/, '').split('/');
    // İlk açılışta önce giriş ekranı
    // (sitedeki bir hikâye bağlantısıyla gelindiyse sorulardan sonra o hikâye açılır)
    if (!Durum.profil && yol[0] !== 'giris') {
      if (yol[0] === 'hikaye' && hikayeBul(yol[1])) Giris.hedef = `#/hikaye/${yol[1]}`;
      location.replace('#/giris'); return;
    }
    document.body.classList.toggle('giris-modu', yol[0] === 'giris');
    if (yol[0] === 'giris') { girisBaslat(!Durum.profil ? 'ilk' : yol[1] === 'kahraman' ? 'kahraman' : yol[1] === 'duzenle' ? 'duzenle' : 'ilk'); girisCiz(); return; }
    clearTimeout(Giris.izle);
    const sekme = yol[0] === 'kitapligim' ? 'kitapligim' : ['ayarlar', 'kunye'].includes(yol[0]) ? 'ayarlar' : 'kesfet';
    $$('#altmenu a').forEach((a) => a.classList.toggle('aktif', a.dataset.sekme === sekme));
    if (yol[0] === 'hikaye') detayCiz(yol[1]);
    else if (yol[0] === 'kitapligim') kitaplikCiz();
    else if (yol[0] === 'ayarlar') ayarlarCiz();
    else if (yol[0] === 'kunye') kunyeCiz();
    else kesfetCiz();
  }
  window.addEventListener('hashchange', () => {
    if (!oy.kok.hidden) { tahtaKoy(false); oy.kok.hidden = true; document.body.classList.remove('kilitli'); if (P.hikaye) $('#mini').hidden = false; }
    rotaCiz();
    window.scrollTo(0, 0);
  });

  // Ekranlardaki tıklamalar
  ekran.addEventListener('click', (e) => {
    const t = e.target.closest('button');
    if (!t) return;
    const d = t.dataset;
    if (d.giris) return girisIslem(d.giris);
    if (d.kahraman === 'tekrar') {
      const k = Giris.adim === 3 && document.body.classList.contains('giris-modu') ? Giris.kimlik : Durum.profil?.kimlik;
      fetch(`api/uret/${k}`, { method: 'POST' }).then(() => { bildir('Karakter yeniden hazırlanıyor…'); kahramanDurumAl().then(() => { kahramanIzle(); if (!document.body.classList.contains('giris-modu')) ayarlarCiz(); else girisKahramanIzle(); }); });
      return;
    }
    if (d.kahraman === 'kopyala') {
      const kod = Durum.profil?.kimlik || '';
      (navigator.clipboard?.writeText(kod) || Promise.reject()).then(() => bildir('Kahraman kodu kopyalandı')).catch(() => { prompt('Kahraman kodu:', kod); });
      return;
    }
    if (d.kahraman === 'sil') {
      if (!confirm('Yüklenen fotoğraf ve ondan üretilen 3D karakter ile tüm kişiye özel resimler bu bilgisayardan silinsin mi? Hikâyeler asıl resimleriyle görünür.')) return;
      fetch(`api/profil/${Durum.profil.kimlik}`, { method: 'DELETE' }).then(async () => {
        await kahramanDurumAl();
        bildir('Fotoğraf ve karakter silindi');
        ayarlarCiz();
        if (P.hikaye) { seritCiz(); sayfaCiz(true); }
      }).catch(() => bildir('Silinemedi: uygulamayı Baslat.bat ile açın.'));
      return;
    }
    if (d.davranis) {
      Giris.secim.has(d.davranis) ? Giris.secim.delete(d.davranis) : Giris.secim.add(d.davranis);
      girisCiz();
      $(`[data-davranis="${CSS.escape(d.davranis)}"]`)?.focus();
      return;
    }
    if ('tema' in d) { seciliTema = d.tema || null; kesfetCiz(); return; }
    if ('geri' in d) { history.length > 1 ? history.back() : (location.hash = '#/'); return; }
    if (d.dinle) {
      if (d.sayfa != null) return hikayeYukle(d.dinle, Number(d.sayfa), 0);
      if (P.hikaye?.id === d.dinle && devamEdiyor(d.dinle)) { oynaticiyiAc(); if (!P.caliyor) oynat(); return; }
      return hikayeYukle(d.dinle);
    }
    if (d.bastan) return hikayeYukle(d.bastan, 0, 0);
    if (d.fav) {
      const i = Durum.favoriler.indexOf(d.fav);
      if (i >= 0) Durum.favoriler.splice(i, 1); else { Durum.favoriler.push(d.fav); bildir('Kitaplığına eklendi 💛'); }
      Durum.kaydet();
      return detayCiz(d.fav);
    }
    if (d.hiz) { hizKoy(Number(d.hiz)); ayarlarCiz(); return; }
    if (t.id === 'gecmisSil') {
      if (!confirm('Dinleme geçmişin ve kitaplığın silinsin mi?')) return;
      Durum.ilerleme = {}; Durum.favoriler = []; Durum.kaydet();
      bildir('Geçmiş temizlendi');
    }
  });

  /* ---------- Başlat ---------- */
  ikonlariDoldur();
  rotaCiz();

  // Son dinlenen hikayeyi mini oynatıcıda hazır tut
  const son = LS.al('son', null);
  if (son && hikayeBul(son)?.sesli && devamEdiyor(son)) {
    const h = hikayeBul(son);
    const ilr = Durum.ilerleme[son];
    P.hikaye = h;
    P.sayfa = Math.min(ilr.sayfa, h.sayfalar.length - 1);
    P.cumle = ilr.cumle || 0;
    seritCiz();
    sayfaCiz(true);
    $('#mini').hidden = false;
  }

  window.addEventListener('pagehide', () => { if (P.caliyor) ilerlemeKaydet(); });

  // Kişiye özel 3D resimler: hazır olanları göster, eksik sayfa varsa (ör. yeni hikâye eklendi) üretimi başlat
  if (Durum.profil?.kimlik) {
    kahramanDurumAl().then(async (d) => {
      if (!d) return;
      if (Object.keys(d.hazir || {}).length) ekraniTazele();
      if (d.foto && d.anahtar && (d.durum === 'bekliyor' || d.durum === 'hata')) {
        await fetch(`api/uret/${Durum.profil.kimlik}`, { method: 'POST' }).catch(() => {});
        await kahramanDurumAl();
      }
      if (Kahraman.durum?.durum === 'hazirlaniyor') kahramanIzle();
    });
  }

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
})();
