// İyileştiren Hikayeler 3D – çizgi film tarzı sahne parçaları (kodla üretilen eşyalar,
// ortamlar, efektler ve Meshy modeli gelene kadar kullanılan yer tutucu karakterler).
// Her nesne isterse userData.guncelle(t, dt) fonksiyonu taşır; sahne döngüsü bunu her karede çağırır.
import * as THREE from 'three';

/* ---------- Çizgi film malzemesi ---------- */
const gradyan = (() => {
  const v = new Uint8Array([90, 170, 255]);
  const d = new THREE.DataTexture(v, 3, 1, THREE.RedFormat);
  d.minFilter = d.magFilter = THREE.NearestFilter;
  d.needsUpdate = true;
  return d;
})();
const malzemeler = new Map();
export function toon(renk, ek = {}) {
  const anahtar = renk + JSON.stringify(ek);
  if (!malzemeler.has(anahtar)) malzemeler.set(anahtar, new THREE.MeshToonMaterial({ color: renk, gradientMap: gradyan, ...ek }));
  return malzemeler.get(anahtar);
}
const CIZGI = new THREE.MeshBasicMaterial({ color: 0x4a3426, side: THREE.BackSide });

/** Geometriden, kenar çizgili (çizgi film konturlu) bir parça üretir */
export function parca(geo, renk, { cizgi = 0.035, golge = false, ek } = {}) {
  const m = new THREE.Mesh(geo, toon(renk, ek));
  if (cizgi) {
    const c = new THREE.Mesh(geo, CIZGI);
    geo.computeBoundingSphere();
    const r = geo.boundingSphere.radius || 1;
    c.scale.setScalar(1 + cizgi / r);
    c.raycast = () => {};
    m.add(c);
  }
  m.castShadow = golge;
  return m;
}
const kure = (r, s = 24) => new THREE.SphereGeometry(r, s, Math.round(s * 0.75));
const silindir = (r1, r2, h, s = 20) => new THREE.CylinderGeometry(r1, r2, h, s);
const kutu = (x, y, z) => new THREE.BoxGeometry(x, y, z);
const yerlestir = (o, x = 0, y = 0, z = 0) => (o.position.set(x, y, z), o);

/* ---------- Basit yüz (göz + gülümseme) ---------- */
function yuz(r, { uzgun = false, gozKapali = false, yanak = true } = {}) {
  const g = new THREE.Group();
  const siyah = toon(0x2b1d14);
  for (const sx of [-1, 1]) {
    const goz = gozKapali
      ? new THREE.Mesh(new THREE.TorusGeometry(r * 0.09, r * 0.022, 6, 12, Math.PI), siyah)
      : new THREE.Mesh(kure(r * 0.085, 12), siyah);
    goz.position.set(sx * r * 0.32, r * 0.12, r * 0.93);
    if (gozKapali) goz.rotation.z = Math.PI;
    g.add(goz);
    if (yanak) {
      const y = new THREE.Mesh(kure(r * 0.12, 12), toon(0xf6a3a3));
      y.scale.z = 0.3;
      y.position.set(sx * r * 0.55, -r * 0.12, r * 0.82);
      g.add(y);
    }
  }
  const agiz = new THREE.Mesh(new THREE.TorusGeometry(r * 0.2, r * 0.035, 6, 16, Math.PI), siyah);
  agiz.position.set(0, -r * 0.18, r * 0.95);
  agiz.rotation.z = uzgun ? 0 : Math.PI;
  if (uzgun) agiz.position.y = -r * 0.34;
  g.add(agiz);
  return g;
}

/* ---------- Şekiller ---------- */
function yildizSekli(dis = 1, ic = 0.48, kol = 5) {
  const s = new THREE.Shape();
  for (let i = 0; i <= kol * 2; i++) {
    const r = i % 2 ? ic : dis, a = Math.PI / 2 + (i * Math.PI) / kol;
    i ? s.lineTo(Math.cos(a) * r, Math.sin(a) * r) : s.moveTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  return s;
}
function kalpSekli() {
  const s = new THREE.Shape();
  s.moveTo(0, -0.9);
  s.bezierCurveTo(-0.2, -0.65, -1, -0.2, -1, 0.3);
  s.bezierCurveTo(-1, 0.8, -0.4, 1.05, 0, 0.55);
  s.bezierCurveTo(0.4, 1.05, 1, 0.8, 1, 0.3);
  s.bezierCurveTo(1, -0.2, 0.2, -0.65, 0, -0.9);
  return s;
}
const kabart = (sekil, derinlik = 0.3) =>
  new THREE.ExtrudeGeometry(sekil, { depth: derinlik, bevelEnabled: true, bevelThickness: 0.12, bevelSize: 0.1, bevelSegments: 4, curveSegments: 18 }).center();

/* ---------- Eşyalar ---------- */
export function yildiz(boy = 0.5, yuzlu = true) {
  const g = new THREE.Group();
  const p = parca(kabart(yildizSekli()), 0xffd54a, { cizgi: 0.06, ek: { emissive: 0x6b5200 } });
  g.add(p);
  if (yuzlu) {
    const f = yuz(0.42);
    f.position.z = -0.05;
    g.add(f);
  }
  g.scale.setScalar(boy);
  return g;
}

export function kalp(boy = 0.25, renk = 0xf06a8a) {
  const g = new THREE.Group();
  g.add(parca(kabart(kalpSekli(), 0.35), renk, { cizgi: 0.06 }));
  g.scale.setScalar(boy);
  return g;
}

export function gunes() {
  const g = new THREE.Group();
  const govde = parca(kure(0.5), 0xffd33d, { cizgi: 0.04, ek: { emissive: 0x7a5a00 } });
  g.add(govde, yuz(0.5));
  const isinlar = new THREE.Group();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const isin = parca(new THREE.ConeGeometry(0.07, 0.3, 8), 0xffc22e, { cizgi: 0.02 });
    isin.position.set(Math.cos(a) * 0.72, Math.sin(a) * 0.72, 0);
    isin.rotation.z = a - Math.PI / 2;
    isinlar.add(isin);
  }
  g.add(isinlar);
  g.userData.guncelle = (t) => { isinlar.rotation.z = t * 0.3; govde.scale.setScalar(1 + Math.sin(t * 2) * 0.03); };
  return g;
}

