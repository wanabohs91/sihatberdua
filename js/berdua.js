// Lencana, cabaran berdua, mesej, resepi baru, tabung, peta, anugerah, rehat dan rumusan. Tiada paparan di sini.
import * as D from './data.js';
import * as K from './kira.js';
import * as M from './makan.js';
import * as P from './rancang.js';
import * as L from './latihan.js';
import * as B from './tabiat.js';

const { iso, tambahHari, isnin, no } = K;
const DUA = ['a', 'b'];
export const jenis = j => D.senarai('GANJARAN').filter(r => r.data.jenis === j);
export const simpan = (j, d, id, tarikh = iso()) => D.simpan({ id, jenis: 'GANJARAN', pemilik: 'berdua', tarikh, data: { jenis: j, ...d } });

/* ---------- Ukuran ---------- */

const dalam = (s, a, b) => K.aktiviti(s).filter(r => r.tarikh >= a && r.tarikh <= b);
export const UKUR = {
  minit: ['minit bersenam', (s, a, b) => K.jumlahMinit(s, a, b)], sesi: ['sesi', (s, a, b) => dalam(s, a, b).length],
  hari: ['hari aktif', (s, a, b) => new Set(dalam(s, a, b).map(r => r.tarikh)).size], km: ['km berjalan atau berlari', (s, a, b) => Math.round(L.jumlahKm(s, a, b) * 10) / 10]
};

/* ---------- Lencana ---------- */

/** Senarai lencana seorang. sendiri = false tidak mengira tabiat yang tidak dikongsi. */
export function lencana(s, sendiri = true) {
  const a = K.aktiviti(s), hari = new Set(a.map(r => r.tarikh)), minggu = {}, tempah = [];
  a.forEach(r => { const w = isnin(r.tarikh); minggu[w] = (minggu[w] || 0) + (r.data.minit || 0); });
  let siri = 0, maks = 0; const t = [...hari].sort(); t.forEach((x, i) => { siri = i && K.bezaHari(t[i - 1], x) <= 3 ? siri + 1 : 1; maks = Math.max(maks, siri); });
  const w = Object.values(minggu).filter(m => m >= 150).length, sama = a.filter(r => r.pemilik === 'berdua').length, resepi = new Set(D.senarai('MAKANAN', s).map(r => r.data.r).filter(Boolean)).size;
  const angkat = D.senarai('SENAMAN', s).reduce((j, r) => j + (r.data.item || []).reduce((k, i) => k + (i.kg || 0) * (i.set || 0) * (i.ulang || 0), 0), 0);
  const tambah = (nama, kini, sasar, unit) => tempah.push({ nama, kini, sasar, unit, ada: kini >= sasar });
  [[1, 'Langkah pertama'], [10, 'Mula serasi'], [50, 'Tak boleh berhenti'], [100, 'Kelab 100']].forEach(([n, x]) => tambah(x, a.length, n, 'sesi'));
  [[7, 'Tujuh hari aktif'], [30, 'Sebulan konsisten'], [100, 'Seratus hari aktif']].forEach(([n, x]) => tambah(x, maks, n, 'hari aktif bersambung'));
  [[1, 'Minggu 150'], [4, 'Empat minggu 150'], [12, 'Dua belas minggu 150']].forEach(([n, x]) => tambah(x, w, n, 'minggu cukup 150 minit'));
  [[1, 'Bersenam berdua'], [20, 'Pasangan mantap']].forEach(([n, x]) => tambah(x, sama, n, 'sesi berdua'));
  [[1000, 'Angkat satu tan'], [10000, 'Angkat sepuluh tan']].forEach(([n, x]) => tambah(x, Math.round(angkat), n, 'kg terkumpul'));
  [[10, 'Cuba 10 resepi'], [50, 'Cuba 50 resepi']].forEach(([n, x]) => tambah(x, resepi, n, 'resepi'));
  tambah('Tamat satu program', Object.keys(L.PROGRAM).filter(k => (L.program(s, k)?.siap.length || 0) >= L.jumlahSesi(k)).length, 1, 'program');
  tambah('Tiga ujian bulanan', L.ujian(s).length, 3, 'ujian');
  if (sendiri) {
    const tb = D.senarai('TABIAT', s).filter(r => r.pemilik === s && r.data.jenis === 'hari').map(r => r.data);
    tambah('Cukup air 14 hari', tb.filter(d => d.air >= B.tetapan(s).air).length, 14, 'hari'); tambah('Tidur cukup 14 malam', tb.filter(d => d.tidur >= 7).length, 14, 'malam 7 jam ke atas');
  }
  return tempah;
}

