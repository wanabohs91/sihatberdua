// Badan berotot gaya lakaran pensel, dilukis terus daripada rangka animasi. Semua garisan dijana di sini, tiada gambar luar.
// Setiap anggota ialah bentuk di sepanjang paksi a ke b: [kedudukan 0..1, jarak ke depan, jarak ke belakang].

const n1 = x => x.toFixed(1);
const PEHA = [[-.12, 5.4, 7], [.12, 8.6, 8.8], [.4, 9, 8], [.7, 7.6, 6], [.92, 5, 4.6], [1.06, 4.4, 4]];
const BETIS = [[-.1, 4.4, 4], [.08, 4.9, 4.6], [.32, 4.3, 7.4], [.58, 3.4, 5.4], [.86, 2.6, 2.8], [1.05, 2.7, 3]];
const TAPAK = [[-.42, 1.5, 2.6], [-.1, 3.4, 4], [.4, 2.8, 4.2], [.95, 1.5, 4], [1.3, .4, 3.2]];
const LENGAN = [[-.22, 5, 5], [.06, 7.2, 7.4], [.32, 5.9, 6.6], [.58, 6.1, 5.6], [.9, 4, 4], [1.06, 3.8, 3.8]];
const TANGAN = [[-.1, 3.8, 4], [.2, 5, 5.1], [.5, 3.7, 3.5], [.85, 2.4, 2.4], [1.02, 2.3, 2.4]];
const SISI = [[-.08, 4, 5], [.08, 8, 10], [.28, 12, 10.4], [.42, 9.8, 8.8], [.62, 7.4, 6], [.8, 7, 6.4], [.97, 7, 9.4], [1.12, 5.4, 8.6]];
const HADAPAN = [[-.1, 5, 5], [.0, 10, 10], [.13, 16, 16], [.34, 16, 16], [.58, 11.6, 11.6], [.76, 10.4, 10.4], [.96, 12.4, 12.4], [1.14, 7, 7]];
const PINGGANG = p => [[.88, 0, 0], [.97, .3, .3], [1.12, .3, .3]].map(([t]) => [t, lebar(p, t, 1) + .5, lebar(p, t, 2) + .5]);

/** Lebar bentuk pada kedudukan t, sisi 1 depan atau 2 belakang. */
function lebar(p, t, i) { let a = p[0], b = p.at(-1); for (let k = 0; k < p.length - 1; k++) if (t >= p[k][0] && t <= p[k + 1][0]) { a = p[k]; b = p[k + 1]; break; } if (t <= p[0][0]) b = a; const r = b[0] === a[0] ? 0 : (t - a[0]) / (b[0] - a[0]); return a[i] + (b[i] - a[i]) * r; }
/** Paksi setempat: titik (t, s), s positif ke arah depan badan. */
function paksi(a, b, arah = 1) { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || .01, fx = dy / l * arah, fy = -dx / l * arah; return (t, s) => [a[0] + dx * t + fx * s, a[1] + dy * t + fy * s]; }
/** Lengkung licin tertutup, sentiasa searah supaya bentuk bertindih tidak berlubang. */
function tutup(q) {
  let luas = 0; q.forEach((p, i) => { const r = q[(i + 1) % q.length]; luas += p[0] * r[1] - r[0] * p[1]; }); if (luas < 0) q = [...q].reverse();
  const n = q.length; let d = `M${n1(q[0][0])} ${n1(q[0][1])}`;
  for (let i = 0; i < n; i++) { const a = q[(i - 1 + n) % n], b = q[i], c = q[(i + 1) % n], e = q[(i + 2) % n]; d += `C${n1(b[0] + (c[0] - a[0]) / 6)} ${n1(b[1] + (c[1] - a[1]) / 6)} ${n1(c[0] - (e[0] - b[0]) / 6)} ${n1(c[1] - (e[1] - b[1]) / 6)} ${n1(c[0])} ${n1(c[1])}`; }
  return d + 'Z';
}
const buka = q => q.length === 2 ? `M${n1(q[0][0])} ${n1(q[0][1])}L${n1(q[1][0])} ${n1(q[1][1])}` : `M${n1(q[0][0])} ${n1(q[0][1])}` + q.slice(1).map((c, i) => { const a = q[Math.max(0, i - 1)], b = q[i], e = q[Math.min(q.length - 1, i + 2)]; return `C${n1(b[0] + (c[0] - a[0]) / 6)} ${n1(b[1] + (c[1] - a[1]) / 6)} ${n1(c[0] - (e[0] - b[0]) / 6)} ${n1(c[1] - (e[1] - b[1]) / 6)} ${n1(c[0])} ${n1(c[1])}`; }).join('');
const bentuk = (X, p, had = 9) => { const q = p.filter(x => x[0] <= had); return tutup([...q.map(x => X(x[0], x[1])), ...q.map(x => X(x[0], -x[2])).reverse()]); };
const garisan = (X, ...s) => s.map(q => buka(q.map(p => X(...p)))).join('');
/** Lorekan pendek di sepanjang tepi belakang (i = 2) atau depan (i = 1). */
function lorek(X, p, a, b, n, i = 2, dalam = .5) { let d = ''; for (let k = 0; k < n; k++) { const t = a + (b - a) * k / (n - 1), w = lebar(p, t, i), s = i === 2 ? -1 : 1; d += buka([X(t, s * w * .94), X(t + .06, s * w * dalam)]); } return d; }
const isi = (d, k) => `<path class="g" d="${d}"/><path class="${k}" d="${d}"/>`;