export function ay() {
  const s = new THREE.Shape();
  s.absarc(0, 0, 1, -Math.PI / 2, Math.PI / 2, false);
  s.absarc(-0.5, 0, 1.118, 1.107, -1.107, true);
  const g = new THREE.Group();
  g.add(parca(kabart(s, 0.25), 0xfff0a8, { cizgi: 0.05, ek: { emissive: 0x857a40 } }));
  g.scale.setScalar(0.55);
  g.userData.guncelle = (t) => { g.rotation.z = Math.sin(t * 0.5) * 0.08; };
  return g;
}

export function bulut(olcek = 1) {
  const g = new THREE.Group();
  [[0, 0, 0.45], [0.45, -0.08, 0.34], [-0.45, -0.1, 0.32], [0.2, 0.22, 0.32], [-0.2, 0.18, 0.3]].forEach(([x, y, r]) => {
    const k = parca(kure(r, 16), 0xffffff, { cizgi: 0.025 });
    k.position.set(x, y, 0);
    g.add(k);
  });
  g.scale.set(olcek, olcek * 0.8, olcek * 0.6);
  const x0 = Math.random() * 10;
  g.userData.guncelle = (t) => { g.position.x = g.userData.x0 + Math.sin(t * 0.08 + x0) * 0.6; };
  return g;
}

export function agac(olcek = 1) {
  const g = new THREE.Group();
  g.add(yerlestir(parca(silindir(0.1, 0.14, 0.8, 10), 0x8a5a3b), 0, 0.4, 0));
  [[0, 1.05, 0, 0.5], [0.3, 0.85, 0.1, 0.35], [-0.3, 0.9, 0, 0.36], [0, 1.35, 0, 0.32]].forEach(([x, y, z, r]) => {
    g.add(yerlestir(parca(kure(r, 16), 0x6cbf5a, { cizgi: 0.03 }), x, y, z));
  });
  g.scale.setScalar(olcek);
  const f = Math.random() * 6;
  g.userData.guncelle = (t) => { g.rotation.z = Math.sin(t * 1.2 + f) * 0.02; };
  return g;
}

export function ev(olcek = 1, catiRenk = 0xd9544d) {
  const g = new THREE.Group();
  g.add(yerlestir(parca(kutu(1, 0.8, 0.8), 0xf6e2b8), 0, 0.4, 0));
  const cati = parca(new THREE.ConeGeometry(0.85, 0.55, 4), catiRenk);
  cati.rotation.y = Math.PI / 4;
  cati.position.y = 1.07;
  g.add(cati);
  g.add(yerlestir(parca(kutu(0.22, 0.38, 0.04), 0x9b6542, { cizgi: 0.01 }), 0, 0.19, 0.41));
  for (const x of [-0.3, 0.3]) g.add(yerlestir(parca(kutu(0.2, 0.2, 0.04), 0x8fd0f0, { cizgi: 0.012, ek: { emissive: 0x204050 } }), x, 0.5, 0.41));
  g.scale.setScalar(olcek);
  return g;
}

const CICEK_RENKLERI = [0xf2617a, 0xffb347, 0xb48cf2, 0x6fb7f2, 0xff7eb6, 0xffffff];
export function cicek(renk = CICEK_RENKLERI[Math.floor(Math.random() * CICEK_RENKLERI.length)], olcek = 1) {
  const g = new THREE.Group();
  // Kalın, çizgili sap ve dibinde yaprak öbeği: çiçek yerden bitmiş gibi görünsün, havada durmasın
  const sap = parca(silindir(0.02, 0.026, 0.3, 6), 0x4f9e45, { cizgi: 0.006 });
  sap.position.y = 0.15;
  const dip = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const y = parca(kure(0.05, 8), 0x4f9e45, { cizgi: 0.006 });
    const a = (i / 3) * Math.PI * 2;
    y.scale.set(1.3, 0.45, 0.6);
    y.rotation.y = a;
    y.position.set(Math.cos(a) * 0.045, 0.02, Math.sin(a) * 0.045);
    dip.add(y);
  }
  g.add(dip);
  const tac = new THREE.Group();
  tac.position.y = 0.31;
  tac.add(parca(kure(0.045, 12), 0xffd23f, { cizgi: 0.01 }));
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const y = parca(kure(0.045, 10), renk, { cizgi: 0.01 });
    y.scale.set(1, 1, 0.45);
    y.position.set(Math.cos(a) * 0.07, Math.sin(a) * 0.07, -0.01);
    tac.add(y);
  }
  const yaprak = parca(kure(0.05, 8), 0x5fb352, { cizgi: 0 });
  yaprak.scale.set(1.4, 0.4, 0.7);
  yaprak.position.set(0.05, 0.1, 0);
  g.add(sap, tac, yaprak);
  g.scale.setScalar(olcek);
  const f = Math.random() * 6;
  g.userData.guncelle = (t) => { g.rotation.z = Math.sin(t * 1.6 + f) * 0.07; tac.rotation.y = Math.sin(t + f) * 0.3; };
  return g;
}

