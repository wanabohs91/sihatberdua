// Data senaman. Setiap baris: nama | otot | tahap | tanda | arahan | kesilapan biasa | animasi
// Tahap: 1 mudah, 2 sederhana, 3 mahir. Tanda: S = tukar sebelah, L = ada lompatan, T = tahan (kira saat).

const BW = `
Squat|kaki|1||Kaki selebar bahu, tolak punggung ke belakang dan turun.|Lutut jatuh ke dalam atau tumit terangkat.|squat
Sumo squat|kaki|1||Buka kaki luas, jari kaki keluar, turun lurus.|Badan condong ke depan.
Jump squat|kaki|2|L|Turun squat, lompat, mendarat lembut.|Mendarat dengan lutut lurus.
Squat pulse|kaki|2||Kekal di bawah squat, naik turun sedikit.|Berdiri terlalu tinggi setiap kali.
Wall sit|kaki|1|T|Sandar pada dinding, lutut 90 darjah, tahan.|Tangan menekan peha.
Forward lunge|kaki|1||Langkah ke depan, turunkan lutut belakang, tolak balik.|Lutut depan bergoyang ke dalam.|lunge
Reverse lunge|kaki|1||Langkah ke belakang, turunkan lutut, kembali berdiri.|Langkah terlalu pendek.
Side lunge|kaki|1||Langkah ke sisi, bengkok sebelah lutut, sebelah lagi lurus.|Tumit terangkat.
Walking lunge|kaki|2||Lunge sambil berjalan ke depan.|Badan membongkok.
Split squat|kaki|2|S|Satu kaki depan, satu belakang, turun dan naik di tempat.|Berat terlalu ke depan.
Glute bridge|punggung|1||Baring, tapak kaki di lantai, angkat pinggul dan ketatkan punggung.|Menolak dengan pinggang, bukan punggung.|bridge
Single-leg glute bridge|punggung|2|S|Glute bridge dengan sebelah kaki diangkat.|Pinggul senget sebelah.
Donkey kick|punggung|1|S|Merangkak, tolak tumit ke arah siling.|Pinggang melentik.
Fire hydrant|punggung|1|S|Merangkak, buka lutut ke sisi.|Badan condong ke sebelah.
Calf raise|kaki|1||Berdiri, angkat tumit setinggi boleh, turun perlahan.|Turun terlalu laju.|calf
Curtsy lunge|punggung|2||Langkah silang ke belakang, turun seperti tunduk hormat.|Pinggul berpusing.
Bulgarian split squat|kaki|3|S|Kaki belakang di atas kerusi, turun dengan kaki depan.|Kaki depan terlalu dekat dengan kerusi.
Cossack squat|kaki|3||Kaki sangat luas, turun ke sebelah kaki, sebelah lagi lurus.|Tumit kaki yang bengkok terangkat.
Pistol squat|kaki|3|S|Squat dengan satu kaki, sebelah lagi lurus ke depan. Pegang tiang jika perlu.|Turun terlalu laju tanpa kawalan.
Step-up|kaki|1||Naik kerusi atau tangga yang kukuh, turun perlahan.|Menolak dengan kaki bawah.
Box squat|kaki|1||Squat hingga menyentuh kerusi, kemudian berdiri.|Menjatuhkan badan ke kerusi.
Sumo pulse|kaki|2||Kekal di bawah sumo squat, naik turun sedikit.|Lutut jatuh ke dalam.
Single-leg calf raise|kaki|2|S|Angkat tumit dengan sebelah kaki. Pegang dinding.|Badan bergoyang.
Hip thrust|punggung|2||Belakang atas pada sofa kukuh, angkat pinggul.|Leher mendongak.
Frog pump|punggung|1||Baring, rapatkan tapak kaki, lutut terbuka, angkat pinggul.|Gerakan terlalu laju.
Hamstring walkout|punggung|2||Dari glute bridge, langkah tumit ke luar dan masuk.|Pinggul jatuh.
Lunge pulse|kaki|2|S|Kekal di bawah lunge, naik turun sedikit.|Badan condong ke depan.
Jump lunge|kaki|3|L|Lunge, lompat dan tukar kaki di udara.|Lutut belakang menghentak lantai.
Broad jump|kaki|3|L|Lompat ke depan, mendarat dengan lutut bengkok.|Mendarat keras dengan tumit.
Push-up|dada|2||Badan lurus, turunkan dada, tolak naik.|Pinggul jatuh atau siku terlalu terbuka.|pushup
Knee push-up|dada|1||Lutut di lantai, badan lurus dari lutut ke kepala.|Punggung tinggi ke belakang.|kneepushup
Incline push-up|dada|1||Tangan di atas meja atau kerusi kukuh, buat push-up.|Badan tidak lurus.
Decline push-up|dada|3||Kaki di atas kerusi, tangan di lantai, buat push-up.|Pinggang melentik.
Wide push-up|dada|2||Tangan lebih luas dari bahu.|Bahu naik ke telinga.
Diamond push-up|lengan|3||Tangan rapat membentuk berlian di bawah dada.|Siku terbuka ke luar.
Pike push-up|bahu|2||Punggung tinggi, turunkan kepala ke lantai, tolak.|Belakang membongkok.
Tricep dip|lengan|1||Tangan di tepi kerusi kukuh, turunkan punggung, tolak naik.|Badan jauh dari kerusi.|dip
Shoulder tap|bahu|1||Posisi plank, sentuh bahu bertentangan bergilir-gilir.|Pinggul bergoyang.|shouldertap
Arm circle|bahu|1||Depakan tangan, buat bulatan kecil.|Bahu naik ke telinga.
Superman|belakang|1||Meniarap, angkat tangan dan kaki serentak.|Kepala mendongak terlalu tinggi.
Plank up-down|core|2||Dari plank siku ke plank tangan, kemudian turun semula.|Pinggul berpusing.
Archer push-up|dada|3||Tangan luas, turun ke sebelah, sebelah lagi lurus.|Badan berpusing.
Spiderman push-up|dada|3||Semasa turun, bawa lutut ke siku.|Pinggul jatuh.
Hindu push-up|dada|3||Dari punggung tinggi, luncur ke depan dan angkat dada.|Gerakan tergesa-gesa.
Staggered push-up|dada|2|S|Satu tangan ke depan, satu ke belakang.|Badan senget.
T push-up|dada|3||Push-up, kemudian pusing dan angkat satu tangan ke atas.|Pinggul jatuh semasa pusing.
Push-up tahan bawah|dada|2|T|Turun separuh push-up dan tahan.|Menahan nafas.
Wall push-up|dada|1||Tangan pada dinding, badan lurus, tolak.|Berdiri terlalu dekat.
Scapular push-up|belakang|1||Posisi plank, rapat dan buka tulang belikat tanpa bengkok siku.|Siku membengkok.
Reverse snow angel|belakang|1||Meniarap, gerakkan tangan dari pinggul ke atas kepala.|Tangan jatuh ke lantai.
Y-T-W raise|belakang|1||Meniarap, angkat tangan membentuk Y, T, kemudian W.|Mengangkat bahu ke telinga.
Squat lutut ke siku|seluruh|1||Squat dengan tangan di sisi kepala. Bangun, angkat satu lutut dan pusing siku bertentangan ke arahnya. Tukar belah.|Menarik kepala dengan tangan.
Lunge undur lutut tinggi|kaki|2|S|Langkah sebelah kaki ke belakang dan turun. Bangun, terus angkat lutut kaki itu ke depan.|Badan jatuh ke depan semasa bangun.
Inchworm push-up|seluruh|2||Bongkok, jalan tangan ke plank, buat satu push-up, jalan balik dan berdiri.|Pinggul jatuh semasa push-up.
Inchworm|core|2||Bongkok, jalan tangan ke plank, jalan balik dan berdiri.|Pinggul jatuh di posisi plank.
Plank|core|1|T|Siku di bawah bahu, badan lurus, ketatkan perut.|Pinggul jatuh atau terlalu tinggi.|plank
Side plank|core|2|ST|Baring sisi, angkat pinggul atas satu siku.|Pinggul jatuh.
Sit-up|core|1||Baring, lutut bengkok, naik hingga duduk.|Menarik leher dengan tangan.
Crunch|core|1||Baring, angkat bahu dari lantai, turun perlahan.|Menarik leher.|crunch
Bicycle crunch|core|2||Siku ke lutut bertentangan bergilir-gilir.|Terlalu laju tanpa pusingan badan.
Reverse crunch|core|1||Tarik lutut ke dada dan angkat pinggul sedikit.|Mengayun kaki.
Leg raise|core|2||Baring, angkat kaki lurus ke atas, turun perlahan.|Pinggang terangkat dari lantai.|legraise
Flutter kick|core|2||Kaki sedikit terangkat, gerak naik turun bergilir.|Pinggang terangkat.
Russian twist|core|2||Duduk condong ke belakang, pusing badan kiri kanan.|Hanya tangan yang bergerak.
Dead bug|core|1||Baring, turunkan tangan dan kaki bertentangan.|Pinggang terangkat.
Bird dog|core|1||Merangkak, luruskan tangan dan kaki bertentangan.|Pinggul berpusing.|birddog
Heel touch|core|1||Baring, sentuh tumit kiri dan kanan bergilir.|Leher tegang.
V-up|core|3||Angkat badan dan kaki serentak membentuk V.|Menghayun tangan terlalu kuat.
Hollow hold|core|3|T|Baring, angkat bahu dan kaki sedikit, tahan.|Pinggang terangkat dari lantai.
Side plank dip|core|3|S|Dari side plank, turun dan naikkan pinggul.|Bahu jatuh.
Plank reach|core|2||Posisi plank, hulur satu tangan ke depan bergilir.|Pinggul bergoyang.
Bear hold|core|2|T|Merangkak, angkat lutut sedikit dari lantai, tahan.|Belakang membongkok.
Toe touch|core|1||Baring, kaki ke atas, capai jari kaki.|Menarik leher.
Scissor kick|core|2||Kaki lurus, silang kiri dan kanan.|Pinggang terangkat.
Windshield wiper|core|3||Baring, kaki ke atas, turunkan ke kiri dan kanan.|Bahu terangkat.
Seated knee tuck|core|2||Duduk, tarik lutut ke dada dan hulur semula.|Belakang membongkok.
Boat hold|core|2|T|Duduk, angkat kaki, seimbang atas punggung, tahan.|Belakang membongkok.
Bird dog crunch|core|2|S|Bird dog, kemudian temukan siku dan lutut.|Hilang keseimbangan kerana terlalu laju.
Reverse plank|belakang|2|T|Duduk, tangan di belakang, angkat pinggul hingga lurus.|Pinggul jatuh.
Plank hip twist|core|2||Plank siku, pusing pinggul kiri dan kanan.|Bahu bergerak sekali.
Jumping jack|kardio|1|L|Lompat buka kaki sambil angkat tangan, kemudian tutup.|Mendarat dengan lutut lurus.|jack
Step jack|kardio|1||Seperti jumping jack tetapi melangkah, tanpa lompat.|Tangan tidak diangkat penuh.|stepjack
High knees|kardio|2|L|Lari setempat, angkat lutut setinggi pinggang.|Badan condong ke belakang.|highknees
Butt kick|kardio|1|L|Lari setempat, tumit ke arah punggung.|Mendarat dengan tumit.
Mountain climber|kardio|2||Posisi plank, bawa lutut ke dada bergilir-gilir.|Punggung terlalu tinggi.|climber
Burpee|kardio|3|L|Turun, plank, kembali dan lompat.|Pinggang jatuh semasa plank.
Burpee tanpa lompat|kardio|2||Turun, langkah ke plank, langkah balik dan berdiri.|Belakang membongkok.
Skater|kardio|2|L|Lompat ke sisi bergilir seperti pemain luncur ais.|Lutut jatuh ke dalam.
Squat jack|kardio|2|L|Kekal rendah, lompat buka dan tutup kaki.|Berdiri terlalu tinggi.
Plank jack|kardio|2|L|Posisi plank, lompat buka dan tutup kaki.|Punggung melantun tinggi.
Fast feet|kardio|1||Lutut bengkok sedikit, larikan kaki laju setempat.|Berdiri tegak.
Shadow boxing|kardio|1||Tumbuk udara sambil bergerak ringan.|Siku dikunci lurus.
Kuda-kuda tahan|kaki|1|T|Kaki luas, lutut bengkok, belakang tegak, tangan di pinggang. Tahan.|Lutut jatuh ke dalam.
Tumbuk lurus kuda-kuda|kardio|1||Dari kuda-kuda, tumbuk lurus silih berganti. Tarik sebelah tangan ke pinggang.|Siku dikunci lurus.
Tangkis atas|bahu|1||Dari kuda-kuda, angkat lengan di atas dahi untuk menangkis, silih berganti.|Bahu naik ke telinga.
Elak kiri kanan|kardio|1||Kaki luas, condongkan badan ke kiri dan kanan melalui bawah.|Membongkok dengan pinggang, bukan lutut.
Tendang depan silat|kardio|2|S|Angkat lutut, tendang ke depan setinggi pinggang, tarik balik sebelum turun.|Menendang tanpa mengangkat lutut dahulu.
Tendang sisi silat|punggung|2|S|Angkat lutut ke sisi, tolak tumit keluar, tarik balik.|Badan terlalu senget.
Siku depan|kardio|1||Dari kuda-kuda, ayun siku ke depan silih berganti sambil pusing pinggul.|Hanya tangan yang bergerak.
Lutut sauk|kardio|2||Tarik tangan ke bawah sambil angkat lutut, tukar kaki.|Badan membongkok.
Langkah silat|kaki|2||Langkah ke depan masuk kuda-kuda rendah, tolak balik ke sedia.|Lutut depan melepasi hujung kaki.
Push-up turun perlahan|dada|1||Dari plank, turun perlahan 4 kiraan. Letak lutut untuk naik semula.|Pinggul jatuh dahulu.
Tuck jump|kardio|3|L|Lompat dan tarik lutut ke dada.|Mendarat keras.
Star jump|kardio|3|L|Dari squat, lompat membentuk bintang.|Mendarat dengan lutut lurus.
Lateral shuffle|kardio|1||Bergerak laju ke kiri dan kanan, badan rendah.|Kaki bersilang.
Bear crawl|kardio|2||Merangkak dengan lutut terangkat sedikit.|Punggung terlalu tinggi.
Crab walk|kardio|2||Tangan di belakang, angkat punggung, jalan.|Punggung jatuh ke lantai.
Skipping tanpa tali|kardio|1|L|Lompat kecil sambil pusing pergelangan tangan.|Lompat terlalu tinggi.
Cross-body mountain climber|kardio|2||Mountain climber, lutut ke siku bertentangan.|Bahu tidak di atas tangan.
Wall angel|postur|1||Belakang pada dinding, luncurkan tangan naik dan turun.|Pinggang melentik dari dinding.
Cat-cow|postur|1||Merangkak, bongkok dan lentikkan belakang perlahan.|Bergerak terlalu laju.
Berdiri sebelah kaki|postur|1|ST|Berdiri atas satu kaki. Dekat dinding jika perlu.|Lutut dikunci.
Tree pose|postur|1|ST|Tapak kaki pada betis atau peha dalam, seimbang.|Menekan kaki pada lutut.
`;

