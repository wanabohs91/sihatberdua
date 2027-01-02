// Logik makan: resepi, penapis, suka, salad, menu dan belanja. Tiada paparan di sini.
import * as D from './data.js';
import { BAHAN } from './bahan.js';
import m1 from './menu1.js';
import m2 from './menu2.js';
import m3 from './menu3.js';
import m4 from './menu4.js';
import m5 from './menu5.js';
import m6 from './menu6.js';
import m7 from './menu7.js';
import m8 from './menu8.js';
import m9 from './menu9.js';
import m10 from './menu10.js';
import m11 from './menu11.js';
import m12 from './menu12.js';
import m13 from './menu13.js';
import m14 from './menu14.js';
import m15 from './menu15.js';

export const slug = s => s.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
export const WAKTU = { S: 'Sarapan', T: 'Tengah hari', P: 'Petang', M: 'Malam', W: 'Weekend' };
export const PROTEIN = { ayam: 'Ayam', daging: 'Daging', kambing: 'Kambing', ikan: 'Ikan', seafood: 'Seafood', telur: 'Telur', tauhu: 'Tauhu/tempe', tanpa: 'Tanpa daging' };
export const NEGARA = ['Malaysia', 'Thai', 'Indonesia', 'Arab', 'Western', 'Chinese', 'Indian', 'Korea', 'Japan'];
export const NEGERI = ['Johor', 'Kedah', 'Kelantan', 'Melaka', 'Negeri Sembilan', 'Pahang', 'Perak', 'Perlis', 'Pulau Pinang', 'Sabah', 'Sarawak', 'Selangor', 'Terengganu', 'Wilayah Persekutuan'];
export const CARA = { grill: 'Grill', bakar: 'Bakar', goreng: 'Goreng', airfryer: 'Air fryer', oven: 'Oven', rebus: 'Rebus', kuah: 'Berkuah', steam: 'Steam', tumis: 'Tumis', mentah: 'Tanpa masak' };
export const KATEGORI = { lauk: 'Lauk', nasi: 'Nasi dan mi', pasta: 'Pasta dan burger', sayur: 'Sayur', sarapan: 'Sarapan', snek: 'Snek', salad: 'Salad', minuman: 'Minuman', sos: 'Sambal dan sos' };
export const TAMBAHAN = { tk: 'Tanpa karbo', k400: 'Bawah 400 kcal', rm10: 'Bawah RM10', cepat: '15 minit', protein: 'Tinggi protein', serat: 'Tinggi serat', tanpasantan: 'Tanpa santan', bekal: 'Bekal', prep: 'Meal prep', 1: 'Satu periuk', rc: 'Rice cooker', mw: 'Microwave', bbq: 'BBQ', nc: 'Nasi campur', sup: 'Sup', pm: 'Pencuci mulut kurang gula', sambal: 'Sambal', sejuk: 'Minuman sejuk' };
/** Hidangan utama tengah hari dan malam. Nasi dan pasta sudah lengkap, jadi nasi tidak ditambah lagi. */
export const UTAMA = ['lauk', 'nasi', 'pasta'];
// Sumber karbo utama. Tanpa karbo bermaksud tiada satu pun daripada ini.
const KARBO = /^(beras|nasi|bihun|mi kuning|soba|udon|kuetiau|suun|spageti|fettuccine|makaroni|penne|fusilli|lasagna|kulit popia|quinoa|barli|oat|tepung|serbuk roti|roti|tortilla|capati|adunan|ubi|jagung|dal|kacang (kuda|merah|hijau|pis)|edamame|gula|madu|kicap manis|sos (tomato|cili|BBQ|plum)|gochujang|kismis|air kelapa|agar-agar|serbuk (koko|Milo)|biji selasih|keladi|sagu|cincau|bijirin|emping|mi segera|coklat|sapuan hazelnut|marshmallow|biskut|kulit wantan|kaya$|sirap ros|aiskrim|koktel|laici|longan)/i;
export const tanpaKarbo = r => r.kat !== 'minuman' && r.bahan.every(([b]) => BAHAN[b] && !KARBO.test(b) && (BAHAN[b].kump !== 'B' || /^(limau|lemon|alpukat|asam boi)/.test(b)));
const LAUK = ['ayam', 'kambing', 'daging', 'ikan', 'seafood', 'telur'];

