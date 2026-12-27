// Ujian darah, kos perubatan, sakit badan, lantai pelvis dan tambahan rekod period. Simpan sahaja, tiada diagnosis.
import * as D from './data.js';
import * as K from './kira.js';
import * as C from './kitaran.js';
import { semuaJulat, dalamRamadan } from './ramadan.js';

const { iso, tambahHari, bezaHari } = K;
const milik = (s, j) => D.senarai('KESIHATAN', s).filter(r => r.pemilik === s && r.data.jenis === j);
const simpan = (s, j, t, d, id) => { if (t > iso()) throw new Error('Tarikh belum sampai.'); return D.simpan({ id: id || undefined, jenis: 'KESIHATAN', pemilik: s, tarikh: t, data: { jenis: j, ...d } }); };

/* ---------- Ujian darah ---------- */
// Kunci: nama, unit, had salah taip.
export const DARAH = { kol: ['Kolesterol jumlah', 'mmol/L', 1, 20], ldl: ['LDL', 'mmol/L', .2, 15], hdl: ['HDL', 'mmol/L', .1, 6], tg: ['Trigliserida', 'mmol/L', .1, 60], a1c: ['HbA1c', '%', 3, 20], gp: ['Gula puasa', 'mmol/L', 1, 40], hb: ['Hemoglobin', 'g/dL', 3, 25], fer: ['Ferritin', 'µg/L', 1, 5000], kre: ['Kreatinin', 'µmol/L', 10, 2000], egfr: ['eGFR', 'mL/min', 1, 200], ur: ['Asid urik', 'µmol/L', 50, 1500], alt: ['ALT', 'U/L', 1, 5000], tsh: ['TSH', 'mIU/L', .001, 150], vd: ['Vitamin D', 'nmol/L', 5, 500], b12: ['Vitamin B12', 'pmol/L', 20, 3000] };
export const ujian = (s, k) => milik(s, 'darah').filter(r => !k || r.data.ujian === k).sort((a, b) => b.tarikh.localeCompare(a.tarikh));
export function simpanUjian(s, d, id) {
  const u = DARAH[d.ujian]; if (!u) throw new Error('Pilih ujian.');
  if (!(d.nilai >= u[2] && d.nilai <= u[3])) throw new Error(`Semak nilai ${u[0]}. Unit ialah ${u[1]}.`);
  return simpan(s, 'darah', d.tarikh, { ujian: d.ujian, nilai: d.nilai, julat: String(d.julat || '').trim().slice(0, 40), nota: String(d.nota || '').trim().slice(0, 200) }, id);
}

/* ---------- Kos perubatan ---------- */

export const KOS = ['Klinik dan hospital', 'Ubat', 'Pemeriksaan kesihatan', 'Vaksin', 'Gigi', 'Cermin mata', 'Supplement', 'Lain-lain'];
export const kos = (s, tahun) => milik(s, 'kos').filter(r => r.tarikh.startsWith(String(tahun))).sort((a, b) => b.tarikh.localeCompare(a.tarikh));
export const simpanKos = (s, d, id) => simpan(s, 'kos', d.tarikh, { nama: d.nama.trim(), rm: Math.round(d.rm * 100) / 100, kump: KOS.includes(d.kump) ? d.kump : 'Lain-lain', resit: !!d.resit }, id);
export const jumlahKos = a => ({ jumlah: a.reduce((x, r) => x + r.data.rm, 0), kump: KOS.map(k => [k, a.filter(r => r.data.kump === k).reduce((x, r) => x + r.data.rm, 0)]).filter(x => x[1]) });