const KB = `
Goblet squat|kaki|1||Pegang kettlebell di dada, squat.|Badan condong ke depan.
Sumo squat|kaki|1||Kaki luas, kettlebell di antara kaki, turun lurus.|Lutut jatuh ke dalam.
Deadlift|punggung|1||Tolak pinggul ke belakang, belakang lurus, berdiri.|Belakang membongkok.
Sumo deadlift|punggung|1||Kaki luas, angkat dengan pinggul.|Menarik dengan tangan.
Single-leg deadlift|punggung|2|S|Berdiri satu kaki, condong ke depan, belakang lurus.|Pinggul terbuka ke sisi.
Goblet lunge|kaki|2||Kettlebell di dada, langkah ke depan dan turun.|Badan senget.
Reverse lunge|kaki|2||Kettlebell di dada, langkah ke belakang dan turun.|Lutut depan bergoyang.
Lateral lunge|kaki|2||Langkah ke sisi, turun ke sebelah kaki.|Belakang membongkok.
Glute bridge|punggung|1||Kettlebell di atas pinggul, angkat pinggul.|Menolak dengan pinggang.
Front squat|kaki|2|S|Kettlebell di bahu, squat.|Siku jatuh.
Split squat|kaki|2|S|Kaki depan dan belakang, turun lurus.|Berat terlalu ke depan.
Step-up|kaki|2||Naik kerusi kukuh sambil memegang kettlebell.|Menolak dengan kaki bawah.
Hip thrust|punggung|2||Belakang atas pada sofa, kettlebell di pinggul, angkat.|Leher mendongak.
Calf raise|kaki|1||Pegang kettlebell, angkat tumit.|Turun terlalu laju.
One-arm row|belakang|1|S|Condong, belakang lurus, tarik ke pinggang.|Memusing badan.
Gorilla row|belakang|2||Condong, tarik satu tangan bergilir-gilir.|Belakang membongkok.
Renegade row|belakang|3|S|Posisi plank, tarik kettlebell ke pinggang.|Pinggul berpusing.
Overhead press|bahu|2|S|Tolak kettlebell dari bahu ke atas kepala.|Pinggang melentik.
Push press|bahu|2|S|Bengkok lutut sedikit, tolak naik dengan bantuan kaki.|Lutut terlalu bengkok.
Floor press|dada|1|S|Baring, tolak kettlebell ke atas.|Pergelangan tangan bengkok.
Halo|bahu|1||Pusing kettlebell perlahan mengelilingi kepala.|Pinggang melentik.
Bicep curl|lengan|1||Bengkok siku, angkat ke bahu.|Mengayun badan.
Tricep extension|lengan|1||Kettlebell di belakang kepala, luruskan siku.|Siku terbuka luas.
High pull|bahu|2||Tarik ke dada dengan siku tinggi.|Menarik dengan tangan sahaja.
See-saw press|bahu|3||Tolak dua kettlebell bergilir-gilir.|Badan bergoyang.
Kneeling press|bahu|2|S|Melutut sebelah, tolak ke atas kepala.|Pinggang melentik.
Pullover|belakang|2||Baring, bawa kettlebell dari dada ke atas kepala.|Pinggang terangkat.
Lateral raise|bahu|2|S|Angkat ke sisi hingga paras bahu. Guna berat ringan.|Mengayun badan.
Hammer curl|lengan|1|S|Pegang menegak, angkat ke bahu.|Siku bergerak ke depan.
Russian twist|core|2||Duduk condong, bawa kettlebell kiri dan kanan.|Belakang membongkok.
Windmill|core|3|S|Kettlebell di atas kepala, condong ke sisi, mata pada kettlebell.|Lengan atas tidak lurus.
Suitcase carry|core|1|S|Pegang sebelah, berjalan tegak.|Badan senget ke arah berat.
Farmer's walk|core|1||Pegang berat di kedua-dua tangan, berjalan tegak.|Bahu membongkok.
Around the world|core|1||Pusing kettlebell mengelilingi pinggang.|Pinggul bergoyang.
Figure 8|core|2||Bawa kettlebell melalui antara kaki membentuk angka 8.|Belakang membongkok.
Sit-up|core|2||Kettlebell di dada, naik hingga duduk.|Menghentak naik.
Dead bug|core|2||Pegang kettlebell di atas dada, turunkan kaki bergilir.|Pinggang terangkat.
Plank drag|core|3||Posisi plank, tarik kettlebell dari sebelah ke sebelah.|Pinggul berpusing.
Side bend|core|1|S|Pegang sebelah, condong ke sisi dan kembali.|Condong ke depan.
Two-hand swing|seluruh|2||Tolak pinggul, ayun kettlebell ke paras dada.|Squat dan mengangkat dengan tangan.
One-hand swing|seluruh|2|S|Swing dengan sebelah tangan.|Bahu berpusing.
Clean|seluruh|2|S|Tarik dekat badan hingga ke bahu.|Kettlebell menghentak lengan.
Clean and press|seluruh|3|S|Clean ke bahu, kemudian tolak ke atas.|Pinggang melentik.
Thruster|seluruh|2|S|Squat dan terus tolak ke atas kepala.|Berhenti di tengah.
Snatch|seluruh|3|S|Dari ayunan terus ke atas kepala dalam satu gerakan.|Kettlebell menghentak lengan.
Turkish get-up|seluruh|3|S|Dari baring hingga berdiri dengan berat di atas. Buat perlahan.|Mata tidak memandang kettlebell.
Deadlift ke row|seluruh|2||Deadlift, kekal condong, tarik ke pinggang.|Belakang membongkok.
Swing ke squat|seluruh|2||Satu swing, kemudian satu goblet squat.|Hilang kawalan antara gerakan.
Lunge ke press|seluruh|3|S|Lunge, berdiri dan tolak ke atas.|Hilang imbangan.
Clean ke squat|seluruh|3|S|Clean ke bahu, kemudian squat.|Siku jatuh.
`;