/** Bahan yang tidak halal. Resepi yang mengandunginya tidak diterima dari mana-mana sumber. */
const HARAM = /\b(babi|khinzir|pork|lard|bacon|ham|pancetta|prosciutto|chorizo|wain|wine|arak|alkohol|alcohol|mirin|sake|bir|beer|rum|brandy|vodka|whisky|whiskey|shaoxing|sherry|liqueur|cooking wine)\b/i;
export const haram = teks => { const m = String(teks).replace(/tanpa bacon|tiada (wain|mirin|sake|alkohol)[^.]*\.?|tanpa alkohol/gi, '').match(HARAM); return m ? m[0] : ''; };

/** Nilai satu hidangan. bahan: [[nama, jumlah, unit?]] untuk `orang` orang. */
export function nilai(bahan, orang = 2) {
  let kal = 0, prot = 0, rm = 0;
  for (const [n, j] of bahan) { const b = BAHAN[n]; if (!b) continue; const g = j * b.g; kal += g * b.kal / 100; prot += g * b.prot / 100; rm += g * b.rm / 1000; }
  return { kal: Math.round(kal / orang / 5) * 5, prot: Math.round(prot / orang), kos: Math.round(rm * 10) / 10 };
}
const tanda = bahan => new Set(bahan.flatMap(([n]) => BAHAN[n]?.tanda || []));

/** Bahan yang apps tidak kenal tetapi biasanya perlu logo halal. */
const RISIKO = /gelatin|keju|cheese|sosej|nugget|bebola|burger|daging proses|salami|pepperoni|miso|gochujang|balsamic|worcestershire|marshmallow|\bsos\b|kiub|stok|perisa/i;
export function lengkap(r) {
  const n = nilai(r.bahan, r.orang), t = tanda(r.bahan), tag = new Set(r.tag);
  const x = { ...r, kal: r.kal || n.kal, prot: r.prot || n.prot, kos: r.kos || n.kos, semak: r.bahan.filter(([b]) => BAHAN[b] ? BAHAN[b].tanda.includes('!') : RISIKO.test(b)).map(([b]) => b),
    alahan: ['telur', 'susu', 'kacang', 'gluten', 'soya', 'udang', 'ikan', 'bijan'].filter(a => t.has(a)), baik: [['Ca', 'kalsium'], ['Fe', 'zat besi'], ['Om', 'omega-3']].filter(([k]) => t.has(k)).map(a => a[1]) };
  if (x.kos * 2 / x.orang < 10) tag.add('rm10');
  if (x.minit <= 15) tag.add('cepat');
  if (tanpaKarbo(x)) tag.add('tk');
  if (x.kal <= 400) tag.add('k400');
  if (x.prot >= 25) tag.add('protein');
  const serat = r.bahan.reduce((a, [b, j]) => a + (BAHAN[b]?.tanda.includes('Sr') ? j * BAHAN[b].g : 0), 0) / r.orang;
  if (serat >= 120) tag.add('serat');
  if (!r.bahan.some(([b]) => /santan/i.test(b))) tag.add('tanpasantan');
  return { ...x, tag: [...tag] };
}

