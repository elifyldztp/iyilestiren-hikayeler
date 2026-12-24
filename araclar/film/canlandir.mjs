// Hikâye resimlerini hareketlendirip sesle birleştirir (çizgi film denemesi). Tamamen bu bilgisayarda çalışır, ücretsizdir.
// Önce: node araclar/film/derinlik.mjs <hikaye-id> <çalışma-klasörü>
// Film: node araclar/film/canlandir.mjs <hikaye-id> <çalışma-klasörü> <çıktı.mp4> [--sayfa 3,4]
// Kare: node araclar/film/canlandir.mjs <hikaye-id> <çalışma-klasörü> <çıktı.jpg> --kare 3@1,3@7.5,8@15   (kontrol tablosu)
import { spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import fs from 'node:fs';
import path from 'node:path';
import { Worker, isMainThread, workerData, parentPort } from 'node:worker_threads';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { FF, KOK, hikaye } from '../ses/ortak.mjs';

const G = 1280, Y = 720, FPS = 24, ON = 0.5, ART = 0.7, IZ = 8; // çıktı boyu, kare hızı, sesten önce/sonra pay, ızgara aralığı
const yum = (x, a, b) => { x = Math.max(0, Math.min(1, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
const kis = (x, a, b) => (x < a ? a : x > b ? b : x);
const rast = (n) => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const dalgali = (t, f) => Math.sin(t * 2.1 + f) * 0.5 + Math.sin(t * 3.7 + f * 1.7) * 0.3 + Math.sin(t * 7.3 + f * 2.3) * 0.2;

async function sahneHazirla(id, klasor, no) {
  const s = hikaye(id).sayfalar[no];
  const ayar = (await import(`./sahneler/${id}.mjs`)).default.sayfalar[no];
  const { data: ham, info } = await sharp(path.join(KOK, s.resim)).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height;
  const temel = Uint8ClampedArray.from(ham);
  const derin = await sharp(path.join(klasor, `d${no}.png`)).resize(W, H, { fit: 'fill' }).greyscale().raw().toBuffer();
  const derinYum = await sharp(derin, { raw: { width: W, height: H, channels: 1 } }).dilate(5).blur(9).greyscale().raw().toBuffer();
  // "disla": derinliği duvara yakın çıkan ama gölge olmayan yerler (ör. saç tutamı) öne alınır
  for (const [cx, cy, rx, ry] of ayar.disla || []) for (let y = Math.floor(cy - ry); y < cy + ry; y++) for (let x = Math.floor(cx - rx); x < cx + rx; x++) if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 1) derin[y * W + x] = 255;
  // Parlayan ampuller: çok parlak ve sıcak renkli noktalar
  const amp = Buffer.alloc(W * H);
  for (let i = 0; i < W * H; i++) { const r = ham[i * 3], g = ham[i * 3 + 1], b = ham[i * 3 + 2]; if (r > 248 && g > 215 && b < 225 && derin[i] < 200) amp[i] = 255; }
  const genisAmp = await sharp(amp, { raw: { width: W, height: H, channels: 1 } }).blur(24).greyscale().raw().toBuffer();
  for (let i = 0; i < W * H; i++) if (genisAmp[i] > 34) amp[i] = 0; // geniş parlak alanlar (duvar, fener camı) ampul değildir
  const ampul = await sharp(amp, { raw: { width: W, height: H, channels: 1 } }).blur(7).greyscale().raw().toBuffer();

  // Gölgeleri duvardan ayır: gölgeli yerler çevredeki duvar rengiyle doldurulur, gölge ayrı bir karartma katmanı olur
  const golgeler = [];
  for (const g of ayar.golge || []) {
    const Q = 4, x0 = Math.max(0, Math.floor((g.c[0] - g.r[0]) / Q)), y0 = Math.max(0, Math.floor((g.c[1] - g.r[1]) / Q));
    const gw = Math.min(Math.floor(W / Q) - x0, Math.ceil(2 * g.r[0] / Q)), gh = Math.min(Math.floor(H / Q) - y0, Math.ceil(2 * g.r[1] / Q));
    const n = gw * gh, P = [new Float32Array(n), new Float32Array(n), new Float32Array(n)], L = new Float32Array(n), arka = new Uint8Array(n);
    for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) {
      const i = y * gw + x, k = ((y0 + y) * Q + 2) * W + (x0 + x) * Q + 2;
      for (let c = 0; c < 3; c++) P[c][i] = (ham[k * 3 + c] + ham[(k + 1) * 3 + c] + ham[(k + W) * 3 + c] + ham[(k + W + 1) * 3 + c]) / 4;
      L[i] = 0.3 * P[0][i] + 0.59 * P[1][i] + 0.11 * P[2][i];
      arka[i] = derin[k] / 255 < (g.on[0] + g.on[1]) / 2 ? 1 : 0;
    }
    // Yerel duvar parlaklığı: yakın çevredeki parlak duvar noktalarının ortalaması
    const maske = new Uint8Array(n), R = 26;
    for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) {
      const i = y * gw + x; if (!arka[i]) continue;
      const v = [];
      for (let yy = Math.max(0, y - R); yy < Math.min(gh, y + R); yy += 3) for (let xx = Math.max(0, x - R); xx < Math.min(gw, x + R); xx += 3) if (arka[yy * gw + xx]) v.push(L[yy * gw + xx]);
      v.sort((a, b) => a - b);
      if (L[i] < v[Math.floor(v.length * 0.8)] * (g.esik || 0.9)) maske[i] = 1;
    }
    // Kırıntıları at: yalnızca yeterince büyük lekeler gölgedir
    const et = new Int32Array(n), boy = [0];
    for (let s0 = 0; s0 < n; s0++) if (maske[s0] && !et[s0]) { const no2 = boy.length, yg = [s0]; et[s0] = no2; let say = 0; while (yg.length) { const i = yg.pop(); say++; const x = i % gw; for (const j of [x > 0 ? i - 1 : -1, x < gw - 1 ? i + 1 : -1, i - gw, i + gw]) if (j >= 0 && j < n && maske[j] && !et[j]) { et[j] = no2; yg.push(j); } } boy.push(say); }
    const enb = Math.max(...boy); for (let i = 0; i < n; i++) if (maske[i] && boy[et[i]] < enb * (g.enaz ?? 0.02)) maske[i] = 0;
    const genis = maske.slice();
    for (let y = 2; y < gh - 2; y++) for (let x = 2; x < gw - 2; x++) if (!genis[y * gw + x] && arka[y * gw + x]) { let v = 0; for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) v |= maske[(y + a) * gw + x + b]; if (v) genis[y * gw + x] = 1; }
    const temiz = P.map((p) => Float32Array.from(p));
    // Boşluğu kenarlardan içeri doldur (ortalamayla yayılma)
    for (const T of temiz) {
      let ort = 0, say = 0; for (let i = 0; i < n; i++) if (arka[i] && !genis[i]) { ort += T[i]; say++; }
      ort /= say || 1; for (let i = 0; i < n; i++) if (genis[i]) T[i] = ort;
      for (let it = 0; it < 900; it++) for (let y = 0; y < gh; y++) for (let x = (y + it) & 1; x < gw; x += 2) {
        const i = y * gw + x; if (!genis[i]) continue;
        let t = 0, m = 0;
        if (x > 0 && (arka[i - 1])) { t += T[i - 1]; m++; } if (x < gw - 1 && (arka[i + 1])) { t += T[i + 1]; m++; }
        if (y > 0 && (arka[i - gw])) { t += T[i - gw]; m++; } if (y < gh - 1 && (arka[i + gw])) { t += T[i + gw]; m++; }
        if (m) T[i] += 1.0 * (t / m - T[i]);
      }
    }
    const oran = new Float32Array(n).fill(1);
    for (let i = 0; i < n; i++) if (genis[i]) oran[i] = kis(L[i] / (0.3 * temiz[0][i] + 0.59 * temiz[1][i] + 0.11 * temiz[2][i]), 0.3, 1);
    // Alanın kenarlarında etki yumuşakça biter; gölgenin gerçek renk tonu kanal kanal ölçülür
    const tuy = (x, y) => yum(Math.min(x, gw - 1 - x) , 0, x0 && x0 + gw < W / Q - 1 ? 10 : 6) * (y0 ? yum(y, 0, 10) : 1) * yum(gh - 1 - y, 0, 10);
    const us = [0, 0, 0]; let ul = 0; for (let i = 0; i < n; i++) if (maske[i] && oran[i] < 0.85) { ul += Math.log(oran[i]); for (let c = 0; c < 3; c++) us[c] += Math.log(kis(P[c][i] / temiz[c][i], 0.2, 1)); }
    for (let c = 0; c < 3; c++) us[c] = ul ? kis(us[c] / ul, 0.6, 1.6) : 1;
    const TUY = new Float32Array(n); for (let i = 0; i < n; i++) { TUY[i] = tuy(i % gw, (i / gw) | 0); oran[i] = 1 - (1 - oran[i]) * TUY[i]; }
    const al = (A, x, y, dis) => { // çift doğrusal örnek
      x = (x - 2.5) / Q - x0; y = (y - 2.5) / Q - y0;
      if (dis !== undefined && (x < 0 || y < 0 || x >= gw - 1 || y >= gh - 1)) return dis;
      x = kis(x, 0, gw - 1.001); y = kis(y, 0, gh - 1.001);
      const a = x | 0, b = y | 0, u = x - a, v = y - b, i = b * gw + a;
      return (A[i] * (1 - u) + A[i + 1] * u) * (1 - v) + (A[i + gw] * (1 - u) + A[i + gw + 1] * u) * v;
    };
    const GM = Float32Array.from(genis);
    for (let y = y0 * Q; y < (y0 + gh) * Q; y++) for (let x = x0 * Q; x < (x0 + gw) * Q; x++) {
      const k = y * W + x, m = Math.min(1, al(GM, x, y) * 1.6) * al(TUY, x, y) * (1 - yum(derin[k] / 255, g.on[0], g.on[1])); if (m <= 0) continue;
      const o = Math.max(0.3, al(oran, x, y)); // dokuyu koru: gölgeyi oranla aydınlat, düz dolguyla karıştır
      for (let c = 0; c < 3; c++) { const d = al(temiz[c], x, y), e = Math.min(255, ham[k * 3 + c] / o); temel[k * 3 + c] = ham[k * 3 + c] * (1 - m) + (d * 0.75 + e * 0.25) * m; }
    }
    golgeler.push({ ...g, us, oran: (x, y) => al(oran, x, y, 1), kutu: [x0 * Q, y0 * Q, (x0 + gw) * Q, (y0 + gh) * Q] });
  }
  return { s, ayar, W, H, temel, derin, derinYum, ampul, golgeler, is: Uint8ClampedArray.from(temel) };
}