const TW = `
Tarik tuala belakang|belakang|1||Pegang tuala tegang di depan, tarik ke dada sambil rapatkan belikat.|Bahu naik ke telinga.
Tuala atas kepala|bahu|1||Tuala tegang di atas kepala, turun ke belakang leher dan naik.|Pinggang melentik.
Hamstring curl tuala|punggung|2||Baring, tumit atas tuala di lantai licin, luncur masuk dan keluar.|Pinggul jatuh.
Tuala mountain climber|kardio|2||Kaki atas tuala, luncurkan lutut ke dada bergilir.|Punggung terlalu tinggi.
Bicep curl tuala|lengan|1|S|Tuala di bawah kaki, tarik dengan tangan sambil kaki menahan.|Badan membongkok.
Lunge luncur tuala|kaki|2|S|Satu kaki atas tuala, luncur ke belakang dan turun.|Lutut depan bergoyang.
`;

const RB = `
Band row|belakang|1||Band pada kaki, duduk tegak, tarik ke pinggang.|Badan condong ke belakang.
Band pull-apart|belakang|1||Pegang band di depan dada, tarik buka ke sisi.|Bahu naik.
Band squat|kaki|1||Band di bawah kaki dan di bahu, squat.|Lutut jatuh ke dalam.
Lateral band walk|punggung|1||Band di atas lutut, langkah ke sisi dengan badan rendah.|Kaki terlalu rapat.
Band overhead press|bahu|2||Pijak band, tolak ke atas kepala.|Pinggang melentik.
Band bicep curl|lengan|1||Pijak band, bengkok siku ke bahu.|Mengayun badan.
Band chest press|dada|1||Band di belakang badan, tolak ke depan.|Bahu membongkok.
Band clamshell|punggung|1|S|Baring sisi, band di atas lutut, buka lutut.|Pinggul berpusing ke belakang.
Band deadlift|punggung|1||Pijak band, tolak pinggul ke belakang, kemudian berdiri tegak.|Belakang membongkok.
Band good morning|punggung|2||Pijak band, letak di belakang bahu, tunduk dari pinggul dan naik.|Lutut dikunci lurus.
Band glute bridge|punggung|1||Band di atas lutut, angkat pinggul sambil tolak lutut keluar.|Lutut jatuh ke dalam.
Band kickback|punggung|1|S|Merangkak, band pada peha, tolak satu kaki ke belakang.|Pinggang melentik.
Band lateral raise|bahu|2||Pijak band, angkat tangan ke sisi separas bahu.|Bahu naik ke telinga.
Band front raise|bahu|1||Pijak band, angkat tangan lurus ke depan separas bahu.|Mengayun badan.
Band tricep extension|lengan|1||Band di belakang badan, luruskan siku ke atas kepala.|Siku terbuka ke luar.
Band upright row|bahu|2||Pijak band, tarik ke dada dengan siku ke sisi.|Menarik terlalu tinggi hingga ke dagu.
Band face pull|belakang|1||Ikat band pada tempat kukuh separas muka, tarik ke arah muka.|Badan condong ke belakang.
Band lat pulldown|belakang|1||Ikat band di tempat tinggi yang kukuh, tarik ke bawah ke dada.|Bahu naik.
Band standing row|belakang|1||Ikat band pada tempat kukuh separas dada, tarik siku ke belakang.|Bahu membongkok.
Band woodchop|core|2|S|Ikat band di tempat tinggi, tarik menyerong ke pinggul bertentangan.|Hanya tangan yang bergerak.
Band side leg raise|punggung|1|S|Band pada buku lali, berdiri tegak, buka satu kaki ke sisi. Pegang dinding.|Badan senget.
Band monster walk|punggung|2||Band di atas lutut, separuh squat, langkah ke depan dan belakang.|Kaki terlalu rapat.
`;

