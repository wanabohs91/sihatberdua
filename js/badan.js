// Kiraan berat dan ukuran badan: purata, sasaran, kadar turun, berat mendatar dan banding bulan. Semua disimpan sebagai rekod BERAT.
import * as D from './data.js';
import * as K from './kira.js';
import * as B from './tabiat.js';
import * as P from './rancang.js';

const { iso, tambahHari, bezaHari } = K;
/** [kunci, nama, unit, min, maks] */
export const UKUR = [['kg', 'Berat', 'kg', 25, 300], ['lemak', 'Body fat', '%', 3, 70], ['pinggang', 'Pinggang', 'cm', 40, 200], ['pinggul', 'Pinggul', 'cm', 50, 200], ['lengan', 'Lengan', 'cm', 15, 80], ['paha', 'Paha', 'cm', 25, 120]];
export const HARI = ['Ahad', 'Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu'];
export const RASA_BAJU = { ketat: 'Ketat', ngam: 'Selesa', longgar: 'Longgar' };
export const MENANG = ['Baju atau seluar lebih longgar', 'Naik tangga tidak semput', 'Tidur lebih lena', 'Lebih bertenaga', 'Kurang sakit badan', 'Kurang minuman manis', 'Angkat lebih berat', 'Jalan lebih jauh'];

const punya = (s, k) => D.senarai('BERAT', s).filter(r => r.data[k]);
export const ukuran = s => D.senarai('BERAT', s).filter(r => UKUR.some(u => r.data[u[0]]));
export const baju = s => punya(s, 'baju');
export const menang = s => punya(s, 'menang');
export const kini = (s, k) => punya(s, k)[0]?.data[k] || null;
const min = a => a.reduce((x, y) => x + y, 0) / a.length;
export const purata = (s, k, dari, hingga) => { const a = punya(s, k).filter(r => r.tarikh >= dari && r.tarikh <= hingga).map(r => r.data[k]); return a.length ? min(a) : null; };

/** Purata 7 hari ke belakang pada setiap titik. titik: [{x: hari, y}] ikut turutan masa. */
export const licin = titik => titik.map(t => ({ ...t, y: min(titik.filter(q => q.x <= t.x && q.x > t.x - 7).map(q => q.y)) }));

/** Nisbah pinggang kepada tinggi (had umum NICE: 0.5 dan 0.6). */
export function nisbah(s) {
  const p = kini(s, 'pinggang'), t = D.profil(s).tinggi;
  if (!p || !t) return null;
  const n = Math.round(p / t * 100) / 100;
  return { n, tahap: n < 0.4 ? 'Rendah' : n < 0.5 ? 'Julat sihat' : n < 0.6 ? 'Meningkat' : 'Tinggi', bawah: Math.round(t * 0.5) };
}

/** Kadar perubahan berat (kg seminggu) dalam 28 hari. Perlu 3 rekod merangkumi 14 hari. */
export function kadar(s) {
  const dari = tambahHari(iso(), -28), a = punya(s, 'kg').filter(r => r.tarikh >= dari).reverse();
  if (a.length < 3 || bezaHari(a[0].tarikh, a.at(-1).tarikh) < 14) return null;
  const t = K.trend(a.map(r => ({ x: bezaHari(dari, r.tarikh), y: r.data.kg })));
  return t ? t.m * 7 : null;
}

/** Anggaran julat tarikh mencapai sasaran, atau sebab ia tidak dapat dianggar. */
export function anggaran(s) {
  const p = D.profil(s), kg = K.beratKini(s), sasar = p.sasaranBerat;
  if (p.modKekal || !sasar || !kg) return null;
  const beza = sasar - kg, m = kadar(s);
  if (Math.abs(beza) < 0.1) return { sampai: true };
  if (m === null) return { sebab: 'Perlu tiga rekod berat dalam tempoh dua minggu untuk membuat anggaran.' };
  if (Math.abs(m) < 0.05 || Math.sign(m) !== Math.sign(beza)) return { sebab: 'Trend sekarang belum bergerak ke arah sasaran.' };
  const hari = beza / m * 7;
  if (hari * 1.25 > 730) return { sebab: 'Pada kadar sekarang, sasaran masih jauh. Cuba sasaran yang lebih dekat dahulu.' };
  return { dari: tambahHari(iso(), Math.round(hari * 0.8)), hingga: tambahHari(iso(), Math.round(hari * 1.25)) };
}

/** Turun lebih 1% berat badan seminggu (atau lebih 1 kg) dalam trend dua minggu ke atas. */
export function terlaluLaju(s) {
  const m = kadar(s), kg = K.beratKini(s);
  return m !== null && kg && -m > Math.min(1, kg * 0.01) ? { kg: -m } : null;
}