/* ---------- Sakit badan ---------- */
// Kunci: nama, pandangan, bentuk [x, y, lebar, tinggi]. Kiri dan kanan ialah badan sendiri.
export const BADAN = {
  kepala: ['Kepala', 'd', [42, 2, 16, 20]], leher: ['Leher', 'd', [44, 23, 12, 8]], bahuR: ['Bahu kanan', 'd', [24, 31, 16, 12]], bahuL: ['Bahu kiri', 'd', [60, 31, 16, 12]], dada: ['Dada', 'd', [41, 32, 18, 24]], perut: ['Perut', 'd', [36, 57, 28, 24]],
  lenganR: ['Lengan kanan', 'd', [20, 44, 11, 22]], lenganL: ['Lengan kiri', 'd', [69, 44, 11, 22]], sikuR: ['Siku kanan', 'd', [17, 67, 11, 10]], sikuL: ['Siku kiri', 'd', [72, 67, 11, 10]], tanganR: ['Pergelangan dan tangan kanan', 'd', [12, 78, 12, 26]], tanganL: ['Pergelangan dan tangan kiri', 'd', [76, 78, 12, 26]],
  pinggulR: ['Pinggul kanan', 'd', [35, 82, 14, 14]], pinggulL: ['Pinggul kiri', 'd', [51, 82, 14, 14]], pahaR: ['Paha kanan', 'd', [34, 97, 14, 32]], pahaL: ['Paha kiri', 'd', [52, 97, 14, 32]], lututR: ['Lutut kanan', 'd', [35, 130, 12, 13]], lututL: ['Lutut kiri', 'd', [53, 130, 12, 13]], kakiR: ['Buku lali dan kaki kanan', 'd', [33, 176, 14, 18]], kakiL: ['Buku lali dan kaki kiri', 'd', [53, 176, 14, 18]], tulangR: ['Tulang kering kanan', 'd', [35, 144, 12, 31]], tulangL: ['Tulang kering kiri', 'd', [53, 144, 12, 31]],
  tengkuk: ['Tengkuk', 'b', [43, 22, 14, 10]], belakangAtas: ['Belakang atas', 'b', [33, 33, 34, 26]], pinggang: ['Pinggang', 'b', [36, 60, 28, 18]], punggung: ['Punggung', 'b', [34, 79, 32, 18]], hamR: ['Belakang paha kanan', 'b', [52, 98, 14, 34]], hamL: ['Belakang paha kiri', 'b', [34, 98, 14, 34]], betisR: ['Betis kanan', 'b', [53, 134, 12, 36]], betisL: ['Betis kiri', 'b', [35, 134, 12, 36]], tumitR: ['Tumit kanan', 'b', [53, 172, 12, 18]], tumitL: ['Tumit kiri', 'b', [35, 172, 12, 18]]
};
export const RASA = ['Ngilu', 'Tajam', 'Kejang', 'Kebas', 'Bengkak', 'Panas'];
export const sakit = (s, b) => milik(s, 'sakit').filter(r => !b || r.data.bahagian === b).sort((x, y) => y.tarikh.localeCompare(x.tarikh));
export const simpanSakit = (s, d, id) => { if (!BADAN[d.bahagian] || !(d.skala >= 1 && d.skala <= 10)) throw new Error('Pilih skala sakit 1 hingga 10.'); return simpan(s, 'sakit', d.tarikh, { bahagian: d.bahagian, skala: d.skala, rasa: d.rasa || [], nota: String(d.nota || '').trim().slice(0, 200) }, id); };
/** Skala tertinggi setiap bahagian dalam n hari. */
export function petaSakit(s, n = 30, kini = iso()) { const m = {}; for (const r of sakit(s)) if (r.tarikh > tambahHari(kini, -n) && r.tarikh <= kini) m[r.data.bahagian] = Math.max(m[r.data.bahagian] || 0, r.data.skala); return m; }
/** Bahagian yang sakit pada tiga hari atau lebih dalam 14 hari. */
export const berulang = (s, kini = iso()) => Object.keys(BADAN).filter(b => new Set(sakit(s, b).filter(r => r.tarikh > tambahHari(kini, -14) && r.tarikh <= kini).map(r => r.tarikh)).size >= 3);