const DB = `
Dumbbell goblet squat|kaki|1||Pegang satu dumbbell menegak di dada, squat.|Badan condong ke depan.
Dumbbell squat|kaki|1||Satu dumbbell setiap tangan di sisi badan, squat.|Tumit terangkat.
Dumbbell Romanian deadlift|punggung|1||Lutut bengkok sedikit, tolak pinggul ke belakang, dumbbell dekat dengan kaki.|Belakang membongkok.
Dumbbell reverse lunge|kaki|2||Dumbbell di sisi, langkah ke belakang dan turunkan lutut.|Langkah terlalu pendek.
Dumbbell split squat|kaki|2|S|Satu kaki depan, satu belakang, turun dan naik di tempat.|Berat terlalu ke depan.
Dumbbell glute bridge|punggung|1||Baring, dumbbell di atas pinggul, angkat pinggul.|Menolak dengan pinggang.
Dumbbell calf raise|kaki|1||Dumbbell di sisi, angkat tumit setinggi boleh.|Turun terlalu laju.
Dumbbell floor press|dada|1||Baring di lantai, tolak dua dumbbell ke atas dada.|Siku terbuka terlalu luas.
Dumbbell pullover|belakang|2||Baring, turunkan dumbbell ke belakang kepala dan tarik semula.|Pinggang melentik.
Dumbbell row dua tangan|belakang|1||Tunduk dari pinggul, tarik dua dumbbell ke pinggang.|Belakang membongkok.
Dumbbell row satu tangan|belakang|1|S|Tunduk, satu tangan pada peha, tarik dumbbell ke pinggul.|Bahu berpusing.
Dumbbell renegade row|belakang|3|S|Plank di atas dumbbell, tarik satu dumbbell ke pinggang.|Pinggul berpusing.
Dumbbell shoulder press|bahu|2||Tolak dua dumbbell dari bahu ke atas kepala.|Pinggang melentik.
Dumbbell lateral raise|bahu|2||Angkat dumbbell ke sisi separas bahu.|Mengayun badan.
Dumbbell front raise|bahu|1||Angkat dumbbell ke depan separas bahu.|Mengayun badan.
Dumbbell bicep curl|lengan|1||Bengkok siku ke bahu, siku kekal di sisi.|Siku ke depan.
Dumbbell hammer curl|lengan|1||Tapak tangan menghadap badan, bengkok siku.|Mengayun badan.
Dumbbell tricep atas kepala|lengan|2||Satu dumbbell dua tangan, turun ke belakang kepala dan luruskan.|Siku terbuka.
Dumbbell tricep kickback|lengan|1||Tunduk, siku rapat di sisi, luruskan tangan ke belakang.|Siku jatuh.
Dumbbell thruster|seluruh|3||Squat, kemudian berdiri dan terus tolak ke atas kepala.|Berhenti lama di tengah.
Dumbbell farmer's walk|core|1||Dumbbell di sisi, berjalan tegak.|Bahu senget.
`;

