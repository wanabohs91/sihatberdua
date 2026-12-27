// Graf SVG ringkas. Sentuh titik atau bar untuk melihat nilai; jadual penuh ada di bawah setiap graf.
import { no } from './kira.js';

const h = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const W = 340, H = 180, KI = 36, KA = 14, AT = 16, BA = 24;

function skala(min, max) {
  const j = max - min || 1, kasar = j / 3, k = 10 ** Math.floor(Math.log10(kasar));
  const langkah = Math.max(0.1, [1, 2, 5, 10].map(x => x * k).find(x => x >= kasar)); // label satu tempat perpuluhan
  const a = Math.floor(min / langkah) * langkah, b = Math.ceil(max / langkah) * langkah, t = [];
  for (let v = a; v <= b + langkah / 2; v += langkah) t.push(+v.toFixed(6));
  return { a, b: b === a ? a + langkah : b, t };
}
const jadual = (kepala, baris) => `<details class="jadual"><summary>Lihat jadual</summary><table><tr>${kepala.map(k => `<th>${h(k)}</th>`).join('')}</tr>
  ${baris.map(b => `<tr>${b.map(x => `<td>${h(x)}</td>`).join('')}</tr>`).join('')}</table></details>`;
const paksi = (s, y, fmt) => s.t.map(v => `<path class="grid" d="M${KI} ${y(v)}H${W - KA}"/><text x="${KI - 6}" y="${y(v) + 3.5}" text-anchor="end">${fmt(v)}</text>`).join('');
const bingkai = (tajuk, isi) => `<div class="graf"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${h(tajuk)}">${isi}</svg><div class="tip" hidden></div></div>`;

/** titik: [{x:number, y, label}] ikut turutan masa. */
export function garis({ tajuk, titik, unit, fmt = v => no(v), trend, kelas = 'a' }) {
  if (titik.length < 2) return '<p class="kosong">Perlu sekurang-kurangnya dua rekod untuk graf.</p>';
  const ys = titik.map(t => t.y), s = skala(Math.min(...ys), Math.max(...ys));
  const x0 = titik[0].x, x1 = titik.at(-1).x;
  const x = v => KI + 8 + (v - x0) / (x1 - x0 || 1) * (W - KI - KA - 40), y = v => AT + (s.b - v) / (s.b - s.a) * (H - AT - BA);
  const had = v => Math.min(s.b, Math.max(s.a, v)), akhir = titik.at(-1);
  const isi = paksi(s, y, fmt)
    + (trend ? `<path class="rujuk" d="M${x(x0)} ${y(had(trend.m * x0 + trend.c))}L${x(x1)} ${y(had(trend.m * x1 + trend.c))}"/>` : '')
    + `<path class="garis ${kelas}" d="M${titik.map(t => `${x(t.x).toFixed(1)} ${y(t.y).toFixed(1)}`).join('L')}"/>`
    + `<circle class="titik ${kelas}" cx="${x(akhir.x)}" cy="${y(akhir.y)}" r="4.5"/><text class="kuat" x="${x(akhir.x) + 8}" y="${y(akhir.y) + 4}">${fmt(akhir.y)}</text>`
    + `<text x="${x(x0)}" y="${H - 6}">${h(titik[0].label)}</text><text x="${x(x1)}" y="${H - 6}" text-anchor="end">${h(akhir.label)}</text>`
    + titik.map(t => `<circle class="sentuh" cx="${x(t.x)}" cy="${y(t.y)}" r="12" data-tip="${h(`${t.label}: ${fmt(t.y)} ${unit}`)}"/>`).join('');
  return bingkai(tajuk, isi) + (trend ? '<p class="petunjuk"><i class="sempang"></i>Garis trend</p>' : '')
    + jadual(['Tarikh', unit], [...titik].reverse().map(t => [t.label, fmt(t.y)]));
}

