// Hafazan, Asmaul Husna, zikir pagi petang, solat berjemaah, masjid, ceramah, nazar, korban, akikah dan panduan solat. Tiada paparan di sini.
import * as D from './data.js';
import * as K from './kira.js';
import * as I from './ibadah.js';
import * as R from './ramadan.js';
import { SURAH, HISN, KURSI, BASMALAH, ASMA_ARAB } from './surah.js';

const { iso, tambahHari, bezaHari } = K;
const rekod = id => { const r = D.rekod.get(id); return r && !r.padam ? r : null; };

/* ---------- Hafazan dan ulang kaji ---------- */

/** Urutan cadangan: paling pendek dan biasa dahulu. */
export const TURUTAN = [1, 112, 113, 114, 108, 103, 110, 111, 109, 106, 105, 107, 102, 104, 97, 94, 95, 93, 99, 101, 100, 98, 96, 91, 90, 92, 87, 88, 89];
export const JARAK = [1, 3, 7, 14, 30, 60];
export const hafaz = s => rekod(`hafaz-${s}`)?.data.s || {};
const simpanHafaz = (s, n, x) => D.simpan({ id: `hafaz-${s}`, jenis: 'PUASA', pemilik: s, data: { jenis: 'hafaz', s: { ...hafaz(s), [n]: x } } });
export const status = (s, n) => { const x = hafaz(s)[n] || {}, jum = SURAH[n][2].length; return { a: x.a || 0, jum, siap: (x.a || 0) >= jum, k: x.k || 0, u: x.u || '' }; };
/** Tanda hafal hingga ayat ke-a. Siap semua ayat: ulang kaji mula esok. */
export function tandaHafal(s, n, a) { const x = status(s, n), v = Math.max(0, Math.min(x.jum, a)); return simpanHafaz(s, n, v >= x.jum ? { a: v, k: 0, u: tambahHari(iso(), 1) } : { a: v }); }
/** Lancar: jarak ulang kaji dipanjangkan. Tersekat: mula semula esok. */
export function ulang(s, n, lancar) { const x = status(s, n), k = lancar ? Math.min(JARAK.length - 1, x.k + 1) : 0; return simpanHafaz(s, n, { a: x.a, k, u: tambahHari(iso(), JARAK[k]) }); }
export const perluUlang = (s, t = iso()) => TURUTAN.filter(n => { const x = status(s, n); return x.siap && x.u && x.u <= t; }).sort((a, b) => status(s, a).u.localeCompare(status(s, b).u));
export const bilHafal = s => TURUTAN.filter(n => status(s, n).siap).length;
export const audio = (n, a) => `https://everyayah.com/data/Husary_128kbps/${String(n).padStart(3, '0')}${String(a).padStart(3, '0')}.mp3`;

/* ---------- Asmaul Husna ---------- */

