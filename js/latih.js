// Set silat dan band, cabaran plank dan squat 30 hari, serta program push-up pertama. Tiada paparan di sini.
import * as D from './data.js';
import { iso } from './kira.js';
import { PETA, CABARAN, perluElak } from './senaman.js';

const b = x => x.split(' ').map(i => 'b-' + i), r = x => x.split(' ').map(i => 'r-band-' + i);
const set = (nama, nota, kerja, rehat, cycle, intensiti, ids) => ({ nama, nota, kerja, rehat, cycle, intensiti, ids });
export const SET = {
  silat: { nama: 'Silat asas', nota: 'Kuda-kuda, tumbuk, tangkis, elak dan tendang untuk kecergasan. Buat di ruang yang lapang. Untuk belajar silat sebenar, cari gurulatih bertauliah.', set: [
    set('Pengenalan', 'Kuda-kuda dan tumbuk', 30, 20, 2, 'sederhana', b('kuda-kuda-tahan tumbuk-lurus-kuda-kuda tangkis-atas elak-kiri-kanan')),
    set('Tumbuk dan tangkis', 'Lengan, bahu dan nafas', 40, 20, 3, 'sederhana', b('tumbuk-lurus-kuda-kuda tangkis-atas siku-depan elak-kiri-kanan')),
    set('Tendang', 'Kaki, punggung dan imbangan', 30, 30, 3, 'sederhana', b('langkah-silat tendang-depan-silat tendang-sisi-silat lutut-sauk')),
    set('Pusingan pendekar', 'Semua gerakan, lebih laju', 45, 15, 3, 'berat', b('langkah-silat tumbuk-lurus-kuda-kuda elak-kiri-kanan tendang-depan-silat siku-depan lutut-sauk'))] },
  band: { nama: 'Resistance band', nota: 'Semak band dahulu. Jangan guna jika ada koyak atau retak. Ikat hanya pada tempat yang kukuh.', set: [
    set('Mula dengan band', 'Seluruh badan, mudah', 30, 30, 2, 'sederhana', r('squat row chest-press glute-bridge bicep-curl')),
    set('Punggung dan kaki', 'Band kecil di atas lutut', 40, 20, 3, 'sederhana', ['r-lateral-band-walk', ...r('glute-bridge clamshell kickback monster-walk')]),
    set('Belakang dan postur', 'Untuk yang lama duduk', 30, 30, 3, 'sederhana', r('pull-apart face-pull standing-row lat-pulldown good-morning')),
    set('Bahu dan lengan', 'Ringan tetapi terasa', 30, 30, 3, 'sederhana', r('overhead-press lateral-raise front-raise bicep-curl tricep-extension')),
    set('Core dengan band', 'Perut dan sisi badan', 30, 30, 3, 'sederhana', ['r-band-woodchop', 'b-dead-bug', 'r-band-glute-bridge', 'b-plank', 'r-band-side-leg-raise']),
    set('Seluruh badan kuat', 'Tarik, tolak dan kaki', 40, 20, 4, 'berat', r('deadlift squat chest-press standing-row upright-row'))] }
};
const baik = (ids, cedera) => ids.filter(i => !perluElak(PETA[i], cedera)).map(id => ({ id }));
export const sesiSet = (k, i, cedera = []) => { const { nama, kerja, rehat, cycle, intensiti, ids } = SET[k].set[i]; return { nama: `${SET[k].nama}: ${nama}`, kerja, rehat, cycle, intensiti, panas: true, regang: true, item: baik(ids, cedera) }; };

/* ---------- Cabaran berhari ---------- */
const PLANK = b('dead-bug side-plank bird-dog glute-bridge heel-touch superman'), SQUAT = b('glute-bridge calf-raise reverse-lunge wall-sit side-lunge');
const MINGGU = [[20, 40, 3, 'wall-push-up scapular-push-up plank'], [25, 35, 3, 'incline-push-up wall-push-up plank'], [25, 35, 3, 'incline-push-up knee-push-up shoulder-tap'], [30, 30, 3, 'knee-push-up scapular-push-up plank'], [20, 40, 4, 'push-up-turun-perlahan knee-push-up push-up-tahan-bawah'], [20, 40, 4, 'push-up push-up-turun-perlahan knee-push-up']];
const TUJU = ['Push-up di dinding', 'Push-up di meja kukuh', 'Dari meja ke lantai', 'Push-up lutut', 'Turun perlahan dari push-up penuh', 'Push-up penuh pertama'];
const pecah = (jum, maks) => { const c = Math.ceil(jum / maks); return [c, Math.ceil(jum / c)]; };
export const CAB = {
  plank: { nama: 'Plank 30 hari', untuk: 'Core kuat, dari 20 saat naik sedikit demi sedikit', jum: 30, hari(n) { const d = CABARAN.plank.hari[n - 1]; if (!d) return null; const [c, s] = pecah(d, 45); return { teks: `Plank ${d} saat${c > 1 ? `, ${c} set ${s} saat` : ''}`, kerja: s, rehat: 30, cycle: c, ids: ['b-plank', PLANK[n % PLANK.length]] }; } },
  squat: { nama: 'Squat 30 hari', untuk: 'Kaki dan punggung, dari 20 squat', jum: 30, hari(n) { const d = CABARAN.squat.hari[n - 1]; if (!d) return null; const [c, s] = pecah(d, 20); return { teks: `${d} squat${c > 1 ? `, ${c} set ${s} kali` : ''}`, kerja: Math.max(20, s * 3), rehat: 30, cycle: c, ids: ['b-squat', SQUAT[n % SQUAT.length]] }; } },
  pushup1: { nama: 'Push-up pertama', untuk: '6 minggu, 3 sesi seminggu, dari dinding ke lantai', jum: 18, hari(n) { const m = Math.ceil(n / 3) - 1, [kerja, rehat, cycle, ids] = MINGGU[m]; return { teks: `Minggu ${m + 1}: ${TUJU[m]}`, kerja: kerja + (n - 1) % 3 * 5, rehat, cycle, ids: b(ids) }; } }
};
const idCab = (s, k) => `cabaran-${s}-${k}`, rekod = (s, k) => { const r = D.rekod.get(idCab(s, k)); return r && !r.padam ? r : null; };
export const siap = (s, k) => new Set(rekod(s, k)?.data.siap || []);
export const seterusnya = (s, k) => { const a = siap(s, k); for (let n = 1; n <= CAB[k].jum; n++) if (!a.has(n)) return n; return 0; };
export function tanda(s, k, n, ada) { const a = siap(s, k), r = rekod(s, k); ada ? a.add(n) : a.delete(n); return D.simpan({ id: idCab(s, k), jenis: 'CABARAN', pemilik: s, tarikh: r?.tarikh || iso(), data: { ...r?.data, nama: CAB[k].nama, siap: [...a].sort((x, y) => x - y) } }); }
export const semula = (s, k) => D.simpan({ id: idCab(s, k), jenis: 'CABARAN', pemilik: s, tarikh: iso(), data: { nama: CAB[k].nama, siap: [] } });
/** Sesi hari ke-n, atau null jika hari rehat. terhad = senaman utama tidak sesuai dengan kecederaan. */
export function sesiHari(k, n, cedera = []) { const x = CAB[k].hari(n); if (!x) return null; const item = baik(x.ids, cedera); return { nama: `${CAB[k].nama}, hari ${n}`, teks: x.teks, kerja: x.kerja, rehat: x.rehat, cycle: x.cycle, intensiti: 'sederhana', panas: true, regang: true, item, terhad: !item.some(i => i.id === x.ids[0]), cab: `${k}:${n}` }; }
