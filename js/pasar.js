// Tahap Pasar: cakap harian Malaysia. Mandarin cara tempatan dan English pasar (Manglish).
// Tajuk: # kunci|nama. Baris: Melayu|ayat|pinyin (kosong untuk English)|nota beza dengan versi standard.
const zh = `
# pzh1|Perkataan orang Malaysia
Pasar|巴刹|bāshā|Daripada perkataan "pasar". Standard: 菜市场
Teksi|德士|déshì|Daripada "taxi". Standard: 出租车
Lori|罗里|luólǐ|Daripada "lorry". Standard: 卡车
Bas|巴士|bāshì|Daripada "bus". Standard: 公共汽车
Peratus|巴仙|bāxiān|Daripada "percent". Standard: 百分之
Kampung|甘榜|gānbǎng|Daripada perkataan "kampung". Standard: 村庄
Gerai mamak|嘛嘛档|māmā dàng|Hanya ada di Malaysia dan sekitarnya
Roti|罗地|luódì|Daripada perkataan "roti". Standard: 面包
Ringgit|令吉|lìngjí|Nama rasmi. Bila bercakap, selalunya sebut 块 kuài
Masjid|回教堂|huíjiàotáng|Standard: 清真寺
# pzh2|Barang dan tempat harian
Penghawa dingin|冷气|lěngqì|Standard: 空调
Basikal|脚车|jiǎochē|Standard: 自行车
Motosikal|电单车|diàndānchē|Standard: 摩托车
Peti sejuk|冰橱|bīngchú|Standard: 冰箱
Bilik mandi|冲凉房|chōngliángfáng|Standard: 浴室
Panggung wayang|戏院|xìyuàn|Standard: 电影院
Ambulans|救伤车|jiùshāngchē|Standard: 救护车
Nanas|黄梨|huánglí|Standard: 菠萝
Ikan bilis|江鱼仔|jiāngyúzǎi|Selalu ada di kedai runcit
Isnin|拜一|bài yī|Standard: 星期一. Selasa 拜二, Rabu 拜三, sampai Sabtu 拜六
Ahad|礼拜|lǐbài|Standard: 星期日
# pzh3|Tawar-menawar di pasar
Uncle, ini berapa?|安哥，这个几多钱？|āngē, zhège jǐduō qián?|Panggil lelaki lebih tua 安哥, perempuan 安娣
Aunty, sekilo berapa?|安娣，一公斤多少钱？|āndì, yì gōngjīn duōshǎo qián?|一公斤 ialah satu kilogram
Wah, mahalnya!|哇，很贵咧！|wā, hěn guì lie!|咧 di hujung ayat untuk bagi perasaan
Kurang sikit la|算便宜一点啦|suàn piányi yìdiǎn la|啦 di hujung ayat macam "la" kita
Lima ringgit boleh tak?|五块可以吗？|wǔ kuài kěyǐ ma?|块 ialah cara biasa sebut ringgit
Dua puluh sen|两角|liǎng jiǎo|一角 ialah sepuluh sen
Segar tak?|新鲜吗？|xīnxiān ma?|Sesuai untuk ikan dan sayur
Tolong siangkan ikan|帮我杀鱼|bāng wǒ shā yú|Maksud asal: tolong bunuh dan bersihkan ikan
Saya nak setengah kilo|我要半公斤|wǒ yào bàn gōngjīn|半 ialah separuh
Bagi lebih sikit la|给多一点啦|gěi duō yìdiǎn la|Susunan Malaysia. Standard: 多给一点
Ada duit kecil tak?|有散钱吗？|yǒu sǎnqián ma?|Standard: 零钱
Tak nak, terima kasih|不要了，谢谢|bú yào le, xièxie|Sopan dan ringkas
# pzh4|Order makan dan minum
Bos, order!|老板，点餐！|lǎobǎn, diǎn cān!|老板 ialah bos atau tuan kedai
Bungkus|打包|dǎbāo|Inilah "tapau". Standard China juga guna, Taiwan guna 外带
Makan sini|在这边吃|zài zhèbiān chī|Jawapan bila ditanya makan sini atau bungkus
Kopi O satu|一杯咖啡乌|yì bēi kāfēi wū|乌 maksudnya hitam, daripada Hokkien
Teh O ais satu|一杯茶乌冰|yì bēi chá wū bīng|冰 ialah ais. Diletak di hujung
Kurang manis|少甜|shǎo tián|Standard: 少糖
Jangan letak ais|不要冰|bú yào bīng|Standard: 去冰
Air suam|烧水|shāoshuǐ|Di China maksudnya masak air. Standard: 热水
Tambah pedas|加辣|jiā là|Jangan pedas ialah 不要辣
Ada lemak babi tak?|有放猪油吗？|yǒu fàng zhūyóu ma?|Penting untuk semak makanan
Ada sijil halal tak?|有清真认证吗？|yǒu qīngzhēn rènzhèng ma?|Tengok juga logo halal JAKIM
Kira semua berapa?|总共多少钱？|zǒnggòng duōshǎo qián?|Boleh juga sebut 算钱 suànqián
# pzh5|Sembang santai
Dah makan?|吃饱了吗？|chībǎo le ma?|Cara biasa tegur orang, macam "apa khabar"
Boleh la|可以啦|kěyǐ la|Setuju dengan santai
Tak boleh la|不可以啦|bù kěyǐ la|Menolak dengan lembut
Betul ke?|真的咩？|zhēn de miē?|咩 tanda tak percaya, macam "meh" dalam Manglish
Awak free tak?|你得空吗？|nǐ dékòng ma?|Standard: 有空
Saya tak free|我不得空|wǒ bù dékòng|Standard: 没空
Tak tahan la|顶不顺啦|dǐng bú shùn la|Daripada Kantonis. Standard: 受不了
Kongsi sama-sama|公司吃|gōngsī chī|公司 di sini bermaksud kongsi, biasanya kongsi makan
Kami pergi makan angin|我们去吃风|wǒmen qù chīfēng|Terjemahan terus "makan angin". Standard: 旅游
Dia tak datang janji|他放我飞机|tā fàng wǒ fēijī|Maksud asal: lepaskan kapal terbang. Standard: 放鸽子
Kedekut|孤寒|gūhán|Daripada Kantonis. Standard: 小气
Jalan dulu ya|我先走了|wǒ xiān zǒu le|Cara biasa minta diri
`, en = `
# pen1|La, kan, meh
Okey la|Okay lah||"lah" melembutkan ayat. Standard: It's all right
Boleh tak?|Can or not?||Standard: Is that possible?
Boleh!|Can!||Standard: Yes, I can
Tak boleh la|Cannot lah||Standard: I'm afraid not
Betul ke?|Really meh?||"meh" tanda tak percaya. Standard: Are you sure?
Macam tu saja lo|Like that lor||"lor" tanda terima saja. Standard: That's how it is
Mana ada!|Where got!||Terjemahan terus. Standard: That's not true!
Nak buat macam mana|What to do||Standard: There's nothing we can do
Betul kan?|Correct or not?||Standard: Isn't that right?
# pen2|Makan dan minum
Dah makan?|Eat already?||Standard: Have you eaten?
Jom makan|Come, makan||"makan" biasa dicampur dalam English. Standard: Let's eat
Nak bungkus|I want tapau||Daripada 打包. Standard: Takeaway, please
Makan sini ke bungkus?|Eat here or tapau?||Standard: For here or to go?
Bos, kira!|Boss, count!||Standard: The bill, please
Jom lepak minum|Let's go yamcha||Daripada Kantonis 饮茶. Standard: Let's hang out over a drink
Jangan pedas sangat|Don't so spicy||Standard: Not too spicy, please
Sedap gila|Damn nice||Standard: It's delicious
Saya belanja|I belanja you||Standard: It's my treat
# pen3|Beli barang
Uncle, ini berapa?|Uncle, this one how much?||Standard: How much is this?
Kurang sikit la|Cheaper a bit lah||Standard: Could you lower the price?
Ada warna lain?|Got other colour?||Standard: Do you have another colour?
Mahalnya|Wah, so expensive one||Standard: That's very expensive
Ada diskaun?|Got discount or not?||Standard: Is there a discount?
Dah habis|No more already||Standard: It's sold out
Nak yang mana?|Which one you want?||Standard: Which one would you like?
Tengok dulu|See first||Standard: I'm just looking
# pen4|Sembang harian
Cepat la|Faster lah||Standard: Please hurry up
Tunggu kejap|Wait ah||Standard: Just a moment
Saya dalam perjalanan|On the way already||Standard: I'm on my way
Jalan jem teruk|The jam very bad||Standard: The traffic is heavy
Tak tahan|Beh tahan||Campuran Hokkien dan Melayu. Standard: I can't stand it
Dia blur|He is so blur||Standard: He is confused
Buat ala kadar saja|Cincai only||Daripada Hokkien. Standard: Just do it casually
Malunya|So paiseh||Daripada Hokkien. Standard: How embarrassing
Undur kereta|Gostan the car||Daripada "go astern". Standard: Reverse the car
Saya pergi luar kawasan|I go outstation||Standard: I'm going out of town
Dulu saya kerja sini|Last time I work here||"last time" bermaksud dulu. Standard: I used to work here
Alamak, lupa!|Alamak, forgot already!||Standard: Oh no, I forgot!
`;
const urai = (x, b) => { const out = []; for (const l of x.trim().split('\n')) { const p = l.replace(/^# /, '').split('|'); if (l[0] === '#') out.push({ k: p[0], nama: p[1], tahap: 'p', b, ayat: [] }); else out.at(-1).ayat.push(p); } return out; };
/** Tiada Arab: tahap ini khas untuk cakap orang Malaysia. */
export const PASAR = { en: urai(en, 'en'), zh: urai(zh, 'zh') };