export const ASMA = `Ar-Rahman|Maha Pemurah
Ar-Rahim|Maha Mengasihani
Al-Malik|Maha Merajai
Al-Quddus|Maha Suci
As-Salam|Maha Sejahtera
Al-Mu'min|Maha Memberi Keamanan
Al-Muhaimin|Maha Memelihara
Al-Aziz|Maha Perkasa
Al-Jabbar|Maha Kuat Kehendak-Nya
Al-Mutakabbir|Maha Memiliki Kebesaran
Al-Khaliq|Maha Pencipta
Al-Bari'|Maha Mengadakan
Al-Musawwir|Maha Membentuk Rupa
Al-Ghaffar|Maha Pengampun
Al-Qahhar|Maha Menundukkan
Al-Wahhab|Maha Pemberi Kurnia
Ar-Razzaq|Maha Pemberi Rezeki
Al-Fattah|Maha Pembuka
Al-Alim|Maha Mengetahui
Al-Qabid|Maha Menyempitkan
Al-Basit|Maha Melapangkan
Al-Khafid|Maha Merendahkan
Ar-Rafi'|Maha Meninggikan
Al-Mu'izz|Maha Memuliakan
Al-Muzill|Maha Menghinakan
As-Sami'|Maha Mendengar
Al-Basir|Maha Melihat
Al-Hakam|Maha Menetapkan Hukum
Al-Adl|Maha Adil
Al-Latif|Maha Lembut
Al-Khabir|Maha Mendalam Pengetahuan-Nya
Al-Halim|Maha Penyantun
Al-Azim|Maha Agung
Al-Ghafur|Maha Memaafkan
Asy-Syakur|Maha Menghargai Amalan
Al-Aliyy|Maha Tinggi
Al-Kabir|Maha Besar
Al-Hafiz|Maha Menjaga
Al-Muqit|Maha Memberi Keperluan
Al-Hasib|Maha Menghitung
Al-Jalil|Maha Luhur
Al-Karim|Maha Mulia
Ar-Raqib|Maha Mengawasi
Al-Mujib|Maha Memperkenankan
Al-Wasi'|Maha Luas
Al-Hakim|Maha Bijaksana
Al-Wadud|Maha Mengasihi
Al-Majid|Maha Mulia Kebesaran-Nya
Al-Ba'ith|Maha Membangkitkan
Asy-Syahid|Maha Menyaksikan
Al-Haqq|Maha Benar
Al-Wakil|Maha Mentadbir Urusan
Al-Qawiyy|Maha Kuat
Al-Matin|Maha Teguh
Al-Waliyy|Maha Melindungi
Al-Hamid|Maha Terpuji
Al-Muhsi|Maha Menghitung Segala-galanya
Al-Mubdi'|Maha Memulakan
Al-Mu'id|Maha Mengembalikan
Al-Muhyi|Maha Menghidupkan
Al-Mumit|Maha Mematikan
Al-Hayy|Maha Hidup
Al-Qayyum|Maha Berdiri Sendiri
Al-Wajid|Maha Mendapatkan
Al-Maajid|Maha Mulia
Al-Wahid|Maha Esa
Al-Ahad|Maha Tunggal
As-Samad|Tempat Bergantung Segala Makhluk
Al-Qadir|Maha Berkuasa
Al-Muqtadir|Maha Menentukan
Al-Muqaddim|Maha Mendahulukan
Al-Mu'akhkhir|Maha Mengemudiankan
Al-Awwal|Yang Awal
Al-Akhir|Yang Akhir
Az-Zahir|Maha Nyata
Al-Batin|Maha Tersembunyi
Al-Wali|Maha Memerintah
Al-Muta'ali|Maha Tinggi Kemuliaan-Nya
Al-Barr|Maha Berbuat Kebajikan
At-Tawwab|Maha Penerima Taubat
Al-Muntaqim|Maha Memberi Balasan
Al-Afuww|Maha Memaafkan Kesalahan
Ar-Ra'uf|Maha Belas Kasihan
Malikul Mulk|Pemilik Segala Kerajaan
Zul Jalali wal Ikram|Pemilik Keagungan dan Kemuliaan
Al-Muqsit|Maha Saksama
Al-Jami'|Maha Mengumpulkan
Al-Ghaniyy|Maha Kaya
Al-Mughni|Maha Memberi Kekayaan
Al-Mani'|Maha Mencegah
Ad-Darr|Maha Memberi Mudarat
An-Nafi'|Maha Memberi Manfaat
An-Nur|Maha Bercahaya
Al-Hadi|Maha Memberi Petunjuk
Al-Badi'|Maha Pencipta Tanpa Contoh
Al-Baqi|Maha Kekal
Al-Warith|Maha Mewarisi
Ar-Rasyid|Maha Memimpin ke Jalan Benar
As-Sabur|Maha Sabar`.split('\n').map((x, i) => [ASMA_ARAB[i], ...x.split('|')]);
/** Tiga nama setiap hari. Semua 99 selesai dalam 33 hari. */
export const asmaHari = (t = iso()) => { const n = ((bezaHari('2027-01-01', t) % 33) + 33) % 33; return [0, 1, 2].map(i => n * 3 + i); };

/* ---------- Zikir pagi dan petang ---------- */

