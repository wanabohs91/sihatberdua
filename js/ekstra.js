// Senaman tambahan, aktiviti berdua, ringkasan dan kalendar satu paparan. Tiada paparan di sini.
import * as D from './data.js';
import * as K from './kira.js';
import * as C from './kitaran.js';
import * as E from './berdua.js';
import * as P from './rancang.js';
import * as M from './makan.js';
import * as L from './latihan.js';
import * as R from './ramadan.js';
import * as S from './sekolah.js';
import { PETA, perluElak } from './senaman.js';

const { iso, tambahHari, bezaHari } = K, T = () => D.meta.tetapan;

/* ---------- Tahap naik sendiri ---------- */

export const TANGGA = [[1, 'ringan'], [1, 'sederhana'], [2, 'sederhana'], [2, 'berat'], [3, 'berat'], [3, 'power']]; // [tahap, intensiti]
export const tangga = () => { const t = T().tangga; return t && t.i >= 0 && t.i < TANGGA.length ? t : { i: Math.max(0, TANGGA.findIndex(([a]) => a === (T().autoTahap || 2))), sejak: 0 }; };
/** Tiga sesi "ringan" berturut-turut, atau enam "sesuai", naik satu. Dua "berat" berturut-turut, turun satu. */
export function kiraTangga(s, t = tangga()) {
  const r = D.senarai('SENAMAN', s).filter(x => x.data.rasa && (x.ubah || 0) > t.sejak).sort((a, b) => b.tarikh.localeCompare(a.tarikh) || b.ubah - a.ubah).map(x => x.data.rasa), siri = (n, f) => r.length >= n && r.slice(0, n).every(f);
  if (siri(2, x => x === 'berat') && t.i > 0) return -1;
  if ((siri(3, x => x === 'ringan') || siri(6, x => x !== 'berat')) && t.i < TANGGA.length - 1) return 1;
  return 0;
}

/* ---------- Sakit belakang dan hari hujan ---------- */

export const BELAKANG = [
  ['Mula lembut', 'Untuk hari yang masih rasa ketat', { kerja: 25, rehat: 25, cycle: 2, intensiti: 'ringan', ids: ['b-cat-cow', 'b-glute-bridge', 'b-dead-bug', 'b-bird-dog'] }],
  ['Kuatkan pinggang', 'Tiga kali seminggu selepas sakit reda', { kerja: 35, rehat: 25, cycle: 2, intensiti: 'sederhana', ids: ['b-bird-dog', 'b-side-plank', 'b-glute-bridge', 'b-dead-bug', 'b-wall-sit'] }],
  ['Kekal kuat', 'Untuk elak sakit berulang', { kerja: 40, rehat: 20, cycle: 3, intensiti: 'sederhana', ids: ['b-bird-dog', 'b-side-plank', 'b-single-leg-glute-bridge', 'b-plank', 'b-dead-bug', 'b-calf-raise'] }]
];
export const HUJAN = [
  ['Kardio senyap', 'Tiada lompatan, sesuai untuk rumah bertingkat', { kerja: 40, rehat: 20, cycle: 3, intensiti: 'berat', ids: ['b-step-jack', 'b-shadow-boxing', 'b-mountain-climber', 'b-lateral-shuffle', 'b-burpee-tanpa-lompat'] }],
  ['Kardio rancak', 'Ada lompatan', { kerja: 30, rehat: 30, cycle: 3, intensiti: 'berat', ids: ['b-jumping-jack', 'b-high-knees', 'b-skater', 'b-butt-kick', 'b-squat'] }],
  ['Seluruh badan', 'Kekuatan tanpa alat', { kerja: 35, rehat: 25, cycle: 3, intensiti: 'sederhana', ids: ['b-squat', 'b-incline-push-up', 'b-reverse-lunge', 'b-plank', 'b-glute-bridge'] }]
];
/** Cycle siap untuk pembina, tanpa senaman yang bercanggah dengan kecederaan. */
export const cycleSiap = ([nama, , { ids, ...x }], cedera = []) => ({ nama, ...x, item: ids.filter(i => PETA[i] && !perluElak(PETA[i], cedera)).map(id => ({ id })) });
export const hujan = x => !!x && ((x.kod >= 51 && x.kod < 100) || x.hujan >= 60);

