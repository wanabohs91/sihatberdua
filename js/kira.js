// Kiraan: tarikh, kesihatan, kardio, streak dan auto senaman. Tiada paparan di sini.
import { SENAMAN, PETA, KARDIO, INTENSITI, OTOT, perluElak } from './senaman.js';
import { senarai, profil } from './data.js';

const dua = n => String(n).padStart(2, '0');
export const iso = (d = new Date()) => `${d.getFullYear()}-${dua(d.getMonth() + 1)}-${dua(d.getDate())}`;
export const dariIso = s => new Date(s + 'T12:00:00');
export const tambahHari = (s, n) => { const d = dariIso(s); d.setDate(d.getDate() + n); return iso(d); };
export const bezaHari = (a, b) => Math.round((dariIso(b) - dariIso(a)) / 864e5);
export const isnin = s => tambahHari(s, -((dariIso(s).getDay() + 6) % 7));
export const tarikhPapar = (s, p = { day: 'numeric', month: 'short' }) => dariIso(s).toLocaleDateString('ms-MY', p);
export const minSaat = m => { const s = Math.round(m * 60); return `${Math.floor(s / 60)}:${dua(s % 60)}`; };
export const no = (x, d = 1) => (+x).toLocaleString('en-MY', { maximumFractionDigits: d });

/* ---------- Badan ---------- */

export const beratKini = s => senarai('BERAT', s).find(r => r.data.kg)?.data.kg || +profil(s).berat || null;
export const bmi = (kg, cm) => kg && cm ? kg / (cm / 100) ** 2 : null;
// Had tindakan untuk penduduk Asia (WHO): 23 dan 27.5
export const tahapBmi = b => b < 18.5 ? 'Kurang berat' : b < 23 ? 'Normal' : b < 27.5 ? 'Lebih berat' : 'Obes';

/** Body fat terkini daripada penimbang (rujukan sahaja). */
export const lemakKini = s => senarai('BERAT', s).find(r => r.data.lemak)?.data.lemak || null;
// Julat umum dewasa (American Council on Exercise). Jantina perlu diisi.
export const tahapLemak = (x, j) => { const h = { L: [6, 18, 25], P: [14, 25, 32] }[j]; return !x || !h ? '' : x < h[0] ? 'Terlalu rendah' : x < h[1] ? 'Cergas' : x < h[2] ? 'Sederhana' : 'Tinggi'; };
/** Ringkasan badan: BMI, tahap, dan jisim lemak jika berat serta body fat ada. */
export function badan(kg, lemak, p) {
  const b = bmi(kg, p.tinggi);
  return { bmi: b, tahapBmi: b ? tahapBmi(b) : '', lemak: lemak || null, tahapLemak: tahapLemak(lemak, p.jantina), kgLemak: kg && lemak ? kg * lemak / 100 : null };
}

export function sasaranKalori(s) {
  const p = profil(s), kg = beratKini(s);
  if (!kg || !p.tinggi || !p.umur || !p.jantina) return null;
  const kekal = (10 * kg + 6.25 * p.tinggi - 5 * p.umur + (p.jantina === 'L' ? 5 : -161)) * 1.4;
  const min = p.jantina === 'L' ? 1500 : 1200;
  const turun = !p.modKekal && p.sasaranBerat && p.sasaranBerat < kg && bmi(kg, p.tinggi) >= 18.5;
  return { kekal: Math.round(kekal / 10) * 10, sasaran: Math.max(min, Math.round((kekal - (turun ? 500 : 0)) / 10) * 10), min, turun };
}

/* ---------- Kardio ---------- */

export const hrMax = s => profil(s).umur ? 220 - profil(s).umur : null;
export function zonHr(hr, s) {
  const m = hrMax(s);
  if (!hr || !m) return null;
  return Math.min(5, Math.max(0, Math.floor(hr / m * 10) - 4)); // 0 = bawah 50%
}
export const pace = d => d.km > 0 && d.minit > 0 ? d.minit / d.km : null;
export const hadKardio = (nama, s) => profil(s).had?.[nama] || KARDIO[nama]?.had;

