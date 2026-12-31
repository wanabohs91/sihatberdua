// Paparan dapur: masak ikut bahan, menu diet, bekal, tukar lebih sihat, gula air manis, bajet, harga dan barang asas.
import * as D from './data.js';
import * as K from './kira.js';
import * as M from './makan.js';
import * as P from './rancang.js';
import * as R from './dapur.js';
import * as F from './foto.js';
import { BAHAN, KUMPULAN } from './bahan.js';

const { iso, no, tarikhPapar, tambahHari } = K;

export function pasang(alat, mkn) {
  const { aksi, borang, helai, h, saya, cip, medan, nombor, pilihan, toast, ubahT, lukis, $, besar } = alat, { isi } = mkn;
  const T = () => D.meta.tetapan, rm = x => `RM${(+x).toLocaleString('en-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, kal = k => `<span class="kal">${no(k, 0)} kcal</span>`;
  const segar = () => { aksi.rcSegar?.(); lukis(); };
  const barisR = (r, nota) => `<li><button class="isi" data-a="mkResepi" data-v="${r.id}"><b>${h(r.nama)}</b><small>${kal(r.kal)} ${r.minit} minit${nota ? `. ${nota}` : `, protein ${r.prot} g`}</small></button></li>`;

  /* ---------- Masak ikut bahan ---------- */
  let bh = { mod: 'ada', satu: 'telur', set: [], had: 20 };
  function lukisBahan() {
    const ada = (T().adaBahan || []).filter(b => BAHAN[b]);
    let x = `<div class="seg">${[['ada', 'Bahan yang ada'], ['satu', 'Satu bahan utama']].map(([k, n]) => `<button data-a="dpMod" data-v="${k}" aria-pressed="${bh.mod === k}">${n}</button>`).join('')}</div>`;
    if (bh.mod === 'satu') {
      isi('dpb', `${x}${cip('dpSatu', R.UTAMA.map(b => [b, besar(b)]), bh.satu, 'balut')}<h2>Sepuluh idea ${h(bh.satu)}</h2><ul class="senarai">${bh.set.map(r => barisR(r)).join('')}</ul><button class="btn penuh" style="margin-top:12px" data-a="dpLain">Sepuluh lagi</button>`);
      return;
    }
    const s = R.bolehMasak(ada, saya(), D.profil(saya()).alahan), siap = s.filter(q => !q.kurang.length), lagi = s.filter(q => q.kurang.length);
    x += `<p class="redup" style="margin-bottom:10px">Tick bahan segar yang ada. Bawang, garam, rempah asas, minyak dan beras dianggap sudah ada.</p>
      ${R.bahanPilihan().map(([n, b], i) => { const bil = b.filter(q => ada.includes(q)).length; return `<details class="jadual tapis" ${i < 1 ? 'open' : ''}><summary>${n}${bil ? ` (${bil})` : ''}</summary>${cip('dpAda', b.map(q => [q, besar(R.papar(q))]), ada, 'balut')}</details>`; }).join('')}
      ${ada.length ? `<div class="baris jarak"><b>${ada.length} bahan dipilih</b><button class="teksbtn" data-a="dpKosong">Kosongkan</button></div>` : ''}`;
    if (ada.length) x += `<h2>Boleh masak sekarang</h2>${siap.length ? `<ul class="senarai">${siap.slice(0, bh.had).map(q => barisR(q.r)).join('')}</ul>` : '<p class="kosong">Belum ada yang lengkap. Lihat yang hampir cukup di bawah.</p>'}
      ${lagi.length ? `<h2>Hampir cukup</h2><ul class="senarai">${lagi.slice(0, bh.had).map(q => barisR(q.r, `Kurang ${q.kurang.map(b => h(R.papar(b))).join(', ')}`)).join('')}</ul>` : ''}
      ${s.length > bh.had ? '<button class="btn penuh" style="margin-top:12px" data-a="dpLagi">Tunjuk lagi</button>' : ''}`;
    isi('dpb', x);
  }

  /* ---------- Menu diet ---------- */
  let dt = null;
  const kalPilihan = () => { const min = K.sasaranKalori(saya())?.min || (D.profil(saya()).jantina === 'L' ? 1500 : 1200); return [1200, 1400, 1500, 1600, 1800, 2000, 2200, 2400].filter(k => k >= min); };
  const kiraDiet = () => { dt.hari = R.menuDiet(dt.tema, dt.kal, dt.benih); };
  function lukisDiet() {
    const hari = P.hariMinggu(dt.mula), nm = id => M.dapat(id);
    isi('dpd', `<p class="label">Jenis</p>${cip('dpTema', Object.entries(R.TEMA), dt.tema, 'balut')}<p class="label">Kalori sehari untuk seorang</p>${cip('dpKal', kalPilihan().map(k => [k, no(k)]), dt.kal, 'balut')}
      ${dt.sasar ? `<p class="redup">Sasaran anda sekitar ${no(dt.sasar)} kcal.</p>` : '<p class="redup">Isi Profil untuk sasaran yang sesuai dengan anda.</p>'}
      ${dt.hari.map((x, i) => `<div class="kad"><div class="baris jarak"><h3>${tarikhPapar(hari[i], { weekday: 'long' })}</h3><span class="redup">${no(x.kal, 0)} kcal, ${no(x.prot, 0)} g protein</span></div>${[['S', 'Sarapan'], ['T', 'Tengah hari'], ['P', 'Snek'], ['M', 'Malam']].map(([k, n]) => `<div class="slot"><span class="redup">${n}</span><div class="isi">${x.m[k].map(id => `<button class="isi" style="text-align:left;display:block" data-a="mkResepi" data-v="${id}">${h(nm(id).nama)} ${kal(nm(id).kal)}</button>`).join('')}</div></div>`).join('')}</div>`).join('')}
      <p class="redup" style="margin-bottom:12px">${dt.tema === 'tk' ? 'Tiada nasi dalam menu ini. Bincang dengan doktor dahulu jika ada kencing manis, buah pinggang atau sedang hamil.' : 'Jumlah termasuk suku pinggan nasi bersama lauk.'} Semua nilai ialah anggaran.</p>
      <div class="baris"><button class="btn penuh" data-a="dpDietLain">Menu lain</button><button class="btn utama penuh" data-a="dpDietGuna">Guna menu ini</button></div>`);
  }

  /* ---------- Bekal ---------- */
  let bk = null;
  function lukisBekal() {
    const hari = R.hariKerja();
    isi('dpk', `<p class="redup" style="margin-bottom:10px">Hidangan yang sesuai dibawa dan dipanaskan semula.</p>${bk.map((s, i) => `<div class="kad"><div class="baris jarak"><h3>${hari[i] ? tarikhPapar(hari[i], { weekday: 'long', day: 'numeric', month: 'short' }) : `Set ${i + 1}`}</h3><span class="redup">${no(s.reduce((a, r) => a + r.kal, 0), 0)} kcal</span></div>${s.map(r => `<button class="teksbtn" style="display:block;text-align:left" data-a="mkResepi" data-v="${r.id}">${h(r.nama)} ${kal(r.kal)}</button>`).join('')}</div>`).join('') || '<p class="kosong">Tiada set yang sesuai dengan alahan anda.</p>'}
      <div class="baris" style="margin-bottom:14px"><button class="btn penuh" data-a="dpBekalLain">Set lain</button><button class="btn utama penuh" data-a="dpBekalGuna">Masukkan ke menu</button></div>
      <div class="kad"><h3>Supaya bekal selamat</h3><ul class="idea"><li>Sejukkan cepat dan simpan dalam peti sejuk dalam masa 2 jam selepas dimasak.</li><li>Bawa dalam beg sejuk bersama pek ais, kemudian simpan dalam peti sejuk pejabat.</li><li>Panaskan sehingga berwap seluruhnya. Sekali sahaja.</li><li>Asingkan sos dan sayur segar supaya tidak lembik.</li></ul></div>`);
  }

  /* ---------- Tukar lebih sihat ---------- */
  const lukisTukar = q => isi('dpt', `<ul class="senarai">${R.TUKAR.filter(x => `${x.a} ${x.b}`.toLowerCase().includes(q)).map(x => `<li><div class="isi"><b>${x.b}</b><small>${kal(x.kb)} ganti ${x.a.toLowerCase()} (${x.ka} kcal)</small></div><span class="lencana">−${x.ka - x.kb}</span></li>`).join('') || '<li class="kosong">Tiada padanan.</li>'}</ul>`);

  /* ---------- Gula air manis ---------- */
  let hariG = iso();
  mkn.kadMakan = t => { hariG = t; const g = R.gulaHari(saya(), t); return `<div class="kad"><div class="baris jarak"><div class="isi"><h3>Gula air manis</h3><p>${g ? `<b>${no(g, 0)} g</b>, kira-kira ${no(g / 4, 0)} sudu kecil` : '<span class="redup">Belum ada hari ini.</span>'}</p></div><button class="btn kecil" data-a="dpManis">Tambah</button></div>${g ? `<div class="takat"><i class="${g > 50 ? 'lebih' : ''}" style="width:${Math.min(100, g * 2)}%"></i></div><p class="redup">${g > 50 ? 'Sudah melebihi 50 g. Pilih air kosong untuk baki hari ini.' : g > 25 ? 'Lebih baik kekal bawah 25 g. Had atas 50 g sehari.' : 'Masih dalam sasaran 25 g sehari.'}</p>` : ''}</div>`; };
  function lukisManis() {
    const s = saya(), m = P.hari(s, hariG).manis || {}, mg = R.gulaMinggu(s, hariG).filter(x => x.g), g = R.gulaHari(s, hariG);
    isi('dpm', `<p><b>${no(g, 0)} g gula</b> ${hariG === iso() ? 'hari ini' : tarikhPapar(hariG)}, kira-kira ${no(g / 4, 0)} sudu kecil.</p>${mg.length > 1 ? `<p class="redup">Purata ${no(mg.reduce((a, x) => a + x.g, 0) / mg.length, 0)} g pada ${mg.length} hari yang direkod minggu ini.</p>` : ''}
      <ul class="senarai">${R.MANIS.map(([n, gm], i) => `<li><div class="isi"><b>${n}</b><small>${gm} g gula</small></div><button class="btn kecil" data-a="dpManisKira" data-v="${i}" data-n="-1" aria-label="Kurang ${n}" ${m[n] ? '' : 'disabled'}>−</button><b style="min-width:1.4em;text-align:center">${m[n] || 0}</b><button class="btn kecil" data-a="dpManisKira" data-v="${i}" data-n="1" aria-label="Tambah ${n}">+</button></li>`).join('')}</ul>
      <p class="redup" style="margin-top:12px">Anggaran satu hidangan biasa. WHO menyarankan gula tambahan bawah 50 g sehari, lebih baik bawah 25 g. Kalori air perlu direkod berasingan dalam Rekod makan.</p>`);
  }

  /* ---------- Bajet dan resit ---------- */
  let bulan = iso().slice(0, 7);
  const alihBulan = n => { const d = new Date(+bulan.slice(0, 4), +bulan.slice(5) - 1 + n, 1, 12); return iso(d).slice(0, 7); };
  function lukisBajet() {
    const b = R.bajet(bulan), s = R.resit(bulan);
    isi('dpj', `<div class="baris jarak"><button class="btn kecil" data-a="dpBulan" data-v="-1" aria-label="Bulan sebelum">‹</button><b>${besar(tarikhPapar(bulan + '-01', { month: 'long', year: 'numeric' }))}</b><button class="btn kecil" data-a="dpBulan" data-v="1" aria-label="Bulan seterusnya" ${bulan >= iso().slice(0, 7) ? 'disabled' : ''}>›</button></div>
      <div class="kad" style="margin-top:12px"><p><b style="font-size:1.4rem">${rm(b.jumlah)}</b>${b.had ? ` daripada ${rm(b.had)}` : ' dibelanjakan'}</p>${b.had ? `<div class="takat"><i class="${b.baki < 0 ? 'lebih' : ''}" style="width:${Math.min(100, b.jumlah / b.had * 100)}%"></i></div><p>${b.baki < 0 ? `Lebih ${rm(-b.baki)} daripada bajet.` : `Baki ${rm(b.baki)}${b.sehari ? `, sekitar ${rm(b.sehari)} sehari` : ''}.`}</p>` : ''}<p class="redup">Barang dapur ${rm(b.dapur)}, makan luar ${rm(b.luar)}. Dikongsi berdua.</p><button class="teksbtn" data-a="dpHad">${b.had ? 'Ubah bajet' : 'Tetapkan bajet bulanan'}</button></div>
      <button class="btn utama penuh" data-a="dpResit">Tambah resit</button><h2>Resit</h2>
      <ul class="senarai">${s.map(r => `<li><button class="isi" data-a="dpResit" data-v="${r.id}"><b>${h(r.data.kedai)}</b><small>${tarikhPapar(r.tarikh)}, ${r.data.guna === 'luar' ? 'makan luar' : 'barang dapur'}</small></button><b>${rm(r.data.rm)}</b></li>`).join('') || '<li class="kosong">Belum ada resit bulan ini.</li>'}</ul>`);
  }

  /* ---------- Harga dan barang asas ---------- */
  let hq = '';
  function lukisHarga() {
    const s = Object.values(BAHAN).filter(b => b.kump !== 'R' && b.nama.includes(hq)), ada = s.filter(b => R.hargaSendiri(b.nama)), lain = s.filter(b => !R.hargaSendiri(b.nama));
    isi('dpg', `<ul class="senarai">${[...ada, ...lain].slice(0, 60).map(b => { const [u, g] = R.satuan(b); return `<li><button class="isi" data-a="dpHargaUbah" data-v="${h(b.nama)}"><b>${h(besar(R.papar(b.nama)))}</b><small>${KUMPULAN[b.kump]}</small></button><span><b>${rm(b.rm * g)}</b> <small class="redup">${u}</small></span>${R.hargaSendiri(b.nama) ? '<span class="lencana">Sendiri</span>' : ''}</li>`; }).join('') || '<li class="kosong">Tiada bahan itu.</li>'}</ul>${s.length > 60 ? '<p class="redup">Taip nama untuk melihat bahan lain.</p>' : ''}`);
  }
  function lukisAsas() {
    const s = R.barangAsas(), ada = new Set(s.map(r => r.data.nama.toLowerCase())), cadang = R.CADANG_ASAS.filter(x => !ada.has(x));
    isi('dpa', `<p class="redup" style="margin-bottom:10px">Tekan Habis, dan barang itu terus masuk senarai belanja. Bila sudah dibeli, tick di sana.</p><form data-f="dpAsas" class="baris" style="align-items:end"><div class="isi">${medan('Tambah barang', 'nama', '', 'required maxlength="40" placeholder="Contoh: serbuk pencuci"')}</div><button class="btn biru" style="margin-bottom:12px">Tambah</button></form>
      <ul class="senarai">${s.map(r => `<li><div class="isi"><b>${h(besar(r.data.nama))}</b><small>${r.data.habis ? 'Dalam senarai belanja' : 'Ada'}</small></div><button class="btn kecil ${r.data.habis ? 'biru' : ''}" data-a="dpHabis" data-v="${r.id}">${r.data.habis ? 'Sudah ada' : 'Habis'}</button><button class="ikonbtn" data-a="dpAsasBuang" data-v="${r.id}" aria-label="Buang ${h(r.data.nama)}">✕</button></li>`).join('') || '<li class="kosong">Belum ada barang.</li>'}</ul>
      ${cadang.length ? `<p class="label">Cadangan</p>${cip('dpAsasCadang', cadang.map(x => [x, besar(x)]), '', 'balut')}` : ''}`);
  }

  /* ---------- Belanja dapur manual ---------- */
  function lukisBeli() {
    if (!$('#dpl')) return;
    const s = R.beli(), perlu = s.filter(r => !r.data.siap), siap = s.filter(r => r.data.siap);
    const baris = r => `<li><button class="tik" role="checkbox" aria-checked="${!!r.data.siap}" data-a="dpBeliTik" data-v="${r.id}" aria-label="${h(r.data.nama)} sudah dibeli"></button><button class="isi ${r.data.siap ? 'redup' : ''}" data-a="dpBeliUbah" data-v="${r.id}"><b>${h(r.data.nama)}</b>${r.data.banyak ? `<small>${h(r.data.banyak)}</small>` : ''}</button><button class="ikonbtn" data-a="dpBeliBuang" data-v="${r.id}" aria-label="Buang ${h(r.data.nama)}">✕</button></li>`;
    isi('dpl', `<h2>Perlu beli${perlu.length ? ` (${perlu.length})` : ''}</h2><ul class="senarai">${perlu.map(baris).join('') || `<li class="kosong">${siap.length ? 'Semua sudah dibeli.' : 'Senarai masih kosong.'}</li>`}</ul>${siap.length ? `<h2>Sudah dibeli (${siap.length})</h2><ul class="senarai">${siap.map(baris).join('')}</ul><button class="btn penuh" style="margin-top:12px" data-a="dpBeliKosong">Buang yang sudah dibeli</button>` : ''}`);
  }
  const lepasBeli = () => { lukisBeli(); lukis(); };
  mkn.segarBeli = lukisBeli;

  mkn.tambahan.push({ resepi: r => F.kotak('resepi-' + r.id, 'Tambah gambar masakan') });
  Object.assign(aksi, {
    dpBeli: () => { helai('Belanja dapur', `<p class="redup" style="margin-bottom:10px">Dikongsi berdua. Untuk beberapa barang sekali, asingkan dengan koma.</p><form data-f="dpBeli">${medan('Barang', 'nama', '', 'required maxlength="400" autocomplete="off" placeholder="Contoh: bawang, santan, telur"')}<div class="baris" style="align-items:end"><div class="isi">${medan('Kuantiti (jika perlu)', 'banyak', '', 'maxlength="30" autocomplete="off" placeholder="Contoh: 2 kg"')}</div><button class="btn utama" style="margin-bottom:12px">Tambah</button></div></form><div id="dpl"></div>`); lukisBeli(); },
    dpBeliTik: v => R.tikBeli(v).then(lepasBeli), dpBeliBuang: v => D.padam(v).then(lepasBeli),
    dpBeliUbah(v) { const d = D.rekod.get(v).data; helai('Ubah barang', `<form data-f="dpBeliUbah" data-id="${v}">${medan('Barang', 'nama', d.nama, 'required maxlength="60"')}${medan('Kuantiti (jika perlu)', 'banyak', d.banyak, 'maxlength="30"')}<p class="ralat"></p><button class="btn utama penuh">Simpan</button></form>`); },
    async dpBeliKosong() { if (!confirm('Buang semua barang yang sudah dibeli? Senarai pasangan turut berubah.')) return; const n = await R.kosongkanBeli(); lepasBeli(); toast(`${n} barang dibuang`); },
    dpBahan() { bh.had = 20; helai('Masak ikut bahan', '<div id="dpb"></div>'); if (!bh.set.length) bh.set = R.satuBahan(bh.satu, saya()); lukisBahan(); },
    dpMod: v => { bh.mod = v; lukisBahan(); }, dpSatu: v => { bh.satu = v; bh.set = R.satuBahan(v, saya()); lukisBahan(); }, dpLain: () => { bh.set = R.satuBahan(bh.satu, saya()); lukisBahan(); $('#dpb').closest('.helai').scrollTop = 0; },
    dpAda: v => { const a = T().adaBahan || []; ubahT('adaBahan', a.includes(v) ? a.filter(x => x !== v) : [...a, v]); bh.had = 20; lukisBahan(); }, dpKosong: () => { ubahT('adaBahan', []); lukisBahan(); }, dpLagi: () => { bh.had += 30; lukisBahan(); },
    dpDiet() { const sasar = K.sasaranKalori(saya())?.sasaran, p = kalPilihan(); dt = { tema: 'seimbang', sasar, kal: p.reduce((a, k) => Math.abs(k - (sasar || 1800)) < Math.abs(a - (sasar || 1800)) ? k : a), benih: Date.now() % 1e6, mula: K.isnin(iso()) }; if (K.dariIso(iso()).getDay() !== 1) dt.mula = tambahHari(dt.mula, 7); kiraDiet(); helai('Menu diet 7 hari', '<div id="dpd"></div>'); lukisDiet(); },
    dpTema: v => { dt.tema = v; kiraDiet(); lukisDiet(); }, dpKal: v => { dt.kal = +v; kiraDiet(); lukisDiet(); }, dpDietLain: () => { dt.benih++; kiraDiet(); lukisDiet(); $('#dpd').closest('.helai').scrollTop = 0; },
    async dpDietGuna(_, __, b) { b.disabled = true; const n = await R.gunaMenu(dt.hari, dt.mula); b.disabled = false; segar(); toast(n ? `${n} waktu diisi, bermula ${tarikhPapar(dt.mula)}` : 'Minggu itu sudah penuh. Kosongkan dahulu di Rancang Minggu.'); },
    dpBekal: () => { bk = R.bekal(saya(), R.hariKerja().length); helai('Bekal pejabat', '<div id="dpk"></div>'); lukisBekal(); }, dpBekalLain: () => { bk = R.bekal(saya(), R.hariKerja().length); lukisBekal(); },
    async dpBekalGuna(_, __, b) { b.disabled = true; const h5 = R.hariKerja(); let n = 0; for (let i = 0; i < bk.length && h5[i]; i++) if (P.slotHari(h5[i]).some(x => x[0] === 'T') && !P.isiSlot(h5[i], 'T').length) { await P.simpanMenu(h5[i], { m: { ...P.menu(h5[i]).m, T: bk[i].map(r => r.id) } }); n++; } b.disabled = false; segar(); toast(n ? `${n} hari diisi` : 'Tengah hari pada hari itu sudah diisi'); },
    dpTukar: () => { helai('Tukar lebih sihat', '<input type="search" data-c="dpTukar" placeholder="Cari makanan atau minuman" aria-label="Cari makanan atau minuman" style="margin-bottom:10px"><div id="dpt"></div><p class="redup" style="margin-top:12px">Anggaran satu hidangan. Nombor di kanan ialah kalori yang dijimatkan.</p>'); lukisTukar(''); },
    dpManis: () => { helai('Gula air manis', '<div id="dpm"></div>'); lukisManis(); }, dpManisKira: (v, d) => R.tambahManis(saya(), hariG, R.MANIS[+v][0], +d.n).then(() => { lukisManis(); segar(); }),
    dpBajet: () => { bulan = iso().slice(0, 7); helai('Bajet dan resit', '<div id="dpj"></div>'); lukisBajet(); }, dpBulan: v => { bulan = alihBulan(+v); lukisBajet(); },
    dpHad: () => helai('Bajet bulanan', `<form data-f="dpHad">${nombor('Bajet makanan sebulan (RM)', 'bajet', P.tetapan().bajet, 'min="0" max="100000" step="1"')}<p class="redup" style="margin-bottom:12px">Bajet ini dikongsi berdua. Kosongkan untuk tidak menggunakannya.</p><button class="btn utama penuh">Simpan</button></form>`),
    dpResit(v) { const r = v ? D.rekod.get(v) : null, d = r?.data || {}, id = v || D.idBaru(); helai(r ? 'Ubah resit' : 'Tambah resit', `<form data-f="dpResit" data-id="${id}">${medan('Kedai', 'kedai', d.kedai, 'required maxlength="60"')}<div class="dua">${nombor('Jumlah (RM)', 'rm', d.rm, 'min="0.01" max="100000" step="0.01" required')}${pilihan('Jenis', 'guna', [['dapur', 'Barang dapur'], ['luar', 'Makan luar']], d.guna || 'dapur')}</div>${medan('Tarikh', 'tarikh', r?.tarikh || iso(), `type="date" max="${iso()}" required`)}${medan('Nota (jika perlu)', 'nota', d.nota, 'maxlength="120"')}${F.kotak('resit-' + id, 'Tambah gambar resit')}<p class="redup" style="margin-bottom:12px">Jumlah dikongsi berdua. Gambar kekal dalam telefon ini sahaja.</p><p class="ralat"></p><button class="btn utama penuh">Simpan</button></form>${r ? `<button class="teksbtn bahaya" data-a="dpResitPadam" data-v="${v}">Padam resit</button>` : ''}`); },
    async dpResitPadam(v) { if (!confirm('Padam resit ini dan gambarnya?')) return; await D.padam(v); await F.buang('resit-' + v).catch(() => {}); aksi.tutup(); lukisBajet(); toast('Dipadam'); },
    dpHarga: () => { hq = ''; helai('Harga barang sendiri', '<p class="redup">Tekan barang untuk mengisi harga di kedai anda. Harga ini dikongsi berdua.</p><input type="search" data-c="dpHarga" placeholder="Cari bahan" aria-label="Cari bahan" style="margin:10px 0"><div id="dpg"></div>'); lukisHarga(); },
    dpHargaUbah(v) { const b = BAHAN[v], [u, g] = R.satuan(b), k = R.hargaSendiri(v); helai(besar(R.papar(v)), `<form data-f="dpHarga" data-n="${h(v)}">${nombor(`Harga ${u} (RM)`, 'rm', k ? Math.round(k * g * 100) / 100 : null, 'min="0" max="5000" step="0.01"')}<p class="redup" style="margin-bottom:12px">Kosongkan untuk kembali kepada anggaran apps.</p><button class="btn utama penuh">Simpan</button></form>`); },
    dpAsas: () => { helai('Barang asas', '<div id="dpa"></div>'); lukisAsas(); }, dpAsasCadang: v => R.tambahAsas(v).then(lukisAsas),
    dpHabis: v => R.tandaAsas(v, !D.rekod.get(v).data.habis).then(() => { lukisAsas(); segar(); }), dpAsasBuang: v => D.padam(v).then(() => { lukisAsas(); segar(); })
  });
  Object.assign(borang, {
    async dpBeli(d, f) { const n = await R.tambahBeli(d.nama, d.banyak); if (!n) return; f.reset(); f.elements.nama.focus(); lepasBeli(); toast(n > 1 ? `${n} barang ditambah` : 'Ditambah'); },
    async dpBeliUbah(d, f) { await R.ubahBeli(f.dataset.id, d.nama, d.banyak); aksi.tutup(); lepasBeli(); toast('Disimpan'); },
    async dpHad(d) { await P.simpanTetapan({ bajet: d.bajet || 0 }); aksi.tutup(); lukisBajet(); toast('Disimpan'); },
    async dpResit(d, f) { if (d.tarikh > iso()) throw new Error('Tarikh belum sampai.'); await D.simpan({ id: f.dataset.id, jenis: 'BELANJA', pemilik: 'berdua', tarikh: d.tarikh, data: { ...D.rekod.get(f.dataset.id)?.data, jenis: 'resit', nama: 'Resit', kedai: d.kedai.trim(), rm: Math.round(d.rm * 100) / 100, guna: d.guna, nota: d.nota.trim() } }); bulan = d.tarikh.slice(0, 7); aksi.tutup(); lukisBajet(); toast('Disimpan'); },
    async dpHarga(d, f) { const b = BAHAN[f.dataset.n]; await R.simpanHarga(f.dataset.n, d.rm ? d.rm / R.satuan(b)[1] : 0); M.semua(); aksi.tutup(); lukisHarga(); segar(); toast('Kos menu dikira semula'); },
    async dpAsas(d) { await R.tambahAsas(d.nama.trim()); lukisAsas(); }
  });
  document.addEventListener('input', e => {
    const c = e.target.dataset.c;
    if (c === 'dpTukar') lukisTukar(e.target.value.toLowerCase().trim());
    if (c === 'dpHarga') { hq = e.target.value.toLowerCase().trim(); lukisHarga(); }
  });
}
