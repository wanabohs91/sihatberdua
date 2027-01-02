// Bacaan tekanan darah dan gula, serta kandungan ringkasan untuk PDF. Simpan sahaja: tiada tafsiran atau diagnosis.
import * as D from './data.js';
import * as K from './kira.js';
import * as P from './rancang.js';
import * as B from './tabiat.js';
import * as S from './sihat.js';

export const BILA = { puasa: 'Puasa (belum makan)', sebelum: 'Sebelum makan', selepas: '2 jam selepas makan', tidur: 'Sebelum tidur', lain: 'Masa lain' };
const masa = r => r.tarikh + (r.data.masa || '');
/** Terbaru dahulu. j: 'tekanan' atau 'gula'. */
export const bacaan = (s, j) => D.senarai('KESIHATAN', s).filter(r => r.pemilik === s && r.data.jenis === j).sort((a, b) => masa(b).localeCompare(masa(a)));

/** Semak salah taip sahaja. Pulangkan mesej, atau kosong jika boleh disimpan. */
export function semak(j, d) {
  const luar = (v, a, b) => !(v >= a && v <= b);
  if (j === 'gula') return luar(d.mmol, 1, 40) ? 'Semak bacaan gula. Unit ialah mmol/L, antara 1 dan 40.' : '';
  if (j === 'oksigen') return luar(d.spo2, 50, 100) ? 'Semak bacaan oksigen. Nilai ialah peratus, antara 50 dan 100.' : d.nadi && luar(d.nadi, 25, 250) ? 'Semak bacaan nadi.' : '';
  if (luar(d.sis, 50, 280) || luar(d.dia, 30, 180)) return 'Semak bacaan tekanan darah.';
  if (d.sis <= d.dia) return 'Bacaan atas mesti lebih besar daripada bacaan bawah.';
  return d.nadi && luar(d.nadi, 25, 250) ? 'Semak bacaan nadi.' : '';
}
export function simpan(s, j, d, id) {
  const x = j === 'gula' ? { mmol: Math.round(d.mmol * 10) / 10, bila: BILA[d.bila] ? d.bila : 'lain' } : j === 'oksigen' ? { spo2: Math.round(d.spo2), nadi: d.nadi ? Math.round(d.nadi) : 0 } : { sis: Math.round(d.sis), dia: Math.round(d.dia), nadi: d.nadi ? Math.round(d.nadi) : 0 };
  const e = semak(j, x);
  if (e) throw new Error(e);
  return D.simpan({ id: id || undefined, jenis: 'KESIHATAN', pemilik: s, tarikh: d.tarikh, data: { jenis: j, ...x, masa: d.masa || '', nota: String(d.nota || '').trim().slice(0, 200) } });
}
/** Titik graf ikut turutan masa. x = hari sejak bacaan pertama. */
export function titik(senarai, k) {
  const r = [...senarai].reverse(), awal = r[0]?.tarikh;
  return r.map(x => { const [j, m] = (x.data.masa || '12:00').split(':'); return { x: K.bezaHari(awal, x.tarikh) + (+j + m / 60) / 24, y: x.data[k], label: K.tarikhPapar(x.tarikh) }; });
}
const purata = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;

/* ---------- Ringkasan untuk PDF ---------- */

export const BAHAGIAN = [['tekanan', 'Tekanan darah'], ['gula', 'Gula dalam darah'], ['oksigen', 'Oksigen dalam darah'], ['darah', 'Ujian darah'], ['sakit', 'Sakit badan'], ['berat', 'Berat, BMI dan body fat'], ['senaman', 'Senaman'], ['supplement', 'Supplement'], ['saringan', 'Saringan kesihatan'],
  ['appointment', 'Appointment'], ['makan', 'Makan'], ['tabiat', 'Air, tidur dan mood'], ['profil', 'Umur, tinggi, alahan dan penyakit']];
export const LALAI = ['tekanan', 'gula', 'berat', 'senaman', 'supplement', 'saringan'];

