// Makan luar, pesanan di kedai dan kiraan hutang. Tiada paparan di sini.
import * as D from './data.js';
import * as P from './rancang.js';
import { iso } from './kira.js';

const bundar = x => Math.round(x * 100) / 100, jenis = j => D.senarai('BELANJA').filter(r => r.data.jenis === j);
const simpan = (id, j, tarikh, data) => D.simpan({ id: id || undefined, jenis: 'BELANJA', pemilik: 'berdua', tarikh, data: { ...data, jenis: j } });
export const alihBulan = (b, n) => { const x = +b.slice(0, 4) * 12 + +b.slice(5) - 1 + n; return `${Math.floor(x / 12)}-${String(x % 12 + 1).padStart(2, '0')}`; };

/* ---------- Makan luar. Rekodnya ialah resit "makan luar" yang sama dalam Bajet, jadi tiada kiraan dua kali. ---------- */
export const CARA = { bungkus: 'Bungkus', kedai: 'Makan di kedai', hantar: 'Dihantar ke rumah' };
export const rekodLuar = bulan => jenis('resit').filter(r => r.data.guna === 'luar' && r.tarikh.startsWith(bulan)).sort((a, b) => b.tarikh.localeCompare(a.tarikh));
export function kiraLuar(bulan = iso().slice(0, 7)) { const r = rekodLuar(bulan), had = P.tetapan().luarHad || 0; return { n: r.length, rm: bundar(r.reduce((a, x) => a + x.data.rm, 0)), lepas: rekodLuar(alihBulan(bulan, -1)).length, had, baki: had - r.length, cara: Object.entries(CARA).map(([k, t]) => [t, r.filter(x => x.data.cara === k).length]).filter(x => x[1]) }; }
export function simpanLuar(id, d) { if (d.tarikh > iso()) throw new Error('Tarikh belum sampai.'); return simpan(id, 'resit', d.tarikh, { ...(id && D.rekod.get(id)?.data), nama: 'Resit', guna: 'luar', kedai: d.kedai.trim(), rm: bundar(+d.rm || 0), cara: CARA[d.cara] ? d.cara : 'bungkus' }); }

/* ---------- Pesanan biasa di kedai ---------- */
export const pesanan = () => jenis('pesanan').sort((a, b) => a.data.kedai.localeCompare(b.data.kedai) || a.data.s.localeCompare(b.data.s));
export const simpanPesanan = (id, d) => simpan(id, 'pesanan', iso(), { nama: 'Pesanan', s: d.s, kedai: d.kedai.trim(), pesan: d.pesan.trim() });
export function ikutKedai() { const m = new Map(); for (const r of pesanan()) { const k = r.data.kedai.toLowerCase(); if (!m.has(k)) m.set(k, { kedai: r.data.kedai, r: [] }); m.get(k).r.push(r); } return [...m.values()]; }

/* ---------- Hutang ---------- */
export const ARAH = { bayar: 'Kami perlu bayar', terima: 'Orang perlu bayar kami' };
export const bayaran = id => jenis('hutangbayar').filter(r => r.data.h === id).sort((a, b) => b.tarikh.localeCompare(a.tarikh));
export const tambahBulan = (t, n) => alihBulan(t.slice(0, 7), n);
/** Berapa bulan lagi pada kadar ini. null jika tiada bayaran bulanan. */
export const ramal = (baki, bulanan, kini = iso()) => { if (!(baki > 0)) return { bulan: 0 }; if (!(bulanan > 0)) return null; const n = Math.ceil(bundar(baki / bulanan)); return { bulan: n, siap: tambahBulan(kini, n), akhir: bundar(baki - bulanan * (n - 1)) }; };
export function kiraHutang(r, kini = iso()) { const b = bayaran(r.id), sudah = bundar(b.reduce((a, x) => a + x.data.rm, 0)), baki = Math.max(0, bundar(r.data.jumlah - sudah)), bulanIni = bundar(b.filter(x => x.tarikh.startsWith(kini.slice(0, 7))).reduce((a, x) => a + x.data.rm, 0)); return { r, d: r.data, b, sudah, baki, bulanIni, siap: baki === 0, lewat: baki > 0 && !!r.data.akhir && r.data.akhir < kini, ramal: ramal(baki, r.data.bulanan, kini) }; }
export const hutang = () => jenis('hutang').map(r => kiraHutang(r)).sort((a, b) => a.siap - b.siap || b.lewat - a.lewat || a.d.nama.localeCompare(b.d.nama));
export const jumlahHutang = arah => { const s = hutang().filter(x => x.d.arah === arah); return { baki: bundar(s.reduce((a, x) => a + x.baki, 0)), bulanan: bundar(s.filter(x => !x.siap).reduce((a, x) => a + Math.min(x.baki, x.d.bulanan || 0), 0)), n: s.filter(x => !x.siap).length }; };
export function simpanHutang(id, d) {
  if (!(+d.jumlah > 0)) throw new Error('Isi jumlah hutang.');
  const sudah = id && D.rekod.get(id) ? kiraHutang(D.rekod.get(id)).sudah : 0; if (+d.jumlah < sudah) throw new Error(`Sudah dibayar RM${sudah.toFixed(2)}. Jumlah tidak boleh kurang daripada itu.`);
  return simpan(id, 'hutang', d.tarikh, { arah: ARAH[d.arah] ? d.arah : 'bayar', s: d.s, nama: d.nama.trim(), jumlah: bundar(+d.jumlah), bulanan: bundar(+d.bulanan || 0), akhir: d.akhir || '', nota: (d.nota || '').trim() });
}
export function bayar(id, rm, tarikh) { const x = kiraHutang(D.rekod.get(id)); rm = bundar(+rm); if (!(rm > 0)) throw new Error('Isi jumlah bayaran.'); if (rm > x.baki) throw new Error(`Baki hanya RM${x.baki.toFixed(2)}.`); if (tarikh > iso()) throw new Error('Tarikh belum sampai.'); return simpan('', 'hutangbayar', tarikh, { nama: 'Bayaran hutang', h: id, rm }); }
export async function padamHutang(id) { for (const b of bayaran(id)) await D.padam(b.id); await D.padam(id); }
