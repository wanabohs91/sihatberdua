// Hadis pilihan, kisah nabi, sirah, tajwid asas, panduan umrah dan haji. Ringkasan Bahasa Melayu ditulis sendiri. Tiada paparan di sini.
import { AYAT } from './ayatpilih.js';
import { SURAH } from './surah.js';

const urai = t => t.trim().split('\n').map(x => x.split('|'));
// N = Hadis 40 Imam Nawawi, B = Sahih al-Bukhari. Nombor ikut sunnah.com.
export const HADIS = urai(`N1|Setiap amalan bergantung kepada niat, dan seseorang mendapat apa yang dia niatkan.|Bukhari dan Muslim
N3|Islam dibina atas lima perkara: syahadah, solat, zakat, haji dan puasa Ramadan.|Bukhari dan Muslim
N6|Yang halal jelas dan yang haram jelas. Sesiapa menjauhi yang syubhah telah menjaga agama dan maruahnya.|Bukhari dan Muslim
N7|Agama itu nasihat.|Muslim
N9|Jauhi apa yang dilarang, dan buat apa yang disuruh sekadar yang termampu.|Bukhari dan Muslim
N11|Tinggalkan yang meragukan dan ambil yang tidak meragukan.|Tirmizi dan Nasa'i
N12|Antara keelokan Islam seseorang ialah meninggalkan perkara yang tidak berkaitan dengannya.|Tirmizi
N13|Tidak sempurna iman seseorang sehingga dia suka untuk saudaranya apa yang dia suka untuk dirinya.|Bukhari dan Muslim
N15|Sesiapa beriman kepada Allah dan hari akhirat, berkatalah yang baik atau diam, serta muliakan jiran dan tetamu.|Bukhari dan Muslim
N16|Seorang lelaki meminta nasihat. Nabi menjawab berulang kali: jangan marah.|Bukhari
N17|Allah mewajibkan kebaikan dalam semua perkara, termasuk ketika menyembelih.|Muslim
N18|Bertakwa di mana sahaja, ikuti kesalahan dengan kebaikan, dan berakhlak baik dengan manusia.|Tirmizi
N19|Jaga perintah Allah, Allah akan menjagamu. Apabila meminta, mintalah kepada Allah.|Tirmizi
N20|Jika tidak malu, buatlah apa yang kamu mahu. Malu menjaga kita daripada keburukan.|Bukhari
N21|Katakan "aku beriman kepada Allah", kemudian tetap teguh.|Muslim
N23|Bersuci ialah separuh daripada iman.|Muslim
N25|Setiap tasbih, takbir, tahmid dan tahlil ialah sedekah. Menyuruh kebaikan juga sedekah.|Muslim
N26|Setiap sendi ada sedekahnya setiap hari: mendamaikan orang, membantu, kata yang baik dan membuang halangan di jalan.|Bukhari dan Muslim
N27|Kebaikan ialah akhlak yang baik. Dosa ialah yang menggelisahkan hatimu dan kamu tidak suka orang mengetahuinya.|Muslim
N31|Zuhudlah terhadap dunia, Allah akan mengasihimu. Zuhudlah terhadap milik orang, orang akan mengasihimu.|Ibnu Majah
N32|Tidak boleh memudaratkan diri sendiri dan tidak boleh memudaratkan orang lain.|Ibnu Majah
N34|Cegah kemungkaran dengan tangan. Jika tidak mampu, dengan lidah. Jika tidak mampu, dengan hati.|Muslim
N35|Jangan berdengki dan jangan saling membelakangi. Jadilah hamba Allah yang bersaudara.|Muslim
N36|Sesiapa melepaskan kesusahan seorang mukmin, Allah melepaskan kesusahannya pada hari kiamat.|Muslim
N37|Niat baik yang belum dibuat pun ditulis satu kebaikan. Jika dibuat, ditulis sepuluh kali ganda atau lebih.|Bukhari dan Muslim
N40|Hiduplah di dunia seperti orang asing atau pengembara.|Bukhari
N42|Selagi seseorang berdoa dan berharap kepada Allah, Allah mengampunkannya.|Tirmizi
B9|Iman ada lebih enam puluh cabang, dan malu ialah satu cabang iman.|
B10|Orang Islam ialah orang yang tidak menyakiti orang Islam lain dengan lidah dan tangannya.|
B12|Antara amalan Islam yang baik: memberi makan dan memberi salam kepada orang yang dikenali atau tidak.|
B33|Tanda orang munafik tiga: berbohong apabila bercakap, mungkir janji dan khianat amanah.|
B39|Agama itu mudah. Jangan memberatkan diri, buat secara sederhana dan bergembiralah.|
B69|Permudahkan dan jangan menyusahkan. Beri khabar gembira dan jangan buat orang lari.|
B527|Amalan yang paling Allah sukai: solat pada waktunya, kemudian berbakti kepada ibu bapa.|
B645|Solat berjemaah lebih baik daripada solat seorang diri sebanyak dua puluh tujuh kali ganda.|
B660|Tujuh golongan mendapat naungan Allah, termasuk orang yang bersedekah secara sembunyi dan orang yang hatinya terikat dengan masjid.|
B1145|Pada sepertiga akhir malam, Allah memperkenankan orang yang berdoa, meminta dan memohon ampun.|
B1442|Setiap pagi malaikat berdoa supaya orang yang memberi diganti dengan yang lain.|
B1469|Sesiapa berusaha bersabar, Allah akan jadikan dia sabar. Tiada pemberian lebih baik daripada sabar.|
B1923|Bersahurlah, kerana pada sahur ada keberkatan.|
B2072|Makanan terbaik ialah hasil usaha tangan sendiri.|
B2442|Orang Islam bersaudara. Sesiapa membantu keperluan saudaranya, Allah membantu keperluannya.|
B5027|Orang yang terbaik ialah orang yang belajar al-Quran dan mengajarkannya.|
B5376|Sebut nama Allah, makan dengan tangan kanan dan ambil yang dekat denganmu.|
B5641|Setiap penat, sakit, risau dan sedih seorang muslim, hingga tercucuk duri pun, menghapuskan dosanya.|
B5678|Allah tidak menurunkan penyakit melainkan menurunkan juga ubatnya.|
B5971|Orang yang paling berhak dilayan dengan baik ialah ibu, disebut tiga kali, kemudian bapa.|
B5986|Sesiapa mahu rezeki diluaskan dan umur dipanjangkan, hubungkanlah silaturahim.|
B6018|Sesiapa beriman kepada Allah dan hari akhirat, jangan sakiti jiran dan muliakan tetamu.|
B6021|Setiap kebaikan ialah sedekah.|
B6114|Orang kuat bukan yang menang bergusti, tetapi yang mengawal diri ketika marah.|
B6406|Dua kalimah ringan di lidah tetapi berat di timbangan: Subhanallahi wa bihamdih, Subhanallahil 'azim.|
B6412|Dua nikmat yang ramai orang rugi padanya: sihat dan masa lapang.|
B6464|Amalan paling Allah sukai ialah yang berterusan walaupun sedikit.|
B7376|Allah tidak merahmati orang yang tidak mengasihani manusia.|`).map(([id, t, r]) => ({ id, t, sumber: id[0] === 'N' ? `Hadis 40 Imam Nawawi, nombor ${id.slice(1)}. Riwayat ${r}` : `Sahih al-Bukhari, nombor ${id.slice(1)}`, url: `https://sunnah.com/${id[0] === 'N' ? 'nawawi40' : 'bukhari'}:${id.slice(1)}` }));

