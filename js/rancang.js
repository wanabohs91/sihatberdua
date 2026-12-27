// Rancang Minggu, auto menu, senarai belanja, stok, undi dan rekod makan. Tiada paparan di sini.
import * as D from './data.js';
import * as K from './kira.js';
import * as M from './makan.js';
import { BAHAN } from './bahan.js';
import { dalamRamadan } from './ramadan.js';

const { iso, tambahHari, isnin } = K;
export const kait = { sekolah: () => false, weekend: t => [0, 6].includes(K.dariIso(t).getDay()) }; // diisi oleh jadual sekolah
export const NASI = 195; // kcal, sekitar 150 g nasi atau suku pinggan
export const slotHari = t => dalamRamadan(t) ? [['S', 'Sahur'], ['M', 'Berbuka'], ['P', 'Moreh']] : [['S', 'Sarapan'], ['T', 'Tengah hari'], ['P', 'Snek'], ['M', 'Malam']];

/* ---------- Menu harian (dikongsi) ---------- */

export const tetapan = () => D.rekod.get('menu-tetapan')?.data || {};
export const simpanTetapan = d => D.simpan({ id: 'menu-tetapan', jenis: 'PELAN', pemilik: 'berdua', data: { jenis: 'menutetapan', nama: 'Tetapan menu', ...tetapan(), ...d } });
export const orang = () => tetapan().orang || 2;
export const menu = t => { const r = D.rekod.get(`menu-${t}`), d = r && !r.padam ? r.data : {}; return { m: {}, masak: '', ...d }; };
export const simpanMenu = (t, d) => D.simpan({ id: `menu-${t}`, jenis: 'PELAN', pemilik: 'berdua', tarikh: t, data: { jenis: 'menu', nama: 'Menu', ...menu(t), ...d } });
export const isiSlot = (t, k) => (menu(t).m[k] || []).filter(id => M.dapat(id));
export const tambahMenu = (t, k, id) => { const m = menu(t).m; return simpanMenu(t, { m: { ...m, [k]: [...new Set([...(m[k] || []), id])].slice(0, 6) } }); };
export const buangMenu = (t, k, id) => { const m = menu(t).m; return simpanMenu(t, { m: { ...m, [k]: (m[k] || []).filter(x => x !== id) } }); };
export const hariMinggu = mula => Array.from({ length: 7 }, (_, i) => tambahHari(mula, i));

/** Kalori seorang dan kos semua orang bagi satu hari, termasuk nasi jika ada lauk. */
export function jumlahHari(t) {
  let kal = 0, prot = 0, kos = 0;
  for (const [k] of slotHari(t)) {
    const r = isiSlot(t, k).map(M.dapat);
    r.forEach(x => { kal += x.kal; prot += x.prot; kos += x.kos / x.orang * orang(); });
    if (k !== 'S' && k !== 'P' && r.some(x => x.kat === 'lauk') && !r.some(adaKarbo)) { kal += NASI; prot += 4; kos += .3 * orang(); }
  }
  return { kal, prot, kos };
}
export const adaKarbo = r => M.UTAMA.indexOf(r.kat) > 0 || r.bahan.some(([b]) => /^(beras|bihun|mi kuning|soba|nasi|roti|tortilla|capati|quinoa|suun)/.test(b));

/* ---------- Auto menu ---------- */

