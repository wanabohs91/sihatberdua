// Berniaga kecil: barang, stok, tempahan, jualan, hutang pelanggan, belanja dan untung. Tiada paparan di sini.
import * as D from './data.js';
import { iso } from './kira.js';
export const bundar = x => Math.round(x * 100) / 100;
const jenis = j => D.senarai('BELANJA').filter(r => r.data.jenis === j), simpan = (id, j, tarikh, data) => D.simpan({ id: id || undefined, jenis: 'BELANJA', pemilik: 'berdua', tarikh, data: { ...data, jenis: j } });
export const STATUS = { baru: 'Baharu', siap: 'Sudah siap', hantar: 'Dalam penghantaran', selesai: 'Selesai' };

export const kedai = () => { const r = D.rekod.get('ng-kedai'); return { nama: '', tel: '', bayar: '', ...(r && !r.padam ? r.data : {}) }; };
export const simpanKedai = d => simpan('ng-kedai', 'ngkedai', iso(), { nama: d.nama.trim(), tel: (d.tel || '').trim(), bayar: (d.bayar || '').trim() });

export const barang = () => jenis('ngbarang').sort((a, b) => a.data.nama.localeCompare(b.data.nama));
export function simpanBarang(id, d) {
  const nama = d.nama.trim(), harga = bundar(+d.harga), kos = bundar(+d.kos || 0); if (!nama) throw new Error('Isi nama barang.'); if (!(harga > 0)) throw new Error('Isi harga jual.'); if (kos < 0) throw new Error('Semak kos.');
  return simpan(id, 'ngbarang', iso(), { nama, harga, kos, unit: (d.unit || '').trim(), jejak: !!d.jejak, min: Math.max(0, +d.min || 0) });
}
export const jualan = () => jenis('ngpesan'), selesai = () => jualan().filter(r => r.data.status === 'selesai'), tempahan = () => jualan().filter(r => r.data.status !== 'selesai').sort((a, b) => (a.data.hantar + (a.data.masa || '99')).localeCompare(b.data.hantar + (b.data.masa || '99')));
const jumQ = (senarai, b) => senarai.reduce((n, r) => n + r.data.baris.reduce((m, x) => m + (x.b === b ? x.q : 0), 0), 0);
/** Stok = semua yang masuk tolak yang sudah dijual. Selamat walaupun dua telefon merekod serentak. */
export const stok = b => { const masuk = jenis('ngmasuk').filter(r => r.data.b === b).reduce((n, r) => n + r.data.q, 0), ada = masuk - jumQ(selesai(), b), tempah = jumQ(tempahan(), b); return { ada, tempah, boleh: ada - tempah }; };
export const stokRendah = () => barang().filter(r => r.data.jejak && stok(r.id).boleh <= r.data.min);
export const tambahStok = (b, q, nota = '') => { q = +q; if (!Number.isInteger(q) || !q) throw new Error('Isi bilangan stok.'); if (stok(b).ada + q < 0) throw new Error(`Stok hanya ${stok(b).ada}.`); return simpan('', 'ngmasuk', iso(), { b, q, nota: nota.trim() }); };

/** Kiraan satu pesanan. */
export function kira(d) { const barang = bundar(d.baris.reduce((a, x) => a + x.q * x.rm, 0)), jumlah = bundar(Math.max(0, barang - (d.diskaun || 0) + (d.caj || 0))), dibayar = bundar((d.bayaran || []).reduce((a, x) => a + x.rm, 0)); return { barang, jumlah, dibayar, baki: bundar(Math.max(0, jumlah - dibayar)), kos: bundar(d.baris.reduce((a, x) => a + x.q * (x.kos || 0), 0)) }; }
export function simpanPesan(id, d, baris) {
  baris = baris.filter(x => x.q > 0); if (!baris.length) throw new Error('Pilih sekurang-kurangnya satu barang.');
  const lama = id ? D.rekod.get(id)?.data : null, terus = !!d.terus, x = { ...lama, baris: baris.map(({ b, nama, q, rm, kos }) => ({ b: b || '', nama, q, rm: bundar(rm), kos: bundar(kos || 0) })), nama: (d.nama || '').trim(), tel: (d.tel || '').trim(), alamat: (d.alamat || '').trim(), nota: (d.nota || '').trim(), diskaun: bundar(+d.diskaun || 0), caj: bundar(+d.caj || 0), hantar: d.hantar || lama?.hantar || iso(), masa: d.masa || '', status: lama?.status || (terus ? 'selesai' : 'baru'), bayaran: lama?.bayaran || [] };
  if (x.diskaun < 0 || x.caj < 0) throw new Error('Diskaun dan caj tidak boleh negatif.'); if (x.diskaun > kira({ ...x, diskaun: 0, caj: 0 }).barang) throw new Error('Diskaun melebihi jumlah barang.');
  if (terus && !lama) x.jual = d.tarikh || iso(); if (x.jual > iso()) throw new Error('Tarikh belum sampai.');
  const k = kira(x); if (k.dibayar > k.jumlah) throw new Error(`Pelanggan sudah bayar RM${k.dibayar.toFixed(2)}, lebih daripada jumlah baharu.`);
  if (!lama) { const rm = d.penuh ? k.jumlah : bundar(+d.bayar || 0); if (rm < 0 || rm > k.jumlah) throw new Error(`Bayaran mesti antara RM0 dan RM${k.jumlah.toFixed(2)}.`); if (rm) x.bayaran = [{ t: x.jual || iso(), rm }]; if (x.status === 'selesai' && rm < k.jumlah && !x.nama) throw new Error('Isi nama pelanggan jika belum bayar penuh.'); }
  return simpan(id, 'ngpesan', D.rekod.get(id)?.tarikh || x.jual || iso(), x);
}
const ubah = (id, d) => { const r = D.rekod.get(id); return simpan(id, 'ngpesan', r.tarikh, { ...r.data, ...d }); };
export const ubahStatus = (id, status) => ubah(id, { status, jual: status === 'selesai' ? D.rekod.get(id).data.jual || iso() : '' });
export function terima(id, rm, t = iso()) { rm = bundar(+rm); const d = D.rekod.get(id).data, k = kira(d); if (!(rm > 0)) throw new Error('Isi jumlah bayaran.'); if (rm > k.baki) throw new Error(`Baki hanya RM${k.baki.toFixed(2)}.`); return ubah(id, { bayaran: [...d.bayaran, { t, rm }] }); }
/** Pelanggan yang barangnya sudah diterima tetapi belum bayar penuh. */
export function hutang() { const o = {}; for (const r of selesai()) { const k = kira(r.data); if (k.baki) { const n = r.data.nama || 'Tanpa nama', x = o[n.toLowerCase()] ||= { nama: n, tel: '', baki: 0, r: [] }; x.baki = bundar(x.baki + k.baki); x.tel ||= r.data.tel; x.r.push(r); } } return Object.values(o).sort((a, b) => b.baki - a.baki); }

