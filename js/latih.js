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
    set('Seluruh badan kuat', 'Tarik, tolak dan kaki', 40, 20, 4, 'berat', r('deadlift squat chest-press standing-row upright-row'))] },
  tinju: { nama: 'Tinju bayang', nota: 'Tumbuk angin sahaja, tiada lawan. Tangan sentiasa kembali ke muka dan hembus nafas pada setiap tumbukan.', set: [
    set('Jab dan cross', 'Asas, untuk mula', 30, 30, 2, 'sederhana', 'g-jab g-jab-cross g-slip g-squat-dan-tumbuk'.split(' ')),
    set('Tiga tumbukan', 'Jab, cross dan hook', 40, 20, 3, 'berat', 'g-jab-cross g-hook g-jab-cross-hook g-slip'.split(' ')),
    set('Pusingan peninju', 'Semua gerakan, lebih laju', 45, 15, 4, 'berat', 'g-jab-cross g-uppercut g-slip g-jab-cross-hook g-squat-dan-tumbuk'.split(' '))] },
  kickbox: { nama: 'Kickboxing', nota: 'Panaskan pinggul dahulu. Tendang setinggi yang selesa sahaja dan pastikan ruang di keliling kosong.', set: [
    set('Tangan dan kaki', 'Satu gerakan setiap kali', 30, 30, 2, 'sederhana', 'g-jab-cross g-front-kick g-lutut-dan-tumbuk g-slip'.split(' ')),
    set('Tendang', 'Punggung, peha dan imbangan', 30, 30, 3, 'berat', 'g-front-kick g-roundhouse-kick g-back-kick g-lutut-dan-tumbuk'.split(' ')),
    set('Kombo', 'Tumbuk bersambung tendang', 40, 20, 3, 'berat', 'g-jab-cross-front-kick g-jab-cross-hook g-lutut-dan-tumbuk g-roundhouse-kick g-squat-dan-tumbuk'.split(' '))] },
  taichi: { nama: 'Tai chi perlahan', nota: 'Gerakan perlahan yang diilhamkan daripada tai chi. Ikut nafas: naik tarik, turun hembus. Sesuai untuk hari rehat.', set: [
    set('Lima minit tenang', 'Berdiri dan bernafas', 60, 10, 1, 'ringan', 'g-tai-chi-pembukaan g-tai-chi-peluk-pokok g-tai-chi-tangan-awan'.split(' ')),
    set('Aliran asas', 'Lima gerakan bersambung', 60, 10, 2, 'ringan', 'g-tai-chi-pembukaan g-tai-chi-tolak-tapak g-tai-chi-tangan-awan g-tai-chi-belai-kuda-liar g-tai-chi-peluk-pokok'.split(' ')),
    set('Imbangan', 'Kaki dan tumpuan', 50, 15, 2, 'ringan', 'g-tai-chi-tolak-tapak g-tai-chi-ayam-emas g-tai-chi-belai-kuda-liar g-tai-chi-tangan-awan'.split(' '))] },
  barre: { nama: 'Barre', nota: 'Gerakan kecil gaya balet. Guna dinding atau belakang kerusi yang kukuh sebagai pemegang.', set: [
    set('Kaki dan tumit', 'Plie dan releve', 35, 20, 2, 'sederhana', 'g-barre-plie g-barre-releve g-barre-plie-pulse g-barre-plie-tahan-tumit'.split(' ')),
    set('Punggung dan pinggul', 'Angkat kaki terkawal', 35, 20, 3, 'sederhana', 'g-barre-angkat-belakang g-barre-angkat-sisi g-barre-plie g-barre-passe'.split(' ')),
    set('Barre penuh', 'Semua gerakan', 45, 15, 3, 'sederhana', 'g-barre-plie g-barre-releve g-barre-angkat-belakang g-barre-passe g-barre-angkat-sisi g-barre-plie-pulse'.split(' '))] },
  ladder: { nama: 'Tangga ketangkasan', nota: 'Lukis tangga dengan kapur atau pita pelekat: 8 petak, setiap petak 45 cm kali 45 cm. Pastikan lantai tidak licin.', set: [
    set('Kenal petak', 'Perlahan dahulu, kemudian laju', 25, 35, 3, 'sederhana', 'g-ladder-satu-kaki g-ladder-dua-kaki g-ladder-masuk-keluar'.split(' ')),
    set('Kaki pantas', 'Tukar arah', 25, 35, 3, 'berat', 'g-ladder-dua-kaki g-ladder-icky-shuffle g-ladder-masuk-keluar g-ladder-satu-kaki'.split(' ')),
    set('Lompat petak', 'Untuk lutut yang sihat', 20, 40, 3, 'berat', 'g-ladder-lompat-dua-kaki g-ladder-icky-shuffle g-ladder-lompat-sebelah-kaki g-ladder-masuk-keluar'.split(' '))] },
  kb: { nama: 'Kettlebell', nota: 'Satu kettlebell sudah cukup. Pilih berat yang masih kemas pada ulangan terakhir.', set: [
    set('Mula dengan kettlebell', 'Seluruh badan', 30, 30, 3, 'sederhana', 'k-goblet-squat k-deadlift k-one-arm-row k-glute-bridge k-suitcase-carry'.split(' ')),
    set('Swing dan kaki', 'Punggung, kaki dan nafas', 30, 30, 4, 'berat', 'k-two-hand-swing k-goblet-squat k-deadlift k-reverse-lunge'.split(' ')),
    set('Atas badan', 'Bahu, belakang dan lengan', 35, 25, 3, 'sederhana', 'k-floor-press k-one-arm-row k-overhead-press k-halo k-bicep-curl'.split(' ')),
    set('Core kettlebell', 'Perut dan pinggang', 35, 25, 3, 'sederhana', 'k-suitcase-carry k-russian-twist k-dead-bug k-plank-drag k-around-the-world'.split(' ')),
    set('Aliran kuat', 'Untuk yang sudah biasa', 40, 20, 4, 'power', 'k-clean-and-press k-swing-ke-squat k-deadlift-ke-row k-lunge-ke-press'.split(' '))] },
  db: { nama: 'Dumbbell sahaja', nota: 'Sepasang dumbbell. Jika hanya ada satu, buat sebelah demi sebelah.', set: [
    set('Mula dengan dumbbell', 'Seluruh badan, ringan', 30, 30, 3, 'sederhana', 'd-dumbbell-goblet-squat d-dumbbell-floor-press d-dumbbell-row-dua-tangan d-dumbbell-glute-bridge d-dumbbell-shoulder-press'.split(' ')),
    set('Atas badan', 'Dada, belakang dan bahu', 35, 25, 3, 'sederhana', 'd-dumbbell-floor-press d-dumbbell-row-satu-tangan d-dumbbell-shoulder-press d-dumbbell-lateral-raise d-dumbbell-pullover'.split(' ')),
    set('Kaki dan punggung', 'Bawah badan', 35, 25, 3, 'berat', 'd-dumbbell-squat d-dumbbell-romanian-deadlift d-dumbbell-reverse-lunge d-dumbbell-glute-bridge d-dumbbell-calf-raise'.split(' ')),
    set('Lengan', 'Bicep dan tricep', 30, 30, 3, 'sederhana', 'd-dumbbell-bicep-curl d-dumbbell-tricep-atas-kepala d-dumbbell-hammer-curl d-dumbbell-tricep-kickback'.split(' ')),
    set('Seluruh badan kuat', 'Lebih laju dan berat', 40, 20, 4, 'power', 'd-dumbbell-thruster d-dumbbell-row-dua-tangan d-dumbbell-romanian-deadlift d-dumbbell-renegade-row d-dumbbell-farmer-s-walk'.split(' '))] },
  roller: { nama: 'Foam roller', nota: 'Golek perlahan, kira-kira 2 cm sesaat. Berhenti 20 saat pada tempat yang ketat. Jangan golek pinggang, leher, sendi atau tempat yang bengkak dan cedera.', set: [
    set('Selepas kaki penat', 'Betis, peha dan punggung', 45, 15, 1, 'ringan', 'f-golek-betis f-golek-peha-belakang f-golek-peha-depan f-golek-punggung'.split(' ')),
    set('Belakang dan bahu', 'Selepas lama duduk', 45, 15, 1, 'ringan', 'f-golek-belakang-atas f-golek-bawah-ketiak f-golek-punggung'.split(' ')),
    set('Seluruh badan', 'Kira-kira 8 minit', 45, 15, 1, 'ringan', 'f-golek-betis f-golek-peha-belakang f-golek-punggung f-golek-belakang-atas f-golek-bawah-ketiak f-golek-peha-depan f-golek-sisi-peha'.split(' '))] }
};
/** Menu: kunci, ikon dan nota. */
export const GAYA = [['silat', 'denyut', 'Empat set, tanpa alat'], ['tinju', 'kilat', 'Jab, cross, hook dan elak'], ['kickbox', 'lari', 'Tumbuk dan tendang'], ['taichi', 'daun', 'Perlahan, untuk tenang dan imbangan'], ['barre', 'regang', 'Gerakan kecil gaya balet'], ['ladder', 'graf', 'Lukis petak di lantai']];
export const IKUT_ALAT = [['db', 'medal', 'Lima set dumbbell sahaja'], ['kb', 'periuk', 'Lima set kettlebell'], ['band', 'senarai', 'Enam set resistance band'], ['roller', 'rehat', 'Urut otot selepas bersenam']];
const RINGAN = new Set(['taichi', 'roller']);
const baik = (ids, cedera) => ids.filter(i => !perluElak(PETA[i], cedera)).map(id => ({ id }));
export const sesiSet = (k, i, cedera = []) => { const { nama, kerja, rehat, cycle, intensiti, ids } = SET[k].set[i]; return { nama: `${SET[k].nama}: ${nama}`, kerja, rehat, cycle, intensiti, panas: !RINGAN.has(k), regang: !RINGAN.has(k), item: baik(ids, cedera) }; };

