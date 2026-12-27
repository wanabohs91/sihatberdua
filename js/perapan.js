// 150 perapan untuk 500 g. nama;rasa;cara masak;bahan
// Masa: ayam dan daging 2 hingga 24 jam, ikan dan seafood 15 hingga 30 minit, dan 30 minit sahaja jika ada nanas.
const TEKS = `
#ayam
Madu lada hitam;manis pedas;oven airfryer grill;madu 2,lada hitam 1.5,kicap masin 1.5,bawang putih 3
Kunyit;berempah;airfryer tumis;serbuk kunyit 1.5,garam 0.75,bawang putih 2,minyak 0.5
Berempah;berempah;airfryer oven;serai 2,halia 2,bawang merah 4,serbuk kunyit 1,serbuk ketumbar 1,serbuk cili 1,garam 0.75
Percik;berempah manis;bakar grill;santan 80,cili kering 5,bawang merah 4,halia 1,gula melaka 0.5,asam jawa 0.5,garam 0.5
Tandoori;berempah pedas;oven grill;yogurt 120,garam masala 1.5,serbuk cili 1,serbuk kunyit 0.5,lemon 0.5,bawang putih 3,garam 0.5
Lemon herba;masam herba;oven grill;lemon 1,herba kering 1.5,minyak zaitun 1.5,bawang putih 4,garam 0.5
Madu mustard;manis masam;oven airfryer;madu 1.5,mustard 1.5,bawang putih 2,lada hitam 0.5,garam 0.25
Gochujang;pedas manis;tumis oven;gochujang 2,kicap masin 1,madu 1,bawang putih 3,minyak bijan 1
Teriyaki halal;manis;tumis grill;kicap masin 2.5,madu 1.5,halia 2,bawang putih 2,minyak bijan 0.5
Shawarma;berempah masam;oven grill;yogurt 100,serbuk jintan 1.5,serbuk paprika 1,serbuk kunyit 0.5,lemon 0.5,bawang putih 3,garam 0.5
Satay;berempah manis;grill bakar;serai 2,bawang merah 4,serbuk kunyit 1,serbuk ketumbar 1,serbuk jintan 0.5,gula melaka 1,garam 0.5
Pandan;herba manis;airfryer oven;daun pandan 4,serai 1,bawang putih 3,kicap masin 1,madu 0.5,serbuk ketumbar 0.5
Buttermilk;masam;airfryer oven;buttermilk 150,serbuk paprika 1,bawang putih 2,lada hitam 0.5,garam 0.75
Peri-peri;pedas masam;grill oven;cili merah 4,cili padi 4,lemon 1,serbuk paprika 1,bawang putih 4,minyak zaitun 1,garam 0.75
BBQ;manis;grill oven;sos BBQ 3,serbuk paprika 1,bawang putih 2,cuka epal 0.5
Taliwang;pedas;bakar grill;cili merah 4,cili padi 4,bawang merah 4,belacan 1,gula melaka 0.5,limau nipis 0.5,garam 0.5
Kam heong;berempah pedas;tumis;udang kering 10,daun kari 3,cili padi 3,serbuk kari 0.5,sos tiram 1.5,bawang putih 3
Halia bijan;herba;steam tumis;halia 4,minyak bijan 2,kicap masin 1.5,bijan 1,bawang putih 2
Thai basil;herba pedas;tumis;daun selasih 15,cili padi 4,bawang putih 4,sos ikan 1,sos tiram 1
Lemongrass Vietnam;herba manis;grill airfryer;serai 3,sos ikan 1.5,madu 1,bawang putih 3,bawang merah 2,limau nipis 0.5
Jamaican jerk;pedas berempah;grill oven;cili padi 4,daun bawang 3,herba kering 1.5,kulit kayu manis 0.5,limau nipis 1,kicap masin 1,gula melaka 0.5,lada hitam 0.5
Rosemary bawang putih;herba;oven grill;rosemary 2,bawang putih 5,minyak zaitun 1.5,lemon 0.5,garam 0.75
Sambal hijau;pedas;bakar airfryer;cili hijau 6,bawang merah 4,bawang putih 2,limau nipis 0.5,minyak 1,garam 0.75
Kurma;berempah;kuah oven;serbuk kurma 2,yogurt 80,halia 2,bawang putih 3,garam 0.5
Asam madu;masam manis;oven airfryer;asam jawa 1.5,madu 1.5,cili boh 0.5,bawang putih 2,garam 0.5
Limau purut serai;herba;grill airfryer;daun limau purut 5,serai 2,bawang putih 3,garam 0.75,minyak 0.5
Yogurt pudina;herba;oven grill;yogurt 100,daun pudina 8,bawang putih 2,serbuk jintan 0.5,garam 0.75
Kicap bawang putih;manis;airfryer tumis;kicap masin 1.5,bawang putih 5,madu 0.5,lada putih 0.25
Oren rosemary;masam herba;oven;oren 0.5,rosemary 1,bawang putih 3,minyak zaitun 0.5,garam 0.75
Harissa;pedas berempah;oven grill;cili boh 1.5,serbuk jintan 0.5,serbuk ketumbar 0.5,bawang putih 3,minyak zaitun 0.5,garam 0.5
Tikka;berempah;oven airfryer;yogurt 90,serbuk paprika 1,garam masala 1,halia 1,bawang putih 3,garam 0.75
Kari daun kari;berempah;airfryer oven;serbuk kari 1.5,daun kari 3,yogurt 60,garam 0.5
Hariyali;herba pedas;grill oven;daun ketumbar 15,daun pudina 8,cili hijau 3,yogurt 70,halia 1,garam 0.75
Ketumbar lada putih Thai;herba;grill;daun ketumbar 12,bawang putih 5,lada putih 0.75,sos ikan 1,minyak 0.5
Sambal kicap;pedas manis;grill airfryer;cili boh 1,kicap manis 1,bawang putih 3,limau kasturi 2
Cuka epal paprika;masam;oven grill;cuka epal 1.5,serbuk paprika 1,bawang putih 3,herba kering 0.5,garam 0.75
Selasih lemon;herba masam;grill oven;daun selasih 12,lemon 0.5,bawang putih 3,minyak zaitun 0.5,garam 0.75
Bunga kantan asam;masam;kuah grill;bunga kantan 0.5,asam jawa 0.75,cili merah 3,bawang merah 4,garam 0.75
#ikan
Kunyit garam;berempah;airfryer tumis;serbuk kunyit 1.5,garam 1,limau kasturi 1
Asam jawa;masam;bakar grill;asam jawa 1.5,serbuk kunyit 0.5,garam 0.75,cili boh 0.5
Percik;berempah manis;bakar grill;santan 60,cili kering 4,bawang merah 3,gula melaka 0.5,asam jawa 0.5,garam 0.5
Lemon dill;masam herba;oven steam;lemon 0.75,herba kering 1,minyak zaitun 1,bawang putih 2,garam 0.5
Miso halal;manis;oven grill;miso 2,madu 0.5,halia 1,kicap masin 0.5
Sambal bakar;pedas;bakar grill;cili boh 2,bawang merah 3,belacan 1,limau kasturi 2,minyak 0.5,garam 0.25
Kicap halia;herba;steam oven;kicap masin 2,halia 3,minyak bijan 1,bawang putih 2
Cajun;berempah pedas;grill airfryer;serbuk paprika 2,serbuk cili 0.5,herba kering 1,lada hitam 0.5,minyak zaitun 1,garam 0.5
Kari;berempah;airfryer bakar;serbuk kari 1.5,yogurt 40,bawang putih 2,garam 0.5
Limau ketumbar;masam herba;grill oven;limau nipis 1,daun ketumbar 15,bawang putih 3,minyak zaitun 1,garam 0.5
Pesto;herba;oven grill;pesto 2.5,lemon 0.5
Madu lemon;manis masam;oven airfryer;madu 1,lemon 0.75,bawang putih 2,garam 0.5
Tandoori;berempah pedas;oven grill;yogurt 80,garam masala 1,serbuk cili 0.75,serbuk kunyit 0.5,lemon 0.25,garam 0.5
Serai cili;herba pedas;bakar airfryer;serai 2,cili merah 3,bawang putih 3,kicap masin 0.5,minyak 0.5,garam 0.5
Sos ikan Thai;masam pedas;steam grill;sos ikan 1.5,limau nipis 1,cili padi 3,bawang putih 3,gula 1
Paprika asap;berempah;grill oven;serbuk paprika 2,minyak zaitun 1,bawang putih 2,garam 0.5,lemon 0.25
Air asam;masam pedas;bakar grill;asam jawa 1.5,cili padi 3,bawang merah 3,gula 1,garam 0.5
Taucu;berempah;steam tumis;taucu 1.5,halia 2,bawang putih 2,cili hijau 1,minyak bijan 0.5
Bijan Korea;pedas manis;oven tumis;gochujang 1,minyak bijan 1.5,kicap masin 1,madu 0.5,bijan 1
Mustard dill;masam herba;oven grill;mustard 1.5,herba kering 1,yogurt 40,lemon 0.25,garam 0.25
Tempoyak;masam pedas;bakar steam;tempoyak 2,cili padi 4,kunyit hidup 2,garam 0.5
Lada hitam;pedas;grill airfryer;lada hitam 1.5,kicap masin 1,bawang putih 2,minyak 0.5
Chermoula;herba berempah;grill oven;daun ketumbar 15,daun sup 10,serbuk jintan 1,serbuk paprika 1,lemon 0.75,minyak zaitun 1.5,bawang putih 3,garam 0.5
Pepes;herba pedas;steam bakar;cili merah 3,bawang merah 4,kunyit hidup 2,daun selasih 10,tomato 40,garam 0.5
Oren halia;manis masam;oven steam;oren 0.5,halia 2,kicap masin 1,madu 0.5
Serai kunyit daun pisang;herba;grill oven;serai 2,kunyit hidup 2,bawang merah 4,garam 0.75
Cili boh asam;pedas masam;grill airfryer;cili boh 1.25,asam jawa 0.5,bawang putih 2,garam 0.5
Yogurt jintan;berempah;oven grill;yogurt 70,serbuk jintan 0.5,serbuk paprika 0.5,bawang putih 2,garam 0.5
Halia daun bawang;herba;steam;halia 3,daun bawang 3,kicap masin 0.75,minyak bijan 0.5
Pudina limau;herba masam;grill;daun pudina 8,limau nipis 1,bawang putih 2,minyak zaitun 0.5,garam 0.5
Ketumbar jintan;berempah;airfryer grill;serbuk ketumbar 1,serbuk jintan 0.5,serbuk kunyit 0.25,garam 0.5,minyak 0.5
Rosemary lemon;herba masam;oven;rosemary 1,lemon 0.5,bawang putih 2,minyak zaitun 0.5,garam 0.5
Selasih tomato;herba;oven;puri tomato 1.5,daun selasih 8,bawang putih 2,minyak zaitun 0.5,garam 0.5
Madu kicap bijan;manis;oven airfryer;madu 1,kicap masin 1,bijan 1,halia 1
Masala daun kari;berempah pedas;airfryer goreng;serbuk cili 1,serbuk kunyit 0.5,daun kari 3,limau nipis 0.5,garam 0.5
Tahini lemon;masam;oven;tahini 1,lemon 0.5,bawang putih 2,yogurt 40,garam 0.5
Bunga kantan kesum;herba masam;grill steam;bunga kantan 0.5,daun kesum 4,asam jawa 0.5,cili merah 2,garam 0.5
#seafood
Bawang putih;herba;tumis grill;bawang putih 6,minyak zaitun 1.5,lada hitam 0.5,garam 0.5
Madu cili;manis pedas;grill airfryer;madu 1.5,cili boh 1,kicap masin 0.5,bawang putih 2
Butter lemon;masam;tumis oven;mentega 3,lemon 0.5,bawang putih 3,daun sup 5,garam 0.5
Kunyit;berempah;airfryer tumis;serbuk kunyit 1,garam 0.75,minyak 0.5
Sambal;pedas;tumis bakar;cili boh 2,bawang merah 3,belacan 0.5,asam jawa 0.5,gula 1
Thai limau;masam pedas;grill steam;limau nipis 1,sos ikan 1,cili padi 3,bawang putih 3,gula 1
Cajun;berempah pedas;grill airfryer;serbuk paprika 1.5,serbuk cili 0.5,herba kering 1,minyak zaitun 1,garam 0.5
Lada hitam;pedas;tumis grill;lada hitam 1.5,sos tiram 1,bawang putih 3,minyak 0.5
Kari;berempah;tumis airfryer;serbuk kari 1.5,daun kari 2,yogurt 30,garam 0.5
Serai;herba;grill steam;serai 3,bawang putih 3,kicap masin 0.5,minyak 0.5,garam 0.25
Halia bijan;herba;steam tumis;halia 3,minyak bijan 1.5,kicap masin 1,bijan 1
Gochujang;pedas manis;tumis grill;gochujang 1.5,madu 0.5,bawang putih 2,minyak bijan 1
Teriyaki halal;manis;grill tumis;kicap masin 1.5,madu 1,halia 1,bawang putih 1
Peri-peri;pedas masam;grill oven;cili merah 3,cili padi 3,lemon 0.5,serbuk paprika 1,bawang putih 3,minyak zaitun 1,garam 0.5
Pesto;herba;grill oven;pesto 2,lemon 0.25
Ketumbar limau;masam herba;grill tumis;daun ketumbar 15,limau nipis 1,bawang putih 2,minyak zaitun 1,garam 0.5
Percik;berempah manis;bakar grill;santan 60,cili kering 4,bawang merah 3,gula melaka 0.5,asam jawa 0.25,garam 0.5
Masala;berempah pedas;tumis grill;garam masala 1.5,serbuk cili 0.5,serbuk kunyit 0.5,yogurt 40,bawang putih 2,garam 0.5
Garam cili;pedas;airfryer tumis;garam 0.75,lada putih 0.5,cili padi 4,bawang putih 4,tepung jagung 1
Salted egg;berempah;airfryer tumis;kuning telur masin 2,mentega 1,daun kari 2,cili padi 2
Tom yam;masam pedas;grill tumis;serai 2,daun limau purut 4,cili boh 1,limau nipis 1,sos ikan 0.5
Asam pedas;masam pedas;tumis bakar;cili boh 1.5,asam jawa 1,bawang merah 3,daun kesum 3,garam 0.5
Mediterranean;herba masam;grill oven;minyak zaitun 1.5,lemon 0.5,herba kering 1,bawang putih 3,garam 0.5
Kam heong;berempah pedas;tumis;udang kering 8,daun kari 2,cili padi 3,serbuk kari 0.5,sos tiram 1
Nanas cili;manis pedas;grill bakar;nanas 60,cili merah 2,bawang putih 2,garam 0.5,minyak 0.5
Halia limau;masam;grill tumis;halia 2,limau nipis 0.5,bawang putih 2,garam 0.5
Paprika lemon;masam;grill airfryer;serbuk paprika 1,lemon 0.5,bawang putih 3,minyak zaitun 0.5,garam 0.5
Harissa yogurt;pedas berempah;grill;cili boh 1,yogurt 50,serbuk jintan 0.5,bawang putih 2,garam 0.5
Selasih cili;herba pedas;tumis grill;daun selasih 10,cili padi 3,bawang putih 3,sos ikan 0.75
Daun kari lada;pedas berempah;tumis airfryer;daun kari 3,lada hitam 0.75,bawang putih 2,garam 0.5,minyak 0.5
Asam jawa madu;masam manis;grill;asam jawa 0.75,madu 0.75,cili merah 2,garam 0.5
Pudina ketumbar;herba;grill;daun pudina 6,daun ketumbar 10,limau nipis 0.5,cili hijau 2,garam 0.5
Rosemary oren;herba masam;oven grill;rosemary 0.75,oren 0.25,bawang putih 3,minyak zaitun 0.5,garam 0.5
Miso bijan;manis;grill airfryer;miso 1,madu 0.5,minyak bijan 0.5,bijan 1
Taucu cili;pedas;tumis;taucu 1,cili merah 3,bawang putih 3,halia 1
Kunyit limau purut;herba;grill tumis;serbuk kunyit 0.5,daun limau purut 4,bawang putih 2,garam 0.5
Tomato bawang putih;herba;oven;puri tomato 1.5,bawang putih 4,herba kering 0.5,minyak zaitun 0.5,garam 0.5
#daging
Lada hitam;pedas;grill tumis;lada hitam 2,kicap masin 1.5,bawang putih 3,minyak 1
Bulgogi halal;manis;grill tumis;kicap masin 2.5,epal 0.25,madu 1,bawang putih 4,minyak bijan 1.5,daun bawang 2
Satay;berempah manis;grill bakar;serai 3,bawang merah 4,serbuk kunyit 1,serbuk ketumbar 1.5,serbuk jintan 0.5,gula melaka 1,garam 0.75
Dendeng;pedas manis;oven tumis;cili kering 8,bawang merah 4,bawang putih 3,gula melaka 1.5,asam jawa 0.5,garam 0.5
Kicap halia;herba;tumis steam;kicap masin 2,halia 4,minyak bijan 1,bawang putih 2
Rosemary;herba;oven grill;rosemary 2,bawang putih 5,minyak zaitun 1.5,lada hitam 1,garam 0.75
BBQ;manis;grill oven;sos BBQ 3,serbuk paprika 1,bawang putih 2,cuka epal 1
Kebab;berempah;grill oven;serbuk jintan 1.5,serbuk ketumbar 1,serbuk paprika 1,yogurt 60,bawang besar 0.5,garam 0.75
Serai Thai;herba pedas;grill tumis;serai 3,sos ikan 1.5,cili padi 3,bawang putih 3,gula 1
Chimichurri;herba masam;grill;daun sup 20,herba kering 1,bawang putih 4,cuka epal 1.5,minyak zaitun 2,serbuk cili 0.25,garam 0.5
Kopi lada;pedas;grill;kopi 1.5,lada hitam 1.5,serbuk paprika 1,gula melaka 0.5,garam 0.75
Kunyit;berempah;tumis airfryer;serbuk kunyit 1.5,garam 0.75,bawang putih 2,minyak 0.5
Kari;berempah;tumis kuah;serbuk kari 2,yogurt 60,bawang putih 3,garam 0.5
Rendang;berempah pedas;kuah oven;cili kering 6,bawang merah 5,serai 2,lengkuas 2,halia 2,kerisik 1,garam 0.75
Szechuan;pedas;tumis;bunga lada 1,cili boh 1.5,kicap masin 1.5,bawang putih 3,minyak bijan 1
Teriyaki halal;manis;grill tumis;kicap masin 2.5,madu 1.5,halia 2,bawang putih 2,minyak bijan 0.5
Mustard;masam;oven grill;mustard 2,madu 0.5,bawang putih 3,lada hitam 0.5,garam 0.25
Fajita;berempah masam;tumis grill;limau nipis 1,serbuk cili 1,serbuk jintan 1,serbuk paprika 1,bawang putih 3,minyak 1,garam 0.75
Bakar air asam;masam;grill bakar;asam jawa 1,serbuk kunyit 0.5,bawang merah 3,garam 0.75
Shawarma;berempah masam;oven grill;yogurt 80,serbuk jintan 1.5,serbuk paprika 1,kulit kayu manis 0.5,lemon 0.5,bawang putih 3,garam 0.75
Mongolian;manis;tumis;kicap masin 2,gula melaka 1.5,halia 2,bawang putih 3,tepung jagung 1
Paprik;pedas;tumis;cili boh 2,sos tiram 1,sos ikan 0.5,daun limau purut 3,bawang putih 3
Nanas;manis masam;grill tumis;nanas 80,kicap masin 1.5,bawang putih 2,lada hitam 0.5
Balsamic halal;masam manis;grill oven;balsamic 2,minyak zaitun 1,bawang putih 3,herba kering 1,garam 0.5
Kurma;berempah;kuah oven;serbuk kurma 2,yogurt 80,halia 2,bawang putih 3,garam 0.5
Limau purut lada;herba pedas;grill;daun limau purut 5,lada hitam 1,sos ikan 1,bawang putih 3
Yogurt garam masala;berempah;kuah oven;yogurt 100,garam masala 1,halia 2,bawang putih 3,garam 0.75
Betik muda bawang;herba;grill tumis;betik muda 40,bawang besar 0.5,lada hitam 0.75,garam 0.75
Harissa jintan;pedas berempah;grill oven;cili boh 1.5,serbuk jintan 1,lemon 0.5,minyak zaitun 0.5,garam 0.5
Oren halia;masam manis;tumis grill;oren 0.5,halia 2,kicap masin 1,madu 0.5
Bawang putih herba;herba;grill oven;bawang putih 5,herba kering 1.5,minyak zaitun 0.75,garam 0.75
Ketumbar jintan bakar;berempah;grill;serbuk ketumbar 1.5,serbuk jintan 0.75,asam jawa 0.5,garam 0.75,minyak 0.5
Miso halia;manis;grill tumis;miso 1.25,halia 2,madu 0.5,minyak bijan 0.5
Cili padi kicap;pedas;tumis;cili padi 5,kicap masin 1.25,bawang putih 4,limau kasturi 2
Pudina yogurt;herba;grill;daun pudina 8,yogurt 80,bawang putih 3,lemon 0.25,garam 0.75
Kayu manis pelaga;berempah;kuah oven;kulit kayu manis 1,buah pelaga 3,yogurt 60,bawang putih 3,garam 0.75
Tomato paprika;masam;kuah oven;puri tomato 2,serbuk paprika 1,cuka epal 0.5,bawang putih 3,garam 0.5
Tiram lada putih;manis;tumis;sos tiram 1,lada putih 0.5,halia 1,minyak bijan 0.5
`;
let jenis = '';
export const PERAPAN = TEKS.trim().split('\n').flatMap(b => {
  if (b[0] === '#') { jenis = b.slice(1); return []; }
  const [nama, rasa, cara, bahan] = b.split(';'), nanas = /nanas/.test(bahan), laut = jenis === 'ikan' || jenis === 'seafood';
  return [{ id: `${jenis}-${nama.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`, nama, jenis, rasa: rasa.split(' '), cara: cara.split(' '),
    bahan: bahan.split(',').map(x => { const i = x.lastIndexOf(' '); return [x.slice(0, i), +x.slice(i + 1)]; }),
    min: laut ? 15 : nanas ? 20 : 120, maks: laut || nanas ? 30 : 1440 }];
});
export const RASA = ['pedas', 'manis', 'masam', 'herba', 'berempah'];