const hariKe = t => { const [y, m, d] = t.split('-').map(Number); return Math.floor(Date.UTC(y, m - 1, d) / 864e5); };
export const ayatHari = (t, geser = 0) => AYAT[(((hariKe(t) * 7 + geser) % AYAT.length) + AYAT.length) % AYAT.length];
export const hadisHari = (t, geser = 0) => HADIS[(((hariKe(t) * 7 + geser) % HADIS.length) + HADIS.length) % HADIS.length];
export const pautAyat = r => `https://quran.com/${r.replace(':', '/').replace(/-.*/, '')}`;

// Nama | kisah | pengajaran | rujukan al-Quran
export const NABI = urai(`Adam|Manusia pertama. Allah mengajarkannya nama segala benda. Baginda dan Hawa termakan daripada pokok larangan, lalu bertaubat dan Allah menerima taubat mereka.|Semua orang boleh tersilap. Yang penting segera mengaku dan bertaubat.|2:30-37, 7:23
Idris|Disebut dalam al-Quran sebagai orang yang sangat benar dan seorang nabi yang diangkat ke tempat tinggi.|Bercakap benar dan sabar meninggikan darjat seseorang.|19:56-57, 21:85
Nuh|Berdakwah kepada kaumnya selama 950 tahun, tetapi sedikit yang beriman. Allah menyuruhnya membina bahtera dan orang beriman selamat daripada banjir besar.|Terus berusaha walaupun hasilnya lambat kelihatan.|11:25-48, 29:14
Hud|Diutus kepada kaum Ad yang kuat dan membina bangunan hebat. Mereka sombong, lalu dibinasakan dengan angin kencang.|Kekuatan dan kekayaan tidak berguna tanpa iman.|11:50-60, 69:6-7
Salih|Diutus kepada kaum Thamud yang memahat rumah di gunung. Mereka membunuh unta betina yang menjadi tanda daripada Allah.|Jangan meremehkan amanah dan peringatan.|11:61-68, 91:11-15
Ibrahim|Memusnahkan berhala kaumnya dan dicampak ke dalam api, tetapi api menjadi sejuk dan selamat. Baginda membina Kaabah bersama Ismail.|Teguh dengan kebenaran walaupun seorang diri.|21:51-70, 2:127
Lut|Menyeru kaumnya meninggalkan perbuatan keji, tetapi mereka menolak. Baginda dan pengikutnya diselamatkan pada waktu malam.|Menjaga kesucian diri dan berani menegur kesalahan.|11:77-83, 26:160-175
Ismail|Ditinggalkan di lembah Makkah bersama ibunya ketika kecil. Apabila bapanya bermimpi menyembelihnya, baginda patuh, lalu Allah gantikan dengan seekor sembelihan.|Patuh kepada Allah dan hormat kepada ibu bapa.|14:37, 37:100-107
Ishak|Anak Nabi Ibrahim dan Sarah, dikurniakan ketika mereka sudah tua.|Jangan berputus asa daripada rahmat Allah.|11:71-73, 37:112-113
Yaakub|Bapa Nabi Yusuf. Baginda kehilangan anak kesayangan bertahun-tahun dan matanya menjadi putih kerana sedih, tetapi mengadu hanya kepada Allah.|Sabar yang baik ialah mengadu kepada Allah.|12:18, 12:84-87
Yusuf|Dicampak ke dalam perigi oleh abang-abangnya, dijual dan dipenjara tanpa salah. Akhirnya baginda menjaga perbendaharaan Mesir dan memaafkan mereka.|Maafkan orang ketika kita mampu membalas.|12:4-101
Ayyub|Diuji dengan sakit dan kehilangan keluarga, tetapi tetap sabar dan berdoa. Allah menyembuhkannya dan mengembalikan keluarganya.|Sakit ialah ujian. Berdoa dan berusaha mencari penawar.|21:83-84, 38:41-44
Syuaib|Diutus kepada penduduk Madyan yang menipu dalam timbangan dan sukatan.|Jujur dalam jual beli.|11:84-95, 7:85-93
Musa|Dihanyutkan di sungai ketika bayi dan dibesarkan di istana Firaun. Dengan izin Allah, laut terbelah dan Bani Israil selamat.|Yakin bahawa Allah sentiasa bersama kita.|20:9-79, 26:61-66
Harun|Saudara Nabi Musa yang fasih bercakap dan menjadi pembantunya ketika berdepan dengan Firaun.|Kerja yang berat lebih mudah apabila saling membantu.|20:29-36, 28:34-35
Zulkifli|Disebut dalam al-Quran bersama orang yang sabar dan orang pilihan.|Sabar dan menepati tanggungjawab.|21:85-86, 38:48
Daud|Mengalahkan Jalut ketika muda. Baginda dikurniakan Zabur, suara zikir yang merdu dan kemahiran melembutkan besi.|Bekerja dengan tangan sendiri dan berlaku adil.|2:251, 34:10-11, 38:17-26
Sulaiman|Memahami bahasa haiwan, dan angin serta jin tunduk kepadanya. Baginda mengajak Ratu Saba' beriman.|Semakin banyak nikmat, semakin perlu bersyukur.|27:15-44
Ilyas|Menyeru kaumnya meninggalkan berhala bernama Ba'l dan kembali menyembah Allah.|Berani mengajak kepada tauhid.|37:123-132
Ilyasa'|Disebut dalam al-Quran antara orang yang terbaik dan dilebihkan.|Meneruskan kebaikan orang sebelum kita.|6:86, 38:48
Yunus|Meninggalkan kaumnya sebelum diizinkan dan ditelan ikan besar. Baginda berdoa dalam kegelapan, lalu Allah menyelamatkannya.|Tiada tempat yang terlalu gelap untuk berdoa.|21:87-88, 37:139-148
Zakaria|Berdoa dengan suara perlahan memohon anak ketika sudah sangat tua. Allah mengurniakan Yahya.|Terus berdoa walaupun nampak mustahil.|19:2-11, 21:89-90
Yahya|Diberi kebijaksanaan sejak kecil. Baginda penyayang, bertakwa dan berbakti kepada ibu bapa.|Masa muda ialah masa terbaik untuk berbuat baik.|19:12-15
Isa|Dilahirkan oleh Maryam tanpa bapa dan bercakap ketika masih bayi. Dengan izin Allah baginda menyembuhkan orang sakit. Allah mengangkatnya dan baginda tidak disalib.|Kuasa Allah mengatasi adat kebiasaan.|19:16-34, 5:110, 4:157-158
Muhammad ﷺ|Nabi terakhir dan rahmat bagi sekalian alam. Menerima wahyu pertama di Gua Hira' dan menyampaikan al-Quran.|Ikut akhlak baginda dalam keluarga dan pekerjaan.|96:1-5, 21:107, 33:40`).map(([nama, kisah, ajar, rujuk]) => ({ nama, kisah, ajar, rujuk: rujuk.split(', ') }));