const BAHAGI = { S: .25, T: .35, P: .1, M: .3 }, BAHAGI_PUASA = { S: .35, M: .5, P: .15 };
export const alahanMenu = () => [tetapan().alahan, D.profil('a').alahan, D.profil('b').alahan].filter(Boolean).join(', ');
/** Lauk yang ada dalam menu 7 hari sebelum dan selepas tarikh itu, atau dimakan dalam 7 hari lepas. */
export function laukDipakai(t) {
  const s = new Set();
  for (let i = -6; i <= 6; i++) Object.values(menu(tambahHari(t, i)).m).flat().forEach(id => { if (M.UTAMA.includes(M.dapat(id)?.kat)) s.add(id); });
  D.senarai('MAKANAN').filter(r => r.data.r && r.tarikh > tambahHari(t, -7) && r.tarikh <= t).forEach(r => { if (M.UTAMA.includes(M.dapat(r.data.r)?.kat)) s.add(r.data.r); });
  return s;
}
export function calon(t, k, kat, sasaran, bil = 3, rawak = Math.random) {
  const weekend = kait.weekend(t), bekal = k === 'T' && kait.sekolah(t), pakai = laukDipakai(t), alahan = alahanMenu();
  const semalam = new Set([-1, 0, 1].flatMap(i => Object.values(menu(tambahHari(t, i)).m).flat()).map(id => M.dapat(id)?.protein));
  const sudah = new Set(Object.values(menu(t).m).flat()), waktu = dalamRamadan(t) && k === 'M' ? 'M' : k;
  // Utamakan resepi yang berkongsi bahan dengan menu minggu yang sama supaya senarai belanja pendek.
  const ada = new Set([...hariMinggu(isnin(t)).flatMap(x => Object.values(menu(x).m).flat()).flatMap(id => M.dapat(id)?.bahan.map(b => b[0]) || []), ...stok()]);
  const baru = r => ada.size ? r.bahan.filter(b => !ada.has(b[0])).length * .45 : 0;
  const maks = weekend ? 120 : kait.sekolah(t) ? 40 : 60;
  const s = M.semua().filter(r => (kat === 'lauk' ? M.UTAMA.includes(r.kat) : r.kat === kat) && (kat !== 'lauk' || r.waktu.includes(waktu) && r.prot >= 10) && !sudah.has(r.id) && !(kat === 'lauk' && pakai.has(r.id)) && !M.kenaAlahan(r, alahan)
    && !M.suka('a', r.id).sorok && !M.suka('b', r.id).sorok && r.minit <= (k === 'S' ? (weekend ? 45 : 25) : maks))
    .map(r => [Math.abs(r.kal - sasaran - (M.UTAMA.indexOf(r.kat) > 0 ? NASI : 0)) / 100 + (kat === 'lauk' && semalam.has(r.protein) ? 1.2 : 0) - (M.suka('a', r.id).fav ? .8 : 0) - (M.suka('b', r.id).fav ? .8 : 0) + (r.kos > 25 ? 1.2 : 0) + baru(r) - (bekal && r.tag.includes('bekal') ? 3 : 0) + rawak() * 1.6, r])
    .sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const hasil = [];
  for (const r of s) if (hasil.length < bil && (kat !== 'lauk' || !hasil.some(x => x.protein === r.protein))) hasil.push(r);
  for (const r of s) if (hasil.length < bil && !hasil.includes(r)) hasil.push(r);
  return hasil;
}
export function sasaranSlot(t, k, siapa) {
  const kal = K.sasaranKalori(siapa)?.sasaran || 1800;
  return kal * (dalamRamadan(t) ? BAHAGI_PUASA : BAHAGI)[k];
}
/** Tiga set pilihan untuk satu waktu. Setiap set ialah senarai resepi. */
export function pilihanSlot(t, k, siapa, bil = 3) {
  const s = sasaranSlot(t, k, siapa);
  if (k === 'S') return calon(t, k, 'sarapan', s, bil).map(r => [r]);
  if (k === 'P') return calon(t, k, 'snek', s, bil).map(r => [r]);
  const sayur = calon(t, k, 'sayur', 110, bil);
  return calon(t, k, 'lauk', Math.max(150, s - NASI - 110), bil).map((r, i) => r.kat !== 'nasi' && adaKarbo(r) || r.tag.includes('serat') || !sayur.length ? [r] : [r, sayur[i % sayur.length]]);
}
/** Isi waktu yang masih kosong bagi hari-hari yang diberi. */
export async function autoIsi(hari, siapa) {
  let n = 0;
  for (const t of hari) for (const [k] of slotHari(t)) {
    if (isiSlot(t, k).length) continue;
    const p = pilihanSlot(t, k, siapa, 1)[0];
    if (p) { await simpanMenu(t, { m: { ...menu(t).m, [k]: p.map(r => r.id) } }); n++; }
  }
  return n;
}

/* ---------- Senarai belanja (dikongsi) ---------- */

const kunciB = (nama, unit) => M.slug(nama + (BAHAN[nama] ? '' : '-' + (unit || ''))) || 'x';
export const stok = () => D.senarai('STOK').map(r => r.data.nama);
export const adaStok = nama => { const r = D.rekod.get(`stok-${M.slug(nama)}`); return !!r && !r.padam; };
export const togolStok = nama => D.simpan({ id: `stok-${M.slug(nama)}`, jenis: 'STOK', pemilik: 'berdua', data: { nama }, padam: adaStok(nama) });

