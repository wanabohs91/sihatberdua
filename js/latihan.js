// Program latihan, larian, regangan, ujian bulanan, medal maya, acara dan cuaca. Tiada paparan di sini.
import * as D from './data.js';
import * as K from './kira.js';
import { PETA, perluElak } from './senaman.js';
import { bacaTarikh } from './sekolah.js';

const { iso, tambahHari, no } = K;

/* ---------- Program ---------- */

const HARI_KUAT = [
  ['Kaki dan core', ['b-squat', 'b-knee-push-up', 'b-glute-bridge', 'b-plank', 'b-step-jack']],
  ['Badan atas dan imbangan', ['b-reverse-lunge', 'b-shoulder-tap', 'b-bird-dog', 'b-calf-raise', 'b-mountain-climber']],
  ['Seluruh badan', ['b-sumo-squat', 'b-incline-push-up', 'b-dead-bug', 'b-superman', 'b-high-knees']]
];
const GANTI_KUAT = ['b-glute-bridge', 'b-bird-dog', 'b-dead-bug', 'b-calf-raise', 'b-step-jack', 'b-wall-sit', 'b-heel-touch', 'b-arm-circle', 'b-wall-angel', 'b-cat-cow'];
const SET_KUAT = [{ kerja: 30, rehat: 30, cycle: 2, intensiti: 'sederhana' }, { kerja: 30, rehat: 30, cycle: 3, intensiti: 'sederhana' }, { kerja: 40, rehat: 20, cycle: 3, intensiti: 'berat' }, { kerja: 40, rehat: 20, cycle: 4, intensiti: 'berat' }];

const lj = (lari, jalan, ulang) => ({ teks: `Lari ${no(lari)} minit, jalan ${no(jalan)} minit. Ulang ${ulang} kali.`, minit: Math.round((lari + jalan) * ulang) + 10 });
const terus = m => ({ teks: `Lari perlahan ${m} minit tanpa henti.`, minit: m + 10 });
const tiga = x => [x, x, x];
const LIMA = [tiga(lj(1, 1.5, 8)), tiga(lj(1.5, 2, 6)), tiga(lj(2, 1.5, 7)), tiga(lj(3, 1.5, 5)), tiga(lj(5, 2, 4)), tiga(lj(8, 2, 3)),
  [lj(12, 2, 2), lj(12, 1, 2), { teks: 'Lari 15 minit, jalan 1 minit, lari 10 minit.', minit: 36 }], [terus(20), terus(22), terus(25)], [terus(28), terus(30), { teks: 'Lari 5 km ikut rentak sendiri.', minit: 50, km: 5 }]];
const mudah = km => ({ teks: `Lari mudah ${no(km)} km. Masih boleh berbual.`, minit: Math.round(km * 8), km });
const laju = (n, m) => ({ teks: `Lari laju ${m} minit, jalan 2 minit. Ulang ${n} kali.`, minit: n * (m + 2) + 10 });
const jauh = km => ({ teks: `Lari jauh ${no(km)} km, perlahan.`, minit: Math.round(km * 8), km });
const SEPULUH = [[mudah(3), laju(5, 1), jauh(5)], [mudah(3), laju(6, 1), jauh(6)], [mudah(4), laju(5, 2), jauh(6.5)], [mudah(4), laju(6, 2), jauh(7.5)],
  [mudah(3), laju(4, 1), jauh(6)], [mudah(4), laju(5, 3), jauh(8)], [mudah(5), laju(5, 3), jauh(9)], [mudah(3), { teks: 'Jalan pantas 20 minit sahaja. Simpan tenaga.', minit: 20 }, { teks: 'Lari 10 km ikut rentak sendiri.', minit: 85, km: 10 }]];