/** Berat tidak berubah sekurang-kurangnya 3 minggu sedangkan sasaran lebih rendah. Pulangkan perkara untuk disemak. */
export function mendatar(s) {
  const p = D.profil(s), kg = K.beratKini(s), hari = iso();
  if (p.modKekal || !p.sasaranBerat || !kg || p.sasaranBerat >= kg) return null;
  const a = punya(s, 'kg').filter(r => r.tarikh >= tambahHari(hari, -35)), m = kadar(s);
  if (a.length < 4 || bezaHari(a.at(-1).tarikh, a[0].tarikh) < 21 || m === null || Math.abs(m) > 0.12) return null;
  const dari = tambahHari(hari, -14), minit = Math.round(K.jumlahMinit(s, dari, hari) / 2), tb = B.purata(s, dari, hari), k = P.purata(s, hari, 14), had = K.sasaranKalori(s), pg = [purata(s, 'pinggang', tambahHari(hari, -14), hari), purata(s, 'pinggang', tambahHari(hari, -45), tambahHari(hari, -15))];
  return [
    ['Senaman', minit < 150, `${minit} minit seminggu${minit < 150 ? '. Cuba tambah ke arah 150 minit.' : '. Sudah cukup.'}`],
    ['Tidur', tb.tidur ? tb.tidur.nilai < 7 : null, tb.tidur ? `${K.no(tb.tidur.nilai)} jam setiap malam${tb.tidur.nilai < 7 ? '. Cuba 7 jam atau lebih.' : '. Sudah cukup.'}` : 'Belum direkod.'],
    ['Makan', k && k.hari >= 5 ? had ? k.kal > had.sasaran + 100 : null : null, k && k.hari >= 5 ? `Purata ${K.no(k.kal, 0)} kcal${had ? `, sasaran ${K.no(had.sasaran, 0)} kcal.` : '.'}` : 'Rekod makan sekurang-kurangnya 5 hari untuk disemak.'],
    ['Pinggang', pg[0] && pg[1] ? pg[0] >= pg[1] - 0.5 : null, pg[0] && pg[1] ? pg[0] < pg[1] - 0.5 ? `Turun ${K.no(pg[1] - pg[0])} cm. Badan masih berubah walaupun berat sama.` : 'Belum berubah.' : 'Ukur pinggang juga. Ia boleh berubah walaupun berat sama.']
  ];
}

/** Purata bulan ini berbanding bulan lepas bagi setiap ukuran yang ada. */
export function bandingBulan(s, hari = iso()) {
  const awal = hari.slice(0, 8) + '01', akhirLalu = tambahHari(awal, -1), awalLalu = akhirLalu.slice(0, 8) + '01';
  return UKUR.map(([k, nama, unit]) => ({ nama, unit, ini: purata(s, k, awal, hari), lalu: purata(s, k, awalLalu, akhirLalu) })).filter(x => x.ini || x.lalu);
}

/** Mod kekal: dalam julat 2 kg daripada berat pilihan. */
export function kekal(s) {
  const p = D.profil(s), hari = iso();
  if (!p.modKekal || !p.beratKekal) return null;
  const kg = purata(s, 'kg', tambahHari(hari, -6), hari) || K.beratKini(s);
  return kg ? { kg, sasar: p.beratKekal, beza: kg - p.beratKekal, dalam: Math.abs(kg - p.beratKekal) <= 2 } : null;
}

export const perluTimbang = s => { const p = D.profil(s), hari = iso(); return p.timbangHari != null && p.timbangHari !== '' && K.dariIso(hari).getDay() === +p.timbangHari && !punya(s, 'kg').some(r => r.tarikh === hari); };

/** Pautan acara mingguan Google Calendar. Pengguna sendiri yang menekan Simpan di sana. */
export function pautanKalendar(hari, masa) {
  let t = iso(); while (K.dariIso(t).getDay() !== +hari) t = tambahHari(t, 1);
  const [j, m] = masa.split(':').map(Number), tamat = `${String(m < 45 ? j : (j + 1) % 24).padStart(2, '0')}${String((m + 15) % 60).padStart(2, '0')}00`, hariTamat = m >= 45 && j === 23 ? tambahHari(t, 1) : t;
  const q = new URLSearchParams({ action: 'TEMPLATE', text: 'Rekod mingguan', dates: `${t.replace(/-/g, '')}T${masa.replace(':', '')}00/${hariTamat.replace(/-/g, '')}T${tamat}`, ctz: 'Asia/Kuala_Lumpur', recur: `RRULE:FREQ=WEEKLY;BYDAY=${['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'][hari]}` });
  return 'https://calendar.google.com/calendar/render?' + q;
}
