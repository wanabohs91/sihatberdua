// Bayar hutang lebih awal, ASB, emas, anggaran bersara, baiki atau beli. Kiraan dan rekod sahaja. Tiada paparan di sini.
import * as D from './data.js';
import { iso } from './kira.js';
const bundar = x => Math.round(x * 100) / 100, jenis = j => D.senarai('BELANJA').filter(r => r.data.jenis === j), simpan = (id, j, tarikh, data) => D.simpan({ id: id || undefined, jenis: 'BELANJA', pemilik: 'berdua', tarikh, data: { ...data, jenis: j } });
const perlu = (v, t, min = 0) => { v = +v; if (!Number.isFinite(v) || v < min) throw new Error(t); return v; };

function habis(baki, kadar, bulanan) { let n = 0, untung = 0; while (baki > .005) { const u = baki * kadar / 1200; if (bulanan <= u + .005) return null; untung += u; baki = Math.max(0, baki + u - bulanan); if (++n > 1200) return null; } return { bulan: n, untung: bundar(untung) }; }
/** Banding bayaran biasa dengan bayaran tambahan. Baki berkurang setiap bulan. */
export function awal(d) {
  const baki = perlu(d.baki, 'Isi baki hutang.', .01), kadar = perlu(d.kadar || 0, 'Semak kadar setahun.'), bulanan = perlu(d.bulanan, 'Isi bayaran sebulan.', .01), tambah = perlu(d.tambah || 0, 'Semak bayaran tambahan.'), sekali = perlu(d.sekali || 0, 'Semak bayaran sekali gus.');
  const biasa = habis(baki, kadar, bulanan); if (!biasa) throw new Error(`Bayaran sebulan perlu lebih daripada RM${bundar(baki * kadar / 1200).toFixed(2)} untuk mengurangkan hutang.`);
  const cepat = habis(Math.max(0, baki - sekali), kadar, bulanan + tambah); return { biasa, cepat, jimatBulan: biasa.bulan - cepat.bulan, jimat: bundar(biasa.untung - cepat.untung) };
}
export const tempoh = n => { const t = Math.floor(n / 12), b = n % 12; return [t && `${t} tahun`, (b || !t) && `${b} bulan`].filter(Boolean).join(' '); };

/* ---------- ASB ---------- */
export const ASB = { masuk: 'Simpanan masuk', dividen: 'Dividen dan bonus', keluar: 'Pengeluaran' };
export const asb = s => jenis('asb').filter(r => r.data.s === s).sort((a, b) => b.tarikh.localeCompare(a.tarikh));
const arah = r => r.data.arah === 'keluar' ? -r.data.rm : r.data.rm;
export const bakiAsb = (s, hingga = '9999') => bundar(asb(s).filter(r => r.tarikh <= hingga).reduce((a, r) => a + arah(r), 0));
export const jumlahAsb = (s, a) => bundar(asb(s).filter(r => r.data.arah === a).reduce((n, r) => n + r.data.rm, 0));
export function simpanAsb(id, d) {
  const rm = bundar(perlu(d.rm, 'Isi jumlah.', .01)); if (d.tarikh > iso()) throw new Error('Tarikh belum sampai.');
  const lain = bundar(asb(d.s).filter(r => r.id !== id).reduce((a, r) => a + arah(r), 0)); if (lain + (d.arah === 'keluar' ? -rm : rm) < 0) throw new Error(`Baki tidak cukup. Baki RM${lain.toFixed(2)}.`);
  return simpan(id, 'asb', d.tarikh, { s: d.s, arah: ASB[d.arah] ? d.arah : 'masuk', rm, nota: (d.nota || '').trim() });
}
/** Purata baki minimum bulanan darab sen seunit. Bulan yang belum tiba guna baki semasa. */
export function dividenAsb(s, tahun, sen) {
  perlu(sen, 'Isi kadar sen seunit.'); const t = [...asb(s)].reverse(); let jum = 0;
  for (let b = 1; b <= 12; b++) { const k = `${tahun}-${String(b).padStart(2, '0')}`; let baki = t.filter(r => r.tarikh <= `${k}-01`).reduce((a, r) => a + arah(r), 0), min = baki; for (const r of t) if (r.tarikh > `${k}-01` && r.tarikh.startsWith(k)) { baki += arah(r); min = Math.min(min, baki); } jum += min; }
  const purata = bundar(jum / 12); return { purata, rm: bundar(purata * sen / 100) };
}

