// Mod Ramadan dan Syawal: tarikh, waktu solat ikut zon JAKIM, jejak puasa dan puasa ganti. Tiada paparan di sini.
import * as D from './data.js';
import { iso, tambahHari, bezaHari } from './kira.js';

// Tarikh dijangka. Boleh diubah dalam apps selepas pengumuman rasmi.
const JANGKA = { 2027: { mula: '2027-02-08', tamat: '2027-03-09' }, 2028: { mula: '2028-01-28', tamat: '2028-02-26' } };
export const SASAR_AIR = 8, MUKA_QURAN = 604;

export const tetapan = () => D.rekod.get('puasa-tetapan')?.data || {};
export const simpanTetapan = d => D.simpan({ id: 'puasa-tetapan', jenis: 'PUASA', pemilik: 'berdua', data: { jenis: 'tetapan', ...tetapan(), ...d } });

export const semuaJulat = () => Object.entries({ ...JANGKA, ...(tetapan().tarikh || {}) }).sort((a, b) => a[0] - b[0])
  .map(([tahun, j]) => ({ tahun, ...j, disahkan: !!tetapan().tarikh?.[tahun] }));
/** Ramadan semasa atau yang akan datang (termasuk 29 hari Syawal selepasnya). */
export const julat = (hari = iso()) => semuaJulat().find(j => tambahHari(j.tamat, 29) >= hari) || null;
export const dalamRamadan = t => semuaJulat().some(j => t >= j.mula && t <= j.tamat);

/** 'ramadan', 'syawal' atau ''. cuba = tarikh percubaan pada telefon ini sahaja. */
export function mod(hari = iso()) {
  if (D.meta.tetapan.cubaRamadan === hari) return 'ramadan';
  const j = julat(hari);
  if (tetapan().mati || !j || hari < j.mula) return '';
  return hari <= j.tamat ? 'ramadan' : 'syawal';
}

/* ---------- Waktu solat ---------- */

const NAMA = { imsak: 'imsak', fajr: 'subuh', syuruk: 'syuruk', dhuhr: 'zohor', asr: 'asar', maghrib: 'maghrib', isha: 'isyak' };
export const SOLAT = [['imsak', 'Imsak'], ['subuh', 'Subuh'], ['syuruk', 'Syuruk'], ['zohor', 'Zohor'], ['asar', 'Asar'], ['maghrib', 'Maghrib'], ['isyak', 'Isyak']];

/** Tukar jawapan API kepada { 'YYYY-MM-DD': { imsak, subuh, ..., hijri } }. Buang hari yang tidak lengkap. */
export function bacaWaktu(j, bulan) {
  const h = {};
  for (const p of Array.isArray(j?.prayers) ? j.prayers : []) {
    const w = {};
    for (const [k, n] of Object.entries(NAMA)) if (Number.isFinite(p[k])) w[n] = p[k];
    if (!(p.day >= 1 && p.day <= 31) || Object.keys(w).length < 7) continue;
    if (/^\d{4}-\d{2}-\d{2}$/.test(p.hijri)) w.hijri = p.hijri;
    h[`${bulan}-${String(p.day).padStart(2, '0')}`] = w;
  }
  return h;
}
const BLN = { jan: 1, feb: 2, mac: 3, mar: 3, apr: 4, mei: 5, may: 5, jun: 6, jul: 7, ogo: 8, aug: 8, sep: 9, okt: 10, oct: 10, nov: 11, dis: 12, dec: 12 };
/** Jawapan rasmi e-Solat JAKIM: tarikh '08-Feb-2027' dan waktu '06:08:00' (waktu Malaysia). */
export function bacaJakim(j, bulan) {
  const h = {};
  for (const p of Array.isArray(j?.prayerTime) ? j.prayerTime : []) {
    const [d, b, y] = String(p.date).split('-'), t = `${y}-${String(BLN[b?.slice(0, 3).toLowerCase()]).padStart(2, '0')}-${d}`, w = {};
    if (!/^\d{4}-\d{2}-\d{2}$/.test(t) || t.slice(0, 7) !== bulan) continue;
    for (const [k, n] of Object.entries(NAMA)) if (/^\d{2}:\d{2}:\d{2}$/.test(p[k])) w[n] = Date.parse(`${t}T${p[k]}+08:00`) / 1000;
    if (Object.keys(w).length < 7) continue;
    if (/^\d{4}-\d{2}-\d{2}$/.test(p.hijri)) w.hijri = p.hijri;
    h[t] = w;
  }
  return h;
}
/** Sumber rasmi dahulu, kemudian waktusolat.app. Hanya kod zon dan bulan dihantar. */
async function ambilBulan(zon, b) {
  const [y, m] = b.split('-').map(Number), z = encodeURIComponent(zon), hujung = new Date(y, m, 0).getDate();
  const cuba = async (url, x, baca) => {
    try {
      const r = await fetch(url, { credentials: 'omit', signal: AbortSignal.timeout(15000), ...x }), hari = r.ok ? baca(await r.json(), b) : {};
      return Object.keys(hari).length === hujung ? hari : null;
    } catch { return null; }
  };
  return await cuba(`https://www.e-solat.gov.my/index.php?r=esolatApi/takwimsolat&period=duration&zone=${z}`, { method: 'POST', body: new URLSearchParams({ datestart: `${b}-01`, dateend: `${b}-${hujung}` }) }, bacaJakim)
    || cuba(`https://api.waktusolat.app/v2/solat/${z}?year=${y}&month=${m}`, {}, bacaWaktu);
}
export const waktu = hari => { const w = D.meta.waktu; return w && w.zon === tetapan().zon ? w.bulan[hari.slice(0, 7)]?.hari[hari] || null : null; };

