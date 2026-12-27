// Kitaran haid: rekod, jangkaan, tanda "tak puasa" dan perkongsian. Tiada paparan di sini.
// Rekod asal milik pemilik sahaja. Pasangan hanya menerima rekod ringkas yang dibina oleh kongsi().
import * as D from './data.js';
import * as K from './kira.js';
import { dalamRamadan, jejak, simpanJejak } from './ramadan.js';

const { iso, tambahHari, bezaHari } = K;
export const ALIRAN = ['', 'Bintik', 'Sedikit', 'Sederhana', 'Banyak'];
export const SIMPTOM = ['Senggugut', 'Sakit kepala', 'Sakit pinggang', 'Kembung', 'Letih', 'Payudara sensitif', 'Jerawat', 'Susah tidur', 'Mengidam', 'Loya'];
export const MOOD = ['Tenang', 'Gembira', 'Bertenaga', 'Sedih', 'Cepat marah', 'Cemas'];
export const HAD_PERIOD = 15; // hari; period terbuka tidak dikira lebih daripada ini

export const tetapan = s => D.rekod.get(`kt-tetapan-${s}`)?.data || {};
export const simpanTetapan = (s, d) => D.simpan({ id: `kt-tetapan-${s}`, jenis: 'KITARAN', pemilik: s, data: { jenis: 'tetapan', ...tetapan(s), ...d } });
export const period = s => D.senarai('KITARAN', s).filter(r => r.pemilik === s && r.data.jenis === 'period').sort((a, b) => b.data.mula.localeCompare(a.data.mula));
export const hari = (s, t) => { const r = D.rekod.get(`kh-${s}-${t}`); return r && !r.padam ? r.data : {}; };
export const simpanHari = (s, t, d) => D.simpan({ id: `kh-${s}-${t}`, jenis: 'KITARAN', pemilik: s, tarikh: t, data: { jenis: 'hari', ...hari(s, t), ...d } });
export const akhir = (p, kini = iso()) => p.tamat || [kini, tambahHari(p.mula, HAD_PERIOD - 1)].sort()[0];
export const dalamPeriod = (s, t, kini = iso()) => period(s).some(r => t >= r.data.mula && t <= akhir(r.data, kini));

export async function simpanPeriod(s, mula, tamat, id) {
  if (mula > iso()) throw new Error('Tarikh mula belum tiba.');
  if (tamat && tamat < mula) throw new Error('Tarikh tamat mesti selepas tarikh mula.');
  if (tamat && tamat > iso()) throw new Error('Tarikh tamat belum tiba. Biarkan kosong dahulu.');
  if (tamat && bezaHari(mula, tamat) > 30) throw new Error('Tempoh ini lebih 30 hari. Semak tarikh.');
  const T = tamat || iso(), lain = period(s).filter(r => r.id !== id);
  if (lain.some(r => mula <= akhir(r.data) && [T, akhir({ mula })].sort()[0] >= r.data.mula)) throw new Error('Tarikh bertindih dengan period lain.');
  await D.simpan({ id: id || `kp-${s}-${mula}`, jenis: 'KITARAN', pemilik: s, tarikh: mula, data: { jenis: 'period', mula, tamat: tamat || '' } });
  await kemas(s);
}
export async function buangPeriod(s, id) { await D.simpan({ ...D.rekod.get(id), data: {}, padam: true }); await kemas(s); }