export function tahapKardio(d, s) {
  const k = KARDIO[d.aktiviti] || KARDIO['Lain-lain'], had = hadKardio(d.aktiviti, s), p = pace(d);
  if (p && k.ukur === 'pace') return p > had[0] ? 0 : p >= had[1] ? 1 : 2;
  if (p && k.ukur === 'laju') return 60 / p < had[0] ? 0 : 60 / p <= had[1] ? 1 : 2;
  if (p && k.ukur === 'renang') return p / 10 > 3 ? 0 : p / 10 >= 2 ? 1 : 2;
  if (d.lompat && k.ukur === 'lompat') { const l = d.lompat / d.minit; return l < 100 ? 0 : l <= 120 ? 1 : 2; }
  const z = (!d.ukurSiapa || d.ukurSiapa === s) ? zonHr(d.hr, s) : null;
  if (z !== null) return z <= 2 ? 0 : z === 3 ? 1 : 2;
  if (d.skala) return d.skala <= 3 ? 0 : d.skala <= 6 ? 1 : 2;
  return 1;
}
export const NAMA_TAHAP = ['Ringan', 'Sederhana', 'Laju'];

export function kalori(r, s) {
  const d = r.data, kg = beratKini(s);
  if (r.jenis === 'KARDIO') {
    if (d.kal && (!d.ukurSiapa || d.ukurSiapa === s)) return d.kal;
    if (!kg) return null;
    return Math.round((KARDIO[d.aktiviti] || KARDIO['Lain-lain']).met[tahapKardio(d, s)] * kg * d.minit / 60);
  }
  return kg ? Math.round((d.met || 5) * kg * (d.minit || 0) / 60) : null;
}

/** Banding dengan sesi sebelum ini dan rekod terbaik bagi aktiviti yang sama. */
export function bandingKardio(d, s, id, tarikh) {
  const lain = senarai('KARDIO', s).filter(r => r.id !== id && r.data.aktiviti === d.aktiviti);
  const lepas = lain.find(r => !tarikh || r.tarikh <= tarikh)?.data, p = pace(d), hasil = [];
  if (lepas) {
    const m = d.minit - lepas.minit;
    if (m) hasil.push(`${no(Math.abs(m))} minit ${m > 0 ? 'lebih lama' : 'lebih singkat'} dari sesi lepas`);
    const q = pace(lepas);
    if (p && q && Math.abs(p - q) * 60 >= 1) hasil.push(`${minSaat(Math.abs(p - q))} sekilometer ${p < q ? 'lebih laju' : 'lebih perlahan'}`);
  }
  const terbaik = [];
  if (lain.length) {
    if (d.km > Math.max(0, ...lain.map(r => r.data.km || 0))) terbaik.push('jarak terjauh');
    const laju = lain.filter(r => r.data.km >= 1).map(r => pace(r.data));
    if (p && d.km >= 1 && laju.length && p < Math.min(...laju)) terbaik.push('pace terpantas');
  }
  return { hasil, terbaik };
}

export function rekodTerbaik(s) {
  const kumpul = {};
  senarai('KARDIO', s).forEach(({ data: d }) => {
    const k = kumpul[d.aktiviti] ||= { minit: 0, km: 0, pace: Infinity };
    k.minit = Math.max(k.minit, d.minit || 0);
    k.km = Math.max(k.km, d.km || 0);
    if (d.km >= 1) k.pace = Math.min(k.pace, pace(d));
  });
  return kumpul;
}

/* ---------- Aktiviti ---------- */

export const aktiviti = s => [...senarai('SENAMAN', s), ...senarai('KARDIO', s)].sort((a, b) => b.tarikh.localeCompare(a.tarikh) || b.ubah - a.ubah);
export const jumlahMinit = (s, dari, hingga) => Math.round(aktiviti(s).filter(r => r.tarikh >= dari && r.tarikh <= hingga).reduce((j, r) => j + (r.data.minit || 0), 0));
export const dalamCuti = (s, t) => (profil(s).cuti || []).some(c => t >= c.dari && t <= (c.hingga || '9999-12-31'));

/** Streak: hari aktif berturutan. Sehingga 2 hari rehat, dan hari cuti atau sakit, tidak memutuskannya. */
export function streak(s) {
  const hari = new Set(aktiviti(s).map(r => r.tarikh));
  if (!hari.size) return 0;
  const awal = [...hari].sort()[0];
  let n = 0, rehat = 0;
  for (let t = iso(); t >= awal; t = tambahHari(t, -1)) {
    if (hari.has(t)) { n++; rehat = 0; }
    else if (!dalamCuti(s, t) && t !== iso() && ++rehat > 2) break;
  }
  return n;
}