/* ---------- Lantai pelvis ---------- */

export const PELVIS = [['Mula', 3, 6, 8], ['Sederhana', 5, 5, 10], ['Lanjut', 10, 10, 10], ['Pantas', 1, 2, 15]]; // nama, kemut, rehat, ulangan
export const langkahPelvis = i => Array.from({ length: PELVIS[i][3] }, (_, n) => [['Kemut', PELVIS[i][1], n + 1], ['Lepaskan', PELVIS[i][2], n + 1]]).flat();
export const simpanPelvis = (s, i) => simpan(s, 'pelvis', iso(), { tahap: PELVIS[i][0], saat: PELVIS[i][3] * (PELVIS[i][1] + PELVIS[i][2]) });
export const pelvisMinggu = s => milik(s, 'pelvis').filter(r => r.tarikh > tambahHari(iso(), -7)).length;

/* ---------- Tambahan period ---------- */

export const LOKASI = ['Perut bawah', 'Pinggang', 'Paha', 'Kepala'], LEGA = ['Tuam panas', 'Rehat', 'Regangan ringan', 'Jalan kaki', 'Ubat', 'Tidur', 'Air suam'];
export const senggugut = (s, t) => C.hari(s, t).senggugut || {};
/** Ringkasan 90 hari: hari sakit, purata, tertinggi dan apa yang paling melegakan. */
export function ringkasSenggugut(s, kini = iso()) {
  const a = D.senarai('KITARAN', s).filter(r => r.pemilik === s && r.data.jenis === 'hari' && r.tarikh > tambahHari(kini, -90) && r.tarikh <= kini && r.data.senggugut?.skala).map(r => r.data.senggugut), n = {};
  for (const x of a) for (const l of x.lega || []) n[l] = (n[l] || 0) + 1;
  return a.length ? { hari: a.length, purata: a.reduce((t, x) => t + x.skala, 0) / a.length, tinggi: Math.max(...a.map(x => x.skala)), lega: Object.entries(n).sort((x, y) => y[1] - x[1]).slice(0, 2).map(x => x[0]) } : null;
}
/** Tanda yang elok dibincang dengan doktor. Bukan diagnosis. */
export function tanda(s, kini = iso()) {
  const x = C.perhatian(s, kini), p = C.period(s).map(r => r.data), h = D.senarai('KITARAN', s).filter(r => r.pemilik === s && r.data.jenis === 'hari' && r.tarikh > tambahHari(kini, -60) && r.tarikh <= kini);
  const antara = h.filter(r => r.data.aliran > 0 && !C.dalamPeriod(s, r.tarikh, kini) && p.some(q => q.mula < r.tarikh)).length, banyak = h.filter(r => r.data.aliran === 4 && C.dalamPeriod(s, r.tarikh, kini)).length, sakitKuat = h.filter(r => r.data.senggugut?.skala >= 8).length;
  if (antara >= 2) x.push(`Ada darah di luar period pada ${antara} hari dalam 60 hari lepas.`);
  if (banyak >= 4) x.push(`Aliran banyak pada ${banyak} hari dalam 60 hari lepas.`);
  if (sakitKuat >= 2) x.push(`Senggugut kuat (8 ke atas) pada ${sakitKuat} hari dalam 60 hari lepas.`);
  if (p[0] && !C.tetapan(s).jeda && bezaHari(p[0].mula, kini) >= 90) x.push('Tiada period direkod selama 90 hari atau lebih. Buat ujian kehamilan jika ada kemungkinan.');
  return x;
}
/** Period yang mungkin jatuh dalam tempoh bercuti. Setiap kitaran ke depan kurang pasti. */
export function semasaCuti(s, dari, hingga) {
  const j = C.jangka(s), k = C.kiraan(s), x = [];
  if (!j) return null;
  const ubah = bezaHari(j.awal, j.mula);
  for (let i = 0; i < 14; i++) { const mula = tambahHari(j.mula, i * k.kitar), u = Math.min(10, ubah + i * 2), awal = tambahHari(mula, -u), tamat = tambahHari(mula, k.tempoh - 1 + u); if (awal > hingga) break; if (tamat >= dari) x.push({ mula, tamat: tambahHari(mula, k.tempoh - 1), awal, lewat: tamat, pasti: mula <= hingga && tambahHari(mula, k.tempoh - 1) >= dari }); }
  return x;
}
/* Suci: rekod berasingan yang diikat pada rekod period. */
export const WAKTU_SUCI = ['Subuh', 'Zohor', 'Asar', 'Maghrib', 'Isyak'];
export const suci = id => { const r = D.rekod.get(`ks-${id}`); return r && !r.padam ? r.data : null; };
export function simpanSuci(s, id, t, waktu) {
  const p = D.rekod.get(id)?.data; if (!p) throw new Error('Rekod period tiada.');
  if (t < p.mula || t > iso()) throw new Error('Tarikh suci mesti selepas period bermula dan bukan tarikh akan datang.');
  return D.simpan({ id: `ks-${id}`, jenis: 'KITARAN', pemilik: s, tarikh: t, data: { jenis: 'suci', tarikh: t, waktu: WAKTU_SUCI.includes(waktu) ? waktu : '' } });
}
export function ringkasSuci(s, kini = iso()) {
  const p = C.period(s); if (!p.length) return null;
  const q = p.find(r => suci(r.id)), x = q && suci(q.id), r = p[0], lama = bezaHari(r.data.mula, x && q === r ? x.tarikh : kini);
  return { period: r, suci: q === r ? x : null, sejak: q === r ? bezaHari(x.tarikh, kini) : null, lama, lebih: lama > 15 && !(q === r) && !r.data.tamat };
}
/** Puasa yang tertinggal mengikut tahun Ramadan. Setiap Ramadan ditambah sendiri daripada rekod "tak puasa". */
export const qadaTahun = s => semuaJulat().map(j => ({ tahun: j.tahun, n: D.senarai('PUASA', s).filter(r => r.pemilik === s && r.data.jenis === 'hari' && r.data.status === 'tak' && r.tarikh >= j.mula && r.tarikh <= j.tamat).length, period: D.senarai('PUASA', s).filter(r => r.pemilik === s && r.data.jenis === 'hari' && r.data.status === 'tak' && r.data.sebab === 'period' && dalamRamadan(r.tarikh) && r.tarikh >= j.mula && r.tarikh <= j.tamat).length })).filter(x => x.n);