export const pecahBahan = x => { const i = x.lastIndexOf(' '); return [x.slice(0, i), +x.slice(i + 1)]; };
/** Koleksi: [nama, nota, ikon, resepi lama yang sepadan]. Resepi baharu ditanda @kunci dalam fail menu. */
export const KOLEKSI = {
  ka: ['Resepi KA', 'Ilham menu Khairul Aming, versi lebih ringan', 'pinggan', () => false],
  telur: ['Telur lebih 100 cara', 'Rebus, kukus, dadar dan lain-lain', 'pinggan', r => (r.protein === 'telur' || /\btelur|omelet|frittata|shakshuka|gyeran|menemen/i.test(r.nama)) && r.bahan.some(([b]) => /^telur(?! ikan)|^kuning telur/.test(b))],
  kuih: ['Kuih tradisional', 'Kurang gula', 'epal', r => /^(kuih|onde|lepat|cucur|pulut kukus)/i.test(r.nama)], roti: ['Roti buatan sendiri', 'Oven dan kuali', 'simpan', r => /^(roti (canai|jala)|capati)/i.test(r.nama)], kek: ['Kek kukus', 'Tanpa oven', 'bintang', () => false], bakiroti: ['Guna baki roti', 'Jangan buang roti semalam', 'troli', r => /^(french toast|bruschetta|roti bakar bawang)/i.test(r.nama)],
  tawar: ['Ikan air tawar', 'Patin, keli, tilapia, haruan, baung', 'titis', r => r.bahan.some(([b]) => /ikan (patin|keli|tilapia)/.test(b))], sup: ['Sup', 'Lihat juga Sup seminggu', 'mangkuk', r => r.tag.includes('sup')], ulam: ['Ulam dan pencicah', 'Kerabu, air asam dan sambal', 'daun', r => /ulam|^kerabu|cicah/i.test(r.nama)], acar: ['Acar dan jeruk', 'Kurang gula', 'botol', r => /^(acar|jeruk|ikan acar)/i.test(r.nama)],
  sate: ['Sate', 'Ayam, daging, ikan, udang dan tempe', 'kilat', r => /\b(sate|satay)\b/i.test(r.nama)], lambuk: ['Bubur lambuk', 'Untuk ramai atau keluarga', 'periuk', r => /lambuk/i.test(r.nama)], raya: ['Lemang, rendang dan raya', 'Kurang santan dan lemak', 'matahari', r => /rendang|lemang|ketupat|lontong|serunding/i.test(r.nama)], steamboat: ['Steamboat di rumah', 'Kuah dan pencicah', 'cawan', r => /steamboat/i.test(r.nama)]
};
/** Sup seminggu: tujuh sup berlainan protein. mula menggilir pilihan. */
export function supSeminggu(mula = 0) { const s = semua().filter(r => r.kat === 'lauk' && r.tag.includes('sup') && !r.kol?.includes('steamboat')), k = ['ayam', 'ikan', 'tauhu', 'daging', 'seafood', 'ayam', 'ikan'], guna = new Set(); return k.map((p, i) => { const a = s.filter(r => r.protein === p && !guna.has(r.id)), r = a[(mula * 2 + i) % a.length]; guna.add(r.id); return r; }); }
let kat = '';
const KA = new Set([m14, m15].flatMap(t => t.trim().split('\n')));
export const ASAS = [m1, m2, m3, m4, m5, m6, m7, m8, m9, m10, m11, m12, m13, m14, m15].flatMap(t => t.trim().split('\n')).flatMap(b => {
  if (b[0] === '#') { kat = b.slice(1); return []; }
  const [nama, p, n, w, cara, minit, sukar, tag, bahan, langkah] = b.split(';'), [negara, negeri = ''] = n.split('/');
  const tanda = tag ? tag.trim().split(' ') : [], ramai = tanda.find(t => /^o\d+$/.test(t)), kol = tanda.filter(t => t[0] === '@').map(t => t.slice(1));
  const prot = p || (kat === 'sayur' ? 'tanpa' : kat);
  const r = lengkap({ id: slug(nama), nama, kat: LAUK.includes(kat) ? 'lauk' : kat, protein: prot === 'udang' ? 'seafood' : prot, negara, negeri, waktu: w, cara: [...cara.split('+'), ...(/goreng|tempura/i.test(nama) && cara === 'tumis' ? ['goreng'] : [])], minit: +minit, sukar: +sukar,
    tag: tanda.filter(t => t[0] !== '@' && t !== ramai), orang: ramai ? +ramai.slice(1) : kat === 'sos' ? 8 : 2, bahan: bahan.split(',').map(pecahBahan), langkah: langkah.split(/(?<=\.) (?=[A-Z])/) });
  if (r.orang !== 2) r.ramai = true;
  r.kol = Object.keys(KOLEKSI).filter(k => kol.includes(k) || (k === 'ka' && KA.has(b)) || KOLEKSI[k][3](r));
  return [r];
});