const FR = `
Golek belakang atas|postur|1||Roller di belakang atas, punggung terangkat, golek dari tengah belakang ke bahu.|Menggolek pinggang atau leher.
Golek punggung|punggung|1|S|Duduk atas roller, condong ke satu sisi dan golek perlahan.|Duduk tepat di atas tulang.
Golek peha belakang|kaki|1||Roller di bawah peha, tangan di belakang, golek dari punggung ke atas lutut.|Menggolek belakang lutut.
Golek betis|kaki|1||Roller di bawah betis, golek dari buku lali ke bawah lutut.|Terlalu laju.
Golek peha depan|kaki|1||Meniarap atas siku, roller di bawah peha, golek dari pinggul ke atas lutut.|Pinggang melentik.
Golek sisi peha|kaki|2|S|Mengiring, roller di sisi peha. Kaki atas di lantai untuk ringankan tekanan.|Menekan terlalu kuat pada tulang pinggul.
Golek bawah ketiak|belakang|1|S|Mengiring, roller di bawah ketiak, golek pendek ke tengah belakang.|Menekan tulang rusuk bawah.
`;

const GY = `
Jab|kardio|1|S|Kaki terbuka, tangan jaga muka. Tumbuk lurus dengan tangan depan dan tarik balik segera.|Tangan jatuh selepas menumbuk.
Jab cross|kardio|1||Jab tangan depan, kemudian tumbuk lurus tangan belakang sambil pusing pinggul.|Menumbuk dengan tangan sahaja.
Hook|kardio|2||Siku separas bahu, ayun pendek ke tengah sambil pusing tumit.|Ayunan terlalu luas.
Uppercut|kardio|2||Bengkok lutut sedikit, tumbuk dari bawah ke atas.|Menurunkan tangan terlalu jauh.
Slip|core|1||Elak tumbukan: condong sedikit ke kiri dan kanan, tangan kekal jaga muka.|Membongkok ke depan.
Squat dan tumbuk|seluruh|1||Squat dengan tangan di muka, berdiri dan buat dua tumbukan.|Lutut jatuh ke dalam.
Jab cross hook|kardio|2||Tiga tumbukan berturut, kemudian kembali jaga.|Lupa menghembus nafas.
Front kick|kardio|2|S|Angkat lutut, tolak tapak kaki ke depan, tarik balik.|Menendang tanpa mengangkat lutut.|b-tendang-depan-silat
Roundhouse kick|punggung|2|S|Pusing tumit kaki tapak, angkat lutut ke sisi dan tendang.|Kaki tapak tidak berpusing.|b-tendang-sisi-silat
Back kick|punggung|2|S|Pandang ke belakang, tolak tumit lurus ke belakang.|Pinggang melentik.|g-tendang-belakang
Jab cross front kick|kardio|2|S|Dua tumbukan, kemudian satu tendangan depan.|Tergesa-gesa sehingga hilang imbangan.|g-jab-cross-tendang
Lutut dan tumbuk|kardio|2|S|Satu tumbukan lurus, kemudian tarik tangan ke bawah sambil angkat lutut.|Badan condong ke belakang.
Tai chi pembukaan|postur|1||Angkat tangan perlahan separas bahu, turun sambil bengkok lutut.|Menahan nafas.
Tai chi tolak tapak|postur|1|S|Pindah berat ke belakang, kemudian ke depan sambil tolak dua tapak tangan.|Lutut depan melepasi jari kaki.
Tai chi tangan awan|postur|1||Tangan melintas di depan badan bergilir, mata ikut tangan atas.|Bahu naik.
Tai chi belai kuda liar|postur|2|S|Langkah ke depan, satu tangan naik dan satu lagi turun ke pinggul.|Langkah terlalu besar.
Tai chi ayam emas|postur|2|S|Angkat satu lutut dan tangan yang sama perlahan, imbang seketika.|Mengunci lutut kaki tapak.
Tai chi peluk pokok|postur|1|T|Lutut bengkok sedikit, tangan seperti memeluk pokok. Nafas perlahan.|Bahu tegang.
Barre plie|kaki|1||Tumit terbuka, jari kaki keluar, turun lurus dan naik.|Punggung tertolak ke belakang.
Barre plie pulse|kaki|2||Kekal di bawah plie, naik turun sedikit.|Berdiri terlalu tinggi.
Barre releve|kaki|1||Pegang dinding, naik ke hujung kaki dan turun perlahan.|Buku lali jatuh ke luar.
Barre angkat belakang|punggung|1|S|Pegang dinding, angkat satu kaki lurus ke belakang sedikit demi sedikit.|Pinggang melentik.
Barre angkat sisi|punggung|1|S|Berdiri tegak, angkat satu kaki lurus ke sisi.|Badan senget.
Barre passe|core|2|S|Tarik jari kaki ke lutut sambil angkat tangan, turun terkawal.|Pinggul terangkat sebelah.
Barre plie tahan tumit|kaki|2|T|Tahan plie dengan tumit terangkat.|Lutut jatuh ke dalam.
Ladder satu kaki|kardio|1||Lari kecil, satu kaki setiap petak.|Melihat ke bawah sepanjang masa.
Ladder dua kaki|kardio|1||Lari kecil, kedua-dua kaki masuk setiap petak.|Mendarat dengan tumit.
Ladder masuk keluar|kardio|2||Dua kaki masuk petak, kemudian dua kaki keluar di sisi.|Lutut terlalu lurus.
Ladder icky shuffle|kardio|2||Masuk, masuk, keluar sebelah. Ulang ke sisi lain.|Tergesa-gesa sebelum hafal langkah.
Ladder lompat dua kaki|kaki|2|L|Lompat kecil dengan dua kaki rapat setiap petak.|Mendarat kuat.
Ladder lompat sebelah kaki|kaki|3|SL|Lompat kecil sebelah kaki setiap petak.|Lutut jatuh ke dalam.
`;