/* Kad untuk suami: isteri pilih sendiri, hilang esoknya. */
export const PESAN = ['Saya perlu rehat hari ini', 'Tolong masak malam ini', 'Tolong urut pinggang', 'Boleh tuam air panas?', 'Belikan pad', 'Nak sup panas', 'Peluk sahaja, tak perlu nasihat', 'Tolong uruskan rumah malam ini', 'Kita jalan perlahan-lahan', 'Saya okey, cuma penat'];
export const kad = (s, kini = iso()) => { const r = D.rekod.get(`kt-kad-${s}`); return r && !r.padam && r.data.hari === kini && r.data.pesan?.length ? r.data : null; };
export const hantarKad = (s, pesan) => D.simpan({ id: `kt-kad-${s}`, jenis: 'KITARAN', pemilik: 'berdua', tarikh: iso(), data: pesan.length ? { jenis: 'kad', nama: 'Kad', hari: iso(), pesan: pesan.slice(0, 6), siap: [] } : {}, padam: !pesan.length });
export const siapKad = (s, p) => { const d = kad(s); if (!d) return Promise.resolve(); const a = d.siap || []; return D.simpan({ ...D.rekod.get(`kt-kad-${s}`), data: { ...d, siap: a.includes(p) ? a.filter(x => x !== p) : [...a, p] } }); };
