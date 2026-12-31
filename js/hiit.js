// Sesi HIIT siap: tahap, masa dan set senaman. Tiada paparan di sini.
import * as D from './data.js';
import { iso, isnin, tambahHari } from './kira.js';
import { PETA, perluElak } from './senaman.js';

const b = x => x.split(' ').map(i => 'b-' + i);
export const MASA = [10, 15, 20]; // minit buat dan rehat. Lima senaman, satu minit setiap satu.
export const TAHAP = {
  mudah: { nama: 'Mudah', kerja: 30, rehat: 30, intensiti: 'sederhana', nota: 'Tanpa lompatan', set: [b('step-jack squat mountain-climber glute-bridge shadow-boxing'), b('shadow-boxing reverse-lunge incline-push-up step-jack dead-bug'), b('squat-lutut-ke-siku lateral-shuffle knee-push-up step-jack plank')] },
  sederhana: { nama: 'Sederhana', kerja: 40, rehat: 20, intensiti: 'berat', nota: 'Ada lompatan ringan', set: [b('jumping-jack squat mountain-climber push-up high-knees'), b('skater reverse-lunge burpee-tanpa-lompat plank-reach butt-kick'), b('high-knees squat-lutut-ke-siku push-up fast-feet bicycle-crunch')] },
  mahir: { nama: 'Mahir', kerja: 45, rehat: 15, intensiti: 'power', nota: 'Laju dan banyak lompatan', set: [b('burpee jump-squat mountain-climber push-up high-knees'), b('jump-lunge plank-jack skater inchworm-push-up tuck-jump'), b('squat-jack burpee cross-body-mountain-climber star-jump push-up')] }
};
// Pengganti jika ada lompatan yang tidak dimahukan atau kecederaan.
const GANTI = b('step-jack shadow-boxing lateral-shuffle burpee-tanpa-lompat squat-lutut-ke-siku mountain-climber fast-feet squat plank glute-bridge dead-bug bicycle-crunch heel-touch crunch cat-cow');

export function sesi(tahap, minit, n = 0, { senyap = false, cedera = [] } = {}) {
  const t = TAHAP[tahap], boleh = i => !perluElak(PETA[i], cedera) && !(senyap && PETA[i].lompat), id = t.set[n % t.set.length].filter(boleh);
  for (const i of GANTI) if (id.length < 5 && !id.includes(i) && boleh(i)) id.push(i);
  return { nama: `HIIT ${t.nama.toLowerCase()} ${minit} minit`, kerja: t.kerja, rehat: t.rehat, cycle: minit / 5, intensiti: t.intensiti, panas: true, regang: true, item: id.map(i => ({ id: i })) };
}
const senarai = s => D.senarai('SENAMAN', s).filter(r => /^HIIT /.test(r.data.nama || ''));
export const mingguIni = (s, t = iso()) => new Set(senarai(s).map(r => r.tarikh).filter(x => x >= isnin(t) && x <= t)).size;
export const baruBuat = (s, t = iso()) => senarai(s).some(r => r.tarikh === t || r.tarikh === tambahHari(t, -1));