export function kelebek(renk = 0xffb347) {
  const g = new THREE.Group();
  const govde = parca(silindir(0.012, 0.012, 0.12, 6), 0x4a3426, { cizgi: 0 });
  govde.rotation.x = Math.PI / 2;
  g.add(govde);
  const kanatlar = [];
  for (const sx of [-1, 1]) {
    const pivot = new THREE.Group();
    const k = new THREE.Mesh(new THREE.CircleGeometry(0.07, 16), toon(renk, { side: THREE.DoubleSide }));
    k.position.set(sx * 0.07, 0, 0.01);
    k.scale.set(1, 1.3, 1);
    const k2 = new THREE.Mesh(new THREE.CircleGeometry(0.05, 14), toon(0xffe08a, { side: THREE.DoubleSide }));
    k2.position.set(sx * 0.06, 0, -0.06);
    pivot.add(k, k2);
    pivot.rotation.x = -Math.PI / 2;
    kanatlar.push([pivot, sx]);
    g.add(pivot);
  }
  const f = Math.random() * 10, r = 0.8 + Math.random() * 0.8;
  g.userData.guncelle = (t) => {
    kanatlar.forEach(([p, sx]) => { p.rotation.y = sx * Math.sin(t * 18 + f) * 0.9; });
    const a = t * 0.4 + f;
    g.position.set(g.userData.x0 + Math.cos(a) * r, g.userData.y0 + Math.sin(t * 1.3 + f) * 0.25, g.userData.z0 + Math.sin(a) * r * 0.6);
    g.rotation.y = -a;
  };
  return g;
}

export function masa(en = 1.3, derin = 0.7, yuk = 0.55, renk = 0xc0875a) {
  const g = new THREE.Group();
  g.add(yerlestir(parca(kutu(en, 0.06, derin), renk), 0, yuk, 0));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    g.add(yerlestir(parca(kutu(0.06, yuk, 0.06), 0xa06a43, { cizgi: 0.015 }), sx * (en / 2 - 0.08), yuk / 2, sz * (derin / 2 - 0.08)));
  }
  return g;
}

export function sandalye(renk = 0xa06a43) {
  const g = new THREE.Group();
  g.add(yerlestir(parca(kutu(0.4, 0.05, 0.4), renk), 0, 0.35, 0));
  g.add(yerlestir(parca(kutu(0.4, 0.4, 0.05), renk), 0, 0.57, -0.18));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(yerlestir(parca(kutu(0.04, 0.35, 0.04), renk, { cizgi: 0.01 }), sx * 0.17, 0.175, sz * 0.17));
  return g;
}

export function sulamaKabi(renk = 0x5bb3c9) {
  const g = new THREE.Group();
  g.add(yerlestir(parca(silindir(0.11, 0.12, 0.2), renk), 0, 0.1, 0));
  const ag = parca(silindir(0.015, 0.025, 0.25, 8), renk, { cizgi: 0.01 });
  ag.rotation.z = -Math.PI / 3.2;
  ag.position.set(0.18, 0.17, 0);
  g.add(ag);
  const kulp = parca(new THREE.TorusGeometry(0.08, 0.015, 8, 16, Math.PI), renk, { cizgi: 0.008 });
  kulp.position.set(-0.04, 0.2, 0);
  g.add(kulp);
  // Su damlaları
  const damlalar = [];
  for (let i = 0; i < 6; i++) {
    const d = new THREE.Mesh(kure(0.018, 8), toon(0x7fd0ff, { transparent: true, opacity: 0.9 }));
    g.add(d);
    damlalar.push(d);
  }
  g.userData.guncelle = (t) => {
    damlalar.forEach((d, i) => {
      const f = (t * 1.2 + i / damlalar.length) % 1;
      d.position.set(0.3 + f * 0.12, 0.27 - f * f * 0.45, (i % 2 ? 1 : -1) * 0.02);
      d.visible = g.userData.su !== false;
    });
  };
  return g;
}

export function saksi(renk) {
  const g = new THREE.Group();
  g.add(yerlestir(parca(silindir(0.13, 0.1, 0.2), 0xd9774a), 0, 0.1, 0));
  const c = cicek(renk, 1.2);
  c.position.y = 0.15;
  g.add(c);
  g.userData.guncelle = (t, dt) => c.userData.guncelle(t, dt);
  return g;
}

export function kalem(renk = 0xe8463c) {
  const g = new THREE.Group();
  const b = parca(silindir(0.02, 0.02, 0.22, 8), renk, { cizgi: 0.006 });
  const u = parca(new THREE.ConeGeometry(0.02, 0.05, 8), 0xf3d2a2, { cizgi: 0.006 });
  u.position.y = 0.135;
  b.add(u);
  b.rotation.z = Math.PI / 2;
  g.add(b);
  return g;
}

const GOKKUSAGI = [0xe94b4b, 0xf6923a, 0xf7d54a, 0x6cc25a, 0x4ea4e8, 0x8b6be0];
export function gokkusagi(olcek = 1) {
  const g = new THREE.Group();
  GOKKUSAGI.forEach((renk, i) => {
    const t = new THREE.Mesh(new THREE.TorusGeometry(1 - i * 0.09, 0.045, 8, 40, Math.PI), toon(renk));
    g.add(t);
  });
  g.scale.setScalar(olcek);
  return g;
}

export function resimKagidi() {
  const g = new THREE.Group();
  const k = parca(kutu(0.6, 0.01, 0.42), 0xffffff, { cizgi: 0.01 });
  g.add(k);
  const gk = gokkusagi(0.17);
  gk.rotation.x = -Math.PI / 2;
  gk.position.set(0, 0.012, 0.06);
  g.add(gk);
  const gn = parca(kure(0.04, 10), 0xffd33d, { cizgi: 0 });
  gn.scale.y = 0.2;
  gn.position.set(0.2, 0.01, -0.12);
  g.add(gn);
  return g;
}