// Masa | tajuk | ringkasan. Tahun Masihi ialah anggaran.
export const SIRAH = urai(`Sekitar 570 M|Kelahiran di Makkah|Lahir pada Tahun Gajah. Bapanya Abdullah wafat sebelum baginda lahir. Disusukan oleh Halimah as-Sa'diyah.
Umur 6 hingga 8 tahun|Anak yatim piatu|Ibunya Aminah wafat ketika baginda 6 tahun. Dijaga datuknya Abdul Muttalib, kemudian bapa saudaranya Abu Talib.
Umur 25 tahun|Berkahwin dengan Khadijah|Khadijah tertarik dengan kejujuran baginda ketika berniaga. Baginda digelar al-Amin, orang yang dipercayai.
Umur 35 tahun|Meletakkan Hajar Aswad|Baginda mendamaikan puak Quraisy dengan meletakkan batu di atas kain yang diangkat bersama-sama.
610 M|Wahyu pertama|Jibril datang di Gua Hira' membawa lima ayat awal surah al-'Alaq. Khadijah orang pertama beriman.
613 M|Dakwah terbuka|Selepas kira-kira tiga tahun berdakwah secara senyap, baginda menyeru dari Bukit Safa.
615 M|Hijrah ke Habsyah|Sebahagian sahabat berlindung dengan Raja Najasyi yang adil.
619 M|Tahun Kesedihan|Khadijah dan Abu Talib wafat pada tahun yang sama. Dakwah di Taif ditolak dengan kasar.
Sekitar 621 M|Israk dan Mikraj|Perjalanan malam dari Masjidilharam ke Masjidilaqsa dan naik ke langit. Solat lima waktu difardukan.
622 M, 1 H|Hijrah ke Madinah|Baginda berhijrah bersama Abu Bakar. Masjid dibina, dan Muhajirin dipersaudarakan dengan Ansar.
624 M, 2 H|Perang Badar|Kira-kira 313 orang Islam menang menentang tentera Quraisy yang lebih ramai. Puasa Ramadan difardukan pada tahun ini.
625 M, 3 H|Perang Uhud|Pemanah meninggalkan tempat mereka sebelum diizinkan. Hamzah gugur syahid.
627 M, 5 H|Perang Khandak|Parit digali di Madinah atas cadangan Salman al-Farisi.
628 M, 6 H|Perjanjian Hudaibiyah|Perdamaian dengan Quraisy. Ramai memeluk Islam selepas itu.
630 M, 8 H|Pembukaan Makkah|Baginda masuk ke Makkah dan memaafkan penduduknya. Berhala di sekeliling Kaabah dibuang.
632 M, 10 H|Haji Wida'|Khutbah di Arafah menekankan kesucian nyawa dan harta, serta berbuat baik kepada wanita.
632 M, 11 H|Kewafatan|Baginda wafat di Madinah pada bulan Rabiulawal, di rumah Aisyah.`);