function zarf(ses) { // sesin kare kare yüksekliği (ağız için)
  const r = spawnSync(FF, ['-v', 'error', '-i', ses, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], { maxBuffer: 1e9 });
  const x = new Float32Array(r.stdout.buffer.slice(r.stdout.byteOffset, r.stdout.byteOffset + r.stdout.length));
  const a = 16000 / FPS, z = [];
  for (let i = 0; i * a < x.length; i++) { let e = 0, n = 0; for (let j = Math.floor(i * a); j < Math.min(x.length, (i + 1) * a); j++) { e += x[j] * x[j]; n++; } z.push(Math.sqrt(e / (n || 1))); }
  return z;
}

function cizici(S0, no) {
  const { ayar, W, H, temel, derin, derinYum, ampul, golgeler, is } = S0;
  const z = zarf(path.join(KOK, S0.s.ses)), sure = S0.s.sesSure;
  const pay = 10;
  const yamalar = []; // her karede geri alınacak dikdörtgenler

  const kamera = (t) => {
    const k = ayar.kamera; let i = 0; while (i < k.length - 2 && t > k[i + 1][0]) i++;
    const a = k[i], b = k[i + 1], u = yum(t, a[0], b[0]);
    const zum = a[3] * Math.pow(b[3] / a[3], u), gw = W / zum, gh = gw * Y / G;
    return { x: kis(a[1] + (b[1] - a[1]) * u + 3 * Math.sin(t * 0.6), gw / 2 + pay, W - gw / 2 - pay), y: kis(a[2] + (b[2] - a[2]) * u + 2 * Math.sin(t * 0.45 + 1), gh / 2 + pay, H - gh / 2 - pay), gw, gh, o: gw / G };
  };
  const kirpma = (t, kisi) => { // 2,5-5 saniyede bir göz kırpma; 0 açık, 1 kapalı
    let b = 0.9 + rast(no * 13 + kisi * 7) * 1.8, n = 0;
    while (b < t + 1) { const d = t - b; if (d >= 0 && d < 0.27) return d < 0.07 ? d / 0.07 : d < 0.15 ? 1 : 1 - (d - 0.15) / 0.12; b += 2.5 + rast(no * 31 + kisi * 17 + ++n) * 2.5; }
    return 0;
  };
  const kaydet = (x0, y0, x1, y1) => { x0 = Math.max(0, Math.floor(x0)); y0 = Math.max(0, Math.floor(y0)); x1 = Math.min(W, Math.ceil(x1)); y1 = Math.min(H, Math.ceil(y1)); yamalar.push([x0, y0, x1, y1]); return [x0, y0, x1, y1]; };
  const pik = (x, y, c) => { x = kis(x, 0, W - 1.001); y = kis(y, 0, H - 1.001); const a = x | 0, b = y | 0, u = x - a, v = y - b, i = (b * W + a) * 3 + c; return (temel[i] * (1 - u) + temel[i + 3] * u) * (1 - v) + (temel[i + W * 3] * (1 - u) + temel[i + W * 3 + 3] * u) * v; };

  function gozKapa([cx, cy, rx, ry], k) {
    const RX = rx * 1.1, RY = ry * 1.12, [x0, y0, x1, y1] = kaydet(cx - RX - 2, cy - RY - 2, cx + RX + 2, cy + RY + 2);
    const kal = Math.max(1.1, rx * 0.085);
    for (let x = x0; x < x1; x++) {
      const u = (x + 0.5 - cx) / RX; if (Math.abs(u) >= 1) continue;
      const yay = Math.sqrt(1 - u * u), ust = cy - RY * yay, alt = cy + RY * yay;
      const kapak = ust + (cy + RY * 0.62 * yay - ust) * k; // göz kapağının alt kenarı
      const ten = [0, 1, 2].map((c) => { let a = 0, b = 0; for (let j = -3; j <= 3; j++) { a += pik(x + j * 1.5, cy - RY * (0.35 + 0.8 * yay) - 1, c); b += pik(x + j * 1.5, cy + RY * (0.35 + 0.8 * yay) + 1, c); } return [a / 7, b / 7]; });
      for (let y = y0; y < y1; y++) {
        const yy = y + 0.5; if (yy < ust - 1 || yy > alt + 1) continue;
        const kenar = kis(yy - ust + 0.5, 0, 1) * kis(alt - yy + 0.5, 0, 1) * kis((1 - Math.abs(u)) * RX / 1.5, 0, 1);
        const ort = kis(kapak - yy + 0.5, 0, 1), dolgu = Math.max(ort, yum(k, 0.8, 1)) * kenar;
        const w = kis((yy - ust) / (alt - ust), 0, 1), i = (y * W + x) * 3;
        const cizgi = kis(1.2 - Math.abs(yy - kapak) / (kal * (0.45 + 0.75 * yay)), 0, 1) * yum(k, 0, 0.3) * kis((1 - Math.abs(u)) * 7, 0, 1);
        const golge = 1 - 0.1 * yum(yy, kapak - ry * 0.7, kapak) * ort;
        for (let c = 0; c < 3; c++) { let r = is[i + c] * (1 - dolgu) + (ten[c][0] * (1 - w) + ten[c][1] * w) * golge * dolgu; is[i + c] = r * (1 - cizgi) + [58, 32, 24][c] * cizgi; }
      }
    }
  }
  function agizOynat([cx, ust, alt, rx], k) { // k<0 kapanır, k>0 açılır: üst dudak sabit, çene birlikte hareket eder
    const h = alt - ust, d = k * h, cene = h * 2.6, [x0, y0, x1, y1] = kaydet(cx - rx * 1.7, ust - 2, cx + rx * 1.7, alt + cene);
    for (let x = x0; x < x1; x++) {
      const u = Math.abs((x - cx) / (rx * 1.7)), w = 1 - yum(u, 0.3, 1), dd = d * w; if (Math.abs(dd) < 0.05) continue;
      for (let y = y0; y < y1; y++) {
        let ky; // çıktıdaki y'nin kaynaktaki karşılığı
        if (y <= ust) continue; const b = alt + dd;
        if (y < b) ky = ust + (y - ust) * h / (h + dd); else ky = alt + (y - b) * cene / (cene - dd);
        const i = (y * W + x) * 3; for (let c = 0; c < 3; c++) is[i + c] = pik(x, ky, c);
      }
    }
  }

  const NX = G / IZ + 1, NY = Y / IZ + 1, gx = new Float32Array(NX * NY), gy = new Float32Array(NX * NY), kr = [0, 1, 2].map(() => new Float32Array(NX * NY)), ek = new Float32Array(NX * NY);
  const elips = (x, y, c, r, ic = 0.75) => { const u = (x - c[0]) / r[0], v = (y - c[1]) / r[1], d = Math.sqrt(u * u + v * v); return d >= 1.35 ? 0 : 1 - yum(d, ic, 1.35); };
  const cikti = Buffer.allocUnsafe(G * Y * 3), kar = [1, 1, 1];

  return function kare(f) {
    const t = f / FPS - ON, D = Math.ceil((ON + sure + ART) * FPS);
    for (const [a, b, c, d] of yamalar.splice(0)) for (let y = b; y < d; y++) is.set(temel.subarray((y * W + a) * 3, (y * W + c) * 3), (y * W + a) * 3);

    // 1) Yüzler
    const hareket = [];
    ayar.cocuklar.forEach((c, n) => {
      const guc = c.sakin || 1; let gul = 0, ses = 0;
      for (const [a, b] of c.gul || []) gul = Math.max(gul, yum(t, a, a + 0.4) * (1 - yum(t, b - 0.6, b)));
      for (const [a, b] of c.konus || []) if (t > a && t < b) { const i = Math.round(t * FPS); ses = ((z[i - 1] || 0) + 2 * (z[i] || 0) + (z[i + 1] || 0)) / 4; }
      const konusuyor = (c.konus || []).some(([a, b]) => t > a - 0.15 && t < b + 0.15);
      if (c.agiz) {
        const k = konusuyor ? kis(-0.72 + ses * 7.5, -0.72, 0.3) : gul ? gul * 0.22 * Math.sin(t * 13 + n) : 0.1 * Math.sin(t * 0.9 + n * 2) - 0.08;
        agizOynat(c.agiz, k);
      }
      const k = c.goz.length ? kirpma(t, n) : 0; if (k > 0.02) c.goz.forEach((g) => gozKapa(g, k));
      const f0 = n * 2.4 + no;
      hareket.push({
        c: c.bas, pivot: [c.bas[0], c.bas[1] + c.bas[3] * 1.0],
        don: guc * (0.022 * Math.sin(t * 0.95 + f0) + 0.012 * Math.sin(t * 1.9 + f0 * 2)) + (konusuyor ? 0.02 * Math.sin(t * 2.7) : 0) + gul * 0.03 * Math.sin(t * 6 + n),
        dy: 1.6 * Math.sin(t * 1.7 + f0) + gul * -3.5 * Math.abs(Math.sin(t * 6.5 + n)) + (konusuyor ? 2 * Math.sin(t * 3.4) : 0), dx: guc * 2 * Math.sin(t * 0.7 + f0),
      });
    });

    // 2) Izgara: her düğüm için kaynak noktası ve ışık
    const cam = kamera(t), px = 15 * Math.sin((t / sure - 0.5) * 2.2) , py = 4 * Math.sin(t * 0.5);
    const gece = ayar.gece ? ayar.gece(t) : 0, ton = ayar.ton ? ayar.ton(t) : [1, 1, 1];
    const kararma = yum(f, 0, 9) * (1 - yum(f, D - 10, D - 1));
    const titre = (ayar.isik || []).map((l, i) => l[3] * dalgali(t * 1.6, i * 3 + no));
    const bolgeler = (ayar.bolge || []).map((b) => ({ ...b, a: b.don(t) }));
    for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) {
      const n = j * NX + i; let x = cam.x - cam.gw / 2 + i * IZ * cam.o, y = cam.y - cam.gh / 2 + j * IZ * cam.o;
      const di = kis(Math.round(y), 0, H - 1) * W + kis(Math.round(x), 0, W - 1), d = derinYum[di] / 255 - 0.45;
      const kenar = Math.min(1, Math.min(x, W - x, y, H - y) / 40); // resim kenarında kayma azalır
      let sx = d * px * Math.max(0, kenar), sy = d * py * Math.max(0, kenar);
      for (const m of hareket) {
        const w = elips(x, y, m.c, [m.c[2], m.c[3]], 0.95); if (w) { const a = m.don; sx += w * (m.dx - (y - m.pivot[1]) * a); sy += w * (m.dy + (x - m.pivot[0]) * a); }
        const g = elips(x, y, [m.c[0], m.c[1] + m.c[3] * 1.9], [m.c[2] * 0.9, m.c[3] * 0.9], 0.2); if (g) sy += g * m.dy * 0.7;
      }
      for (const b of bolgeler) { const w = elips(x, y, b.c, b.r, 0.8); if (w) { sx -= w * (y - b.pivot[1]) * b.a; sy += w * (x - b.pivot[0]) * b.a; } }
      for (const p of ayar.perde || []) { const w = elips(x, y, [p[0], p[1]], [p[2], p[3]], 0.2); if (w) sx += w * p[4] * Math.sin(t * 1.1 + y * 0.012 + p[0]); }
      for (const p of ayar.yaprak || []) { const w = elips(x, y, [p[0], p[1]], [p[2], p[3]], 0.6) * (1 - yum(derin[di] / 255, 0.75, 0.9)); if (w) { sx += w * p[4] * Math.sin(t * 1.9 + x * 0.021 + y * 0.013) * Math.sin(t * 0.7 + x * 0.006); sy += w * p[4] * 0.6 * Math.sin(t * 2.3 + x * 0.027 - y * 0.017); } }
      if (ayar.dalga) { const q = ayar.dalga, w = elips(x, y, q.c, q.r, 0.4); if (w) sx += w * q.guc(t) * Math.sin(t * 2.4) * Math.max(0, 1 - y / 420); }
      gx[n] = x - sx; gy[n] = y - sy;
      let r = ton[0], g = ton[1], b = ton[2];
      (ayar.isik || []).forEach((l, k) => { const e = Math.exp(-((x - l[0]) ** 2 + (y - l[1]) ** 2) / (l[2] * l[2])) * titre[k]; r += e; g += e * 0.82; b += e * 0.4; });
      if (gece > 0) {
        const e = Math.exp(-((x - ayar.geceIsik[0]) ** 2 + (y - ayar.geceIsik[1]) ** 2) / (ayar.geceIsik[2] ** 2)), k = gece * (1 - e * (gece < 0.9 ? 0.85 : 0.25 * (1 - gece) * 10));
        r *= 1 - 0.66 * k; g *= 1 - 0.56 * k; b *= 1 - 0.32 * k;
      }
      const ux = i / (NX - 1) - 0.5, uy = j / (NY - 1) - 0.5, vin = (1 - 0.55 * yum(ux * ux + uy * uy, 0.18, 0.55)) * kararma;
      kr[0][n] = r * vin; kr[1][n] = g * vin; kr[2][n] = b * vin;
      ek[n] = ampul[di] * 0.6 * Math.max(-0.1, dalgali(t * 1.3, Math.floor(x / 45) * 1.9 + Math.floor(y / 45) * 2.7)) * vin;
    }

    const gol = golgeler.map((g) => ({ g, op: g.opak ? g.opak(t) : 1, a: g.don ? g.don(t) : 0, dx: g.dx ? g.dx(t) : 0, dy: g.dy ? g.dy(t) : 0, sx: g.sx ? g.sx(t) : 1, sy: g.sy ? g.sy(t) : 1 })).filter((q) => q.op > 0.003);
    // 3) Pikseller
    for (let j = 0; j < Y; j++) {
      const jj = (j / IZ) | 0, v = (j % IZ) / IZ;
      for (let i = 0; i < G; i++) {
        const ii = (i / IZ) | 0, u = (i % IZ) / IZ, n = jj * NX + ii, w0 = (1 - u) * (1 - v), w1 = u * (1 - v), w2 = (1 - u) * v, w3 = u * v;
        const it = (A) => A[n] * w0 + A[n + 1] * w1 + A[n + NX] * w2 + A[n + NX + 1] * w3;
        const x = kis(it(gx), 0, W - 1.001), y = kis(it(gy), 0, H - 1.001), a = x | 0, b = y | 0, fu = x - a, fv = y - b, p = (b * W + a) * 3, q = p + W * 3;
        const e = it(ek), o = (j * G + i) * 3; kar[0] = kar[1] = kar[2] = 1;
        for (const { g, op, a: ac, dx, dy, sx, sy } of gol) {
          let X = x - g.pivot[0] - dx, Yy = y - g.pivot[1] - dy; if (Math.abs(x - g.c[0]) > g.r[0] + 60 || Math.abs(y - g.c[1]) > g.r[1] + 60) continue;
          if (ac) { const q1 = X + Yy * ac; Yy -= X * ac; X = q1; }
          if (g.egim) { const c = Math.cos(g.egim), s = Math.sin(g.egim), q1 = (X * c + Yy * s) / sx, q2 = -X * s + Yy * c; X = q1 * c - q2 * s; Yy = q1 * s + q2 * c; } else X /= sx;
          Yy /= sy;
          if (g.dal) { X += g.dal * Math.sin(t0 * 2.2 + X * 0.03 + Yy * 0.02) * 0.6; Yy += g.dal * Math.sin(t0 * 1.7 + X * 0.025) * 0.5; }
          const ho = g.oran(X + g.pivot[0], Yy + g.pivot[1]); if (ho >= 0.999) continue;
          const on = 1 - yum(derin[((y + 0.5) | 0) * W + ((x + 0.5) | 0)] / 255, g.on[0], g.on[1]);
          for (let c = 0; c < 3; c++) kar[c] *= 1 - (1 - Math.pow(ho, g.us[c])) * op * on;
        }
        for (let c = 0; c < 3; c++) {
          const s = (is[p + c] * (1 - fu) + is[p + 3 + c] * fu) * (1 - fv) + (is[q + c] * (1 - fu) + is[q + 3 + c] * fu) * fv;
          const r = s * it(kr[c]) * kar[c] + e * (c === 0 ? 1 : c === 1 ? 0.8 : 0.4);
          cikti[o + c] = r < 0 ? 0 : r > 255 ? 255 : r;
        }
      }
    }

    // 4) Ateş böcekleri, toz, yıldız, düşen yaprak
    const nokta = (X, Yy, R, renk, g) => {
      const cx = (X - cam.x + cam.gw / 2) / cam.o, cy = (Yy - cam.y + cam.gh / 2) / cam.o, r = R / cam.o * 1.0, m = r * 3;
      for (let y = Math.max(0, Math.floor(cy - m)); y < Math.min(Y, cy + m); y++) for (let x = Math.max(0, Math.floor(cx - m)); x < Math.min(G, cx + m); x++) {
        const d2 = ((x - cx) ** 2 + (y - cy) ** 2) / (r * r), e = (Math.exp(-d2 * 3) + 0.35 * Math.exp(-d2 * 0.6)) * g * kararma, o = (y * G + x) * 3;
        for (let c = 0; c < 3; c++) cikti[o + c] = Math.min(255, cikti[o + c] + renk[c] * e);
      }
    };
    if (ayar.bocek) { const [a, b, c, d] = ayar.bocekAlan; for (let k = 0; k < ayar.bocek; k++) { const r = rast(k + no * 50), r2 = rast(k * 3 + 9), g = Math.max(0, Math.sin(t * (0.9 + r) + k * 2.2)); nokta(a + (c - a) * r + 45 * Math.sin(t * 0.5 + k) + 18 * Math.sin(t * 1.3 + k * 2), b + (d - b) * r2 + 30 * Math.sin(t * 0.7 + k * 1.7), 4 + 2.5 * r2, [255, 225, 110], g * 0.9); } }
    if (ayar.toz) for (let k = 0; k < ayar.toz; k++) { const r = rast(k + 5), r2 = rast(k * 7 + 1); nokta(180 + 1040 * r + 20 * Math.sin(t * 0.4 + k), ((r2 * 700 - t * (6 + 8 * r)) % 700 + 700) % 700 + 20, 1.8 + r, [255, 215, 140], 0.3 * (0.5 + 0.5 * Math.sin(t * 1.2 + k * 3)) * (1 - gece)); }
    if (ayar.yildiz) { const [a, b, c, d] = ayar.yildiz; for (let k = 0; k < 26; k++) { const X = a + (c - a) * rast(k + 70), Yy = b + (d - b) * rast(k * 5 + 71); const i = (Yy | 0) * W + (X | 0); if (derin[i] < 20) nokta(X, Yy, 2 + rast(k) * 1.5, [200, 220, 255], 0.75 * Math.max(0, Math.sin(t * (1 + rast(k + 4)) + k * 2))); } }
    for (let k = 0; k < (ayar.dusenYaprak || 0); k++) {
      const h = 38 + 20 * rast(k + 20), yy = 150 + ((t * h + rast(k + 30) * 500) % 520), xx = 180 + 480 * rast(k + 40) + 45 * Math.sin(t * 1.4 + k * 2) + (yy - 150) * 0.12, ac = Math.sin(t * 1.8 + k) * 1.2 + k;
      const cx = (xx - cam.x + cam.gw / 2) / cam.o, cy = (yy - cam.y + cam.gh / 2) / cam.o, L = 9 / cam.o, B = L * (0.25 + 0.2 * Math.abs(Math.sin(t * 2.3 + k))), gor = yum(yy, 150, 200) * (1 - yum(yy, 610, 668)) * kararma, C = Math.cos(ac), Q = Math.sin(ac);
      for (let y = Math.max(0, Math.floor(cy - L)); y < Math.min(Y, cy + L); y++) for (let x = Math.max(0, Math.floor(cx - L)); x < Math.min(G, cx + L); x++) {
        const u = ((x - cx) * C + (y - cy) * Q) / L, v2 = (-(x - cx) * Q + (y - cy) * C) / (B * (1 - u * u * 0.7)); if (u * u + v2 * v2 > 1.15) continue;
        const e = kis((1.15 - u * u - v2 * v2) * 4, 0, 1) * gor, o = (y * G + x) * 3, l = 0.75 + 0.35 * (v2 > 0 ? 1 : 0) - (Math.abs(v2) < 0.12 ? 0.2 : 0);
        for (let c = 0; c < 3; c++) cikti[o + c] = cikti[o + c] * (1 - e) + [112, 150, 60][c] * l * e;
      }
    }
    return cikti;
  };
}
let t0 = 0; // gölge dallarının kıpırtısı için o anki zaman