export function lamba() {
  const g = new THREE.Group();
  g.add(yerlestir(parca(silindir(0.15, 0.17, 0.04), 0x8a6a4a), 0, 0.02, 0));
  g.add(yerlestir(parca(silindir(0.02, 0.02, 1.2, 8), 0x8a6a4a, { cizgi: 0.01 }), 0, 0.6, 0));
  g.add(yerlestir(parca(silindir(0.14, 0.25, 0.3), 0xffe7a8, { ek: { emissive: 0x806020 } }), 0, 1.3, 0));
  const isik = new THREE.PointLight(0xffc77a, 3, 4, 1.5);
  isik.position.y = 1.2;
  g.add(isik);
  return g;
}

export function yatak() {
  const g = new THREE.Group();
  g.add(yerlestir(parca(kutu(1, 0.3, 1.8), 0xb07a4f), 0, 0.15, 0));
  g.add(yerlestir(parca(kutu(1.02, 0.12, 1.3), 0x7fa8e0), 0, 0.36, 0.25));
  g.add(yerlestir(parca(kutu(0.6, 0.12, 0.3), 0xffffff), 0, 0.37, -0.65));
  g.add(yerlestir(parca(kutu(1, 0.7, 0.08), 0xb07a4f), 0, 0.35, -0.9));
  return g;
}

export function tahta() {
  const g = new THREE.Group();
  g.add(parca(kutu(1.6, 0.9, 0.05), 0x3f6b4f));
  const kanvas = document.createElement('canvas');
  kanvas.width = 256; kanvas.height = 144;
  const c = kanvas.getContext('2d');
  c.fillStyle = '#3f6b4f'; c.fillRect(0, 0, 256, 144);
  c.fillStyle = '#f4f1e6'; c.font = 'bold 44px Nunito, sans-serif'; c.textAlign = 'center';
  c.fillText('A B C', 128, 62); c.fillText('D E F', 128, 118);
  const yazi = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.84), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(kanvas) }));
  yazi.position.z = 0.03;
  g.add(yazi);
  return g;
}

export function pencere(gece = false) {
  const g = new THREE.Group();
  const cam = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.8), new THREE.MeshBasicMaterial({ color: gece ? 0x24306b : 0xa8dcf5 }));
  g.add(cam);
  const cerceve = 0xffffff;
  [[0, 0.42, 1.1, 0.06], [0, -0.42, 1.1, 0.06], [0, 0, 0.05, 0.8]].forEach(([x, y, w, h]) => g.add(yerlestir(parca(kutu(w, h, 0.06), cerceve, { cizgi: 0.01 }), x, y, 0.02)));
  for (const sx of [-1, 1]) g.add(yerlestir(parca(kutu(0.06, 0.9, 0.06), cerceve, { cizgi: 0.01 }), sx * 0.52, 0, 0.02));
  if (gece) {
    for (let i = 0; i < 7; i++) {
      const y = yildiz(0.04, false);
      y.position.set((Math.random() - 0.5) * 0.85, (Math.random() - 0.5) * 0.6, 0.01);
      g.add(y);
    }
  } else {
    const b = bulut(0.25);
    b.position.set(-0.15, 0.1, 0.01);
    b.userData.x0 = -0.15;
    g.add(b);
  }
  return g;
}

export function koltuk(renk = 0x8f6fc8) {
  const g = new THREE.Group();
  g.add(yerlestir(parca(kutu(1.5, 0.3, 0.7), renk), 0, 0.25, 0));
  g.add(yerlestir(parca(kutu(1.5, 0.55, 0.18), renk), 0, 0.55, -0.27));
  for (const sx of [-1, 1]) g.add(yerlestir(parca(kutu(0.18, 0.45, 0.7), renk), sx * 0.74, 0.32, 0));
  for (const [x, r] of [[-0.4, 0xf3b24a], [0.42, 0x6fc07a]]) {
    const y = parca(kutu(0.34, 0.3, 0.1), r);
    y.rotation.x = -0.25;
    y.position.set(x, 0.55, -0.12);
    g.add(y);
  }
  return g;
}

export function kitaplik() {
  const g = new THREE.Group();
  const ahsap = 0xb07a4f;
  g.add(yerlestir(parca(kutu(0.9, 1.5, 0.32), ahsap), 0, 0.75, 0));
  const renkler = [0xe96c6c, 0x5aa6e0, 0xf3b24a, 0x6fc07a, 0xa47be0, 0xff7eb6];
  for (let raf = 0; raf < 3; raf++) {
    g.add(yerlestir(new THREE.Mesh(kutu(0.8, 0.4, 0.04), toon(0x7a5236)), 0, 0.3 + raf * 0.45, 0.15));
    let x = -0.35;
    for (let i = 0; i < 6 && x < 0.32; i++) {
      const en = 0.06 + ((raf + i) % 3) * 0.02, boy = 0.24 + ((raf * 2 + i) % 3) * 0.04;
      g.add(yerlestir(new THREE.Mesh(kutu(en, boy, 0.2), toon(renkler[(raf * 2 + i) % renkler.length])), x + en / 2, 0.12 + raf * 0.45 + boy / 2, 0.2));
      x += en + 0.015;
    }
  }
  return g;
}

