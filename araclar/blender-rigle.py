# Meshy'den gelen (A-pozdaki) karakter GLB'sine otomatik iskelet ekler ve web için küçültür.
# Hareketler sitede (3d/sahne.js) kodla verilir; burada yalnız iskelet + ağırlıklar hazırlanır.
#
# Kullanım (Blender arka planda):
#   blender -b --python araclar/blender-rigle.py -- giris.glb cikis.glb [insan|yetiskin|yok] [doku_px]
#   insan    : iri başlı çizgi film çocuk (Yusufi, Özi)
#   yetiskin : gerçekçi oranlı yetişkin (anne) — boyun/kalça/diz daha yukarıda
#   yok      : yalnız küçült (ayıcık, yıldız…)
import bpy, bmesh, sys, math
from mathutils import Vector

arg = sys.argv[sys.argv.index('--') + 1:]
GIRIS, CIKIS = arg[0], arg[1]
TIP = arg[2] if len(arg) > 2 else 'insan'
DOKU = int(arg[3]) if len(arg) > 3 else 1024

bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.gltf(filepath=GIRIS)

# Tüm parçaları tek ağa birleştir, dönüşümleri uygula
meshler = [o for o in bpy.context.scene.objects if o.type == 'MESH']
bpy.ops.object.select_all(action='DESELECT')
for m in meshler:
    m.select_set(True)
bpy.context.view_layer.objects.active = meshler[0]
bpy.ops.object.parent_clear(type='CLEAR_KEEP_TRANSFORM')
if len(meshler) > 1:
    bpy.ops.object.join()
ag = bpy.context.view_layer.objects.active
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
for o in list(bpy.context.scene.objects):
    if o != ag:
        bpy.data.objects.remove(o, do_unlink=True)

# Ortala: ayaklar z=0, x/y merkez
vs = [v.co.copy() for v in ag.data.vertices]
minv = Vector((min(v.x for v in vs), min(v.y for v in vs), min(v.z for v in vs)))
maxv = Vector((max(v.x for v in vs), max(v.y for v in vs), max(v.z for v in vs)))
kay = Vector(((minv.x + maxv.x) / 2, (minv.y + maxv.y) / 2, minv.z))
for v in ag.data.vertices:
    v.co -= kay
vs = [v.co.copy() for v in ag.data.vertices]
H = maxv.z - minv.z
W = maxv.x - minv.x

# Dokuları küçült (mobil için)
for img in bpy.data.images:
    if img.size[0] > DOKU:
        img.scale(DOKU, DOKU)

# Vücut oranları: 'insan' = iri başlı çizgi film çocuk, 'yetiskin' = gerçekçi oranlı yetişkin (ör. anne)
ORAN = {
    # el: ellerin aranacağı yükseklik aralığı. Alt sınır 0.40: kabarık etek elden geniş olabilir (Özi),
    # daha aşağıda aranırsa "el" eteğin ucunda bulunur ve kol kalkınca etek de kalkar.
    'insan': dict(boyun=(0.50, 0.75), kalca=0.29, diz=0.14, el=(0.40, 0.75)),
    # Saç başın iki yanından omuza indiği için boyun aralığı dar tutulur (uzun saç en dar yeri yukarı kaydırır)
    'yetiskin': dict(boyun=(0.79, 0.85), kalca=0.50, diz=0.27, el=(0.30, 0.70)),
}.get(TIP)

