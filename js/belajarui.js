// Paparan tatabahasa English, cara tulis huruf Mandarin, serta ibu negara dan bendera.
import * as T from './tatabahasa.js';
import * as W from './tulis.js';
import * as N from './negara.js';
import { kump } from './susun.js';

export function pasang(alat) {
  const { aksi, helai, h, saya, cip, $ } = alat, isi = (id, x) => { const e = $('#' + id); if (e) e.innerHTML = x; };

  /* ---------- Tatabahasa ---------- */
  let tk = '', jw = [];
  const lukisTB = () => { const m = T.markah(saya()); isi('blt', `<p class="redup">Satu topik, tiga soalan. Mula dari atas.</p><ul class="senarai">${Object.entries(T.TATA).map(([k, x]) => `<li><button class="isi" data-a="blTopik" data-v="${k}"><b>${x.nama}</b><small>${k in m ? `Terbaik ${m[k]} daripada 3` : 'Belum cuba'}</small></button>${m[k] === 3 ? '<b aria-label="Siap">✓</b>' : ''}</li>`).join('')}</ul>`); };
  function lukisTopik() {
    const x = T.TATA[tk], siap = jw.length === 3 && !jw.includes(undefined), b = jw.filter((j, i) => j === x.soalan[i][2]).length;
    isi('blp', `<ul class="idea">${x.terang.map(y => `<li>${y}</li>`).join('')}</ul><div class="kad">${x.contoh.map(([e, m]) => `<p style="margin:8px 0"><b>${h(e)}</b><br><span class="redup">${h(m)}</span></p>`).join('')}</div><h2>Cuba</h2>${x.soalan.map(([s, p, betul, sebab], i) => `<div class="kad"><p><b>${i + 1}. ${h(s)}</b></p><div class="jawapan">${p.map((o, j) => `<button class="btn penuh ${jw[i] === undefined ? '' : j === betul ? 'betul' : j === jw[i] ? 'salah' : ''}" data-a="blJawab" data-v="${i}:${j}" ${jw[i] === undefined ? '' : 'disabled'}>${h(o)}${jw[i] !== undefined && j === betul ? ' ✓' : ''}</button>`).join('')}</div>${jw[i] === undefined ? '' : `<p role="status" style="margin-top:8px">${jw[i] === betul ? 'Betul. ' : 'Belum tepat. '}${h(sebab)}</p>`}</div>`).join('')}${siap ? `<div class="kad tengah" role="status"><h3>${b} daripada 3 betul</h3></div><button class="btn penuh" data-a="blUlang">Cuba semula</button>` : ''}`);
  }

  /* ---------- Tulis huruf ---------- */
  let hf = null, siapG = 0, jam = null, silap = 0;
  const d = g => 'M' + g.map(p => p.join(' ')).join('L');
  const lukisSenaraiW = () => { const a = W.siap(saya()); isi('blw', `<p class="redup">Ikut garisan dengan jari. Urutan yang betul memudahkan tulisan kemas.</p><p><b>${a.length}</b> daripada ${W.AKSARA.length} siap</p><div class="aksara">${W.AKSARA.map((x, i) => `<button data-a="blHuruf" data-v="${i}" aria-label="${h(x.m)}, ${a.includes(x.h) ? 'siap' : 'belum'}" aria-pressed="${a.includes(x.h)}"><b lang="zh-CN">${x.h}</b><small>${h(x.m.split(',')[0])}</small></button>`).join('')}</div><h2>Peraturan urutan</h2><ul class="idea">${W.PERATURAN.map(x => `<li>${x}</li>`).join('')}</ul>`); };
  function lukisH() {
    const x = W.AKSARA[hf], n = x.g.length, habis = siapG >= n;
    isi('blh', `<p class="tengah"><b style="font-size:1.3rem">${x.p}</b><br><span class="redup">${h(x.m)}, ${n} garisan</span></p>
      <svg id="blsvg" class="kanji" viewBox="0 0 100 100" role="img" aria-label="Petak tulis ${h(x.m)}"><path class="grid" d="M50 0V100M0 50H100"/>${x.g.map(g => `<path class="hantu" d="${d(g)}"/>`).join('')}${x.g.slice(0, siapG).map(g => `<path class="dakwat" d="${d(g)}"/>`).join('')}${habis ? '' : `<circle class="mula" cx="${x.g[siapG][0][0]}" cy="${x.g[siapG][0][1]}" r="4.5"/>${silap > 1 ? `<path class="bantu" d="${d(x.g[siapG])}"/>` : ''}`}<path id="bljari" class="jari"/></svg>
      <p class="tengah" role="status">${habis ? '<b>Siap. Bagus!</b>' : `Garisan ${siapG + 1} daripada ${n}. Mula dari titik merah.`}</p><div class="baris balut tengah"><button class="btn kecil" data-a="blTunjuk">Tunjuk cara</button><button class="btn kecil" data-a="blSemula">Tulis semula</button></div>${habis && hf < W.AKSARA.length - 1 ? `<button class="btn utama penuh" style="margin-top:12px" data-a="blLain">Huruf seterusnya</button>` : ''}`);
    const s = $('#blsvg'); let titik = null; const di = e => { const r = s.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100].map(v => Math.round(v * 10) / 10); };
    s.onpointerdown = e => { if (siapG >= n || jam) return; e.preventDefault(); s.setPointerCapture?.(e.pointerId); titik = [di(e)]; };
    s.onpointermove = e => { if (!titik) return; titik.push(di(e)); $('#bljari').setAttribute('d', d(titik)); };
    s.onpointerup = s.onpointercancel = async () => { if (!titik) return; const t = titik; titik = null; if (W.padan(t, x.g[siapG])) { siapG++; silap = 0; navigator.vibrate?.(20); if (siapG >= n) { await W.tanda(saya(), x.h); lukisSenaraiW(); } } else silap++; lukisH(); };
  }
  function tunjuk() {
    clearTimeout(jam); const x = W.AKSARA[hf]; siapG = 0; silap = 0; let i = 0; jam = 1;
    const satu = () => { const s = $('#blsvg'); if (!s) { jam = null; return; } s.querySelector('.mula')?.remove(); if (i >= x.g.length) { jam = null; return void lukisH(); } const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d(x.g[i++])); p.setAttribute('class', 'dakwat tulisgerak'); p.setAttribute('pathLength', '1'); s.append(p); jam = setTimeout(satu, 800); };
    lukisH(); satu();
  }

  /* ---------- Negara ---------- */
  let nj = 'ibu', nb = '', nq = null, nm = [0, 0], elak = [], cari = '';
  const baru = () => { nq = { ...N.soalan(nj, nb, elak), jawab: '' }; elak = [...elak, nq.x.iso].slice(-25); };
  const bdr = (x, b = '') => `<span class="bendera ${b}" aria-hidden="true">${N.bendera(x.iso)}</span>`;
  function lukisN() {
    const { x, pilihan, jawab } = nq, betul = jawab === x.iso;
    isi('bln', `${cip('blNJenis', [['ibu', 'Ibu negara'], ['bendera', 'Bendera']], nj, 'balut')}${cip('blNBenua', [['', 'Semua'], ...N.BENUA.map(b => [b, b])], nb, 'balut')}<p class="redup">${nm[0]} betul daripada ${nm[1]}</p>
      <div class="kad tengah">${bdr(x, 'besar')}${nj === 'ibu' ? `<h3>Apakah ibu negara ${x.nama}?</h3>` : '<h3>Bendera negara mana?</h3>'}</div><div class="jawapan">${pilihan.map(o => `<button class="btn penuh ${jawab ? o.iso === x.iso ? 'betul' : o.iso === jawab ? 'salah' : '' : ''}" data-a="blNJawab" data-v="${o.iso}" ${jawab ? 'disabled' : ''}>${nj === 'ibu' ? o.ibu : o.nama}${jawab && o.iso === x.iso ? ' ✓' : ''}</button>`).join('')}</div>
      ${jawab ? `<p role="status" style="margin:10px 0"><b>${betul ? 'Betul!' : 'Belum tepat.'}</b> ${x.nama}: ${x.ibu}.</p><button class="btn utama penuh" data-a="blNTerus">Seterusnya</button>` : ''}<button class="btn penuh" style="margin-top:10px" data-a="blNSenarai">Lihat semua negara</button>`);
  }
  const lukisNS = () => { const q = cari.toLowerCase(), a = N.NEGARA.filter(x => !q || (x.nama + x.ibu).toLowerCase().includes(q)); isi('blns', N.BENUA.map(b => { const z = a.filter(x => x.benua === b); return z.length ? `<h2>${b}</h2><ul class="senarai">${z.map(x => `<li>${bdr(x)}<span class="isi"><b>${x.nama}</b><small>${x.ibu}</small></span></li>`).join('')}</ul>` : ''; }).join('') || '<p class="kosong">Tiada negara sepadan.</p>'); };

  Object.assign(aksi, {
    blTata: () => { helai('Tatabahasa English', '<div id="blt"></div>'); lukisTB(); }, blTopik: v => { tk = v; jw = []; helai(T.TATA[v].nama, '<div id="blp"></div>'); lukisTopik(); },
    blJawab: async v => { const [i, j] = v.split(':').map(Number); if (jw[i] !== undefined) return; jw[i] = j; lukisTopik(); const s = T.TATA[tk].soalan; if ([0, 1, 2].every(k => jw[k] !== undefined)) { await T.simpan(saya(), tk, jw.filter((x, k) => x === s[k][2]).length); lukisTB(); } }, blUlang: () => { jw = []; lukisTopik(); },
    blTulis: () => { helai('Tulis huruf Mandarin', '<div id="blw"></div>'); lukisSenaraiW(); }, blHuruf: v => { hf = +v; siapG = silap = 0; helai('Tulis huruf', '<div id="blh"></div>', { bilaTutup: () => { clearTimeout(jam); jam = null; } }); lukisH(); },
    blTunjuk: tunjuk, blSemula: () => { clearTimeout(jam); jam = null; siapG = silap = 0; lukisH(); }, blLain: () => { hf++; siapG = silap = 0; lukisH(); },
    blNegara: () => { nm = [0, 0]; elak = []; baru(); helai('Ibu negara dan bendera', '<div id="bln"></div>'); lukisN(); }, blNJenis: v => { nj = v; baru(); lukisN(); }, blNBenua: v => { nb = v; elak = []; baru(); lukisN(); },
    blNJawab: v => { if (nq.jawab) return; nq.jawab = v; nm[1]++; if (v === nq.x.iso) nm[0]++; lukisN(); }, blNTerus: () => { baru(); lukisN(); },
    blNSenarai: () => { cari = ''; helai('Semua negara', '<label>Cari<input id="blcari" autocomplete="off" placeholder="Nama negara atau ibu negara"></label><div id="blns"></div>'); lukisNS(); $('#blcari').oninput = e => { cari = e.target.value.trim(); lukisNS(); }; }
  });
  return { menu: () => kump('Ilmu lain', [{ a: 'blTata', i: 'rekod', t: 'Tatabahasa English', n: `${Object.values(T.markah(saya())).filter(x => x === 3).length} daripada ${Object.keys(T.TATA).length} topik siap` }, { a: 'blTulis', i: 'ukur', t: 'Tulis huruf Mandarin', n: `${W.siap(saya()).length} daripada ${W.AKSARA.length} huruf` }, { a: 'blNegara', i: 'bintang', t: 'Ibu negara dan bendera', n: `${N.NEGARA.length} negara` }]) };
}