/** Purata kitaran daripada enam jarak terakhir. Jarak luar 15 hingga 60 hari dianggap rekod tertinggal. */
export function kiraan(s) {
  const p = period(s).map(r => r.data), jarak = p.slice(0, -1).map((x, i) => bezaHari(p[i + 1].mula, x.mula)).filter(n => n >= 15 && n <= 60).slice(0, 6);
  const lama = p.filter(x => x.tamat).slice(0, 6).map(x => bezaHari(x.mula, x.tamat) + 1), purata = a => Math.round(a.reduce((x, y) => x + y, 0) / a.length);
  const t = tetapan(s), beza = jarak.length > 1 ? Math.max(...jarak) - Math.min(...jarak) : 0;
  return { bil: jarak.length, kitar: jarak.length ? purata(jarak) : t.kitar || 28, tempoh: lama.length ? purata(lama) : t.tempoh || 5, beza, tetap: beza <= 8, jarak };
}
/** Jangkaan period seterusnya dan anggaran hari subur (kira-kira 14 hari sebelum period), atau null. */
export function jangka(s, kini = iso()) {
  const p = period(s)[0]?.data, k = kiraan(s);
  if (!p || tetapan(s).jeda) return null;
  const mula = tambahHari(p.mula, k.kitar), ubah = k.bil < 3 ? 3 : Math.max(1, Math.ceil(k.beza / 2)), ov = tambahHari(mula, -14);
  if (bezaHari(mula, kini) > 45) return null; // rekod sudah lama, jangan meneka
  return { mula, tamat: tambahHari(mula, k.tempoh - 1), awal: tambahHari(mula, -ubah), akhir: tambahHari(mula, ubah), lewat: Math.max(0, bezaHari(mula, kini)),
    subur: k.tetap ? { mula: tambahHari(ov, -5), tamat: tambahHari(ov, 1) } : null, hariKe: bezaHari(p.mula, kini) + 1 };
}
/** Perkara yang wajar dibawa kepada doktor. Bukan diagnosis. */
export function perhatian(s, kini = iso()) {
  const p = period(s).map(r => r.data), k = kiraan(s), x = [];
  if (p[0] && bezaHari(p[0].mula, p[0].tamat || kini) + 1 > 7 && (p[0].tamat || bezaHari(p[0].mula, kini) < 30)) x.push(p[0].tamat ? 'Period terakhir lebih 7 hari.' : 'Period ini sudah lebih 7 hari. Isi tarikh tamat jika sudah berhenti.');
  if (k.bil >= 2 && (k.kitar < 21 || k.kitar > 35)) x.push(`Purata kitaran ${k.kitar} hari, di luar julat biasa 21 hingga 35 hari.`);
  if (k.bil >= 3 && !k.tetap) x.push('Jarak antara period banyak berubah, jadi hari subur tidak dianggarkan.');
  return x;
}

/** Hari period dalam Ramadan ditanda "tak puasa" sekali; pilihan yang diubah sendiri selepas itu dihormati. */
export async function tandaPuasa(s) {
  const kini = iso(), hp = new Set();
  for (const r of period(s)) for (let t = r.data.mula; t <= akhir(r.data, kini) && t <= kini; t = tambahHari(t, 1)) if (dalamRamadan(t)) hp.add(t);
  for (const t of hp) { const d = jejak(s, t); if (d.sebab !== 'period') await simpanJejak(s, t, { status: 'tak', sebab: 'period' }); }
  for (const r of D.senarai('PUASA', s).filter(r => r.pemilik === s && r.data.sebab === 'period' && !hp.has(r.tarikh)))
    await simpanJejak(s, r.tarikh, { status: r.data.status === 'tak' ? '' : r.data.status, sebab: '' });
  return hp.size;
}

/* ---------- Perkongsian ---------- */

export const PILIHAN_KONGSI = [['period', 'Tarikh period semasa'], ['jangka', 'Jangkaan period seterusnya'], ['subur', 'Anggaran hari subur'], ['mood', 'Mood hari ini'], ['simptom', 'Simptom hari ini']];
export const dikongsi = s => { const r = D.rekod.get(`kitaran-kongsi-${s}`); return r && !r.padam ? r.data : null; };
/** Bina ringkasan yang dibenarkan sahaja. Jika tiada apa dikongsi, isi rekod dikosongkan dan dipadam. */
export async function kongsi(s) {
  const k = tetapan(s).kongsi || {}, kini = iso(), p = period(s)[0]?.data, j = jangka(s), h = hari(s, kini), d = {};
  if (k.period && p && dalamPeriod(s, kini)) d.period = { mula: p.mula };
  if (k.jangka && j) d.jangka = { mula: j.mula, awal: j.awal, akhir: j.akhir };
  if (k.subur && j?.subur) d.subur = j.subur;
  if (k.mood && h.mood?.length) d.mood = h.mood;
  if (k.simptom && h.simptom?.length) d.simptom = h.simptom;
  const ada = Object.values(k).some(Boolean), lama = D.rekod.get(`kitaran-kongsi-${s}`);
  if (!ada && (!lama || lama.padam)) return;
  const baru = ada ? { jenis: 'kongsi', nama: 'Dikongsi', hari: kini, ...d } : {};
  if (lama && !lama.padam === ada && JSON.stringify(lama.data) === JSON.stringify(baru)) return;
  await D.simpan({ id: `kitaran-kongsi-${s}`, jenis: 'KITARAN', pemilik: 'berdua', tarikh: kini, data: baru, padam: !ada });
}
export async function kemas(s) { const n = await tandaPuasa(s); await kongsi(s); return n; }