const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function urai(teks, alat, awal) {
  return teks.trim().split('\n').map(b => {
    const [nama, otot, tahap, tanda, arahan, silap, anim] = b.split('|');
    return {
      id: awal + slug(nama), nama, otot, alat, tahap: +tahap, arahan, silap, anim: anim || awal + slug(nama),
      sebelah: tanda.includes('S'), lompat: tanda.includes('L'), tahan: tanda.includes('T')
    };
  });
}

export const SENAMAN = [
  ...urai(BW, 'bodyweight', 'b-'), ...urai(KB, 'kettlebell', 'k-'),
  ...urai(TW, 'tuala', 't-'), ...urai(RB, 'band', 'r-'),
  ...urai(DB, 'dumbbell', 'd-'), ...urai(FR, 'roller', 'f-'), ...urai(GY, 'gaya', 'g-')
];
export const PETA = Object.fromEntries(SENAMAN.map(s => [s.id, s]));
export const OTOT = ['kaki', 'punggung', 'dada', 'belakang', 'bahu', 'lengan', 'core', 'kardio', 'postur', 'seluruh'];
export const ALAT = { bodyweight: 'Bodyweight', kettlebell: 'Kettlebell', tuala: 'Tuala', band: 'Resistance band', dumbbell: 'Dumbbell', roller: 'Foam roller', gaya: 'Tinju, tai chi dan barre' };
/** Senaman yang direkod dengan berat kg. */
export const ADA_KG = s => s?.alat === 'kettlebell' || s?.alat === 'dumbbell';
export const TAHAP = ['', 'Mudah', 'Sederhana', 'Mahir'];

