// İyileştiren Hikayeler 3D – karekodla açılan, hareketli çizgi film sahnesi.
// Adres:  3d/?h=<hikaye-id>&s=<sayfa-no>    örn.  3d/?h=minik-eller&s=2
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';
import { SAHNELER } from './sahneler.js';
import { ESYALAR, ortam, efekt, yerTutucuKarakter, yuvarlakGolge, toon } from './aksesuar.js';

const $ = (s) => document.querySelector(s);
const KOK = '../';
const params = new URLSearchParams(location.search);
const hikayeId = params.get('h') || Object.keys(SAHNELER)[0];
const HIKAYE = (window.HIKAYELER || []).find((h) => h.id === hikayeId);
const CFG = SAHNELER[hikayeId];
let sayfaNo = Math.max(0, Math.min(Number(params.get('s')) || 0, (CFG?.sahneler.length || 1) - 1));

if (!CFG || !HIKAYE) {
  $('#baslaBaslik').textContent = 'Sahne bulunamadı';
  $('#basla').disabled = true;
  throw new Error('Hikâye bulunamadı: ' + hikayeId);
}

/* ---------- Three.js temel ---------- */
const tuval = $('#tuval');
const renderer = new THREE.WebGLRenderer({ canvas: tuval, antialias: true });
renderer.setPixelRatio(Math.min(2, devicePixelRatio));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
const sahne = new THREE.Scene();
const kamera = new THREE.PerspectiveCamera(45, 1, 0.05, 200);
const kontrol = new OrbitControls(kamera, tuval);
Object.assign(kontrol, { enableDamping: true, enablePan: false, minDistance: 1.6, maxDistance: 8, maxPolarAngle: Math.PI * 0.49, rotateSpeed: 0.7 });

function boyutla() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false);
  kamera.aspect = w / h;
  // Dar (dik) ekranlarda sahne sığsın diye görüş açısını genişlet
  kamera.fov = w < h ? 60 : 45;
  // Görüntüyü biraz yukarı kaydır: alttaki metin kartı karakterlerin üstüne binmesin
  kamera.setViewOffset(w, h, 0, h * 0.14, w, h);
  kamera.updateProjectionMatrix();
}
addEventListener('resize', boyutla);
boyutla();

/* ---------- GLB yükleme (yoksa yer tutucu) ---------- */
const yukleyici = new GLTFLoader();
const onbellek = new Map();
function glbYukle(url) {
  if (!url) return Promise.resolve(null);
  if (!onbellek.has(url)) {
    onbellek.set(url, fetch(KOK + url, { method: 'HEAD' })
      .then((r) => (r.ok ? yukleyici.loadAsync(KOK + url) : null))
      .catch(() => null));
  }
  return onbellek.get(url);
}

/** GLB'yi çizgi film görünümüne çevirir (dokuyu koruyarak toon gölgelendirme) */
function cizgiFilmYap(kok) {
  kok.traverse((o) => {
    if (!o.isMesh) return;
    o.castShadow = true;
    const eski = Array.isArray(o.material) ? o.material : [o.material];
    const yeni = eski.map((m) => {
      const t = toon(0xffffff).clone();
      if (m.map) t.map = m.map;
      if (m.color && !m.map) t.color.copy(m.color);
      t.transparent = m.transparent;
      t.alphaTest = m.alphaTest;
      t.side = m.side;
      return t;
    });
    o.material = Array.isArray(o.material) ? yeni : yeni[0];
  });
}

/** Bir modeli istenen boya ölçekler, ayakları yere, merkezi ortaya getirir */
function olcekle(nesne, boy) {
  const sar = new THREE.Group();
  sar.add(nesne);
  nesne.updateMatrixWorld(true);
  const kutu = new THREE.Box3().setFromObject(nesne);
  const boyut = kutu.getSize(new THREE.Vector3());
  const o = boy / (boyut.y || 1);
  sar.scale.setScalar(o);
  nesne.position.sub(new THREE.Vector3((kutu.min.x + kutu.max.x) / 2, kutu.min.y, (kutu.min.z + kutu.max.z) / 2));
  return sar;
}

/** Oyuncu için animasyonlu bir görünüm (GLB ya da yer tutucu) hazırlar */
async function gorunum(model, anim, boy) {
  const url = (anim && model.animasyonlar?.[anim]) || model.dosya;
  let gltf = await glbYukle(url);
  if (!gltf && url !== model.dosya) gltf = await glbYukle(model.dosya);
  if (gltf) {
    const kopya = SkeletonUtils.clone(gltf.scene);
    if (model.toon !== false) cizgiFilmYap(kopya);
    const mikser = new THREE.AnimationMixer(kopya);
    const klip = gltf.animations[0];
    if (klip) mikser.clipAction(klip).play();
    const nesne = olcekle(kopya, boy);
    const iskelet = iskeletHazirla(kopya);
    let elKemik = null;
    kopya.traverse((o) => { if (o.isBone && o.name === 'elR') elKemik = o; });
    const agiz = iskelet ? agizEkle(nesne, iskelet.bas?.kemik) : null;
    return { nesne, mikser, glb: true, iskelet, elKemik, agiz };
  }
  const yt = yerTutucuKarakter(model.yerTutucu);
  yt.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  return { nesne: olcekle(yt, boy), mikser: null, glb: false, parcalar: yt.userData };
}