/** Baca bahan bebas: "dada ayam 400 g; kicap manis 2 sudu besar" (baris atau ;). */
export function bacaBahan(teks) {
  return String(teks || '').split(/[\n;]+/).map(s => s.trim()).filter(Boolean).slice(0, 40).map(s => {
    const m = s.match(/^(.+?)\s+(\d+(?:[.,]\d+)?)\s*([\p{L} ]*)$/u);
    if (!m) return [s.toLowerCase().slice(0, 60), 1, ''];
    let nama = m[1].toLowerCase().slice(0, 60), j = +m[2].replace(',', '.'), u = m[3].trim().toLowerCase().replace('sudu besar', 'sb').replace('sudu kecil', 'sk').replace(/^(gm|gram)$/, 'g').slice(0, 20);
    const b = BAHAN[nama];
    if (b) { if (u === 'kg') { j *= 1000; u = 'g'; } if (b.unit !== u && u === 'g' && b.g) j = Math.round(j / b.g * 100) / 100; else if (b.unit !== u && u) return [`${nama} (${u})`, j, u]; return [nama, j]; }
    return [nama, j, u];
  });
}
const cari = (o, v, asal) => Object.keys(o).find(k => k === v || o[k].toLowerCase() === String(v || '').trim().toLowerCase()) || asal;
/** Resepi daripada Google Sheets atau borang. Pulangkan { r } atau { sebab }. */
export function resepiLuar(x, id) {
  const nama = String(x.nama || '').trim().slice(0, 80);
  if (!nama || !x.bahan || !x.langkah) return { sebab: 'Nama, bahan dan langkah wajib diisi.' };
  const h = haram(`${nama} ${x.bahan} ${x.langkah}`);
  if (h) return { sebab: `Mengandungi "${h}". Resepi mesti halal.` };
  const w = String(x.waktu || 'TM'), waktu = /^[STPMW]+$/.test(w) ? w : Object.entries(WAKTU).filter(([, n]) => w.toLowerCase().includes(n.toLowerCase())).map(a => a[0]).join('') || 'TM';
  return { r: { ...lengkap({ id, nama, kat: cari(KATEGORI, x.kat, 'lauk'), protein: cari(PROTEIN, x.protein, 'tanpa'), negara: NEGARA.find(n => n.toLowerCase() === String(x.negara || '').trim().toLowerCase()) || 'Malaysia', negeri: NEGERI.find(n => n.toLowerCase() === String(x.negeri || '').trim().toLowerCase()) || '', waktu,
    cara: [cari(CARA, x.cara, 'tumis')], minit: Math.min(1440, Math.max(1, +x.minit || 30)), sukar: Math.min(3, Math.max(1, +x.sukar || 1)), tag: String(x.tag || '').split(/[ ,]+/).filter(t => TAMBAHAN[t]), orang: Math.min(20, Math.max(1, +x.orang || 2)),
    bahan: bacaBahan(x.bahan), langkah: String(x.langkah).split(/\n+|(?<=\.)\s+(?=\p{Lu})/u).map(s => s.trim()).filter(Boolean).slice(0, 30), kal: +x.kal || 0, prot: +x.prot || 0, kos: +x.kos || 0 }), luar: true } };
}

/** Semua resepi: asas, daripada Sheets, dan resepi sendiri. */
let ingat = null, hargaKunci = '';
const RM = Object.fromEntries(Object.entries(BAHAN).map(([n, b]) => [n, b.rm]));
/** Guna harga yang diisi sendiri (RM sekilo). Kos resepi dikira semula hanya apabila harga berubah. */
function segarHarga() {
  const s = D.senarai('BELANJA').filter(r => r.data.jenis === 'harga' && BAHAN[r.data.nama]), k = s.map(r => r.id + r.ubah).sort().join();
  if (k === hargaKunci) return;
  hargaKunci = k; ingat = null;
  for (const n in RM) BAHAN[n].rm = RM[n];
  s.forEach(r => { BAHAN[r.data.nama].rm = r.data.rm; });
  for (const r of ASAS) { r.kos = nilai(r.bahan, r.orang).kos; r.tag = r.tag.filter(t => t !== 'rm10'); if (r.kos * 2 / r.orang < 10) r.tag.push('rm10'); }
}
export function semua() {
  segarHarga();
  const sendiri = D.senarai('RESEPI').filter(r => r.data.jenis === 'resepi'), kunci = `${D.meta.rujukan?.masa || 0}:${sendiri.map(r => r.id + r.ubah).join()}`;
  if (ingat?.kunci === kunci) return ingat.senarai;
  const peta = new Map(ASAS.map(r => [r.id, r]));
  (D.meta.rujukan?.resepi || []).forEach(x => { const id = 'g-' + slug(String(x.nama || '')).slice(0, 38), a = resepiLuar(x, id); if (a.r) peta.set(id, a.r); });
  sendiri.forEach(r => { const a = resepiLuar(r.data, r.id); if (a.r) peta.set(r.id, { ...a.r, sendiri: true }); });
  ingat = { kunci, senarai: [...peta.values()], peta };
  return ingat.senarai;
}
export const dapat = id => { semua(); return ingat.peta.get(id); };