export const PROGRAM = {
  kuat: { nama: 'Kekuatan 4 minggu', ringkas: '3 sesi seminggu di rumah, tanpa alat', minggu: SET_KUAT.map(s => HARI_KUAT.map(([n]) => ({ teks: `${n}. ${s.kerja} saat buat, ${s.rehat} saat rehat, ${s.cycle} cycle.` }))) },
  lima: { nama: '0 ke 5 km', ringkas: '9 minggu, 3 sesi seminggu, bermula dengan jalan-lari', lari: true, minggu: LIMA },
  sepuluh: { nama: '5 ke 10 km', ringkas: '8 minggu, 3 sesi seminggu. Mula selepas boleh lari 5 km', lari: true, minggu: SEPULUH }
};
export const INTERVAL = [['Baru mula', 'Lari 30 saat, jalan 90 saat. Ulang 8 kali.', 26], ['Selesa', 'Lari 2 minit, jalan 1 minit. Ulang 7 kali.', 31], ['Laju pendek', 'Lari laju 1 minit, jalan 1 minit. Ulang 10 kali.', 30], ['Piramid', 'Lari 1, 2, 3, 2, 1 minit. Jalan 1 minit di antaranya.', 24]];

export const program = (s, k) => { const r = D.rekod.get(`prog-${s}-${k}`); return r && !r.padam ? r.data : null; };
export const mulaProgram = (s, k) => D.simpan({ id: `prog-${s}-${k}`, jenis: 'CABARAN', pemilik: s, tarikh: iso(), data: { jenis: 'program', nama: PROGRAM[k].nama, siap: [] } });
export const jumlahSesi = k => PROGRAM[k].minggu.reduce((a, m) => a + m.length, 0);
export function tandaProgram(s, k, sesi, siap) {
  const r = D.rekod.get(`prog-${s}-${k}`);
  if (!r || r.padam) return null;
  const a = new Set(r.data.siap); siap ?? !a.has(sesi) ? a.add(sesi) : a.delete(sesi);
  return D.simpan({ ...r, data: { ...r.data, siap: [...a] } });
}
/** Sesi pertama yang belum siap: { m, i, sesi, kunci } atau null jika tamat. */
export function sesiSeterusnya(s, k) {
  const p = program(s, k);
  if (!p) return null;
  for (const [m, w] of PROGRAM[k].minggu.entries()) for (const [i, sesi] of w.entries()) if (!p.siap.includes(`${m + 1}-${i + 1}`)) return { m, i, sesi, kunci: `${m + 1}-${i + 1}` };
  return null;
}
/** Cycle bagi satu sesi kekuatan, dengan senaman yang menyakitkan kecederaan ditukar. */
export function cycleKuat(m, i, cedera = []) {
  const [n, ids] = HARI_KUAT[i], baik = ids.filter(x => !perluElak(PETA[x], cedera));
  for (const g of GANTI_KUAT) if (baik.length < 5 && !baik.includes(g) && !perluElak(PETA[g], cedera)) baik.push(g);
  return { nama: `Kekuatan M${m + 1}: ${n}`, item: baik.map(id => ({ id })), ...SET_KUAT[m], prog: `kuat:${m + 1}-${i + 1}` };
}

/* ---------- Ramalan dan ujian ---------- */

const LARI = ['Joging', 'Treadmill'], KAKI = ['Joging', 'Treadmill', 'Brisk walk', 'Hiking'];
/** Formula Riegel: masa2 = masa1 × (jarak2 / jarak1)^1.06, daripada larian terbaik 60 hari lepas. */
export function ramal(s, km = 5) {
  const x = D.senarai('KARDIO', s).filter(r => LARI.includes(r.data.aktiviti) && r.data.km >= 1.5 && r.data.minit && r.tarikh > tambahHari(iso(), -60))
    .map(r => ({ minit: r.data.minit * (km / r.data.km) ** 1.06, dari: r })).sort((a, b) => a.minit - b.minit)[0];
  return x || null;
}
export const UJIAN = [['pushup', 'Push-up tanpa henti', 'kali', 1], ['squat', 'Squat dalam 1 minit', 'kali', 1], ['plank', 'Plank', 'saat', 1], ['km1', 'Masa jalan atau lari 1 km', 'minit', -1], ['hr', 'Nadi rehat waktu bangun', 'bpm', -1]];
export const ujian = s => D.senarai('CABARAN', s).filter(r => r.pemilik === s && r.data.jenis === 'ujian').sort((a, b) => b.id.localeCompare(a.id));
export const simpanUjian = (s, d) => D.simpan({ id: `ujian-${s}-${iso().slice(0, 7)}`, jenis: 'CABARAN', pemilik: s, tarikh: iso(), data: { jenis: 'ujian', nama: 'Ujian bulanan', ...d } });

/* ---------- Regangan khas ---------- */