/* ---------- Kerja rumah ---------- */
// MET daripada kategori kerja rumah biasa. Hanya kerja sekurang-kurangnya sederhana (3 ke atas).
export const RUMAH = [['Mop lantai', 3.5], ['Vakum dan sapu', 3.3], ['Cuci bilik air', 3.5], ['Cuci kereta', 3.5], ['Lap tingkap', 3.2], ['Berkebun', 3.8], ['Potong rumput', 5.5], ['Basuh baju dengan tangan', 4], ['Kemas dan alih perabot', 5.8], ['Angkat barang naik tangga', 7.5]];
export const simpanRumah = (s, i, minit, t = iso()) => { const [n, met] = RUMAH[i], kg = K.beratKini(s); return D.simpan({ jenis: 'KARDIO', pemilik: s, tarikh: t, data: { aktiviti: 'Lain-lain', namaLain: n, minit, rumah: true, skala: 2, ...(kg ? { kal: Math.round(met * kg * minit / 60), ukurSiapa: s } : {}) } }); };

/* ---------- Berdua ---------- */
// Idea, minit, RM anggaran untuk berdua, jenis.
export const DATING = [['Jalan pagi di taman, sarapan bekal', 60, 5, 'Luar'], ['Naik bukit dekat rumah', 90, 10, 'Luar'], ['Sewa basikal di taman', 60, 20, 'Luar'], ['Berkelah tepi pantai, bekal buah', 120, 20, 'Luar'], ['Tengok matahari terbit', 60, 5, 'Luar'], ['Kayak di tasik', 60, 40, 'Luar'], ['Mandi air terjun', 120, 20, 'Luar'], ['Jalan malam di bandar lama', 60, 10, 'Luar'], ['Kutip barang basah di pasar tani bersama', 60, 30, 'Luar'], ['Lawat taman botani', 90, 15, 'Luar'],
  ['Main badminton satu lawan satu', 60, 20, 'Aktif'], ['Boling, yang kalah belanja air kosong', 60, 40, 'Aktif'], ['Berenang bersama', 60, 20, 'Aktif'], ['Main ping pong', 45, 10, 'Aktif'], ['Panjat dinding dalaman', 90, 80, 'Aktif'], ['Main luncur ais', 90, 70, 'Aktif'], ['Ikut kelas zumba', 60, 20, 'Aktif'], ['Fun run berdua', 60, 80, 'Aktif'],
  ['Masak resepi baru bersama', 60, 25, 'Rumah'], ['Pertandingan masak, bahan sama', 60, 30, 'Rumah'], ['Regang berdua sebelum tidur', 15, 0, 'Rumah'], ['Main board game tanpa telefon', 60, 0, 'Rumah'], ['Tanam pokok herba di balkoni', 45, 20, 'Rumah'], ['Tengok gambar lama, cerita semula', 45, 0, 'Rumah'], ['Buat smoothie bowl paling cantik', 30, 15, 'Rumah'], ['Rendam kaki dan urut', 30, 5, 'Rumah'],
  ['Pergi perpustakaan, pilih buku untuk pasangan', 90, 5, 'Santai'], ['Muzium atau galeri', 90, 15, 'Santai'], ['Solat jemaah, kemudian sarapan', 60, 15, 'Santai'], ['Ziarah ibu bapa bawa buah', 120, 25, 'Santai']];