// Nama | cara | surah:ayat | contoh dalam ayat | nota contoh
export const TAJWID = [['Nun mati dan tanwin', `Izhar halqi|Dibaca jelas tanpa dengung apabila bertemu huruf tekak: ء ه ع ح غ خ.|106:4|مِّنْ خَوْفٍۭ|Nun mati bertemu kha
Idgham dengan dengung|Dimasukkan ke huruf seterusnya dengan dengung 2 harakat: ي ن م و.|99:7|فَمَن يَعْمَلْ|Nun mati bertemu ya
Idgham tanpa dengung|Dimasukkan terus tanpa dengung: ل ر.|104:1|وَيْلٌ لِّكُلِّ|Tanwin bertemu lam
Iqlab|Nun bertukar kepada bunyi mim dengan dengung apabila bertemu ب.|104:4|لَيُنۢبَذَنَّ|Nun mati bertemu ba
Ikhfa|Disembunyikan dengan dengung 2 harakat bagi 15 huruf yang lain.|114:4|مِن شَرِّ|Nun mati bertemu syin`], ['Mim mati', `Ikhfa syafawi|Bibir rapat ringan dengan dengung apabila mim mati bertemu ب.|105:4|تَرْمِيهِم بِحِجَارَةٍ|Mim mati bertemu ba
Idgham mithlain|Mim mati bertemu mim: dimasukkan dengan dengung.|106:4|أَطْعَمَهُم مِّن|Mim mati bertemu mim
Izhar syafawi|Mim mati dibaca jelas apabila bertemu huruf lain.|109:6|لَكُمْ دِينُكُمْ|Mim mati bertemu dal`], ['Dengung dan pantulan', `Ghunnah|Nun atau mim bersabdu didengungkan 2 harakat.|108:1|إِنَّآ|Nun bersabdu
Qalqalah|Bunyi dipantulkan apabila huruf ق ط ب ج د mati atau dihentikan.|112:1|أَحَدٌ|Dal dipantulkan ketika berhenti`], ['Mad, bacaan panjang', `Mad asli|Panjang 2 harakat pada alif, wau atau ya.|114:1|أَعُوذُ|Wau dibaca 2 harakat
Mad wajib muttasil|Huruf mad bertemu hamzah dalam satu kalimah: 4 atau 5 harakat.|110:1|جَآءَ|Alif bertemu hamzah
Mad jaiz munfasil|Huruf mad di hujung kalimah bertemu hamzah kalimah seterusnya: biasanya 4 atau 5 harakat.|108:1|إِنَّآ أَعْطَيْنَٰكَ|Dua kalimah berasingan
Mad arid lissukun|Huruf mad sebelum huruf yang dimatikan kerana berhenti: 2, 4 atau 6 harakat.|1:2|ٱلْعَٰلَمِينَ|Ketika berhenti di hujung ayat
Mad lazim|Huruf mad bertemu huruf mati asli atau bersabdu: 6 harakat.|1:7|ٱلضَّآلِّينَ|Alif bertemu lam bersabdu`], ['Tebal dan nipis', `Lam Allah tebal|Lam pada lafaz Allah tebal selepas baris atas atau depan.|112:1|هُوَ ٱللَّهُ|Selepas baris atas
Lam Allah nipis|Lam pada lafaz Allah nipis selepas baris bawah.|1:1|بِسْمِ ٱللَّهِ|Selepas baris bawah
Ra tebal|Ra berbaris atas atau depan dibaca tebal.|110:1|نَصْرُ|Ra berbaris depan
Ra nipis|Ra berbaris bawah dibaca nipis.|103:1|وَٱلْعَصْرِ|Ra berbaris bawah ketika disambung`]].map(([t, x]) => [t, urai(x)]);
export const ayatPenuh = r => { const [s, a] = r.split(':').map(Number); return { s, a, nama: SURAH[s][0], arab: SURAH[s][2][a - 1] }; };

