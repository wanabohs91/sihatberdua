// Jadual sekolah: hari sekolah, cuti sekolah dan cuti umum. Tarikh datang daripada tab JADUAL SEKOLAH dalam Google Sheets.
import * as D from './data.js';
import * as K from './kira.js';
import { kait } from './rancang.js';

const { iso, tambahHari, bezaHari } = K;
export const tetapan = () => ({ hidup: false, siapa: 'berdua', weekend: 'sa', minit: 10, ...(D.rekod.get('sekolah-tetapan')?.data || {}) });
export const simpanTetapan = d => D.simpan({ id: 'sekolah-tetapan', jenis: 'SEKOLAH', pemilik: 'berdua', data: { jenis: 'tetapan', nama: 'Tetapan sekolah', ...tetapan(), ...d } });
export const weekend = t => (tetapan().weekend === 'js' ? [5, 6] : [6, 0]).includes(K.dariIso(t).getDay());

/** Terima 2027-03-20, 20/3/2027 atau 20-3-2027. Pulangkan '' jika tarikh tidak wujud. */
export function bacaTarikh(x) {
  const t = String(x || '').trim(), a = t.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/), b = t.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/);
  const [y, m, d] = a ? [a[1], a[2], a[3]] : b ? [b[3], b[2], b[1]] : [];
  if (!y) return '';
  const s = `${y}-${m.padStart(2, '0')}-${d.padStart(2, '0')}`, e = new Date(s + 'T12:00:00');
  return !isNaN(e) && iso(e) === s ? s : '';
}
export function senarai() {
  const baik = [], ralat = [];
  for (const r of D.meta.rujukan?.cuti || []) {
    const mula = bacaTarikh(r.mula), tamat = r.tamat ? bacaTarikh(r.tamat) : mula, nama = String(r.nama || r.jenis || 'Cuti').slice(0, 80), j = String(r.jenis || '').toLowerCase();
    if (!mula || !tamat || tamat < mula) { ralat.push(`${nama}: semak tarikh`); continue; }
    baik.push({ mula, tamat, nama, jenis: /umum/.test(j) ? 'umum' : !j || /cuti/.test(j) ? 'sekolah' : 'acara' });
  }
  return { baik: baik.sort((a, b) => a.mula.localeCompare(b.mula)), ralat };
}
export const cutiPada = t => senarai().baik.find(c => c.jenis !== 'acara' && t >= c.mula && t <= c.tamat) || null;
export const hariSekolah = t => tetapan().hidup && !weekend(t) && !cutiPada(t);
export const untuk = s => ['berdua', s].includes(tetapan().siapa);
export const akan = (t, had = 60) => senarai().baik.find(c => c.mula > t && bezaHari(t, c.mula) <= had) || null;
export const jenisTeks = { umum: 'Cuti umum', sekolah: 'Cuti sekolah', acara: 'Acara' };
/** Hari sekolah seterusnya, dalam 60 hari. */
export function seterusnya(t) { for (let i = 1; i <= 60; i++) if (hariSekolah(tambahHari(t, i))) return tambahHari(t, i); return ''; }
kait.sekolah = hariSekolah;
kait.weekend = t => weekend(t) || (tetapan().hidup && !!cutiPada(t));