function bulanPerlu(hari) {
  const s = new Set([hari.slice(0, 7), tambahHari(hari, 12).slice(0, 7)]), j = julat(hari);
  if (j && bezaHari(hari, j.mula) <= 75) [j.mula, j.tamat, tambahHari(j.tamat, 1)].forEach(t => s.add(t.slice(0, 7)));
  return [...s];
}
let sedang = null, cubaAkhir = 0, zonAkhir = '';
/** Muat turun waktu yang belum ada atau sudah seminggu. Pulangkan true jika ada yang baharu. */
export function muatWaktu() {
  const zon = tetapan().zon;
  if (!zon || !navigator.onLine) return Promise.resolve(false);
  if (zon === zonAkhir && Date.now() - cubaAkhir < 60000) return Promise.resolve(false);
  return sedang ||= (async () => {
    zonAkhir = zon; cubaAkhir = Date.now();
    const lama = D.meta.waktu?.zon === zon ? D.meta.waktu.bulan : {}, perlu = bulanPerlu(iso()), bulan = {};
    let baharu = false;
    await Promise.all(perlu.map(async b => {
      if (lama[b]) bulan[b] = lama[b];
      if (lama[b] && Date.now() - lama[b].ambil < 6048e5) return;
      const hari = await ambilBulan(zon, b); // jika gagal, guna salinan lama
      if (hari) { bulan[b] = { ambil: Date.now(), hari }; baharu = true; }
    }));
    if (baharu && tetapan().zon === zon) { D.meta.waktu = { zon, bulan }; await D.simpanMeta(); }
    return baharu;
  })().finally(() => { sedang = null; });
}

/** Kiraan detik seterusnya: imsak, kemudian berbuka, kemudian imsak esok. */
export function seterusnya(kini = Date.now()) {
  const hari = iso(new Date(kini)), t = kini / 1000, w = waktu(hari);
  if (!w) return null;
  if (t < w.imsak) return { nama: 'Imsak', masa: w.imsak };
  if (t < w.maghrib) return { nama: 'Berbuka', masa: w.maghrib };
  const e = waktu(tambahHari(hari, 1));
  return e ? { nama: 'Imsak', masa: e.imsak } : null;
}
/** Malam yang sedang dijejaki: sebelum subuh masih dikira malam semalam. */
export function tarikhMalam(kini = Date.now()) {
  const d = new Date(kini), hari = iso(d), w = waktu(hari);
  return (w ? kini / 1000 < w.subuh : d.getHours() < 6) ? tambahHari(hari, -1) : hari;
}

/* ---------- Jejak ---------- */

export const jejak = (s, t) => { const r = D.rekod.get(`puasa-${s}-${t}`); return r && !r.padam ? r.data : {}; };
export const simpanJejak = (s, t, d) => D.simpan({ id: `puasa-${s}-${t}`, jenis: 'PUASA', pemilik: s, tarikh: t, data: { jenis: 'hari', ...jejak(s, t), ...d } });
const milik = (s, jenis) => D.senarai('PUASA', s).filter(r => r.pemilik === s && r.data.jenis === jenis);
export const ada = (jenis, s, t) => { const r = D.rekod.get(`${jenis}-${s}-${t}`); return !!r && !r.padam; };
export const togol = (jenis, s, t) => D.simpan({ id: `${jenis}-${s}-${t}`, jenis: 'PUASA', pemilik: s, tarikh: t, data: { jenis }, padam: ada(jenis, s, t) });