/** Konuşan karakter için yüze açılıp kapanan ağız ekler (Meshy modellerinde ağız yalnızca boyalı doku).
 *  Ağzın yeri yüzün yan profilinden bulunur: önden yukarıdan aşağı ışın atılır; boyundaki ani girintinin
 *  hemen üstü çene, çenenin üstünde yüzün en önde olduğu yerin alt ucu burundur; ağız ikisinin arasındadır. */
function agizEkle(nesne, basKemik) {
  if (!basKemik) return null;
  nesne.updateMatrixWorld(true);
  const kutu = new THREE.Box3().setFromObject(nesne);
  const H = kutu.max.y - kutu.min.y;
  const cx = (kutu.min.x + kutu.max.x) / 2;
  const agler = [];
  nesne.traverse((o) => { if (o.isMesh && !o.userData.agiz) agler.push(o); });
  const isin = new THREE.Raycaster();
  const yuzey = (y) => {
    isin.set(new THREE.Vector3(cx, y, kutu.max.z + 1), new THREE.Vector3(0, 0, -1));
    return isin.intersectObjects(agler, false)[0]?.point.z ?? null;
  };
  // Profil: tepeden aşağı, boyun yüksekliğinin %50'sine kadar
  const adim = H * 0.01, profil = [];
  for (let y = kutu.max.y; y > kutu.max.y - 0.5 * H; y -= adim) profil.push([y, yuzey(y)]);
  // Çene: yüz başladıktan sonra ilk ani girinti (boyun)
  let cene = -1;
  for (let i = 1; i < profil.length; i++) {
    const [, z0] = profil[i - 1], [, z1] = profil[i];
    if (z0 != null && z1 != null && z0 - z1 > 0.02 * H) { cene = i - 1; break; }
  }
  if (cene < 2) return null;
  const zCene = profil[cene][1];
  const ust = profil.slice(0, cene + 1).filter(([, z]) => z != null);
  const zMax = Math.max(...ust.map(([, z]) => z));
  const esik = zMax - 0.25 * (zMax - zCene);
  let burun = cene;
  while (burun > 0 && !(profil[burun][1] != null && profil[burun][1] >= esik)) burun--;
  const yCene = profil[cene][0], yBurun = profil[burun][0];
  const y = yCene + (yBurun - yCene) * 0.45;
  const zAgiz = yuzey(y);
  if (zAgiz == null) return null;
  const r = Math.max(0.01, (yBurun - yCene) * 0.28);
  const basBoy = r / 0.075;
  const agiz = new THREE.Mesh(new THREE.CircleGeometry(r, 24), new THREE.MeshBasicMaterial({ color: 0x6e1f2b }));
  const dil = new THREE.Mesh(new THREE.CircleGeometry(r * 0.55, 18), new THREE.MeshBasicMaterial({ color: 0xe0707a }));
  dil.position.set(0, -r * 0.45, 0.0005);
  dil.scale.y = 0.6;
  agiz.add(dil);
  agiz.userData.agiz = true;
  const p = new THREE.Vector3(cx, y, zAgiz + basBoy * 0.012);
  basKemik.add(agiz);
  agiz.position.copy(basKemik.worldToLocal(p));
  agiz.quaternion.copy(basKemik.getWorldQuaternion(new THREE.Quaternion()).invert());
  const taban = 1 / basKemik.getWorldScale(new THREE.Vector3()).x;
  agiz.visible = false;
  return { mesh: agiz, taban, acik: 0 };
}

/** Ağzı 0 (kapalı: boyalı gülümseme görünür) ile 1 (tam açık) arasında ayarlar */
function agizAc(agiz, acik) {
  agiz.acik += (acik - agiz.acik) * 0.45;
  const a = agiz.acik;
  agiz.mesh.visible = a > 0.08;
  agiz.mesh.scale.set(agiz.taban * (1 - a * 0.25), agiz.taban * (0.2 + a * 0.75), agiz.taban);
}

/* ---------- Seslendirmenin ses yüksekliği (ağız hareketi için) ---------- */
let analiz = null, analizVeri = null, genlik = 0;
function sesAnaliziKur() {
  if (analiz) { analiz.context.resume?.(); return; }
  try {
    const ctx = new AudioContext();
    const kaynak = ctx.createMediaElementSource(ses);
    analiz = ctx.createAnalyser();
    analiz.fftSize = 512;
    kaynak.connect(analiz);
    analiz.connect(ctx.destination);
    analizVeri = new Uint8Array(analiz.fftSize);
    ctx.resume?.();
  } catch { analiz = null; }
}
function genlikOlc() {
  if (!analiz || !caliyor) { genlik *= 0.8; return; }
  analiz.getByteTimeDomainData(analizVeri);
  let t = 0;
  for (const v of analizVeri) t += (v - 128) * (v - 128);
  const rms = Math.sqrt(t / analizVeri.length) / 128;
  genlik += (Math.min(1, rms * 7) - genlik) * 0.5;
}

/* ---------- İskeletli GLB'ler için kodla hareket ----------
   araclar/blender-rigle.py'nin eklediği kemikler: kalca, omurga, gogus, bas,
   kol/onkol/el/bacak/baldir/ayak + L (karakterin solu, ekranda sağ) / R.
   Açılar dünya eksenlerinde verilir: X öne eğme, Y kendi etrafında, Z yana kaldırma. */