/* ---------- Cabaran berdua ---------- */

export const PRASET = [['Minggu 300 minit', 'minit', 300, 7, 'Sarapan di luar'], ['20 km bersama', 'km', 20, 14, 'Urut kaki'], ['Sebulan 24 sesi', 'sesi', 24, 30, 'Tengok wayang'], ['10 hari aktif seminggu', 'hari', 10, 7, 'Pilih menu malam']];
export function cabaran() {
  return jenis('cabaran').map(r => { const d = r.data, f = UKUR[d.ukur][1], n = Object.fromEntries(DUA.map(s => [s, f(s, d.mula, d.tamat)])), jum = Math.round((n.a + n.b) * 10) / 10;
    return { id: r.id, ...d, n, jum, capai: jum >= d.sasar, luput: d.tamat < iso() && jum < d.sasar }; }).sort((a, b) => a.tamat.localeCompare(b.tamat));
}

/* ---------- Mesej ---------- */

export const MESEJ = ['Bangga dengan awak hari ini.', 'Jom bersenam sekejap petang ini?', 'Terima kasih masak untuk kita.', 'Rehat cukup ya hari ini.', 'Sikit-sikit, lama-lama jadi bukit.', 'Saya sayang awak.', 'Jangan lupa minum air.', 'Kita buat sama-sama.'];
export const mesej = () => jenis('mesej').sort((a, b) => b.data.masa - a.data.masa);
export const belumBaca = s => mesej().filter(r => r.data.dari !== s && !r.data.baca);
export const hantar = (s, teks) => simpan('mesej', { dari: s, teks: teks.trim().slice(0, 300), masa: Date.now() });

/* ---------- Resepi baru minggu ini ---------- */

export function calonResepi(rawak = Math.random) {
  const pernah = new Set([...D.senarai('MAKANAN').map(r => r.data.r), ...D.senarai('PELAN').filter(r => r.data.jenis === 'menu').flatMap(r => Object.values(r.data.m || {}).flat()), ...jenis('resepibaru').map(r => r.data.r)]);
  const s = M.semua().filter(r => r.kat === 'lauk' && !pernah.has(r.id) && !M.kenaAlahan(r, P.alahanMenu()) && !DUA.some(o => M.suka(o, r.id).sorok));
  return s[Math.floor(rawak() * s.length)] || null;
}
export const resepiMinggu = (w = isnin(iso())) => { const r = D.rekod.get(`rb-${w}`); return r && !r.padam && M.dapat(r.data.r) ? r.data : null; };
export const simpanResepiMinggu = (d, w = isnin(iso())) => simpan('resepibaru', { ...(resepiMinggu(w) || {}), ...d }, `rb-${w}`, w);

/* ---------- Tabung ---------- */

export function tabung() {
  const t = D.rekod.get('tabung-utama'), masuk = jenis('simpanan').sort((a, b) => b.tarikh.localeCompare(a.tarikh) || b.ubah - a.ubah), jum = Math.round(masuk.reduce((a, r) => a + r.data.rm, 0) * 100) / 100, d = t && !t.padam ? t.data : null;
  const bulan = d?.tarikh > iso() ? Math.max(1, Math.ceil(K.bezaHari(iso(), d.tarikh) / 30.4)) : 0;
  return { d, masuk, jum, baki: d ? Math.max(0, d.sasar - jum) : 0, sebulan: d && bulan ? Math.max(0, d.sasar - jum) / bulan : 0 };
}

/* ---------- Tempat ---------- */

// Peta petak: [lajur, baris]. Kedudukan kira-kira, bukan peta sebenar.
export const NEGERI = { Perlis: [0, 0, 'PLS'], Kedah: [1, 0, 'KDH'], 'Pulau Pinang': [0, 1, 'PNG'], Perak: [1, 1, 'PRK'], Kelantan: [2, 1, 'KTN'], Terengganu: [3, 1, 'TRG'], Selangor: [1, 2, 'SGR'], 'Kuala Lumpur': [2, 2, 'KUL'], Pahang: [3, 2, 'PHG'], Putrajaya: [1, 3, 'PJY'], 'Negeri Sembilan': [2, 3, 'NSN'], Melaka: [2, 4, 'MLK'], Johor: [3, 4, 'JHR'], Sarawak: [5, 4, 'SWK'], Labuan: [5, 3, 'LBN'], Sabah: [6, 3, 'SBH'] };
export const tempat = () => jenis('tempat').sort((a, b) => b.tarikh.localeCompare(a.tarikh));

/* ---------- Anugerah bulanan ---------- */

