// Bahan: nama|unit|gram seunit|kcal per 100 g|protein per 100 g|RM sekg|kumpulan|tanda
// Kumpulan: A ayam dan daging, I ikan dan seafood, T telur, tauhu dan tenusu, S sayur, B buah, R rempah dan herba, K barang kering, O sos dan minyak.
// Tanda: alahan (telur susu kacang gluten soya udang ikan bijan), ! = semak logo halal, Ca kalsium, Fe zat besi, Om omega-3, Sr serat.
// Nilai pemakanan dan harga ialah anggaran umum.
const TEKS = `
ubi bit|g|1|43|1.6|10|S|Sr
sawi putih|g|1|16|1.2|6|S|
rumpai laut kering|keping|2.5|300|35|400|S|
dada ayam|g|1|120|23|18|A|
ayam potong|g|1|130|14|11|A|
paha ayam|g|1|160|19|14|A|
kepak ayam|g|1|200|18|15|A|
ayam cincang|g|1|150|20|20|A|
daging lembu|g|1|165|21|38|A|Fe
daging cincang|g|1|190|20|36|A|Fe
tulang lembu|g|1|90|9|18|A|
steak lembu|g|1|180|22|65|A|Fe
daging kambing|g|1|180|20|48|A|Fe
daging salai|g|1|190|28|60|A|Fe !
siakap|g|1|60|12|28|I|ikan
ikan kembung|g|1|90|13|18|I|ikan Om
ikan tenggiri|g|1|125|21|38|I|ikan Om
ikan pari|g|1|90|20|24|I|ikan
ikan patin|g|1|120|16|18|I|ikan
ikan merah|g|1|100|20|38|I|ikan
isi ikan putih|g|1|90|19|32|I|ikan
salmon|g|1|200|20|80|I|ikan Om
tuna segar|g|1|115|24|38|I|ikan Om
tuna tin|g|1|110|24|40|I|ikan Om
sardin tin|g|1|150|16|22|I|ikan Om Ca
ikan masin|g|1|190|35|60|I|ikan
ikan bilis|g|1|250|50|55|I|ikan Ca
udang|g|1|90|20|40|I|udang
udang kering|g|1|250|55|90|I|udang Ca
sotong|g|1|90|16|32|I|udang
kerang|g|1|25|4.5|14|I|udang Fe
lala|g|1|20|3.5|14|I|udang Fe
kupang|g|1|25|4|16|I|udang Fe Om
ketam|g|1|45|10|30|I|udang
telur|biji|55|143|12.6|9|T|telur
tauhu|g|1|75|8|8|T|soya Ca
tauhu lembut|g|1|55|5.5|9|T|soya Ca
tauhu pok|g|1|270|18|18|T|soya Ca
tempe|g|1|190|19|12|T|soya Ca Sr
yogurt|g|1|62|4.5|14|T|susu Ca !
susu rendah lemak|ml|1|45|3.4|8|T|susu Ca
keju parmesan|g|1|400|35|110|T|susu Ca !
keju feta|g|1|265|14|90|T|susu Ca !
keju cheddar|g|1|400|24|50|T|susu Ca !
buttermilk|ml|1|45|3.4|14|T|susu Ca !
kangkung|g|1|20|2.6|6|S|Fe Sr
bayam|g|1|23|2.9|7|S|Fe Sr
sawi|g|1|15|1.5|6|S|Ca Sr
kailan|g|1|26|2.8|9|S|Ca Sr
brokoli|g|1|34|2.8|12|S|Ca Sr
bunga kobis|g|1|25|1.9|9|S|Sr
kobis|g|1|25|1.3|4|S|Sr
kobis ungu|g|1|31|1.4|9|S|Sr
lobak merah|g|1|41|0.9|5|S|Sr
kacang panjang|g|1|45|2.8|8|S|Sr
kacang buncis|g|1|31|1.8|9|S|Sr
taugeh|g|1|30|3|4|S|Sr
terung|g|1|25|1|6|S|Sr
bendi|g|1|33|1.9|9|S|Sr
peria|g|1|17|1|8|S|Sr
timun|g|1|15|0.7|4|S|
tomato|g|1|18|0.9|6|S|Sr
tomato ceri|g|1|18|0.9|16|S|Sr
salad|g|1|15|1.4|14|S|Sr
lada benggala|g|1|28|1|15|S|Sr
cendawan|g|1|25|3|18|S|Sr
asparagus|g|1|20|2.2|45|S|Sr
pucuk ubi|g|1|60|5|7|S|Fe Sr
ulam campur|g|1|30|2.5|12|S|Sr
labu|g|1|30|1|5|S|Sr
lobak putih|g|1|18|0.6|5|S|Sr
ubi kentang|g|1|77|2|5|S|
ubi keledek|g|1|86|1.6|6|S|Sr
ubi kayu|g|1|160|1.4|5|S|
jagung|g|1|90|3.3|8|S|Sr
petai|g|1|140|8|45|S|Sr
sengkuang|g|1|38|0.7|5|S|Sr
kacang pis|g|1|80|5.4|14|S|Sr
nangka muda|g|1|50|2|8|S|Sr
bunga kantan|biji|30|30|1|30|R|
pisang|biji|100|89|1.1|7|B|
epal|biji|170|52|0.3|12|B|Sr
mangga|g|1|60|0.8|12|B|Sr
mangga muda|g|1|60|0.8|9|B|Sr
betik|g|1|43|0.5|6|B|Sr
betik muda|g|1|30|0.6|6|B|Sr
nanas|g|1|50|0.5|6|B|Sr
tembikai|g|1|30|0.6|4|B|
oren|biji|150|47|0.9|10|B|Sr
strawberi|g|1|32|0.7|35|B|Sr
buah naga|g|1|55|1.1|10|B|Sr
jambu batu|g|1|68|2.6|7|B|Sr
alpukat|biji|150|160|2|20|B|Sr
kurma|biji|8|280|2|25|B|Sr
kismis|sb|10|300|3|22|B|
limau nipis|biji|40|30|0.7|10|B|
limau kasturi|biji|12|30|0.7|10|B|
lemon|biji|80|29|1|14|B|
bawang merah|biji|12|72|2.5|9|R|
bawang putih|ulas|4|149|6|10|R|
bawang besar|biji|120|40|1.1|5|R|
daun bawang|batang|12|32|1.8|14|R|
halia|cm|6|80|1.8|14|R|
lengkuas|cm|8|70|1|10|R|
kunyit hidup|cm|5|80|2|14|R|
serai|batang|15|40|1|10|R|
cili merah|biji|12|40|1.9|16|R|
cili hijau|biji|12|40|2|14|R|
cili padi|biji|2|40|1.9|28|R|
cili kering|biji|1|300|11|32|R|
cili boh|sb|15|60|2|16|R|
daun limau purut|helai|1|50|1|40|R|
daun kunyit|helai|8|40|1|20|R|
daun kesum|tangkai|3|40|2|25|R|
daun kari|tangkai|3|100|6|30|R|
daun pandan|helai|8|20|1|15|R|
daun ketumbar|g|1|23|2|25|R|
daun selasih|g|1|23|3|40|R|
daun pudina|g|1|44|3|35|R|
daun sup|g|1|25|2|25|R|
daun pisang|helai|40|0|0|6|R|
rosemary|sk|1|300|5|120|R|
herba kering|sk|1|270|9|90|R|
serbuk kunyit|sk|3|330|9|25|R|
serbuk kari|sb|7|325|13|25|R|
serbuk cili|sk|3|300|12|25|R|
serbuk paprika|sk|3|280|14|60|R|
serbuk ketumbar|sb|6|300|12|22|R|
serbuk jintan|sk|3|375|18|35|R|
garam masala|sk|3|380|15|50|R|
serbuk kurma|sb|7|320|12|25|R|
lada hitam|sk|3|250|10|60|R|
lada putih|sk|3|300|10|60|R|
rempah sup|sb|7|300|10|30|R|
bunga lada|sk|2|300|10|120|R|
kulit kayu manis|batang|3|250|4|50|R|
bunga lawang|biji|1|330|17|70|R|
buah pelaga|biji|1|310|11|150|R|
garam|sk|6|0|0|2|R|
gula|sk|4|390|0|3|K|
gula melaka|sb|12|380|0|14|K|
madu|sb|20|305|0|45|O|
kicap manis|sb|16|230|3|10|O|soya gluten
kicap masin|sb|15|60|7|10|O|soya gluten
sos tiram|sb|18|110|2|12|O|udang gluten !
sos ikan|sb|16|40|5|12|O|ikan !
sos cili|sb|17|110|1|9|O|
sos tomato|sb|17|110|1|9|O|
sos BBQ|sb|17|170|1|20|O|!
sos Worcestershire|sb|17|80|0|50|O|ikan !
taucu|sb|16|190|12|10|O|soya gluten
gochujang|sb|18|230|5|35|O|soya gluten !
miso|sb|17|200|12|45|O|soya gluten !
belacan|sk|5|150|25|25|O|udang
tempoyak|sb|16|110|2|35|O|
asam jawa|sb|15|240|2|12|O|
asam keping|keping|3|200|1|30|R|
cuka epal|sb|15|20|0|18|O|
balsamic|sb|16|90|0|45|O|!
mustard|sb|15|70|4|30|O|!
mayonis rendah lemak|sb|15|270|1|16|O|telur
pesto|sb|15|450|5|70|O|susu kacang !
minyak|sb|13|884|0|8|O|
minyak zaitun|sb|13|884|0|45|O|
minyak bijan|sk|4.5|884|0|45|O|bijan
santan|ml|1|180|2|11|K|
beras|g|1|355|7|4.5|K|
beras basmati|g|1|350|8|9|K|
nasi|g|1|130|2.7|2|K|
oat|g|1|380|13|10|K|Sr gluten
tepung atta|g|1|340|13|6|K|gluten Sr
tepung beras|sb|9|360|6|6|K|
tepung jagung|sb|8|380|0|7|K|
tepung gandum|sb|9|360|10|3.5|K|gluten
serbuk roti|sb|7|390|13|12|K|gluten
roti wholemeal|keping|32|245|11|13|K|gluten Sr
roti pita|keping|60|265|9|22|K|gluten
tortilla|keping|45|300|8|28|K|gluten
capati|keping|50|290|9|14|K|gluten Sr
adunan tosei|g|1|165|4.5|8|K|
bihun|g|1|360|6|8|K|
mi kuning|g|1|140|5|5|K|gluten
soba|g|1|335|14|28|K|gluten
suun|g|1|340|0|16|K|
nasi impit|g|1|120|2.4|6|K|
quinoa|g|1|368|14|38|K|Sr
dal|g|1|350|24|7|K|Sr Fe
kacang kuda tin|g|1|120|7|14|K|Sr
kacang hijau|g|1|340|24|7|K|Sr Fe
edamame|g|1|120|12|18|S|soya Sr
kacang tanah|g|1|570|26|12|K|kacang
kacang badam|g|1|580|21|45|K|kacang Ca
kacang gajus|g|1|555|18|55|K|kacang
mentega kacang|sb|16|590|25|28|K|kacang
bijan|sk|3|570|18|25|K|bijan Ca
tahini|sb|15|595|17|60|K|bijan !
biji chia|sb|12|480|17|45|K|Sr Om Ca
kerisik|sb|12|600|6|30|K|
kelapa parut|g|1|350|3.3|12|K|
jagung popcorn|g|1|375|11|14|K|Sr
agar-agar|g|1|300|1|120|K|Sr
serbuk koko|sb|6|230|20|50|K|
kopi|sk|2|300|12|50|K|
teh hijau|sk|2|0|0|60|K|
teh|sk|2|0|0|25|K|
biji selasih|sk|4|60|2|60|K|Sr
barli|g|1|350|10|7|K|Sr
air soda|ml|1|0|0|4|K|
mentega|sk|5|720|1|40|T|susu
krim masakan rendah lemak|ml|1|130|3|22|T|susu !
puri tomato|sb|16|80|4|16|K|
tomato tin|g|1|25|1.2|13|K|
buah zaitun|g|1|120|1|50|K|
kuning telur masin|biji|18|320|14|60|T|telur
beras pulut|g|1|360|7|7|K|
air kelapa|ml|1|19|0.5|7|K|
asam boi|biji|6|200|1|45|K|
itik|g|1|210|18|26|A|
hati ayam|g|1|120|17|9|A|Fe
hati lembu|g|1|135|20|24|A|Fe
paru lembu|g|1|92|16|20|A|Fe
perut lembu|g|1|90|12|22|A|
ikan keli|g|1|105|16|12|I|ikan
ikan selar|g|1|105|20|16|I|ikan Om
ikan tongkol|g|1|115|23|16|I|ikan Om
ikan bawal|g|1|95|13|32|I|ikan
ikan kerapu|g|1|90|19|45|I|ikan
ikan jenahak|g|1|95|18|38|I|ikan
ikan tilapia|g|1|65|13|15|I|ikan
telur puyuh|biji|10|158|13|25|T|telur
telur masin|biji|60|185|13|18|T|telur
fucuk|g|1|440|45|35|K|soya Ca
rebung|g|1|27|2.6|9|S|Sr
belimbing buluh|g|1|30|0.6|10|S|
kacang merah tin|g|1|110|7|14|K|Sr Fe
spageti|g|1|355|12.5|9|K|gluten
spageti wholemeal|g|1|345|14|16|K|gluten Sr
fettuccine|g|1|360|13|14|K|gluten telur
makaroni|g|1|355|12.5|9|K|gluten
penne|g|1|355|12.5|11|K|gluten
penne wholemeal|g|1|345|14|17|K|gluten Sr
fusilli|g|1|355|12.5|11|K|gluten
lasagna|keping|18|355|12.5|22|K|gluten
kuetiau|g|1|115|2|5|K|
udon|g|1|110|3|12|K|gluten
mi shirataki|g|1|8|0.2|25|K|Sr
nasi perang|g|1|120|2.7|4|K|
roti burger wholemeal|keping|60|255|10|18|K|gluten Sr
kulit popia|keping|14|290|8|16|K|gluten
keju mozzarella|g|1|285|23|42|T|susu Ca !
keju kotej|g|1|90|11|45|T|susu Ca !
keju ricotta|g|1|150|10|48|T|susu Ca !
zukini|g|1|17|1.2|14|S|
kucai|g|1|30|3|14|S|
midin|g|1|30|3|18|S|Sr
petola|g|1|20|1|7|S|
kacang botol|g|1|40|4|12|S|Sr
daun kaduk|g|1|40|3|15|R|
budu|sb|16|60|8|12|O|ikan
cincalok|sb|16|60|9|18|O|udang
yis|sk|3|300|40|60|K|
serbuk penaik|sk|4|50|0|30|K|
tepung pulut|g|1|360|6|9|K|
tepung ubi|g|1|350|0|6|K|
tepung kek|g|1|360|8|6|K|gluten
tepung roti|g|1|360|12|7|K|gluten
pegaga|g|1|30|2|15|S|Sr
ulam raja|g|1|35|3|15|S|Sr Ca
ikan haruan|g|1|95|19|30|I|ikan
ikan baung|g|1|110|17|35|I|ikan
telur ikan|g|1|140|22|35|I|ikan Om
bola ikan|g|1|100|11|18|I|ikan !
kertas beras|keping|10|330|5|25|K|
bulgur|g|1|342|12|14|K|gluten Sr
susu pekat manis|sb|20|325|7.5|13|K|susu
roselle kering|g|1|0|0|60|K|
bunga telang|sk|1|0|0|150|K|
ikan cencaru|g|1|110|20|14|I|ikan Om
stik ketam|g|1|95|8|18|I|ikan telur gluten !
telur itik|biji|70|185|13|12|T|telur
sosej ayam|g|1|220|13|20|A|!
susu soya|ml|1|40|3|6|T|soya
keju krim rendah lemak|g|1|200|8|45|T|susu !
aiskrim vanila|g|1|200|3.5|20|T|susu telur !
kimchi|g|1|20|1|25|S|udang ikan !
keladi|g|1|110|1.5|8|S|Sr
laici tin|g|1|70|0.5|15|B|
pic tin|g|1|55|0.5|15|B|
koktel buah tin|g|1|60|0.4|12|B|
longan kering|g|1|280|5|60|B|
durian|g|1|147|1.5|30|B|
tembikai susu|g|1|34|0.8|7|B|
beri campur|g|1|50|1|35|B|Sr
serbuk kayu manis|sk|2.5|250|4|50|R|
teh bunga kekwa|sk|1|0|0|120|K|
matcha|sk|2|300|25|300|K|
sagu|g|1|350|0|7|K|
cincau|g|1|20|0|5|K|
bijirin Nestum|g|1|380|9|22|K|gluten Sr
emping jagung|g|1|370|7|25|K|gluten
mi segera|g|1|450|10|20|K|gluten !
serbuk Milo|sb|10|390|11|32|K|susu gluten
coklat masakan|g|1|530|6|40|K|susu soya !
sapuan hazelnut|sb|18|540|6|38|K|susu soya kacang !
marshmallow|g|1|320|2|50|K|!
biskut marie|g|1|430|7|12|K|susu gluten
kulit wantan|keping|8|290|9|15|K|gluten
roti paratha|keping|80|300|6|14|K|gluten
kaya|sb|18|280|3|18|O|telur
sirap ros|sb|20|270|0|8|O|
sos plum|sb|18|180|0|25|O|
`;
export const KUMPULAN = { A: 'Ayam dan daging', I: 'Ikan dan seafood', T: 'Telur, tauhu dan tenusu', S: 'Sayur', B: 'Buah', R: 'Rempah dan herba', K: 'Barang kering', O: 'Sos dan minyak', L: 'Lain-lain' };
export const UNIT = { sb: 'sudu besar', sk: 'sudu kecil' };
export const BAHAN = Object.fromEntries(TEKS.trim().split('\n').map(b => {
  const [nama, unit, g, kal, prot, rm, kump, tanda] = b.split('|');
  return [nama, { nama, unit, g: +g, kal: +kal, prot: +prot, rm: +rm, kump, tanda: tanda ? tanda.split(' ') : [] }];
}));