/** Satu bahagian: { ayat:[], kepala:[], baris:[[]], rekod:[] }. Semua nilai ialah teks biasa. */
export function bahagian(k, s, dari, hingga) {
  const { no } = K, tp = t => K.tarikhPapar(t, { day: 'numeric', month: 'short', year: 'numeric' }), dalam = r => r.tarikh >= dari && r.tarikh <= hingga, tb = t => String(t || '–');
  if (k === 'tekanan') {
    const r = bacaan(s, k).filter(dalam), p = f => no(purata(r.map(x => x.data[f])), 0);
    return { rekod: r, ayat: r.length ? [`${r.length} bacaan. Purata ${p('sis')}/${p('dia')} mmHg.`] : [], kepala: ['Tarikh', 'Masa', 'Atas/bawah (mmHg)', 'Nadi', 'Nota'], baris: r.map(x => [tp(x.tarikh), tb(x.data.masa), `${x.data.sis}/${x.data.dia}`, tb(x.data.nadi), tb(x.data.nota)]) };
  }
  if (k === 'gula') {
    const r = bacaan(s, k).filter(dalam), ada = Object.keys(BILA).map(b => [b, r.filter(x => x.data.bila === b).map(x => x.data.mmol)]).filter(x => x[1].length);
    return { rekod: r, ayat: ada.map(([b, v]) => `${BILA[b]}: purata ${no(purata(v))} mmol/L (${v.length} bacaan).`), kepala: ['Tarikh', 'Masa', 'Bila', 'mmol/L', 'Nota'], baris: r.map(x => [tp(x.tarikh), tb(x.data.masa), BILA[x.data.bila], no(x.data.mmol), tb(x.data.nota)]) };
  }
  if (k === 'oksigen') { const r = bacaan(s, k).filter(dalam), v = r.map(x => x.data.spo2); return { rekod: r, ayat: r.length ? [`${r.length} bacaan, antara ${Math.min(...v)}% dan ${Math.max(...v)}%.`] : [], kepala: ['Tarikh', 'Masa', 'Oksigen (%)', 'Nadi', 'Nota'], baris: r.map(x => [tp(x.tarikh), tb(x.data.masa), `${x.data.spo2}`, tb(x.data.nadi), tb(x.data.nota)]) }; }
  if (k === 'darah') return { ayat: [], kepala: ['Tarikh', 'Ujian', 'Nilai', 'Julat makmal', 'Nota'], baris: S.ujian(s).filter(dalam).map(r => [tp(r.tarikh), S.DARAH[r.data.ujian][0], `${no(r.data.nilai, 2)} ${S.DARAH[r.data.ujian][1]}`, tb(r.data.julat), tb(r.data.nota)]) };
  if (k === 'sakit') return { ayat: [], kepala: ['Tarikh', 'Bahagian', 'Skala', 'Rasa', 'Nota'], baris: S.sakit(s).filter(dalam).map(r => [tp(r.tarikh), S.BADAN[r.data.bahagian][0], `${r.data.skala}/10`, tb((r.data.rasa || []).join(', ')), tb(r.data.nota)]) };
  if (k === 'berat') {
    const r = D.senarai('BERAT', s).filter(x => dalam(x) && (x.data.kg || x.data.lemak || x.data.pinggang)), kg = r.filter(x => x.data.kg), t = D.profil(s).tinggi, n1 = v => v ? no(v) : '–', a = kg.at(-1)?.data.kg, b = kg[0]?.data.kg;
    return { rekod: kg, ayat: kg.length > 1 ? [`Daripada ${no(a)} kg kepada ${no(b)} kg (${b > a ? '+' : ''}${no(b - a)} kg).`] : [], kepala: ['Tarikh', 'Berat (kg)', 'BMI', 'Body fat (%)', 'Pinggang (cm)'], baris: r.map(x => [tp(x.tarikh), n1(x.data.kg), n1(K.bmi(x.data.kg, t)), n1(x.data.lemak), n1(x.data.pinggang)]) };
  }
  if (k === 'senaman') {
    const r = K.aktiviti(s).filter(dalam), minggu = [];
    for (let m = K.isnin(dari); m <= hingga; m = K.tambahHari(m, 7)) { const x = r.filter(y => K.isnin(y.tarikh) === m); if (x.length) minggu.unshift([tp(m), `${x.length}`, no(x.reduce((a, y) => a + (y.data.minit || 0), 0), 0), no(x.reduce((a, y) => a + (y.data.km || 0), 0))]); }
    return { rekod: [], ayat: r.length ? [`${r.length} sesi, ${no(r.reduce((a, y) => a + (y.data.minit || 0), 0), 0)} minit, ${new Set(r.map(y => y.tarikh)).size} hari aktif.`] : [], kepala: ['Minggu bermula', 'Sesi', 'Minit', 'Jarak (km)'], baris: minggu };
  }
  if (k === 'supplement') return { ayat: [], kepala: ['Nama', 'Dos yang direkod', 'Waktu'], baris: D.senarai('SUPPLEMENT', s).map(r => [r.data.nama, tb(r.data.dos), tb((r.data.waktu || []).join(', '))]) };
  if (k === 'saringan') return { ayat: [], kepala: ['Pemeriksaan', 'Terakhir', 'Seterusnya'], baris: B.saringan(s).filter(x => x.akhir).map(x => [x.nama, tp(x.akhir), tp(x.akan)]) };
  if (k === 'appointment') return { ayat: [], kepala: ['Tarikh', 'Perkara', 'Tempat', 'Hasil'], baris: D.senarai('APPOINTMENT', s).filter(r => r.tarikh >= dari).sort((a, b) => a.tarikh.localeCompare(b.tarikh)).map(r => [`${tp(r.tarikh)} ${r.data.masa || ''}`, r.data.nama, tb(r.data.tempat), tb(r.data.hasil)]) };
  if (k === 'makan') { const p = P.purata(s, hingga, K.bezaHari(dari, hingga) + 1); return { kepala: [], baris: [], ayat: p ? [`Purata ${no(p.kal, 0)} kcal dan ${no(p.prot, 0)} g protein sehari (${p.hari} hari direkod). Nilai ini anggaran.`] : [] }; }
  if (k === 'tabiat') {
    const p = B.purata(s, dari, hingga), a = [];
    if (p.air) a.push(`Air: purata ${no(p.air.nilai)} gelas sehari (${p.air.hari} hari direkod).`);
    if (p.tidur) a.push(`Tidur: purata ${no(p.tidur.nilai)} jam (${p.tidur.hari} malam direkod).`);
    if (p.mood) a.push(`Mood: purata ${no(p.mood.nilai)} daripada 5 (${p.mood.hari} hari direkod).`);
    return { ayat: a, kepala: [], baris: [] };
  }
  const p = D.profil(s), kad = p.kad || {}, kg = K.beratKini(s);
  return { ayat: [], kepala: [], baris: [['Umur', p.umur], ['Tinggi', p.tinggi && `${no(p.tinggi)} cm`], ['Berat terkini', kg && `${no(kg)} kg`], ['Alahan', kad.alahan || p.alahan], ['Penyakit', kad.penyakit], ['Ubat', kad.ubat]].filter(x => x[1]).map(x => x.map(String)) };
}