export function anugerah(bulan) {
  const a = `${bulan}-01`, akhir = b => { const d = K.dariIso(`${b}-01`); return iso(new Date(d.getFullYear(), d.getMonth() + 1, 0, 12)); }, z = akhir(bulan), lepas = tambahHari(a, -1).slice(0, 7);
  const x = [['Paling konsisten', s => UKUR.hari[1](s, a, z), 'hari aktif'], ['Paling banyak minit', s => K.jumlahMinit(s, a, z), 'minit'], ['Kaki paling jauh', s => UKUR.km[1](s, a, z), 'km'], ['Paling kuat', s => Math.round(K.bebanMinggu(s, a, z)), 'kg diangkat'],
    ['Peningkatan terbaik', s => Math.max(0, K.jumlahMinit(s, a, z) - K.jumlahMinit(s, `${lepas}-01`, akhir(lepas))), 'minit lebih dari bulan sebelumnya']];
  const hasil = x.map(([nama, f, unit]) => { const n = { a: f('a'), b: f('b') }; return n.a || n.b ? { nama, unit, siapa: n.a === n.b ? 'berdua' : n.a > n.b ? 'a' : 'b', nilai: Math.max(n.a, n.b) } : null; }).filter(Boolean);
  for (const s of DUA) if (hasil.length && !hasil.some(h => [s, 'berdua'].includes(h.siapa))) { const n = UKUR.sesi[1](s, a, z); hasil.push(n ? { nama: 'Semangat tidak putus', unit: 'sesi', siapa: s, nilai: n } : { nama: 'Penyokong setia', unit: '', siapa: s, nilai: 0 }); }
  return hasil;
}

/* ---------- Rehat bersama ---------- */

export const IDEA_REHAT = ['Jalan santai di taman, tanpa kira langkah', 'Regang berdua 10 minit', 'Berkelah dengan bekal ringan', 'Piknik di tepi pantai atau sungai', 'Tidur petang tanpa jam loceng', 'Main board game atau kad', 'Rendam kaki sambil berbual', 'Lawat kampung atau keluarga', 'Masak satu resepi baru perlahan-lahan', 'Letak telefon jauh selama dua jam'];
export const rehat = t => { const r = D.rekod.get(`rehat-${t}`); return r && !r.padam ? r.data : null; };
export const rehatAkan = () => jenis('rehat').filter(r => r.tarikh >= iso()).sort((a, b) => a.tarikh.localeCompare(b.tarikh));

/* ---------- Rumusan mingguan ---------- */

/** Minggu lengkap terakhir (Isnin hingga Ahad) bagi seorang, dengan satu cadangan. */
export function rumusan(s, mula = tambahHari(isnin(iso()), -7)) {
  const tamat = tambahHari(mula, 6), m0 = tambahHari(mula, -7), t0 = tambahHari(mula, -1), u = (k, a, b) => UKUR[k][1](s, a, b);
  const x = { mula, tamat, minit: u('minit', mula, tamat), minitLepas: u('minit', m0, t0), sesi: u('sesi', mula, tamat), hari: u('hari', mula, tamat), km: u('km', mula, tamat), makan: P.purata(s, tamat), tabiat: B.purata(s, mula, tamat) };
  const b = D.senarai('BERAT', s).filter(r => r.data.kg), kg = t => b.find(r => r.tarikh <= t)?.data.kg, ada = b.some(r => r.tarikh >= mula && r.tarikh <= tamat);
  x.berat = ada && kg(t0) ? Math.round((kg(tamat) - kg(t0)) * 10) / 10 : null;
  x.sayur = Array.from({ length: 7 }, (_, i) => P.hari(s, tambahHari(mula, i)).sayur?.length || 0).filter(n => n >= 3).length;
  x.cadang = !x.sesi ? 'Mulakan dengan satu sesi 5 minit sahaja minggu ini.' : x.tabiat.tidur && x.tabiat.tidur.nilai < 6.5 ? 'Cuba tidur 30 minit lebih awal minggu ini.' : x.minit < 150 ? `Tambah ${no(150 - x.minit, 0)} minit lagi untuk cukup 150. Jalan pantas pun dikira.`
    : x.hari >= 7 ? 'Bagus. Ambil sekurang-kurangnya sehari rehat minggu ini.' : x.berat !== null && x.berat < -1 ? 'Berat turun agak laju. Pastikan makan cukup.' : 'Kekalkan rentak ini.';
  x.kosong = !x.sesi && !x.makan && !x.tabiat.air && !x.tabiat.tidur;
  return x;
}