export const RODA = { 'Siapa buat': ['Suami', 'Isteri', 'Berdua', 'Berdua'], 'Makan apa': ['Ikan', 'Ayam', 'Sup', 'Mi', 'Telur', 'Tauhu dan sayur'], 'Senaman apa': ['Jalan pantas', 'Kekuatan', 'Regangan', 'Badminton', 'Berenang', 'Dadu senaman'], 'Hadiah kecil': ['Urut 10 minit', 'Pilih filem', 'Bebas cuci pinggan', 'Sarapan di katil', 'Buah kegemaran', 'Pelukan lama'] };
/** Pilih satu dan kira sudut akhir roda supaya anak panah di atas berhenti pada pilihan itu. */
export function putar(n, asal = 0, rawak = Math.random) { const i = Math.floor(rawak() * n), l = 360 / n, tengah = i * l + l / 2, kini = ((asal % 360) + 360) % 360; return { i, sudut: asal + 1800 + ((360 - tengah - kini) % 360 + 360) % 360 }; }

export const penting = () => E.jenis('tarikhpenting');
/** Tarikh penting akan datang, yang berulang dikira pada tahun seterusnya. */
export function pentingAkan(kini = iso(), had = 366) {
  return penting().map(r => { let t = r.tarikh; if (r.data.ulang) { const y = +kini.slice(0, 4), pada = n => { const x = `${n}${r.tarikh.slice(4)}`; return x.endsWith('02-29') && new Date(n, 1, 29).getMonth() !== 1 ? `${n}-02-28` : x; }; t = pada(y); if (t < kini) t = pada(y + 1); if (t < r.tarikh) t = r.tarikh; } return { id: r.id, nama: r.data.nama, t, lagi: bezaHari(kini, t), ke: r.data.ulang ? +t.slice(0, 4) - +r.tarikh.slice(0, 4) : 0 }; }).filter(x => x.lagi >= 0 && x.lagi <= had).sort((a, b) => a.t.localeCompare(b.t));
}
/** Peta aktiviti: minggu Isnin hingga Ahad, nilai '', a, b atau ab. */
export function peta(minggu = 26, kini = iso()) {
  const mula = tambahHari(K.isnin(kini), -7 * (minggu - 1)), A = new Set(K.aktiviti('a').map(r => r.tarikh)), B = new Set(K.aktiviti('b').map(r => r.tarikh));
  return Array.from({ length: minggu * 7 }, (_, i) => { const t = tambahHari(mula, i); return { t, n: t > kini ? null : (A.has(t) ? 'a' : '') + (B.has(t) ? 'b' : '') }; });
}
export const percutian = () => E.jenis('percutian').sort((a, b) => b.data.mula.localeCompare(a.data.mula));
export const simpanPercutian = (id, d) => { const r = id && D.rekod.get(id), x = { rancang: {}, barang: [], ...(r?.data || {}), ...d }; if (x.tamat < x.mula) throw new Error('Tarikh balik mesti selepas tarikh pergi.'); if (bezaHari(x.mula, x.tamat) > 30) throw new Error('Rancang paling lama 31 hari.'); return E.simpan('percutian', x, id || undefined, x.mula); };
export const AKTIF = ['Jalan pagi', 'Hiking', 'Berenang', 'Snorkeling', 'Basikal', 'Jalan bandar', 'Kayak', 'Pasar pagi', 'Air terjun', 'Regang sebelum tidur', 'Rehat'], BARANG = ['Kasut sukan', 'Baju sukan', 'Botol air', 'Topi dan sunblock', 'Baju renang', 'Ubat dan supplement', 'Telekung dan sejadah', 'Pengecas', 'Resistance band', 'Snek sihat'];

/* ---------- Ringkasan ---------- */

