// Rumah dan harian: simpan di mana, balik kampung, resit cukai, tempat makan dan kuiz berdua. Tiada paparan di sini.
import * as D from './data.js';
import * as E from './berdua.js';
import { iso } from './kira.js';

const nama = (a, b) => a.data.nama.localeCompare(b.data.nama);

/* ---------- Simpan di mana ---------- */
export const barang = (q = '') => E.jenis('simpan').filter(r => `${r.data.nama} ${r.data.tempat} ${r.data.nota || ''}`.toLowerCase().includes(q.trim().toLowerCase())).sort(nama);

/* ---------- Semak sebelum balik kampung ---------- */
export const SEMAK = { Kereta: ['Minyak penuh', 'Angin tayar dan tayar ganti', 'Air radiator dan wiper', 'Lampu dan brek', 'Baki Touch n Go', 'Roadtax dan lesen'], Rumah: ['Tutup gas', 'Cabut plug yang tidak guna', 'Tutup paip utama', 'Buang sampah', 'Habiskan makanan mudah rosak', 'Kunci pintu dan tingkap', 'Siram pokok'], Beg: ['Baju dan baju tidur', 'Telekung dan sejadah', 'Ubat dan supplement', 'Pengecas telefon', 'Alat mandi', 'Dompet dan kad pengenalan', 'Buah tangan'], Perjalanan: ['Semak trafik dan cuaca', 'Air dan snek', 'Tidur cukup sebelum memandu', 'Beritahu keluarga waktu bertolak'] };
const ID = 'balik-kampung';
export const semak = () => { const r = D.rekod.get(ID); return r && !r.padam ? r.data.item : Object.entries(SEMAK).flatMap(([k, a]) => a.map(n => ({ k, n, s: false }))); };
const simpanSemak = item => E.simpan('semakbalik', { nama: 'Semak balik kampung', item }, ID);
export const tikSemak = i => simpanSemak(semak().map((x, k) => k === i ? { ...x, s: !x.s } : x));
export const buangSemak = i => simpanSemak(semak().filter((_, k) => k !== i));
export const kosongSemak = () => simpanSemak(semak().map(x => ({ ...x, s: false })));
export function tambahSemak(k, n) { n = n.trim().slice(0, 60); if (!n) throw new Error('Tulis nama perkara.'); if (semak().some(x => x.k === k && x.n.toLowerCase() === n.toLowerCase())) throw new Error('Perkara ini sudah ada.'); return simpanSemak([...semak(), { k, n, s: false }].slice(0, 100)); }