const KEMIKLER = ['kalca', 'omurga', 'gogus', 'bas', 'kolL', 'kolR', 'onkolL', 'onkolR', 'bacakL', 'bacakR', 'baldirL', 'baldirR'];
function iskeletHazirla(kok) {
  kok.updateMatrixWorld(true);
  const k = {};
  kok.traverse((o) => {
    if (!o.isBone || !KEMIKLER.includes(o.name)) return;
    const ebeveyn = new THREE.Quaternion();
    o.parent.getWorldQuaternion(ebeveyn);
    k[o.name] = { kemik: o, dinlenme: o.quaternion.clone(), ebeveyn, ebeveynTers: ebeveyn.clone().invert() };
  });
  return Object.keys(k).length >= 6 ? k : null;
}
const _e = new THREE.Euler(), _q = new THREE.Quaternion();
function poz(isk, ad, x = 0, y = 0, z = 0) {
  const b = isk[ad];
  if (!b) return;
  _q.setFromEuler(_e.set(x, y, z, 'ZYX'));
  b.kemik.quaternion.copy(b.ebeveynTers).multiply(_q).multiply(b.ebeveyn).multiply(b.dinlenme);
}
function iskeletPozu(isk, hareketler, ts, yuruyor) {
  for (const b of Object.values(isk)) b.kemik.quaternion.copy(b.dinlenme);
  const s = Math.sin, has = (h) => hareketler.includes(h);
  // Varsayılan: hafif nefes ve kol salınımı
  poz(isk, 'gogus', s(ts * 2.2) * 0.03, 0, 0);
  poz(isk, 'bas', 0, s(ts * 0.9) * 0.12, s(ts * 1.1) * 0.05);
  poz(isk, 'kolL', 0, 0, -0.15 + s(ts * 2.2) * 0.04);
  poz(isk, 'kolR', 0, 0, 0.15 - s(ts * 2.2) * 0.04);

  if (yuruyor) {
    const a = s(ts * 9);
    poz(isk, 'bacakL', -a * 0.55, 0, 0);
    poz(isk, 'bacakR', a * 0.55, 0, 0);
    poz(isk, 'baldirL', Math.max(0, a) * 0.6, 0, 0);
    poz(isk, 'baldirR', Math.max(0, -a) * 0.6, 0, 0);
    poz(isk, 'kolL', a * 0.5, 0, -0.2);
    poz(isk, 'kolR', -a * 0.5, 0, 0.2);
    return;
  }
  if (has('elSalla')) {
    poz(isk, 'kolR', 0, 0, -2.2);
    poz(isk, 'onkolR', 0, 0, s(ts * 8) * 0.45 - 0.2);
  }
  if (has('zipla')) {
    const y = Math.abs(s(ts * 3.2));
    poz(isk, 'kolL', 0, 0, 1.9 + s(ts * 6.4) * 0.2);
    if (!has('elSalla')) poz(isk, 'kolR', 0, 0, -1.9 - s(ts * 6.4) * 0.2);
    poz(isk, 'bacakL', -(1 - y) * 0.35, 0, 0);
    poz(isk, 'bacakR', -(1 - y) * 0.35, 0, 0);
    poz(isk, 'baldirL', (1 - y) * 0.7, 0, 0);
    poz(isk, 'baldirR', (1 - y) * 0.7, 0, 0);
  }
  if (has('alkis')) {
    const a = 0.75 + Math.abs(s(ts * 5)) * 0.3;
    poz(isk, 'kolL', -1.2, -a, 0);
    poz(isk, 'kolR', -1.2, a, 0);
    poz(isk, 'onkolL', -0.4, -0.3, 0);
    poz(isk, 'onkolR', -0.4, 0.3, 0);
  }
  if (has('nefes')) {
    const f = (ts % 8) / 8, o = f < 0.5 ? f * 2 : 2 - f * 2;
    poz(isk, 'kolL', -0.7, -1.0, 0);
    poz(isk, 'kolR', -0.7, 1.0, 0);
    poz(isk, 'onkolL', -1.2, 0, 0);
    poz(isk, 'onkolR', -1.2, 0, 0);
    poz(isk, 'gogus', -o * 0.08, 0, 0);
    poz(isk, 'bas', -o * 0.12, 0, 0);
  }
  if (has('uzgun')) {
    poz(isk, 'bas', 0.45, 0, s(ts * 0.7) * 0.06);
    poz(isk, 'gogus', 0.15, 0, 0);
    poz(isk, 'kolL', -0.3, -0.3, -0.25);
    poz(isk, 'kolR', -0.3, 0.3, 0.25);
  }
  if (has('egil')) {
    poz(isk, 'omurga', 0.18 + s(ts * 1.2) * 0.04, 0, 0);
    poz(isk, 'bas', 0.12, 0, s(ts * 1.2) * 0.1);
  }
  if (has('konus')) {
    poz(isk, 'kolR', -0.7 + s(ts * 2.5) * 0.25, 0.2, 0.2);
    poz(isk, 'onkolR', -0.9 + s(ts * 3) * 0.3, 0, 0);
    poz(isk, 'bas', 0, s(ts * 1.3) * 0.15, s(ts * 2) * 0.06);
  }
  if (has('salla')) {
    poz(isk, 'gogus', 0, 0, s(ts * 1.8) * 0.12);
    poz(isk, 'bas', 0, 0, s(ts * 1.8 + 1) * 0.12);
  }
  if (has('ciz')) {
    // Masada resim çizer gibi: kollar öne, el gidip gelir
    poz(isk, 'kolL', -1.0, -0.75, 0);
    poz(isk, 'kolR', -1.0 + s(ts * 4) * 0.12, 0.75 + s(ts * 2) * 0.12, 0);
    poz(isk, 'onkolL', -0.6, 0, 0);
    poz(isk, 'onkolR', -0.6, 0, 0);
    poz(isk, 'bas', 0.3, 0, 0);
  }
  if (has('bak')) {
    // Ellerine bakar: eller göğsün önünde, avuçlar yukarıda; baş ellere eğik.
    // Not: modelin kolları A-pozda dışa açık durur; Y ile ~0.9 içeri çevrilmezse eller öne değil yana gider.
    const k = s(ts * 1.2) * 0.06;
    poz(isk, 'kolL', -0.75, -0.9, 0);
    poz(isk, 'kolR', -0.75, 0.9, 0);
    poz(isk, 'onkolL', -1.05 + k, 0, 0);
    poz(isk, 'onkolR', -1.05 - k, 0, 0);
    poz(isk, 'bas', 0.45, 0, s(ts * 0.8) * 0.06);
  }
  if (has('dusun')) {
    // Eli çenesinde düşünür
    poz(isk, 'kolR', -0.55, 0.35, 0);
    poz(isk, 'onkolR', -2.0, 0.2, 0);
    poz(isk, 'bas', -0.1, s(ts * 0.6) * 0.15, 0.15);
  }
  if (has('sula')) {
    // Sulama kabını tutan kol öne uzanır
    poz(isk, 'kolR', -0.8, 0.6, 0);
    poz(isk, 'onkolR', -0.35, 0, 0);
    poz(isk, 'gogus', 0.1, 0, 0);
    poz(isk, 'bas', 0.3, 0, 0);
  }
  if (has('saril')) {
    // Kollarını öne açıp sarılır, hafifçe sallanır
    poz(isk, 'kolL', -1.25, -0.55, 0);
    poz(isk, 'kolR', -1.25, 0.55, 0);
    poz(isk, 'onkolL', -0.2, -1.1, 0);
    poz(isk, 'onkolR', -0.2, 1.1, 0);
    poz(isk, 'gogus', 0.08, 0, s(ts * 1.4) * 0.1);
    poz(isk, 'bas', 0.12, 0, s(ts * 1.4 + 0.5) * 0.12);
  }
  if (has('topla')) {
    // Yere eğilip kalemleri toplar
    poz(isk, 'omurga', 0.55, 0, 0);
    poz(isk, 'kolR', -0.6 + s(ts * 3) * 0.2, 0.15, 0);
    poz(isk, 'kolL', -0.5, -0.15, 0);
    poz(isk, 'bas', 0.2, 0, 0);
    poz(isk, 'bacakL', -0.3, 0, 0);
    poz(isk, 'bacakR', -0.3, 0, 0);
    poz(isk, 'baldirL', 0.5, 0, 0);
    poz(isk, 'baldirR', 0.5, 0, 0);
  }
  if (has('kalpCiz')) {
    // Parmağıyla havada kalp çizer
    const a = ts * 2.6;
    poz(isk, 'kolR', -1.6 + Math.cos(a) * 0.25, 0.2, Math.sin(a) * 0.3 - 0.1);
    poz(isk, 'onkolR', -0.3, 0, 0);
    poz(isk, 'bas', -0.15, 0, s(a) * 0.06);
  }
  if (has('dokun')) {
    // Ellerini nazikçe birbirine dokundurur
    const d = s(ts * 2) * 0.06;
    poz(isk, 'kolL', -0.8, -1.0 - d, 0);
    poz(isk, 'kolR', -0.8, 1.0 + d, 0);
    poz(isk, 'onkolL', -0.8, 0, 0);
    poz(isk, 'onkolR', -0.8, 0, 0);
    poz(isk, 'bas', 0.3, 0, 0);
  }
  if (has('yardim')) {
    // İki kolu öne uzanıp yardım eder
    poz(isk, 'kolL', -1.1, -0.75, 0);
    poz(isk, 'kolR', -1.1 + s(ts * 3) * 0.15, 0.75, 0);
    poz(isk, 'onkolL', -0.3, 0, 0);
    poz(isk, 'onkolR', -0.3, 0, 0);
    poz(isk, 'omurga', 0.15, 0, 0);
  }
}