// Langkah: tajuk, [perkara]. Ikut mazhab Syafi'i secara ringkas.
export const UMRAH = [
  ['Sebelum bertolak', ['Semak pasport, visa dan suntikan yang diperlukan.', 'Hadiri kursus umrah dan kenali pembimbing kumpulan.', 'Belajar mandi sunat ihram, potong kuku dan kemas rambut sebelum berniat.', 'Lelaki pakai dua helai kain tanpa jahitan. Perempuan menutup aurat tanpa menutup muka.']],
  ['1. Niat ihram di miqat', ['Berniat umrah di miqat atau sebelum melepasinya. Ikut arahan pembimbing dalam kapal terbang.', 'Mula bertalbiah. Dari saat ini semua larangan ihram berkuat kuasa.']],
  ['2. Tawaf', ['Berwuduk dan tutup aurat.', 'Tujuh pusingan, mula dan tamat di garisan Hajar Aswad.', 'Kaabah sentiasa di sebelah kiri. Jangan lalu di dalam Hijr Ismail.', 'Jika wuduk terbatal, berwuduk semula dan sambung ikut panduan pembimbing.', 'Selepas tawaf, solat sunat dua rakaat dan minum air zamzam.']],
  ['3. Saie', ['Mula di Safa dan tamat di Marwah.', 'Safa ke Marwah dikira satu, Marwah ke Safa dikira satu. Jumlah tujuh.', 'Saie dibuat selepas tawaf. Lelaki berlari anak di antara lampu hijau.']],
  ['4. Bercukur atau bergunting', ['Sekurang-kurangnya tiga helai rambut.', 'Lelaki lebih afdal bercukur. Perempuan bergunting sedikit sahaja.', 'Selesai. Larangan ihram tidak lagi berkuat kuasa.']],
  ['5. Tertib', ['Semua rukun mesti ikut urutan di atas.']]];