/* Dinding jubin, palang dan lantai. Tetap, jadi dikira sekali sahaja. */
export const BILIK = (() => {
  let h = '', t = ''; for (let x = -6; x < 246; x += 14) h += `M${x} 0L${x + 3} 146`; for (let y = 8; y < 146; y += 14) h += `M0 ${y}L240 ${y + 2}`;
  for (const y of [62, 88, 114]) t += `M0 ${y - 8}L240 ${y + 6}M0 ${y - 5}L240 ${y + 9}`; for (const x of [44, 196]) t += `M${x} 48V146M${x + 3} 48V146`;
  let l = 'M0 147H240'; for (let x = -160; x < 420; x += 34) l += `M${120 + (x - 120) * .55} 147L${x} 190`; l += 'M0 158H240M0 173H240';
  return `<rect class="kertas" width="240" height="190"/><path class="jubin" d="${h}${l}"/><path class="palang" d="${t}"/>`;
})();

/** Lukis badan. s = pose semasa, sd = sendi dua belah, depan = pandangan hadapan. */
export function badan(s, sd, depan, otot) {
  const PB = depan ? HADAPAN : SISI, T = paksi(s.n, s.h), kena = new Set({ seluruh: ['kaki', 'lengan', 'dada', 'core'], kardio: ['kaki', 'dada'], postur: ['belakang'], punggung: ['punggung'] }[otot] || [otot]);
  const merah = (k, d) => kena.has(k) ? `<path class="otot" d="${d}"/>` : '';
  const sisi = [0, 1].map(m => {
    const q = sd[m], a = depan ? (m ? 1 : -1) : 1, dekat = depan || m, k = dekat ? 'k' : 'j';
    const P = paksi(q.pinggul, q.lutut, a), B = paksi(q.lutut, q.kaki, a), hujung = [q.kaki[0] + s.j[m][0], q.kaki[1] + s.j[m][1]];
    const K = paksi(q.kaki, hujung), atas = (() => { const u = K(0, 1), v = [q.lutut[0] - q.kaki[0], q.lutut[1] - q.kaki[1]]; return (u[0] - q.kaki[0]) * v[0] + (u[1] - q.kaki[1]) * v[1] >= 0 ? 1 : -1; })(), F = paksi(q.kaki, hujung, atas);
    const seluar = PEHA.map(x => [x[0], x[1] + .7, x[2] + .7]), pj = [...seluar.filter(x => x[0] < .5), [.5, lebar(PEHA, .5, 1) + 1.4, lebar(PEHA, .5, 2) + 1.4]];
    const kaki = isi(bentuk(P, PEHA) + bentuk(B, BETIS) + bentuk(F, TAPAK), k)
      + `<path class="o" d="${garisan(P, [[.56, 3], [.74, 2.4], [.9, .6]], [[.68, 5.4], [.84, 4], [.94, 1.4]], [[.56, -3.4], [.84, -2.6]])}${garisan(B, [[.0, 4], [.09, 1.6], [.06, -1.6]], [[.14, -.8], [.36, -2.4], [.58, -1]], [[.2, 2.4], [.55, 1.8], [.85, .6]])}${garisan(F, [[.7, 1], [1.1, -.4]])}"/><path class="l" d="${lorek(P, PEHA, .56, .9, dekat ? 5 : 8, 2, dekat ? .55 : 0)}${lorek(B, BETIS, .14, .72, dekat ? 8 : 11, 2, dekat ? .5 : -.2)}"/>`
      + isi(bentuk(P, pj), dekat ? 's' : 'sj') + `<path class="p" d="${garisan(P, [[.44, lebar(pj, .44, 1) - .8], [.45, 0], [.44, -lebar(pj, .44, 2) + .8]])}"/>` + merah('kaki', bentuk(P, PEHA)) + merah('punggung', bentuk(P, PEHA, .45));
    const A = paksi(q.bahu, q.siku, a), D = paksi(q.siku, q.tangan, a), g = D(1.12, 0), genggam = tutup([0, 1, 2, 3, 4, 5].map(i => [g[0] + Math.cos(i * 1.047) * 3.7, g[1] + Math.sin(i * 1.047) * 3.7]));
    const lengan = isi(bentuk(A, LENGAN) + bentuk(D, TANGAN) + genggam, k)
      + `<path class="o" d="${garisan(A, [[.3, 5], [.42, .8], [.28, -5.2]], [[.5, 1], [.72, 1.4], [.92, .4]], [[.46, -2], [.8, -1.8]])}${garisan(D, [[.06, 1], [.3, 1.6], [.6, .6]], [[.1, -1.6], [.42, -1.4]])}"/><path class="l" d="${lorek(A, LENGAN, .0, .86, dekat ? 9 : 12, 2, dekat ? .5 : -.1)}${lorek(D, TANGAN, .12, .66, dekat ? 6 : 8, 2, dekat ? .4 : -.2)}"/>`
      + merah('lengan', bentuk(A, LENGAN) + bentuk(D, TANGAN)) + merah('bahu', bentuk(A, LENGAN, .36));
    return { kaki, lengan };
  });
  const v = [s.k[0] - s.n[0], s.k[1] - s.n[1]], l = Math.hypot(...v) || 1, U = [v[0] / l, v[1] / l], W = [-U[1], U[0]], H = (x, y) => [s.k[0] + W[0] * x + U[0] * y, s.k[1] + W[1] * x + U[1] * y];
  const leher = tutup([[-4.4, -5], [4.2, -6], [5.4, -l - 1], [-6, -l - 1]].map(p => H(...p)));
  const muka = tutup((depan ? [[0, 11], [5.8, 8.8], [7.8, 3], [7, -3], [3.6, -9], [0, -10.2], [-3.6, -9], [-7, -3], [-7.8, 3], [-5.8, 8.8]] : [[-.5, 11], [5.4, 9], [8, 3.6], [8, -1.4], [6.8, -7.6], [2.8, -9], [-1.6, -5.6], [-5.4, -4.4], [-8.6, 1.4], [-6.6, 8]]).map(p => H(...p)));
  const kepala = isi(leher, 'k') + isi(muka, 'k') + `<path class="l" d="${depan ? garisan(H, [[-7, 0], [-5.6, -5]], [[-6, 1], [-4.6, -5.6]], [[-5, -1], [-3.6, -7]]) : garisan(H, [[-2.6, 2.6], [-.4, 3], [0, .4], [-1.6, -1.4], [-2.8, .4]], [[-7.6, 3], [-5.6, -2]], [[-7, 5], [-4.4, -1.6]], [[.4, -5], [3.6, -7]], [[-1.6, -7], [1.4, -10]], [[-2.4, -9], [.4, -12]])}"/>`;
  const garisB = depan
    ? garisan(T, ...[1, -1].flatMap(a => [[[.05, 2 * a], [.02, 9 * a]], [[.35, .8 * a], [.41, 5 * a], [.36, 11 * a], [.24, 13.4 * a]], [[.51, .8 * a], [.5, 5 * a]], [[.62, .8 * a], [.61, 4.8 * a]], [[.73, .8 * a], [.72, 4.4 * a]], [[.42, 6.4 * a], [.6, 5.6 * a], [.84, 5.2 * a]], [[.8, 9 * a], [.92, 4.4 * a]], [[.44, 11 * a], [.5, 8 * a]], [[.52, 10 * a], [.58, 7.4 * a]]]), [[.1, 0], [.36, 0]], [[.42, 0], [.86, 0]])
    : garisan(T, [[.38, 9], [.42, 5], [.33, .6], [.2, -1]], [[.5, 7.8], [.5, 3.6]], [[.61, 7], [.61, 3.2]], [[.72, 6.8], [.72, 3.2]], [[.43, 4.4], [.6, 3], [.86, 3.4]], [[.44, 2], [.5, -1.6]], [[.52, 1.4], [.58, -1.6]], [[.6, .8], [.66, -1.4]], [[.12, -5.4], [.34, -3.4], [.56, -5]]);
  const lorekB = depan ? lorek(T, PB, .3, .8, 9, 2, .74) + lorek(T, PB, .3, .8, 9, 1, .74) : lorek(T, PB, .1, .84, 13, 2, .5) + lorek(T, PB, .3, .4, 3, 1, .6);
  const batang = isi(bentuk(T, PB), 'k') + `<path class="o" d="${garisB}"/><path class="l" d="${lorekB}"/>` + merah('dada', bentuk(T, PB.filter(x => x[0] > 0).map(x => depan ? x : [x[0], x[1], 1]), .42)) + merah('belakang', bentuk(T, PB.map(x => depan ? x : [x[0], -1, x[2]]), .8)) + merah('core', bentuk(T, PB.filter(x => x[0] > .4).map(x => depan ? x : [x[0], x[1], x[2] * .4]), .9))
    + isi(bentuk(T, PINGGANG(PB)), 's') + `<path class="p" d="${garisan(T, [[.93, lebar(PB, .93, 1) - .4], [.94, 0], [.93, -lebar(PB, .93, 2) + .4]])}"/>`;
  const kx = sd.flatMap(q => [q.kaki, ...(q.tangan[1] > 160 ? [q.tangan] : [])]).map(p => p[0]).concat(s.h[1] > 150 ? [s.h[0], s.n[0]] : []), x1 = Math.min(...kx) - 14, x2 = Math.max(...kx) + 20;
  const bayang = `<ellipse class="bawah" cx="${n1(Math.max(1, (x1 + x2) / 2))}" cy="176" rx="${n1((x2 - x1) / 2)}" ry="4.500"/>`;
  return depan ? [bayang, sisi[0].kaki + sisi[1].kaki + batang + kepala + sisi[0].lengan, sisi[1].lengan] : [bayang, sisi[0].kaki + sisi[0].lengan + batang + kepala, sisi[1].kaki + sisi[1].lengan];
}