/** Duvarda çocuk resmi gibi çerçeve (kalp, güneş ya da ev) */
export function duvarResmi(tur = 'kalp', cerceve = 0xf3b24a) {
  const g = new THREE.Group();
  g.add(parca(kutu(0.62, 0.48, 0.04), cerceve, { cizgi: 0.01 }));
  const k = document.createElement('canvas');
  k.width = 128; k.height = 96;
  const c = k.getContext('2d');
  c.fillStyle = '#fffaf0'; c.fillRect(0, 0, 128, 96);
  c.lineWidth = 5; c.lineCap = 'round';
  if (tur === 'kalp') {
    c.fillStyle = '#f2617a';
    c.beginPath(); c.moveTo(64, 80); c.bezierCurveTo(10, 45, 30, 8, 64, 32); c.bezierCurveTo(98, 8, 118, 45, 64, 80); c.fill();
  } else if (tur === 'gunes') {
    c.fillStyle = '#ffd23f'; c.strokeStyle = '#ffb347';
    c.beginPath(); c.arc(64, 48, 20, 0, Math.PI * 2); c.fill();
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; c.beginPath(); c.moveTo(64 + Math.cos(a) * 27, 48 + Math.sin(a) * 27); c.lineTo(64 + Math.cos(a) * 38, 48 + Math.sin(a) * 38); c.stroke(); }
  } else {
    c.fillStyle = '#6fc07a'; c.fillRect(0, 74, 128, 22);
    c.fillStyle = '#e96c6c'; c.fillRect(40, 44, 48, 32);
    c.fillStyle = '#7a5236'; c.beginPath(); c.moveTo(34, 46); c.lineTo(64, 20); c.lineTo(94, 46); c.fill();
  }
  const resim = new THREE.Mesh(new THREE.PlaneGeometry(0.54, 0.4), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(k) }));
  resim.position.z = 0.025;
  g.add(resim);
  return g;
}

/** Büyük saksı bitkisi (oda köşesi için) */
export function bitki() {
  const g = new THREE.Group();
  g.add(yerlestir(parca(silindir(0.18, 0.14, 0.34), 0xd9774a), 0, 0.17, 0));
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    const y = parca(kure(0.13, 10), i % 2 ? 0x5fb352 : 0x4f9e45, { cizgi: 0.008 });
    y.scale.set(0.55, 1.5, 0.3);
    y.position.set(Math.cos(a) * 0.12, 0.55 + (i % 3) * 0.06, Math.sin(a) * 0.12);
    y.rotation.set(Math.sin(a) * 0.5, -a, -Math.cos(a) * 0.5);
    g.add(y);
  }
  return g;
}

/** Pencere perdesi (iki kanat) */
export function perde(renk = 0xf2a0b8) {
  const g = new THREE.Group();
  for (const sx of [-1, 1]) g.add(yerlestir(parca(kutu(0.28, 1.05, 0.04), renk, { cizgi: 0.008 }), sx * 0.66, -0.05, 0.06));
  g.add(yerlestir(parca(silindir(0.02, 0.02, 1.7, 8), 0x8a6a4a, { cizgi: 0 }), 0, 0.5, 0.08));
  g.children[2].rotation.z = Math.PI / 2;
  return g;
}

export function hali() {
  const g = new THREE.Group();
  const renkler = [0xe96c6c, 0xf3b24a, 0x6fc07a, 0x5aa6e0, 0xa47be0];
  renkler.forEach((r, i) => g.add(yerlestir(new THREE.Mesh(kutu(0.26, 0.012, 1), toon(r)), -0.52 + i * 0.26, 0.006, 0)));
  return g;
}

/* ---------- Yer tutucu karakterler (Meshy modeli gelene kadar) ---------- */
const KARAKTERLER = {
  yusufi: { ten: 0xf6d2b4, sac: 0x7a4a2a, ust: 'cizgili', ustRenk: 0xffffff, alt: 0x3f78c9, ayak: 0xe04b3a, boy: 1 },
  ozi: { ten: 0xf6d2b4, sac: 0x8a5634, ust: 'elbise', ustRenk: 0xf08fb0, alt: 0xf08fb0, ayak: 0x3a2a2a, boy: 0.96, ortu: true },
  anne: { ten: 0xf3cdb0, sac: 0x9a5c35, ust: 'kazak', ustRenk: 0xe0706a, alt: 0x4f6fa8, ayak: 0x7a5236, boy: 1.6, uzunSac: true },
  cocuk: { ten: 0xe8b894, sac: 0x3a2a1e, ust: 'kazak', ustRenk: 0xf3c44a, alt: 0x4f8f5a, ayak: 0x3a3a3a, boy: 0.92 },
};

export function yerTutucuKarakter(tip = 'cocuk') {
  if (tip === 'ayicik') return ayicik();
  if (tip === 'yildiz') return yildiz(0.35);
  const k = KARAKTERLER[tip] || KARAKTERLER.cocuk;
  const g = new THREE.Group();
  const govde = new THREE.Group();
  g.add(govde);
  // Bacaklar
  for (const sx of [-1, 1]) {
    const bacak = parca(silindir(0.05, 0.05, 0.26, 10), k.ortu ? k.ten : k.alt, { cizgi: 0.012 });
    bacak.position.set(sx * 0.07, 0.17, 0);
    const ayak = parca(kure(0.065, 12), k.ayak, { cizgi: 0.012 });
    ayak.scale.set(1, 0.6, 1.4);
    ayak.position.set(sx * 0.07, 0.035, 0.025);
    govde.add(bacak, ayak);
  }
  if (!k.ortu) {
    const sort = parca(silindir(0.15, 0.16, 0.12, 16), k.alt, { cizgi: 0.015 });
    sort.position.y = 0.33;
    govde.add(sort);
  }
  // Gövde
  let ustGeo = k.ust === 'elbise' ? silindir(0.1, 0.22, 0.36, 20) : silindir(0.13, 0.15, 0.3, 18);
  const ust = parca(ustGeo, k.ustRenk, { cizgi: 0.015 });
  ust.position.y = k.ust === 'elbise' ? 0.42 : 0.5;
  govde.add(ust);
  if (k.ust === 'cizgili') {
    [0x4f8fe0, 0xf2a03d, 0xe0574a].forEach((r, i) => {
      const s = new THREE.Mesh(silindir(0.142, 0.142, 0.04, 18), toon(r));
      s.position.y = 0.42 + i * 0.08;
      govde.add(s);
    });
  }
  // Kollar (omuzdan dönen pivot)
  const kollar = {};
  for (const sx of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(sx * 0.16, 0.62, 0);
    const kol = parca(silindir(0.04, 0.04, 0.26, 8), k.ust === 'elbise' ? k.ten : k.ustRenk, { cizgi: 0.01 });
    kol.position.y = -0.13;
    const el = parca(kure(0.045, 10), k.ten, { cizgi: 0.01 });
    el.position.y = -0.28;
    pivot.add(kol, el);
    pivot.rotation.z = sx * 0.25;
    govde.add(pivot);
    kollar[sx < 0 ? 'sol' : 'sag'] = pivot;
  }
  // Baş
  const bas = new THREE.Group();
  bas.position.y = 0.88;
  bas.add(parca(kure(0.22, 28), k.ten, { cizgi: 0.02 }));
  const sac = parca(kure(0.235, 24), k.sac, { cizgi: 0.02 });
  sac.scale.set(1.03, 0.75, 1);
  sac.position.set(0, 0.07, -0.04);
  bas.add(sac);
  if (tip === 'ozi') {
    for (const sx of [-1, 1]) bas.add(yerlestir(parca(kure(0.08, 12), k.sac, { cizgi: 0.012 }), sx * 0.25, -0.02, -0.04));
  }
  if (k.uzunSac) {
    const arka = parca(kutu(0.42, 0.42, 0.12), k.sac, { cizgi: 0.015 });
    arka.position.set(0, -0.15, -0.14);
    bas.add(arka);
  }
  const y = yuz(0.22);
  bas.add(y);
  govde.add(bas);
  g.scale.setScalar(k.boy);
  g.userData = { yerTutucu: true, kollar, bas, govde };
  return g;
}