/* ---------- Cabaran berhari ---------- */
const PLANK = b('dead-bug side-plank bird-dog glute-bridge heel-touch superman'), SQUAT = b('glute-bridge calf-raise reverse-lunge wall-sit side-lunge');
const MINGGU = [[20, 40, 3, 'wall-push-up scapular-push-up plank'], [25, 35, 3, 'incline-push-up wall-push-up plank'], [25, 35, 3, 'incline-push-up knee-push-up shoulder-tap'], [30, 30, 3, 'knee-push-up scapular-push-up plank'], [20, 40, 4, 'push-up-turun-perlahan knee-push-up push-up-tahan-bawah'], [20, 40, 4, 'push-up push-up-turun-perlahan knee-push-up']];
const TUJU = ['Push-up di dinding', 'Push-up di meja kukuh', 'Dari meja ke lantai', 'Push-up lutut', 'Turun perlahan dari push-up penuh', 'Push-up penuh pertama'];
const pecah = (jum, maks) => { const c = Math.ceil(jum / maks); return [c, Math.ceil(jum / c)]; };
/** Hari ketiga ialah rehat. Jumlah naik sama rata dari a ke b, saiz set naik dari s1 ke s2. saat = masa satu ulangan. */
function ulangHari(n, a, b, s1, s2, saat, nama, ids) { if (n % 3 === 0 && n < 30) return null; const w = n - Math.floor(n / 3), t = Math.min(1, (w - 1) / 19), d = n === 30 ? b : Math.round(a + (b - a) * t), [c, s] = pecah(d, Math.round(s1 + (s2 - s1) * t)); return { teks: `${d} ${nama}, ${c} set ${s} kali`, kerja: Math.max(20, s * saat), rehat: 45, cycle: c, ids }; }
export const CAB = {
  plank: { nama: 'Plank 30 hari', untuk: 'Core kuat, dari 20 saat naik sedikit demi sedikit', jum: 30, hari(n) { const d = CABARAN.plank.hari[n - 1]; if (!d) return null; const [c, s] = pecah(d, 45); return { teks: `Plank ${d} saat${c > 1 ? `, ${c} set ${s} saat` : ''}`, kerja: s, rehat: 30, cycle: c, ids: ['b-plank', PLANK[n % PLANK.length]] }; } },
  squat: { nama: 'Squat 30 hari', untuk: 'Kaki dan punggung, dari 20 squat', jum: 30, hari(n) { const d = CABARAN.squat.hari[n - 1]; if (!d) return null; const [c, s] = pecah(d, 20); return { teks: `${d} squat${c > 1 ? `, ${c} set ${s} kali` : ''}`, kerja: Math.max(20, s * 3), rehat: 30, cycle: c, ids: ['b-squat', SQUAT[n % SQUAT.length]] }; } },
  pushup100: { nama: '100 push-up', untuk: '30 hari, daripada 20 hingga 100 push-up sehari dalam beberapa set. Guna lutut di lantai atau meja kukuh jika perlu', jum: 30, hari: n => ulangHari(n, 20, 100, 5, 20, 3, 'push-up', ['b-push-up', 'b-plank']) },
  burpee: { nama: 'Burpee 30 hari', untuk: 'Daripada 10 hingga 60 burpee dalam beberapa set. Boleh buat tanpa lompat', jum: 30, hari: n => ulangHari(n, 10, 60, 5, 12, 5, 'burpee', ['b-burpee', 'b-dead-bug']) },
  pushup1: { nama: 'Push-up pertama', untuk: '6 minggu, 3 sesi seminggu, dari dinding ke lantai', jum: 18, hari(n) { const m = Math.ceil(n / 3) - 1, [kerja, rehat, cycle, ids] = MINGGU[m]; return { teks: `Minggu ${m + 1}: ${TUJU[m]}`, kerja: kerja + (n - 1) % 3 * 5, rehat, cycle, ids: b(ids) }; } }
};
const idCab = (s, k) => `cabaran-${s}-${k}`, rekod = (s, k) => { const r = D.rekod.get(idCab(s, k)); return r && !r.padam ? r : null; };
export const siap = (s, k) => new Set(rekod(s, k)?.data.siap || []);
export const seterusnya = (s, k) => { const a = siap(s, k); for (let n = 1; n <= CAB[k].jum; n++) if (!a.has(n)) return n; return 0; };
export function tanda(s, k, n, ada) { const a = siap(s, k), r = rekod(s, k); ada ? a.add(n) : a.delete(n); return D.simpan({ id: idCab(s, k), jenis: 'CABARAN', pemilik: s, tarikh: r?.tarikh || iso(), data: { ...r?.data, nama: CAB[k].nama, siap: [...a].sort((x, y) => x - y) } }); }
export const semula = (s, k) => D.simpan({ id: idCab(s, k), jenis: 'CABARAN', pemilik: s, tarikh: iso(), data: { nama: CAB[k].nama, siap: [] } });
/** Sesi hari ke-n, atau null jika hari rehat. terhad = senaman utama tidak sesuai dengan kecederaan. */
export function sesiHari(k, n, cedera = []) { const x = CAB[k].hari(n); if (!x) return null; const item = baik(x.ids, cedera); return { nama: `${CAB[k].nama}, hari ${n}`, teks: x.teks, kerja: x.kerja, rehat: x.rehat, cycle: x.cycle, intensiti: 'sederhana', panas: true, regang: true, item, terhad: !item.some(i => i.id === x.ids[0]), cab: `${k}:${n}` }; }
