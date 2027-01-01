// Paparan Rancang Minggu, senarai belanja, undi dan rekod makan.
import * as D from './data.js';
import * as K from './kira.js';
import * as M from './makan.js';
import * as P from './rancang.js';
import { KUMPULAN } from './bahan.js';
import { dalamRamadan } from './ramadan.js';

const { iso, no, tarikhPapar, tambahHari } = K;

export function pasang(alat, mkn) {
  const { aksi, borang, helai, h, saya, dia, nama, cip, medan, nombor, pilihan, suis, lukis, siapSimpan, toast, $ } = alat;
  const { isi } = mkn;
  let minggu = K.isnin(iso()), mingguB = minggu, pilih = null, hariM = iso(), luar = null, kiniB = [];
  const namaHari = (t, x = {}) => tarikhPapar(t, { weekday: 'long', day: 'numeric', month: 'short', ...x });
  const kal = id => `<span class="kal">${no(M.dapat(id).kal)} kcal</span>`;
  const semua = () => { lukisMinggu(); lukisPilih(); lukisBelanja(); lukisMakan(); lukis(); };

  /* ---------- Rancang Minggu ---------- */
  function lukisMinggu() {
    const h7 = P.hariMinggu(minggu), hari = iso(), kos = h7.reduce((a, t) => a + P.jumlahHari(t).kos, 0), sasar = K.sasaranKalori(saya())?.sasaran;
    isi('rcm', `<div class="baris jarak"><button class="btn kecil" data-a="rcMinggu" data-v="-7" aria-label="Minggu sebelum">‹</button><b>${tarikhPapar(minggu)} hingga ${tarikhPapar(h7[6])}</b><button class="btn kecil" data-a="rcMinggu" data-v="7" aria-label="Minggu seterusnya">›</button></div>
      <div class="baris" style="margin:12px 0"><button class="btn kuning penuh" data-a="rcAuto">Auto isi yang kosong</button><button class="btn biru penuh" data-a="rcBelanja">Senarai belanja</button></div>
      <button class="btn penuh" style="margin-bottom:12px" data-a="aiBuka">Cadangan AI</button>
      <p class="redup" style="margin-bottom:10px">Anggaran kos minggu ini RM${no(kos, 0)} untuk ${P.orang()} orang (ubah di Tetapan).${sasar ? ` Sasaran anda ${no(sasar)} kcal sehari.` : ''}</p>
      ${h7.map(t => { const m = P.menu(t), j = P.jumlahHari(t); return `<div class="kad hari ${t === hari ? 'hariini' : ''}"><div class="baris jarak"><h3>${namaHari(t)}</h3>${j.kal ? `<span class="redup">${no(j.kal)} kcal</span>` : ''}</div>
        ${P.slotHari(t).map(([k, n]) => `<div class="slot"><span class="redup">${n}</span><div class="isi">${P.isiSlot(t, k).map(id => `<div class="baris"><button class="isi" style="text-align:left" data-a="mkResepi" data-v="${id}">${h(M.dapat(id).nama)} ${kal(id)}</button><button class="ikonbtn" data-a="rcBuang" data-t="${t}" data-k="${k}" data-v="${id}" aria-label="Buang ${h(M.dapat(id).nama)}">✕</button></div>`).join('')}<button class="teksbtn" data-a="rcPilih" data-t="${t}" data-k="${k}">${P.isiSlot(t, k).length ? 'Tambah' : 'Pilih menu'}</button></div></div>`).join('')}
        <div class="baris"><span class="redup">Giliran masak</span>${cip('rcMasak', [['a', nama('a')], ['b', nama('b')]], m.masak).replaceAll('data-a="rcMasak"', `data-a="rcMasak" data-t="${t}"`)}</div></div>`; }).join('')}
      <button class="teksbtn bahaya" data-a="rcKosong">Kosongkan menu minggu ini</button>`);
  }
  function lukisPilih() {
    if (!pilih || !$('#rcp')) return;
    const { t, k, set, cari } = pilih, q = cari.trim();
    isi('rcp', `<p class="redup">${namaHari(t)}, ${P.slotHari(t).find(x => x[0] === k)?.[1].toLowerCase()}</p><h2>Tiga cadangan</h2>${set.map((s, i) => `<div class="kad baris"><div class="isi"><b>${s.map(r => h(r.nama)).join(' + ')}</b><br><span class="redup">${no(s.reduce((a, r) => a + r.kal, 0))} kcal, ${Math.max(...s.map(r => r.minit))} minit</span></div><button class="btn utama kecil" data-a="rcAmbil" data-v="${i}">Pilih</button></div>`).join('') || '<p class="kosong">Tiada cadangan sepadan. Cari sendiri di bawah.</p>'}
      <button class="btn penuh" data-a="rcLain">Cadangan lain</button><h2>Cari sendiri</h2><input type="search" data-c="rcCari" value="${h(cari)}" placeholder="Nama resepi atau bahan" aria-label="Cari resepi"><div id="rcs">${senaraiCari(q)}</div>`);
  }
  const senaraiCari = q => { const s = M.tapis({ cari: q, ...(q ? {} : { fav: 'saya' }) }, saya()).slice(0, 25); return `<ul class="senarai">${s.map(r => `<li><button class="isi" data-a="rcAmbilSatu" data-v="${r.id}"><b>${h(r.nama)}</b><small>${kal(r.id)} ${r.minit} minit</small></button></li>`).join('') || `<li class="kosong">${q ? 'Tiada padanan.' : 'Favourite anda akan muncul di sini.'}</li>`}</ul>`; };

  /* ---------- Belanja ---------- */
  function lukisBelanja() {
    if (!$('#blj')) return;
    const s = kiniB = P.belanja(mingguB), perlu = s.filter(x => !x.siap && !x.stok), siap = s.filter(x => x.siap && !x.stok), stok = P.stok(), rm = perlu.reduce((a, x) => a + x.rm, 0);
    const li = x => `<li><button class="tik" role="checkbox" aria-checked="${x.siap}" aria-label="${h(x.nama)}" data-a="blTik" data-v="${s.indexOf(x)}"></button><div class="isi"><b>${h(x.nama.replace(/ \([^)]*\)$/, ''))}</b><small>${x.manual ? 'Ditambah sendiri' : x.asas ? 'Barang asas, sudah habis' : `${x.tambahan ? 'Tambah ' : ''}${M.jumlahTeks(x.jumlah, x.unit)}. ${h([...x.untuk].slice(0, 2).join(', '))}${x.untuk.size > 2 ? ` dan ${x.untuk.size - 2} lagi` : ''}`}</small></div>${x.manual ? `<button class="ikonbtn" data-a="blPadam" data-v="${x.id}" aria-label="Buang ${h(x.nama)}">✕</button>` : x.asas ? '' : `<button class="btn kecil" data-a="blStok" data-v="${h(x.nama)}">Selalu ada</button>`}</li>`;
    isi('blj', `<div class="baris jarak"><button class="btn kecil" data-a="blMinggu" data-v="-7" aria-label="Minggu sebelum">‹</button><b>Minggu ${tarikhPapar(mingguB)}</b><button class="btn kecil" data-a="blMinggu" data-v="7" aria-label="Minggu seterusnya">›</button></div>
      <p class="redup" style="margin:10px 0">${perlu.length} barang perlu dibeli, sekitar RM${no(rm, 0)}. Tick jika sudah ada atau sudah dibeli. Kedua-dua telefon berkongsi senarai ini.</p>
      <form data-f="blTambah" class="baris" style="align-items:end"><div class="isi">${medan('Tambah barang lain', 'nama', '', 'required maxlength="60" placeholder="Contoh: sabun pinggan"')}</div><button class="btn biru" style="margin-bottom:12px">Tambah</button></form>
      ${Object.entries(KUMPULAN).map(([k, n]) => { const g = perlu.filter(x => x.kump === k); return g.length ? `<h2>${n}</h2><ul class="senarai">${g.map(li).join('')}</ul>` : ''; }).join('') || '<p class="kosong">Senarai kosong. Isi Rancang Minggu atau tambah barang sendiri.</p>'}
      ${siap.length ? `<details class="jadual"><summary>Sudah ada atau dibeli (${siap.length})</summary><ul class="senarai">${siap.map(li).join('')}</ul></details>` : ''}
      <details class="jadual"><summary>Stok dapur yang selalu ada (${stok.length})</summary><p class="redup">Barang ini tidak masuk senarai belanja. Buang apabila habis.</p><ul class="senarai">${stok.map(n => `<li><div class="isi"><b>${h(n)}</b></div><button class="btn kecil" data-a="blStok" data-v="${h(n)}">Sudah habis</button></li>`).join('')}</ul></details>
      <div class="baris" style="margin-top:14px"><button class="btn penuh" data-a="blSemula">Beli semula minggu lepas</button><button class="btn penuh" data-a="blSalin">Salin senarai</button></div>`);
  }

  /* ---------- Rekod makan ---------- */
  function lukisMakan() {
    if (!$('#mkn')) return;
    const s = saya(), t = hariM, r = P.ringkasan(s, t), d = P.hari(s, t), sasar = K.sasaranKalori(s)?.sasaran, kg = K.beratKini(s), p = P.purata(s, iso()), sayur = d.sayur || [], belum = P.slotHari(t).flatMap(([k, n]) => P.isiSlot(t, k).map(id => [k, n, id])).filter(x => !P.makanHari(s, t).some(y => y.data.r === x[2]));
    const kira = !d.tanpaKira, tambah = (k, n, had) => `<div class="baris jarak"><span>${n} <b>${d[k] || 0}</b></span><span class="baris"><button class="btn kecil" data-a="mnKira" data-k="${k}" data-v="-1" aria-label="Kurang ${n}" ${d[k] ? '' : 'disabled'}>−</button><button class="btn kecil" data-a="mnKira" data-k="${k}" data-v="1" aria-label="Tambah ${n}">+</button></span></div>${had}`;
    isi('mkn', `<div class="baris jarak"><button class="btn kecil" data-a="mnHari" data-v="-1" aria-label="Hari sebelum">‹</button><b>${t === iso() ? 'Hari ini' : namaHari(t)}</b><button class="btn kecil" data-a="mnHari" data-v="1" aria-label="Hari seterusnya" ${t >= iso() ? 'disabled' : ''}>›</button></div>
      ${kira ? `<div class="angka"><div><b>${no(r.kal)}</b><span>${sasar ? `/ ${no(sasar)} kcal` : 'kcal'}</span></div><div><b>${no(r.prot)}</b><span>${kg ? `/ ${no(kg, 0)} g protein` : 'g protein'}</span></div><div><b>${sayur.length}/5</b><span>jenis sayur</span></div><div><b>${d.buah || 0}</b><span>buah</span></div></div>` : '<div class="kad"><b>Hari tanpa kira kalori</b><p class="redup">Makan dengan tenang. Sayur dan buah masih boleh ditanda.</p></div>'}
      <div class="baris" style="margin-bottom:12px"><button class="btn utama penuh" data-a="mnTambah">Tambah makanan</button><button class="btn penuh" data-a="mnLuar">Makan luar</button></div>
      ${belum.length ? `<div class="kad"><h3>Daripada menu hari ini</h3>${belum.map(([k, n, id]) => `<div class="baris jarak" style="margin-top:8px"><span class="isi">${h(M.dapat(id).nama)}<br><small class="redup">${n}</small></span><button class="btn kecil" data-a="mnMenu" data-k="${k}" data-v="${id}">Sudah makan</button></div>`).join('')}</div>` : ''}
      <ul class="senarai">${P.makanHari(s, t).map(x => { const m = x.data; return `<li><button class="isi" data-a="mnBorang" data-v="${x.id}"><b>${h(m.nama)}</b><small>${m.jam || ''}${kira ? `, ${no(m.kal || 0)} kcal, ${no(m.prot || 0)} g protein` : ''}${m.luar ? ', makan luar' : ''}${m.suku ? ', Suku-Suku Separuh' : ''}${P.lewatMalam(m.jam, t) ? ', lewat malam' : ''}</small></button></li>`; }).join('') || '<li class="kosong">Belum ada rekod.</li>'}</ul>
      <div class="kad" style="margin-top:12px"><h3>Sayur hari ini</h3><p class="redup" style="margin-bottom:8px">Cuba lima jenis berbeza.</p>${cip('mnSayur', P.SAYUR.map(x => [x, x]), sayur, 'balut')}</div>
      <div class="kad">${tambah('buah', 'Buah', '<p class="redup">Sasaran 2 hidangan.</p>')}<br>${t === iso() ? `<div class="baris jarak"><span>Minuman berkafein <b>${d.kafein || 0}</b></span><button class="btn kecil" data-a="ilKaf">Catat</button></div>` : `<p>Minuman berkafein <b>${d.kafein || 0}</b></p>`}</div>
      ${mkn.kadMakan?.(t) || ''}${r.baik.length ? `<div class="kad"><h3>Sumber baik hari ini</h3><p>${r.baik.join(', ')}</p><p class="redup">Tanda sahaja, bukan kiraan tepat.</p></div>` : ''}
      <label class="suis"><input type="checkbox" data-c="mnTanpa" ${d.tanpaKira ? 'checked' : ''}>Hari tanpa kira kalori</label>
      ${p ? `<p class="redup">Purata ${p.hari} hari yang direkod minggu ini: ${no(p.kal)} kcal, ${no(p.prot)} g protein.</p>` : ''}
      ${Object.entries(P.PANDUAN).map(([k, x]) => `<details class="jadual"><summary>Panduan ${k.toLowerCase()}</summary><ul class="idea">${x.map(y => `<li>${y}</li>`).join('')}</ul></details>`).join('')}`);
  }
  const jamKini = () => new Date().toTimeString().slice(0, 5);
  const simpanMakan = (d, id) => D.simpan({ id, jenis: 'MAKANAN', pemilik: saya(), tarikh: hariM, data: { jenis: 'makan', ...d } });
  const senaraiLuar = () => [['Nasi putih suku pinggan', P.NASI, 4], ...P.LUAR];
  function lukisLuar() {
    const s = senaraiLuar().map((x, i) => [...x, i]).filter(([n]) => (!luar.k || P.kumpLuar(n) === luar.k) && n.toLowerCase().includes(luar.q.toLowerCase().trim()));
    isi('mnl', `${cip('mnKumpLuar', [['', 'Semua'], ...['Nasi', 'Mi dan sup', 'Mamak', 'Barat dan lain', 'Kudapan', 'Minuman'].map(k => [k, k])], luar.k)}<ul class="senarai">${s.map(([n, k, p, i]) => `<li><button class="isi" data-a="mnAmbilLuar" data-v="${i}"><b>${n}</b><small><span class="kal">${k} kcal</span> ${p} g protein</small></button></li>`).join('') || '<li class="kosong">Tiada dalam senarai. Guna Tambah makanan untuk menulis sendiri.</li>'}</ul>`);
  }
  function borangMakan(d, id) {
    helai(id ? 'Ubah rekod' : 'Tambah makanan', `<form data-f="mnMakan" data-id="${id || ''}" data-r="${d.r || ''}">${medan('Makanan', 'nama', d.nama, 'required maxlength="80" list="mnNama" autocomplete="off" data-c="mnNama"')}<datalist id="mnNama">${M.semua().map(r => `<option value="${h(r.nama)}">`).join('')}</datalist>
      <div class="dua">${medan('Masa', 'jam', d.jam || jamKini(), 'type="time" required')}${nombor('Hidangan', 'hidang', d.hidang || 1, 'min="0.25" max="10" step="0.25" required data-c="mnNama"')}${nombor('Kalori', 'kal', d.kal ?? null, 'min="0" max="5000" step="1"')}${nombor('Protein (g)', 'prot', d.prot ?? null, 'min="0" max="400" step="any"')}</div>
      ${suis('Pinggan Suku-Suku Separuh', 'suku', d.suku)}${suis('Makan luar', 'luar', d.luar)}<div class="dua">${pilihan('Lapar sebelum', 'lapar', [['', 'Pilih'], [1, 'Tidak lapar'], [2, 'Sedikit'], [3, 'Lapar'], [4, 'Sangat lapar']], d.lapar || '')}${pilihan('Kenyang selepas', 'kenyang', [['', 'Pilih'], [1, 'Belum cukup'], [2, 'Selesa'], [3, 'Kenyang'], [4, 'Terlalu kenyang']], d.kenyang || '')}</div>
      <button class="btn utama penuh">Simpan</button></form>${id ? `<button class="teksbtn bahaya" data-a="padam" data-v="${id}">Padam</button>` : ''}`);
  }

  /* ---------- Kad pada halaman Makan ---------- */
  function halaman() {
    const t = iso(), m = P.isiSlot(t, 'M'), masak = P.menu(t).masak, u = P.undi(t), s = saya(), r = P.ringkasan(s, t), malam = dalamRamadan(t) ? 'Berbuka hari ini' : 'Menu malam ini';
    let x = '';
    if (m.length) x = `<div class="kad"><h3>${malam}</h3>${m.map(id => `<button class="teksbtn" style="display:block;text-align:left" data-a="mkResepi" data-v="${id}">${h(M.dapat(id).nama)} ${kal(id)}</button>`).join('')}${masak ? `<p class="redup">Giliran ${h(nama(masak))} masak.</p>` : ''}</div>`;
    else if (u) {
      const sama = u.a && u.a === u.b;
      x = `<div class="kad"><h3>${sama ? 'Sepakat!' : 'Undi menu malam ini'}</h3><ul class="senarai">${u.calon.map(id => `<li><button class="tik" role="checkbox" aria-checked="${u[s] === id}" aria-label="Undi ${h(M.dapat(id).nama)}" data-a="rcUndi" data-v="${id}"></button><button class="isi" data-a="mkResepi" data-v="${id}"><b>${h(M.dapat(id).nama)}</b><small>${kal(id)} ${['a', 'b'].filter(o => u[o] === id).map(o => h(nama(o))).join(' dan ') || 'Belum ada undi'}</small></button></li>`).join('')}</ul>${u[s] ? `<button class="btn ${sama ? 'utama' : ''} penuh" style="margin-top:10px" data-a="rcJadi" data-v="${u[s]}">Jadikan menu malam ini</button>` : ''}</div>`;
    } else x = `<div class="kad baris"><div class="isi"><b>${malam}</b><p class="redup">Belum dirancang.</p></div><button class="btn kecil" data-a="rcMulaUndi">Undi berdua</button></div>`;
    return x + (r.bil && !P.hari(s, t).tanpaKira ? `<div class="kad baris"><div class="isi"><b>${no(r.kal)} kcal hari ini</b><p class="redup">${no(r.prot)} g protein, ${r.bil} rekod</p></div><button class="btn kecil" data-a="mkBuka" data-v="rekodmakan">Buka</button></div>` : '');
  }
  const resepi = r => `<div class="baris" style="margin-top:10px"><button class="btn penuh" data-a="rcTambah" data-v="${r.id}">Tambah ke menu</button><button class="btn penuh" data-a="mnResepi" data-v="${r.id}">Rekod makan</button></div>`;

  mkn.tambahan.push({ halaman, resepi });
  aksi.rcSegar = semua;
  Object.assign(mkn.BUKA, {
    rancang: () => { minggu = K.isnin(iso()); helai('Rancang Minggu', '<div id="rcm"></div>'); lukisMinggu(); },
    belanja: () => { mingguB = K.isnin(iso()); helai('Senarai Belanja', '<div id="blj"></div>'); lukisBelanja(); },
    rekodmakan: () => { hariM = iso(); helai('Rekod makan', '<div id="mkn"></div>'); lukisMakan(); }
  });
  Object.assign(aksi, {
    rcMinggu: v => { minggu = tambahHari(minggu, +v); lukisMinggu(); },
    async rcAuto(_, __, b) { b.disabled = true; const n = await P.autoIsi(P.hariMinggu(minggu).filter(t => t >= iso()), saya()); semua(); toast(n ? `${n} waktu diisi` : 'Tiada waktu kosong'); },
    rcBelanja: () => { mingguB = minggu; helai('Senarai Belanja', '<div id="blj"></div>'); lukisBelanja(); },
    rcBuang: (v, d) => P.buangMenu(d.t, d.k, v).then(semua),
    rcMasak: (v, d) => P.simpanMenu(d.t, { masak: P.menu(d.t).masak === v ? '' : v }).then(semua),
    rcPilih: (_, d) => { pilih = { t: d.t, k: d.k, set: P.pilihanSlot(d.t, d.k, saya()), cari: '' }; helai('Pilih menu', '<div id="rcp"></div>', { bilaTutup: () => { pilih = null; } }); lukisPilih(); },
    rcLain: () => { pilih.set = P.pilihanSlot(pilih.t, pilih.k, saya()); lukisPilih(); },
    async rcAmbil(v) { const { t, k, set } = pilih; for (const r of set[+v]) await P.tambahMenu(t, k, r.id); aksi.tutup(); semua(); },
    async rcAmbilSatu(v) { const { t, k } = pilih; await P.tambahMenu(t, k, v); aksi.tutup(); semua(); },
    rcTambah: v => { const r = M.dapat(v), k = r.kat === 'sarapan' ? 'S' : ['snek', 'minuman'].includes(r.kat) ? 'P' : 'M'; helai('Tambah ke menu', `<p style="margin-bottom:12px"><b>${h(r.nama)}</b> ${kal(v)}</p><form data-f="rcTambah" data-r="${v}">${pilihan('Hari', 't', Array.from({ length: 14 }, (_, i) => { const t = tambahHari(iso(), i); return [t, i ? namaHari(t) : 'Hari ini']; }), iso())}${pilihan('Waktu', 'k', [['S', 'Sarapan atau sahur'], ['T', 'Tengah hari'], ['P', 'Snek atau moreh'], ['M', 'Malam atau berbuka']], k)}<p class="ralat"></p><button class="btn utama penuh">Tambah</button></form>`); },
    rcTetapan: () => helai('Tetapan menu', `<form data-f="rcTetapan">${nombor('Masak untuk berapa orang', 'orang', P.orang(), 'min="1" max="20" step="1" required')}${medan('Alahan yang perlu dielak', 'alahan', P.tetapan().alahan ?? D.profil(saya()).alahan, 'maxlength="200" placeholder="Contoh: udang, kacang"')}<p class="redup" style="margin-bottom:12px">Tulis alahan kedua-dua orang. Tetapan ini dikongsi.</p><button class="btn utama penuh">Simpan</button></form>`),
    async rcKosong() { if (!confirm('Kosongkan semua menu minggu ini? Menu pada telefon pasangan turut dikosongkan.')) return; for (const t of P.hariMinggu(minggu)) if (Object.values(P.menu(t).m).flat().length) await P.simpanMenu(t, { m: {} }); semua(); },
    rcMulaUndi: () => P.mulaUndi(iso(), saya()).then(lukis), rcUndi: v => P.undiUntuk(iso(), saya(), v).then(lukis), rcJadi: v => P.tambahMenu(iso(), 'M', v).then(lukis),

    blMinggu: v => { mingguB = tambahHari(mingguB, +v); lukisBelanja(); }, blTik: v => P.tikBelanja(mingguB, kiniB[+v]).then(semua), blStok: v => P.togolStok(v).then(semua), blPadam: v => D.padam(v).then(semua),
    async blSemula() { const x = await P.beliSemula(mingguB); semua(); toast(x.barang || x.hari ? `${x.barang} barang dan ${x.hari} hari menu disalin` : 'Tiada apa untuk disalin'); },
    async blSalin() { const s = kiniB.filter(x => !x.siap && !x.stok).map(x => `- ${x.nama}${x.manual || x.asas ? '' : `, ${M.jumlahTeks(x.jumlah, x.unit)}`}`).join('\n'); try { await navigator.clipboard.writeText(s); toast('Senarai disalin'); } catch { toast('Telefon tidak membenarkan salinan'); } },

    mnHari: v => { const t = tambahHari(hariM, +v); if (t <= iso()) hariM = t; lukisMakan(); },
    mnTambah: () => borangMakan({}), mnBorang: v => borangMakan(D.rekod.get(v).data, v),
    mnResepi: v => { const r = M.dapat(v); hariM = iso(); borangMakan({ nama: r.nama, r: v, kal: r.kal, prot: r.prot }); },
    async mnMenu(v, d) { const r = M.dapat(v), nasi = ['T', 'M'].includes(d.k) && r.kat === 'lauk'; await simpanMakan({ nama: r.nama, r: v, hidang: 1, kal: r.kal, prot: r.prot, jam: { S: '07:30', T: '13:00', P: '17:00', M: '20:00' }[d.k] }); semua(); toast(nasi ? 'Direkod. Nasi belum dikira' : 'Direkod'); },
    mnLuar: () => { luar = { q: '', k: '' }; helai('Makan luar', '<p class="redup">Anggaran satu hidangan biasa. Tekan untuk merekod.</p><input type="search" data-c="mnCariLuar" placeholder="Cari makanan" aria-label="Cari makanan" style="margin:10px 0"><div id="mnl"></div>'); lukisLuar(); }, mnKumpLuar: v => { luar.k = v; lukisLuar(); },
    async mnAmbilLuar(v) { const [n, k, p] = senaraiLuar()[+v]; await simpanMakan({ nama: n, hidang: 1, kal: k, prot: p, jam: jamKini(), luar: +v > 0 }); aksi.tutup(); semua(); toast(`${n} direkod`); },
    mnSayur: v => { const s = P.hari(saya(), hariM).sayur || []; P.simpanHari(saya(), hariM, { sayur: s.includes(v) ? s.filter(x => x !== v) : [...s, v] }).then(semua); },
    mnKira: (v, d) => P.simpanHari(saya(), hariM, { [d.k]: Math.min(20, Math.max(0, (P.hari(saya(), hariM)[d.k] || 0) + +v)) }).then(semua)
  });
  Object.assign(borang, {
    async rcTambah(d, f) { if (!P.slotHari(d.t).some(x => x[0] === d.k)) throw new Error('Hari itu bulan Ramadan. Pilih sahur, berbuka atau moreh.'); await P.tambahMenu(d.t, d.k, f.dataset.r); aksi.tutup(); semua(); toast('Ditambah ke menu'); },
    async rcTetapan(d) { await P.simpanTetapan({ orang: d.orang, alahan: d.alahan.trim() }); siapSimpan(); },
    async blTambah(d) { await P.tambahBelanja(mingguB, d.nama.trim().slice(0, 60)); semua(); },
    async mnMakan(d, f) { const r = M.semua().find(x => x.nama === d.nama); await simpanMakan({ nama: d.nama.trim(), r: r?.id || '', jam: d.jam, hidang: d.hidang, kal: Math.round(d.kal || 0), prot: Math.round(d.prot || 0), suku: d.suku, luar: d.luar, lapar: +d.lapar || 0, kenyang: +d.kenyang || 0 }, f.dataset.id || undefined); aksi.tutup(); semua(); toast('Direkod'); }
  });
  document.addEventListener('input', e => {
    const c = e.target.dataset.c;
    if (c === 'mnCariLuar') { luar.q = e.target.value; lukisLuar(); }
    if (c === 'rcCari') { pilih.cari = e.target.value; isi('rcs', senaraiCari(pilih.cari.trim())); }
    if (c === 'mnNama') { const f = e.target.form, r = M.semua().find(x => x.nama === f.elements.nama.value); if (r) { const n = +f.elements.hidang.value || 1; f.elements.kal.value = Math.round(r.kal * n); f.elements.prot.value = Math.round(r.prot * n); } }
  });
  document.addEventListener('change', e => { if (e.target.dataset.c === 'mnTanpa') P.simpanHari(saya(), hariM, { tanpaKira: e.target.checked }).then(semua); });
  // Kemas kini daripada telefon pasangan semasa senarai belanja sedang dibuka.
  D.bilaBerubah(s => { if (s === 'sync' && !/INPUT|TEXTAREA/.test(document.activeElement?.tagName)) { lukisBelanja(); lukisMinggu(); } });
  setInterval(() => { if ($('#blj') && document.visibilityState === 'visible') D.sync().catch(() => {}); }, 20000);
}