function ayicik() {
  const g = new THREE.Group();
  const kahve = 0xb07a4a, acik = 0xe2b98a;
  g.add(yerlestir(parca(kure(0.2, 20), kahve), 0, 0.22, 0));
  g.add(yerlestir(parca(kure(0.12, 14), acik, { cizgi: 0 }), 0, 0.2, 0.12));
  const bas = new THREE.Group();
  bas.position.y = 0.52;
  bas.add(parca(kure(0.16, 20), kahve));
  for (const sx of [-1, 1]) {
    bas.add(yerlestir(parca(kure(0.06, 12), kahve, { cizgi: 0.01 }), sx * 0.12, 0.12, 0));
    g.add(yerlestir(parca(kure(0.07, 12), kahve, { cizgi: 0.01 }), sx * 0.2, 0.28, 0.05));
    g.add(yerlestir(parca(kure(0.08, 12), kahve, { cizgi: 0.01 }), sx * 0.12, 0.05, 0.1));
  }
  const burun = parca(kure(0.06, 12), acik, { cizgi: 0.01 });
  burun.position.set(0, -0.03, 0.13);
  bas.add(burun);
  const f = yuz(0.16, { yanak: false });
  bas.add(f);
  g.add(bas);
  g.userData = { yerTutucu: true, bas };
  return g;
}

/* ---------- Ortamlar ---------- */
function gokyuzu(ust, alt) {
  const m = new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    uniforms: { ust: { value: new THREE.Color(ust) }, alt: { value: new THREE.Color(alt) } },
    vertexShader: 'varying vec3 p; void main(){ p = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
    fragmentShader: 'uniform vec3 ust; uniform vec3 alt; varying vec3 p; void main(){ gl_FragColor = vec4(mix(alt, ust, smoothstep(-0.1, 0.6, p.y)), 1.); }',
  });
  return new THREE.Mesh(new THREE.SphereGeometry(60, 32, 16), m);
}

