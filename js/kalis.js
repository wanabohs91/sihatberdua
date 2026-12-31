// Cabaran Kalistenik 28 hari: berat badan sendiri. Semua hari terbuka dan boleh dibuat ikut mana-mana susunan. Tiada paparan di sini.
import * as D from './data.js';
import { iso } from './kira.js';
import { PETA, perluElak } from './senaman.js';

const b = x => x.split(' ').map(i => 'b-' + i);
// Tajuk dan lima senaman. Senaman pertama menjadi gambar pada petak hari itu.
export const HARI = [
  ['Seluruh badan', b('squat-lutut-ke-siku incline-push-up glute-bridge plank step-jack')],
  ['Kaki dan imbangan', b('lunge-undur-lutut-tinggi squat calf-raise glute-bridge bird-dog')],
  ['Dada dan lengan', b('inchworm-push-up knee-push-up shoulder-tap plank superman')],
  ['Perut kuat', b('dead-bug bicycle-crunch side-plank heel-touch plank')],
  ['Kardio senyap', b('step-jack shadow-boxing mountain-climber squat-lutut-ke-siku burpee-tanpa-lompat')],
  ['Kaki dan punggung', b('sumo-squat reverse-lunge glute-bridge donkey-kick wall-sit')],
  ['Rehat aktif', b('cat-cow bird-dog wall-angel tree-pose glute-bridge')],
  ['Seluruh badan', b('inchworm-push-up squat lunge-undur-lutut-tinggi plank step-jack')],
  ['Tolak dan tahan', b('push-up shoulder-tap incline-push-up plank-up-down superman')],
  ['Kaki dan imbangan', b('side-lunge squat-lutut-ke-siku single-leg-glute-bridge calf-raise wall-sit')],
  ['Perut kuat', b('russian-twist dead-bug reverse-crunch side-plank plank-reach')],
  ['Kardio', b('jumping-jack mountain-climber skater shadow-boxing high-knees')],
  ['Seluruh badan', b('burpee-tanpa-lompat reverse-lunge push-up bird-dog-crunch squat')],
  ['Rehat aktif', b('cat-cow wall-angel berdiri-sebelah-kaki bird-dog tree-pose')],
  ['Kuasa kaki', b('lunge-undur-lutut-tinggi sumo-squat walking-lunge single-leg-glute-bridge wall-sit')],
  ['Dada dan bahu', b('push-up pike-push-up shoulder-tap inchworm-push-up plank-up-down')],
  ['Perut kuat', b('leg-raise bicycle-crunch bear-hold side-plank-dip plank')],
  ['Kardio', b('high-knees squat-lutut-ke-siku skater mountain-climber jumping-jack')],
  ['Seluruh badan', b('inchworm-push-up curtsy-lunge plank-reach squat burpee-tanpa-lompat')],
  ['Belakang dan postur', b('superman reverse-snow-angel y-t-w-raise bird-dog scapular-push-up')],
  ['Rehat aktif', b('cat-cow tree-pose wall-angel glute-bridge bird-dog')],
  ['Seluruh badan', b('burpee lunge-undur-lutut-tinggi push-up plank-hip-twist squat')],
  ['Kaki kuat', b('bulgarian-split-squat sumo-squat cossack-squat single-leg-glute-bridge calf-raise')],
  ['Dada dan lengan', b('diamond-push-up inchworm-push-up shoulder-tap pike-push-up plank')],
  ['Perut kuat', b('v-up bicycle-crunch hollow-hold side-plank russian-twist')],
  ['Kardio', b('burpee high-knees skater squat-jack mountain-climber')],
  ['Rehat aktif', b('cat-cow bird-dog wall-angel berdiri-sebelah-kaki tree-pose')],
  ['Hari akhir', b('inchworm-push-up squat-lutut-ke-siku burpee lunge-undur-lutut-tinggi push-up')]
];
export const JUM = HARI.length;
const MINGGU = [[25, 25, 2, 'ringan'], [30, 25, 2, 'sederhana'], [35, 20, 3, 'sederhana'], [40, 20, 3, 'berat']]; // kerja, rehat, cycle, intensiti
// Pengganti jika senaman bercanggah dengan kecederaan dalam Profil.
const GANTI = b('dead-bug glute-bridge cat-cow wall-angel crunch bird-dog tree-pose heel-touch');

/** Sesi untuk hari n (1 hingga 28), sedia untuk pemasa. */
export function sesi(n, cedera = []) {
  const [nama, ids] = HARI[n - 1], rehatAktif = nama === 'Rehat aktif', [kerja, rehat, cycle, intensiti] = rehatAktif ? [30, 15, 2, 'ringan'] : MINGGU[Math.floor((n - 1) / 7)], guna = ids.filter(i => !perluElak(PETA[i], cedera));
  for (const i of GANTI) if (guna.length < 5 && !guna.includes(i) && !perluElak(PETA[i], cedera)) guna.push(i);
  return { nama: `Kalistenik hari ${n}: ${nama}`, tajuk: nama, kerja, rehat, cycle, intensiti, panas: !rehatAktif, regang: !rehatAktif, item: guna.map(id => ({ id })), kalis: n };
}
export const minitSesi = x => Math.round((x.item.length * x.cycle * (x.kerja + x.rehat) + (x.panas ? 120 : 0) + (x.regang ? 120 : 0) + x.item.length * 13) / 60);

/** Hari dikira siap jika sekurang-kurangnya separuh masa senaman dibuat, bukan dilangkau. */
export const cukup = (x, aktifMs) => aktifMs >= x.item.length * x.cycle * x.kerja * 500;

const kunci = s => `kalis-${s}`;
export const rekod = s => { const r = D.rekod.get(kunci(s)); return r && !r.padam ? r : null; };
export const siap = s => rekod(s)?.data.siap || {};
export const bilSiap = s => Object.keys(siap(s)).length;
/** Hari pertama yang belum dibuat, atau 0 jika semua sudah siap. */
export const seterusnya = s => { const a = siap(s); for (let n = 1; n <= JUM; n++) if (!a[n]) return n; return 0; };
export const siapHariIni = (s, t = iso()) => Object.values(siap(s)).includes(t);
export function tanda(s, n, t = iso()) {
  if (!(n >= 1 && n <= JUM) || siap(s)[n]) return Promise.resolve(null);
  const r = rekod(s);
  return D.simpan({ id: kunci(s), jenis: 'CABARAN', pemilik: s, tarikh: r?.tarikh || t, data: { jenis: 'kalistenik', nama: 'Cabaran Kalistenik', siap: { ...siap(s), [n]: t }, pusingan: r?.data.pusingan || 1 } });
}
/** Kembalikan satu hari kepada belum buat. Rekod senaman tidak disentuh. */
export function batal(s, n) { const r = rekod(s), { [n]: x, ...lain } = siap(s); return x ? D.simpan({ ...r, data: { ...r.data, siap: lain } }) : Promise.resolve(null); }
export const mulaSemula = (s, t = iso()) => D.simpan({ id: kunci(s), jenis: 'CABARAN', pemilik: s, tarikh: t, data: { jenis: 'kalistenik', nama: 'Cabaran Kalistenik', siap: {}, pusingan: (rekod(s)?.data.pusingan || 1) + 1 } });
