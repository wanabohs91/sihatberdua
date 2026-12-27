// Ibadah harian dan persediaan Ramadan serta raya. Rekod ibadah hanya untuk pemiliknya. Tiada paparan di sini.
import * as D from './data.js';
import * as K from './kira.js';
import * as M from './makan.js';
import * as P from './rancang.js';
import * as R from './ramadan.js';
import { dalamPeriod } from './kitaran.js';
import { BANDAR } from './latihan.js';

const { iso, tambahHari, bezaHari } = K;

/* ---------- Rekod harian ---------- */

export const LIMA = R.SOLAT.filter(([k]) => !['imsak', 'syuruk'].includes(k));
export const SUNAT = [['dhuha', 'Dhuha'], ['rawatib', 'Rawatib'], ['tahajud', 'Tahajud'], ['witir', 'Witir'], ['taubat', 'Taubat'], ['hajat', 'Hajat']];
export const hari = (s, t) => { const r = D.rekod.get(`ibadat-${s}-${t}`); return r && !r.padam ? r.data : {}; };
export const simpanHari = (s, t, d) => D.simpan({ id: `ibadat-${s}-${t}`, jenis: 'PUASA', pemilik: s, tarikh: t, data: { jenis: 'ibadat', ...hari(s, t), ...d } });
export const togol = (s, t, medan, k) => { const a = hari(s, t)[medan] || []; return simpanHari(s, t, { [medan]: a.includes(k) ? a.filter(x => x !== k) : [...a, k] }); };
export const uzur = (s, t = iso()) => dalamPeriod(s, t);
export const tetapan = s => ({ sasarQuran: 2, muka: 0, khatam: 0, ...(D.rekod.get(`ibadat-tetapan-${s}`)?.data || {}) });
export const simpanTetapan = (s, d) => D.simpan({ id: `ibadat-tetapan-${s}`, jenis: 'PUASA', pemilik: s, data: { ...tetapan(s), ...d, jenis: 'ibadattetapan' } });
/** Tambah atau tolak muka surat. Melepasi 604 dikira satu khatam. */
export async function baca(s, n, t = iso()) {
  const x = tetapan(s), d = hari(s, t).quran || 0, tambah = Math.max(-d, n);
  if (!tambah) return false;
  let muka = x.muka + tambah, khatam = x.khatam;
  if (muka >= R.MUKA_QURAN) { muka -= R.MUKA_QURAN; khatam++; }
  if (muka < 0) { if (khatam) { muka += R.MUKA_QURAN; khatam--; } else muka = 0; }
  await simpanHari(s, t, { quran: d + tambah });
  await simpanTetapan(s, { muka, khatam });
  return khatam > x.khatam;
}
export const khatamPada = s => { const x = tetapan(s); return x.sasarQuran ? tambahHari(iso(), Math.ceil((R.MUKA_QURAN - x.muka) / x.sasarQuran) - 1) : ''; };
export const sedekahBulan = (s, b = iso().slice(0, 7)) => D.senarai('PUASA', s).filter(r => r.pemilik === s && r.data.jenis === 'ibadat' && r.tarikh.startsWith(b)).reduce((a, r) => a + (r.data.sedekah || 0), 0);
export const ZIKIR = [['Subhanallah', 33], ['Alhamdulillah', 33], ['Allahu Akbar', 33], ['La ilaha illallah', 100], ['Astaghfirullah', 100], ['Selawat', 100]];

/* ---------- Tarikh hijrah ---------- */

