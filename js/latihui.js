// Paparan silat, resistance band dan cabaran berhari.
import * as D from './data.js';
import * as L from './latih.js';
import { minitSesi, cukup } from './kalis.js';
import { main } from './animasi.js';
import { PETA } from './senaman.js';
import { kump } from './susun.js';

/** Pelan petak untuk tangga ketangkasan. Setiap corak: [x dalam petak, y, turutan, kaki kiri]. */
const CORAK = [['Satu kaki', [[22, 52, 1, 1], [62, 32, 2], [102, 52, 3, 1], [142, 32, 4]]], ['Dua kaki', [[14, 32, 1], [30, 52, 2, 1], [54, 32, 3], [70, 52, 4, 1], [94, 32, 5], [110, 52, 6, 1]]], ['Masuk keluar', [[22, 32, 1], [22, 52, 1, 1], [42, 10, 2], [42, 74, 2, 1], [62, 32, 3], [62, 52, 3, 1], [82, 10, 4], [82, 74, 4, 1]]], ['Icky shuffle', [[14, 52, 1, 1], [28, 36, 2], [44, 10, 3, 1], [56, 36, 4], [70, 50, 5, 1], [84, 74, 6]]]];
const lantai = () => CORAK.map(([n, k]) => `<p class="label">${n}</p><svg class="tangga" viewBox="0 0 168 84" role="img" aria-label="Turutan kaki ${n}"><path d="M4 20H164M4 64H164M4 20V64M44 20V64M84 20V64M124 20V64M164 20V64"/>${k.map(([x, y, t, kiri]) => `<circle class="${kiri ? 'ka' : ''}" cx="${x}" cy="${y}" r="7.5"/><text x="${x}" y="${y + 3}">${t}</text>`).join('')}</svg>`).join('') + '<p class="redup">Bergerak dari kiri ke kanan. Merah kaki kiri, biru kaki kanan.</p>';