const r = (nama, arahan, saat = 30) => ({ nama, arahan, saat });
export const REGANGAN = {
  berdiri: { nama: 'Lepas berdiri lama', untuk: 'Betis, tapak kaki dan pinggang', senarai: [r('Regang betis', 'Tolak dinding, sebelah kaki di belakang, tumit di lantai. Tukar sebelah di tengah.', 40), r('Gulung tapak kaki', 'Gulung bola atau botol di bawah tapak kaki. Tukar sebelah di tengah.', 40), r('Regang peha depan', 'Pegang dinding, tarik tumit ke punggung. Tukar sebelah di tengah.', 40), r('Lutut ke dada', 'Baring, peluk kedua-dua lutut ke dada.'), r('Kaki atas dinding', 'Baring dan sandarkan kaki pada dinding. Nafas perlahan.', 60)] },
  duduk: { nama: 'Lepas duduk lama', untuk: 'Leher, bahu dan pinggul', senarai: [r('Senget leher', 'Senget kepala ke bahu. Tukar sebelah di tengah.', 40), r('Buka dada di pintu', 'Letak lengan pada bingkai pintu, langkah sedikit ke depan.'), r('Pusing badan', 'Duduk tegak, pusing ke sisi. Tukar sebelah di tengah.', 40), r('Regang pinggul', 'Sebelah lutut di lantai, tolak pinggul ke depan. Tukar sebelah di tengah.', 60), r('Kucing dan lembu', 'Merangkak, lengkung dan turunkan belakang perlahan-lahan.', 40)] },
  larian: { nama: 'Lepas lari', untuk: 'Kaki dan pinggul', senarai: [r('Regang betis', 'Tolak dinding, tumit belakang di lantai. Tukar sebelah di tengah.', 60), r('Regang peha depan', 'Tarik tumit ke punggung. Tukar sebelah di tengah.', 60), r('Regang peha belakang', 'Tumit di atas anak tangga, condong sedikit. Tukar sebelah di tengah.', 60), r('Angka empat', 'Baring, silang buku lali atas lutut, tarik peha. Tukar sebelah di tengah.', 60), r('Regang peha dalam', 'Duduk, rapatkan tapak kaki, lutut terbuka.', 40)] },
  tidur: { nama: 'Sebelum tidur', untuk: 'Tenangkan badan', senarai: [r('Child pose', 'Melutut, hulur tangan ke depan, nafas dalam.', 45), r('Pusing baring', 'Baring, jatuhkan lutut ke sisi. Tukar sebelah di tengah.', 60), r('Lutut ke dada', 'Baring, peluk kedua-dua lutut.', 40), r('Kaki atas dinding', 'Sandarkan kaki pada dinding.', 60), r('Nafas 4-6', 'Tarik nafas 4 kiraan, hembus 6 kiraan.', 60)] },
  belakang: { nama: 'Pinggang ketat', untuk: 'Gerakan lembut untuk pinggang', senarai: [r('Kucing dan lembu', 'Merangkak, lengkung dan turunkan belakang perlahan-lahan.', 45), r('Child pose', 'Melutut, hulur tangan ke depan.', 45), r('Lutut ke dada', 'Baring, tarik satu lutut ke dada. Tukar sebelah di tengah.', 60), r('Angka empat', 'Baring, silang buku lali atas lutut. Tukar sebelah di tengah.', 60), r('Condong pelvis', 'Baring, lutut bengkok, tekan pinggang ke lantai dan lepaskan.', 40)] },
  pasangan: { nama: 'Regang berdua', untuk: 'Buat bersama pasangan', senarai: [r('Belakang bertemu belakang', 'Duduk bersandar, pusing badan bersama. Tukar sebelah di tengah.', 40), r('Tarik tangan bertentang', 'Duduk bertentang, pegang tangan, seorang condong perlahan. Tukar sebelah di tengah.', 60), r('Imbang bersama', 'Berpegang bahu, tarik tumit ke punggung. Tukar sebelah di tengah.', 40), r('Buka dada bersama', 'Berdiri membelakangi, kait tangan, langkah setapak ke depan.'), r('Nafas bersama', 'Duduk bersila bertentang, nafas perlahan ikut rentak yang sama.', 60)] }
};
export const sesiRegangan = k => ({ nama: REGANGAN[k].nama, mod: 'regangan', item: [], senarai: REGANGAN[k].senarai, met: 2.3 });