export const BULAN = ['Muharam', 'Safar', 'Rabiulawal', 'Rabiulakhir', 'Jamadilawal', 'Jamadilakhir', 'Rejab', 'Syaaban', 'Ramadan', 'Syawal', 'Zulkaedah', 'Zulhijah'];
let fmt;
function kiraHijri(t) { fmt ||= new Intl.DateTimeFormat('en-u-ca-islamic-umalqura', { year: 'numeric', month: 'numeric', day: 'numeric' }); const p = Object.fromEntries(fmt.formatToParts(K.dariIso(t)).map(x => [x.type, x.value])); return [+p.year, +p.month, +p.day]; }
/** Tarikh JAKIM jika ada; jika tidak, jangkaan. */
export function hijri(t) { const h = R.waktu(t)?.hijri; if (h) { const [y, m, d] = h.split('-').map(Number); return { y, m, d, rasmi: true }; } const [y, m, d] = kiraHijri(t); return { y, m, d, rasmi: false }; }
export const hijriTeks = t => { const h = hijri(t); return `${h.d} ${BULAN[h.m - 1]} ${h.y}H`; };
const BESAR = { '1-1': 'Awal Muharam', '1-10': 'Hari Asyura', '3-12': 'Maulidur Rasul', '7-27': 'Israk dan Mikraj', '8-15': 'Nisfu Syaaban', '9-17': 'Nuzul al-Quran', '12-9': 'Hari Arafah', '12-10': 'Aidiladha' };
export function hariBesar(dari = iso(), n = 355) {
  const x = [];
  for (let i = 0; i <= n; i++) { const t = tambahHari(dari, i), h = hijri(t), nama = BESAR[`${h.m}-${h.d}`]; if (nama && !x.some(y => y.nama === nama && bezaHari(y.t, t) < 5)) x.push({ t, nama, rasmi: h.rasmi }); }
  for (const j of R.semuaJulat()) for (const [t, nama] of [[j.mula, 'Awal Ramadan'], [tambahHari(j.tamat, 1), 'Aidilfitri']]) if (t >= dari && t <= tambahHari(dari, n)) x.push({ t, nama, rasmi: j.disahkan });
  return x.sort((a, b) => a.t.localeCompare(b.t));
}

/* ---------- Kiblat ---------- */

/** Arah kiblat dalam darjah dari utara sebenar, ikut jalan terdekat di permukaan bumi. */
export function kiblat(la, lo) {
  const r = Math.PI / 180, a = 21.4225 * r, b = 39.8262 * r, x = la * r, d = b - lo * r;
  return (Math.atan2(Math.sin(d), Math.cos(x) * Math.tan(a) - Math.sin(x) * Math.cos(d)) / r + 360) % 360;
}
export const kiblatBandar = b => BANDAR[b] ? kiblat(...BANDAR[b]) : null;

/* ---------- Azan dan senaman ---------- */

/** Waktu solat fardu yang baru masuk dalam 90 saat lepas. */
export function baruMasuk(kini = Date.now()) {
  const w = R.waktu(iso(new Date(kini))), t = kini / 1000, x = w && LIMA.find(([k]) => t >= w[k] && t < w[k] + 90);
  return x ? { k: x[0], nama: x[1], masa: w[x[0]] } : null;
}
/** Solat yang waktunya masuk sebelum sesi selesai. */
export function solatDalam(saat, kini = Date.now()) {
  const w = R.waktu(iso(new Date(kini))), t = kini / 1000, x = w && LIMA.find(([k]) => w[k] > t && w[k] <= t + saat);
  return x ? { nama: x[1], masa: w[x[0]] } : null;
}