export const RUKUN_UMRAH = ['Niat ihram', 'Tawaf', 'Saie', 'Bercukur atau bergunting', 'Tertib'], WAJIB_UMRAH = ['Berniat ihram di miqat', 'Meninggalkan larangan ihram'];
export const LARANGAN = ['Lelaki memakai pakaian bersarung atau berjahit', 'Lelaki menutup kepala', 'Perempuan menutup muka', 'Memakai wangian pada badan, pakaian atau makanan', 'Memotong rambut, bulu atau kuku', 'Memakai minyak pada rambut dan janggut', 'Memburu binatang darat', 'Memotong pokok di Tanah Haram', 'Akad nikah', 'Bersetubuh dan bermesra dengan syahwat'];
export const HAJI = [
  ['Jenis haji', ['Tamattuk: umrah dahulu dalam bulan haji, kemudian haji. Dikenakan dam. Ini yang biasa dibuat jemaah Malaysia.', 'Ifrad: haji dahulu, kemudian umrah. Tiada dam.', 'Qiran: niat haji dan umrah serentak. Dikenakan dam.']],
  ['8 Zulhijjah', ['Berniat ihram haji dan bertolak ke Arafah atau Mina ikut jadual kumpulan.']],
  ['9 Zulhijjah: wukuf di Arafah', ['Berada di Arafah dalam tempoh gelincir matahari 9 Zulhijjah hingga fajar 10 Zulhijjah, walaupun seketika.', 'Banyakkan doa, zikir dan taubat.', 'Selepas matahari terbenam, bergerak ke Muzdalifah.', 'Bermalam di Muzdalifah, sekurang-kurangnya berada di sana selepas tengah malam. Kutip batu.']],
  ['10 Zulhijjah: hari raya', ['Melontar Jamrah Aqabah dengan tujuh batu.', 'Bercukur atau bergunting.', 'Tawaf haji tujuh pusingan dan saie jika belum dibuat.', 'Selesai dua daripada tiga (lontar, cukur, tawaf bersama saie): tahallul awal, semua larangan dibolehkan kecuali hubungan suami isteri dan akad nikah.', 'Selesai ketiga-tiganya: tahallul thani, semua larangan tamat.']],
  ['11 dan 12 Zulhijjah: Mina', ['Bermalam di Mina.', 'Melontar tiga jamrah setiap hari ikut turutan: Ula, Wusta, Aqabah. Tujuh batu setiap satu, jumlah 21 sehari.', 'Nafar awal: keluar dari Mina pada 12 Zulhijjah sebelum matahari terbenam.']],
  ['13 Zulhijjah', ['Nafar thani: melontar tiga jamrah sekali lagi, kemudian keluar dari Mina.']],
  ['Sebelum pulang', ['Tawaf wada\' tujuh pusingan. Perempuan yang haid atau nifas dikecualikan.']]];