const g = (nama, arahan) => ({ nama, arahan });
export const PANAS = [
  g('Pusing bahu', 'Pusing bahu ke belakang, kemudian ke depan.'),
  g('Kawad setempat', 'Angkat lutut perlahan dan hayun tangan.'),
  g('Pusing pinggul', 'Tangan di pinggang, buat bulatan besar.'),
  g('Hayun kaki', 'Pegang dinding, hayun kaki ke depan dan belakang.')
];
export const REGANG = [
  g('Regang peha depan', 'Berdiri, tarik tumit ke punggung. Tukar sebelah di tengah.'),
  g('Regang peha belakang', 'Luruskan satu kaki, condong ke depan. Tukar sebelah di tengah.'),
  g('Regang dada dan bahu', 'Kait tangan di belakang, buka dada.'),
  g('Child pose', 'Melutut, hulur tangan ke depan, tarik nafas dalam.')
];

export const INTENSITI = {
  ringan: { nama: 'Ringan', kerja: 20, rehat: 40, cycle: 2, met: 3.5 },
  sederhana: { nama: 'Sederhana', kerja: 30, rehat: 30, cycle: 3, met: 5 },
  berat: { nama: 'Berat', kerja: 40, rehat: 20, cycle: 4, met: 7 },
  power: { nama: 'Power', kerja: 45, rehat: 15, cycle: 5, met: 8 }
};