export function ringkasan(s, j) {
  const h = milik(s, 'hari').filter(r => r.tarikh >= j.mula && r.tarikh <= j.tamat).map(r => r.data);
  return { puasa: h.filter(d => d.status === 'puasa').length, tak: h.filter(d => d.status === 'tak').length,
    terawih: h.filter(d => d.terawih > 0).length, tadarus: h.reduce((a, d) => a + (d.tadarus || 0), 0) };
}
/** Hari perlu ganti = baki lama yang diisi sendiri + hari "tak puasa" dalam Ramadan - hari yang sudah diganti. */
export function ganti(s) {
  const lama = D.rekod.get(`gantibaki-${s}`)?.data.n || 0;
  const tak = milik(s, 'hari').filter(r => r.data.status === 'tak' && dalamRamadan(r.tarikh)).length, siap = milik(s, 'ganti').length;
  return { lama, tak, siap, baki: Math.max(0, lama + tak - siap) };
}
export const simpanBaki = (s, n) => D.simpan({ id: `gantibaki-${s}`, jenis: 'PUASA', pemilik: s, data: { jenis: 'baki', n } });
export const enam = (s, j) => milik(s, 'syawal').filter(r => r.tarikh > j.tamat && r.tarikh <= tambahHari(j.tamat, 30)).length;

/** Sebab hari itu tidak sesuai untuk puasa ganti atau sunat, atau ''. */
export function halangan(t) {
  if (dalamRamadan(t)) return 'Hari ini dalam bulan Ramadan.';
  const h = waktu(t)?.hijri?.slice(5);
  if (h === '10-01' || semuaJulat().some(j => tambahHari(j.tamat, 1) === t)) return 'Hari ini Aidilfitri. Tidak boleh berpuasa.';
  if (h && h >= '12-10' && h <= '12-13') return 'Hari ini Aidiladha atau hari Tasyrik. Tidak boleh berpuasa.';
  return '';
}

/* ---------- Cadangan ---------- */

export const HIDANG = {
  sahur: { tajuk: 'Sahur', petua: 'Pilih karbohidrat yang lambat dihadam, protein dan sayur. Kurangkan garam supaya tidak cepat haus.',
    pilihan: ['Oat pisang dan telur rebus', 'Capati dal dan timun', 'Bubur ayam dan sayur', 'Nasi separuh pinggan kecil, ikan bakar, sayur', 'Overnight oat, yogurt dan buah', 'Roti telur dan buah potong', 'Tosei, dal dan telur', 'Nasi, sup ayam dan brokoli', 'Lempeng oat dan pisang', 'Sandwic tuna dan salad'] },
  buka: { tajuk: 'Berbuka', petua: 'Mula dengan air dan kurma. Kemudian Suku-Suku Separuh: suku nasi, suku protein, separuh sayur dan buah.',
    pilihan: ['Kurma, sup ayam, nasi suku pinggan, kangkung', 'Kurma, ikan bakar, ulam dan sambal', 'Kurma, ayam panggang, sayur campur', 'Kurma, siakap stim limau, kailan', 'Kurma, daging singgang, kerabu taugeh', 'Kurma, tomyam ayam, telur dadar sayur', 'Kurma, asam pedas ikan, bendi celur', 'Kurma, udang bawang putih, brokoli', 'Kurma, soto ayam dan taugeh', 'Kurma, tauhu bakar, pecal'] },
  moreh: { tajuk: 'Moreh', petua: 'Kecil sahaja, dan bukan setiap malam perlu makan lagi.',
    pilihan: ['Buah potong', 'Yogurt dan buah', 'Kacang rebus segenggam', 'Jagung rebus', 'Agar-agar buah kurang gula', 'Ubi rebus', 'Bubur kacang kurang gula', 'Tembikai', 'Kacang kuda rebus', 'Pisang bakar'] }
};
export const cadang = (k, hari, anjak = 0) => { const p = HIDANG[k].pilihan, n = (bezaHari('2027-01-01', hari) + anjak) * 3; return [0, 1, 2].map(i => p[(((n + i) % p.length) + p.length) % p.length]); };
export const AIR = [['Berbuka', 2], ['Selepas Maghrib', 2], ['Selepas terawih', 2], ['Sahur', 2]];
export const SLOT = {
  sebelum: { nama: 'Sebelum berbuka', minit: 10, nota: 'Ringan sahaja. Berhenti jika pening atau menggigil.', bila: w => [w.maghrib - 2400, w.maghrib - 900] },
  selepas: { nama: 'Selepas berbuka', minit: 20, nota: 'Tunggu perut selesa, sekurang-kurangnya sejam.', bila: w => [w.maghrib + 3600, w.maghrib + 7200] },
  terawih: { nama: 'Selepas terawih', minit: 20, nota: 'Jangan terlalu lewat supaya tidur cukup sebelum sahur.', bila: w => [w.isyak + 5400, w.isyak + 9000] }
};
