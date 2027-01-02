// Animasi senaman. Setiap pose hanya menetapkan kepala, leher, pinggul, tangan dan kaki.
// Siku dan lutut dikira sendiri (two-bone IK) supaya panjang anggota sentiasa sama.
// Kanvas 240 x 190, lantai pada y = 174.

import { GERAK } from './gerak.js';
import { GERAK2 } from './gerak2.js';
import { badan as badanLakar, BILIK } from './lakar.js';

let gaya = 'lakar';
/** 'lakar' badan berotot gaya pensel, 'bayang' bentuk hitam yang ringkas. */
export const setGaya = g => { gaya = g === 'bayang' ? 'bayang' : 'lakar'; };

const LENGAN = 22, KAKI = 30;

// k kepala, n leher, h pinggul, t [tangan jauh, tangan dekat], f [kaki jauh, kaki dekat], j arah jari kaki
const P = (k, n, h, t, f, j) => ({ k, n, h, t, f, j: j || [[10, 3], [10, 3]] });
const berdiri = P([122, 48], [120, 66], [120, 109], [[124, 108], [118, 108]], [[122, 168], [118, 168]]);
const plankAtas = (t2, f2) => P([163, 113], [146, 124], [105, 138], [[150, 168], t2 || [146, 168]], [[47, 158], f2 || [47, 158]], [[2, 9], [2, 9]]);
const depan = (tk, tn, fk, fn, y = 0) => P([120, 47 + y], [120, 66 + y], [120, 109 + y], [tk, tn], [fk, fn], [[-4, 4], [4, 4]]);
const rangkak = (t, f, j) => P([155, 122], [138, 130], [96, 136], [[142, 168], t], [f, [66, 168]], [j || [-8, 3], [-8, 3]]);