/* ---------- Sahne kurulumu ---------- */
let kurulu = null; // { kok, oyuncular, guncelleyiciler, t0 }
let saat = new THREE.Clock();
const rad = THREE.MathUtils.degToRad;

async function sahneKur(no) {
  const cfg = CFG.sahneler[no];
  $('#yukleniyor').hidden = false;
  const kok = new THREE.Group();

  kok.add(ortam(cfg.ortam || 'bahce', sahne));

  // Cümle numarası → seslendirmedeki saniye (2.5 → 2. ile 3. cümlenin ortası)
  const sayfa = HIKAYE.sayfalar[no] || {};
  const zz = sayfa.sesZaman || [];
  const cumleZamani = (c) => {
    if (c == null) return 0;
    const i = Math.floor(c), f = c - i;
    const a = zz[i] ?? i * 4;
    const b = zz[i + 1] ?? sayfa.sesSure ?? a + 4;
    return a + (b - a) * f;
  };

  const oyuncular = await Promise.all((cfg.oyuncular || []).map(async (o) => {
    const model = CFG.modeller[o.m];
    const boy = o.boy || model.boy || 1;
    const ana = await gorunum(model, o.anim, boy);
    const konum = new THREE.Group();
    konum.add(ana.nesne);
    const havada = (o.y || 0) > 0.3;
    if (!havada && !o.golgesiz) konum.add(yuvarlakGolge(boy * (model.yerTutucu === 'anne' ? 0.22 : 0.3)));
    kok.add(konum);
    // Durumlar: başlangıç + anlatımdaki cümlelere bağlı adımlar (adimlar: [{ c, hareket, x, z, y, yon, kay }])
    const ilk = {
      t: 0, hareket: [...new Set([o.anim, ...[].concat(o.hareket || ['bekle'])].filter(Boolean))],
      taban: new THREE.Vector3(o.x || 0, o.y || 0, o.z || 0), yon: rad(o.yon || 0), yonOnce: rad(o.yon || 0),
      den: o.den || null, kay: !!o.kay,
    };
    if (ilk.den) ilk.hareket = ilk.hareket.filter((h) => h !== 'yaklas');
    const durumlar = [ilk];
    for (const a of o.adimlar || []) {
      const once = durumlar[durumlar.length - 1];
      const tasinir = a.x != null || a.z != null || a.y != null;
      const taban = tasinir ? new THREE.Vector3(a.x ?? once.taban.x, a.y ?? once.taban.y, a.z ?? once.taban.z) : once.taban;
      durumlar.push({
        t: cumleZamani(a.c), hareket: a.hareket ? [].concat(a.hareket) : once.hareket, taban,
        yon: a.yon != null ? rad(a.yon) : once.yon, yonOnce: once.yon,
        den: tasinir ? [once.taban.x, once.taban.z, once.taban.y] : null, kay: !!a.kay,
      });
    }
    durumlar.sort((a, b) => a.t - b.t);
    return { cfg: o, konum, ana, durumlar, gecikme: o.gecikme || 0 };
  }));

  // Eşyalar: oyuncular kurulduktan sonra (tut: oyuncu sırası → o oyuncunun elinde durur)
  const zamanli = [];
  const tutulanlar = [];
  for (const e of cfg.esyalar || []) {
    const n = ESYALAR[e.tip]?.();
    if (!n) continue;
    n.position.set(e.x || 0, e.y || 0, e.z || 0);
    n.rotation.y = rad(e.yon || 0);
    n.scale.multiplyScalar(e.olcek || 1);
    n.userData.x0 = e.x || 0;
    n.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    kok.add(n);
    if (e.c != null) zamanli.push({ n, t: cumleZamani(e.c), son: e.bitis != null ? cumleZamani(e.bitis) : Infinity });
    if (e.tut != null && oyuncular[e.tut]) tutulanlar.push({ n, oy: oyuncular[e.tut], cfg: e });
  }

  for (const e of cfg.efektler || []) {
    const n = efekt(e.ad, e);
    n.position.set(e.x || 0, e.y || 0, e.z || 0);
    kok.add(n);
    if (e.c != null) zamanli.push({ n, t: cumleZamani(e.c), son: e.bitis != null ? cumleZamani(e.bitis) : Infinity });
  }

  const guncelleyiciler = [];
  kok.traverse((n) => { if (n.userData.guncelle) guncelleyiciler.push(n.userData.guncelle); });

  if (kurulu) temizle(kurulu.kok);
  sahne.add(kok);
  kurulu = { kok, oyuncular, guncelleyiciler, zamanli, tutulanlar, t0: saat.getElapsedTime() };

  // Kamera: biraz uzaktan süzülerek gelir
  const [hx, hy, hz] = cfg.hedef || [0, 0.7, 0];
  kontrol.target.set(hx, hy, hz);
  kameraHedef = kameraKonumu(cfg);
  kamera.position.set(kameraHedef.x * 1.6, kameraHedef.y + 1.2, kameraHedef.z * 1.6);
  $('#yukleniyor').hidden = true;
  arayuzGuncelle();
}
let kameraHedef = null;

