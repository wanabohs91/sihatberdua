// Rancangan gim 12 minggu, anggaran berat maksimum sekali angkat dan ujian tindak balas. Tiada paparan di sini.
import * as D from './data.js';
import * as E from './berdua.js';
import { iso, beratKini } from './kira.js';

/* ---------- Gim 12 minggu: seluruh badan, tiga hari seminggu ---------- */
// Kunci: nama, pengganti jika mesin digunakan orang, cara ringkas, utama (angkat berat pada minggu 9 hingga 11).
export const ANGKAT = {
  squat: ['Barbell squat', 'Goblet squat atau leg press', 'Bar di belakang bahu, dada tegak, turun sejauh yang selesa. Guna palang keselamatan.', 1],
  bench: ['Bench press', 'Dumbbell press atau mesin chest press', 'Belikat rapat ke bangku, turunkan bar ke tengah dada. Minta orang jaga jika berat.', 1],
  row: ['Seated cable row', 'Dumbbell row', 'Duduk tegak, tarik ke pusat, rapatkan belikat.'],
  rdl: ['Romanian deadlift', 'Dumbbell Romanian deadlift', 'Tolak pinggul ke belakang, bar dekat dengan kaki, belakang lurus.'],
  plank: ['Plank', 'Dead bug', 'Tahan 30 hingga 45 saat. Badan lurus dan nafas biasa.', 0, 'saat'],
  deadlift: ['Deadlift', 'Trap bar atau kettlebell deadlift', 'Bar dekat tulang kering, ketatkan perut, tolak lantai dengan kaki.', 1],
  ohp: ['Overhead press', 'Dumbbell shoulder press', 'Ketatkan punggung, tolak lurus ke atas, jangan melentik.', 1],
  lat: ['Lat pulldown', 'Pull-up berbantu', 'Tarik bar ke atas dada, siku ke bawah.'],
  lunge: ['Dumbbell lunge', 'Split squat', 'Langkah terkawal, lutut belakang hampir ke lantai. Kira setiap kaki.'],
  pallof: ['Pallof press', 'Side plank', 'Tolak kabel lurus ke depan, jangan biar badan berpusing.'],
  legpress: ['Leg press', 'Goblet squat', 'Tapak kaki rata, jangan kunci lutut di atas.', 1],
  incline: ['Incline dumbbell press', 'Incline push-up', 'Bangku condong 30 darjah, tolak ke atas dada.', 1],
  dbrow: ['Dumbbell row', 'Mesin row', 'Satu tangan di bangku, tarik dumbbell ke pinggul.'],
  thrust: ['Hip thrust', 'Glute bridge', 'Belakang atas di bangku, tolak pinggul hingga badan rata.'],
  face: ['Face pull', 'Band pull-apart', 'Tali separas muka, tarik ke arah telinga.'],
  calf: ['Calf raise', 'Calf raise di tangga', 'Naik penuh, turun perlahan.']
};
const HARI = [['A', ['squat', 'bench', 'row', 'rdl', 'plank']], ['B', ['deadlift', 'ohp', 'lat', 'lunge', 'pallof']], ['C', ['legpress', 'incline', 'dbrow', 'thrust', 'face', 'calf']]];
// Hingga minggu: nama, [set, ulangan, rehat] utama, [set, ulangan, rehat] lain, panduan.
const FASA = [[4, 'Belajar gaya', [3, '10 hingga 12', '90 saat'], [3, '12 hingga 15', '60 saat'], 'Berat ringan. Berhenti dengan dua atau tiga ulangan masih berbaki.'], [8, 'Bina otot', [4, '8 hingga 10', '2 minit'], [3, '10 hingga 12', '90 saat'], 'Tambah sedikit berat apabila semua set siap dengan kemas.'],
  [11, 'Bina kekuatan', [4, '5 hingga 6', '3 minit'], [3, '8 hingga 10', '90 saat'], 'Lebih berat, ulangan kurang. Panaskan badan dengan dua set ringan.'], [12, 'Minggu ringan', [2, '8', '90 saat'], [2, '10', '60 saat'], 'Guna kira-kira 60% berat biasa. Badan pulih sebelum pusingan baru.']];