export const ANIM = {
  ...GERAK, ...GERAK2,
  squat: { ms: 2600, pose: [berdiri, P([124, 82], [116, 99], [96, 137], [[158, 103], [156, 101]], [[122, 168], [118, 168]])] },
  lunge: { ms: 2800, pose: [P([116, 48], [114, 66], [114, 109], [[116, 108], [112, 108]], [[112, 168], [116, 168]]),
    P([137, 70], [135, 88], [135, 131], [[137, 130], [133, 130]], [[103, 164], [166, 168]], [[8, 7], [10, 3]])] },
  bridge: { ms: 2400, pose: [P([52, 162], [70, 163], [113, 163], [[112, 170], [110, 170]], [[158, 168], [156, 168]]),
    P([52, 162], [70, 161], [109, 141], [[112, 170], [110, 170]], [[158, 168], [156, 168]])] },
  calf: { ms: 1800, pose: [berdiri, P([122, 38], [120, 56], [120, 99], [[124, 98], [118, 98]], [[122, 158], [118, 158]], [[9, 13], [9, 13]])] },
  pushup: { ms: 2400, pose: [plankAtas(), P([167, 147], [149, 154], [106, 156], [[150, 168], [146, 168]], [[47, 160], [47, 160]], [[2, 8], [2, 8]])] },
  kneepushup: { ms: 2400, pose: [
    P([163, 115], [146, 126], [108, 146], [[150, 168], [146, 168]], [[58, 146], [56, 146]], [[-7, -4], [-7, -4]]),
    P([168, 146], [150, 153], [108, 156], [[150, 168], [146, 168]], [[58, 148], [56, 148]], [[-7, -4], [-7, -4]])] },
  dip: { ms: 2400, kerusi: true, pose: [
    P([92, 66], [88, 84], [96, 126], [[82, 128], [80, 128]], [[142, 168], [140, 168]], [[8, -5], [8, -5]]),
    P([93, 88], [90, 106], [98, 148], [[82, 128], [80, 128]], [[142, 168], [140, 168]], [[8, -5], [8, -5]])] },
  shouldertap: { ms: 3000, pose: [plankAtas(), plankAtas([153, 130]), plankAtas(),
    { ...plankAtas(), t: [[143, 130], [146, 168]] }] },
  plank: { ms: 3200, pose: [P([164, 133], [146, 141], [104, 147], [[170, 168], [168, 168]], [[46, 162], [44, 162]], [[2, 8], [2, 8]]),
    P([164, 131], [146, 140], [104, 145], [[170, 168], [168, 168]], [[46, 162], [44, 162]], [[2, 8], [2, 8]])] },
  crunch: { ms: 2200, pose: [P([54, 160], [72, 162], [113, 164], [[60, 152], [58, 154]], [[156, 168], [154, 168]]),
    P([68, 134], [78, 149], [113, 164], [[76, 128], [72, 130]], [[156, 168], [154, 168]])] },
  legraise: { ms: 3200, pose: [P([42, 162], [60, 164], [103, 164], [[104, 170], [102, 170]], [[162, 164], [162, 162]], [[3, -9], [3, -9]]),
    P([42, 162], [60, 164], [103, 164], [[104, 170], [102, 170]], [[147, 124], [145, 122]], [[-4, -9], [-4, -9]]),
    P([42, 162], [60, 164], [103, 164], [[104, 170], [102, 170]], [[108, 105], [106, 105]], [[-9, -3], [-9, -3]]),
    P([42, 162], [60, 164], [103, 164], [[104, 170], [102, 170]], [[147, 124], [145, 122]], [[-4, -9], [-4, -9]])] },
  birddog: { ms: 3400, pose: [rangkak([140, 168], [64, 168]), rangkak([181, 121], [37, 131], [-3, 9])] },
  jack: { ms: 1300, depan: true, pose: [
    depan([99, 104], [141, 104], [114, 168], [126, 168]),
    depan([69, 60], [171, 60], [102, 160], [138, 160], -6),
    depan([94, 27], [146, 27], [91, 167], [149, 167], 4),
    depan([69, 60], [171, 60], [102, 160], [138, 160], -6)] },
  stepjack: { ms: 2600, depan: true, pose: [
    depan([99, 104], [141, 104], [114, 168], [126, 168]),
    depan([69, 60], [171, 60], [114, 168], [140, 164]),
    depan([94, 24], [146, 24], [112, 168], [150, 167], 1),
    depan([69, 60], [171, 60], [114, 168], [140, 164]),
    depan([99, 104], [141, 104], [114, 168], [126, 168]),
    depan([69, 60], [171, 60], [100, 164], [126, 168]),
    depan([94, 24], [146, 24], [90, 167], [128, 168], 1),
    depan([69, 60], [171, 60], [100, 164], [126, 168])] },
  highknees: { ms: 1000, pose: [
    P([123, 47], [120, 65], [119, 108], [[104, 98], [146, 80]], [[130, 140], [118, 168]], [[8, 6], [10, 3]]),
    P([123, 44], [120, 62], [119, 105], [[125, 92], [125, 92]], [[126, 158], [122, 158]]),
    P([123, 47], [120, 65], [119, 108], [[146, 80], [104, 98]], [[118, 168], [130, 140]], [[10, 3], [8, 6]]),
    P([123, 44], [120, 62], [119, 105], [[125, 92], [125, 92]], [[126, 158], [122, 158]])] },
  climber: { ms: 1300, pose: [plankAtas(null, [100, 162]), plankAtas(null, [72, 160]),
    { ...plankAtas(), f: [[100, 162], [47, 158]] }, { ...plankAtas(), f: [[72, 160], [47, 158]] }] }
};

function sendi(a, b, l, arah) {
  let dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 0.01;
  const ux = dx / d, uy = dy / d;
  if (d > 2 * l) { b = [a[0] + ux * 2 * l, a[1] + uy * 2 * l]; d = 2 * l; }
  const t = Math.sqrt(Math.max(0, l * l - d * d / 4));
  return [[a[0] + ux * d / 2 - uy * t * arah, a[1] + uy * d / 2 + ux * t * arah], b];
}

const campur = (a, b, t) => Array.isArray(a) ? a.map((x, i) => campur(x, b[i], t)) : a + (b - a) * t;
const lembut = t => t * t * (3 - 2 * t);
const n1 = x => x.toFixed(1);
const garis = (...p) => 'M' + p.map(q => n1(q[0]) + ' ' + n1(q[1])).join('L');