function yildizliGok(adet = 220) {
  const p = new Float32Array(adet * 3);
  for (let i = 0; i < adet; i++) {
    const a = Math.random() * Math.PI * 2, e = 0.15 + Math.random() * 1.2, r = 40;
    p.set([Math.cos(a) * Math.cos(e) * r, Math.sin(e) * r, Math.sin(a) * Math.cos(e) * r], i * 3);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const m = new THREE.PointsMaterial({ color: 0xfff3c0, size: 0.35, transparent: true });
  const n = new THREE.Points(geo, m);
  n.userData.guncelle = (t) => { m.opacity = 0.7 + Math.sin(t * 2) * 0.3; };
  return n;
}

function zemin(renk, yaricap = 9) {
  const z = new THREE.Mesh(new THREE.CircleGeometry(yaricap, 64), toon(renk));
  z.rotation.x = -Math.PI / 2;
  z.receiveShadow = true;
  return z;
}

/** Ortam: 'bahce' | 'gece' | 'oda' | 'gece-oda' | 'sinif' */
export function ortam(tip, sahne) {
  const g = new THREE.Group();
  const gece = tip.startsWith('gece');
  const ic = ['oda', 'gece-oda', 'sinif'].includes(tip);
  sahne.fog = null;

  // Işıklar
  const hemi = new THREE.HemisphereLight(gece ? 0x8090d0 : 0xfff6e8, gece ? 0x202040 : 0x8fbf7a, gece ? 1.4 : 2.2);
  const gunIsigi = new THREE.DirectionalLight(gece ? 0xb0c0ff : 0xfff1d6, gece ? 1.2 : 2.4);
  gunIsigi.position.set(3, 6, 4);
  gunIsigi.castShadow = true;
  gunIsigi.shadow.mapSize.set(1024, 1024);
  Object.assign(gunIsigi.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4 });
  g.add(hemi, gunIsigi);

  if (ic) {
    const duvarRenk = tip === 'sinif' ? 0xf5e6c4 : gece ? 0x6a6a9a : 0xf7dcb4;
    g.add(gokyuzu(gece ? 0x1b1c45 : 0xf3e4c8, gece ? 0x2a2a5a : 0xf7ead2));
    const yer = new THREE.Mesh(kutu(7, 0.1, 5), toon(gece ? 0x7a5a48 : 0xd8a878));
    yer.position.set(0, -0.05, 0.3);
    yer.receiveShadow = true;
    g.add(yer);
    const arka = new THREE.Mesh(kutu(7, 3.2, 0.1), toon(duvarRenk));
    arka.position.set(0, 1.6, -2.2);
    arka.receiveShadow = true;
    const yan = new THREE.Mesh(kutu(0.1, 3.2, 5), toon(duvarRenk));
    yan.position.set(-3.5, 1.6, 0.3);
    g.add(arka, yan);
    const p = pencere(gece);
    p.position.set(1.4, 1.7, -2.13);
    g.add(p);
    const perd = perde(tip === 'sinif' ? 0x8fc6e8 : 0xf2a0b8);
    perd.position.set(1.4, 1.7, -2.13);
    g.add(perd);
    const koy = (n, x, y, z, yon = 0) => { n.position.set(x, y, z); n.rotation.y = yon; g.add(n); return n; };
    if (tip === 'sinif') {
      const t = tahta(); t.position.set(-1.2, 1.7, -2.12); g.add(t);
      // Duvarda çocukların resimleri, arkada sıralar
      koy(duvarResmi('gunes', 0x6fb7f2), 0.1, 1.95, -2.13);
      koy(duvarResmi('ev', 0xf2617a), 2.6, 1.8, -2.13);
      koy(masa(0.9, 0.55, 0.5), -2.2, 0, -1.4);
      koy(sandalye(), -2.2, 0, -0.95, Math.PI);
      koy(kitaplik(), 2.9, 0, -1.95);
    } else {
      // Ev: arka duvarda kitaplık, koltuk, üstünde resimler, köşede bitki; gece lambası yanar
      koy(kitaplik(), -2.25, 0, -1.95);
      koy(koltuk(gece ? 0x7f6fb8 : 0x8f6fc8), -0.55, 0, -1.75);
      koy(duvarResmi('kalp'), -0.85, 1.85, -2.13);
      koy(duvarResmi('ev', 0x6fb7f2), -0.15, 1.95, -2.13);
      koy(duvarResmi('gunes', 0x6fc07a), 2.55, 1.75, -2.13);
      koy(bitki(), 2.45, 0, -1.8);
    }
    if (gece) { const l = lamba(); l.position.set(tip === 'gece-oda' ? -1.55 : -2.6, 0, -1.7); g.add(l); }
  } else {
    g.add(gokyuzu(gece ? 0x10123a : 0x7cc6f2, gece ? 0x45367a : 0xdff2ff));
    g.add(zemin(gece ? 0x3f6a4f : 0x8fd16e));
    if (gece) {
      g.add(yildizliGok());
      const a = ay();
      a.position.set(-3.5, 4.2, -8);
      g.add(a);
    } else {
      const gn = gunes();
      gn.position.set(3.6, 4, -7);
      g.add(gn);
      [[-4, 3.6, -9, 1.3], [1, 4.4, -10, 1], [5.5, 3, -9, 1.1]].forEach(([x, y, z, o]) => {
        const b = bulut(o);
        b.position.set(x, y, z);
        b.userData.x0 = x;
        g.add(b);
      });
    }
    // Uzakta ağaçlar ve evler
    [[-4.5, -4, 1.4], [4.8, -3.5, 1.2], [-2.6, -5.5, 1.1], [3, -6, 1.3]].forEach(([x, z, o]) => {
      const a = agac(o);
      a.position.set(x, 0, z);
      g.add(a);
    });
    [[-1.6, -6.5, 1.2, 0xd9544d], [1.2, -7, 1, 0x5a8fd9]].forEach(([x, z, o, r]) => {
      const e = ev(o, r);
      e.position.set(x, 0, z);
      g.add(e);
    });
    // Çimenlik çiçekler
    for (let i = 0; i < 46; i++) {
      const a = Math.random() * Math.PI * 2, r = 1.4 + Math.random() * 4.5;
      const c = cicek(undefined, 0.8 + Math.random() * 0.6);
      c.position.set(Math.cos(a) * r, 0, Math.sin(a) * r * 0.8);
      g.add(c);
    }
  }
  return g;
}

