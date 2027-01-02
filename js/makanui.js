// Paparan Makan: resepi, perapan, salad, alat dapur. Pembantu paparan diterima daripada app.js.
import * as D from './data.js';
import * as K from './kira.js';
import * as M from './makan.js';
import { perinci, perinciPerap, LANGKAH_SALAD } from './perinci.js';
import { PERAPAN, RASA } from './perapan.js';
import { kump, ubin } from './susun.js';
import { SUHU, notaBeli } from './dapur.js';
import { bip, sebut, hidupkanBunyi } from './pemasa.js';
import { PEDAS, keAirFryer } from './resepiui.js';

const { iso, no, tarikhPapar } = K;
const HATI = p => `<svg class="hati ${p ? 'penuh' : ''}" viewBox="36 36 28 28" aria-hidden="true"><path d="M50 60.5C40 53 37 46.5 40.5 41.5C43.5 37.5 49 39 50 44C51 39 56.5 37.5 59.5 41.5C63 46.5 60 53 50 60.5Z"/></svg>`;
const SUKAR = ['', 'Mudah', 'Sederhana', 'Mencabar'];
const NAMA_JENIS = { ayam: 'Ayam', ikan: 'Ikan', seafood: 'Seafood', daging: 'Daging' };

export function pasang(alat) {
  const { aksi, borang, helai, h, saya, dia, nama, cip, medan, nombor, pilihan, suis, lukis, siapSimpan, toast, ubahT, $, besar } = alat;
  const T = () => D.meta.tetapan;
  let f = {}, had = 30, orang = 2, perap = { jenis: 'ayam', rasa: '', berat: 500 }, salad = null, masak = null, kunciSkrin = null;
  const alahan = () => D.profil(saya()).alahan || '';
  const tambahan = []; // bahagian halaman daripada modul lain (rancangan, rekod)

  /** Lukis semula isi helaian tanpa mengubah skrol. */
  function isi(id, html) {
    const el = $('#' + id);
    if (!el) return;
    const a = el.closest('.helai'), y = a.scrollTop, x = [...el.querySelectorAll('.cip')].map(c => c.scrollLeft), buka = [...el.querySelectorAll('details')].map(d => d.open);
    el.innerHTML = html;
    el.querySelectorAll('.cip').forEach((c, i) => { c.scrollLeft = x[i] || 0; });
    el.querySelectorAll('details').forEach((d, i) => { if (buka[i] !== undefined) d.open = buka[i]; });
    a.scrollTop = y;
  }

  /* ---------- Senarai resepi ---------- */
  const ringkas = r => `<span class="kal">${no(r.kal)} kcal</span> ${r.minit} minit, protein ${r.prot} g`;
  const baris = (r, a = 'mkResepi') => `<li><button class="isi" data-a="${a}" data-v="${r.id}"><b>${h(r.nama)}</b><small>${ringkas(r)}, RM${(r.kos * 2 / r.orang).toFixed(2)}</small></button>
    ${M.kenaAlahan(r, alahan()) ? '<span class="lencana">Alahan</span>' : ''}<button class="ikonbtn" data-a="mkFav" data-v="${r.id}" aria-pressed="${!!M.suka(saya(), r.id).fav}" aria-label="Favourite ${h(r.nama)}">${HATI(M.suka(saya(), r.id).fav)}</button></li>`;
  function cipKira(k, pilih, kini) {
    const ada = pilih.map(([v, t]) => [v, t, M.kira(f, saya(), k, v)]).filter(([v, , n]) => n || (Array.isArray(kini) ? kini.includes(v) : kini === v));
    return `<div class="cip">${ada.map(([v, t, n]) => `<button type="button" data-a="mkTapis" data-k="${k}" data-v="${v}" aria-pressed="${Array.isArray(kini) ? kini.includes(v) : kini === v}">${h(t)} <small>${n}</small></button>`).join('')}</div>`;
  }
  const hasil = () => { const s = M.tapis({ ...f, alahan: f.elak ? alahan() : '' }, saya()); s.sort((x, y) => (x.kal > 500) - (y.kal > 500)); return `<p class="redup">${s.length} resepi. Kalori seorang, harga untuk 2 orang.</p><ul class="senarai">${s.slice(0, had).map(r => baris(r)).join('') || '<li class="kosong">Tiada resepi sepadan. Buang satu penapis.</li>'}</ul>${s.length > had ? '<button class="btn penuh" style="margin-top:12px" data-a="mkLagi">Tunjuk lagi</button>' : ''}`; };
  function lukisResepi() {
    const bil = Object.entries(f).filter(([k, v]) => v && v.length !== 0 && !['cari', 'kat'].includes(k)).length;
    const atas = f.kat === 'nasi' || (f.tag || []).includes('tk'), negara = `${cipKira('negara', M.NEGARA.map(n => [n, n]), f.negara)}${f.negara === 'Malaysia' ? cipKira('negeri', M.NEGERI.map(n => [n, n]), f.negeri) : ''}`;
    isi('mkr', `<input type="search" data-c="mkCari" value="${h(f.cari || '')}" placeholder="Cari resepi atau bahan" aria-label="Cari resepi atau bahan" style="margin-bottom:10px">
      ${cipKira('kat', Object.entries(M.KATEGORI), f.kat)}${f.kat === 'lauk' ? cipKira('protein', Object.entries(M.PROTEIN), f.protein) : ''}${atas ? negara : ''}
      <details class="jadual tapis"><summary>Penapis${bil ? ` (${bil} dipilih)` : ''}</summary>
        <p class="label">Waktu</p>${cipKira('waktu', Object.entries(M.WAKTU), f.waktu)}${f.kat === 'lauk' ? '' : `<p class="label">Protein</p>${cipKira('protein', Object.entries(M.PROTEIN), f.protein)}`}
        ${atas ? '' : `<p class="label">Negara</p>${negara}`}
        <p class="label">Cara masak</p>${cipKira('cara', Object.entries(M.CARA), f.cara)}<p class="label">Lain-lain</p>${cipKira('tag', Object.entries(M.TAMBAHAN), f.tag || [])}</details>
      ${cip('mkFavT', [['', 'Semua'], ['saya', 'Favourite saya'], ['berdua', 'Favourite berdua'], ['sorok', 'Disembunyi'], ...(alahan() ? [['elak', 'Elak alahan saya']] : [])], [f.sorok ? 'sorok' : f.fav || '', ...(f.elak ? ['elak'] : [])])}
      ${bil || f.cari || f.kat ? '<button class="teksbtn" data-a="mkKosong">Kosongkan penapis</button>' : ''}<div id="mkh">${hasil()}</div>`);
  }
  function bukaSenarai(x = {}, tajuk = 'Resepi') { f = { ...x }; had = 30; helai(tajuk, '<div id="mkr"></div><button class="btn penuh" style="margin-top:14px" data-a="mkBorang">Tambah resepi sendiri</button>'); lukisResepi(); }

  /* ---------- Satu resepi ---------- */
  // Resepi asas dapat langkah terperinci ikut bilangan orang. Resepi sendiri dan AI kekal seperti yang ditulis.
  const pedas = r => M.pedaskan(r, PEDAS.find(p => p[0] === T().pedas)?.[2] ?? 1);
  const langkah = r => r.sendiri || r.luar ? r.langkah : perinci(r, orang / r.orang);
  function lukisSatu() {
    const el = $('#mks');
    if (!el) return;
    const r = pedas(M.dapat(el.dataset.id)), s = M.suka(saya(), r.id), p = M.suka(dia(), r.id), g = orang / r.orang, jenis = { ayam: 'ayam', daging: 'daging', kambing: 'daging', ikan: 'ikan', seafood: 'seafood' }[r.protein];
    isi('mks', `<p class="redup">${[M.KATEGORI[r.kat], r.negeri || r.negara, r.cara.map(c => M.CARA[c]).join(', '), SUKAR[r.sukar]].join(' · ')}</p>
      <div class="angka"><div><b>${r.minit}</b><span>minit</span></div><div><b>${no(r.kal)}</b><span>kcal seorang</span></div><div><b>${r.prot} g</b><span>protein</span></div><div><b>${no(r.kos * g, 0)}</b><span>RM anggaran</span></div></div>
      ${M.kenaAlahan(r, alahan()) ? '<div class="kad amaran"><b>Mungkin mengandungi alahan anda.</b><p class="redup">Semak bahan sebelum memasak.</p></div>' : ''}
      ${r.semak.length ? `<div class="kad amaran"><b>Semak logo halal</b><p class="redup">${r.semak.map(h).join(', ')}</p></div>` : ''}
      <div class="baris balut" style="margin-bottom:12px"><button class="btn kecil" data-a="mkFav" data-v="${r.id}" aria-pressed="${!!s.fav}">${HATI(s.fav)} ${s.fav && p.fav ? 'Favourite berdua' : s.fav ? 'Favourite saya' : 'Favourite'}</button><button class="btn kecil" data-a="mkSorok" data-v="${r.id}">${s.sorok ? 'Tunjuk semula' : 'Sembunyikan'}</button>${r.sendiri ? `<button class="btn kecil" data-a="mkBorang" data-v="${r.id}">Ubah</button>` : ''}</div>
      <div class="bintang" role="group" aria-label="Rating saya">${[1, 2, 3, 4, 5].map(n => `<button data-a="mkBintang" data-v="${n}" aria-label="${n} bintang" aria-pressed="${(s.bintang || 0) >= n}">★</button>`).join('')}${p.bintang ? `<span class="redup">${h(nama(dia()))} ${p.bintang}/5</span>` : ''}</div>
      <div class="baris jarak"><h2>Bahan</h2><div class="baris"><button class="btn kecil" data-a="mkOrang" data-v="-1" aria-label="Kurang orang" ${orang <= 1 ? 'disabled' : ''}>−</button><b>${orang} orang</b><button class="btn kecil" data-a="mkOrang" data-v="1" aria-label="Tambah orang">+</button></div></div>
      ${M.adaPedas(r) ? cip('rsPedas', PEDAS.map(p => [p[0], p[1]]), T().pedas || 'biasa') : ''}${r.diubah ? '<p class="redup">Sukatan ini sudah diubah oleh awak berdua.</p>' : ''}
      <ul class="idea">${r.bahan.map(b => `<li>${h(M.bahanTeks(b, g))}</li>`).join('')}</ul>
      ${jenis ? `<button class="btn penuh" data-a="mkTukarPerap" data-v="${jenis}">Tukar perapan</button>` : ''}
      <h2>Cara masak</h2><ol class="langkah">${langkah(r).map(l => `<li>${h(l)}</li>`).join('')}</ol>
      <button class="btn utama penuh" data-a="mkMasak" data-v="${r.id}">Mula memasak</button>${tambahan.map(t => t.resepi?.(r) || '').join('')}
      <p class="redup" style="margin-top:12px">${r.baik.length ? `Sumber baik ${r.baik.join(', ')}. ` : ''}${r.kat === 'lauk' ? 'Nasi tidak dikira. ' : ''}${r.tag.includes('tk') ? 'Tanpa karbo bermaksud tiada nasi, mi, roti, tepung, ubi atau gula. Sayur dan tenusu masih ada sedikit karbo. ' : ''}Kalori, protein dan kos ialah anggaran.</p>`);
  }

  /* ---------- Pemasa dapur (terus berjalan walaupun halaman ditukar) ---------- */
  const pemasaKad = () => (T().dapur || []).map((p, i) => `<div class="kad baris"><div class="isi"><b>${h(p.nama)}</b><br><span data-dapur="${p.tamat}">${bakiMs(p.tamat)}</span></div><button class="btn kecil" data-a="mkPadamPemasa" data-v="${i}">Buang</button></div>`).join('');
  const bakiMs = t => { const s = Math.round((t - Date.now()) / 1000); return s <= 0 ? 'Siap' : `${s >= 3600 ? Math.floor(s / 3600) + ':' : ''}${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };
  setInterval(() => {
    const d = T().dapur;
    if (!d?.length) return;
    document.querySelectorAll('[data-dapur]').forEach(e => { e.textContent = bakiMs(+e.dataset.dapur); });
    d.filter(p => p.tamat <= Date.now() && !p.bunyi).forEach(p => { p.bunyi = true; D.simpanMeta(); bip(true); setTimeout(() => bip(true), 600); sebut(`${p.nama} siap`); toast(`${p.nama} siap`); });
  }, 1000);
  function mulaPemasa(nm, minit) { hidupkanBunyi(); ubahT('dapur', [...(T().dapur || []).filter(p => p.tamat > Date.now()), { nama: nm, tamat: Date.now() + minit * 60000 }].slice(-6)); toast(`Pemasa ${minit} minit bermula`); }

  /* ---------- Mod memasak ---------- */
  function lukisMasak() {
    const { l: L, r, i } = masak, l = L[i], m = l.match(/(\d+)(?: hingga (\d+))? minit/);
    isi('mkm', `<p class="redup">Langkah ${i + 1} daripada ${L.length}</p><p class="langkahbesar">${h(l)}</p>${m ? `<button class="btn kuning penuh" data-a="mkPemasa" data-v="${m[1]}">Mula pemasa ${m[1]} minit</button>` : ''}
      <div class="baris" style="margin:14px 0"><button class="btn penuh" data-a="mkLangkah" data-v="-1" ${i ? '' : 'disabled'}>Sebelum</button><button class="btn penuh" data-a="mkBaca">Baca semula</button><button class="btn utama penuh" data-a="mkLangkah" data-v="1">${i === L.length - 1 ? 'Siap' : 'Seterusnya'}</button></div>
      <div id="mkp">${pemasaKad()}</div><details class="jadual"><summary>Bahan</summary><ul class="idea">${r.bahan.map(b => `<li>${h(M.bahanTeks(b, orang / r.orang))}</li>`).join('')}</ul></details><p class="redup">Pemasa berbunyi selagi apps terbuka.</p>`);
  }

  /* ---------- Perapan ---------- */
  const masaPerap = p => p.maks <= 30 ? `${p.min} hingga ${p.maks} minit` : '2 hingga 24 jam';
  const kalPerap = p => M.nilai(p.bahan, 1).kal;
  function lukisPerap() {
    const s = PERAPAN.filter(p => p.jenis === perap.jenis && (!perap.rasa || p.rasa.includes(perap.rasa)));
    isi('mkpr', `${cip('mkPJenis', Object.entries(NAMA_JENIS), perap.jenis)}${cip('mkPRasa', [['', 'Semua rasa'], ...RASA.map(r => [r, `${besar(r)} ${PERAPAN.filter(p => p.jenis === perap.jenis && p.rasa.includes(r)).length}`])], perap.rasa)}
      <ul class="senarai">${s.map(p => `<li><button class="isi" data-a="mkPerap" data-v="${p.id}"><b>${h(p.nama)}</b><small><span class="kal">${no(kalPerap(p))} kcal</span> untuk 500 g. ${p.rasa.join(', ')}. ${masaPerap(p)}. ${p.cara.map(c => M.CARA[c]).join(', ')}</small></button></li>`).join('')}</ul>`);
  }
  function lukisPerapSatu() {
    const el = $('#mkps');
    if (!el) return;
    const p = PERAPAN.find(x => x.id === el.dataset.id), semak = p.bahan.filter(([b]) => M.lengkap({ bahan: [[b, 1]], orang: 1, tag: [], minit: 99 }).semak.length).map(b => b[0]);
    isi('mkps', `<p class="redup">${NAMA_JENIS[p.jenis]}, ${p.rasa.join(', ')}</p><p><span class="kal">${no(kalPerap(p) * perap.berat / 500)} kcal</span> untuk bahan perapan sahaja, tidak termasuk ${NAMA_JENIS[p.jenis].toLowerCase()}.</p><div class="kad"><h3>Berapa berat?</h3><div class="baris" style="margin-top:8px">${[250, 500, 1000].map(b => `<button class="btn kecil ${perap.berat === b ? 'biru' : ''}" data-a="mkBerat" data-v="${b}">${M.jumlahTeks(b, 'g')}</button>`).join('')}<input type="number" data-c="mkBerat" aria-label="Berat dalam gram" inputmode="numeric" min="50" max="10000" value="${perap.berat}" style="margin:0"></div></div>
      ${semak.length ? `<div class="kad amaran"><b>Semak logo halal</b><p class="redup">${semak.join(', ')}</p></div>` : ''}<h2>Bahan</h2><ul class="idea">${p.bahan.map(b => `<li>${h(M.bahanTeks(b, perap.berat / 500))}</li>`).join('')}</ul>
      <p><b>Perap ${masaPerap(p)}</b> dalam peti sejuk.${p.maks <= 30 ? ' Jangan lebih lama kerana isi boleh jadi lembik.' : ''}</p><p>Sesuai untuk ${p.cara.map(c => M.CARA[c].toLowerCase()).join(', ')}.</p><h2>Cara perap dan masak</h2><ol class="langkah">${perinciPerap(p, perap.berat).map(l => `<li>${h(l)}</li>`).join('')}</ol>
      <button class="btn utama penuh" style="margin:12px 0" data-a="mkMulaPerap" data-v="${p.id}">Mula perap sekarang</button><button class="btn penuh" data-a="mkBeku" data-v="${p.id}">Simpan sebagai perapan beku</button>`);
  }
  function perapanAktif() {
    return D.senarai('PERAPAN').map(r => {
      const d = r.data, p = PERAPAN.find(x => x.id === d.p), butang = `<button class="btn kecil" data-a="mkPerapSiap" data-v="${r.id}">Sudah guna</button>`;
      if (!p) return '';
      if (d.beku) { const guna = K.tambahHari(r.tarikh, ['ayam', 'daging'].includes(p.jenis) ? 90 : 60); return `<li><div class="isi"><b>${h(d.nama)}</b><small>Dibekukan ${tarikhPapar(r.tarikh)}. Guna sebelum ${tarikhPapar(guna, { day: 'numeric', month: 'short', year: 'numeric' })}${guna < iso() ? ' (sudah lepas)' : ''}</small></div>${butang}</li>`; }
      const m = Math.floor((Date.now() - d.mula) / 60000), jam = x => x >= 120 ? `${Math.floor(x / 60)} jam` : `${x} minit`;
      return `<li><div class="isi"><b>${h(d.nama)}</b><small>${m < p.min ? `${jam(p.min - m)} lagi boleh dimasak` : m <= p.maks ? `Sedia dimasak. Masak dalam ${jam(p.maks - m)}` : 'Sudah melebihi masa. Masak segera atau buang jika berbau.'}</small></div>${butang}</li>`;
    }).join('');
  }

  /* ---------- Salad ---------- */
  function lukisSalad() {
    const b = Object.entries(M.SALAD).flatMap(([k, s]) => s.filter(([n]) => salad.bahan.includes(n)).map(x => x)), a = M.nilai(b, 1), s = M.nilai(M.SOS[salad.sos] || [], 1);
    isi('mksl', `${Object.entries(M.SALAD).map(([k, x]) => `<p class="label">${k}</p>${cip('mkSalad', x.map(([n]) => [n, besar(n)]), salad.bahan, 'balut')}`).join('')}<p class="label">Sos</p>${cip('mkSos', [['', 'Tanpa sos'], ...Object.keys(M.SOS).map(n => [n, n])], salad.sos, 'balut')}
      <div class="kad"><p><b>${no(a.kal)} kcal</b> tanpa sos, protein ${a.prot + s.prot} g</p><p>Sos ${no(s.kal)} kcal. Jumlah <b>${no(a.kal + s.kal)} kcal</b></p>${b.length ? `<ul class="idea">${[...b, ...(M.SOS[salad.sos] || [])].map(x => `<li>${h(M.bahanTeks(x))}</li>`).join('')}</ul>` : '<p class="redup">Pilih sayur, satu protein dan satu topping.</p>'}${salad.sos === 'Balsamic' || salad.sos === 'Yogurt herba' || salad.sos === 'Madu mustard' || salad.bahan.includes('keju feta') ? '<p class="redup">Semak logo halal pada sos, yogurt atau keju.</p>' : ''}</div>
      <button class="btn utama penuh" data-a="mkSaladSimpan" ${b.length ? '' : 'disabled'}>Simpan sebagai resepi</button><h2>Salad siap</h2><button class="btn penuh" data-a="mkBuka" data-v="saladsiap">Lihat ${M.tapis({ kat: 'salad' }, saya()).length} resepi salad</button>`);
  }

  /* ---------- Alat dapur ---------- */
  const oven = c => `${c}°C = ${Math.round((c * 9 / 5 + 32) / 5) * 5}°F. Oven kipas ${c - 20}°C. Air fryer ${c - 20}°C dan kurangkan masa kira-kira satu perlima.`;
  function alatDapur() {
    helai('Alat dapur', `<div class="kad"><h3>Suhu selamat memasak</h3><table>${SUHU.map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join('')}</table><p class="redup" style="margin-top:8px">Ukur di bahagian paling tebal dengan termometer dapur.</p></div>
      <div class="kad"><h3>Tukar sukatan</h3><form data-f="mkSukat" class="tiga" style="align-items:end">${nombor('Jumlah', 'n', 1, 'min="0" step="any" required')}${pilihan('Daripada', 'dari', Object.keys(M.SUKATAN).map(k => [k, k]), 'cawan')}${pilihan('Kepada', 'ke', Object.keys(M.SUKATAN).map(k => [k, k]), 'sudu besar')}<button class="btn" style="grid-column:1/-1">Kira</button></form><p id="mkSukatH" style="margin-top:8px"></p></div>
      <div class="kad"><h3>Suhu oven</h3><input type="range" min="120" max="250" step="10" value="180" data-c="mkOven" aria-label="Suhu oven"><p id="mkOvenH">${oven(180)}</p></div>
      <div class="kad"><h3>Oven ke air fryer</h3><form data-f="mkKeAF" class="dua" style="align-items:end">${nombor('Suhu oven (°C)', 'c', 180, 'min="100" max="260" required')}${nombor('Masa oven (minit)', 'm', 30, 'min="1" max="300" required')}<button class="btn" style="grid-column:1/-1">Tukar</button></form><p id="mkAFH" style="margin-top:8px"></p></div>
      <div class="kad"><h3>Masa air fryer</h3><table>${M.AIRFRYER.map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join('')}</table><p class="redup" style="margin-top:8px">Balikkan separuh jalan. Pastikan bahagian tengah masak.</p></div>
      <div class="kad"><h3>Ganti bahan</h3><table>${M.GANTI.map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join('')}</table></div>`);
  }

  /* ---------- Halaman ---------- */
  function halaman() {
    const ap = perapanAktif(), pm = pemasaKad(), b = (v, i, t, n) => ({ a: 'mkBuka', v, i, t, n });
    return `${tambahan.map(t => t.halaman?.() || '').join('')}${pm ? `<h2>Pemasa</h2>${pm}` : ''}${ap ? `<h2>Sedang diperap</h2><ul class="senarai kumptik">${ap}</ul>` : ''}
      ${kump('Rancang dan rekod', [b('rancang', 'kalendar', 'Rancang Minggu', 'Menu tujuh hari'), b('belanja', 'troli', 'Senarai Belanja', 'Ikut menu minggu ini'), b('rekodmakan', 'rekod', 'Rekod makan', 'Kalori, protein dan sayur')])}
      <h2>Resepi</h2>${ubin([b('resepi', 'senarai', 'Semua'), b('lauk', 'pinggan', 'Lauk'), b('nasi', 'mangkuk', 'Nasi, mi'), b('pasta', 'garfu', 'Pasta'), b('tk', 'tkk', 'Tanpa karbo'), b('sayur', 'daun', 'Sayur'), b('salad', 'periuk', 'Salad'), b('sarapan', 'matahari', 'Sarapan'), b('snek', 'epal', 'Snek'), b('minuman', 'cawan', 'Minuman'), b('perapan', 'botol', 'Perapan'), b('fav', 'hati', 'Favourite')], 4)}
      <h2>Cepat dan mudah</h2>${ubin([b('periuk1', 'periuk', 'Satu periuk'), b('minit15', 'jam', '15 minit'), b('sejuk', 'cawan', 'Minuman sejuk'), b('sos', 'botol', 'Sambal, sos')], 4)}
      ${kump('Cari idea', [{ a: 'mkKol', v: 'ka', i: 'pinggan', t: 'Resepi KA', n: 'Ilham Khairul Aming, versi lebih ringan' }, b('koleksi', 'senarai', 'Koleksi resepi', `${Object.keys(M.KOLEKSI).length} koleksi: Nyonya, kopitiam, sushi, slow cooker dan lain-lain`), b('belum', 'bintang', 'Belum pernah dicuba', 'Menu yang belum pernah dimakan atau dirancang'), b('supminggu', 'mangkuk', 'Sup seminggu', 'Tujuh sup berlainan'), { a: 'dpBahan', i: 'periuk', t: 'Masak ikut bahan', n: 'Tick bahan yang ada di rumah' }, { a: 'dpDiet', i: 'kalendar', t: 'Menu diet 7 hari', n: 'Siap ikut sasaran kalori' }, { a: 'dpBekal', i: 'simpan', t: 'Bekal pejabat', n: 'Lima set untuk hari bekerja' }, { a: 'dpTukar', i: 'epal', t: 'Tukar lebih sihat', n: 'Pilihan lebih ringan' }, { a: 'aiBuka', i: 'bintang', t: 'Cadangan AI' }])}
      ${kump('Dapur', [{ a: 'ilDapur', i: 'rekod', t: 'Ilmu dapur', n: 'Potong ayam, siang ikan, rempah, santan dan lain-lain' }, { a: 'dpBeli', i: 'senarai', t: 'Belanja dapur', n: notaBeli() }, { a: 'dpBajet', i: 'kad', t: 'Bajet dan resit', n: 'Perbelanjaan makanan sebulan' }, { a: 'dpAsas', i: 'troli', t: 'Barang asas', n: 'Tekan bila habis, terus masuk senarai belanja' }, { a: 'dpHarga', i: 'ukur', t: 'Harga barang sendiri', n: 'Supaya kos menu lebih tepat' }, b('alat', 'jam', 'Alat dapur', 'Suhu selamat, sukatan, oven ke air fryer'), { a: 'rsBuku', i: 'pdf', t: 'Buku resepi PDF', n: 'Himpun Favourite atau satu koleksi' }])}
      ${kump('Makan di luar', [{ a: 'luLuar', i: 'garfu', t: 'Kiraan makan luar', n: 'Berapa kali sebulan dan jumlahnya' }, { a: 'luPesan', i: 'rekod', t: 'Pesanan di kedai', n: 'Pesanan biasa awak berdua' }])}`;
  }
  let supMula = 0;
  const lukisSup = () => isi('mksm', `<p class="redup">Satu sup untuk setiap hari, protein berselang-seli.</p><ul class="senarai">${M.supSeminggu(supMula).map((r, i) => `<li><button class="isi" data-a="mkResepi" data-v="${r.id}"><small>${['Isnin', 'Selasa', 'Rabu', 'Khamis', 'Jumaat', 'Sabtu', 'Ahad'][i]}</small><b>${h(r.nama)}</b><small>${ringkas(r)}</small></button></li>`).join('')}</ul><button class="btn penuh" style="margin-top:14px" data-a="mkSupLain">Tukar sup</button>`);
  const BUKA = {
    koleksi: () => { const bil = {}; M.tapis({}, saya()).forEach(r => r.kol?.forEach(k => { bil[k] = (bil[k] || 0) + 1; })); helai('Koleksi resepi', M.KUMPULAN_KOL.map(([tajuk, ks]) => kump(tajuk, ks.map(k => { const [t, n, i] = M.KOLEKSI[k]; return { a: 'mkKol', v: k, i, t, n: `${n}. ${bil[k] || 0} resepi` }; }))).join('')); }, supminggu: () => { supMula = 0; helai('Sup seminggu', '<div id="mksm"></div>'); lukisSup(); },
    periuk1: () => bukaSenarai({ utama: 1, tag: ['1'] }, 'Satu periuk'), minit15: () => bukaSenarai({ utama: 1, tag: ['cepat'] }, 'Siap 15 minit'), sejuk: () => bukaSenarai({ kat: 'minuman', tag: ['sejuk'] }, 'Minuman sejuk'), sos: () => bukaSenarai({ kat: 'sos' }, 'Sambal dan sos'),
    belum: () => bukaSenarai({ belum: 1, utama: 1 }, 'Belum pernah dicuba'), resepi: () => bukaSenarai(), nasi: () => bukaSenarai({ kat: 'nasi' }, 'Nasi dan mi'), pasta: () => bukaSenarai({ kat: 'pasta' }, 'Pasta dan burger'), tk: () => bukaSenarai({ tag: ['tk'] }, 'Tanpa karbo'), sarapan: () => bukaSenarai({ kat: 'sarapan' }, 'Sarapan'), lauk: () => bukaSenarai({ kat: 'lauk' }, 'Lauk'), sayur: () => bukaSenarai({ kat: 'sayur' }, 'Sayur'), snek: () => bukaSenarai({ kat: 'snek' }, 'Snek'), minuman: () => bukaSenarai({ kat: 'minuman' }, 'Minuman'), fav: () => bukaSenarai({ fav: 'saya' }, 'Favourite'), saladsiap: () => bukaSenarai({ kat: 'salad' }, 'Salad'), alat: alatDapur,
    perapan: () => { helai('Perapan', '<div id="mkpr"></div>'); lukisPerap(); },
    salad: () => { salad = { bahan: ['salad', 'timun', 'tomato ceri'], sos: 'Lemon minyak zaitun' }; helai('Bina salad', '<div id="mksl"></div>'); lukisSalad(); }
  };
  const segarResepi = () => { lukisSatu(); lukisResepi(); lukis(); };

  /** Ambil resepi dan jadual cuti daripada Google Sheets, sekali setiap 12 jam. */
  async function rujukan(paksa) {
    if (!D.meta.sesi?.token || !navigator.onLine || (!paksa && Date.now() - (D.meta.rujukan?.masa || 0) < 432e5)) return false;
    const j = await D.panggil('rujukan', { token: D.meta.sesi.token });
    D.meta.rujukan = { masa: Date.now(), resepi: j.resepi || [], cuti: j.cuti || [], acara: j.acara || [] };
    await D.simpanMeta();
    lukis();
    return true;
  }

  Object.assign(aksi, {
    mkBuka: v => BUKA[v](), mkKol: v => bukaSenarai({ kol: v }, M.KOLEKSI[v][0]), mkSupLain: () => { supMula++; lukisSup(); },
    mkTapis(v, d) { const k = d.k; if (k === 'tag') { const t = f.tag || []; f.tag = t.includes(v) ? t.filter(x => x !== v) : [...t, v]; } else { f[k] = f[k] === v ? '' : v; if (k === 'negara') f.negeri = ''; } had = 30; lukisResepi(); },
    mkFavT(v) { if (v === 'elak') f.elak = !f.elak; else { f.sorok = v === 'sorok'; f.fav = v === 'sorok' ? '' : v; } had = 30; lukisResepi(); },
    mkKosong: () => { f = {}; had = 30; lukisResepi(); }, mkLagi: () => { had += 40; isi('mkh', hasil()); },
    mkResepi(v) { orang = M.dapat(v).ramai ? M.dapat(v).orang : T().orang || 2; helai(M.dapat(v).nama, `<div id="mks" data-id="${v}"></div>`); lukisSatu(); },
    mkFav: v => M.simpanSuka(saya(), v, { fav: !M.suka(saya(), v).fav }).then(segarResepi),
    mkSorok: v => { const s = !M.suka(saya(), v).sorok; return M.simpanSuka(saya(), v, { sorok: s }).then(() => { segarResepi(); toast(s ? 'Tidak akan dicadangkan lagi' : 'Dipaparkan semula'); }); },
    mkBintang: v => { const id = $('#mks').dataset.id, n = M.suka(saya(), id).bintang; M.simpanSuka(saya(), id, { bintang: n === +v ? 0 : +v }).then(segarResepi); },
    mkOrang: v => { orang = Math.min(20, Math.max(1, orang + +v)); if (!M.dapat($('#mks').dataset.id).ramai) ubahT('orang', orang); lukisSatu(); },
    mkTukarPerap: v => { perap.jenis = v; perap.rasa = ''; BUKA.perapan(); },
    async mkMasak(v) { hidupkanBunyi(); masak = { r: pedas(M.dapat(v)), i: 0 }; masak.l = langkah(masak.r); helai(masak.r.nama, '<div id="mkm"></div>', { bilaTutup: () => { masak = null; kunciSkrin?.release?.(); kunciSkrin = null; window.speechSynthesis?.cancel(); } }); lukisMasak(); sebut(masak.l[0]); try { kunciSkrin = await navigator.wakeLock?.request('screen'); } catch { /* tidak disokong */ } },
    mkLangkah: v => { const i = masak.i + +v; if (i >= masak.l.length) { aksi.tutup(); return toast('Selamat menjamu selera'); } masak.i = Math.max(0, i); lukisMasak(); sebut(masak.l[masak.i]); },
    mkBaca: () => { hidupkanBunyi(); sebut(masak.l[masak.i]); },
    mkPemasa: v => { mulaPemasa(masak.r.nama, +v); lukisMasak(); },
    mkPadamPemasa: v => { ubahT('dapur', T().dapur.filter((_, i) => i !== +v)); if ($('#mkp')) $('#mkp').innerHTML = pemasaKad(); lukis(); },
    mkPJenis: v => { perap.jenis = v; lukisPerap(); }, mkPRasa: v => { perap.rasa = v; lukisPerap(); },
    mkPerap: v => { helai(`Perapan ${PERAPAN.find(p => p.id === v).nama}`, `<div id="mkps" data-id="${v}"></div>`); lukisPerapSatu(); },
    mkBerat: v => { perap.berat = +v; lukisPerapSatu(); },
    mkMulaPerap: v => simpanPerap(v, false), mkBeku: v => simpanPerap(v, true),
    mkPerapSiap: v => D.padam(v).then(lukis),
    mkSalad: v => { salad.bahan = salad.bahan.includes(v) ? salad.bahan.filter(x => x !== v) : [...salad.bahan, v]; lukisSalad(); }, mkSos: v => { salad.sos = v; lukisSalad(); },
    async mkSaladSimpan() {
      const n = prompt('Nama salad', `Salad ${salad.bahan.find(b => M.SALAD.Protein.some(p => p[0] === b)) || 'sayur'} saya`)?.trim();
      if (!n) return;
      const b = [...Object.values(M.SALAD).flat().filter(([x]) => salad.bahan.includes(x)), ...(M.SOS[salad.sos] || [])];
      await simpanResepi({ nama: n, kat: 'salad', waktu: 'TM', cara: 'mentah', minit: 10, sukar: 1, orang: 1, bahan: b.map(([x, j]) => `${x} ${j}`).join('\n'), langkah: LANGKAH_SALAD });
      siapSimpan('Salad disimpan');
    },
    mkBorang(v) {
      const r = v ? D.rekod.get(v) : null, d = r?.data || { orang: 2, minit: 30 };
      helai(r ? 'Ubah resepi' : 'Resepi sendiri', `<form data-f="mkResepi" data-id="${r?.id || ''}">${medan('Nama', 'nama', d.nama, 'required maxlength="80"')}<div class="dua">${pilihan('Kategori', 'kat', Object.entries(M.KATEGORI), d.kat || 'lauk')}${pilihan('Protein', 'protein', Object.entries(M.PROTEIN), d.protein || 'ayam')}${pilihan('Waktu', 'waktu', [['TM', 'Tengah hari dan malam'], ['S', 'Sarapan'], ['P', 'Petang'], ['STPM', 'Bila-bila']], d.waktu || 'TM')}${pilihan('Cara masak', 'cara', Object.entries(M.CARA), d.cara || 'tumis')}${nombor('Minit', 'minit', d.minit, 'min="1" max="1440" required')}${nombor('Untuk berapa orang', 'orang', d.orang, 'min="1" max="20" required')}</div>
        <label>Bahan, satu setiap baris<textarea name="bahan" required maxlength="3000" rows="6" placeholder="dada ayam 400 g&#10;kicap manis 2 sudu besar">${h(d.bahan)}</textarea></label><label>Langkah, satu setiap baris<textarea name="langkah" required maxlength="5000" rows="6">${h(d.langkah)}</textarea></label>
        <div class="dua">${nombor('Kalori seorang (jika tahu)', 'kal', d.kal || null)}${nombor('Protein seorang (g)', 'prot', d.prot || null)}</div><p class="redup" style="margin-bottom:12px">Jika kosong, kalori dikira daripada bahan yang apps kenal. Resepi ini dikongsi dengan pasangan.</p><p class="ralat"></p><button class="btn utama penuh">Simpan</button></form>${r ? `<button class="teksbtn bahaya" data-a="padam" data-v="${r.id}">Padam resepi</button>` : ''}`);
    },
    mkSheets: () => helai('Resepi dari Google Sheets', `<p>Buka Google Sheet <b>SihatBerdua Data</b>, tab <b>RESEPI BARU</b>. Isi satu baris bagi setiap resepi. Resepi akan muncul di sini tanpa mengubah kod.</p><ul class="idea" style="margin:12px 0"><li>Nama, Bahan dan Langkah wajib diisi.</li><li>Bahan: <i>dada ayam 400 g; kicap manis 2 sudu besar</i></li><li>Kategori: ${Object.values(M.KATEGORI).join(', ')}</li><li>Waktu: ${Object.values(M.WAKTU).join(', ')}</li></ul><p>${(D.meta.rujukan?.resepi || []).length} baris diterima.</p>${(D.meta.rujukan?.resepi || []).map(x => [x, M.resepiLuar(x, 'x').sebab]).filter(x => x[1]).map(([x, s]) => `<p class="ralat">${h(x.nama || 'Tanpa nama')}: ${h(s)}</p>`).join('')}<button class="btn utama penuh" style="margin-top:12px" data-a="mkAmbil">Ambil sekarang</button>`),
    async mkAmbil(_, __, b) { b.disabled = true; try { toast(await rujukan(true) ? `${D.meta.rujukan.resepi.length} baris diterima` : 'Tiada internet'); aksi.tutup(); } catch (e) { toast(e.message); } finally { b.disabled = false; } }
  });
  async function simpanPerap(v, beku) {
    const p = PERAPAN.find(x => x.id === v);
    await D.simpan({ jenis: 'PERAPAN', pemilik: 'berdua', tarikh: iso(), data: { nama: `${NAMA_JENIS[p.jenis]} ${p.nama.toLowerCase()}, ${M.jumlahTeks(perap.berat, 'g')}`, p: v, beku, mula: Date.now(), berat: perap.berat } });
    siapSimpan(beku ? 'Perapan beku direkod' : 'Perapan bermula');
  }
  async function simpanResepi(d, id) {
    const x = { nama: d.nama.trim(), kat: d.kat, protein: d.protein || 'tanpa', waktu: d.waktu, cara: d.cara, minit: d.minit, orang: d.orang, sukar: d.sukar || 1, bahan: d.bahan, langkah: d.langkah, kal: d.kal || 0, prot: d.prot || 0, jenis: 'resepi' }, a = M.resepiLuar(x, 'x');
    if (a.sebab) throw new Error(a.sebab);
    return D.simpan({ id: id || undefined, jenis: 'RESEPI', pemilik: 'berdua', data: x });
  }
  Object.assign(borang, {
    async mkResepi(d, el) { await simpanResepi(d, el.dataset.id); siapSimpan('Resepi disimpan'); },
    async mkKeAF(d) { const x = keAirFryer(d.c, d.m); $('#mkAFH').innerHTML = `<b>Air fryer ${x.c}°C, ${x.minit} minit.</b> Semak 3 minit lebih awal.`; },
    async mkSukat(d) { const n = d.n * M.SUKATAN[d.dari] / M.SUKATAN[d.ke]; $('#mkSukatH').textContent = `${no(d.n, 2)} ${d.dari} = ${no(n, 2)} ${d.ke}`; }
  });
  document.addEventListener('input', e => {
    const c = e.target.dataset.c;
    if (c === 'mkCari') { f.cari = e.target.value; had = 30; isi('mkh', hasil()); }
    if (c === 'mkOven') $('#mkOvenH').textContent = oven(+e.target.value);
  });
  document.addEventListener('change', e => { if (e.target.dataset.c === 'mkBerat') { perap.berat = Math.min(10000, Math.max(50, +e.target.value || 500)); lukisPerapSatu(); } });
  return { segarSatu: () => { lukisSatu(); if ($('#mkr')) lukisResepi(); }, halaman, bukaSenarai, tambahan, isi, baris, BUKA, rujukan, orang: () => orang };
}
