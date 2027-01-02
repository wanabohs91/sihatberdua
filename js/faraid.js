// Anggaran faraid asas: pasangan, anak, ibu bapa dan adik-beradik seibu sebapa. Bahagian dikira dalam per 24. Tiada paparan di sini.
/** d: { jantina: si mati 'L'|'P', pasangan, lelaki, perempuan, bapa, ibu, abang, kakak } -> { asal, aul, baris: [{ nama, orang, bhg, sebab }], baki } */
export function kira(d) {
  const n = k => { const v = Math.floor(+d[k] || 0); if (v < 0 || v > 30) throw new Error('Semak bilangan waris.'); return v; };
  const psg = Math.min(d.jantina === 'L' ? 4 : 1, n('pasangan')), L = n('lelaki'), P = n('perempuan'), bapa = d.bapa ? 1 : 0, ibu = d.ibu ? 1 : 0, ab = n('abang'), ka = n('kakak'), anak = L + P, b = [];
  if (!(psg + anak + bapa + ibu + ab + ka)) throw new Error('Isi sekurang-kurangnya seorang waris.');
  const fardu = (k, nama, orang, bhg, sebab) => orang && b.push({ k, nama, orang, bhg, sebab });
  const isteri = d.jantina === 'L', sp = psg ? (isteri ? (anak ? 3 : 6) : anak ? 6 : 12) : 0;
  fardu('psg', isteri ? 'Isteri' : 'Suami', psg, sp, isteri ? (anak ? '1/8 kerana ada anak' : '1/4 kerana tiada anak') : anak ? '1/4 kerana ada anak' : '1/2 kerana tiada anak');
  if (ibu) { const bersama = bapa && sp && !anak && ab + ka < 2; fardu('ibu', 'Ibu', 1, anak || ab + ka >= 2 ? 4 : bersama ? (24 - sp) / 3 : 8, anak ? '1/6 kerana ada anak' : ab + ka >= 2 ? '1/6 kerana ada dua adik-beradik atau lebih' : bersama ? '1/3 daripada baki selepas pasangan' : '1/3 kerana tiada anak'); }
  if (bapa && anak) fardu('bapa', 'Bapa', 1, 4, '1/6 kerana ada anak');
  if (P && !L) fardu('p', 'Anak perempuan', P, P === 1 ? 12 : 16, P === 1 ? '1/2, seorang tanpa anak lelaki' : '2/3 dikongsi, tanpa anak lelaki');
  const adik = !bapa && !L; // adik-beradik terhalang oleh bapa atau anak lelaki
  if (adik && ka && !ab && !P) fardu('ka', 'Adik-beradik perempuan', ka, ka === 1 ? 12 : 16, ka === 1 ? '1/2' : '2/3 dikongsi');
  const jum = b.reduce((a, x) => a + x.bhg, 0), asal = Math.max(24, jum); let baki = asal - jum;
  const ambil = (senarai) => { const unit = senarai.reduce((a, x) => a + x[2] * x[3], 0); for (const [k, nama, orang, w, sebab] of senarai) { if (!orang) continue; const bhg = baki * orang * w / unit, ada = b.find(x => x.k === k); if (ada) { ada.bhg += bhg; if (baki) ada.sebab += ' dan baki'; } else b.push({ k, nama, orang, bhg, sebab }); } baki = 0; };
  if (L) ambil([['l', 'Anak lelaki', L, 2, P ? 'Baki, dua bahagian seorang' : 'Baki'], ['p', 'Anak perempuan', P, 1, 'Baki, satu bahagian seorang']]);
  else if (bapa) ambil([['bapa', 'Bapa', 1, 1, 'Baki sebagai asabah']]);
  else if (ab) ambil([['ab', 'Adik-beradik lelaki', ab, 2, ka ? 'Baki, dua bahagian seorang' : 'Baki'], ['ka', 'Adik-beradik perempuan', ka, 1, 'Baki, satu bahagian seorang']]);
  else if (ka && P) ambil([['ka', 'Adik-beradik perempuan', ka, 1, 'Baki bersama anak perempuan']]);
  return { asal, aul: jum > 24, baris: b.map(({ k, ...x }) => x), baki, terhalang: !adik && ab + ka > 0 };
}
/** Harta bersih selepas hutang dan wasiat. Wasiat dihadkan kepada satu pertiga. */
export function bersih(harta, tolak, wasiat) { const a = (+harta || 0) - (+tolak || 0); if (!(+harta > 0)) throw new Error('Isi jumlah harta.'); if (a <= 0) throw new Error('Harta habis untuk hutang dan kos. Tiada baki untuk dibahagi.'); const had = a / 3, w = Math.min(had, Math.max(0, +wasiat || 0)); return { bersih: a - w, wasiat: w, dihadkan: (+wasiat || 0) > had }; }
const fpb = (a, b) => b ? fpb(b, a % b) : a;
/** Pecahan ringkas bagi bahagian seorang. */
export function pecahan(bhg, asal, orang = 1) { const skala = 1e6, p = Math.round(bhg * skala), q = Math.round(asal * orang * skala); for (let d = 1; d <= 3000; d++) { const x = p / q * d; if (Math.abs(x - Math.round(x)) < 1e-6 && Math.round(x)) { const g = fpb(Math.round(x), d); return `${Math.round(x) / g}/${d / g}`; } } return `${(p / q * 100).toFixed(2)}%`; }