/** Semua bahan menu seminggu dijumlahkan, ditambah barang yang ditulis sendiri. */
export function belanja(minggu) {
  const s = new Map();
  for (const t of hariMinggu(minggu)) for (const [k] of slotHari(t)) for (const id of isiSlot(t, k)) {
    const r = M.dapat(id);
    for (const [nama, j, u] of r.bahan) {
      const b = BAHAN[nama], key = kunciB(nama, u), x = s.get(key) || { key, nama, jumlah: 0, unit: b?.unit ?? u ?? '', kump: b?.kump || 'L', rm: 0, untuk: new Set() };
      const g = j * orang() / r.orang;
      x.jumlah += g; x.rm += b ? g * b.g * b.rm / 1000 : 0; x.untuk.add(r.nama);
      s.set(key, x);
    }
  }
  const item = [...s.values()].map(x => {
    const d = D.rekod.get(`bl-${minggu}-${x.key}`), siap = d && !d.padam ? d.data.jumlah : 0;
    const cukup = siap >= x.jumlah * .95;
    return { ...x, jumlah: cukup || !siap ? x.jumlah : x.jumlah - siap, tambahan: !!siap && !cukup, siap: cukup, stok: adaStok(x.nama), penuh: x.jumlah };
  });
  const sendiri = D.senarai('BELANJA').filter(r => r.data.jenis === 'manual' && r.data.minggu === minggu).map(r => ({ id: r.id, nama: r.data.nama, kump: 'L', siap: !!r.data.siap, manual: true, rm: 0 }));
  const sedia = new Set(item.filter(x => !x.siap && !x.stok).map(x => x.nama)), asas = D.senarai('BELANJA').filter(r => r.data.jenis === 'asas' && r.data.habis && !sedia.has(r.data.nama)).map(r => ({ id: r.id, nama: r.data.nama, kump: BAHAN[r.data.nama]?.kump || 'L', siap: false, asas: true, rm: 0 }));
  return [...item, ...sendiri, ...asas].sort((a, b) => a.nama.localeCompare(b.nama));
}
export function tikBelanja(minggu, x) {
  if (x.asas) { const r = D.rekod.get(x.id); return D.simpan({ ...r, data: { ...r.data, habis: false } }); }
  if (x.manual) { const r = D.rekod.get(x.id); return D.simpan({ ...r, data: { ...r.data, siap: !r.data.siap } }); }
  return D.simpan({ id: `bl-${minggu}-${x.key}`, jenis: 'BELANJA', pemilik: 'berdua', tarikh: minggu, data: { jenis: 'tik', nama: x.nama, jumlah: x.penuh }, padam: x.siap });
}
export const tambahBelanja = (minggu, nama) => D.simpan({ jenis: 'BELANJA', pemilik: 'berdua', tarikh: minggu, data: { jenis: 'manual', minggu, nama } });
/** Salin barang sendiri (dan menu, jika minggu ini kosong) daripada minggu lepas. */
export async function beliSemula(minggu) {
  const lepas = tambahHari(minggu, -7), ada = new Set(belanja(minggu).filter(x => x.manual).map(x => x.nama.toLowerCase()));
  let barang = 0, hari = 0;
  for (const x of belanja(lepas).filter(x => x.manual && !ada.has(x.nama.toLowerCase()))) { await tambahBelanja(minggu, x.nama); barang++; }
  if (hariMinggu(minggu).every(t => !Object.values(menu(t).m).flat().length)) for (const t of hariMinggu(lepas)) { const m = menu(t); if (Object.values(m.m).flat().length) { await simpanMenu(tambahHari(t, 7), { m: m.m, masak: m.masak }); hari++; } }
  return { barang, hari };
}

/* ---------- Undi menu malam ---------- */

export function undi(t) {
  const r = D.rekod.get(`undi-${t}`);
  if (!r || r.padam) return null;
  const u = s => { const x = D.rekod.get(`undi-${t}-${s}`); return x && !x.padam && r.data.calon.includes(x.data.r) ? x.data.r : ''; };
  return { calon: r.data.calon.filter(M.dapat), a: u('a'), b: u('b') };
}
export const mulaUndi = (t, siapa) => D.simpan({ id: `undi-${t}`, jenis: 'PELAN', pemilik: 'berdua', tarikh: t, data: { jenis: 'undi', nama: 'Undi menu malam', calon: pilihanSlot(t, 'M', siapa).map(p => p[0].id) } });
export const undiUntuk = (t, s, r) => D.simpan({ id: `undi-${t}-${s}`, jenis: 'PELAN', pemilik: s, tarikh: t, data: { jenis: 'undian', nama: 'Undi', r } });

/* ---------- Rekod makan ---------- */