/** Sahnenin kamera konumu; dik (telefon) ekranda biraz geri çekilir */
function kameraKonumu(cfg) {
  const [kx, ky, kz] = cfg.kamera || [0, 1.3, 4];
  const [hx, hy, hz] = cfg.hedef || [0, 0.7, 0];
  const uzak = innerWidth < innerHeight ? 1.45 : 1;
  return new THREE.Vector3(hx + (kx - hx) * uzak, hy + (ky - hy) * uzak, hz + (kz - hz) * uzak);
}

function temizle(kok) {
  sahne.remove(kok);
  kok.traverse((o) => {
    if (o.geometry && !o.geometry.userData?.paylasimli) o.geometry.dispose?.();
  });
}

/* ---------- Hareketler ---------- */
/** O anki durum: anlatımda gelinen cümleye göre son adım */
function aktifDurum(oy, hz) {
  let d = oy.durumlar[0];
  for (const x of oy.durumlar) if (x.t <= hz) d = x;
  return d;
}

/** hz: hikâye zamanı (seslendirme çalıyorsa onun saniyesi) — adımlar buna göre ilerler */
function hareketUygula(oy, t, hz, d) {
  const ts = t - oy.gecikme;
  const { konum } = oy;
  const { hareket, taban } = d;
  const yerel = hz - d.t; // bu adım başlayalı geçen süre
  const yt = oy.ana.parcalar; // yer tutucunun kolları / başı
  konum.position.copy(taban);
  // Yeni adımda yöne yumuşakça döner
  const donus = Math.min(1, Math.max(0, yerel / 0.6));
  konum.rotation.set(0, d.yonOnce + (d.yon - d.yonOnce) * donus, 0);
  konum.scale.setScalar(1);
  if (ts < 0 && hareket.includes('dus')) { konum.visible = false; return; }
  konum.visible = true;
  if (yt?.kollar) { yt.kollar.sag.rotation.set(0, 0, 0.25); yt.kollar.sol.rotation.set(0, 0, -0.25); }
  if (yt?.bas) yt.bas.rotation.set(0, 0, 0);

  let indi = true;
  // Adım yeni bir yer verdiyse oraya yürür (kay: yürümeden süzülür, ör. ayıcık kucağa gelir)
  if (d.den) {
    const [dx, dz, dy] = d.den;
    const mesafe = Math.hypot(taban.x - dx, taban.z - dz);
    const sure = d.kay ? 0.8 : Math.max(0.8, mesafe / 0.7);
    const f = Math.min(1, Math.max(0, yerel / sure));
    const e = d.kay ? 1 - Math.pow(1 - f, 3) : f;
    konum.position.set(dx + (taban.x - dx) * e, dy + (taban.y - dy) * e, dz + (taban.z - dz) * e);
    if (f < 1 && !d.kay && mesafe > 0.05) {
      konum.rotation.y = Math.atan2(taban.x - dx, taban.z - dz);
      konum.position.y += Math.abs(Math.sin(yerel * 9)) * 0.03;
      if (yt?.kollar) { yt.kollar.sag.rotation.x = Math.sin(yerel * 9) * 0.6; yt.kollar.sol.rotation.x = -Math.sin(yerel * 9) * 0.6; }
      return false;
    }
  }
  for (const h of hareket) {
    switch (h) {
      case 'bekle':
        konum.position.y += Math.sin(ts * 2.2) * 0.01;
        konum.scale.y = 1 + Math.sin(ts * 2.2) * 0.012;
        if (yt?.bas) yt.bas.rotation.z = Math.sin(ts * 1.1) * 0.06;
        break;
      case 'zipla':
        konum.position.y += Math.abs(Math.sin(ts * 3.2)) * 0.22;
        konum.scale.y = 1 + Math.cos(ts * 6.4) * 0.03;
        break;
      case 'salla':
        konum.rotation.z = Math.sin(ts * 1.8) * 0.07;
        if (yt?.bas) yt.bas.rotation.z = Math.sin(ts * 1.8 + 1) * 0.1;
        break;
      case 'uzgun':
        konum.rotation.x = 0.08;
        konum.position.y += Math.sin(ts * 0.9) * 0.006;
        if (yt?.bas) yt.bas.rotation.set(0.35, 0, Math.sin(ts * 0.7) * 0.08);
        if (yt?.kollar) { yt.kollar.sag.rotation.set(-0.5, 0, 0.1); yt.kollar.sol.rotation.set(-0.5, 0, -0.1); }
        break;
      case 'egil':
        konum.rotation.x = 0.12 + Math.sin(ts * 1.2) * 0.04;
        if (yt?.bas) yt.bas.rotation.z = Math.sin(ts * 1.2) * 0.1;
        break;
      case 'don':
        konum.rotation.y = d.yon + ts * 1.2;
        break;
      case 'parla':
        // Yıldız: anlatıldığı anda büyüyüp döner
        konum.rotation.y = d.yon + yerel * 4;
        konum.scale.setScalar(1 + Math.max(0, 0.5 - Math.abs(yerel - 0.6)) * 0.8);
        break;
      case 'yuzer':
        if (!hareket.includes('dus') || ts > 2.2) {
          konum.position.y += Math.sin(ts * 1.5) * 0.12;
          if (!hareket.includes('don') && !hareket.includes('parla')) konum.rotation.y = d.yon + Math.sin(ts) * 0.4;
        }
        break;
      case 'topla':
        if (yt) konum.rotation.x = 0.35;
        break;
      case 'bak': case 'dokun': case 'saril': case 'yardim': case 'sula':
        if (yt?.kollar) { yt.kollar.sag.rotation.set(-1.1, 0, -0.2); yt.kollar.sol.rotation.set(h === 'sula' ? 0 : -1.1, 0, h === 'sula' ? -0.25 : 0.2); }
        if (yt?.bas && h !== 'saril') yt.bas.rotation.x = 0.25;
        break;
      case 'kalpCiz': case 'dusun':
        if (yt?.kollar) yt.kollar.sag.rotation.set(-2.2 + Math.cos(ts * 2.6) * 0.2, 0, Math.sin(ts * 2.6) * 0.3);
        break;
      case 'dus': {
        const f = Math.min(1, Math.max(0, ts / 2.2)), e = 1 - Math.pow(1 - f, 3);
        konum.position.x = taban.x + 3 * (1 - e);
        konum.position.y = taban.y + 4.5 * (1 - e);
        konum.rotation.z = (1 - e) * 6;
        konum.scale.setScalar(0.4 + 0.6 * e + (f >= 1 ? Math.max(0, 0.25 - (ts - 2.2) * 0.5) : 0));
        break;
      }
      case 'nefes': {
        const f = (ts % 8) / 8, o = f < 0.5 ? f * 2 : 1 - (f - 0.5) * 2;
        konum.scale.set(1 + o * 0.04, 1 + o * 0.03, 1 + o * 0.04);
        if (yt?.kollar) { yt.kollar.sag.rotation.set(-1.1, 0, -0.35); yt.kollar.sol.rotation.set(-1.1, 0, 0.35); }
        break;
      }
      case 'elSalla':
        if (yt?.kollar) yt.kollar.sag.rotation.set(0, 0, 2.5 + Math.sin(ts * 9) * 0.35);
        break;
      case 'alkis':
        if (yt?.kollar) {
          const z = 0.05 + Math.abs(Math.sin(ts * 5)) * 0.35;
          yt.kollar.sag.rotation.set(-1.2, 0, -z + 0.4);
          yt.kollar.sol.rotation.set(-1.2, 0, z - 0.4);
        }
        break;
    }
  }
  return indi;
}