if ORAN:
    # --- Yer işaretleri ---
    # Eller: en dış (|x| en büyük) noktalar, gövdenin orta yüksekliğinde
    orta = [v for v in vs if ORAN['el'][0] * H < v.z < ORAN['el'][1] * H]
    def el(isaret):
        yan = [v for v in orta if v.x * isaret > 0]
        uc = max(abs(v.x) for v in yan)
        sec = [v for v in yan if abs(v.x) > uc - 0.06 * W]
        return sum(sec, Vector()) / len(sec)
    elL, elR = el(1), el(-1)

    # Ayaklar: en alttaki noktalar, sola/sağa ayrılmış
    alt = [v for v in vs if v.z < 0.06 * H]
    def ayak(isaret):
        sec = [v for v in alt if v.x * isaret > 0] or alt
        return sum(sec, Vector()) / len(sec)
    ayL, ayR = ayak(1), ayak(-1)

    # Gövde genişliği profili: kolların başladığı (omuz) yüksekliği bul
    def genislik(z, pay=0.02 * H, xmax=None):
        sec = [abs(v.x) for v in vs if abs(v.z - z) < pay and (xmax is None or abs(v.x) < xmax)]
        return max(sec) if sec else 0
    # Boyun: baş ile gövde arasındaki en dar yer (oranlara göre aralıkta)
    b0, b1 = ORAN['boyun']
    adim = int(round((b1 - b0) / 0.01)) + 1
    boynZ = min((genislik(b0 * H + i * 0.01 * H, xmax=0.3 * W), b0 * H + i * 0.01 * H) for i in range(adim))[1]
    # El yüksekliğinin hemen üstünden boyna kadar kolun gövdeden ayrıldığı yer ≈ omuz
    omuzZ = boynZ - 0.05 * H
    omuzX = genislik(omuzZ - 0.03 * H, xmax=0.32 * W) * 0.75
    kalcaZ = ORAN['kalca'] * H
    bacakX = (abs(ayL.x) + abs(ayR.x)) / 2 * 0.9
    dizZ = ORAN['diz'] * H
    gY = 0.0  # gövde y merkezi

    # --- İskelet ---
    bpy.ops.object.armature_add(enter_editmode=True, location=(0, 0, 0))
    iskelet = bpy.context.object
    iskelet.name = 'Iskelet'
    ar = iskelet.data
    ar.name = 'Iskelet'
    eb = ar.edit_bones
    eb.remove(eb[0])

    def kemik(ad, bas, uc, ebeveyn=None, bagli=False):
        b = eb.new(ad)
        b.head = Vector(bas)
        b.tail = Vector(uc)
        b.roll = 0
        if ebeveyn:
            b.parent = eb[ebeveyn]
            b.use_connect = bagli
        return b

    kemik('kalca', (0, gY, kalcaZ), (0, gY, kalcaZ + 0.08 * H))
    kemik('omurga', (0, gY, kalcaZ + 0.08 * H), (0, gY, omuzZ - 0.06 * H), 'kalca', True)
    kemik('gogus', (0, gY, omuzZ - 0.06 * H), (0, gY, boynZ), 'omurga', True)
    kemik('bas', (0, gY, boynZ), (0, gY, H), 'gogus', True)
    for yan, isaret, elv, ayv in (('L', 1, elL, ayL), ('R', -1, elR, ayR)):
        omuz = Vector((isaret * omuzX, gY, omuzZ))
        dirsek = (omuz + elv) / 2 + Vector((0, 0.01 * H, 0))
        bilek = omuz + (elv - omuz) * 0.85
        kemik('omuz.' + yan, (isaret * 0.03 * W, gY, omuzZ), omuz, 'gogus')
        kemik('kol.' + yan, omuz, dirsek, 'omuz.' + yan, True)
        kemik('onkol.' + yan, dirsek, bilek, 'kol.' + yan, True)
        kemik('el.' + yan, bilek, elv + (elv - omuz).normalized() * 0.02 * H, 'onkol.' + yan, True)
        kalca = Vector((isaret * bacakX, gY, kalcaZ))
        diz = Vector((ayv.x, gY, dizZ))
        kemik('bacak.' + yan, kalca, diz, 'kalca')
        kemik('baldir.' + yan, diz, Vector((ayv.x, gY, 0.03 * H)), 'bacak.' + yan, True)
        kemik('ayak.' + yan, Vector((ayv.x, gY, 0.03 * H)), Vector((ayv.x, ayv.y - 0.06 * H, 0.01 * H)), 'baldir.' + yan, True)
    bpy.ops.object.mode_set(mode='OBJECT')

    # --- Ağırlıklar: her nokta en yakın iki kemiğe, uzaklığa göre ---
    kemikler = [(b.name, b.head_local.copy(), b.tail_local.copy()) for b in ar.bones if not b.name.startswith('omuz.')]
    gruplar = {ad: ag.vertex_groups.new(name=ad) for ad, _, _ in kemikler}
    for b in ar.bones:
        if b.name not in gruplar:
            gruplar[b.name] = ag.vertex_groups.new(name=b.name)

    def parca_uzaklik(p, a, b):
        ab = b - a
        t = max(0.0, min(1.0, (p - a).dot(ab) / max(ab.length_squared, 1e-9)))
        return (a + ab * t - p).length

    # Kuş uçuşu mesafe yetmez: A-pozda el kabarık eteğe çok yakındır ve etek ele bağlanırsa kol kalkınca
    # elbise de yırtılmış gibi yukarı çekilir. Bu yüzden mesafe yüzey üzerinden (kenarlar boyunca) ölçülür:
    # her kemik, kendisine en yakın ve "çekirdeğinde" duran noktalardan yayılır; etek ele ancak omuzdan
    # dolaşarak ulaşabildiği için gövde/bacak kemiklerine bağlanır.
    import heapq
    n = len(ag.data.vertices)
    komsu = [[] for _ in range(n)]
    for e in ag.data.edges:
        a, b = e.vertices
        d = (ag.data.vertices[a].co - ag.data.vertices[b].co).length
        komsu[a].append((b, d))
        komsu[b].append((a, d))
    konum = [v.co.copy() for v in ag.data.vertices]
    oklid = {ad: [parca_uzaklik(p, h, t) for p in konum] for ad, h, t in kemikler}
    en_yakin = [min(kemikler, key=lambda k: oklid[k[0]][i])[0] for i in range(n)]
    sinir = 0.45 * H
    yuzey = {}
    for ad, _, _ in kemikler:
        kendi = sorted(oklid[ad][i] for i in range(n) if en_yakin[i] == ad)
        if not kendi:
            yuzey[ad] = {}
            continue
        # Çekirdek: bu kemiğe en yakın noktaların daha yakın yarısı (uzuvun kendisi, yanındaki etek değil)
        cekirdek_r = kendi[len(kendi) // 2] * 1.2
        uzak = {}
        yigin = []
        for i in range(n):
            if en_yakin[i] == ad and oklid[ad][i] <= cekirdek_r:
                uzak[i] = oklid[ad][i]
                yigin.append((uzak[i], i))
        heapq.heapify(yigin)
        while yigin:
            d, i = heapq.heappop(yigin)
            if d > uzak.get(i, 1e9) or d > sinir:
                continue
            for j, w in komsu[i]:
                nd = d + w
                if nd < uzak.get(j, 1e9):
                    uzak[j] = nd
                    heapq.heappush(yigin, (nd, j))
        yuzey[ad] = uzak

    for v in ag.data.vertices:
        i = v.index
        if v.co.z > boynZ + 0.02 * H:
            gruplar['bas'].add([i], 1.0, 'REPLACE')
            continue
        uz = sorted((yuzey[ad][i], ad) for ad, _, _ in kemikler if i in yuzey[ad])[:3]
        if not uz:  # kopuk küçük parçalar: eski yöntem
            uz = sorted((oklid[ad][i], ad) for ad, _, _ in kemikler)[:3]
        agirlik = [(1.0 / (d ** 4 + 1e-6), ad) for d, ad in uz]
        top = sum(a for a, _ in agirlik)
        for a, ad in agirlik:
            if a / top > 0.05:
                gruplar[ad].add([i], a / top, 'REPLACE')

    ag.parent = iskelet
    mod = ag.modifiers.new('Iskelet', 'ARMATURE')
    mod.object = iskelet

bpy.ops.object.select_all(action='SELECT')
bpy.ops.export_scene.gltf(
    filepath=CIKIS, export_format='GLB', use_selection=False,
    export_image_format='JPEG', export_jpeg_quality=85,
    export_animations=False, export_skins=True, export_yup=True,
)
print('BITTI', CIKIS, 'H=%.3f' % H)
open(CIKIS + '.ok', 'w').write('ok')