const kodla = (dosya) => spawn(FF, ['-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', `${G}x${Y}`, '-r', String(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '19', '-threads', '2', '-pix_fmt', 'yuv420p', dosya], { stdio: ['pipe', 'inherit', 'inherit'] });

if (!isMainThread) {
  const { id, klasor, isler, kareler } = workerData;
  if (kareler) {
    const S0 = await sahneHazirla(id, klasor, kareler[0].no), ciz = cizici(S0, kareler[0].no);
    for (const k of kareler) { t0 = k.t; const b = ciz(Math.round((k.t + ON) * FPS)); parentPort.postMessage({ sira: k.sira, png: await sharp(b, { raw: { width: G, height: Y, channels: 3 } }).jpeg({ quality: 90 }).toBuffer() }); }
  } else for (const { no, a, b, dosya } of isler) {
    const S0 = await sahneHazirla(id, klasor, no), ciz = cizici(S0, no), p = kodla(dosya);
    for (let f = a; f < b; f++) { t0 = f / FPS - ON; if (!p.stdin.write(Buffer.from(ciz(f)))) await once(p.stdin, 'drain'); }
    p.stdin.end(); await once(p, 'close'); parentPort.postMessage({ bitti: dosya });
  }
} else {
  const [, , id, klasor, cikti] = process.argv, opt = (a) => { const i = process.argv.indexOf(a); return i > 0 ? process.argv[i + 1] : null; };
  const h = hikaye(id), bu = fileURLToPath(import.meta.url);
  const isci = (veri, mesaj) => new Promise((ok, hata) => { const w = new Worker(bu, { workerData: { id, klasor, ...veri } }); w.on('message', mesaj); w.on('error', hata); w.on('exit', (c) => (c ? hata(new Error('işçi ' + c)) : ok())); });
  const havuz = async (gorevler, n) => { const k = [...gorevler]; await Promise.all(Array.from({ length: n }, async () => { while (k.length) await k.shift()(); })); };
  if (opt('--kare')) {
    const l = opt('--kare').split(',').map((x, sira) => { const [no, t] = x.split('@').map(Number); return { no, t, sira }; }), res = [];
    await havuz([...new Set(l.map((k) => k.no))].map((no) => () => isci({ kareler: l.filter((k) => k.no === no) }, (m) => { res[m.sira] = m.png; })), 5);
    const su = Math.min(3, l.length), g = 660, y = 371;
    await sharp({ create: { width: su * g, height: Math.ceil(l.length / su) * y, channels: 3, background: '#000' } })
      .composite(await Promise.all(res.map(async (b, i) => ({ input: await sharp(b).resize(g - 4, y - 4).toBuffer(), left: (i % su) * g, top: Math.floor(i / su) * y })))).jpeg({ quality: 88 }).toFile(cikti);
  } else {
    const sayfalar = opt('--sayfa') ? opt('--sayfa').split(',').map(Number) : h.sayfalar.map((_, i) => i);
    const parca = [], kare = (i) => Math.ceil((ON + h.sayfalar[i].sesSure + ART) * FPS);
    for (const no of sayfalar) { const D = kare(no), n = Math.ceil(D / 260); for (let k = 0; k < n; k++) parca.push({ no, a: Math.floor(D * k / n), b: Math.floor(D * (k + 1) / n), dosya: path.join(klasor, `p${String(no).padStart(2, '0')}-${k}.mp4`) }); }
    await havuz([...parca].sort((p, q) => (q.b - q.a) - (p.b - p.a)).map((p) => () => isci({ isler: [p] }, () => console.log(path.basename(p.dosya)))), 6);
    // Kapanış kartı
    const liste = parca.map((p) => p.dosya), ses = [], KS = 5;
    const son = !opt('--sayfa');
    if (son) {
      const [b, s, z] = (await import(`./sahneler/${id}.mjs`)).default.kapanis, sr = sharp(path.join(KOK, h.sayfalar[0].resim));
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${G}" height="${Y}" font-family="Segoe UI" text-anchor="middle" fill="#fff"><rect width="100%" height="100%" fill="#1a1440" fill-opacity=".62"/><text x="640" y="290" font-size="58" font-weight="700" fill="#ffd36b">${b}</text><text x="640" y="375" font-size="32">${s}</text><text x="640" y="430" font-size="25">${z}</text><text x="640" y="560" font-size="28" fill="#ffd36b">İyileştiren Hikayeler</text></svg>`;
      await sr.resize(G, Y, { fit: 'cover' }).blur(14).composite([{ input: Buffer.from(svg) }]).png().toFile(path.join(klasor, 'son.png'));
      const d = path.join(klasor, 'son.mp4');
      spawnSync(FF, ['-v', 'error', '-y', '-loop', '1', '-r', String(FPS), '-t', String(KS), '-i', path.join(klasor, 'son.png'), '-vf', `fade=t=in:d=0.6,fade=t=out:st=${KS - 0.9}:d=0.9`, '-c:v', 'libx264', '-crf', '19', '-pix_fmt', 'yuv420p', d]);
      liste.push(d);
    }
    fs.writeFileSync(path.join(klasor, 'liste.txt'), liste.map((d) => `file '${path.resolve(d).replace(/\\/g, '/')}'`).join('\n'));
    const f = [], gir = [];
    sayfalar.forEach((no, i) => { gir.push('-i', path.join(KOK, h.sayfalar[no].ses)); f.push(`[${i + 1}:a]aresample=44100,aformat=channel_layouts=mono,adelay=${ON * 1000},apad,atrim=0:${(kare(no) / FPS).toFixed(5)}[s${i}]`); ses.push(`[s${i}]`); });
    f.push(`${ses.join('')}concat=n=${ses.length}:v=0:a=1${son ? `,apad=pad_dur=${KS}` : ''}[ses]`);
    const r = spawnSync(FF, ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(klasor, 'liste.txt'), ...gir, '-filter_complex', f.join(';'), '-map', '0:v', '-map', '[ses]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', cikti], { encoding: 'utf8' });
    if (r.status) throw new Error(r.stderr);
    console.log('Hazır:', cikti, (fs.statSync(cikti).size / 1e6).toFixed(1) + ' MB');
  }
}