/** Hikâye zamanı: seslendirme başladıysa onun saniyesi (hareketler anlatımla birlikte ilerler),
 *  başlamadıysa sahnenin kendi saati */
function hikayeZamani(ts) {
  const sesVar = ses.getAttribute('src') && (caliyor || ses.currentTime > 0);
  return sesVar ? ses.currentTime : ts;
}

/** Elde tutulan eşya (ör. sulama kabı) her karede elin yerine taşınır */
const _v = new THREE.Vector3();
function elindeTut(tu, hz) {
  const { n, oy, cfg } = tu;
  const d = aktifDurum(oy, hz);
  oy.konum.updateMatrixWorld(true);
  if (oy.ana.elKemik) {
    oy.ana.elKemik.getWorldPosition(_v);
  } else {
    const boy = oy.cfg.boy || CFG.modeller[oy.cfg.m].boy || 1;
    oy.konum.localToWorld(_v.set(-0.26 * boy, 0.42 * boy, 0.12 * boy));
  }
  n.position.copy(_v);
  if (cfg.dy) n.position.y += cfg.dy;
  // Kabın ağzı karakterin baktığı yöne; sularken öne eğilir, su akar
  const sula = d.hareket.includes('sula');
  n.rotation.set(0, oy.konum.rotation.y - Math.PI / 2, 0, 'YXZ');
  n.rotation.z = sula ? -0.55 + Math.sin(hz * 2) * 0.08 : 0;
  n.userData.su = sula;
  n.visible = !cfg.sadece || cfg.sadece.some((h) => d.hareket.includes(h));
}