/* ---------- Resit pelepasan cukai ---------- */
// Had bagi tahun taksiran 2026, daripada laporan Disember 2026. Bukan nasihat cukai.
export const HAD_TAHUN = 2026;
export const KATEGORI = {
  gaya: ['Gaya hidup', 2500, 'Buku, komputer, telefon, tablet, internet'], sukan: ['Sukan', 1000, 'Gim, alat sukan, sewa gelanggang, yuran pertandingan'],
  ubat: ['Perubatan sendiri, pasangan, anak', 10000, 'Penyakit serius. Vaksin, gigi dan pemeriksaan masing-masing had RM1,000'], ibubapa: ['Perubatan ibu bapa', 8000, 'Rawatan, gigi dan penjagaan'],
  insurans: ['Insurans perubatan dan pendidikan', 4000, 'Premium insurans atau takaful'], taska: ['Taska dan tadika', 3000, 'Pusat berdaftar. Seorang sahaja boleh tuntut'], belajar: ['Yuran belajar sendiri', 7000, 'Kursus yang layak'],
  susu: ['Alat penyusuan', 1000, 'Anak 2 tahun ke bawah, sekali setiap 2 tahun'], lancong: ['Pelancongan dalam negara', 1000, 'Tiket masuk tempat pelancongan. Hotel tidak termasuk'], hijau: ['Pengecas EV, CCTV, kompos', 2500, 'Ada had kekerapan tuntutan'], oku: ['Alat sokongan OKU', 6000, 'Diri, pasangan, anak atau ibu bapa'], lain: ['Lain-lain', 0, 'Zakat, derma atau belum pasti']
};
export const resit = (s, tahun) => D.senarai('BELANJA').filter(r => r.data.jenis === 'cukai' && (r.data.s || r.pemilik) === s && r.tarikh.startsWith(String(tahun))).sort((a, b) => b.tarikh.localeCompare(a.tarikh));
export function jumlah(s, tahun) { const r = resit(s, tahun); return Object.entries(KATEGORI).map(([k, [n, had]]) => { const j = Math.round(r.filter(x => x.data.kat === k).reduce((a, x) => a + x.data.rm, 0) * 100) / 100; return { k, n, had, j, kira: had ? Math.min(j, had) : 0, lebih: had && j > had }; }).filter(x => x.j); }
export function simpanResit(id, s, d) { if (d.tarikh > iso()) throw new Error('Tarikh belum sampai.'); if (!(d.rm > 0)) throw new Error('Isi jumlah pada resit.'); return D.simpan({ id, jenis: 'BELANJA', pemilik: 'berdua', tarikh: d.tarikh, data: { jenis: 'cukai', s, nama: 'Resit cukai', kedai: d.kedai.trim(), rm: Math.round(d.rm * 100) / 100, kat: KATEGORI[d.kat] ? d.kat : 'lain', nota: (d.nota || '').trim() } }); }
export const namaFail = r => `${r.tarikh} ${KATEGORI[r.data.kat][0]} RM${r.data.rm.toFixed(2)} ${r.data.kedai}`.replace(/[\\/:*?"<>|,]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 100) + '.jpg';
export const teksRingkas = (s, tahun, nm) => `Resit pelepasan cukai ${tahun}, ${nm}\n` + jumlah(s, tahun).map(x => `${x.n}: RM${x.j.toFixed(2)}${x.had ? ` (had RM${x.had})` : ''}`).join('\n') + '\n\n' + resit(s, tahun).map(r => `${r.tarikh}  RM${r.data.rm.toFixed(2)}  ${r.data.kedai} (${KATEGORI[r.data.kat][0]})`).join('\n');

/* ---------- Tempat makan nak cuba ---------- */
export const makan = () => E.jenis('nakmakan').sort(nama);
export const simpanMakan = (id, d) => E.simpan('nakmakan', { ...(id ? D.rekod.get(id).data : { pergi: '', bintang: 0 }), ...d }, id || undefined);

/* ---------- Kuiz kenal pasangan ---------- */
export const SOALAN = [['Hujung minggu yang paling best', 'Tidur lama', 'Berjalan-jalan', 'Kemas rumah', 'Jumpa keluarga'], ['Dapat RM1,000 percuma', 'Simpan', 'Beli barang', 'Bercuti', 'Belanja keluarga'], ['Sarapan pilihan', 'Nasi lemak', 'Roti canai', 'Roti dan telur', 'Tak sarapan'], ['Bila marah', 'Diam', 'Terus cakap', 'Pergi tidur', 'Makan'], ['Cara dipujuk', 'Makanan', 'Pelukan', 'Kata maaf', 'Beri masa'],
  ['Cuaca kegemaran', 'Hujan', 'Panas terik', 'Mendung', 'Malam sejuk'], ['Percutian idaman', 'Pantai', 'Gunung', 'Bandar besar', 'Rumah sahaja'], ['Paling takut', 'Lipas', 'Tempat tinggi', 'Gelap', 'Bercakap di depan ramai'], ['Kerja rumah paling malas', 'Lipat baju', 'Basuh pinggan', 'Mop lantai', 'Cuci bilik air'], ['Filem pilihan', 'Lawak', 'Seram', 'Aksi', 'Cinta'],
  ['Hadiah paling suka', 'Barang berguna', 'Bunga atau surat', 'Makanan', 'Masa bersama'], ['Minuman di kedai mamak', 'Teh tarik', 'Milo', 'Kopi', 'Air kosong'], ['Bila sakit, nak', 'Dimanja', 'Ditinggalkan tidur', 'Bubur', 'Tetap buat kerja'], ['Waktu paling segar', 'Subuh', 'Tengah hari', 'Petang', 'Tengah malam'], ['Benda pertama pagi', 'Tengok telefon', 'Mandi', 'Minum air', 'Tidur semula'],
  ['Kuih raya kegemaran', 'Tart nanas', 'Almond London', 'Semperit', 'Kuih tradisional'], ['Kalau ada kuasa', 'Terbang', 'Halimun', 'Baca fikiran', 'Henti masa'], ['Haiwan pilihan', 'Kucing', 'Burung', 'Ikan', 'Tiada'], ['Lauk wajib ada', 'Ayam', 'Ikan', 'Sayur', 'Sambal'], ['Suhu aircond', '16 hingga 18', '19 hingga 22', '23 hingga 25', 'Kipas sahaja'],
  ['Tahap pedas', 'Tak tahan', 'Sikit', 'Pedas', 'Pedas berapi'], ['Kali pertama jatuh hati kerana', 'Rupa', 'Lawak', 'Baik hati', 'Cara bercakap'], ['Memandu jauh, suka', 'Memandu', 'Tidur', 'Pilih lagu', 'Makan snek'], ['Senaman paling suka', 'Berjalan', 'Kekuatan', 'Sukan berkumpulan', 'Regangan'], ['Bila bosan', 'Skrol telefon', 'Tidur', 'Masak atau makan', 'Keluar rumah'],
  ['Buah kegemaran', 'Durian', 'Mangga', 'Tembikai', 'Anggur'], ['Warna pilihan', 'Hitam atau kelabu', 'Biru', 'Merah atau merah jambu', 'Hijau'], ['Paling penting dalam rumah', 'Dapur', 'Bilik tidur', 'Ruang tamu', 'Bilik air bersih'], ['Bila lambat', 'Panik', 'Tenang', 'Salahkan jam', 'Memang selalu lambat'], ['Tabiat nak diubah', 'Tidur lewat', 'Makan manis', 'Banyak telefon', 'Kurang senaman'],
  ['Dalam kumpulan', 'Paling bising', 'Pendengar', 'Tukang rancang', 'Tukang gelak'], ['Pencuci mulut', 'Ais krim', 'Kek', 'Cendol atau ABC', 'Buah'], ['Zaman sekolah', 'Ulat buku', 'Atlet', 'Kelakar kelas', 'Pendiam'], ['Kalau menang kereta', 'Pakai sendiri', 'Jual', 'Beri keluarga', 'Beri pasangan'], ['Bunyi paling tenang', 'Hujan', 'Ombak', 'Bacaan al-Quran', 'Senyap'],
  ['Masa tua nanti', 'Duduk kampung', 'Mengembara', 'Berkebun', 'Dekat dengan anak cucu'], ['Beli baju', 'Online', 'Pusat beli-belah', 'Pasar malam', 'Bila perlu sahaja'], ['Mesej panjang, biasanya', 'Baca semua', 'Balas esok', 'Balas satu perkataan', 'Terus telefon'], ['Bekal ke laut', 'Buku', 'Telefon', 'Makanan', 'Tikar dan bantal'], ['Bangga paling banyak dengan', 'Keluarga', 'Kerja', 'Badan makin sihat', 'Sabar']];
const SET = 5;
export const PUSINGAN = SOALAN.length / SET;
export const soalan = n => SOALAN.slice((n - 1) % PUSINGAN * SET, (n - 1) % PUSINGAN * SET + SET);
const dia = s => s === 'a' ? 'b' : 'a';
export const jawapan = (n, s) => { const r = D.rekod.get(`kuiz-${n}-${s}`); return r && !r.padam ? r.data : null; };
export const kini = s => { let n = 1; while (jawapan(n, s)) n++; return n; };
export function hantar(n, s, sendiri, teka) { if ([sendiri, teka].some(a => a.length !== SET || [...a].some(x => !(x >= 0 && x < 4)))) throw new Error('Jawab semua soalan dahulu.'); return E.simpan('kuiz', { nama: 'Kuiz berdua', n, s, sendiri: [...sendiri], teka: [...teka] }, `kuiz-${n}-${s}`); }
/** Markah s: berapa jawapan pasangan yang diteka betul. null selagi salah seorang belum jawab. */
export const markah = (n, s) => { const x = jawapan(n, s), y = jawapan(n, dia(s)); return x && y ? x.teka.filter((t, i) => t === y.sendiri[i]).length : null; };
export const selesai = () => { const a = []; for (let n = 1; jawapan(n, 'a') || jawapan(n, 'b'); n++) if (markah(n, 'a') !== null) a.push(n); return a.reverse(); };
