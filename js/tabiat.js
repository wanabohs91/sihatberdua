// Air, tidur, mood, puasa sunat dan saringan tahunan. Rekod ini hanya untuk pemiliknya.
import * as D from './data.js';
import * as K from './kira.js';
import * as R from './ramadan.js';
import { dalamPeriod } from './kitaran.js';

const { iso, tambahHari, dariIso } = K;
export const tetapan = s => ({ air: 8, ...(D.rekod.get(`tb-tetapan-${s}`)?.data || {}) });
export const simpanTetapan = (s, d) => D.simpan({ id: `tb-tetapan-${s}`, jenis: 'TABIAT', pemilik: s, data: { jenis: 'tetapan', ...tetapan(s), ...d } });
export const hari = (s, t) => { const r = D.rekod.get(`tb-${s}-${t}`); return r && !r.padam ? r.data : {}; };
export const simpanHari = (s, t, d) => D.simpan({ id: `tb-${s}-${t}`, jenis: 'TABIAT', pemilik: s, tarikh: t, data: { jenis: 'hari', ...hari(s, t), ...d } });
export const MOOD = [[1, 'Teruk'], [2, 'Kurang'], [3, 'Biasa'], [4, 'Baik'], [5, 'Hebat']];

/** Jam tidur daripada masa tidur dan bangun, melepasi tengah malam. */
export function jamTidur(a, b) {
  if (!a || !b) return null;
  const m = x => +x.slice(0, 2) * 60 + +x.slice(3, 5), n = (m(b) - m(a) + 1440) % 1440;
  return n ? Math.round(n / 6) / 10 : null;
}
export function purata(s, dari, hingga) {
  const x = []; for (let t = dari; t <= hingga; t = tambahHari(t, 1)) x.push(hari(s, t));
  const p = k => { const a = x.map(d => d[k]).filter(Boolean); return a.length ? { nilai: a.reduce((m, n) => m + n, 0) / a.length, hari: a.length } : null; };
  return { air: p('air'), tidur: p('tidur'), mood: p('mood') };
}

/* ---------- Puasa sunat ---------- */

export function sebabSunat(t) {
  const h = R.waktu(t)?.hijri?.slice(8), d = dariIso(t).getDay(), x = [];
  if (['13', '14', '15'].includes(h)) x.push('Hari putih');
  if (d === 1) x.push('Isnin'); if (d === 4) x.push('Khamis');
  return x.join(', ');
}
export function cadangSunat(s, dari = iso(), n = 14) {
  return Array.from({ length: n }, (_, i) => tambahHari(dari, i)).filter(t => sebabSunat(t) && !R.halangan(t) && !dalamPeriod(s, t)).map(t => ({ t, sebab: sebabSunat(t), ada: R.ada('sunat', s, t) }));
}
export const bilSunat = (s, tahun = iso().slice(0, 4)) => D.senarai('PUASA', s).filter(r => r.pemilik === s && r.data.jenis === 'sunat' && r.tarikh.startsWith(tahun)).length;

/* ---------- Saringan ---------- */

export const SARINGAN = [['tekanan', 'Tekanan darah', 12], ['gula', 'Gula dalam darah', 12], ['kolesterol', 'Kolesterol', 12], ['gigi', 'Pemeriksaan gigi', 6], ['mata', 'Pemeriksaan mata', 12], ['pap', 'Saringan serviks (Pap smear atau HPV)', 36, 'P'], ['payudara', 'Pemeriksaan payudara', 12, 'P']];
export const tambahBulan = (t, n) => { const d = dariIso(t), h = d.getDate(); d.setDate(1); d.setMonth(d.getMonth() + n); d.setDate(Math.min(h, new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate())); return iso(d); };
export const saringan = s => SARINGAN.filter(x => !x[3] || x[3] === D.profil(s).jantina).map(([k, nama, lalai]) => {
  const r = D.rekod.get(`saring-${s}-${k}`), d = r && !r.padam ? r.data : {}, jarak = d.jarak || lalai, akan = d.akhir ? tambahBulan(d.akhir, jarak) : '';
  return { k, nama, jarak, akhir: d.akhir || '', akan, perlu: !d.akhir || akan <= iso() };
});
export const simpanSaringan = (s, k, d) => D.simpan({ id: `saring-${s}-${k}`, jenis: 'KESIHATAN', pemilik: s, tarikh: d.akhir, data: { jenis: 'saring', nama: SARINGAN.find(x => x[0] === k)[1], ...d } });
