// Cara tulis huruf Mandarin. Garisan dilukis sendiri sebagai titik pada petak 100 x 100, mengikut urutan biasa. Tiada paparan di sini.
import * as D from './data.js';
import { iso } from './kira.js';
// huruf | pinyin | maksud | garisan (dipisah /)
export const AKSARA = `一|yī|satu|12,50 88,50
二|èr|dua|25,32 75,32/12,72 88,72
三|sān|tiga|22,24 78,24/28,49 72,49/12,76 88,76
十|shí|sepuluh|12,45 88,45/50,12 50,90
八|bā|lapan|40,24 34,56 12,84/54,20 66,56 90,84
人|rén|orang|50,14 46,45 14,86/49,40 62,65 88,86
大|dà|besar|12,38 88,38/50,12 47,50 14,88/50,42 64,68 88,88
小|xiǎo|kecil|50,12 50,86 40,80/32,40 16,66/66,38 86,64
口|kǒu|mulut|24,26 24,80/24,26 76,26 76,80/24,76 76,76
日|rì|matahari, hari|28,16 28,86/28,16 72,16 72,86/28,50 72,50/28,82 72,82
月|yuè|bulan|32,14 32,55 18,88/32,14 72,14 72,86 62,82/32,36 72,36/32,58 72,58
工|gōng|kerja|22,22 78,22/50,22 50,80/12,80 88,80
土|tǔ|tanah|24,40 76,40/50,14 50,82/12,82 88,82
王|wáng|raja, nama keluarga Wong|20,20 80,20/24,48 76,48/50,20 50,80/12,80 88,80
上|shàng|atas|50,14 50,82/50,44 80,44/12,82 88,82
下|xià|bawah|12,20 88,20/50,20 50,90/52,42 76,58
中|zhōng|tengah|20,34 20,64/20,34 80,34 80,64/20,62 80,62/50,10 50,92
木|mù|kayu|12,36 88,36/50,10 50,90/48,38 14,78/52,38 86,78
天|tiān|langit, hari|22,22 78,22/12,46 88,46/50,22 46,56 14,90/50,48 64,70 88,90
山|shān|gunung|50,14 50,80/20,40 20,80 80,80/80,38 80,84
水|shuǐ|air|50,10 50,88 40,82/16,36 42,36 16,76/82,28 56,46/54,44 88,82
火|huǒ|api|26,34 34,54/76,30 66,50/50,12 48,50 16,88/50,50 86,88
四|sì|empat|18,24 18,82/18,24 82,24 82,82/40,24 38,44 26,60/58,24 58,56 74,56/18,78 82,78
五|wǔ|lima|20,18 80,18/46,18 38,82/24,46 70,46 66,82/10,82 90,82
六|liù|enam|50,10 54,22/10,36 90,36/38,50 16,86/60,50 84,86
七|qī|tujuh|12,46 88,36/44,12 44,80 84,80 84,70
九|jiǔ|sembilan|42,12 38,50 12,88/18,36 66,36 66,84 90,84 90,72
女|nǚ|perempuan|46,12 28,56 74,88/68,34 54,66 20,90/12,38 88,38
子|zǐ|anak|26,18 74,18 50,42/50,42 52,86 38,80/12,52 88,52
好|hǎo|baik|28,14 16,56 46,84/42,34 30,66 10,88/6,42 48,36/54,20 88,20 72,42/72,42 74,84 62,78/52,54 96,54`.split('\n').map(l => { const [h, p, m, g] = l.split('|'); return { h, p, m, g: g.split('/').map(x => x.split(' ').map(y => y.split(',').map(Number))) }; });
export const PERATURAN = ['Atas dahulu, kemudian bawah: 三', 'Kiri dahulu, kemudian kanan: 八', 'Garis mendatar dahulu, kemudian menegak: 十', 'Serong kiri dahulu, kemudian serong kanan: 人', 'Luar dahulu, kemudian dalam: 月', 'Garis penutup bawah ditulis akhir: 日', 'Tengah dahulu jika kiri dan kanan seimbang: 小'];
const jarak = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const panjang = g => g.slice(1).reduce((n, p, i) => n + jarak(g[i], p), 0);
/** Bandingkan lukisan jari dengan satu garisan: mula, hujung dan panjang yang hampir sama. */
export function padan(lukis, g) { if (lukis.length < 2) return false; const l = panjang(lukis), p = panjang(g); return jarak(lukis[0], g[0]) < 26 && jarak(lukis.at(-1), g.at(-1)) < 28 && l > p * .5 && l < p * 1.8; }
const id = s => `tuliszh-${s}`;
export const siap = s => { const r = D.rekod.get(id(s)); return r && !r.padam ? r.data.siap || [] : []; };
export const tanda = (s, h) => siap(s).includes(h) ? Promise.resolve() : D.simpan({ id: id(s), jenis: 'TABIAT', pemilik: s, tarikh: iso(), data: { jenis: 'tuliszh', siap: [...siap(s), h] } });
