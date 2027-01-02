// Langkah masak terperinci (sekurang-kurangnya 10). Ayat asal resepi dikekalkan, ditambah cara sedia bahan, api, tanda masak dan simpan.
import { BAHAN } from './bahan.js';
import { bahanTeks } from './makan.js';

export const MIN = 10;
const besar = s => s[0].toUpperCase() + s.slice(1);
const senarai = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} dan ${a.at(-1)}`;
const titik = s => /[.!?]$/.test(s) ? s : s + '.';

/* ---------- Pecah ayat asal ---------- */
const KERJA = 'masukkan|tambah|tabur|perah|hidang|gaul|air fryer|bakar|kukus|grill|sapu|celup|hancurkan|rehat|rehatkan|didihkan|perap|tumis|siram|tuang|kisar|perasakan|renjis|salut|toskan|hiris|uli|sejukkan|habiskan|canai';
const PECAH = new RegExp(`, (?:kemudian )?(?=(?:${KERJA}) )| kemudian (?=(?:${KERJA}) )`);
const PENDEK = { 'Angkat.': 'Angkat dan ketepikan dalam pinggan.', 'Tapis.': 'Tapis dengan penapis halus.', 'Toskan.': 'Toskan dalam penapis hingga tidak menitis.' };
export const pecahAyat = l => l.flatMap(s => { const p = s.split(PECAH); return /, hingga/.test(s) || p.some(x => !x.trim().includes(' ')) ? [s] : p.map(x => titik(besar(x.trim().replace(/,$/, '')))); }).map(x => PENDEK[x] || x);

/* ---------- Sedia bahan ---------- */
const POTONG = /cincang|hiris|potong|dadu|belah|kelar|parut|batang|sumbat|gulung|korek|tebuk|reben/i;
const BENTUK = { 'dadu kecil': 'potong dadu 1 cm', dadu: 'potong dadu 2 cm', 'hiris nipis': 'hiris nipis', hiris: 'hiris nipis', 'hiris halus': 'hiris halus', cincang: 'cincang halus', parut: 'parut', 'potong kecil': 'potong kecil', potong: 'potong sebesar sekali suap', batang: 'potong batang' };
const SAYUR = [
  [/^(bayam|kangkung|sawi|kailan|pucuk ubi|midin|pegaga|daun kaduk|salad|sawi putih|ulam)/, 'Basuh 2 hingga 3 kali hingga tiada pasir, toskan dan petik atau potong 4 cm'],
  [/^(brokoli|bunga kobis)/, 'Potong ikut kuntum kecil, rendam 5 minit dalam air dan toskan'], [/^kobis/, 'Buang daun luar dan empulur keras, kemudian basuh dan potong 3 cm'],
  [/^(lobak|ubi kentang|ubi keledek|ubi bit|sengkuang)/, 'Basuh, kupas kulit dan potong sama saiz lebih kurang 2 cm supaya masak serentak'], [/^ubi kayu/, 'Kupas kedua-dua lapisan kulit, buang urat tengah dan basuh bersih'],
  [/^(kacang panjang|kacang buncis|asparagus|kucai|bendi|kacang botol)/, 'Basuh, buang hujung yang keras dan potong 3 hingga 4 cm'], [/^taugeh/, 'Basuh, buang ekor dan kulit hijau, kemudian toskan'],
  [/^cendawan/, 'Lap atau bilas sekejap, buang hujung yang keras dan hiris'], [/^(labu|petola)/, 'Kupas kulit, buang biji dan potong 3 cm'], [/^(terung|zukini)/, 'Basuh, buang tangkai dan potong 2 cm sejurus sebelum masak'],
  [/^peria/, 'Belah dua, korek biji dan hiris nipis. Ramas dengan secubit garam dan bilas supaya kurang pahit'], [/^lada benggala/, 'Basuh, buang biji dan urat putih, kemudian hiris 1 cm'],
  [/^tomato ceri/, 'Basuh dan belah dua'], [/^tomato$/, 'Basuh dan potong baji'], [/^timun/, 'Basuh, buang hujung dan hiris nipis'], [/^(jagung|kacang pis|edamame)/, 'Nyahbeku jika beku, bilas dan toskan'],
  [/^(nangka muda|rebung)/, 'Bilas, toskan dan potong sebesar sekali suap'], [/^petai/, 'Belah dua dan semak ulat'], [/^belimbing/, 'Basuh dan belah dua'], [/^rumpai laut/, 'Gunting kecil dengan gunting bersih'],
  [/^kimchi/, 'Jangan dibasuh. Gunting kecil dan simpan airnya untuk perasa'], [/^keladi/, 'Pakai sarung tangan supaya tidak gatal, kemudian kupas kulit dan basuh']
];
const BUAH = [[/^pisang/, 'Kupas kulit'], [/^(alpukat)/, 'Belah dua, buang biji dan sudu isinya'], [/^(mangga|betik|buah naga|tembikai|nanas)/, 'Basuh kulit, kupas, buang biji atau empulur dan ambil isinya'], [/^(epal|jambu)/, 'Basuh, buang empulur dan biji'],
  [/^strawberi/, 'Bilas, buang tangkai dan lap kering'], [/^(lemon|limau|oren)/, 'Basuh kulit dan golek sambil ditekan supaya senang keluar jus'], [/^kurma/, 'Belah dan buang biji'], [/^kismis/, 'Bilas dan toskan'],
  [/^(laici|pic|koktel)/, 'Buka tin dan toskan sirapnya supaya kurang gula'], [/^longan kering/, 'Bilas sekejap dan toskan'], [/^durian/, 'Buang biji dan ambil isinya'], [/^tembikai susu/, 'Basuh kulitnya'], [/^beri/, 'Bilas dan lap kering']];
const KERING = [
  [/^beras pulut/, 'Basuh hingga air jernih', 1], [/^(beras|quinoa)/, 'Basuh 2 hingga 3 kali hingga air jernih, kemudian toskan', 1], [/^(dal|barli|kacang hijau)/, 'Buang yang rosak, basuh hingga air jernih dan toskan', 1],
  [/^(bihun|suun|fucuk)/, 'Rendam dalam air biasa 10 hingga 15 minit hingga lembut, kemudian toskan', 0, /rendam|rebus suun|celur/i], [/^(mi kuning|kuetiau|mi shirataki|udon)/, 'Bilas dengan air panas untuk buang lebihan minyak atau bau, kemudian toskan dan leraikan', 0, /celur (mi|kuetiau|udon)|bilas/i],
  [/^(kacang kuda|kacang merah)/, 'Tuang ke penapis, bilas dan toskan', 0, /toskan kacang/i], [/^nasi( perang)?$/, 'Leraikan ketulan dengan garpu. Nasi yang sudah sejuk tidak mudah melekat'], [/^(kacang (tanah|gajus|badam))/, 'Semak dan buang yang berkulat atau tengik'], [/^(biji selasih)/, 'Rendam dalam air 10 minit hingga kembang', 0, /rendam|kembang/i],
  [/^asam boi/, 'Bilas sekejap'], [/^(daun pisang)/, 'Lap bersih dan layur sekejap atas api supaya lembut dan tidak koyak', 0, /layu/i]
];
const cari = (jadual, n) => jadual.find(([x]) => x.test(n));

const KUNCI = [[/^stik ketam/, 'stik'], [/^sosej/, 'sosej'], [/ayam/, 'ayam'], [/itik/, 'itik'], [/kambing/, 'kambing'], [/hati/, 'hati'], [/paru/, 'paru'], [/perut/, 'perut'], [/tulang/, 'tulang'], [/steak/, 'steak'], [/daging/, 'daging'], [/udang/, 'udang'], [/sotong/, 'sotong'], [/kerang/, 'kerang'], [/lala/, 'lala'], [/kupang/, 'kupang'], [/ketam/, 'ketam'], [/salmon/, 'salmon'], [/tuna/, 'tuna'], [/sardin/, 'sardin'], [/siakap|ikan/, 'ikan']];
export const kunciProtein = n => (KUNCI.find(([x]) => x.test(n)) || [, n])[1];
const CARA_POTONG = { 'potong kecil': 'Potong kecil lebih kurang 2 cm', dadu: 'Potong dadu lebih kurang 2 cm', 'hiris nipis': 'Hiris nipis melawan urat supaya lembut', hiris: 'Hiris nipis melawan urat supaya lembut', cincang: 'Cincang halus' };

function sediaProtein(n, jml, teks, cara, r) {
  const k = kunciProtein(n), s = teks.toLowerCase(), q = besar(jml), lambat = cara === 'kuah' || cara === 'rebus';
  if (/cincang|giling/.test(n)) return `${q}: keluarkan dari peti sejuk sejurus sebelum masak. Leraikan ketulan dengan sudu atau garpu.`;
  if (/tin$/.test(n)) return /sardin/.test(n) ? `${q}: buka tin, belah ikan dan buang tulang besar.` : `${q}: buka tin dan toskan airnya.`;
  if (n === 'ikan bilis') return `${q}: buang kepala dan perut jika besar. Bilas sekejap, toskan dan lap kering.`;
  if (n === 'ikan masin') return `${q}: rendam dalam air 10 minit supaya kurang masin, kemudian lap kering.`;
  if (n === 'udang kering') return `${q}: bilas dan rendam dalam air suam 10 minit hingga lembut, kemudian toskan.`;
  if (n === 'stik ketam' || n === 'sosej ayam') return `${q}: buka plastiknya dan nyahbeku dalam peti sejuk jika masih beku.`;
  if (n === 'bola ikan') return `${q}: bilas dan toskan.`;
  if (n === 'telur ikan') return `${q}: bilas perlahan supaya tidak pecah dan toskan.`;
  if (n === 'daging salai') return `${q}: bilas dengan air suam dan hiris nipis melawan urat.`;
  if (['kerang', 'lala', 'kupang'].includes(k)) return `${q}: berus kulit di bawah air paip. Buang yang pecah atau yang tidak menutup bila diketuk.`;
  if (k === 'ketam') return `${q}: berus bersih, buka cangkerang, buang insang dan belah dua. Ketuk sedikit sepitnya.`;
  const lepas = /(dan|,) (hiris|carik|potong|suir)/.test(s), adj = lepas ? null : Object.keys(CARA_POTONG).find(c => s.includes(`${k} ${c}`)), ada = lepas || new RegExp(`(cincang|hiris|potong|belah|kelar|ketuk|sumbat|isi|leper)[^.]{0,25}\\b${k}|\\b${k}\\b[^.]{0,25}(sumbat|leper|kelar|gulung)`).test(s);
  const p = adj ? ` ${BAHAN[n]?.kump === 'I' && /hiris/.test(adj) ? 'Hiris lebih kurang 1 cm' : CARA_POTONG[adj]}.` : '';
  if (k === 'udang') return `${q}: kupas kulit (ekor boleh ditinggalkan), buang urat hitam di belakang, bilas dan toskan.${p}`;
  if (k === 'sotong') return `${q}: tarik kepala, buang tulang lutsinar dan kulit nipisnya, bilas dan toskan.${p || (ada ? '' : ' Potong cincin 1 cm.')}`;
  if (/^(isi ikan|salmon|tuna)/.test(n)) return `${q}: raba dan cabut tulang halus, kemudian lap kering dengan tisu dapur.${p || (!ada && ['tumis', 'kuah'].includes(cara) ? ' Potong besar lebih kurang 4 cm supaya tidak hancur.' : '')}`;
  if (BAHAN[n]?.kump === 'I') return `${q}: buang sisik, insang dan isi perut (boleh minta penjual siang). Bilas bersih dan lap kering dengan tisu dapur.${p}`;
  if (k === 'hati') return `${q}: buang urat dan lemak, bilas dan toskan.${p || (ada ? '' : ' Hiris 1 cm.')}`;
  if (['paru', 'perut'].includes(k)) return `${q}: cuci dengan air mengalir hingga bersih dan toskan.`;
  if (k === 'tulang') return `${q}: bilas darah dan serpihan tulang, kemudian toskan.`;
  if (k === 'steak') return `${q}: keluarkan dari peti sejuk 15 minit sebelum masak dan lap kering supaya cepat perang.${p}`;
  const bersih = n === 'dada ayam' ? 'buang lemak dan lap kering dengan tisu dapur' : ['ayam', 'itik'].includes(k) ? 'buang lemak berlebihan dan saki-baki bulu, kemudian lap kering' : 'buang lemak dan urat keras, kemudian lap kering';
  let c = p;
  if (!p && !ada) {
    if (n === 'dada ayam') c = cara === 'tumis' ? ' Hiris lebih kurang 1 cm supaya cepat masak.' : lambat ? ' Potong lebih kurang 3 cm supaya masak sekata.' : ' Jika terlalu tebal, belah supaya tebalnya lebih kurang 2 cm.';
    else if (n === 'paha ayam' && cara === 'tumis') c = ' Potong lebih kurang 2 cm.';
    else if (['daging', 'kambing'].includes(k)) c = cara === 'tumis' ? ' Hiris nipis melawan urat supaya lembut.' : lambat ? ' Potong lebih kurang 3 cm, melawan urat.' : '';
  }
  return `${q}: ${bersih}.${c}${r.sudahTangan ? '' : ' Basuh tangan, pisau dan papan selepas pegang bahan mentah.'}`;
}

function sediaAromatik(n, jml, s, kisar, r) {
  const q = besar(jml);
  if (/^bawang/.test(n)) return [/\b(acar|bawang merah garing)/.test(s) ? `${q}: kupas dan hiris nipis.` : kisar ? `${q}: kupas kulit, basuh dan potong kasar.` : n === 'bawang putih' ? `${q}: kupas kulit dan cincang halus.` : `${q}: kupas kulit, basuh dan hiris nipis.`];
  if (n === 'cili kering') return [!kisar || /garingkan[^.]*cili kering|(tumis|goreng) cili kering/.test(s) ? `${q}: gunting, buang biji dan lap kering.` : `${q}: gunting dan buang biji. Rendam dalam air panas 10 minit hingga lembut, kemudian toskan.`];
  if (/^cili (padi|merah|hijau)/.test(n)) return [`${q}: ${kisar ? 'basuh dan buang tangkai' : 'basuh, buang tangkai dan hiris'}.${r.cili ? '' : ' Buang biji jika mahu kurang pedas.'}`];
  if (/^(halia|lengkuas|kunyit hidup)/.test(n)) return [kisar ? `${q}: kikis kulit dan potong kecil.` : r.kat === 'minuman' || /sup|rebus/i.test(r.nama) ? `${q}: kikis kulit, hiris dan ketuk supaya keluar rasa.` : `${q}: kikis kulit dan hiris halus.`];
  if (n === 'serai') return [/kisar[^.]*serai/.test(s) ? `${q}: buang lapisan luar dan hiris nipis bahagian putih supaya senang dikisar.` : `${q}: buang lapisan luar dan ketuk bahagian pangkal supaya wangi.`];
  if (n === 'bunga kantan') return [`${q}: basuh celah kelopak dan hiris nipis atau belah empat.`];
  if (n === 'daun pisang') return [`${q}: lap bersih dan layur sekejap atas api supaya tidak koyak.`];
  if (n === 'daun pandan') return [`${q}: basuh dan simpulkan.`];
  if (/^daun (kunyit|limau purut)/.test(n)) return [`${q}: basuh, buang urat tengah dan hiris halus atau koyakkan.`];
  if (/^daun (bawang|sup|ketumbar)/.test(n)) return [`${q}: basuh, toskan dan hiris halus.`];
  if (/^daun /.test(n)) return [`${q}: basuh, petik daunnya dan toskan.`];
  return null;
}

/* ---------- Petua ikut kerja ---------- */
const KUALI = /(dan|,) (perangkan|goreng|tumis)[ .]|kuali (?!leper)|^masak[^.]*dengan minyak|^(tumis|goreng|perangkan|garingkan|garing |hancurkan telur|dadar|masak dalam kuali|naikkan api|cairkan mentega(?! kacang)|layukan)/i;
const PASTA = /rebus[^.]*(spageti|fettuccine|makaroni|penne|fusilli|lasagna|pasta|soba|udon)/i, MINIT = /\d+ (minit|jam|saat)/;
const PROT = /\bayam|itik|daging|kambing|steak|hati|ikan|salmon|siakap|udang|sotong|bebola/i;
function petua(s, r) {
  const l = s.toLowerCase().replace(/sos ikan|ikan bilis|telur ikan/g, 'sos'), m = MINIT.test(l), manis = r.kat === 'minuman' || r.kat === 'snek' && !r.bahan.some(([b]) => /^bawang|cili/.test(b));
  if (PASTA.test(l) && !/^masukkan/.test(l)) return ['pasta', `Guna air yang banyak dan sudah mendidih. Kacau pada minit pertama supaya tidak melekat${m ? '' : ', masak ikut masa pada paket (biasanya 8 hingga 11 minit)'}, kemudian toskan.`];
  if (/^rebus (semula )?telur|rebus telur/.test(l)) return ['telur', `${m ? 'Kira masa selepas air mendidih.' : 'Rebus 9 hingga 10 minit selepas air mendidih.'} Rendam dalam air sejuk 5 minit supaya kulit senang dikupas.`];
  if (/pecah minyak|hingga garing/.test(l) && /^tumis/.test(l)) return ['garing', `Guna api sederhana kecil dan kacau selalu${m ? '' : ', lebih kurang 5 hingga 8 minit'}. Siap bila bau mentah hilang dan warnanya lebih gelap.`];
  if (/^tumis/.test(l) && /(rempah|serbuk|jintan)/.test(l)) return ['rempah', `Kacau selalu dengan api sederhana kecil${m ? '' : ', 2 hingga 3 minit,'} hingga wangi. Jika melekat, tambah 1 hingga 2 sudu besar air.`];
  if (/^tumis/.test(l) && PROT.test(l)) return ['tumisprot', `Ratakan dalam kuali dan jangan terlalu kerap kacau supaya jadi perang${m ? '' : ', lebih kurang 4 hingga 6 minit'}.`];
  if (/^(tumis|goreng bawang)/.test(l)) return ['tumis', `Kacau selalu dengan api sederhana${m ? '' : ', 2 hingga 3 minit,'} hingga layu dan wangi. Kecilkan api jika cepat hangus.`];
  if (/^(perangkan|goreng)/.test(l)) return ['perang', `Susun selapis dan biar sebelah bawah perang dahulu sebelum dibalikkan${m ? '' : ', lebih kurang 2 hingga 3 minit setiap sebelah'}.`];
  if (/^sangai/.test(l)) return ['sangai', `Guna kuali kering dan api kecil${m ? '' : ', 3 hingga 5 minit'}. Kacau tanpa henti kerana cepat hangus.`];
  if (/^hancurkan telur/.test(l)) return ['hancur', 'Tolak bahan lain ke tepi kuali. Biar telur separuh pejal dahulu, kemudian kacau.'];
  if (/air fryer/.test(l) && m) return ['af', `Susun selapis dan jangan bertindih supaya angin panas lalu.${/balik/.test(l) ? '' : ' Balikkan atau goncang sekali di pertengahan masa.'}`];
  if (/^(bakar|panggang)|bakar (semula )?\d/.test(l) && /°c/.test(l)) return ['oven', 'Letak di rak tengah. Semak 5 minit lebih awal kerana kepanasan oven tidak sama.'];
  if (/kukus/.test(l) && m) return ['kukus', 'Mula kira masa bila air sudah mendidih. Tutup rapat dan jangan kerap dibuka.'];
  if (/grill|setiap (sebelah|belah)/.test(l)) return ['grill', 'Jangan tekan atau alihkan selalu. Balikkan bila sebelah bawah senang ditanggalkan.'];
  if (/^celur/.test(l)) return ['celur', 'Masukkan hanya bila air betul-betul mendidih, kemudian angkat dan toskan segera.'];
  if (/^kisar|^tumbuk/.test(l)) return /^tumbuk/.test(l) ? ['tumbuk', 'Mula dengan bahan yang keras dahulu. Boleh juga guna pengisar.']
    : /kasar/.test(l) ? ['kisarkasar', 'Kisar sekejap-sekejap sahaja supaya masih ada tekstur.'] : r.kat === 'minuman' || /susu|yogurt|pisang|smoothie/.test(l) ? ['kisarcair', 'Ambil masa 45 hingga 60 saat. Kaup tepi bekas sekali supaya tiada ketulan.'] : /kurma|badam|kacang|oat/.test(l) ? ['kisarkering', 'Kisar sekejap-sekejap dan kaup tepi bekas supaya rata.'] : ['kisar', 'Jika pisau tidak berpusing, tambah air 1 sudu besar demi 1 sudu besar. Kisar hingga halus.'];
  if (/santan/.test(l) && /^(masukkan|tambah|tuang|didihkan|reneh|kacau|masak)/.test(l)) return ['santan', 'Kecilkan api dan kacau perlahan. Jangan biar mendidih kuat supaya santan tidak pecah.'];
  if (/didihkan|^rebus/.test(l)) return ['didih', 'Mula dengan api kuat hingga mendidih, kemudian kecilkan kepada api sederhana.'];
  if (/reneh/.test(l)) return ['reneh', 'Guna api kecil hingga kuah berbuih perlahan. Kacau sekali-sekala supaya dasar tidak hangus.'];
  if (/^perap|perap [^.]*\d+ (minit|jam)/.test(l)) return ['perap', 'Tutup bekas dan simpan dalam peti sejuk semasa memerap.'];
  if (/^masukkan/.test(l) && /udang|sotong/.test(l)) return ['udang', 'Jangan masak terlalu lama kerana isinya jadi liat.'];
  if (/^masukkan/.test(l) && /ikan|salmon|patin|siakap/.test(l)) return ['ikan', 'Jangan kerap dikacau supaya ikan tidak hancur. Cukup goyang periuk perlahan.'];
  if (/^masukkan/.test(l) && /\bayam|daging|kambing/.test(l)) return ['daging', 'Kacau supaya semua bahagian kena bahan dan berubah warna sekata.'];
  if (/^(masukkan|kacau|gaul)/.test(l) && /nasi|bihun|\bmi\b|kuetiau|suun/.test(l) && /goreng/i.test(r.nama)) return ['nasi', 'Guna api kuat dan gaul dari bawah ke atas hingga rata dan tidak berketul.'];
  if (/^masukkan/.test(l) && ['tumis', 'kuah', 'rebus'].includes(r.cara[0]) && !/kentang|ubi|labu|cincang|beras|nasi|[1-9]\d minit/.test(l) && /sayur|kobis|sawi|kangkung|brokoli|kacang|buncis|lobak|bayam|taugeh/.test(l)) return ['sayur', 'Masukkan batang atau sayur keras dahulu. Berhenti bila sayur lembut tetapi masih rangup.'];
  if (/^uli/.test(l)) return ['uli', 'Tambah air sedikit demi sedikit. Uli hingga doh lembut dan tidak melekat di tangan.'];
  if (/^(pukul)/.test(l)) return ['pukul', 'Pukul hingga sebati dan tiada lagi jalur putih.'];
  if (/^kaup/.test(l)) return ['kaup', 'Kaup perlahan dari bawah ke atas dan berhenti sebaik sahaja tiada tepung kering.'];
  if (/^(salut|celup)/.test(l)) return ['salut', 'Tekan sedikit supaya melekat dan kibas lebihannya.'];
  if (/^(lumur|sapu)/.test(l) && PROT.test(l)) return ['lumur', 'Ratakan hingga ke celah dan kedua-dua belah.'];
  if (/^bentuk/.test(l)) return ['bentuk', 'Basahkan tangan sedikit supaya tidak melekat. Buat sama saiz supaya masak serentak.'];
  if (/pekat/.test(l)) return ['pekat', 'Kacau selalu. Siap bila ia melekat di belakang sudu.'];
  if (/^(gaul|campur|bancuh|kacau)/.test(l)) return ['gaul', manis ? 'Gaul hingga sebati dan tiada ketulan.' : 'Gaul dari bawah ke atas hingga semua bahan rata.'];
  return null;
}

/* ---------- Tanda masak ---------- */
const TANDA = [
  [/cincang$|^hati/, 'cincang', 'Semak bahagian tengah: mesti masak penuh dan tiada warna merah jambu. Jika belum, masak 3 hingga 5 minit lagi.'],
  [/^(dada |paha |kepak |hati )?ayam|^itik/, 'ayam', 'Semak ayam: potong bahagian paling tebal. Isinya mesti putih penuh dan jusnya jernih. Jika masih merah jambu, masak 3 hingga 5 minit lagi.'],
  [/^steak/, 'steak', 'Semak tahap masak: tekan bahagian tengah. Lembik bermaksud masih merah, pejal bermaksud masak penuh. Masak hingga pejal jika mahu lebih selamat.'],
  [/daging lembu|daging kambing|^paru|^perut/, 'daging', 'Semak daging: cucuk dengan garpu. Jika masih liat atau merah, tambah sedikit air panas dan masak 5 hingga 10 minit lagi.'],
  [/kerang|lala|kupang/, 'kerang', 'Semak cangkerang: semuanya mesti terbuka dan isinya pejal. Buang yang masih tertutup.'],
  [/udang(?! kering)|^ketam/, 'udang', 'Semak warna: kulit atau isinya mesti merah jambu penuh dan tidak lagi lut sinar.'], [/sotong/, 'sotong', 'Semak sotong: isinya mesti putih pekat dan pejal, tidak lagi lut sinar.'],
  [/^(ikan (?!bilis|masin)|isi ikan|siakap|salmon|tuna segar|telur ikan)/, 'ikan', 'Semak ikan: cucuk bahagian tebal dengan garpu. Isinya mesti putih atau pudar dan senang diserpih.'],
  [/^telur( itik)?$/, 'telur', 'Semak telur: mesti pejal dan tidak lagi cair.']
];
const PANAS = /tumis|goreng|perang|rebus|didih|reneh|bakar|air fryer|grill|kukus|masak|\d+ minit|setiap (sebelah|belah)|hancurkan telur|microwave|celur|kuali/i;
const AKHIR = /^(tabur|perah|hidang|renjis|sejukkan|simpan|habiskan|hias|siram|tutup api|minum|makan|rehatkan|cicah|ubi kayu|hadkan|potong|hiris|sapu sos|tuang sos|tuang (sedikit )?(kuah|atas)|perasakan)/i;

const NOTA = /^(tiada|versi) /i, PASTI = '(spageti|fettuccine|makaroni|penne|fusilli|lasagna|pasta|soba|udon)';
/** Langkah penuh satu resepi asas. g ialah gandaan bahan daripada bilangan orang asal. */
export function perinci(r, g = 1) {
  const semuaAyat = pecahAyat(r.langkah), nota = semuaAyat.filter(x => NOTA.test(x)), asal = semuaAyat.filter(x => !NOTA.test(x)), teks = asal.join(' '), s = teks.toLowerCase(), cara = r.cara[0], J = Object.fromEntries(r.bahan.map(b => [b[0], bahanTeks(b, g)])), N = Object.keys(J), K = n => BAHAN[n]?.kump;
  const ada = x => x.test(s), panas = PANAS.test(s) && !(cara === 'mentah' && !ada(/tumis|rebus|didih|bakar|goreng|celur|kukus|sangai|kuali|air fryer|grill|minit setiap/));
  const kisar = ada(/kisar|tumbuk/), keutamaan = [], sedia = [], masak = [], tamat = [];
  const sebutPotong = n => { const k = n.split(' ').slice(-1)[0], a = n.split(' ')[0]; return asal.some(x => POTONG.test(x) && new RegExp(`\\b(${a}|${k})\\b`, 'i').test(x)); };

  const rebusTelur = (ada(/rebus[^.]*telur|telur rebus/) || /^Telur rebus/.test(r.nama)) && !ada(/pukul|hancurkan|dadar|(tuang|celup|pecahkan)[^.]*telur/);
  /* 1. Alat */
  const alat = [[/air fryer/, 'air fryer'], [/oven|°c/, 'oven dan loyang'], [/kukus/, 'pengukus'], [/rebus|didih|reneh|celur/, 'periuk'], [/tumis|goreng|perangkan|kuali|sangai|hancurkan telur/, 'kuali'], [/grill/, 'pemanggang atau kuali leper'], [/kisar/, 'pengisar'], [/tumbuk/, 'lesung atau pengisar'], [/lidi/, 'lidi'], [/(^|\. )(gaul|campur|pukul|uli|lumur|bancuh)/, 'mangkuk besar']]
    .filter(([x, n]) => ada(x) && !(n.startsWith('oven') && !/bakar[^.]*°c|°c[^.]*bakar|oven/.test(s.replace(/air fryer[^.]*°c/g, '')))).map(a => a[1]);
  if (r.kat === 'minuman') alat.push('gelas');
  const tangan = 'Basuh tangan dan lap meja hingga bersih dan kering.';
  sedia.push(`Sediakan ${senarai(['pisau', 'papan pemotong', ...alat.slice(0, 5)])}. Keluarkan dan sukat semua bahan dahulu.`);

  /* 2. Bahan utama */
  const st = { ...r, sudahTangan: false };
  N.filter(n => 'AI'.includes(K(n))).forEach(n => { sedia.push(sediaProtein(n, J[n], teks, cara, st)); if (K(n) === 'A' && !/cincang/.test(n)) st.sudahTangan = true; });
  N.filter(n => K(n) === 'T').forEach(n => {
    const q = besar(J[n]);
    if (/^tauhu/.test(n)) sedia.push(n === 'tauhu pok' ? `${q}: tuang air panas untuk buang lebihan minyak, kemudian perah perlahan.` : n === 'tauhu lembut' ? `${q}: buka perlahan dan toskan airnya.` : `${q}: toskan dan tekan dengan tisu dapur 5 minit supaya kering.${sebutPotong('tauhu') ? '' : ' Potong dadu 2 cm.'}`);
    else if (n === 'tempe') sedia.push(`${q}: buka bungkusan${sebutPotong('tempe') ? ' dan lap kering.' : ' dan potong 1 cm.'}`);
    else if (/^telur( itik)?$/.test(n) && !rebusTelur) sedia.push(`${q}: ${ada(/lubang|pecahkan|mata/) ? 'basuh kulitnya sebelum digunakan dan pecahkan satu-satu dalam mangkuk kecil.' : 'basuh kulitnya, pecahkan dalam mangkuk dan buang serpihan kulit.'}${Number.isInteger(r.bahan.find(b => b[0] === n)[1] * g) ? '' : ' Pukul rata dan guna setakat yang disukat sahaja.'}`);
    else if (n === 'telur puyuh' || n === 'telur' && rebusTelur) sedia.push(`${q}: basuh kulitnya dan biar sebentar pada suhu bilik supaya tidak retak bila direbus.`);
    else if (/telur masin/.test(n)) sedia.push(`${q}: ${ada(/rebus telur/) ? 'basuh kulitnya' : 'rebus 10 minit, sejukkan, kupas dan asingkan kuningnya jika perlu'}.`);
    else if (/^aiskrim/.test(n)) keutamaan.push(`${q}: biarkan dalam bahagian sejuk beku sehingga hampir digunakan.`);
    else if (/^keju/.test(n)) keutamaan.push(`${q}: ${/mozzarella|cheddar|parmesan/.test(n) ? 'parut jika masih berbentuk blok' : 'sukat'} dan simpan dalam peti sejuk sehingga digunakan.`);
  });

  /* 3. Sayur, buah, bahan kering */
  const sayur = N.filter(n => K(n) === 'S' || K(n) === 'B').map(n => {
    const c = cari(SAYUR, n) || cari(BUAH, n), w = n.split(' ').filter(x => !/^(ubi|merah|putih|kacang|daun|buah)$/.test(x)).join('|') || n, b = s.match(new RegExp(`\\b(?:${w}) (dadu kecil|dadu|hiris nipis|hiris halus|hiris|cincang|parut|potong kecil|potong|batang)\\b`)), bersih = /^(pisang|oren)/.test(n) ? 'kupas kulit' : /^(lobak|ubi|sengkuang|labu|mangga|betik|buah naga|nanas)/.test(n) ? 'basuh dan kupas kulit' : 'basuh bersih dan toskan';
    return `${besar(J[n])}: ${/^(lemon|limau)/.test(n) && !new RegExp(`(hiris|potong)[^.]*${n.split(' ')[0]}`).test(s) ? 'basuh kulit dan golek sambil ditekan supaya senang keluar jus' : b ? `${bersih}, kemudian ${BENTUK[b[1]]}` : (sebutPotong(n) && !/^(ubi kayu|kimchi|keladi|laici|pic|koktel|durian|tembikai susu)/.test(n)) || !c ? bersih : c[1][0].toLowerCase() + c[1].slice(1)}.`;
  });
  const arom = N.filter(n => K(n) === 'R').map(n => [n, sediaAromatik(n, J[n], s, kisar && asal.some(x => /kisar|tumbuk/i.test(x) && new RegExp(`\\b(${n.split(' ')[0]}|bahan|rempah)\\b`, 'i').test(x)), { ...r, cili: /^cili/.test(n) && N.find(x => /^cili (padi|merah|hijau)/.test(x)) !== n })]).filter(a => a[1]).map(a => a[1][0]);
  const langkau = ([, c]) => c && (c[3] && c[3].test(s) || c[2] && ada(/(basuh|bilas|rendam) (beras|pulut|dal|quinoa|barli|kacang)/)), semuaKering = N.filter(n => K(n) === 'K').map(n => [n, cari(KERING, n)]), kering = semuaKering.filter(a => a[1] && !langkau(a)).map(([n, c]) => `${besar(J[n])}: ${c[1][0].toLowerCase() + c[1].slice(1)}.`);

  /* 4. Perasa dan cecair */
  const perasa = N.filter(n => (K(n) === 'O' || K(n) === 'R' && !sediaAromatik(n, 'x', s, false, r) || K(n) === 'K' && !cari(KERING, n) && !/spageti|fettuccine|makaroni|penne|fusilli|lasagna|roti|tortilla|capati|soba|nasi impit|adunan|kulit popia/.test(n)) && n !== 'asam jawa');
  const lain = N.filter(n => /susu|yogurt|krim|buttermilk|mentega$/.test(n) && !/^(keju|aiskrim)/.test(n) && K(n) === 'T'), doh = [...N.filter(n => K(n) === 'K' && !cari(KERING, n) && !perasa.includes(n)), ...semuaKering.filter(langkau).map(a => a[0])];
  const penutup = [];
  if (doh.length) penutup.push(`Sukat ${senarai(doh.map(n => J[n]))}.${doh.some(n => /^(roti|tortilla|capati|kulit popia)/.test(n)) ? ' Biar bertutup supaya tidak kering.' : ''}`);
  if (J['asam jawa']) penutup.push(`${besar(J['asam jawa'])}: ramas dengan 3 sudu besar air suam dan tapis. Buang biji dan hampas.`);
  const basah = perasa.filter(n => K(n) === 'O' || /santan|air kelapa|air soda/.test(n)), tepung = perasa.filter(n => !basah.includes(n));
  const wBasah = basah.length ? [`Sukat ${senarai(basah.map(n => J[n]))}. Letak dekat supaya senang dicapai.`] : [], wKering = tepung.length ? [`Sukat ${senarai(tepung.map(n => J[n]))} dalam mangkuk kecil berasingan.`] : [];
  if (lain.length) penutup.push(`Sukat ${senarai(lain.map(n => J[n]))}. Keluarkan dari peti sejuk bila hampir digunakan.`);
  const kump = a => a.length ? [a.join(' ')] : [], gab = (a, n) => { const o = []; for (let i = 0; i < a.length; i += n) o.push(a.slice(i, i + n).join(' ')); return o; };

  /* 5. Masak: ayat asal dengan petua */
  const guna = new Set(), minyak = ['minyak', 'minyak zaitun', 'minyak bijan', 'mentega'].find(n => N.includes(n)), nKuali = asal.filter(x => KUALI.test(x)).length, kongsi = nKuali > 1 || ada(/(separuh|baki|sapu|sedikit|renjis) minyak|(gaul|lumur|campur|kisar)[^.]*minyak|uli semua/);
  const akhirPanas = asal.reduce((a, x, i) => (PANAS.test(x) && (!AKHIR.test(x) || /^(potong|hiris)[^.]*(tumis|goreng|rebus)/i.test(x))) || (/^hancurkan/i.test(x) || /^(masukkan|tuang telur)/i.test(x) && PROT.test(x) || /^(masukkan|hancurkan|tuang) (telur|tiram|kerang|lala|kupang|ketam)/i.test(x)) && !/semula|rebus/i.test(x) ? i : a, -1);
  let kuali = false, oven = false, af = false, kukus = false, grill = false;
  const iOven = asal.findIndex(x => /°c/i.test(x) && /bakar|panggang|oven/i.test(x) && !/air fryer/i.test(x));
  const tanda = panas ? [...new Set(N.map(n => TANDA.find(([x]) => x.test(n))).filter(Boolean))].filter(([, k]) => !(k === 'telur' && (rebusTelur || !/telur|omelet|sarapan/i.test(r.nama + r.kat)))).filter((a, i, t) => t.findIndex(b => b[1] === a[1]) === i).slice(0, 2) : [];
  const tunggu = [...tanda];
  // Bahan yang resepi asal anggap sudah siap direbus atau dicelur.
  const pastaAda = N.find(n => new RegExp(PASTI).test(n));
  if (pastaAda && new RegExp(PASTI + '( wholemeal)? (rebus|celur|masak|yang)').test(s) && !new RegExp('rebus[^.]*' + PASTI).test(s)) { guna.add('pasta'); masak.push(`Rebus ${J[pastaAda]} dalam air mendidih yang banyak ikut masa pada paket (biasanya 8 hingga 11 minit). Toskan dan ketepikan.`); }
  if (J.telur && ada(/telur rebus/) && !ada(/rebus telur/)) { guna.add('telur'); masak.push(`Rebus ${J.telur} 10 minit selepas air mendidih. Rendam dalam air sejuk 5 minit dan kupas.`); }
  const celur = s.match(/(sawi|bayam|kangkung|kailan|brokoli|taugeh|kobis|buncis|sayur) celur/);
  if (celur && !ada(/celur (sawi|bayam|kangkung|kailan|brokoli|taugeh|kobis|buncis|sayur)/)) masak.push(`Celur ${celur[1]} dalam air mendidih 1 hingga 2 minit, kemudian toskan.`);
  asal.forEach((x, i) => {
    const l = x.toLowerCase();
    if (iOven >= 0 && !oven && i >= iOven - 1) { oven = true; const t = asal[iOven].match(/(\d+)°C/); masak.push(`Panaskan oven pada ${t[1]}°C selama 10 hingga 15 minit. Alas loyang dengan kertas pembakar atau sapu nipis minyak.`); }
    if (!kuali && KUALI.test(x) && !/^(naikkan api)/i.test(x)) { kuali = true; masak.push(minyak && !/tanpa minyak|santan/.test(l) ? kongsi ? 'Panaskan kuali atas api sederhana 1 minit. Masukkan sebahagian ' + (minyak === 'mentega' ? 'mentega' : 'minyak') + ' yang disukat dan ratakan.' : `Panaskan kuali atas api sederhana 1 minit. Masukkan ${J[minyak]} dan ratakan.` : 'Panaskan kuali tidak melekat atas api sederhana 1 minit. Minyak tidak perlu ditambah.'); }
    if (!af && /air fryer/.test(l) && /°c/.test(l)) { af = true; masak.push(`Panaskan air fryer pada ${x.match(/(\d+)°C/)?.[1] || 180}°C selama 3 minit. Lap bakulnya supaya bersih dan kering.`); }
    if (!kukus && /kukus/.test(l) && MINIT.test(l)) { kukus = true; masak.push('Isi pengukus dengan air suku penuh dan didihkan. Balut penutup dengan kain bersih supaya air tidak menitis.'); }
    if (!grill && /^grill|panggang \d|setiap (sebelah|belah)/.test(l) && !kuali) { grill = true; masak.push('Panaskan pemanggang atau kuali leper atas api sederhana 3 minit. Sapu nipis minyak jika perlu.'); }
    const p = petua(x, r), y = p && !guna.has(p[0]) ? (guna.add(p[0]), `${x} ${p[1]}`) : x;
    let t = y;
    if (tunggu.length && /(dan|,) (carik|hiris|suir|cincang|potong)|^carik/.test(l) && PANAS.test(x)) { const c = tunggu.findIndex(([, k]) => k !== 'cincang' && l.includes(k)); if (c >= 0) { const a = tunggu.splice(c, 1)[0]; t = `${y} ${a[2].replace(/^Semak [^:]+: /, 'Semak dahulu: ')}`; } }
    masak.push(t);
    if (i === akhirPanas) tunggu.splice(0).forEach(a => masak.push(a[2]));
  });

  /* 6. Hidang dan simpan */
  const rangup = /^(biskut (cornflakes|roti|kismis)|choc chip mini|butter cookies|cornflakes|salted (egg|caramel) corn|rempeyek|kerepek popia|popia simpul)/i.test(r.nama);
  const orang = Math.max(1, Math.round(r.orang * g)), sejuk = !r.kol?.includes('beku') && (!panas || cara === 'mentah' || r.kat === 'salad' || (['airfryer', 'grill'].includes(cara) && ['snek', 'sarapan'].includes(r.kat) ? /sejuk/i.test(asal.slice(akhirPanas).join(' ')) : ada(/sejukkan|bekukan|bilas sejuk|hidang sejuk|air sejuk/)) || (r.kat !== 'nasi' && /kerabu|acar|jelatah|salad/i.test(r.nama)) || (r.kat === 'nasi' && /kerabu/i.test(r.nama))), akhir = asal.at(-1).toLowerCase(), berkuah = !J.beras && ada(/liter air|[2-9]\d\d ml air|santan/), kanji = N.some(n => /^(nasi|beras|bihun|mi |suun|kuetiau|spageti|makaroni|udon|soba|oat|roti|tortilla|lasagna|penne|fusilli)/.test(n)), masin = !['minuman', 'snek'].includes(r.kat) && !ada(/(^|\. )uli /) && N.includes('garam');
  if (masin && ['kuah', 'rebus', 'tumis'].includes(cara) && panas) tamat.push(`Rasa sebelum dihidang. ${berkuah ? 'Jika kuah terlalu pekat, tambah sedikit air panas. ' : cara === 'tumis' && !sejuk ? 'Jika terlalu kering, renjis sedikit air panas. ' : ''}Tambah garam secubit demi secubit sahaja jika perlu.`);
  if (r.kat !== 'sos') tamat.push(`Bahagikan kepada ${orang} hidangan sama banyak${r.kal ? `, lebih kurang ${r.kal} kcal setiap satu` : ''}.`);
  if (!/hidang|minum|makan/.test(akhir) && r.kat !== 'sos') tamat.push(rangup ? 'Biar sejuk sepenuhnya supaya rangup, kemudian hidang.' : r.kat === 'lauk' && !sejuk ? kanji ? 'Hidang semasa masih panas.' : 'Hidang semasa panas dengan nasi sukuan dan sayur separuh pinggan.' : r.kat === 'minuman' ? (ada(/sejukkan|ais/) ? 'Hidang sejuk tanpa gula tambahan.' : ada(/panas|rebus|didih|suam/) ? 'Hidang semasa suam.' : 'Minum segera semasa masih segar.') : sejuk ? 'Hidang segera, atau sejukkan dalam peti sejuk dahulu jika suka.' : r.kat === 'snek' && ['oven', 'steam'].includes(cara) ? 'Biar suam 10 minit supaya lebih pejal, kemudian hidang.' : 'Hidang semasa masih panas.');
  if (!ada(/simpan \d+ (hari|bulan|minggu|jam)|habiskan|segera/)) tamat.push(rangup ? 'Simpan dalam bekas kedap udara pada suhu bilik dan habiskan dalam 1 minggu.' : ada(/bekukan (\d|hingga|semalaman)/) && r.kat === 'snek' ? 'Simpan baki dalam bahagian sejuk beku dan habiskan dalam 1 minggu.' : r.kat === 'snek' && sejuk && r.orang >= 8 && !J.santan ? 'Simpan baki dalam bekas tertutup di peti sejuk dan habiskan dalam 3 hari.' : r.kat === 'minuman' ? 'Simpan baki dalam botol tertutup di peti sejuk dan habiskan dalam 1 hari.' : r.kol?.includes('sushi') ? 'Simpan baki dalam peti sejuk dalam masa 1 jam dan makan dalam 1 hari. Buang jika dibiarkan lama di luar.' : N.some(n => /^(nasi|beras)/.test(n)) ? 'Simpan baki dalam peti sejuk dalam masa 1 jam. Makan dalam 1 hari dan panaskan hingga berasap.' : sejuk ? 'Simpan baki dalam bekas tertutup di peti sejuk dan habiskan dalam 1 hari.' : r.kat === 'snek' ? 'Simpan baki dalam bekas tertutup di peti sejuk. Habiskan dalam 2 hari dan panaskan sebelum makan.' : 'Simpan baki dalam bekas tertutup di peti sejuk dalam masa 2 jam. Habiskan dalam 2 hari dan panaskan hingga berasap.');

  // Ayat hidang dan simpan yang asal kekal paling akhir, selepas rasa dan bahagi.
  let ekor = masak.length; while (ekor && /^(hidang|simpan|habiskan|minum|makan|hadkan)\b/i.test(masak[ekor - 1])) ekor--;
  const hujung = masak.splice(ekor), iHidang = tamat.findIndex(x => /^(Hidang|Minum|Simpan|Biar)/.test(x));
  tamat.splice(iHidang < 0 ? tamat.length : iHidang, 0, ...hujung);

  /* 7. Cukupkan sekurang-kurangnya 10: mula dengan kumpulan, pecahkan jika masih kurang */
  const bina = n => [...sedia, ...kering, ...gab(arom, n), ...gab(sayur, n), ...(n > 2 ? kump([...wKering, ...wBasah]) : [...wKering, ...wBasah]), ...keutamaan, ...penutup, ...masak, ...tamat];
  let l = bina(3);
  for (const n of [2, 1]) if (l.length < MIN) l = bina(n);
  const isi = [tangan, `Sediakan ${r.kat === 'minuman' ? 'gelas' : 'pinggan'} untuk ${orang} orang. Pastikan bersih dan kering.`, 'Semak tarikh luput dan bau bahan. Buang jika sudah rosak.', 'Kemas dan basuh alat yang sudah digunakan sebelum makan.'];
  if (l.length < MIN) l.unshift(isi[0]);
  if (l.length < MIN) l.splice(2, 0, isi[2]);
  if (l.length < MIN) l.splice(l.length - tamat.length, 0, isi[1]);
  if (l.length < MIN) l.push(isi[3]);
  if (nota.length) l[l.length - 1] += ` Nota: ${nota.join(' ')}`;
  return l;
}

/** Cara perap dan masak untuk satu perapan. berat dalam gram. */
export function perinciPerap(p, berat = 500) {
  const g = berat / 500, k = p.jenis, N = p.bahan.map(b => b[0]), J = n => bahanTeks(p.bahan.find(b => b[0] === n), g), segar = N.filter(n => sediaAromatik(n, 'x', '', true, { nama: '', kat: '' })), lain = N.filter(n => !segar.includes(n)), lama = p.maks > 30;
  const NAMA = { ayam: 'ayam', daging: 'daging', ikan: 'ikan', seafood: 'seafood' }[k] || 'protein', MASAK = {
    grill: 'Grill: panaskan pemanggang 3 minit, kemudian masak dengan api sederhana dan balikkan bila bawahnya perang.', bakar: 'Bakar: guna bara atau api sederhana. Balikkan selalu supaya perapan tidak hangus.', oven: 'Oven: panaskan pada 200°C, susun selapis atas loyang beralas dan bakar hingga masak.',
    airfryer: 'Air fryer: panaskan pada 180 hingga 190°C, susun selapis dan balikkan sekali.', tumis: 'Tumis: panaskan sedikit minyak dalam kuali, masukkan selapis dan kacau hingga masak.', steam: 'Kukus: letak dalam pinggan tahan panas dan kukus selepas air mendidih.', goreng: 'Goreng: guna sedikit minyak dengan api sederhana dan balikkan sekali.', kuah: 'Berkuah: masukkan ke dalam periuk, tambah sedikit air dan reneh hingga masak.', rebus: 'Rebus: masukkan ke dalam air mendidih dan reneh hingga masak.' };
  return [
    'Basuh tangan. Sediakan mangkuk besar atau beg makanan berzip, pisau, papan pemotong dan pengisar.',
    `Sediakan ${berat >= 1000 ? `${berat / 1000} kg` : `${berat} g`} ${NAMA}. ${k === 'seafood' ? 'Kupas udang atau bersihkan sotong, kemudian toskan.' : k === 'ikan' ? 'Buang sisik dan isi perut, kemudian bilas.' : 'Buang lemak berlebihan dan potong ikut saiz hidangan.'}`,
    `Lap ${NAMA} hingga kering dengan tisu dapur supaya perapan melekat.${k === 'seafood' ? '' : ' Kelar sedikit bahagian yang tebal.'}`,
    segar.length ? `Bersihkan ${senarai(segar.map(J))}. Kupas dan potong kecil yang perlu.` : 'Semak semua bahan perapan dan tarikh luputnya.',
    segar.length ? 'Kisar atau tumbuk bahan segar tadi hingga halus. Tambah 1 hingga 2 sudu besar air jika terlalu kering.' : 'Pastikan mangkuk kering supaya perapan tidak jadi cair.',
    `${lain.length ? `Masukkan ${senarai(lain.map(J))}` : 'Satukan bahan kisar dalam mangkuk'}${lain.length && segar.length ? ' bersama bahan kisar' : ''}. Kacau hingga sebati.`,
    `Masukkan ${NAMA} dan gaul hingga semua bahagian disaluti. Lumur hingga ke celah kelar.`,
    `Tutup rapat dan perap dalam peti sejuk ${lama ? '2 hingga 24 jam. Balikkan sekali supaya rata' : `${p.min} hingga ${p.maks} minit sahaja supaya isi tidak lembik`}.`,
    `Keluarkan ${NAMA} dan titiskan lebihan perapan supaya tidak cepat hangus. Basuh tangan dan alat yang kena bahan mentah.`,
    ...p.cara.map(c => MASAK[c]).filter(Boolean),
    { ayam: TANDA[0][2], daging: TANDA[3][2], ikan: TANDA[7][2] }[k] || 'Semak warna: udang mesti merah jambu penuh dan sotong putih pekat, tidak lagi lut sinar.',
    'Buang baki perapan mentah. Jika mahu dijadikan sos, didihkan sekurang-kurangnya 5 minit dahulu.'
  ];
}

export const LANGKAH_SALAD = ['Basuh tangan dan sediakan mangkuk besar, pisau dan papan pemotong.', 'Masak protein dahulu jika masih mentah, hingga masak penuh.', 'Biar protein suam 5 minit, kemudian hiris atau carik.', 'Basuh sayur daun 2 hingga 3 kali hingga tiada pasir.', 'Toskan dan lap sayur hingga kering supaya sos melekat.', 'Potong sayur dan buah sebesar sekali suap.', 'Campur semua bahan sos dalam mangkuk kecil hingga sebati.', 'Susun sayur daun di bawah, kemudian sayur lain dan protein di atas.', 'Tuang sos sejurus sebelum makan dan gaul dari bawah ke atas.', 'Simpan baki tanpa sos dalam peti sejuk dan habiskan dalam 1 hari.'].join('\n');