/* ---------- Döngü ---------- */
renderer.setAnimationLoop(() => {
  const dt = Math.min(saat.getDelta(), 0.05);
  const t = saat.getElapsedTime();
  if (kurulu) {
    const ts = t - kurulu.t0;
    const hz = hikayeZamani(ts);
    genlikOlc();
    for (const oy of kurulu.oyuncular) {
      const d = aktifDurum(oy, hz);
      const indi = hareketUygula(oy, ts, hz, d);
      if (oy.ana.iskelet) iskeletPozu(oy.ana.iskelet, d.hareket, ts - oy.gecikme, indi === false);
      // Konuşan karakterin ağzı: seslendirme çalıyorsa sesin yüksekliğiyle, yoksa ritimle açılıp kapanır
      if (oy.ana.agiz) {
        const konusuyor = d.hareket.includes('konus') && indi !== false;
        const acik = !konusuyor ? 0 : caliyor && analiz ? genlik : Math.max(0, Math.sin(ts * 11) * Math.sin(ts * 3.7 + 1));
        agizAc(oy.ana.agiz, acik);
      }
      oy.ana.mikser?.update(dt);
    }
    for (const g of kurulu.guncelleyiciler) g(ts, dt);
    for (const z of kurulu.zamanli) z.n.visible = hz >= z.t && hz < z.son;
    for (const tu of kurulu.tutulanlar) elindeTut(tu, hz);
  }
  if (kameraHedef) {
    kamera.position.lerp(kameraHedef, 0.035);
    if (kamera.position.distanceTo(kameraHedef) < 0.01) kameraHedef = null;
  }
  kontrol.update();
  renderer.render(sahne, kamera);
});
// Tarayıcı konsolundan inceleme için (ör. __3d.kurulu.oyuncular)
window.__3d = { get kurulu() { return kurulu; }, kamera, kontrol, THREE };
kontrol.addEventListener('start', () => { kameraHedef = null; $('#ipucu').classList.add('gizli'); });

