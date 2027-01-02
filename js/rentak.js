// Rentak bip bagi setiap senaman. Ikut tempo animasi supaya bunyi dan gambar serentak. Tiada paparan atau bunyi di sini.
import { ANIM } from './animasi.js';

export const LAJU = { perlahan: ['Perlahan', 1.35], '': ['Biasa', 1], laju: ['Laju', .8], tutup: ['Tutup', 1] };
// Kiri dan kanan silih berganti: satu bip bagi setiap belah, setiap satu dikira.
const SILIH = new Set(('b-side-lunge b-walking-lunge b-curtsy-lunge b-cossack-squat b-jump-lunge b-shoulder-tap b-archer-push-up b-spiderman-push-up b-t-push-up b-bicycle-crunch b-flutter-kick b-russian-twist b-dead-bug b-heel-touch b-plank-reach b-scissor-kick b-plank-hip-twist '
  + 'b-squat-lutut-ke-siku b-step-jack b-high-knees b-butt-kick b-mountain-climber b-skater b-shadow-boxing b-lateral-shuffle b-bear-crawl b-crab-walk b-cross-body-mountain-climber k-lateral-lunge k-gorilla-row k-see-saw-press k-russian-twist k-suitcase-carry k-farmer-s-walk k-dead-bug k-plank-drag t-tuala-mountain-climber g-jab-cross g-hook g-uppercut g-slip g-tai-chi-tangan-awan g-ladder-satu-kaki g-ladder-dua-kaki g-ladder-icky-shuffle d-dumbbell-farmer-s-walk').split(' '));
// Pusingan atau lompatan kecil: satu bip bagi setiap ulangan.
const SATU = new Set(['b-arm-circle', 'b-fast-feet', 'b-skipping-tanpa-tali', 'k-halo', 'k-around-the-world', 'g-ladder-lompat-dua-kaki', 'g-ladder-lompat-sebelah-kaki', 'g-jab']);
const PANAS = { 'Pusing bahu': 2000, 'Kawad setempat': 700, 'Pusing pinggul': 2400, 'Hayun kaki': 2000 };
export const TAHAN = 5000;

/** Satu kitaran gerakan: { ms, titik: [[bahagian 0..1, nada tinggi, kira ulangan]], jenis }. null jika tiada rentak. */
export function rentak(s, laju = '') {
  if (!s) return null;
  const k = (LAJU[laju] || LAJU[''])[1];
  if (s.tahan) return { ms: TAHAN, titik: [[0, false, false]], jenis: 'tahan' };
  if (!s.id) return PANAS[s.nama] ? { ms: PANAS[s.nama] * k, titik: [[0, false, false]], jenis: 'satu' } : null;
  const A = ANIM[s.anim], n = A?.pose.length;
  if (!A) return null;
  const ms = A.ms * k;
  if (SATU.has(s.id)) return { ms, titik: [[0, false, true]], jenis: 'satu' };
  if (SILIH.has(s.id)) return { ms, titik: [[0, false, true], [.5, true, true]], jenis: 'silih' };
  if (n === 3 || n > 4) return { ms, titik: Array.from({ length: n }, (_, i) => [i / n, i === n - 1, i === 0]), jenis: 'langkah' };
  return { ms, titik: [[0, false, true], [.5, true, false]], jenis: 'dua' };
}
export const TERANG = { dua: 'Bip rendah: mula gerak. Bip tinggi: balik.', silih: 'Satu bip untuk setiap belah.', langkah: 'Satu bip untuk setiap langkah.', satu: 'Satu bip untuk setiap ulangan.', tahan: 'Tahan. Bip setiap 5 saat.' };