/* ---------- Medal maya ---------- */

export const jumlahKm = (s, dari = '', hingga = '9999') => D.senarai('KARDIO', s).filter(x => KAKI.includes(x.data.aktiviti) && x.tarikh >= dari && x.tarikh <= hingga).reduce((a, x) => a + (x.data.km || 0), 0);
const TOTAL = [[10, 'Langkah pertama'], [21.1, 'Separuh maraton terkumpul'], [42.2, 'Maraton terkumpul'], [100, 'Kelab 100 km'], [250, 'Kelab 250 km'], [500, 'Kelab 500 km'], [1000, 'Kelab 1,000 km']];
const SEKALI = [[3, '3 km sekali jalan'], [5, '5 km sekali jalan'], [10, '10 km sekali jalan'], [21.1, 'Separuh maraton']];
export function medal(s) {
  const km = jumlahKm(s), jauh = Math.max(0, ...D.senarai('KARDIO', s).filter(x => KAKI.includes(x.data.aktiviti)).map(x => x.data.km || 0));
  return [...SEKALI.map(([n, nama]) => ({ nama, ada: jauh >= n, kini: jauh, sasar: n })), ...TOTAL.map(([n, nama]) => ({ nama, ada: km >= n, kini: km, sasar: n }))];
}
// Jarak jalan raya anggaran dari Kuala Lumpur, mengelilingi Semenanjung.
export const JELAJAH = [[0, 'Kuala Lumpur'], [65, 'Seremban'], [145, 'Melaka'], [350, 'Johor Bahru'], [675, 'Kuantan'], [880, 'Kuala Terengganu'], [1045, 'Kota Bharu'], [1355, 'Alor Setar'], [1450, 'Butterworth'], [1615, 'Ipoh'], [1820, 'Kuala Lumpur']];
export function jelajah() {
  const km = jumlahKm('a') + jumlahKm('b'), penuh = JELAJAH.at(-1)[0], x = km % penuh, i = JELAJAH.findLastIndex(([n]) => x >= n);
  return { km, pusingan: Math.floor(km / penuh), dari: JELAJAH[i][1], ke: JELAJAH[i + 1][1], lagi: JELAJAH[i + 1][0] - x, bahagi: (x - JELAJAH[i][0]) / (JELAJAH[i + 1][0] - JELAJAH[i][0]) };
}

/* ---------- Acara larian (daripada Sheets) ---------- */