export function hariBerturut(s) {
  const hari = new Set(senarai('SENAMAN', s).map(r => r.tarikh));
  let t = hari.has(iso()) ? iso() : tambahHari(iso(), -1), n = 0;
  while (hari.has(t)) { n++; t = tambahHari(t, -1); }
  return n;
}

export function kaliTerakhir(s) {
  const p = {};
  senarai('SENAMAN', s).forEach(r => (r.data.item || []).forEach(i => { if (!p[i.id] || r.tarikh > p[i.id]) p[i.id] = r.tarikh; }));
  return p;
}
export const bebanMinggu = (s, dari, hingga) => senarai('SENAMAN', s).filter(r => r.tarikh >= dari && r.tarikh <= hingga)
  .reduce((j, r) => j + (r.data.item || []).reduce((k, i) => k + (i.kg || 0) * (i.set || 0) * (i.ulang || 0), 0), 0);

export function kiraanOtot(s, hari = 14) {
  const dari = tambahHari(iso(), -hari), k = Object.fromEntries(OTOT.map(o => [o, 0]));
  senarai('SENAMAN', s).filter(r => r.tarikh >= dari).forEach(r => (r.data.item || []).forEach(i => { if (PETA[i.id]) k[PETA[i.id].otot]++; }));
  return k;
}

export function beratAkhir(s, id) {
  const sesi = senarai('SENAMAN', s).map(r => ({ rasa: r.data.rasa, ...(r.data.item || []).find(i => i.id === id) })).filter(i => i.kg);
  if (!sesi.length) return { kg: null };
  const [x, y] = sesi;
  const naik = y && x.kg === y.kg && [x, y].every(i => i.rasa === 'ringan' && (i.ulang || 0) >= 10);
  return { kg: x.kg, naik: naik ? (x.kg < 12 ? 12 : x.kg + 2) : null };
}

/** Otot yang mendominasi cycle, jika lebih separuh. */
export function tertumpu(ids) {
  if (ids.length < 3) return null;
  const k = {};
  ids.forEach(i => { const o = PETA[i]?.otot; k[o] = (k[o] || 0) + 1; });
  const [o, n] = Object.entries(k).sort((a, b) => b[1] - a[1])[0];
  return n / ids.length > 0.5 ? o : null;
}

/** Auto senaman: elak senaman semalam, utamakan otot yang jarang dilatih. kunci = senarai id yang dikekalkan. */
export function auto({ siapa, minit, alat, tahap = 2, intensiti = 'sederhana', kunci = [], bilangan, elak = [] }) {
  const set = INTENSITI[intensiti], p = profil(siapa), akhir = kaliTerakhir(siapa), kini = iso();
  const cycle = minit <= 5 ? 1 : Math.min(set.cycle, Math.max(2, Math.floor(minit / 4)));
  const n = bilangan || Math.max(3, Math.round(minit / cycle));
  const otot = kiraanOtot(siapa), dipilih = [...kunci].slice(0, n), guna = {};
  dipilih.forEach(i => { guna[PETA[i].otot] = (guna[PETA[i].otot] || 0) + 1; });
  let calon = SENAMAN.filter(s => alat.includes(s.alat) && s.tahap <= tahap && !perluElak(s, p.cedera) && !dipilih.includes(s.id) && !elak.includes(s.id));
  const segar = calon.filter(s => !akhir[s.id] || bezaHari(akhir[s.id], kini) > 1);
  if (segar.length >= n) calon = segar;
  while (dipilih.length < n && calon.length) {
    const skor = s => (otot[s.otot] || 0) + 4 * (guna[s.otot] || 0) + (s.anim ? -0.7 : 0) + (s.otot === 'postur' ? 2 : 0) + Math.random() * 3;
    const s = calon.map(c => [skor(c), c]).sort((a, b) => a[0] - b[0])[0][1];
    dipilih.push(s.id);
    guna[s.otot] = (guna[s.otot] || 0) + 1;
    calon = calon.filter(c => c !== s);
  }
  return { ids: dipilih, cycle };
}

/** Garis trend lurus (least squares). titik: [{x, y}] */
export function trend(titik) {
  const n = titik.length;
  if (n < 3) return null;
  const mx = titik.reduce((a, t) => a + t.x, 0) / n, my = titik.reduce((a, t) => a + t.y, 0) / n;
  const b = titik.reduce((a, t) => a + (t.x - mx) ** 2, 0);
  if (!b) return null;
  const m = titik.reduce((a, t) => a + (t.x - mx) * (t.y - my), 0) / b;
  return { m, c: my - m * mx };
}