const petang78 = 'اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ', tiga = [112, 113, 114].map(n => `${BASMALAH}\n${SURAH[n][2].join(' ۝ ')}`).join('\n');
// kunci, tajuk, kali, Arab (atau {pagi, petang}), maksud ringkas, bila
export const ZIKIR = [
  ['kursi', 'Ayat Kursi', 1, KURSI, 'Surah al-Baqarah, ayat 255.', ''],
  ['qul', 'Tiga Qul', 3, tiga, 'Surah al-Ikhlas, al-Falaq dan an-Nas.', ''],
  ['78', 'Dengan-Mu kami berpagi dan berpetang', 1, { pagi: HISN[78], petang: petang78 }, 'Hidup dan mati kami dengan kehendak Allah dan kepada-Nya kami kembali.', ''],
  ['79', 'Penghulu istighfar', 1, HISN[79], 'Mengakui Allah sebagai Tuhan, mengakui nikmat dan dosa, kemudian memohon ampun.', ''],
  ['82', 'Mohon kesihatan', 3, HISN[82], 'Memohon kesihatan badan, pendengaran dan penglihatan serta perlindungan daripada kekufuran, kefakiran dan azab kubur.', ''],
  ['86', 'Perlindungan dengan nama Allah', 3, HISN[86], 'Dengan nama Allah, tiada sesuatu di bumi dan di langit dapat memudaratkan.', ''],
  ['87', 'Reda dengan Allah', 3, HISN[87], 'Aku reda Allah sebagai Tuhan, Islam sebagai agama dan Muhammad sebagai nabi.', ''],
  ['88', 'Mohon diperbaiki segala urusan', 1, HISN[88], 'Dengan rahmat-Mu aku memohon pertolongan, perbaikilah urusanku dan jangan biarkan aku bersendirian.', ''],
  ['97', 'Perlindungan waktu petang', 3, HISN[97], 'Aku berlindung dengan kalimah Allah yang sempurna daripada kejahatan makhluk-Nya.', 'petang'],
  ['92', 'Tahlil', 10, HISN[92], 'Tiada tuhan melainkan Allah, bagi-Nya kerajaan dan pujian.', ''],
  ['91', 'Tasbih dan tahmid', 100, HISN[91], 'Maha Suci Allah dan segala puji bagi-Nya.', ''],
  ['98', 'Selawat', 10, HISN[98], 'Ya Allah, limpahkan selawat dan salam kepada Nabi kami Muhammad.', '']
].map(([k, t, n, arab, m, bila]) => ({ k, t, n, arab, m, bila }));
export const zikirWaktu = w => ZIKIR.filter(x => !x.bila || x.bila === w).map(x => ({ ...x, arab: typeof x.arab === 'string' ? x.arab : x.arab[w] }));
export const waktuZikir = jam => jam < 14 ? 'pagi' : 'petang';
export const kiraZikir = (s, w, t = iso()) => I.hari(s, t).zik?.[w] || {};
export async function tambahZikir(s, w, k) { const z = I.hari(s, iso()).zik || {}, had = ZIKIR.find(x => x.k === k).n, n = Math.min(had, (z[w]?.[k] || 0) + 1); await I.simpanHari(s, iso(), { zik: { ...z, [w]: { ...z[w], [k]: n } } }); return n >= had; }
export const resetZikir = (s, w) => I.simpanHari(s, iso(), { zik: { ...(I.hari(s, iso()).zik || {}), [w]: {} } });
export const siapZikir = (s, w, t = iso()) => { const x = kiraZikir(s, w, t); return zikirWaktu(w).filter(z => (x[z.k] || 0) >= z.n).length; };

/* ---------- Jumaat ---------- */

export const JUMAAT = [['kahfi', 'Baca surah al-Kahfi'], ['selawat', 'Banyakkan selawat'], ['mandi', 'Mandi sunat Jumaat'], ['kemas', 'Potong kuku, pakai bersih dan wangi'], ['awal', 'Datang awal ke masjid'], ['khutbah', 'Dengar khutbah tanpa berbual'], ['doa', 'Berdoa, terutama selepas Asar'], ['sedekah', 'Sedekah']];

/* ---------- Solat berjemaah berdua (dikongsi) ---------- */