/* ---------- Doa ---------- */
// Tajuk, Arab, rumi, maksud, sumber.
export const DOA = [
  ['Sebelum makan', 'اللَّهُمَّ بَارِكْ لَنَا فِيمَا رَزَقْتَنَا وَقِنَا عَذَابَ النَّارِ', 'Allahumma barik lana fima razaqtana wa qina azaban nar', 'Ya Allah, berkatilah rezeki yang Engkau berikan kepada kami dan peliharalah kami daripada azab neraka.', 'Ibn as-Sunni. Mulakan dengan Bismillah.'],
  ['Selepas makan', 'الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنَا وَسَقَانَا وَجَعَلَنَا مُسْلِمِينَ', 'Alhamdulillahil lazi at\'amana wa saqana wa ja\'alana muslimin', 'Segala puji bagi Allah yang memberi kami makan dan minum serta menjadikan kami orang Islam.', 'Abu Daud dan at-Tirmizi'],
  ['Sebelum tidur', 'بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا', 'Bismikallahumma amutu wa ahya', 'Dengan nama-Mu ya Allah, aku mati dan aku hidup.', 'al-Bukhari'],
  ['Bangun tidur', 'الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ', 'Alhamdulillahil lazi ahyana ba\'da ma amatana wa ilaihin nusyur', 'Segala puji bagi Allah yang menghidupkan kami selepas mematikan kami, dan kepada-Nya kami dibangkitkan.', 'al-Bukhari'],
  ['Masuk tandas', 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ', 'Allahumma inni a\'uzu bika minal khubusi wal khaba\'is', 'Ya Allah, aku berlindung dengan-Mu daripada syaitan lelaki dan syaitan perempuan.', 'al-Bukhari dan Muslim'],
  ['Keluar tandas', 'غُفْرَانَكَ', 'Ghufranak', 'Aku memohon keampunan-Mu.', 'Abu Daud dan at-Tirmizi'],
  ['Keluar rumah atau pergi bersenam', 'بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ', 'Bismillahi tawakkaltu \'alallah, la haula wa la quwwata illa billah', 'Dengan nama Allah, aku bertawakal kepada Allah. Tiada daya dan kekuatan melainkan dengan Allah.', 'Abu Daud dan at-Tirmizi'],
  ['Naik kenderaan', 'سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنْقَلِبُونَ', 'Subhanal lazi sakhkhara lana haza wa ma kunna lahu muqrinin, wa inna ila rabbina lamunqalibun', 'Maha Suci Tuhan yang memudahkan kenderaan ini bagi kami, sedangkan kami tidak mampu menguasainya. Dan kepada Tuhan kami, kami pasti kembali.', 'az-Zukhruf 13 dan 14'],
  ['Berbuka puasa', 'ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ', 'Zahabaz zama\'u wabtallatil \'uruqu wa sabatal ajru in sya Allah', 'Telah hilang dahaga, telah basah urat-urat, dan telah tetap pahala, insya-Allah.', 'Abu Daud'],
  ['Mohon kesihatan badan', 'اللَّهُمَّ عَافِنِي فِي بَدَنِي اللَّهُمَّ عَافِنِي فِي سَمْعِي اللَّهُمَّ عَافِنِي فِي بَصَرِي لَا إِلَٰهَ إِلَّا أَنْتَ', 'Allahumma \'afini fi badani, Allahumma \'afini fi sam\'i, Allahumma \'afini fi basari, la ilaha illa anta', 'Ya Allah, sejahterakanlah badanku, pendengaranku dan penglihatanku. Tiada tuhan melainkan Engkau.', 'Abu Daud'],
  ['Untuk orang sakit', 'اللَّهُمَّ رَبَّ النَّاسِ أَذْهِبِ الْبَأْسَ اشْفِ أَنْتَ الشَّافِي لَا شِفَاءَ إِلَّا شِفَاؤُكَ شِفَاءً لَا يُغَادِرُ سَقَمًا', 'Allahumma rabban nas, azhibil ba\'s, isyfi antasy syafi, la syifa\'a illa syifa\'uk, syifa\'an la yughadiru saqama', 'Ya Allah Tuhan manusia, hilangkanlah kesakitan ini. Sembuhkanlah, Engkaulah Penyembuh. Tiada kesembuhan melainkan kesembuhan-Mu, kesembuhan yang tidak meninggalkan penyakit.', 'al-Bukhari dan Muslim'],
  ['Untuk pasangan dan keluarga', 'رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا', 'Rabbana hab lana min azwajina wa zurriyyatina qurrata a\'yun, waj\'alna lil muttaqina imama', 'Wahai Tuhan kami, kurniakanlah pasangan dan zuriat yang menjadi penyejuk mata kami, dan jadikanlah kami ikutan bagi orang yang bertakwa.', 'al-Furqan 74'],
  ['Untuk ibu bapa', 'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا', 'Rabbirhamhuma kama rabbayani saghira', 'Wahai Tuhanku, rahmatilah kedua-duanya sebagaimana mereka mendidikku semasa kecil.', 'al-Isra 24'],
  ['Kebaikan dunia dan akhirat', 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ', 'Rabbana atina fid dunya hasanah, wa fil akhirati hasanah, wa qina \'azaban nar', 'Wahai Tuhan kami, berilah kami kebaikan di dunia dan di akhirat, dan peliharalah kami daripada azab neraka.', 'al-Baqarah 201'],
  ['Masuk masjid', 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ', 'Allahummaftah li abwaba rahmatik', 'Ya Allah, bukakanlah untukku pintu-pintu rahmat-Mu.', 'Muslim'],
  ['Keluar masjid', 'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ', 'Allahumma inni as\'aluka min fadlik', 'Ya Allah, aku memohon limpah kurnia-Mu.', 'Muslim']
];

/* ---------- Zakat ---------- */

export const ZAKAT_LAMAN = [['Wilayah Persekutuan (PPZ-MAIWP)', 'https://www.zakat.com.my/'], ['Selangor', 'https://www.zakatselangor.com.my/'], ['Melaka', 'https://www.izakat.com/'], ['Pulau Pinang', 'https://zakat.mainpp.gov.my/'], ['Pahang', 'https://zakatpahang.my/'], ['Sarawak', 'https://www.tbs.org.my/']];
export const nisab = hargaEmas => 85 * (hargaEmas || 0);
/** jenis: gaji (setahun), simpanan (baki terendah setahun), fitrah (kadar x orang). */
export function zakat(jenis, d) {
  if (jenis === 'fitrah') return { jumlah: (d.kadar || 0) * (d.orang || 0), cukup: true };
  const asas = jenis === 'gaji' ? Math.max(0, (d.gaji || 0) * 12 + (d.lain || 0) - (d.tolak || 0)) : d.simpanan || 0, n = nisab(d.emas), cukup = n > 0 && asas >= n;
  return { asas, nisab: n, cukup, jumlah: cukup ? asas * .025 : 0, sebulan: cukup ? asas * .025 / 12 : 0 };
}

/* ---------- Persediaan Ramadan dan raya (dikongsi) ---------- */

const milikJenis = j => D.senarai('BELANJA').filter(r => r.data.jenis === j);
/** Menu sahur, berbuka dan moreh tanpa ulangan sepanjang Ramadan. */
export function menuRamadan(n, kal, benih = 1, alahan = P.alahanMenu()) {
  let x = benih * 7919 + 13; const rw = () => (x = (x * 48271) % 2147483647) / 2147483647, pakai = new Set();
  const s = M.semua().filter(r => !r.luar && !M.kenaAlahan(r, alahan) && !M.suka('a', r.id).sorok && !M.suka('b', r.id).sorok && r.minit <= 60), nasi = r => r.kat === 'lauk' && !P.adaKarbo(r) ? P.NASI : 0;
  const sahur = s.filter(r => r.kat === 'sarapan' && r.kal >= 250 || M.UTAMA.includes(r.kat) && r.minit <= 25 && r.prot >= 12 && r.kal <= 550), buka = s.filter(r => M.UTAMA.includes(r.kat) && r.prot >= 15), sayur = s.filter(r => r.kat === 'sayur' && r.kal <= 200), moreh = s.filter(r => r.kat === 'snek' && r.kal <= 250);
  let prot = [];
  const pilih = (a, sasar, f = () => 0) => { let b = null, m = Infinity; for (const r of a) { if (pakai.has(r.id)) continue; const v = Math.abs(r.kal + nasi(r) - sasar) / 45 + rw() * 2 + f(r); if (v < m) { m = v; b = r; } } if (b) pakai.add(b.id); return b; };
  return Array.from({ length: n }, () => {
    const v = pilih(sayur, 100), u = pilih(buka, kal * .5 - (v?.kal || 0) - 60, r => prot.includes(r.protein) ? 2.5 : 0), h = pilih(sahur, kal * .35, r => r.protein === u?.protein ? 1 : 0), k = pilih(moreh, kal * .12);
    prot = [u?.protein, prot[0]];
    // Sasaran tinggi: tambah snek pada sahur dan moreh, bukan membesarkan lauk.
    const jum = () => [h, u, v, k, ...lebih].filter(Boolean).reduce((t, r) => t + r.kal + nasi(r), 0) + 60, lebih = [];
    for (let i = 0; i < 3 && kal - jum() > 120; i++) lebih.push(pilih(moreh, Math.min(250, kal - jum())));
    const m = { S: [h, lebih[0], lebih[2]], M: [u, v], P: [k, lebih[1]] }; for (const q in m) m[q] = m[q].filter(Boolean).map(r => r.id);
    return { m, kal: jum() }; // termasuk tiga biji kurma
  });
}
// Bazar: nama, RM, kcal (anggaran seunit), pilihan lebih ringan?
export const BAZAR = [['Ayam percik seketul', 9, 320, 1], ['Ikan bakar seekor', 12, 220, 1], ['Satay 5 cucuk', 6, 225, 1], ['Nasi kerabu', 9, 600, 0], ['Nasi beriani', 12, 850, 0], ['Murtabak', 7, 600, 0], ['Roti john', 8, 600, 0], ['Popia basah 2', 4, 150, 1], ['Popia goreng 3', 3, 330, 0], ['Karipap 3', 3, 390, 0], ['Laksa', 7, 450, 1], ['Mi goreng', 6, 550, 0], ['Sup tulang', 9, 250, 1], ['Tauhu sumbat 2', 3, 220, 1], ['Bubur lambuk', 3, 250, 1], ['Kuih manis 4', 3, 440, 0], ['Tepung pelita 2', 3, 280, 0], ['Buah potong', 4, 70, 1], ['Air balang', 4, 180, 0], ['Air kelapa', 5, 60, 1], ['Air tebu', 4, 150, 0], ['Kurma 5 biji', 3, 110, 1]];
export const RAYA = { Pakaian: ['Baju Melayu', 'Baju kurung', 'Kasut', 'Tudung dan songkok', 'Gosok baju'], Rumah: ['Kemas ruang tamu', 'Cuci langsir', 'Tukar cadar', 'Pinggan mangkuk tetamu'], Makanan: ['Rendang', 'Ketupat atau lemang', 'Kuih raya', 'Air dan buah potong'], Ibadah: ['Zakat fitrah', 'Solat sunat Aidilfitri', 'Ziarah kubur'], Perjalanan: ['Servis kereta', 'Kad Touch n Go', 'Beg pakaian', 'Ubat dan supplement', 'Kunci rumah dan tutup gas'], 'Duit raya': ['Tukar duit baharu', 'Beli sampul'] };
const tahunRaya = () => R.julat()?.tahun || iso().slice(0, 4);
export const raya = () => milikJenis('raya').filter(r => r.data.tahun === tahunRaya());
export const tambahRaya = (kump, nama) => D.simpan({ id: `raya-${tahunRaya()}-${M.slug(nama) || 'x'}`, jenis: 'BELANJA', pemilik: 'berdua', data: { jenis: 'raya', tahun: tahunRaya(), kump, nama, siap: false } });
export const duitRaya = () => milikJenis('duitraya').filter(r => r.data.tahun === tahunRaya()).sort((a, b) => a.data.nama.localeCompare(b.data.nama));
export const simpanDuit = (id, d) => D.simpan({ id: id || undefined, jenis: 'BELANJA', pemilik: 'berdua', data: { jenis: 'duitraya', tahun: tahunRaya(), bil: 1, ...(id ? D.rekod.get(id).data : {}), ...d } });
/** Jumlah wang dan bilangan wang kertas mengikut sampul. */
export function kiraDuit(s = duitRaya().map(r => r.data)) {
  const nota = {}; let jumlah = 0, bil = 0;
  for (const d of s) { bil += d.bil; jumlah += d.rm * d.bil; let b = Math.round(d.rm); for (const n of [100, 50, 20, 10, 5, 1]) { const k = Math.floor(b / n); if (k) { nota[n] = (nota[n] || 0) + k * d.bil; b -= k * n; } } }
  return { jumlah, bil, nota: Object.entries(nota).sort((a, b) => b[0] - a[0]) };
}