export const makanHari = (s, t) => D.senarai('MAKANAN', s).filter(r => r.tarikh === t && r.data.jenis === 'makan').sort((a, b) => (a.data.jam || '').localeCompare(b.data.jam || ''));
export const hari = (s, t) => { const r = D.rekod.get(`mh-${s}-${t}`); return r && !r.padam ? r.data : {}; };
export const simpanHari = (s, t, d) => D.simpan({ id: `mh-${s}-${t}`, jenis: 'MAKANAN', pemilik: s, tarikh: t, data: { jenis: 'hari', nama: 'Hari makan', ...hari(s, t), ...d } });
export function ringkasan(s, t) {
  const x = makanHari(s, t).map(r => r.data), baik = new Set(x.flatMap(d => M.dapat(d.r)?.baik || []));
  return { kal: x.reduce((a, d) => a + (d.kal || 0), 0), prot: x.reduce((a, d) => a + (d.prot || 0), 0), bil: x.length, suku: x.filter(d => d.suku).length, luar: x.filter(d => d.luar).length, baik: [...baik], lewat: x.some(d => lewatMalam(d.jam, t)) };
}
export const lewatMalam = (jam, t) => !!jam && !dalamRamadan(t) && (jam >= '21:30' || jam < '04:00');
/** Purata hari yang ada rekod dan tidak ditanda "tanpa kira kalori". */
export function purata(s, hingga = iso(), n = 7) {
  const h = Array.from({ length: n }, (_, i) => tambahHari(hingga, -i)).filter(t => !hari(s, t).tanpaKira).map(t => ringkasan(s, t)).filter(r => r.bil);
  return h.length ? { hari: h.length, kal: Math.round(h.reduce((a, r) => a + r.kal, 0) / h.length), prot: Math.round(h.reduce((a, r) => a + r.prot, 0) / h.length) } : null;
}
// Makan luar: nama, kcal, protein (anggaran satu hidangan biasa)
export const LUAR = [['Nasi lemak bungkus', 400, 10], ['Nasi lemak ayam goreng', 850, 35], ['Nasi campur, 1 lauk 1 sayur', 600, 25], ['Nasi ayam', 600, 30], ['Nasi goreng kampung', 650, 20], ['Nasi kandar biasa', 900, 35], ['Roti canai sekeping', 300, 7], ['Tosei biasa', 200, 5], ['Capati sekeping', 200, 6], ['Mi goreng mamak', 650, 20], ['Mi sup', 400, 18], ['Laksa', 450, 18], ['Char kuey teow', 750, 22], ['Bihun sup', 350, 15], ['Satay ayam 6 cucuk', 270, 20], ['Burger ayam', 450, 20], ['Ayam goreng seketul', 290, 22], ['Kentang goreng sederhana', 340, 4], ['Pizza 2 keping', 540, 22], ['Kuih goreng 2 biji', 250, 3], ['Kuih manis 2 biji', 220, 3], ['Teh tarik', 130, 3], ['Teh O ais', 80, 0], ['Air bergas setin', 140, 0], ['Milo ais', 200, 4], ['Air kosong', 0, 0],
  ['Nasi kerabu ayam', 650, 30], ['Nasi dagang ikan tongkol', 700, 28], ['Nasi berlauk ayam', 550, 25], ['Nasi tomato ayam', 750, 32], ['Nasi biryani ayam', 850, 38], ['Nasi minyak dengan lauk', 750, 30], ['Nasi goreng ayam', 720, 28], ['Nasi goreng pattaya', 820, 30], ['Nasi goreng cina', 630, 20], ['Nasi paprik ayam', 650, 30], ['Nasi ayam penyet', 750, 35], ['Nasi lemak telur mata', 550, 17], ['Nasi putih sepinggan', 260, 5], ['Bubur ayam', 300, 18], ['Lontong', 500, 14], ['Ketupat 2 biji dengan kuah kacang', 420, 10], ['Lemang 3 potong', 380, 6],
  ['Roti canai telur', 400, 13], ['Roti canai pisang', 420, 9], ['Roti bakar kaya 2 keping', 280, 6], ['Roti john', 600, 26], ['Murtabak ayam sekeping', 650, 28], ['Tosei telur', 270, 11], ['Idli 2 biji', 140, 5], ['Vadai sebiji', 100, 4], ['Naan sekeping', 300, 9], ['Naan cheese', 420, 15], ['Ayam tandoori seketul', 260, 30], ['Telur separuh masak 2 biji', 145, 12],
  ['Mi kari', 600, 22], ['Mi rebus', 520, 20], ['Mi bandung', 520, 24], ['Mi Hailam', 550, 24], ['Mi kolok', 520, 20], ['Mi wantan ayam', 450, 20], ['Mi segera sebungkus', 390, 9], ['Maggi goreng', 620, 16], ['Bihun goreng', 520, 14], ['Kuey teow goreng', 680, 20], ['Kuey teow sup', 380, 18], ['Kuey teow kungfu', 600, 24], ['Laksa asam', 430, 20], ['Laksam', 420, 14], ['Soto ayam', 400, 22], ['Pan mee sup', 450, 20], ['Tomyam ayam, sup sahaja', 180, 18], ['Yong tau foo sup, 8 ketul', 350, 24],
  ['Satay daging 6 cucuk', 300, 22], ['Ayam gunting', 600, 32], ['Nugget 6 ketul', 290, 14], ['Burger daging', 480, 24], ['Burger daging berkeju', 550, 28], ['Burger ikan', 400, 16], ['Wrap ayam', 450, 24], ['Kebab ayam', 480, 28], ['Kentang putar kecil', 110, 2], ['Coleslaw kecil', 140, 1], ['Spageti bolognese', 580, 26], ['Spageti carbonara ayam', 780, 30], ['Chicken chop', 800, 42], ['Ikan dan kentang goreng', 780, 32], ['Steak 200 g dengan sayur', 550, 48], ['Sushi 6 keping', 280, 12], ['Set nasi teriyaki ayam', 680, 34], ['Ramen ayam', 600, 30], ['Bibimbap ayam', 600, 28], ['Sandwic telur', 330, 14], ['Sandwic tuna', 340, 18],
  ['Karipap 2 biji', 260, 5], ['Popia basah', 150, 4], ['Popia goreng 2 biji', 280, 5], ['Pisang goreng 3 keping', 330, 3], ['Keropok lekor 5 keping', 280, 10], ['Rojak buah', 280, 4], ['Rojak pasembur', 550, 18], ['Pau ayam', 230, 9], ['Pau kacang merah', 210, 6], ['Dim sum 4 biji', 240, 12], ['Apam balik sepotong', 280, 7], ['Donat', 270, 4], ['Kek coklat sepotong', 380, 5], ['Aiskrim sekon', 220, 4], ['Cendol', 330, 4], ['Ais kacang', 350, 6], ['Jagung rebus', 120, 4], ['Buah potong', 70, 1],
  ['Teh tarik kurang manis', 90, 3], ['Teh O kosong', 2, 0], ['Kopi O', 75, 0], ['Kopi susu', 120, 3], ['Latte tanpa gula', 130, 7], ['Sirap bandung', 180, 3], ['Jus oren', 120, 1], ['Air kelapa', 50, 1], ['Air tebu', 150, 0], ['Teh bubble', 350, 4]];