export const jemaah = t => rekod(`jemaah-${t}`)?.data.solat || [];
export const togolJemaah = (t, k) => { const a = jemaah(t); return D.simpan({ id: `jemaah-${t}`, jenis: 'PUASA', pemilik: 'berdua', tarikh: t, data: { jenis: 'jemaah', solat: a.includes(k) ? a.filter(x => x !== k) : [...a, k] } }); };
export const jumlahJemaah = (b = iso().slice(0, 7)) => D.senarai('PUASA').filter(r => r.data.jenis === 'jemaah' && r.tarikh.startsWith(b)).reduce((a, r) => a + r.data.solat.length, 0);

/* ---------- Senarai: masjid, ceramah, doa orang, nazar ---------- */

const bolehLihat = (r, s) => r.pemilik === s || r.pemilik === 'berdua';
export const senarai = (jenis, s) => D.senarai('PUASA').filter(r => r.data.jenis === jenis && bolehLihat(r, s)).sort((a, b) => (b.tarikh || '').localeCompare(a.tarikh || '') || b.ubah - a.ubah);
/** Simpan rekod. Jika perkongsian berubah, rekod lama dipadam dan rekod baharu dibuat. */
export async function simpan(jenis, s, d, { id, tarikh = iso(), kongsi = false } = {}) {
  const lama = id && rekod(id), pemilik = kongsi ? 'berdua' : s, tukar = lama && lama.pemilik !== pemilik;
  const r = await D.simpan({ id: tukar ? undefined : id, jenis: 'PUASA', pemilik, tarikh, data: { ...(lama?.data || {}), ...d, jenis } });
  if (tukar) await D.padam(lama.id);
  return r;
}
export const SEBAB = { nazar: 'Puasa nazar', sumpah: 'Kafarah sumpah (3 hari)', lain: 'Kafarah lain' };
export const nazar = s => senarai('nazar', s).filter(r => r.pemilik === s).map(r => ({ r, d: r.data, siap: r.data.siap || [], baki: Math.max(0, r.data.jum - (r.data.siap || []).length) }));
export const togolNazar = (r, t = iso()) => { const a = r.data.siap || []; return D.simpan({ ...r, data: { ...r.data, siap: a.includes(t) ? a.filter(x => x !== t) : a.length < r.data.jum ? [...a, t].sort() : a } }); };
export const didoakan = (r, s, t = iso()) => r.data.doa?.[s] === t;
export const tandaDoa = (r, s, t = iso()) => D.simpan({ ...r, data: { ...r.data, doa: { ...(r.data.doa || {}), [s]: didoakan(r, s, t) ? '' : t } } });

/* ---------- Ramadan, korban dan akikah ---------- */

/** Kiraan ke Ramadan: { hari, mula, disahkan } atau { hariKe } semasa Ramadan. */
export function keRamadan(t = iso()) {
  const j = R.semuaJulat().find(x => x.tamat >= t); if (!j) return null;
  return t >= j.mula ? { hariKe: bezaHari(j.mula, t) + 1, mula: j.mula, disahkan: j.disahkan } : { hari: bezaHari(t, j.mula), mula: j.mula, disahkan: j.disahkan };
}
export const BAHAGIAN = { lembu: ['Satu bahagian lembu', 'Lembu atau kerbau boleh dikongsi hingga 7 bahagian.'], kambing: ['Seekor kambing', 'Kambing untuk seorang sahaja, tidak boleh dikongsi.'] };
export const SEMAK_KORBAN = ['Pilih penganjur atau ladang', 'Semak umur dan kesihatan haiwan', 'Bayar dan simpan resit', 'Niat dan wakalah (serah kuasa)', 'Jangan potong kuku dan rambut mulai 1 Zulhijah (sunat)', 'Agih daging: sendiri, jiran dan fakir miskin'];
export const SEMAK_AKIKAH = ['Pilih penganjur atau ladang', 'Semak umur dan kesihatan haiwan', 'Bayar dan simpan resit', 'Cukur rambut bayi dan sedekah', 'Umum nama anak', 'Masak dan jemput saudara'];
export const rancang = id => rekod(id)?.data || null;
export const simpanRancang = (id, d) => D.simpan({ id, jenis: 'PUASA', pemilik: 'berdua', data: { ...(rancang(id) || {}), ...d, jenis: 'rancang' } });
/** Jumlah yang perlu disimpan setiap bulan sebelum tarikh akhir. */
export function simpanan(harga, sudah, akhir, t = iso()) { const baki = Math.max(0, harga - sudah), hari = bezaHari(t, akhir), bulan = Math.max(1, Math.floor(hari / 30.44)); return { baki, hari, bulan, sebulan: Math.ceil(baki / bulan * 100) / 100 }; }
export const aidiladha = (t = iso()) => I.hariBesar(t, 385).find(x => x.nama === 'Aidiladha') || null;
/** Hari lahir dikira sebagai hari pertama: hari ke-7 ialah enam hari selepasnya. */
export const hariAkikah = lahir => [7, 14, 21].map(n => [n, tambahHari(lahir, n - 1)]);
export const ekorAkikah = jantina => jantina === 'L' ? 2 : 1;