/* ---------- Suka, bintang, sembunyi ---------- */

export const suka = (s, id) => { const r = D.rekod.get(`suka-${s}-${id}`); return r && !r.padam ? r.data : {}; };
export const simpanSuka = (s, id, d) => D.simpan({ id: `suka-${s}-${id}`, jenis: 'RESEPI', pemilik: s, data: { jenis: 'suka', r: id, nama: dapat(id)?.nama, ...suka(s, id), ...d } });

/* ---------- Alahan dan penapis ---------- */

const KATA = { telur: /telur|egg/, susu: /susu|laktosa|dairy|keju|milk/, kacang: /kacang|peanut|nut/, gluten: /gluten|gandum|tepung|wheat/, soya: /soya|soy|tauhu/, udang: /udang|seafood|sotong|ketam|kerang|makanan laut|shellfish/, ikan: /\bikan\b|fish|makanan laut/, bijan: /bijan|sesame/ };
// Bahan bebas (resepi sendiri, Sheets atau AI) yang mengandungi alahan walaupun namanya tidak menyebutnya.
const SOROK = { telur: /telur|mayonis|mayonnaise|meringue/, susu: /susu|keju|mentega|krim|yogurt|ghee|minyak sapi|whey|butter|cream|cheese/, kacang: /kacang|badam|gajus|walnut|pistachio|hazelnut|satay/, gluten: /roti|\bmi\b|mee|pasta|spageti|makaroni|tepung|gandum|oat|kicap|biskut|capati|tortilla|barli|wrap/, soya: /soya|kicap|tauhu|taufu|tempe|miso|edamame|fucuk/, udang: /udang|belacan|cincalok|hebi|sotong|ketam|kerang|lala|kupang|kepah|tiram|seafood|makanan laut/, ikan: /ikan|bilis|budu|tuna|salmon|sardin|siakap|kembung|tenggiri|makanan laut/, bijan: /bijan|tahini|hummus/ };
export function kenaAlahan(r, teks) {
  const t = String(teks || '').toLowerCase();
  if (!t.trim() || /^(tiada|tidak|none|-)/.test(t.trim())) return false;
  if (r.alahan.some(a => KATA[a].test(t))) return true;
  if (Object.keys(KATA).some(a => KATA[a].test(t) && r.bahan.some(([b]) => !BAHAN[b] && SOROK[a].test(b)))) return true;
  return t.split(/[,;/]+|\bdan\b/).map(x => x.trim()).filter(x => x.length > 2).some(x => r.bahan.some(([b]) => b.includes(x)));
}
const UJI = { kol: (r, v) => !!r.kol?.includes(v), utama: r => UTAMA.includes(r.kat), kat: (r, v) => r.kat === v, waktu: (r, v) => r.waktu.includes(v), protein: (r, v) => r.protein === v, negara: (r, v) => r.negara === v, negeri: (r, v) => r.negeri === v, cara: (r, v) => r.cara.includes(v) };
/** f: { kat, waktu, protein, negara, negeri, cara, tag:[], cari, fav, sorok, alahan }. siapa untuk Favourite. */
export function tapis(f, siapa) {
  const lain = siapa === 'a' ? 'b' : 'a', q = (f.cari || '').toLowerCase().trim();
  return semua().filter(r => Object.keys(UJI).every(k => !f[k] || UJI[k](r, f[k])) && (f.tag || []).every(t => r.tag.includes(t))
    && (!q || r.nama.toLowerCase().includes(q) || r.bahan.some(([b]) => b.includes(q)))
    && (f.fav === 'berdua' ? suka(siapa, r.id).fav && suka(lain, r.id).fav : f.fav ? suka(siapa, r.id).fav : true)
    && (f.sorok ? suka(siapa, r.id).sorok : !suka(siapa, r.id).sorok) && (!f.alahan || !kenaAlahan(r, f.alahan)));
}
/** Bilangan resepi jika pilihan itu ditambah pada penapis semasa. */
export function kira(f, siapa, k, v) { return tapis(k === 'tag' ? { ...f, tag: [...new Set([...(f.tag || []), v])] } : { ...f, [k]: v, ...(k === 'negara' ? { negeri: '' } : {}) }, siapa).length; }

/* ---------- Sukatan ---------- */

