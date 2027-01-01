// Tahap Huruf: kenal huruf dan bunyi sebelum belajar ayat.
// Tajuk: # kunci|nama|d (d = boleh diuji dengan mendengar). Baris: nama atau bunyi|huruf|nota|teks yang disebut|sebutan (pilihan).
const ar = `
# har1|Huruf Alif hingga Kha|d
Alif|ا|Bunyi a, i atau u ikut baris|أَلِف
Ba|ب|Bunyi b. Satu titik di bawah|بَاء
Ta|ت|Bunyi t. Dua titik di atas|تَاء
Tsa|ث|Hujung lidah antara gigi, seperti "th" dalam think|ثَاء
Jim|ج|Bunyi j. Titik di dalam|جِيم
Ha (tekak)|ح|Bunyi h dari tengah tekak. Tiada titik|حَاء
Kha|خ|Bunyi kh. Satu titik di atas|خَاء
# har2|Huruf Dal hingga Sad|d
Dal|د|Bunyi d|دَال
Zal|ذ|Hujung lidah antara gigi, seperti "th" dalam this|ذَال
Ra|ر|Bunyi r|رَاء
Zai|ز|Bunyi z. Satu titik di atas|زَاي
Sin|س|Bunyi s. Tiada titik|سِين
Syin|ش|Bunyi sy. Tiga titik di atas|شِين
Sad|ص|Bunyi s tebal|صَاد
# har3|Huruf Dad hingga Qaf|d
Dad|ض|Bunyi d tebal, tepi lidah|ضَاد
Ta (tebal)|ط|Bunyi t tebal. Tiada titik|طَاء
Za (tebal)|ظ|Bunyi z tebal. Satu titik|ظَاء
Ain|ع|Bunyi dari tengah tekak|عَيْن
Ghain|غ|Bunyi gh. Satu titik di atas|غَيْن
Fa|ف|Bunyi f. Satu titik di atas|فَاء
Qaf|ق|Bunyi q dari pangkal lidah. Dua titik|قَاف
# har4|Huruf Kaf hingga Ya|d
Kaf|ك|Bunyi k|كَاف
Lam|ل|Bunyi l|لَام
Mim|م|Bunyi m|مِيم
Nun|ن|Bunyi n. Satu titik di atas|نُون
Wau|و|Bunyi w, atau u panjang|وَاو
Ha (dada)|ه|Bunyi h biasa|هَاء
Ya|ي|Bunyi y, atau i panjang. Dua titik di bawah|يَاء
# har5|Baris (harakat)|
Fathah: bunyi "ba"|بَ|Garis di atas|بَ
Kasrah: bunyi "bi"|بِ|Garis di bawah|بِ
Dammah: bunyi "bu"|بُ|Wau kecil di atas|بُ
Sukun: huruf mati "ab"|أَبْ|Bulatan kecil di atas ba|أَبْ
Syaddah: dua kali "abba"|أَبَّ|Huruf ba disebut dua kali|أَبَّ
Tanwin fathah: bunyi "ban"|بًا|Dua garis di atas|بًا
Tanwin kasrah: bunyi "bin"|بٍ|Dua garis di bawah|بٍ
Tanwin dammah: bunyi "bun"|بٌ|Dua dammah di atas|بٌ
# har6|Bunyi panjang dan huruf khas|
Ba panjang: "baa"|بَا|Ditambah alif|بَا
Bi panjang: "bii"|بِي|Ditambah ya|بِي
Bu panjang: "buu"|بُو|Ditambah wau|بُو
Hamzah|ء|Bunyi berhenti di tekak. Boleh duduk atas alif, wau atau ya|هَمْزَة
Ta marbutah|ة|Di hujung perkataan. Disebut "h" bila berhenti|تَاء مَرْبُوطَة
Alif maqsurah|ى|Seperti ya tanpa titik. Bunyi a panjang|أَلِف مَقْصُورَة
Lam alif|لا|Lam bercantum dengan alif. Bunyi "laa"|لَا
# har7|Baca perkataan pertama|
Pintu|بَاب|ba + alif + ba|بَاب|bab
Rumah|بَيْت|ba + ya + ta|بَيْت|bait
Buku|كِتَاب|kaf + ta + alif + ba|كِتَاب|kitab
Pen|قَلَم|qaf + lam + mim|قَلَم|qalam
Matahari|شَمْس|syin + mim + sin|شَمْس|syams
Bulan|قَمَر|qaf + mim + ra|قَمَر|qamar
Budak lelaki|وَلَد|wau + lam + dal|وَلَد|walad
Budak perempuan|بِنْت|ba + nun + ta|بِنْت|bint
Air|مَاء|mim + alif + hamzah|مَاء|ma'
Ikan|سَمَك|sin + mim + kaf|سَمَك|samak
`, en = `
# hen1|Huruf A hingga I|d
Disebut "ei"|A a|Apple: epal|A
Disebut "bi"|B b|Bed: katil|B
Disebut "si"|C c|Cat: kucing|C
Disebut "di"|D d|Door: pintu|D
Disebut "i"|E e|Egg: telur|E
Disebut "ef"|F f|Fish: ikan|F
Disebut "ji"|G g|Goat: kambing|G
Disebut "eic"|H h|House: rumah|H
Disebut "ai"|I i|Ice: ais|I
# hen2|Huruf J hingga R|d
Disebut "jei"|J j|Juice: jus|J
Disebut "kei"|K k|Key: kunci|K
Disebut "el"|L l|Leg: kaki|L
Disebut "em"|M m|Milk: susu|M
Disebut "en"|N n|Nose: hidung|N
Disebut "ou"|O o|Orange: oren|O
Disebut "pi"|P p|Pen: pen|P
Disebut "kiu"|Q q|Queen: permaisuri|Q
Disebut "ar"|R r|Rice: nasi|R
# hen3|Huruf S hingga Z|d
Disebut "es"|S s|Sun: matahari|S
Disebut "ti"|T t|Table: meja|T
Disebut "yu"|U u|Umbrella: payung|U
Disebut "vi"|V v|Van: van|V
Disebut "dabel yu"|W w|Water: air|W
Disebut "eks"|X x|Box: kotak|X
Disebut "wai"|Y y|Yellow: kuning|Y
Disebut "zed"|Z z|Zoo: zoo. Di Amerika disebut "zi"|Z
# hen4|Bunyi vokal pendek|
"a" seperti cat|a|cat: kucing. Mulut buka luas|cat
"e" seperti bed|e|bed: katil|bed
"i" seperti sit|i|sit: duduk|sit
"o" seperti hot|o|hot: panas|hot
"u" seperti cup|u|cup: cawan. Bunyi a pendek|cup
# hen5|Huruf bercantum|
Bunyi "sy"|sh|ship: kapal|ship
Bunyi "c" seperti cicak|ch|chair: kerusi|chair
Lidah antara gigi|th|think: fikir, this: ini|think
Bunyi "f"|ph|phone: telefon|phone
Bunyi "w"|wh|white: putih|white
Bunyi "k" di hujung|ck|back: belakang|back
Bunyi "ng" di hujung|ng|sing: nyanyi|sing
Bunyi "n", k senyap|kn|knife: pisau|knife
# hen6|Vokal panjang|
Bunyi "i" panjang|ee|green: hijau|green
Bunyi "u" panjang|oo|food: makanan|food
Bunyi "ei"|ai|rain: hujan|rain
Bunyi "ou"|oa|boat: bot|boat
Bunyi "ai"|igh|light: cahaya|light
Bunyi "au"|ow|cow: lembu|cow
Bunyi "oi"|oy|boy: budak lelaki|boy
`, zh = `
# hzh1|Empat nada|d
Nada 1: tinggi dan rata|mā|妈: ibu|妈
Nada 2: naik, seperti bertanya|má|麻: kebas|麻
Nada 3: turun kemudian naik|mǎ|马: kuda|马
Nada 4: turun cepat dan tegas|mà|骂: marah|骂
# hzh2|Bunyi awal b hingga l|d
"p" lembut tanpa hembusan|b|爸 bà: ayah|玻
"p" dengan hembusan kuat|p|怕 pà: takut|坡
Bunyi "m"|m|猫 māo: kucing|摸
Bunyi "f"|f|饭 fàn: nasi|佛
"t" lembut tanpa hembusan|d|大 dà: besar|得
"t" dengan hembusan kuat|t|他 tā: dia|特
Bunyi "n"|n|你 nǐ: awak|讷
Bunyi "l"|l|来 lái: datang|勒
# hzh3|Bunyi awal g hingga x|d
"k" lembut tanpa hembusan|g|狗 gǒu: anjing|哥
"k" dengan hembusan kuat|k|看 kàn: lihat|科
Bunyi "h" agak kasar|h|好 hǎo: baik|喝
Seperti "j", lidah ke depan|j|家 jiā: rumah|基
Seperti "c" berhembus, bibir senyum|q|七 qī: tujuh|七
Seperti "sy" nipis, bibir senyum|x|小 xiǎo: kecil|西
# hzh4|Bunyi awal zh hingga s|d
Seperti "j", lidah digulung|zh|中 zhōng: tengah|知
Seperti "c" berhembus, lidah digulung|ch|茶 chá: teh|吃
Seperti "sy", lidah digulung|sh|水 shuǐ: air|诗
Seperti "r", lidah digulung|r|人 rén: orang|日
Bunyi "dz"|z|在 zài: di|资
Bunyi "ts" berhembus|c|菜 cài: sayur|次
Bunyi "s"|s|三 sān: tiga|思
# hzh5|Bunyi vokal|
Bunyi "a"|a|八 bā: lapan|八
Bunyi "o" bulat|o|我 wǒ: saya|我
Seperti "e" dalam emas|e|喝 hē: minum|喝
Bunyi "i"|i|一 yī: satu|一
Bunyi "u"|u|五 wǔ: lima|五
Sebut "i" dengan bibir bulat|ü|女 nǚ: perempuan|女
Bunyi "ai"|ai|爱 ài: sayang|爱
Bunyi "ei"|ei|飞 fēi: terbang|飞
Bunyi "au"|ao|好 hǎo: baik|好
Bunyi "ou"|ou|走 zǒu: jalan|走
# hzh6|Bunyi berakhir n dan ng|
Bunyi "an"|an|三 sān: tiga|三
Bunyi "en"|en|人 rén: orang|人
Bunyi "in"|in|心 xīn: hati|心
Bunyi "ang"|ang|糖 táng: gula|糖
Bunyi "eng"|eng|冷 lěng: sejuk|冷
Bunyi "ing"|ing|听 tīng: dengar|听
Bunyi "ong"|ong|红 hóng: merah|红
# hzh7|Tulisan pertama: alam|
Orang|人|Seperti orang berjalan|人|rén
Matahari, hari|日|Asalnya lukisan matahari|日|rì
Bulan|月|Asalnya lukisan bulan sabit|月|yuè
Gunung|山|Tiga puncak gunung|山|shān
Air|水|Seperti air mengalir|水|shuǐ
Api|火|Seperti api menyala|火|huǒ
Pokok, kayu|木|Batang dengan dahan dan akar|木|mù
Mulut|口|Seperti mulut terbuka|口|kǒu
# hzh8|Tulisan pertama: harian|
Besar|大|Orang membuka tangan|大|dà
Kecil|小|Lawan kepada besar|小|xiǎo
Atas|上|Garis tambahan di atas|上|shàng
Bawah|下|Garis tambahan di bawah|下|xià
Tengah|中|Garis menembusi tengah kotak|中|zhōng
Perempuan|女|Ada juga dalam perkataan ibu 妈|女|nǚ
Anak|子|Digabung dengan perempuan jadi baik 好|子|zǐ
Baik|好|Perempuan 女 dan anak 子|好|hǎo
`;
const urai = (x, b) => { const out = []; for (const l of x.trim().split('\n')) { const p = l.replace(/^# /, '').split('|'); if (l[0] === '#') out.push({ k: p[0], nama: p[1], tahap: 'h', b, dengar: p[2] === 'd', ayat: [] }); else out.at(-1).ayat.push(p); } return out; };
export const HURUF = { ar: urai(ar, 'ar'), en: urai(en, 'en'), zh: urai(zh, 'zh') };
/** Bentuk huruf Arab: awal, tengah, akhir. Enam huruf tidak bersambung dengan huruf selepasnya. */
export const bentuk = c => !/^[\u0621-\u064A]$/.test(c) || 'ءةى'.includes(c) ? null : 'ادذرزو'.includes(c) ? [c, `ـ${c}`, `ـ${c}`] : [`${c}ـ`, `ـ${c}ـ`, `ـ${c}`];