/** Dua siri pada satu paksi, contohnya bacaan atas dan bawah. siri: [{nama, titik}]; siri kedua dilukis putus-putus. */
export function garisDua({ tajuk, siri, unit, fmt = v => no(v), kelas = 'a' }) {
  const semua = siri.flatMap(q => q.titik), ys = semua.map(t => t.y), s = skala(Math.min(...ys), Math.max(...ys)), T = siri[0].titik, x0 = T[0].x, x1 = T.at(-1).x;
  const x = v => KI + 8 + (v - x0) / (x1 - x0 || 1) * (W - KI - KA - 40), y = v => AT + (s.b - v) / (s.b - s.a) * (H - AT - BA);
  const isi = paksi(s, y, fmt) + siri.map((q, i) => { const a = q.titik.at(-1); return `<path class="garis ${kelas}${i ? ' putus' : ''}" d="M${q.titik.map(t => `${x(t.x).toFixed(1)} ${y(t.y).toFixed(1)}`).join('L')}"/><circle class="titik ${kelas}" cx="${x(a.x)}" cy="${y(a.y)}" r="4.5"/><text class="kuat" x="${x(a.x) + 8}" y="${y(a.y) + 4}">${fmt(a.y)}</text>`; }).join('')
    + `<text x="${x(x0)}" y="${H - 6}">${h(T[0].label)}</text><text x="${x(x1)}" y="${H - 6}" text-anchor="end">${h(T.at(-1).label)}</text>`
    + T.map((t, i) => `<rect class="sentuh" x="${x(t.x) - 12}" y="${AT}" width="24" height="${H - AT - BA}" data-tip="${h(`${t.label}: ${siri.map(q => `${q.nama} ${fmt(q.titik[i].y)}`).join(', ')} ${unit}`)}"/>`).join('');
  return bingkai(tajuk, isi) + `<p class="petunjuk">${siri.map((q, i) => `<i class="grs ${kelas}${i ? ' putus' : ''}"></i>${h(q.nama)}`).join('')}</p>`
    + jadual(['Tarikh', ...siri.map(q => q.nama)], T.map((t, i) => [t.label, ...siri.map(q => fmt(q.titik[i].y))]).reverse());
}

/** lajur: [{label, nilai:[..]}], siri: [{nama, kelas}] disusun bertindan. */
export function bar({ tajuk, lajur, siri, sasaran, unit }) {
  const jum = l => l.nilai.reduce((a, b) => a + b, 0);
  const s = skala(0, Math.max(sasaran || 0, ...lajur.map(jum), 10)), y = v => AT + (s.b - v) / s.b * (H - AT - BA);
  const lebar = (W - KI - KA) / lajur.length, t = Math.min(22, lebar * 0.62), langkau = Math.ceil(lajur.length / 5);
  const isi = paksi(s, y, v => no(v, 0)) + lajur.map((l, i) => {
    const x = KI + lebar * i + (lebar - t) / 2, puncak = l.nilai.reduce((a, v, k) => v > 0 ? k : a, -1);
    let bawah = 0;
    const blok = l.nilai.map((v, k) => {
      if (!v) return '';
      const y1 = y(bawah) - (bawah ? 2 : 0), y0 = y(bawah + v), tg = Math.max(1, y1 - y0);
      bawah += v;
      const r = k === puncak ? Math.min(4, tg) : 0;
      return `<path class="isi ${siri[k].kelas}" d="M${x} ${y1}V${y1 - tg + r}Q${x} ${y1 - tg} ${x + r} ${y1 - tg}H${x + t - r}Q${x + t} ${y1 - tg} ${x + t} ${y1 - tg + r}V${y1}Z"/>`;
    }).join('');
    const tip = `${l.label}: ` + (siri.length > 1 ? siri.map((q, k) => `${q.nama} ${no(l.nilai[k], 0)}`).join(', ') : no(jum(l), 0)) + ` ${unit}`;
    return blok + ((lajur.length - 1 - i) % langkau ? '' : `<text x="${x + t / 2}" y="${H - 6}" text-anchor="middle">${h(l.label)}</text>`)
      + `<rect class="sentuh" x="${KI + lebar * i}" y="${AT}" width="${lebar}" height="${H - AT - BA}" data-tip="${h(tip)}"/>`;
  }).join('') + (sasaran ? `<path class="rujuk" pointer-events="none" d="M${KI} ${y(sasaran)}H${W - KA}"/><text class="kuat" x="${KI + 4}" y="${y(sasaran) - 5}">Sasaran ${sasaran}</text>` : '');
  return bingkai(tajuk, isi) + (siri.length > 1 ? `<p class="petunjuk">${siri.map(q => `<i class="${q.kelas}"></i>${h(q.nama)}`).join('')}</p>` : '')
    + jadual(['Minggu', ...siri.map(q => q.nama)], [...lajur].reverse().map(l => [l.label, ...l.nilai.map(v => no(v, 0))]));
}

document.addEventListener('pointerover', e => {
  const m = e.target.closest?.('[data-tip]');
  document.querySelectorAll('.graf .tip').forEach(t => { t.hidden = true; });
  if (!m) return;
  const g = m.closest('.graf'), t = g.querySelector('.tip'), r = m.getBoundingClientRect(), b = g.getBoundingClientRect();
  t.textContent = m.dataset.tip;
  t.hidden = false;
  t.style.left = Math.min(b.width - t.offsetWidth, Math.max(0, r.left + r.width / 2 - b.left - t.offsetWidth / 2)) + 'px';
});