const PECAH = [[0, ''], [.25, '¼'], [.33, '⅓'], [.5, '½'], [.67, '⅔'], [.75, '¾'], [1, '']];
export function jumlahTeks(n, unit) {
  if (unit === 'g' || unit === 'ml') { const x = n >= 100 ? Math.round(n / 10) * 10 : n >= 20 ? Math.round(n / 5) * 5 : Math.max(1, Math.round(n)); return x >= 1000 ? `${Math.round(x / 10) / 100} ${unit === 'g' ? 'kg' : 'liter'}` : `${x} ${unit}`; }
  let b = Math.floor(n), p = PECAH.reduce((a, c) => Math.abs(c[0] - (n - b)) < Math.abs(a[0] - (n - b)) ? c : a);
  if (p[0] === 1) { b++; p = PECAH[0]; }
  if (!b && !p[1]) p = PECAH[1];
  return `${b || ''}${p[1]} ${{ sb: 'sudu besar', sk: 'sudu kecil' }[unit] || unit || ''}`.trim();
}
export const bahanTeks = ([n, j, u], gandaan = 1) => `${jumlahTeks(j * gandaan, u ?? BAHAN[n]?.unit)} ${n.replace(/ \([^)]*\)$/, '')}`;

/* ---------- Salad sendiri ---------- */

export const SALAD = {
  Sayur: [['salad', 100], ['timun', 80], ['tomato ceri', 60], ['lobak merah', 50], ['kobis ungu', 50], ['jagung', 50], ['lada benggala', 50], ['bayam', 50]],
  Protein: [['dada ayam', 120], ['telur', 1], ['tuna tin', 80], ['salmon', 100], ['udang', 100], ['tauhu', 120], ['kacang kuda tin', 100], ['tempe', 80]],
  Topping: [['alpukat', .25], ['kacang badam', 10], ['bijan', 1], ['keju feta', 20], ['kismis', 1], ['biji chia', 1], ['buah zaitun', 20], ['mangga', 60]]
};
export const SOS = { 'Lemon minyak zaitun': [['lemon', .25], ['minyak zaitun', 1]], 'Yogurt herba': [['yogurt', 50], ['herba kering', .5]], 'Bijan panggang': [['minyak bijan', 1.5], ['kicap masin', .5], ['bijan', 1]], 'Madu mustard': [['madu', .5], ['mustard', .75]], 'Thai pedas': [['limau nipis', .75], ['sos ikan', .5], ['gula', .5], ['cili padi', 2]], Balsamic: [['balsamic', 1], ['minyak zaitun', .5]] };

/* ---------- Alat dapur ---------- */

export const GANTI = [['Santan', 'Susu rendah lemak dengan sedikit santan, atau susu cair'], ['Mirin atau sake', 'Air epal atau madu dengan sedikit cuka epal'], ['Wain masak', 'Air rebusan ayam dengan sedikit cuka epal'], ['Buttermilk', '1 cawan susu campur 1 sudu besar jus lemon, rehat 10 minit'], ['Krim', 'Yogurt atau susu cair'], ['Mentega', 'Minyak zaitun, tiga perempat daripada sukatan'], ['Mayonis', 'Yogurt dengan sedikit mustard'], ['Gula', 'Kurangkan separuh, atau guna buah masak'], ['Serbuk roti', 'Oat kisar'], ['Sos tiram', 'Kicap masin dengan sedikit gula'], ['Belacan', 'Udang kering tumbuk'], ['Asam jawa', 'Jus limau nipis'], ['Telur dalam lempeng', 'Setengah pisang lenyek bagi setiap telur']];
export const AIRFRYER = [['Dada ayam', '180°C, 14 hingga 16 minit'], ['Paha ayam', '190°C, 20 hingga 24 minit'], ['Kepak ayam', '190°C, 18 hingga 20 minit'], ['Ikan sekeping', '190°C, 10 hingga 12 minit'], ['Ikan seekor', '190°C, 15 hingga 18 minit'], ['Udang', '190°C, 7 hingga 8 minit'], ['Sotong bersalut', '200°C, 8 hingga 10 minit'], ['Tauhu', '200°C, 12 hingga 15 minit'], ['Tempe', '190°C, 10 hingga 12 minit'], ['Kentang', '200°C, 18 hingga 22 minit'], ['Brokoli', '180°C, 7 hingga 8 minit'], ['Terung', '190°C, 12 hingga 14 minit']];
export const SUKATAN = { 'sudu kecil': 5, 'sudu besar': 15, cawan: 240, ml: 1, liter: 1000 };