/* ---------- Emas ---------- */
export const TULEN = { 999: '999 (24 karat)', 916: '916 (22 karat)', 835: '835', 750: '750 (18 karat)' };
export const emas = () => jenis('emas').sort((a, b) => b.tarikh.localeCompare(a.tarikh));
export const hargaEmas = () => { const r = D.rekod.get('emas-harga'); return r && !r.padam ? { ...r.data, tarikh: r.tarikh } : { h: {} }; };
export const simpanHargaEmas = d => simpan('emas-harga', 'emasharga', iso(), { h: Object.fromEntries(Object.keys(TULEN).map(k => [k, bundar(+d['h' + k] || 0)]).filter(x => x[1] > 0)) });
export const simpanEmas = (id, d) => { if (d.tarikh > iso()) throw new Error('Tarikh belum sampai.'); return simpan(id, 'emas', d.tarikh, { s: d.s, nama: d.nama.trim(), tulen: TULEN[d.tulen] ? String(d.tulen) : '999', gram: perlu(d.gram, 'Isi berat dalam gram.', .01), rm: bundar(perlu(d.rm || 0, 'Semak harga beli.')), simpan: (d.simpan || '').trim() }); };
export function jumlahEmas() { const h = hargaEmas().h, a = emas(), ada = a.filter(r => h[r.data.tulen] && r.data.rm > 0); return { gram: bundar(a.reduce((n, r) => n + r.data.gram, 0)), modal: bundar(a.reduce((n, r) => n + r.data.rm, 0)), nilai: bundar(a.reduce((n, r) => n + r.data.gram * (h[r.data.tulen] || 0), 0)), beza: bundar(ada.reduce((n, r) => n + r.data.gram * h[r.data.tulen] - r.data.rm, 0)), tiada: a.filter(r => !h[r.data.tulen]).length }; }

/* ---------- Bersara ---------- */
/** Semua kadar ialah andaian pengguna. belanja dalam nilai wang hari ini. */
export function bersara(d) {
  const kini = perlu(d.umur, 'Isi umur sekarang.', 15), henti = perlu(d.henti, 'Isi umur bersara.', 16), hingga = perlu(d.hingga, 'Isi umur akhir.', 17); if (henti <= kini || hingga <= henti || hingga > 110) throw new Error('Umur bersara mesti selepas umur sekarang, dan umur akhir selepas umur bersara.');
  const r = perlu(d.pulangan || 0, 'Semak pulangan.') / 1200, f = perlu(d.naik || 0, 'Semak kenaikan harga.') / 1200, n = Math.round((henti - kini) * 12), m = Math.round((hingga - henti) * 12), bulan = perlu(d.bulanan || 0, 'Semak simpanan sebulan.'); let baki = perlu(d.ada || 0, 'Semak simpanan sekarang.'), kos = perlu(d.belanja, 'Isi belanja sebulan.', 1);
  for (let i = 0; i < n; i++) { baki = baki * (1 + r) + bulan; kos *= 1 + f; } const terkumpul = baki, kosMula = kos;
  let perluan = 0, k = kosMula; for (let i = 0; i < m; i++) { perluan += k / (1 + r) ** i; k *= 1 + f; }
  let tahan = 0; while (baki >= kos && tahan < 1200) { baki = (baki - kos) * (1 + r); kos *= 1 + f; tahan++; }
  const kurang = Math.max(0, perluan - terkumpul), ganda = r ? ((1 + r) ** n - 1) / r : n;
  return { terkumpul: bundar(terkumpul), kosMula: bundar(kosMula), perlu: bundar(perluan), tahan: Math.min(tahan, 1200), cukup: tahan >= m, kurang: bundar(kurang), tambah: bundar(kurang / ganda) };
}

/* ---------- Baiki atau beli ---------- */
export function banding(d) { const baiki = perlu(d.baiki, 'Isi kos baiki.'), tahanB = perlu(d.tahan, 'Isi jangka tahan selepas baiki.', .1), baharu = perlu(d.baharu, 'Isi harga baharu.', .01), hayat = perlu(d.hayat, 'Isi jangka tahan barang baharu.', .1), jimat = perlu(d.jimat || 0, 'Semak penjimatan.'), jual = perlu(d.jual || 0, 'Semak nilai jual.'); const a = bundar(baiki / tahanB), b = bundar((baharu - jual) / hayat - jimat); return { baiki: a, baharu: b, pilih: Math.abs(a - b) < Math.max(1, Math.abs(b) * .05) ? 'sama' : a < b ? 'baiki' : 'baharu', beza: bundar(Math.abs(a - b)) }; }