export const kos = bulan => jenis('ngkos').filter(r => r.tarikh.startsWith(bulan)).sort((a, b) => b.tarikh.localeCompare(a.tarikh));
export const simpanKos = (id, d) => { if (!(+d.rm > 0)) throw new Error('Isi jumlah belanja.'); if (d.tarikh > iso()) throw new Error('Tarikh belum sampai.'); return simpan(id, 'ngkos', d.tarikh, { nama: d.nama.trim(), rm: bundar(+d.rm) }); };
/** awalan: '2027-01-03' untuk hari atau '2027-01' untuk bulan. */
export function untung(awalan) { const a = selesai().filter(r => r.data.jual.startsWith(awalan)), k = a.map(r => kira(r.data)), jual = bundar(k.reduce((n, x) => n + x.jumlah, 0)), kosBarang = bundar(k.reduce((n, x) => n + x.kos, 0)), lain = bundar(kos(awalan).reduce((n, r) => n + r.data.rm, 0)); return { n: a.length, jual, kosBarang, lain, bersih: bundar(jual - kosBarang - lain), belum: bundar(k.reduce((n, x) => n + x.baki, 0)) }; }
export function laris(bulan) { const o = {}; for (const r of selesai().filter(r => r.data.jual.startsWith(bulan))) for (const x of r.data.baris) { const y = o[x.nama] ||= { nama: x.nama, q: 0, rm: 0 }; y.q += x.q; y.rm = bundar(y.rm + x.q * x.rm); } return Object.values(o).sort((a, b) => b.q - a.q); }

const rm = x => `RM${x.toFixed(2)}`;
export const noDok = r => `${r.data.status === 'selesai' && !kira(r.data).baki ? 'R' : 'INV'}-${(r.data.jual || r.tarikh).slice(2).replace(/-/g, '')}-${r.id.replace(/[^A-Za-z0-9]/g, '').slice(-4).toUpperCase()}`;
/** Teks untuk WhatsApp. */
export function teksDok(r) { const d = r.data, k = kira(d), s = kedai(), resit = !k.baki; return [`*${s.nama || (resit ? 'Resit' : 'Invois')}*`, `${resit ? 'Resit' : 'Invois'} ${noDok(r)}`, d.nama && `Kepada: ${d.nama}`, '', ...d.baris.map(x => `${x.q} x ${x.nama} = ${rm(x.q * x.rm)}`), d.diskaun && `Diskaun: -${rm(d.diskaun)}`, d.caj && `Penghantaran: ${rm(d.caj)}`, `*Jumlah: ${rm(k.jumlah)}*`, k.dibayar && `Dibayar: ${rm(k.dibayar)}`, k.baki && `*Baki: ${rm(k.baki)}*`, k.baki && s.bayar && `\nCara bayar: ${s.bayar}`, '\nTerima kasih'].filter(x => x || x === '').join('\n'); }
export function teksHarga(pilih, atas = '', bawah = '') { const s = kedai(), a = barang().filter(r => pilih.includes(r.id)); return [s.nama && `*${s.nama}*`, atas.trim() || 'Senarai harga', '', ...a.map(r => `• ${r.data.nama}${r.data.unit ? ` (${r.data.unit})` : ''}: *${rm(r.data.harga)}*`), '', bawah.trim(), s.tel && `Tempah: ${s.tel}`].filter(x => x || x === '').join('\n').replace(/\n{3,}/g, '\n\n').trim(); }
export async function padamBarang(id) { for (const r of jenis('ngmasuk').filter(r => r.data.b === id)) await D.padam(r.id); await D.padam(id); }