export const CEDERA = { lutut: 'Lutut', pinggang: 'Pinggang', bahu: 'Bahu', pergelangan: 'Pergelangan tangan' };
const ELAK = {
  lutut: s => s.lompat || s.otot === 'kaki' || /lunge|squat|burpee|get-up|thruster/i.test(s.nama),
  pinggang: s => /deadlift|swing|row|sit-up|v-up|twist|windmill|snatch|clean|superman|good morning|woodchop|leg raise|hollow|scissor|flutter|get-up|bend/i.test(s.nama),
  bahu: s => ['bahu', 'dada'].includes(s.otot) || /dip|plank|press|snatch|get-up|windmill|burpee|climber|crawl/i.test(s.nama),
  pergelangan: s => /push-up|plank|climber|burpee|crawl|crab|dip|shoulder tap|inchworm|bird dog|donkey|hydrant|bear|renegade/i.test(s.nama)
};
export const perluElak = (s, cedera = []) => cedera.some(c => ELAK[c]?.(s));

// Kardio: MET mengikut tahap [ringan, sederhana, laju]. ukur: cara menentukan tahap.
export const KARDIO = {
  'Brisk walk': { met: [3.3, 4.3, 5], ukur: 'pace', had: [12, 10] },
  'Joging': { met: [7, 8.5, 10.5], ukur: 'pace', had: [8, 6.5] },
  'Renang': { met: [5.3, 7, 9.8], ukur: 'renang' },
  'Skipping': { met: [8.8, 11.8, 12.3], ukur: 'lompat' },
  'Basikal': { met: [4, 6.8, 8], ukur: 'laju', had: [16, 20] },
  'Zumba': { met: [5, 6.5, 8] },
  'Hiking': { met: [5, 6, 7.8] },
  'Naik tangga': { met: [4, 6, 8.8] },
  'Badminton': { met: [4.5, 5.5, 7] },
  'Futsal': { met: [6, 7, 9] },
  'Bola tampar': { met: [3, 4, 6] },
  'Ping pong': { met: [3.5, 4, 5] },
  'Senamrobik': { met: [5, 6.5, 7.3] },
  'Treadmill': { met: [3.5, 6, 9], ukur: 'laju', had: [5.5, 8] },
  'Lain-lain': { met: [3, 4.5, 6.5] }
};

const naik = (mula, tambah, bulat = 1) => Array.from({ length: 30 }, (_, i) =>
  (i + 1) % 5 === 0 ? 0 : Math.round((mula + tambah * (i - Math.floor(i / 5))) / bulat) * bulat);
export const CABARAN = {
  jalan: { nama: 'Jalan kaki 30 hari', unit: 'minit jalan pantas', hari: [10, 10, 12, 12, 15, 15, 10, 15, 15, 18, 18, 20, 20, 12, 20, 22, 22, 25, 25, 28, 15, 28, 30, 30, 30, 32, 35, 20, 35, 40] },
  plank: { nama: 'Plank 30 hari', unit: 'saat', senaman: 'b-plank', hari: naik(20, 5, 5) },
  pushup: { nama: 'Push-up 30 hari', unit: 'kali', senaman: 'b-push-up', hari: naik(5, 1.5) },
  squat: { nama: 'Squat 30 hari', unit: 'kali', senaman: 'b-squat', hari: naik(20, 5, 5) },
  burpee: { nama: 'Burpee 30 hari', unit: 'kali', senaman: 'b-burpee', hari: naik(4, 1) }
};