/* ---------- Efektler ---------- */
export function efekt(ad, secenek = {}) {
  const g = new THREE.Group();
  if (ad === 'kalpler') {
    const kalpler = [];
    for (let i = 0; i < (secenek.adet || 8); i++) {
      const k = kalp(0.06 + Math.random() * 0.05, [0xf06a8a, 0xff9eb5, 0xf4a06a][i % 3]);
      k.userData.f = Math.random();
      k.userData.x = (Math.random() - 0.5) * (secenek.genislik || 2.4);
      k.userData.z = (Math.random() - 0.5) * 1.2;
      kalpler.push(k);
      g.add(k);
    }
    g.userData.guncelle = (t) => kalpler.forEach((k) => {
      const f = (t * 0.18 + k.userData.f) % 1;
      k.position.set(k.userData.x + Math.sin(t * 2 + k.userData.f * 9) * 0.12, 0.4 + f * 2, k.userData.z);
      k.scale.setScalar(Math.sin(f * Math.PI) * 0.1 + 0.001);
      k.rotation.y = Math.sin(t * 2 + k.userData.f * 5) * 0.6;
    });
  }
  if (ad === 'kayanYildizlar') {
    const yildizlar = [];
    for (let i = 0; i < (secenek.adet || 4); i++) {
      const y = yildiz(0.12, false);
      const iz = new THREE.Mesh(new THREE.ConeGeometry(0.06, 1.4, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff1a8, transparent: true, opacity: 0.45 }));
      iz.rotation.z = Math.PI / 2;
      iz.position.x = 0.75;
      y.add(iz);
      y.userData.f = i / (secenek.adet || 4);
      yildizlar.push(y);
      g.add(y);
    }
    g.userData.guncelle = (t) => yildizlar.forEach((y, i) => {
      const f = (t * 0.22 + y.userData.f) % 1;
      y.position.set(5 - f * 10, 5.5 - f * 2.5 + i * 0.4, -6 - i);
      y.rotation.z = -0.25;
      y.children[0].rotation.z = t * 4;
      y.visible = f < 0.85;
    });
  }
  if (ad === 'kelebekler') {
    [0xffb347, 0xb48cf2, 0x6fb7f2, 0xff7eb6].slice(0, secenek.adet || 3).forEach((r, i) => {
      const k = kelebek(r);
      Object.assign(k.userData, { x0: -1.5 + i * 1.5, y0: 1.3 + i * 0.2, z0: -0.5 });
      g.add(k);
    });
  }
  if (ad === 'parilti') {
    const adet = 60, p = new Float32Array(adet * 3);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(p, 3));
    const m = new THREE.PointsMaterial({ color: 0xffe9a0, size: 0.06, transparent: true, opacity: 0.9 });
    g.add(new THREE.Points(geo, m));
    const tohum = Array.from({ length: adet }, () => [Math.random() * 6.28, Math.random() * 2.5 + 0.3, Math.random()]);
    g.userData.guncelle = (t) => {
      tohum.forEach(([a, r, f], i) => p.set([Math.cos(a + t * 0.2) * r, ((f + t * 0.08) % 1) * 2.5, Math.sin(a + t * 0.2) * r * 0.6], i * 3));
      geo.attributes.position.needsUpdate = true;
      m.opacity = 0.6 + Math.sin(t * 3) * 0.3;
    };
  }
  if (ad === 'havadaKalp') {
    // Parmakla havaya çizilen gökkuşağı kalp
    const noktalar = kalpSekli().getSpacedPoints(120).map((v) => new THREE.Vector3(v.x * 0.35, v.y * 0.35, 0));
    const egri = new THREE.CatmullRomCurve3(noktalar, true);
    const geo = new THREE.TubeGeometry(egri, 200, 0.025, 8, true);
    const renkler = [];
    const c = new THREE.Color();
    for (let i = 0; i < geo.attributes.position.count; i++) {
      c.setHSL((i / geo.attributes.position.count) * 0.85, 0.85, 0.6);
      renkler.push(c.r, c.g, c.b);
    }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(renkler, 3));
    const tup = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true }));
    g.add(tup);
    const uc = yildiz(0.06, false);
    g.add(uc);
    const toplam = geo.index.count;
    g.userData.guncelle = (t) => {
      const f = Math.min(1, (t % 6) / 4);
      geo.setDrawRange(0, Math.floor((toplam * f) / 3) * 3);
      uc.position.copy(egri.getPointAt(f % 1));
      uc.rotation.z = t * 5;
    };
  }
  if (ad === 'nefes') {
    // Nefes balonu: büyür (nefes al) – küçülür (nefes ver)
    const halka = new THREE.Mesh(new THREE.SphereGeometry(0.5, 32, 16), new THREE.MeshBasicMaterial({ color: 0x9fd8ff, transparent: true, opacity: 0.22, depthWrite: false }));
    g.add(halka);
    const kanvas = document.createElement('canvas');
    kanvas.width = 512; kanvas.height = 128;
    const ctx = kanvas.getContext('2d');
    const doku = new THREE.CanvasTexture(kanvas);
    const etiket = new THREE.Sprite(new THREE.SpriteMaterial({ map: doku, transparent: true }));
    etiket.scale.set(1.2, 0.3, 1);
    etiket.position.y = 1.05;
    g.add(etiket);
    let son = '';
    g.userData.guncelle = (t) => {
      const f = (t % 8) / 8, al = f < 0.5;
      const o = al ? f * 2 : 1 - (f - 0.5) * 2;
      halka.scale.setScalar(0.7 + o * 0.8);
      const yazi = al ? 'Nefes al…' : 'Nefes ver…';
      if (yazi !== son) {
        son = yazi;
        ctx.clearRect(0, 0, 512, 128);
        ctx.font = '800 64px Nunito, sans-serif';
        ctx.textAlign = 'center';
        ctx.lineWidth = 10; ctx.strokeStyle = '#2b4a6b'; ctx.strokeText(yazi, 256, 86);
        ctx.fillStyle = '#ffffff'; ctx.fillText(yazi, 256, 86);
        doku.needsUpdate = true;
      }
    };
  }
  return g;
}

/** Yumuşak, yuvarlak çizgi film gölgesi */
let golgeDokusu;
export function yuvarlakGolge(r = 0.35) {
  if (!golgeDokusu) {
    const k = document.createElement('canvas');
    k.width = k.height = 64;
    const c = k.getContext('2d');
    const gr = c.createRadialGradient(32, 32, 0, 32, 32, 32);
    gr.addColorStop(0, 'rgba(40,30,20,.45)');
    gr.addColorStop(1, 'rgba(40,30,20,0)');
    c.fillStyle = gr;
    c.fillRect(0, 0, 64, 64);
    golgeDokusu = new THREE.CanvasTexture(k);
  }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(r * 2, r * 2), new THREE.MeshBasicMaterial({ map: golgeDokusu, transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2;
  m.position.y = 0.01;
  return m;
}

export const ESYALAR = { yildiz, kalp, gunes, ay, bulut, agac, ev, cicek, kelebek, masa, sandalye, sulamaKabi, saksi, kalem, gokkusagi, resimKagidi, lamba, yatak, tahta, pencere, hali, koltuk, kitaplik, duvarResmi, bitki, perde };
