// English untuk tempat kerja. Tajuk: # kunci|nama. Baris: Melayu|ayat|nota penggunaan.
const en = `
# ker1|Emel
Saya menulis untuk bertanya tentang mesyuarat itu|I am writing to ask about the meeting|Pembuka emel yang sopan
Sila rujuk lampiran|Please find the file attached|Guna apabila ada fail dilampirkan
Terima kasih atas balasan segera anda|Thank you for your quick reply|Pembuka balasan
Maaf kerana lambat membalas|Sorry for the late reply|Lebih formal: I apologise for the delay
Boleh hantar sebelum hari Jumaat?|Could you send it by Friday?|"Could you" lebih sopan daripada "can you"
Saya akan maklumkan perkembangannya|I will keep you updated|Janji untuk beri berita
Saya menunggu maklum balas anda|I look forward to hearing from you|Penutup emel formal
Jika ada soalan, beritahu saya|Let me know if you have any questions|Penutup yang mesra
# ker2|Mesyuarat
Boleh kita mula?|Shall we begin?|Membuka mesyuarat
Agenda hari ini ada tiga perkara|There are three items on today's agenda|Agenda ialah senarai perkara
Saya setuju dengan cadangan itu|I agree with that suggestion|"I am agree" tidak betul
Saya faham, tetapi saya ada pandangan lain|I see your point, but I have a different view|Tidak bersetuju dengan sopan
Boleh ulang sekali lagi?|Could you say that again, please?|Apabila tidak dengar
Boleh jelaskan lebih lanjut?|Could you explain that a bit more?|Minta penerangan
Siapa yang akan uruskan hal ini?|Who will take care of this?|Tentukan tanggungjawab
Mari kita ringkaskan keputusan tadi|Let's go over what we decided|Sebelum menutup mesyuarat
# ker3|Telefon dan panggilan video
Selamat pagi, saya Aina dari bahagian kewangan|Good morning, this is Aina from Finance|Guna "this is", bukan "I am"
Boleh saya bercakap dengan Encik Tan?|May I speak to Mr Tan, please?|Permintaan sopan
Dia sedang dalam mesyuarat|He is in a meeting at the moment|Untuk perempuan: She is
Boleh saya ambil pesanan?|Can I take a message?|Tawar untuk catat pesanan
Saya akan telefon semula petang ini|I will call you back this afternoon|"Call back" bermaksud telefon semula
Suara anda putus-putus|You are breaking up|Apabila talian lemah
Mikrofon anda ditutup|You are on mute|Selalu digunakan dalam panggilan video
Saya akan kongsi skrin sekarang|I will share my screen now|Sebelum membentang
# ker4|Dengan bos dan rakan kerja
Boleh saya ambil masa sekejap?|Do you have a minute?|Sebelum bertanya sesuatu
Saya perlukan bantuan dengan laporan ini|I need some help with this report|"Help" tidak ditambah s
Saya akan siapkan sebelum pukul lima|I will finish it by five o'clock|"By" bermaksud sebelum atau tepat pada
Bila tarikh akhirnya?|When is the deadline?|Deadline ialah tarikh akhir
Saya perlukan sedikit masa lagi|I need a little more time|Lebih baik beritahu awal
Terima kasih atas bantuan anda|Thanks for your help|Ucapan ringkas
Kerja yang bagus|Well done|Puji rakan sekerja
Biar saya semak dan beritahu semula|Let me check and get back to you|Apabila belum pasti jawapan
# ker5|Cuti dan kelewatan
Saya ingin memohon cuti tahunan|I would like to apply for annual leave|Cuti sakit: sick leave
Saya tidak sihat hari ini|I am not feeling well today|Untuk mesej kepada bos
Saya akan lewat 15 minit|I will be 15 minutes late|Nombor diletak sebelum late
Jalan sesak teruk|The traffic is very heavy|"Traffic jam" juga boleh
Saya sudah minta rakan gantikan saya|I have asked a colleague to cover for me|"Cover for" bermaksud menggantikan
Saya akan kembali bekerja pada hari Isnin|I will be back at work on Monday|Guna "on" untuk hari
Saya ada temu janji doktor|I have a doctor's appointment|Perlu 's pada doctor
Ini surat cuti sakit saya|Here is my medical certificate|Di Malaysia selalu disebut MC
# ker6|Temu duga
Ceritakan tentang diri anda|Tell me about yourself|Soalan pertama yang biasa
Saya ada lima tahun pengalaman|I have five years of experience|Experience tanpa s
Kekuatan saya ialah menguruskan masa|My strength is managing my time|Sediakan satu contoh
Saya cepat belajar|I am a fast learner|Bukan "I am fast learn"
Mengapa anda mahu bekerja di sini?|Why do you want to work here?|Kaji syarikat itu dahulu
Saya mahu mengembangkan kerjaya saya|I want to grow my career|Jawapan yang positif
Bila anda boleh mula bekerja?|When can you start?|Jawab dengan tarikh atau notis
Saya perlu beri notis sebulan|I need to give one month's notice|Perlu 's pada month
# ker7|Melayan pelanggan
Ada apa yang boleh saya bantu?|How can I help you?|Sapaan biasa
Sila tunggu sebentar|Please wait a moment|Lebih sopan daripada "wait ah"
Maaf atas kesulitan ini|I am sorry for the inconvenience|Ayat maaf yang formal
Saya akan semak dengan pengurus saya|I will check with my manager|Apabila perlu kebenaran
Barang ini kehabisan stok|This item is out of stock|Ada stok: in stock
Anda mahu bayar tunai atau kad?|Would you like to pay by cash or card?|"By cash" atau "in cash"
Ini resit anda|Here is your receipt|Huruf p tidak disebut: ri-SIT
Terima kasih, sila datang lagi|Thank you, please come again|Penutup jualan
# ker8|Membentang
Terima kasih kerana hadir|Thank you for coming|Pembuka
Hari ini saya akan bercakap tentang jualan|Today I will talk about our sales|Nyatakan tajuk
Seperti yang anda lihat di sini|As you can see here|Tunjuk slaid atau carta
Jualan naik sepuluh peratus|Sales went up by ten percent|Turun: went down by
Mari kita lihat slaid seterusnya|Let's move on to the next slide|Beralih ke bahagian lain
Perkara paling penting ialah kualiti|The most important point is quality|Tekankan isi utama
Kesimpulannya, kita perlu lebih staf|In conclusion, we need more staff|Staff tidak ditambah s
Ada sebarang soalan?|Are there any questions?|Penutup
`;
const urai = t => { const out = []; for (const l of t.trim().split('\n')) { const p = l.replace(/^# /, '').split('|'); if (l[0] === '#') out.push({ k: p[0], nama: p[1], tahap: 'k', ayat: [] }); else out.at(-1).ayat.push([p[0], p[1], '', p[2]]); } return out; };
export const KERJA = { en: urai(en) };