export function tahunan(s, tahun, sendiri = true) {
  const a = `${tahun}-01-01`, z = `${tahun}-12-31`, r = K.aktiviti(s).filter(x => x.tarikh >= a && x.tarikh <= z), bulan = Array.from({ length: 12 }, (_, i) => Math.round(r.filter(x => +x.tarikh.slice(5, 7) === i + 1).reduce((t, x) => t + (x.data.minit || 0), 0))), kira = {};
  for (const x of r) for (const n of x.jenis === 'KARDIO' ? [x.data.namaLain || x.data.aktiviti] : (x.data.item || []).map(i => PETA[i.id]?.nama).filter(Boolean)) kira[n] = (kira[n] || 0) + 1;
  const berat = sendiri ? D.senarai('BERAT', s).filter(x => x.data.kg && x.tarikh >= a && x.tarikh <= z).sort((x, y) => x.tarikh.localeCompare(y.tarikh)).map(x => x.data.kg) : [], maks = Math.max(...bulan);
  return { sesi: r.length, minit: bulan.reduce((x, y) => x + y, 0), hari: new Set(r.map(x => x.tarikh)).size, km: Math.round(L.jumlahKm(s, a, z) * 10) / 10, bulan, terbaik: maks ? bulan.indexOf(maks) : -1, kerap: Object.entries(kira).sort((x, y) => y[1] - x[1]).slice(0, 3), sama: r.filter(x => x.pemilik === 'berdua').length, berat: berat.length > 1 ? Math.round((berat.at(-1) - berat[0]) * 10) / 10 : null, resepi: new Set(D.senarai('MAKANAN', s).filter(x => x.tarikh >= a && x.tarikh <= z).map(x => x.data.r).filter(Boolean)).size };
}

/* ---------- Kalendar satu paparan ---------- */

export const JENIS = { aktif: 'Senaman', temu: 'Appointment dan tarikh', cuti: 'Cuti dan perjalanan', ibadah: 'Puasa dan hari besar', period: 'Period' };
/** Semua perkara pada satu hari: [{ j: jenis, x: teks, a, v }]. besar = hasil I.hariBesar untuk julat itu. */
export function padaHari(s, t, { besar = [], nama = x => x } = {}) {
  const x = [], tambah = (j, teks, a, v) => x.push({ j, x: teks, a, v }), kini = iso(), isteri = D.profil(s).jantina === 'P';
  for (const r of [...D.senarai('SENAMAN'), ...D.senarai('KARDIO')]) if (r.tarikh === t) tambah('aktif', `${r.pemilik === 'berdua' ? 'Berdua' : nama(r.pemilik)}: ${r.data.nama || r.data.namaLain || r.data.aktiviti}, ${K.no(r.data.minit, 0)} minit`);
  for (const r of D.senarai('APPOINTMENT')) if (r.tarikh === t) tambah('temu', `${r.data.masa || ''} ${r.data.nama}, ${nama(r.pemilik)}`.trim(), 'appBorang', r.id);
  for (const p of penting()) if (p.tarikh === t || p.data.ulang && t > p.tarikh && t.slice(5) === p.tarikh.slice(5)) tambah('temu', p.data.nama, 'ekPenting');
  const r = E.rehat(t); if (r) tambah('cuti', r.idea);
  for (const p of percutian()) if (t >= p.data.mula && t <= p.data.tamat) tambah('cuti', `${p.data.nama}${p.data.rancang[t]?.length ? `: ${p.data.rancang[t].join(', ')}` : ''}`, 'ekCutiBuka', p.id);
  const c = S.tetapan().hidup && S.cutiPada(t); if (c) tambah('cuti', c.nama);
  for (const b of besar) if (b.t === t) tambah('ibadah', `${b.nama}${b.rasmi ? '' : ' (jangkaan)'}`);
  if (R.jejak(s, t).status === 'puasa' || ['sunat', 'ganti', 'syawal'].some(k => R.ada(k, s, t))) tambah('ibadah', 'Puasa');
  if (isteri) { const j = C.jangka(s); if (C.dalamPeriod(s, t)) { if (t <= kini) tambah('period', 'Period', 'ktBuka'); } else if (j && t > kini && t >= j.mula && t <= j.tamat) tambah('period', 'Period dijangka', 'ktBuka'); }
  return x;
}
export const menuHari = t => P.slotHari(t).map(([k, n]) => [n, P.isiSlot(t, k).map(i => M.dapat(i).nama)]).filter(x => x[1].length);