export const RUKUN_HAJI = ['Niat ihram haji', 'Wukuf di Arafah', 'Tawaf haji', 'Saie', 'Bercukur atau bergunting', 'Tertib'], WAJIB_HAJI = ['Berniat di miqat', 'Bermalam di Muzdalifah', 'Melontar Jamrah Aqabah dan tiga jamrah', 'Bermalam di Mina', 'Meninggalkan larangan ihram', 'Tawaf wada\''];
export { AYAT };
export const NAMA_SURAH = Object.fromEntries("1 Al-Fatihah,2 Al-Baqarah,3 Ali 'Imran,4 An-Nisa',5 Al-Ma'idah,6 Al-An'am,7 Al-A'raf,9 At-Taubah,10 Yunus,11 Hud,12 Yusuf,13 Ar-Ra'd,14 Ibrahim,16 An-Nahl,17 Al-Isra',18 Al-Kahfi,19 Maryam,20 Taha,21 Al-Anbiya',23 Al-Mu'minun,25 Al-Furqan,26 Asy-Syu'ara',27 An-Naml,28 Al-Qasas,29 Al-'Ankabut,30 Ar-Rum,31 Luqman,33 Al-Ahzab,34 Saba',37 As-Saffat,38 Sad,39 Az-Zumar,40 Ghafir,41 Fussilat,49 Al-Hujurat,59 Al-Hasyr,64 At-Taghabun,65 At-Talaq,67 Al-Mulk,69 Al-Haqqah,91 Asy-Syams,93 Ad-Duha,94 Asy-Syarh,96 Al-'Alaq".split(',').map(x => { const i = x.indexOf(' '); return [x.slice(0, i), x.slice(i + 1)]; }));