/* ---------- Metin ve seslendirme ---------- */
const cumlelereBol = (par) => (par.match(/[^.!?…:]+(?:[.!?…:]+[”"’]*|$)/g) || [par]).map((s) => s.trim()).filter(Boolean);
const ses = new Audio();
ses.preload = 'auto';
let caliyor = false;

function metinCiz() {
  const s = HIKAYE.sayfalar[sayfaNo];
  let i = 0;
  $('#metin').innerHTML = (s.metin || []).map((par) =>
    `<p>${cumlelereBol(par).map((c) => `<span class="c" data-c="${i++}">${c.replace(/[<&]/g, (x) => (x === '<' ? '&lt;' : '&amp;'))}</span>`).join(' ')}</p>`
  ).join('');
  $('#metin').scrollTop = 0;
}

function vurgula() {
  const s = HIKAYE.sayfalar[sayfaNo];
  let aktif = -1;
  if (caliyor && s.sesZaman) s.sesZaman.forEach((z, k) => { if (z != null && z <= ses.currentTime + 0.05) aktif = k; });
  document.querySelectorAll('#metin .c').forEach((el) => {
    const on = Number(el.dataset.c) === aktif;
    if (on && !el.classList.contains('aktif')) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    el.classList.toggle('aktif', on);
  });
}
ses.addEventListener('timeupdate', vurgula);
// Hikâye kesintisiz ilerlesin: sayfanın anlatımı bitince kısa bir süre sonra sonraki sahneye geçilir
let otomatik = false, gecisZamanlayici = null;
ses.addEventListener('ended', () => {
  caliyor = false; arayuzGuncelle(); vurgula();
  if (otomatik && sayfaNo < CFG.sahneler.length - 1) {
    clearTimeout(gecisZamanlayici);
    gecisZamanlayici = setTimeout(() => { if (otomatik && !caliyor) sahneyeGit(sayfaNo + 1, true); }, 2200);
  }
});

function dinle() {
  const s = HIKAYE.sayfalar[sayfaNo];
  if (!s.ses) return;
  if (caliyor) { ses.pause(); caliyor = false; otomatik = false; clearTimeout(gecisZamanlayici); arayuzGuncelle(); return; }
  sesAnaliziKur();
  otomatik = true;
  if (!ses.src.endsWith(s.ses)) ses.src = KOK + s.ses;
  if (ses.ended) ses.currentTime = 0;
  ses.play().then(() => {
    caliyor = true;
    // Anlatım baştan başlıyorsa sahnenin saati de baştan başlasın
    if (ses.currentTime < 0.3 && kurulu) kurulu.t0 = saat.getElapsedTime();
    arayuzGuncelle();
  }).catch(() => {});
}

function sahneyeGit(no, oynat = false) {
  clearTimeout(gecisZamanlayici);
  sayfaNo = Math.max(0, Math.min(no, CFG.sahneler.length - 1));
  ses.pause();
  ses.removeAttribute('src');
  caliyor = false;
  history.replaceState(null, '', `?h=${hikayeId}&s=${sayfaNo}`);
  metinCiz();
  sahneKur(sayfaNo).then(() => { if (oynat) dinle(); });
}

function arayuzGuncelle() {
  const son = CFG.sahneler.length - 1;
  $('#sahneNo').textContent = sayfaNo === 0 ? 'Kapak' : `Sahne ${sayfaNo} / ${son}`;
  $('#onceki').disabled = sayfaNo === 0;
  $('#sonraki').disabled = sayfaNo === son;
  $('#dinle').classList.toggle('caliyor', caliyor);
  $('#dinle').setAttribute('aria-label', caliyor ? 'Duraklat' : 'Dinle');
  $('#dinle').disabled = !HIKAYE.sayfalar[sayfaNo]?.ses;
}

$('#hikayeBaslik').textContent = HIKAYE.baslik;
$('#geri').href = `${KOK}index.html#/hikaye/${hikayeId}`;
$('#onceki').addEventListener('click', () => sahneyeGit(sayfaNo - 1, caliyor));
$('#sonraki').addEventListener('click', () => sahneyeGit(sayfaNo + 1, caliyor));
$('#dinle').addEventListener('click', dinle);
$('#tekrar').addEventListener('click', () => {
  if (kurulu) kurulu.t0 = saat.getElapsedTime();
  kameraHedef = kameraKonumu(CFG.sahneler[sayfaNo]);
  if (ses.getAttribute('src')) { ses.currentTime = 0; if (!caliyor) dinle(); }
});
$('#metinAc').addEventListener('click', () => document.body.classList.toggle('metin-kapali'));
$('#metin').addEventListener('click', (e) => {
  const c = e.target.closest('.c');
  const z = HIKAYE.sayfalar[sayfaNo].sesZaman?.[Number(c?.dataset.c)];
  if (c && z != null) { if (!caliyor) dinle(); ses.currentTime = z; }
});

// Karşılama: sesin çalabilmesi için bir dokunuş gerekir
$('#baslaKapak').src = KOK + HIKAYE.sayfalar[sayfaNo].kucuk;
$('#baslaBaslik').textContent = sayfaNo === 0 ? HIKAYE.baslik : `${HIKAYE.baslik} · Sahne ${sayfaNo}`;
$('#basla').addEventListener('click', () => {
  $('#karsilama').classList.add('gizli');
  dinle();
  kurulu && (kurulu.t0 = saat.getElapsedTime());
}, { once: true });

metinCiz();
sahneKur(sayfaNo);