export function acara() {
  const baik = [], ralat = [];
  for (const x of D.meta.rujukan?.acara || []) {
    const t = bacaTarikh(x.tarikh), nama = String(x.nama || '').slice(0, 100);
    if (!t || !nama) { ralat.push(`${nama || 'Tanpa nama'}: semak nama dan tarikh`); continue; }
    baik.push({ id: `${t}-${nama.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 30)}`.replace(/-$/, ''), t, nama, tempat: String(x.tempat || '').slice(0, 100), jarak: String(x.jarak || '').slice(0, 60), tutup: bacaTarikh(x.tutup), link: /^https:\/\/[^\s"'<>]+$/.test(x.link || '') ? x.link : '' });
  }
  return { baik: baik.sort((a, b) => a.t.localeCompare(b.t)), ralat };
}
export const sertai = (s, id) => { const x = D.rekod.get(`acara-${s}-${id}`); return !!x && !x.padam; };
export const togolSertai = (s, x) => D.simpan({ id: `acara-${s}-${x.id}`, jenis: 'ACARA', pemilik: s, tarikh: x.t, data: { nama: x.nama }, padam: sertai(s, x.id) });

/* ---------- Cuaca (Open-Meteo, ikut bandar yang dipilih, bukan GPS) ---------- */

export const BANDAR = { 'Kuala Lumpur': [3.14, 101.69], 'Shah Alam': [3.07, 101.52], 'Klang': [3.04, 101.45], 'Kajang': [2.99, 101.79], 'Putrajaya': [2.93, 101.69], 'Seremban': [2.73, 101.94], 'Melaka': [2.19, 102.25], 'Muar': [2.04, 102.57], 'Batu Pahat': [1.85, 102.93], 'Johor Bahru': [1.49, 103.74], 'Kluang': [2.03, 103.32], 'Kuantan': [3.81, 103.33], 'Temerloh': [3.45, 102.42], 'Kuala Terengganu': [5.33, 103.14], 'Kemaman': [4.23, 103.42], 'Kota Bharu': [6.13, 102.24], 'Gua Musang': [4.88, 101.97], 'Ipoh': [4.6, 101.08], 'Taiping': [4.85, 100.74], 'Teluk Intan': [4.02, 101.02], 'George Town': [5.41, 100.33], 'Butterworth': [5.4, 100.37], 'Sungai Petani': [5.65, 100.49], 'Alor Setar': [6.12, 100.37], 'Langkawi': [6.33, 99.84], 'Kangar': [6.44, 100.2], 'Kota Kinabalu': [5.98, 116.07], 'Sandakan': [5.84, 118.12], 'Tawau': [4.25, 117.89], 'Labuan': [5.28, 115.24], 'Kuching': [1.55, 110.36], 'Sibu': [2.29, 111.83], 'Bintulu': [3.17, 113.03], 'Miri': [4.4, 113.99] };
export function gabungCuaca(c, u) {
  const q = Object.fromEntries((u?.hourly?.time || []).map((t, i) => [t, u.hourly.us_aqi[i]]));
  return c.hourly.time.map((t, i) => ({ t, suhu: c.hourly.temperature_2m?.[i] ?? null, kod: c.hourly.weather_code?.[i] ?? null, rasa: c.hourly.apparent_temperature[i], hujan: c.hourly.precipitation_probability[i], uv: c.hourly.uv_index[i], aqi: q[t] ?? null }));
}
export async function muatCuaca(bandar) {
  const w = D.meta.cuaca;
  if (!BANDAR[bandar] || !navigator.onLine || (w?.bandar === bandar && w.jam[0]?.suhu !== undefined && Date.now() - w.masa < 36e5)) return false;
  const [la, lo] = BANDAR[bandar], q = `latitude=${la}&longitude=${lo}&timezone=Asia%2FKuala_Lumpur&forecast_days=2`;
  const ambil = async u => { const x = await fetch(u, { credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(12000) }); if (!x.ok) throw new Error('Cuaca tidak dapat diambil.'); return x.json(); };
  const [c, u] = await Promise.all([ambil(`https://api.open-meteo.com/v1/forecast?${q}&hourly=temperature_2m,weather_code,apparent_temperature,precipitation_probability,uv_index`), ambil(`https://air-quality-api.open-meteo.com/v1/air-quality?${q}&hourly=us_aqi`).catch(() => null)]);
  D.meta.cuaca = { bandar, masa: Date.now(), jam: gabungCuaca(c, u) };
  await D.simpanMeta();
  return true;
}
/** Dua waktu terbaik untuk keluar dalam 24 jam akan datang, antara 6 pagi hingga 9 malam. */
export function waktuBaik(jam, kini) {
  const skor = x => Math.max(0, x.rasa - 27) * 4 + (x.hujan ?? 50) + Math.max(0, x.uv - 3) * 8 + Math.max(0, (x.aqi || 0) - 60);
  const s = jam.filter(x => x.t >= kini.slice(0, 13)).slice(0, 24).filter(x => { const j = +x.t.slice(11, 13); return j >= 6 && j <= 20; }).map(x => ({ ...x, skor: skor(x) })).sort((a, b) => a.skor - b.skor);
  const hasil = [];
  for (const x of s) if (hasil.length < 2 && !hasil.some(y => y.t.slice(0, 10) === x.t.slice(0, 10) && Math.abs(+y.t.slice(11, 13) - +x.t.slice(11, 13)) < 3)) hasil.push(x);
  return hasil.sort((a, b) => a.t.localeCompare(b.t));
}
export const nasihat = x => (x.aqi > 150 ? 'Udara tidak sihat. Bersenam di dalam rumah.' : x.aqi > 100 ? 'Udara kurang baik. Pilih senaman ringan atau di dalam rumah.' : x.hujan >= 60 ? 'Mungkin hujan. Sediakan pilihan di dalam rumah.' : x.rasa >= 36 ? 'Panas. Perlahankan dan bawa air.' : x.uv >= 6 ? 'UV tinggi. Pakai topi dan pelindung matahari.' : 'Sesuai untuk keluar.');