/** Kumpulan makanan luar untuk memudahkan carian. */
export const kumpLuar = n => /^(Nasi|Bubur|Lontong|Ketupat|Lemang)/.test(n) ? 'Nasi' : /^(Mi|Maggi|Bihun|Kuey|Char|Laks|Soto|Pan mee|Spageti|Ramen|Tomyam|Yong)/.test(n) ? 'Mi dan sup' : /^(Roti|Tosei|Capati|Murtabak|Idli|Vadai|Naan|Ayam tandoori|Telur sep)/.test(n) ? 'Mamak' : /^(Teh|Kopi|Air|Milo|Latte|Sirap|Jus)/.test(n) ? 'Minuman' : /^(Kuih|Karipap|Popia|Pisang|Keropok|Rojak|Pau|Dim|Apam|Donat|Kek|Aiskrim|Cendol|Ais|Jagung|Buah)/.test(n) ? 'Kudapan' : 'Barat dan lain';
export const SAYUR = ['Hijau daun', 'Brokoli/kobis', 'Lobak', 'Tomato', 'Timun', 'Kacang', 'Terung', 'Cendawan', 'Labu', 'Taugeh', 'Lada benggala', 'Ulam'];
export const PANDUAN = {
  'Pasar malam': ['Makan sedikit di rumah dahulu supaya tidak terlalu lapar.', 'Pusing sekali sebelum membeli, kemudian pilih dua sahaja.', 'Pilih satay, sup, jagung rebus, buah potong atau ikan bakar.', 'Kongsi makanan bergoreng dan kuih berdua.', 'Beli air kosong. Jika mahu air manis, minta kurang gula.'],
  'Makanan segera': ['Pilih burger biasa tanpa set. Tukar kentang dengan jagung atau salad.', 'Buang kulit ayam goreng untuk mengurangkan lemak.', 'Minta sos dan mayonis asing.', 'Air kosong menjimatkan sekitar 140 kcal berbanding air bergas.', 'Pastikan premis halal.'],
  'Kedai mamak': ['Capati atau tosei dengan dal lebih ringan daripada roti canai.', 'Minta kuah asing dan sayur lebih.', 'Teh O kurang manis berbanding teh tarik.', 'Lauk bakar atau tandoori lebih ringan daripada bergoreng.']
};