export function pasang(alat, mula, gim) {
  const { aksi, helai, h, saya, dia, nama, $, toast, lukis } = alat, cedera = () => D.profil(saya()).cedera;
  let henti = () => {}, kini = null;
  /** Helaian satu sesi: animasi, butang Mula dan senarai gerakan. */
  function sesi(tajuk, x, atas = '', bawah = '') {
    henti(); kini = x; const s = PETA[x.item[0].id];
    const el = helai(tajuk, `<svg class="bayang" role="img" aria-label="Animasi cara"></svg><p class="redup" id="kln" style="text-align:center;margin:-6px 0 10px">${h(s.nama)}</p>${atas}<p>${x.kerja} saat buat, ${x.rehat} saat rehat, ${x.cycle} pusingan. Kira-kira ${minitSesi(x)} minit termasuk panaskan badan dan regangan.</p>
      <button class="btn utama penuh" style="margin:10px 0" data-a="ltMula">Mula</button>${bawah}<ul class="senarai klpilih" style="margin-top:10px">${x.item.map((i, k) => `<li><button class="isi" data-a="klLihat" data-v="${i.id}" aria-pressed="${!k}"><b>${h(PETA[i.id].nama)}</b><small>${h(PETA[i.id].arahan)}</small></button></li>`).join('')}</ul>`, { bilaTutup: () => henti() });
    henti = main($('.bayang', el), s.anim, undefined, s.otot);
  }
  function papar() {
    const e = $('#ltc'); if (!e) return; const k = e.dataset.k, c = L.CAB[k], s = saya(), a = L.siap(s, k), n = L.seterusnya(s, k), nd = L.siap(dia(), k).size;
    e.innerHTML = `<p class="redup">${c.untuk}</p><p><b style="font-size:1.4rem">${a.size}</b> daripada ${c.jum} siap</p><div class="takat"><i style="width:${a.size / c.jum * 100}%"></i></div>${nd ? `<p class="redup">${h(nama(dia()))}: ${nd} daripada ${c.jum}</p>` : ''}${n ? `<button class="btn utama penuh" style="margin:12px 0" data-a="ltHari" data-v="${n}">${a.size ? 'Sambung' : 'Mula'} hari ${n}</button>` : '<div class="kad" style="margin:12px 0"><h3>Tahniah, semua siap</h3></div>'}
      <div class="hari30">${Array.from({ length: c.jum }, (_, i) => { const x = c.hari(i + 1); return `<button data-a="ltHari" data-v="${i + 1}" aria-pressed="${a.has(i + 1)}" aria-label="Hari ${i + 1}, ${x ? x.teks : 'rehat'}, ${a.has(i + 1) ? 'sudah buat' : 'belum buat'}">Hari ${i + 1}<b>${!x ? 'Rehat' : k === 'pushup1' ? `M${Math.ceil((i + 1) / 3)}` : x.teks.match(/\d+/)[0]}</b></button>`; }).join('')}</div>${a.size ? '<button class="teksbtn bahaya" style="margin-top:14px" data-a="ltSemula">Set semula semua hari</button>' : ''}`;
  }
  const kunci = () => $('#ltc').dataset.k, pautan = a => kump('', a.map(([k, i, n]) => ({ a: 'ltSet', v: k, i, t: L.SET[k].nama, n }))), notaCab = k => { const n = L.siap(saya(), k).size; return n ? `${n} daripada ${L.CAB[k].jum} siap` : L.CAB[k].untuk; };
  Object.assign(aksi, {
    ltSet: v => { const x = L.SET[v]; helai(x.nama, `<p class="redup" style="margin-bottom:10px">${x.nota}</p>${kump('', x.set.map((s, i) => ({ a: 'ltBuka', v: `${v}:${i}`, i: 'kilat', t: s.nama, n: `${s.nota}. ${s.ids.length} gerakan` })))}${v === 'ladder' ? `<h2>Cara langkah</h2>${lantai()}` : ''}`); },
    ltBuka: v => { const [k, i] = v.split(':'), x = L.sesiSet(k, +i, cedera()); if (!x.item.length) return toast('Set ini tidak sesuai dengan kecederaan dalam Profil'); sesi(L.SET[k].set[i].nama, x); },
    ltMenu: v => helai(...{ gaya: () => ['Ikut gaya', pautan(L.GAYA)], alat: () => ['Ikut alat', pautan(L.IKUT_ALAT)], cab: () => ['Cabaran berhari', `<p class="redup" style="margin-bottom:10px">Satu cabaran pada satu masa sudah memadai.</p>${kump('', Object.entries(L.CAB).map(([k, c]) => ({ a: 'ltCab', v: k, i: 'trofi', t: c.nama, n: notaCab(k) })))}`] }[v]()),
    ltCab: v => { helai(L.CAB[v].nama, `<div id="ltc" data-k="${v}"></div>`); papar(); },
    ltHari(v) { const k = kunci(), n = +v, a = L.siap(saya(), k).has(n), x = L.sesiHari(k, n, cedera()), t = `<button class="btn penuh" data-a="ltTanda" data-v="${n}">${a ? 'Set semula kepada belum buat' : 'Tanda sudah buat'}</button>`;
      if (!x || !x.item.length) return helai(`Hari ${n}`, `<div class="kad"><h3>${x ? 'Tidak sesuai hari ini' : 'Hari rehat'}</h3><p>${x ? 'Gerakan ini tidak sesuai dengan kecederaan dalam Profil.' : 'Biar otot pulih. Jalan santai atau regangan ringan sudah memadai.'}</p></div>${t}`);
      sesi(`Hari ${n}`, x, `<h2 style="margin-top:0">${x.teks}</h2>${x.terhad ? '<div class="kad amaran"><p>Gerakan utama ditukar kerana kecederaan dalam Profil.</p></div>' : ''}`, t); },
    async ltTanda(v) { const k = kunci(), n = +v, a = !L.siap(saya(), k).has(n); await L.tanda(saya(), k, n, a); aksi.tutup(); papar(); lukis(); toast(`Hari ${n} ditanda ${a ? 'sudah' : 'belum'} buat`); },
    async ltSemula() { if (!confirm('Set semula semua hari kepada belum buat?')) return; await L.semula(saya(), kunci()); papar(); lukis(); },
    ltMula: () => { const { teks, terhad, ...x } = kini; mula(x); }
  });
  return { segar: papar, menu: () => kump('Latihan khas', [{ a: 'ltMenu', v: 'gaya', i: 'denyut', t: 'Ikut gaya', n: 'Silat, tinju, kickboxing, tai chi, barre' }, { a: 'ltMenu', v: 'alat', i: 'medal', t: 'Ikut alat', n: 'Dumbbell, kettlebell, band, foam roller' }, { a: 'ltMenu', v: 'cab', i: 'trofi', t: 'Cabaran berhari', n: 'Push-up, squat, plank dan burpee' }, { a: 'gmBuka', i: 'kalendar', t: 'Rancangan gim 12 minggu', n: gim.nota() }]),
    async siap(p, aktif) { if (!p.cab) return; const [k, n] = p.cab.split(':'); if (L.siap(saya(), k).has(+n)) return; if (cukup(p, aktif)) await L.tanda(saya(), k, +n, true); else toast('Banyak yang dilangkau, jadi hari ini belum ditanda siap'); } };
}
