// Dapur: masak ikut bahan, menu diet 7 hari, bekal, gula air manis, tukar lebih sihat, harga, bajet dan barang asas. Tiada paparan di sini.
import * as D from './data.js';
import * as K from './kira.js';
import * as M from './makan.js';
import * as P from './rancang.js';
import { BAHAN } from './bahan.js';

const { iso, tambahHari } = K;
const papar = n => n.replace(/ \([^)]*\)$/, '');

/* ---------- Masak ikut bahan ---------- */
// Dianggap ada di kebanyakan dapur, jadi tidak perlu ditanda.
export const BIASA = new Set('garam,bawang putih,bawang merah,bawang besar,halia,lada hitam,lada putih,serbuk kunyit,serbuk kari,serbuk cili,serbuk jintan,serbuk ketumbar,cili kering,herba kering,minyak,kicap masin,kicap manis,sos tiram,asam jawa,gula,tepung jagung,beras,nasi'.split(','));
let kerap = null;
/** Bahan untuk ditanda, paling kerap digunakan dahulu. */
export function bahanPilihan() {
  if (kerap) return kerap;
  const n = {}; M.ASAS.forEach(r => r.bahan.forEach(([b]) => { n[b] = (n[b] || 0) + 1; }));
  const ambil = (k, bil) => Object.values(BAHAN).filter(b => b.kump === k && !BIASA.has(b.nama)).sort((a, b) => (n[b.nama] || 0) - (n[a.nama] || 0)).slice(0, bil).map(b => b.nama);
  return kerap = [['Ayam dan daging', ambil('A', 9)], ['Ikan dan seafood', ambil('I', 14)], ['Telur dan tauhu', ambil('T', 9)], ['Sayur', ambil('S', 24)], ['Buah', ambil('B', 8)], ['Barang kering', ambil('K', 16)]];
}
/** Resepi yang paling dekat dengan bahan yang ada. Pulangkan [{ r, kurang:[nama] }]. */
export function bolehMasak(ada, siapa, alahan = '', maks = 3) {
  const s = new Set(ada), stok = new Set(P.stok());
  if (!s.size) return [];
  return M.semua().filter(r => !M.suka(siapa, r.id).sorok && !(alahan && M.kenaAlahan(r, alahan))).map(r => {
    const kurang = r.bahan.map(b => b[0]).filter(b => !s.has(b) && !stok.has(b) && !BIASA.has(b)), guna = r.bahan.filter(([b]) => s.has(b)).length;
    return { r, kurang, guna, skor: kurang.reduce((a, b) => a + (BAHAN[b]?.kump === 'R' ? .5 : 1), 0) - guna * .3 };
  }).filter(x => x.guna && x.kurang.length <= maks).sort((a, b) => a.skor - b.skor || a.r.minit - b.r.minit);
}
export const UTAMA = ['telur', 'dada ayam', 'daging cincang', 'tuna tin', 'sardin tin', 'ikan kembung', 'udang', 'tauhu', 'tempe', 'sotong', 'kobis', 'bayam', 'terung', 'cendawan', 'ubi kentang', 'oat', 'pisang'];
/** Sepuluh idea berbeza bagi satu bahan: pelbagai negara dan cara masak dahulu. */
export function satuBahan(nama, siapa, bil = 10, rawak = Math.random) {
  const s = M.semua().filter(r => r.bahan.some(([b]) => b === nama) && !M.suka(siapa, r.id).sorok).map(r => [rawak(), r]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const hasil = [], lihat = new Set();
  for (const r of s) { const k = r.negara + r.cara[0]; if (hasil.length < bil && !lihat.has(k)) { lihat.add(k); hasil.push(r); } }
  for (const r of s) if (hasil.length < bil && !hasil.includes(r)) hasil.push(r);
  return hasil;
}

/* ---------- Menu diet 7 hari ---------- */

export const TEMA = { seimbang: 'Seimbang', protein: 'Tinggi protein', tk: 'Tanpa karbo', bajet: 'Jimat' };
const rawakBenih = b => () => { b = b + 0x6D2B79F5 | 0; let t = Math.imul(b ^ b >>> 15, 1 | b); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
/** Tujuh hari { S, T, P, M } dengan id resepi. Jumlah setiap hari didekatkan kepada kal. */
export function menuDiet(tema, kal, benih = 1, alahan = P.alahanMenu()) {
  const rw = rawakBenih(benih), pakai = new Set(), kerapProt = {};
  const sesuai = M.semua().filter(r => !r.luar && !M.kenaAlahan(r, alahan) && !M.suka('a', r.id).sorok && !M.suka('b', r.id).sorok && r.minit <= 60 && (tema !== 'tk' || r.tag.includes('tk')));
  const kum = f => sesuai.filter(f), sarapan = kum(r => r.kat === 'sarapan' || tema === 'tk' && r.protein === 'telur' && r.kal < 400), snek = kum(r => r.kat === 'snek'), sayur = kum(r => r.kat === 'sayur' && r.kal <= 200), utama = kum(r => M.UTAMA.includes(r.kat) && r.prot >= 12);
  const pilih = (s, sasar, x = () => 0, ketat = 60) => { let a = null, m = Infinity; for (const r of s) { if (pakai.has(r.id)) continue; const v = Math.abs(jum(r) - sasar) / ketat + rw() * 1.2 + x(r) + (tema === 'bajet' ? r.kos / r.orang / 2 : 0) - (tema === 'protein' ? Math.min(r.prot, 50) / 12 : 0); if (v < m) { m = v; a = r; } } if (a) pakai.add(a.id); return a; };
  const nasi = r => r.kat === 'lauk' && tema !== 'tk' && !P.adaKarbo(r) ? P.NASI : 0, jum = r => r.kal + nasi(r);
  const beza = r => (kerapProt[r.protein] || 0) * .8;
  return Array.from({ length: 7 }, () => {
    const S = pilih(sarapan, kal * .24), P_ = pilih(snek, kal * .1), v1 = pilih(sayur, kal < 1400 ? 60 : 100), v2 = kal < 1400 ? null : pilih(sayur, 100); // kalori rendah: satu sayur sahaja supaya lauk mencukupi
    const sudah = () => [S, P_, v1, v2].reduce((a, r) => a + (r?.kal || 0), 0);
    const T = pilih(utama, (kal - sudah()) * .53, beza, 40); if (T) kerapProt[T.protein] = (kerapProt[T.protein] || 0) + 1;
    const Ml = pilih(utama, kal - sudah() - (T ? jum(T) : 0), r => beza(r) + (r.protein === T?.protein ? 2 : 0), 18); if (Ml) kerapProt[Ml.protein] = (kerapProt[Ml.protein] || 0) + 1;
    const m = { S: [S], T: [T, v1], P: [P_], M: [Ml, v2] };
    // Hari yang masih jauh di bawah sasaran ditambah satu hidangan lagi (biasanya menu tanpa karbo).
    const kurang = kal - Object.values(m).flat().filter(Boolean).reduce((a, r) => a + jum(r), 0);
    if (kurang > 150) { if (tema === 'tk') m.M.push(pilih(utama, kurang, beza, 18)); else m.P.push(pilih(snek, kurang, undefined, 18)); }
    for (const k in m) m[k] = m[k].filter(Boolean).map(r => r.id);
    const semua = Object.values(m).flat().map(M.dapat);
    return { m, kal: semua.reduce((a, r) => a + jum(r), 0), prot: semua.reduce((a, r) => a + r.prot + (nasi(r) ? 4 : 0), 0) };
  });
}
/** Masukkan ke Rancang Minggu. Waktu yang sudah diisi tidak diubah. */
export async function gunaMenu(hari, mula) {
  let n = 0;
  for (let i = 0; i < hari.length; i++) {
    const t = tambahHari(mula, i), kini = P.menu(t).m, baru = { ...kini };
    let ubah = false;
    for (const [k] of P.slotHari(t)) if (!(kini[k] || []).length && hari[i].m[k]?.length) { baru[k] = hari[i].m[k]; n++; ubah = true; }
    if (ubah) await P.simpanMenu(t, { m: baru });
  }
  return n;
}

/* ---------- Bekal pejabat ---------- */

export function hariKerja(t = iso()) { const d = K.dariIso(t).getDay(), isnin = d === 0 || d === 6 ? tambahHari(K.isnin(t), 7) : K.isnin(t); return Array.from({ length: 5 }, (_, i) => tambahHari(isnin, i)).filter(x => x >= t); }
export function bekal(siapa, bil = 5, alahan = P.alahanMenu(), rawak = Math.random) {
  const s = M.semua().filter(r => r.tag.includes('bekal') && !M.kenaAlahan(r, alahan) && !M.suka(siapa, r.id).sorok).map(r => [rawak(), r]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const utama = s.filter(r => M.UTAMA.includes(r.kat) && r.kal >= 200 && r.prot >= 12), iring = s.filter(r => ['snek', 'sayur', 'salad'].includes(r.kat) && r.kal <= 220), hasil = [];
  for (const r of [...utama, ...utama]) if (hasil.length < bil && !hasil.some(x => x[0] === r) && (hasil.at(-1)?.[0].protein !== r.protein)) hasil.push([r, iring[hasil.length % (iring.length || 1)]].filter(Boolean));
  return hasil;
}

/* ---------- Gula air manis ---------- */
// Nama, gram gula tambahan (anggaran satu hidangan biasa).
export const MANIS = [['Teh tarik', 20], ['Teh tarik kurang manis', 10], ['Teh O ais', 22], ['Teh O kosong', 0], ['Kopi O', 18], ['Kopi susu', 20], ['Milo ais', 28], ['Sirap bandung', 32], ['Air sirap', 28], ['Air bergas setin', 35], ['Minuman kotak', 22], ['Teh bubble', 40], ['Kopi latte bergula', 18], ['Kopi campuran sepeket', 12], ['Teh campuran sepeket', 13], ['Jus buah tambah gula', 25], ['Air tebu', 30], ['Minuman isotonik sebotol', 30], ['Minuman tenaga setin', 27], ['Cendol', 35], ['Ais kacang', 40], ['Air kordial', 20]];
const GULA = Object.fromEntries(MANIS);
export const gulaHari = (s, t) => Object.entries(P.hari(s, t).manis || {}).reduce((a, [n, b]) => a + (GULA[n] || 0) * b, 0);
export const tambahManis = (s, t, n, x) => { const m = { ...(P.hari(s, t).manis || {}) }; m[n] = Math.min(20, Math.max(0, (m[n] || 0) + x)); if (!m[n]) delete m[n]; return P.simpanHari(s, t, { manis: m }); };
export const gulaMinggu = (s, t = iso()) => Array.from({ length: 7 }, (_, i) => tambahHari(t, i - 6)).map(x => ({ t: x, g: gulaHari(s, x) }));

/* ---------- Tukar lebih sihat ---------- */
// Daripada, kcal, kepada, kcal. Anggaran satu hidangan.
export const TUKAR = `Teh tarik|130|Teh O kosong|5
Air bergas setin|140|Air soda dengan limau|5
Milo ais|200|Milo O kosong|60
Teh bubble|350|Teh susu segar tanpa gula|90
Sirap bandung|180|Air kelapa muda|50
Jus buah tambah gula|160|Buah potong dan air kosong|70
Kopi latte bergula|190|Kopi dengan susu rendah lemak|60
Roti canai sekeping|300|Capati dengan dal|230
Roti canai telur|400|Tosei telur|260
Nasi lemak ayam goreng|850|Nasi lemak telur rebus, nasi separuh|450
Nasi goreng kampung|650|Nasi goreng kobis bunga|300
Nasi kandar kuah banjir|900|Nasi separuh, ayam tandoori, sayur|550
Nasi ayam goreng|680|Nasi ayam kukus tanpa kulit|500
Nasi biryani|850|Nasi putih separuh dengan kari ayam|500
Char kuey teow|750|Kuey teow sup|380
Mi goreng mamak|650|Mi sup sayur|380
Laksa lemak|600|Laksa asam|430
Bihun goreng|520|Bihun sup|350
Maggi goreng|620|Sup telur dan sayur|180
Ayam goreng tepung|290|Ayam panggang tanpa kulit|180
Ayam gunting besar|600|Satay ayam 6 cucuk|270
Kentang goreng sederhana|340|Ubi keledek panggang|150
Nugget 6 biji|290|Dada ayam air fryer|190
Burger daging berkeju|520|Burger ayam bakar tanpa mayonis|350
Pizza 2 keping|540|Pizza capati di rumah|320
Rendang daging|350|Daging masak kicap|230
Kari ayam santan pekat|380|Kari ayam santan separuh|260
Sambal sotong berminyak|280|Sotong panggang air asam|150
Telur mata goreng 2 biji|200|Telur rebus 2 biji|155
Pisang goreng 3 keping|330|Pisang bakar|120
Karipap 2 biji|260|Jagung rebus|120
Kuih lapis 2 keping|240|Buah potong semangkuk|70
Donat sebiji|270|Roti wholemeal dengan mentega kacang|180
Keropok sepeket|280|Popcorn tanpa mentega|100
Coklat susu 40 g|215|Coklat gelap 15 g|85
Ais krim sekon|220|Yogurt beku dengan buah|110
Biskut krim 4 keping|200|Kacang badam segenggam kecil|120
Mayonis 2 sudu besar|190|Yogurt dengan mustard|30
Roti putih dengan kaya|230|Roti wholemeal dengan telur|180
Cendol|330|Puding chia mangga|180`.split('\n').map(x => { const [a, ka, b, kb] = x.split('|'); return { a, ka: +ka, b, kb: +kb }; });

/* ---------- Harga sendiri ---------- */

export const satuan = b => ['g', 'ml'].includes(b.unit) ? [b.unit === 'g' ? 'sekilo' : 'seliter', 1] : ['biji', 'keping', 'batang', 'ulas'].includes(b.unit) ? [`se${b.unit}`, b.g / 1000] : ['sekilo', 1];
export const hargaSendiri = nama => { const r = D.rekod.get(`harga-${M.slug(nama)}`); return r && !r.padam ? r.data.rm : null; };
export const simpanHarga = (nama, rm) => D.simpan({ id: `harga-${M.slug(nama)}`, jenis: 'BELANJA', pemilik: 'berdua', data: { jenis: 'harga', nama, rm: rm || 0 }, padam: !rm });

/* ---------- Bajet dan resit ---------- */

export const resit = bulan => D.senarai('BELANJA').filter(r => r.data.jenis === 'resit' && r.tarikh.startsWith(bulan));
export function bajet(bulan = iso().slice(0, 7), kini = iso()) {
  const s = resit(bulan), had = P.tetapan().bajet || 0, jum = k => Math.round(s.filter(r => !k || r.data.guna === k).reduce((a, r) => a + r.data.rm, 0) * 100) / 100;
  const akhir = new Date(+bulan.slice(0, 4), +bulan.slice(5, 7), 0).getDate(), lagi = kini.startsWith(bulan) ? akhir - +kini.slice(8) + 1 : 0, baki = had - jum();
  return { had, jumlah: jum(), dapur: jum('dapur'), luar: jum('luar'), baki, lagi, sehari: lagi && baki > 0 ? baki / lagi : 0 };
}

/* ---------- Barang asas ---------- */

export const CADANG_ASAS = ['beras', 'minyak', 'telur', 'gula', 'garam', 'bawang merah', 'bawang putih', 'kicap', 'sabun pinggan', 'tisu'];
export const barangAsas = () => D.senarai('BELANJA').filter(r => r.data.jenis === 'asas').sort((a, b) => (b.data.habis ? 1 : 0) - (a.data.habis ? 1 : 0) || a.data.nama.localeCompare(b.data.nama));
export const tambahAsas = nama => D.simpan({ id: `asas-${M.slug(nama) || 'x'}`, jenis: 'BELANJA', pemilik: 'berdua', data: { jenis: 'asas', nama, habis: false } });
export const tandaAsas = (id, habis) => { const r = D.rekod.get(id); return D.simpan({ ...r, data: { ...r.data, habis } }); };

/* ---------- Suhu selamat ---------- */

export const SUHU = [['Ayam dan itik, semua bahagian', '74°C'], ['Daging atau ayam cincang, burger', '71°C (ayam 74°C)'], ['Steak dan daging berketul', '63°C, kemudian rehat 3 minit'], ['Ikan', '63°C, isi pejal dan mudah dileraikan'], ['Udang, ketam dan sotong', 'Isi putih legap dan pejal'], ['Kerang, lala dan kupang', 'Kulit terbuka. Buang yang tidak terbuka'], ['Hidangan telur', '71°C, kuning dan putih pejal'], ['Lebihan makanan dipanaskan', '74°C, berwap seluruhnya']];
export { papar };

/* ---------- Belanja dapur manual ---------- */
// Senarai sendiri yang kekal sehingga ditick atau dipadam, tidak terikat dengan menu mingguan.
export const beli = () => D.senarai('BELANJA').filter(r => r.data.jenis === 'beli').sort((a, b) => a.data.nama.localeCompare(b.data.nama));
export const notaBeli = () => { const n = beli().filter(r => !r.data.siap).length; return n ? `${n} barang perlu dibeli` : 'Tulis sendiri apa yang perlu dibeli'; };
const samaNama = (a, b) => a.trim().toLowerCase() === b.trim().toLowerCase();
/** Boleh tulis beberapa barang sekali, dipisahkan koma. Barang yang sudah ada tidak berganda; jika sudah dibeli, ia kembali ke senarai. */
export async function tambahBeli(teks, banyak = '') {
  const nama = [...new Map(teks.split(/,(?!\d)|\n/).map(x => x.trim().replace(/\s+/g, ' ').slice(0, 60)).filter(Boolean).map(x => [x.toLowerCase(), x])).values()].slice(0, 40), q = nama.length === 1 ? banyak.trim().slice(0, 30) : '';
  for (const n of nama) {
    const r = beli().find(x => samaNama(x.data.nama, n));
    if (r) { await D.simpan({ ...r, data: { ...r.data, siap: false, banyak: q || (r.data.siap ? '' : r.data.banyak) } }); continue; }
    const s = M.slug(n), id = `beli-${s}`, guna = D.rekod.get(id);
    await D.simpan({ id: s && (!guna || guna.padam) ? id : D.idBaru(), jenis: 'BELANJA', pemilik: 'berdua', data: { jenis: 'beli', nama: n, banyak: q, siap: false } });
  }
  return nama.length;
}
export const tikBeli = id => { const r = D.rekod.get(id); return D.simpan({ ...r, data: { ...r.data, siap: !r.data.siap } }); };
export function ubahBeli(id, nama, banyak) {
  const n = nama.trim().slice(0, 60), r = D.rekod.get(id); if (!n) throw new Error('Tulis nama barang.');
  if (beli().some(x => x.id !== id && samaNama(x.data.nama, n))) throw new Error('Barang ini sudah ada dalam senarai.');
  return D.simpan({ ...r, data: { ...r.data, nama: n, banyak: banyak.trim().slice(0, 30) } });
}
export async function kosongkanBeli() { const s = beli().filter(r => r.data.siap); for (const r of s) await D.padam(r.id); return s.length; }