export const JUM = 36;
export function hari(n) {
  const minggu = Math.ceil(n / 3), [huruf, ids] = HARI[(n - 1) % 3], [, fasa, utama, lain, panduan] = FASA.find(f => minggu <= f[0]);
  return { n, minggu, huruf, fasa, panduan, ringan: minggu === 12, angkat: ids.map(id => { const [nama, ganti, cara, u, unit] = ANGKAT[id], [set, ulang, rehat] = u ? utama : lain; return { id, nama, ganti, cara, set, ulang: unit ? '30 hingga 45 saat' : ulang, rehat, tanpaKg: !!unit }; }) };
}
const idG = s => `gim-${s}`, rekod = s => { const r = D.rekod.get(idG(s)); return r && !r.padam ? r : null; };
export const siap = s => rekod(s)?.data.siap || {};
export const kg = s => rekod(s)?.data.kg || {};
export const seterusnya = s => { const a = siap(s); for (let n = 1; n <= JUM; n++) if (!a[n]) return n; return 0; };
const pusingan = s => rekod(s)?.data.pusingan || 1, idSesi = (s, n) => `gim-${s}-${pusingan(s)}-${n}`;
const tulis = (s, d) => D.simpan({ id: idG(s), jenis: 'CABARAN', pemilik: s, tarikh: rekod(s)?.tarikh || iso(), data: { jenis: 'gim', nama: 'Gim 12 minggu', siap: siap(s), kg: kg(s), pusingan: pusingan(s), ...d } });
/** Simpan berat dan tanda sesi siap. Minit masuk ke rekod senaman. Minggu ringan tidak menukar berat biasa. */
export async function simpanSesi(s, n, berat, minit) {
  if (!(n >= 1 && n <= JUM)) throw new Error('Sesi tidak sah.');
  if (!(minit >= 5 && minit <= 240)) throw new Error('Minit mesti antara 5 dan 240.');
  const w = {}; for (const [k, v] of Object.entries(berat)) if (ANGKAT[k] && v > 0) { if (v > 500) throw new Error(`Semak berat ${ANGKAT[k][0]}.`); w[k] = v; }
  await tulis(s, { siap: { ...siap(s), [n]: iso() }, kg: hari(n).ringan ? kg(s) : { ...kg(s), ...w } });
  const b = beratKini(s), x = hari(n);
  return D.simpan({ id: idSesi(s, n), jenis: 'KARDIO', pemilik: s, tarikh: iso(), data: { aktiviti: 'Lain-lain', namaLain: `Gim minggu ${x.minggu} hari ${x.huruf}`, minit, skala: 2, ...(b ? { kal: Math.round(5 * b * minit / 60), ukurSiapa: s } : {}) } });
}
export async function batal(s, n) { const { [n]: _, ...lain } = siap(s), id = idSesi(s, n); await tulis(s, { siap: lain }); if (D.rekod.get(id)) await D.padam(id); }
export const semula = s => tulis(s, { siap: {}, pusingan: pusingan(s) + 1 });

/* ---------- Berat maksimum sekali angkat ---------- */

/** Purata formula Epley dan Brzycki, untuk 1 hingga 10 ulangan. */
export function rm(berat, ulang) {
  if (!(berat > 0 && berat <= 600)) throw new Error('Isi berat antara 1 dan 600 kg.');
  if (!(Number.isInteger(ulang) && ulang >= 1 && ulang <= 10)) throw new Error('Ulangan mesti antara 1 dan 10.');
  return ulang === 1 ? berat : (berat * (1 + ulang / 30) + berat * 36 / (37 - ulang)) / 2;
}
export const PERATUS = [[95, '2'], [90, '4'], [85, '6'], [80, '8'], [75, '10'], [70, '12'], [60, '15 ke atas']];
export const bundar = x => Math.round(x / 2.5) * 2.5;

/* ---------- Tindak balas ---------- */

export const CUBA = 5;
/** Purata lima cubaan dalam milisaat. Bawah 100 ms dikira meneka. */
export function simpanReaksi(s, ms) { if (ms.length !== CUBA || ms.some(x => x < 100)) throw new Error('Cubaan tidak sah.'); return E.simpan('reaksi', { siapa: s, ms: Math.round(ms.reduce((a, b) => a + b, 0) / CUBA), laju: Math.round(Math.min(...ms)) }); }
export const reaksi = s => E.jenis('reaksi').filter(r => r.data.siapa === s).sort((a, b) => b.tarikh.localeCompare(a.tarikh) || b.ubah - a.ubah);
export const terbaik = s => { const a = reaksi(s).map(r => r.data.ms); return a.length ? Math.min(...a) : 0; };
