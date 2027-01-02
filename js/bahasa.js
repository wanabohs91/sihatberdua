// Belajar bahasa: Arab, English, Mandarin (kad, kuiz, ulang kaji berjarak) dan bahasa isyarat (pautan video rasmi MFD).
import * as D from './data.js';
import { iso, tambahHari } from './kira.js';
import teks from './ayat.js';
import { HURUF } from './huruf.js';
import { PASAR } from './pasar.js';
import { KERJA } from './kerja.js';

export const BAHASA = { ar: ['Arab', 'ar-SA', 2, 3], en: ['English', 'en-US', 1, null], zh: ['Mandarin', 'zh-CN', 4, 5] };
export const TAJUK = [];
for (const l of teks.trim().split('\n')) { const p = l.replace(/^# /, '').split('|'); if (l[0] === '#') TAJUK.push({ k: p[0], nama: p[1], tahap: p[2], ayat: [] }); else TAJUK.at(-1).ayat.push(p); }
/** Tajuk mengikut tahap 'h' (huruf, ikut bahasa), 'a' (asas), 'l' (lanjutan) atau 'p' (pasar, Mandarin dan English sahaja). */
export const tajuk = (tahap, b) => tahap === 'h' ? HURUF[b] || [] : tahap === 'p' ? PASAR[b] || [] : tahap === 'k' ? KERJA[b] || [] : TAJUK.filter(t => t.tahap === tahap);
export const cariTajuk = (k, b) => TAJUK.find(t => t.k === k) || HURUF[b]?.find(t => t.k === k) || PASAR[b]?.find(t => t.k === k) || KERJA[b]?.find(t => t.k === k);
export const jumlahKad = b => [...HURUF[b], ...TAJUK, ...PASAR[b] || [], ...KERJA[b] || []].reduce((n, t) => n + t.ayat.length, 0);
/** Satu kad: id 'salam.0', erti Melayu, tulisan bahasa dipilih dan sebutan. Huruf ada nota dan teks untuk disebut. */
export function kad(id, b) { const [k, i] = id.split('.'), tj = cariTajuk(k, b), p = tj?.ayat[+i]; if (p && tj.tahap === 'h') return { id, ms: p[0], t: p[1], s: p[4] || '', nota: p[2], sebut: p[3], huruf: true, dengar: tj.dengar }; if (p && 'pk'.includes(tj.tahap)) return { id, ms: p[0], t: p[1], s: p[2], nota: p[3] }; return p && { id, ms: p[0], t: p[BAHASA[b][2]], s: BAHASA[b][3] ? p[BAHASA[b][3]] : '' }; }
const idTajuk = t => t.ayat.map((_, i) => `${t.k}.${i}`);

const idR = (s, b) => `bahasa-${s}-${b}`;
/** k: { id: [aras, tarikh ulang] }, h: { tarikh: bilangan jawapan }. Peribadi, tidak dihantar kepada pasangan. */
export const rekod = (s, b) => { const r = D.rekod.get(idR(s, b)); return { k: {}, h: {}, ...(r && !r.padam ? r.data : {}) }; };
const simpan = (s, b, d) => D.simpan({ id: idR(s, b), jenis: 'TABIAT', pemilik: s, data: { jenis: 'bahasa', k: d.k, h: d.h } });
export const JARAK = [1, 2, 4, 8, 16, 32, 64];

/** Betul: aras naik dan ulang kaji lebih jauh. Salah: kembali ke aras 0, ulang esok. */
export function jawab(s, b, id, betul, t = iso()) {
  const d = rekod(s, b), a = betul ? Math.min(JARAK.length - 1, (d.k[id]?.[0] ?? -1) + 1) : 0, had = tambahHari(t, -60);
  return simpan(s, b, { k: { ...d.k, [id]: [a, tambahHari(t, JARAK[a])] }, h: { ...Object.fromEntries(Object.entries(d.h).filter(([x]) => x > had)), [t]: (d.h[t] || 0) + 1 } });
}
export const perluUlang = (s, b, t = iso()) => Object.entries(rekod(s, b).k).filter(([id, x]) => x[1] <= t && kad(id, b)).sort((x, y) => x[1][1].localeCompare(y[1][1])).map(([id]) => id);
export const majuTajuk = (s, b, t) => { const k = rekod(s, b).k; return idTajuk(t).filter(id => k[id]).length; };
export const jumlah = (s, b) => b === 'bim' ? Object.keys(rekod(s, b).k).length : Object.keys(rekod(s, b).k).filter(id => kad(id, b)).length;
/** Hari berturut-turut belajar apa-apa bahasa; hari ini belum belajar tidak memutuskan kiraan. */
export function berturut(s, t = iso()) {
  const ada = new Set([...Object.keys(BAHASA), 'bim'].flatMap(b => Object.keys(rekod(s, b).h))); let n = 0, x = ada.has(t) ? t : tambahHari(t, -1);
  while (ada.has(x)) { n++; x = tambahHari(x, -1); } return n;
}

export const BARU = 5, ULANG = 8;
/** Sesi kira-kira 5 minit: ulang kaji yang sampai tarikh, kemudian ayat baharu daripada tajuk dipilih atau tajuk pertama belum siap. */
export function sesi(s, b, tahap, pilih, t = iso()) {
  const k = rekod(s, b).k, sumber = pilih ? [cariTajuk(pilih, b)].filter(Boolean) : tajuk(tahap, b), semua = sumber.flatMap(idTajuk);
  const baru = semua.filter(id => !k[id]).slice(0, BARU), perlu = perluUlang(s, b, t).filter(id => !pilih || semua.includes(id)).slice(0, ULANG);
  // Tajuk sudah habis: latih semula ayat yang paling lemah.
  const lain = !baru.length && !perlu.length ? semua.slice().sort((x, y) => k[x][0] - k[y][0]).slice(0, ULANG) : [];
  return { baru, ulang: [...perlu, ...lain] };
}
/** Empat pilihan dari tajuk yang sama dahulu; maksud dan tulisan tidak berulang. */
export function pilihan4(id, b, rawak = Math.random) {
  const j = kad(id, b), t0 = cariTajuk(id.split('.')[0], b), kocok = a => a.map(x => [rawak(), x]).sort((x, y) => x[0] - y[0]).map(x => x[1]), out = [j];
  for (const x of [...kocok(idTajuk(t0)), ...kocok(tajuk(t0.tahap, b).flatMap(idTajuk))].map(i => kad(i, b))) if (out.length < 4 && !out.some(y => y.ms === x.ms || y.t === x.t)) out.push(x);
  return kocok(out);
}

/* ---------- Bahasa isyarat (BIM) ---------- */
// Nama bahagian laman rasmi BIM Sign Bank. Setiap perkataan: Melayu=alamat rujukan laman.
export const BIM = [
  ['abjad', 'Abjad jari', 'a', 'general/alphabets', 'A=A|B=B|C=C|D=D|E=E|F=F|G=G|H=H|I=I (the ninth letter of the alphabet)|J=J|K=K|L=L|M=M|N=N|O=O|P=P|Q=Q|R=R|S=S|T=T|U=U|V=V|W=W|X=X|Y=Y|Z=Z'],
  ['angka', 'Angka', 'a', 'general/numbers', '1=One, 1|2=Two, 2|3=Three, 3|4=Four, 4|5=Five, 5|6=Six, 6|7=Seven, 7|8=Eight, 8|9=Nine, 9|10=Ten, 10|20=Twenty|100=One Hundred'],
  ['ucap', 'Salam dan ucapan', 'a', 'conversation/greetings', 'Assalamualaikum=Peace be Upon You|Waalaikumussalam=And unto you peace|Hai=Hi, Hello|Apa khabar=How are you|Khabar baik=Fine|Terima kasih=Thank You|Sama-sama=You Are Welcome|Maaf=Sorry|Tolong=Please|Selamat pagi=Good Morning|Selamat malam=Good Night|Selamat jalan=Good Bye|Tahniah=Congratulations'],
  ['orang', 'Saya dan awak', 'a', 'people/pronouns', 'Saya=I, Me|Awak=You|Dia=He, She|Kami=We|Mereka=They|Nama=Name'],
  ['bantu', 'Ya, tidak, boleh', 'a', 'conversation/auxiliary', 'Ya=Yes|Tidak=No|Boleh=Can|Tidak boleh=Cannot|Hendak=Want|Perlu=Need, Necessary|Ada=Have|Tidak ada=Don\'t have|Sudah=Already|Belum=Not yet|Jangan=Do not|Mungkin=Maybe, Perhaps'],
  ['keluarga', 'Keluarga', 'a', 'people/family', 'Suami=Husband|Isteri=Wife|Ayah=Father, Dad|Ibu=Mother, Mom|Anak=Child|Abang=Elder brother|Kakak=Elder sister|Datuk=Grandfather|Nenek=Grandmother|Keluarga=Family|Kawan=Friend'],
  ['tanya', 'Kata tanya', 'l', 'conversation/question', 'Apa=What|Siapa=Who|Bila=When|Mana=Where|Mengapa=Why|Bagaimana=How|Berapa=How many|Yang mana=Which|Tanya=Ask'],
  ['kerja', 'Kata kerja harian', 'l', 'daily-life/verbs', 'Makan=Eat, Food|Minum=Drink, Drinks|Tidur=Sleep|Bangun tidur=Wake up (from sleep)|Mandi=Bath, to bath|Masak=Cook|Kerja=Work|Jumpa=Meet|Tunggu=Wait|Tolong (bantu)=Help, Assist|Beri=Give|Panggil=Call, Come here|Rehat=Rest|Pandu=Drive|Lihat=See, Look'],
  ['rasa', 'Perasaan', 'l', 'daily-life/feelings', 'Saya sayang awak=I love you|Gembira=Happy|Sedih=Sad|Marah=Angry|Risau=Worried|Letih=Tired|Mengantuk=Sleepy|Suka=Like|Tidak suka=Dislike|Rindu=Miss (Feeling)|Bangga=Proud|Tenang=Calm|Sabar=Patient'],
  ['ungkap', 'Ungkapan berbual', 'l', 'daily-life/expressive', 'Tidak apa=Never mind|Cepat=Hurry|Ingin tahu=Curious|Tidak pasti=Unsure|Sudah lama=Been a long time|Sudah terlambat=It\'s too late|Main-main saja=Just kidding|Oh, begitu rupanya=Oh! I see|Tidak dapat ingat=Can\'t remember|Terpulang kepada=Up to (I)|Sukar difahami=Difficult to understand|Balik ke rumah=Going home'],
].map(([k, nama, tahap, laluan, x]) => ({ k, nama, tahap, item: x.split('|').map(y => { const i = y.indexOf('='), en = y.slice(i + 1); return { t: y.slice(0, i), url: `https://bimsignbank.org/groups/${laluan}/${encodeURIComponent(en)}` }; }) }));
export const isyaratHuruf = c => BIM[0].item.find(x => x.t === c.toUpperCase());
export async function togolIsyarat(s, id, t = iso()) { const d = rekod(s, 'bim'), k = { ...d.k }, ada = !!k[id]; if (ada) delete k[id]; else k[id] = [0, t]; await simpan(s, 'bim', { k, h: ada ? d.h : { ...d.h, [t]: (d.h[t] || 0) + 1 } }); return !ada; }