/** Kawasan otot yang bekerja, dilukis di atas bayang. */
function terang(otot, s, sd, depan) {
  const tengah = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], p = (l, ...q) => `<path class="otot" stroke-width="${l}" d="${garis(...q)}"/>`, W = depan ? 12 : 9;
  const kaki = () => sd.map(x => p(7, x.pinggul, x.lutut)).join(''), lengan = () => sd.map(x => p(5, x.bahu, x.siku, x.tangan)).join('');
  const X = { kaki, punggung: () => sd.map(x => p(11, x.pinggul, tengah(x.pinggul, x.lutut, .18))).join(''), lengan, bahu: () => sd.map(x => p(9, x.bahu, tengah(x.bahu, x.siku, .3))).join(''), dada: () => p(W, tengah(s.n, s.h, .1), tengah(s.n, s.h, .35)), belakang: () => p(W, tengah(s.n, s.h, .08), tengah(s.n, s.h, .7)), core: () => p(W, tengah(s.n, s.h, .45), tengah(s.n, s.h, .85)), postur: () => p(W, tengah(s.n, s.h, 0), tengah(s.n, s.h, .55)), seluruh: () => p(W, tengah(s.n, s.h, .1), tengah(s.n, s.h, .85)) + kaki() + lengan(), kardio: () => kaki() + p(W, tengah(s.n, s.h, .1), tengah(s.n, s.h, .4)) };
  return X[otot] ? X[otot]() : '';
}
export function lukis(id, masa, otot, polos) {
  const A = ANIM[id], n = A.pose.length;
  const x = (masa % A.ms) / A.ms * n, i = Math.floor(x) % n;
  const p = A.pose[i], q = A.pose[(i + 1) % n], t = lembut(x - Math.floor(x));
  const s = {}; for (const c of ['k', 'n', 'h', 't', 'f', 'j']) s[c] = campur(p[c], q[c], t);
  const hujung = { t: [], f: [], l: [] }, sendiAda = [];
  const anggota = [0, 1].map(m => {
    const sisi = m ? 1 : -1;
    const bahu = A.depan ? [s.n[0] + (gaya === 'lakar' ? 12 : 9) * sisi, s.n[1] + 3] : s.n;
    const pinggul = A.depan ? [s.h[0] + 6 * sisi, s.h[1]] : s.h;
    const [siku, tangan] = sendi(bahu, s.t[m], LENGAN, (A.depan ? -sisi * Math.max(-1, Math.min(1, (s.t[m][1] - bahu[1]) / 12)) : 1) * (A.siku || 1)); // siku sentiasa ke luar pada pandangan depan
    const [lutut, kaki] = sendi(pinggul, s.f[m], KAKI, A.depan ? -sisi : -1);
    hujung.t[m] = tangan; hujung.f[m] = kaki; hujung.l[m] = lutut; sendiAda[m] = { bahu, siku, tangan, pinggul, lutut, kaki };
    const jari = [kaki[0] + s.j[m][0], kaki[1] + s.j[m][1]];
    return `<path class="${m || A.depan ? 'dekat' : 'jauh'}" stroke-width="12" d="${garis(pinggul, lutut, kaki)}"/>
      <path class="${m || A.depan ? 'dekat' : 'jauh'}" stroke-width="8" d="${garis(kaki, jari)}"/>
      <path class="${m || A.depan ? 'dekat' : 'jauh'}" stroke-width="9" d="${garis(bahu, siku, tangan)}"/>`;
  });
  const badan = `<path class="dekat" stroke-width="${A.depan ? 24 : 18}" d="${garis([s.n[0], s.n[1] + (A.depan ? 7 : 0)], s.h)}"/>
    <circle cx="${n1(s.k[0])}" cy="${n1(s.k[1])}" r="11" class="kepala"/>`;
  const kerusi = A.kerusi ? '<path class="kerusi" d="M38 134H84V174M42 134V174M42 134V96"/>' : '';
  const kotak = A.kotak ? `<path class="kerusi" d="M${A.kotak[0]} ${A.kotak[2]}H${A.kotak[1]}V174H${A.kotak[0]}Z"/>` : '';
  const dinding = A.dinding ? `<path class="kerusi" d="M${A.dinding} 14V174"/>` : '';
  // kb: 1 tangan dekat, 2 satu kettlebell dua tangan, 3 satu setiap tangan
  const berat = !A.kb ? '' : (A.kb === 3 ? hujung.t : [hujung.t[1]]).map(q => {
    const [x, y] = A.kb === 2 ? [(hujung.t[0][0] + q[0]) / 2, (hujung.t[0][1] + q[1]) / 2] : q, a = A.atas || y < s.k[1] ? -1 : 1;
    return `<g class="kb"><path d="M${n1(x - 5)} ${n1(y + 7 * a)}V${n1(y)}H${n1(x + 5)}V${n1(y + 7 * a)}"/><circle cx="${n1(x)}" cy="${n1(y + 13 * a)}" r="8.5"/></g>`;
  }).join('');
  const db = !A.db ? '' : (A.db === 3 ? hujung.t : [hujung.t[1]]).map(q => { const [x, y] = A.db === 2 ? [(hujung.t[0][0] + q[0]) / 2, (hujung.t[0][1] + q[1]) / 2] : q; return `<g class="kb db"><path d="M${n1(x - 8)} ${n1(y)}H${n1(x + 8)}"/><path class="pl" d="M${n1(x - 8)} ${n1(y - 5)}V${n1(y + 5)}M${n1(x + 8)} ${n1(y - 5)}V${n1(y + 5)}"/></g>`; }).join('');
  const golek = A.roller ? `<circle class="golek" cx="${A.roller}" cy="164" r="10"/><circle class="golek2" cx="${A.roller}" cy="164" r="4"/>` : '';
  const { t: tg, f: kk, l: lt } = hujung, tali = !A.tali ? '' : `<path class="tali" d="${A.tali === 'tangan' ? garis(tg[0], tg[1]) : A.tali === 'buku' ? garis(kk[0], kk[1]) : A.tali === 'lutut' ? garis(lt[0], lt[1]) : Array.isArray(A.tali) ? garis(tg[1], A.tali) : A.tali === 'badan' ? garis(tg[1], [s.n[0] - 9, s.n[1] + 14]) : garis(tg[1], kk[1])}"/>`;
  const tuala = A.tuala ? `<path class="tali" d="M${n1(Math.min(kk[0][0], kk[1][0]) - 8)} 175H${n1(Math.min(kk[0][0], kk[1][0]) + 14)}"/>` : '';
  if (gaya === 'lakar') { const [bawah, blk, dpn] = badanLakar(s, sendiAda, A.depan, otot); return `${polos ? '' : BILIK}${bawah}<g class="lk">${dinding}${kotak}${kerusi}${tuala}${golek}${blk}${dpn}${tali}${berat}${db}</g>`; }
  return `<path class="lantai" d="M14 177H226"/>${dinding}${kotak}${kerusi}${tuala}${golek}${anggota[0]}${badan}${anggota[1]}${otot ? terang(otot, s, sendiAda, A.depan) : ''}${tali}${berat}${db}`;
}