/* ---------- Panduan solat ---------- */

/** Boleh jamak dan qasar? Ikut syarat Mufti Wilayah Persekutuan. */
export function musafir(km, hari) {
  if (!(km >= 81)) return { boleh: false, t: 'Jarak kurang daripada 81 km. Solat seperti biasa.' };
  return hari >= 4 ? { boleh: false, t: 'Berniat menetap 4 hari atau lebih, tidak termasuk hari tiba dan hari keluar. Boleh jamak dan qasar dalam perjalanan sahaja, bukan selepas tiba.' } : { boleh: true, t: 'Jarak dan tempoh memenuhi syarat. Boleh jamak dan qasar selepas keluar dari kawasan tempat tinggal.' };
}
export const JAMAK = {
  'Syarat perjalanan': ['Jarak 81 km atau lebih sehala.', 'Ada destinasi yang jelas dan tujuannya bukan maksiat.', 'Sudah keluar dari kawasan tempat tinggal.', 'Tidak berniat menetap 4 hari atau lebih, tidak termasuk hari tiba dan hari keluar.'],
  'Qasar: pendekkan': ['Zohor, Asar dan Isyak: 4 rakaat menjadi 2 rakaat.', 'Subuh dan Maghrib tidak boleh dipendekkan.', 'Jangan ikut imam yang solat penuh. Jika ikut, solat penuh 4 rakaat.'],
  'Jamak takdim: awal': ['Gabung Zohor dan Asar dalam waktu Zohor, atau Maghrib dan Isyak dalam waktu Maghrib.', 'Solat ikut turutan: Zohor dahulu, atau Maghrib dahulu.', 'Niat jamak semasa solat pertama.', 'Terus solat kedua tanpa selang lama.'],
  'Jamak takhir: lewat': ['Gabung dalam waktu Asar, atau dalam waktu Isyak.', 'Pasang niat untuk jamak takhir semasa masih dalam waktu solat pertama.', 'Turutan tidak wajib, tetapi lebih baik ikut turutan.'],
  'Contoh niat': ['Zohor: Sahaja aku solat fardu Zohor dua rakaat, qasar dan dijamakkan dengan Asar, tunai kerana Allah Taala.', 'Maghrib: Sahaja aku solat fardu Maghrib tiga rakaat, dijamakkan dengan Isyak, tunai kerana Allah Taala.']
};
export const JENAZAH = [
  ['Berdiri dan niat', 'Solat berdiri, tiada rukuk dan sujud. Niat: Sahaja aku solat ke atas jenazah ini empat takbir, fardu kifayah kerana Allah Taala. Makmum tambah niat mengikut imam.'],
  ['Takbir pertama', 'Baca al-Fatihah.'],
  ['Takbir kedua', 'Baca selawat ke atas Nabi. Yang paling baik ialah selawat Ibrahimiyah seperti dalam tahiyat akhir.'],
  ['Takbir ketiga', 'Doakan jenazah. Paling ringkas: Allahummaghfir lahu warhamhu (perempuan: laha, warhamha).', HISN[156]],
  ['Takbir keempat', 'Berdoa sebentar untuk jenazah dan semua orang Islam.', HISN[157]],
  ['Salam', 'Beri salam ke kanan dan ke kiri.']
];