/** Bingkai yang dizum pada badan, supaya gerakan nampak besar. */
export function pandang(id) {
  const A = ANIM[id]; if (gaya !== 'lakar') return '0 0 240 190';
  const q = A.pose.flatMap(p => [p.k, p.n, p.h, ...p.t, ...p.f]), x = q.map(p => p[0]), y = q.map(p => p[1]);
  if (A.kotak) x.push(A.kotak[0], A.kotak[1]); if (A.kerusi) x.push(38), y.push(96); if (A.dinding) x.push(A.dinding);
  let a = Math.min(...x) - 20, b = Math.max(...x) + 22, atas = Math.max(0, Math.min(...y) - 18 - (A.kb ? 10 : 0));
  const w = Math.min(240, Math.max(b - a, (187 - atas) * 240 / 190, 130)), t = w * 190 / 240; a = Math.min(240 - w, Math.max(0, (a + b - w) / 2));
  return [a, Math.max(0, 187 - t), w, t].map(n1).join(' ');
}

/** Mainkan animasi dalam elemen <svg>. masa(ms) pilihan memberi masa sendiri, contohnya daripada pemasa. Pulangkan fungsi untuk berhenti. */
export function main(svg, id, masa, otot) {
  if (!svg || !ANIM[id]) return () => {};
  svg.setAttribute('viewBox', pandang(id));
  let hidup = true;
  const mula = performance.now();
  const f = t => {
    if (!hidup || !svg.isConnected) return;
    svg.innerHTML = lukis(id, masa ? masa(ANIM[id].ms) : Math.max(0, t - mula), otot);
    requestAnimationFrame(f);
  };
  svg.innerHTML = lukis(id, 0, otot);
  requestAnimationFrame(f);
  return () => { hidup = false; };
}
