// Paparan tabiat harian, lencana, rumusan dan halaman Berdua.
import * as D from './data.js';
import * as K from './kira.js';
import * as M from './makan.js';
import * as B from './tabiat.js';
import * as E from './berdua.js';
import * as R from './ramadan.js';
import * as G from './graf.js';

const { iso, no, tarikhPapar, tambahHari } = K;

export function pasang(alat, mkn) {
  const { aksi, borang, helai, h, saya, dia, nama, cip, medan, nombor, pilihan, lukis, toast, ubahT, $, besar } = alat, { isi } = mkn, T = () => D.meta.tetapan;
  let hariT = iso(), bulanA = '';
  const semua = () => { lukisTabiat(); lukisBerdua(); lukis(); };
  const julat = (a, b) => `${tarikhPapar(a)} hingga ${tarikhPapar(b)}`;
  const bar = (n, s) => `<div class="berdua" style="grid-template-columns:1fr"><div style="border-radius:7px"><i class="a" style="width:${Math.min(100, n / s * 100)}%"></i></div></div>`;
  const siapa = s => s === 'berdua' ? `${h(nama('a'))} dan ${h(nama('b'))}` : h(nama(s));

  /* ---------- Tabiat ---------- */
  function lukisTabiat() {
    if (!$('#tbt')) return;
    const s = saya(), t = hariT, d = B.hari(s, t), sasar = B.tetapan(s).air, puasa = R.mod(t) === 'ramadan', sunat = B.cadangSunat(s), ganti = R.ganti(s).baki;
    const titik = Array.from({ length: 14 }, (_, i) => tambahHari(iso(), i - 13)).map((x, i) => ({ x: i, y: B.hari(s, x).tidur, label: tarikhPapar(x) })).filter(x => x.y);
    isi('tbt', `<div class="baris jarak"><button class="btn kecil" data-a="tbHari" data-v="-1" aria-label="Hari sebelum">‹</button><b>${t === iso() ? 'Hari ini' : tarikhPapar(t, { weekday: 'long', day: 'numeric', month: 'short' })}</b><button class="btn kecil" data-a="tbHari" data-v="1" aria-label="Hari seterusnya" ${t >= iso() ? 'disabled' : ''}>›</button></div>
      <div class="kad" style="margin-top:12px">${puasa ? '<h3>Air</h3><p class="redup">Semasa Ramadan, kira air di halaman Makan (berbuka hingga sahur).</p>' : `<div class="baris jarak"><h3>Air</h3><b>${d.air || 0} / ${sasar} gelas</b></div><div class="gelas" aria-hidden="true" style="grid-template-columns:repeat(${Math.min(sasar, 8)},1fr)">${Array.from({ length: sasar }, (_, i) => `<i class="${i < (d.air || 0) ? 'penuh' : ''}"></i>`).join('')}</div><div class="baris"><button class="btn penuh" data-a="tbAir" data-v="-1" ${d.air ? '' : 'disabled'}>Kurang</button><button class="btn biru penuh" data-a="tbAir" data-v="1">Tambah segelas</button></div>`}</div>
      <div class="kad"><h3>Tidur malam sebelumnya</h3><form data-f="tbTidur"><div class="dua">${medan('Tidur', 'tidurJam', d.tidurJam || '23:00', 'type="time" required')}${medan('Bangun', 'bangunJam', d.bangunJam || '06:00', 'type="time" required')}</div><button class="btn penuh">Simpan tidur</button></form>${d.tidur ? `<p style="margin-top:10px"><b>${no(d.tidur)} jam</b>${d.tidur < 7 ? '. Kebanyakan orang dewasa perlu sekurang-kurangnya 7 jam.' : ''}</p>` : ''}</div>
      <div class="kad"><h3>Mood</h3>${cip('tbMood', B.MOOD, d.mood, 'balut')}</div>
      ${titik.length > 1 ? `<div class="kad"><h3>Tidur 14 hari</h3>${G.garis({ tajuk: 'Tidur 14 hari', titik, unit: 'jam', kelas: s })}</div>` : ''}
      <h2>Puasa sunat</h2>${ganti ? `<p class="redup">Anda masih ada ${ganti} hari puasa ganti. Boleh dahulukan yang itu.</p>` : ''}<ul class="senarai">${sunat.slice(0, 6).map(x => `<li><button class="tik" role="checkbox" aria-checked="${x.ada}" aria-label="Puasa ${tarikhPapar(x.t)}" data-a="tbSunat" data-v="${x.t}"></button><div class="isi"><b>${tarikhPapar(x.t, { weekday: 'long', day: 'numeric', month: 'short' })}</b><small>${x.sebab}</small></div></li>`).join('') || '<li class="kosong">Tiada cadangan dalam dua minggu ini.</li>'}</ul><p class="redup">${B.bilSunat(s)} hari ditanda tahun ini.${R.tetapan().zon ? '' : ' Pilih zon solat di Mod Ramadan untuk melihat hari putih.'}</p>
      <h2>Saringan kesihatan</h2><ul class="senarai">${B.saringan(s).map(x => `<li><button class="isi" data-a="srBuka" data-v="${x.k}"><b>${x.nama}</b><small>${x.akhir ? `Terakhir ${tarikhPapar(x.akhir, { day: 'numeric', month: 'short', year: 'numeric' })}. Seterusnya ${tarikhPapar(x.akan, { month: 'short', year: 'numeric' })}` : 'Belum ada tarikh'}</small></button>${x.perlu ? `<span class="lencana">${x.akhir ? 'Sudah tiba' : 'Isi'}</span>` : ''}</li>`).join('')}</ul><p class="redup">Jarak lalai ini umum dan boleh diubah. Ikut nasihat doktor anda.</p>
      <button class="teksbtn" data-a="tbTetapan">Ubah sasaran air</button><p class="redup">${h(nama(dia()))} tidak nampak halaman ini dalam apps.${D.meta.sesi.lokal ? '' : ' Data disimpan dalam Google Sheets yang boleh dibuka oleh pemilik Sheet.'}</p>`);
  }

  /* ---------- Berdua ---------- */
  function lukisBerdua() {
    if (!$('#brd')) return;
    const s = saya(), cb = E.cabaran(), ms = E.mesej(), rb = E.resepiMinggu(), tb = E.tabung(), tp = E.tempat(), rh = E.rehatAkan(), b = bulanA || (bulanA = tambahHari(iso().slice(0, 7) + '-01', -1).slice(0, 7)), an = E.anugerah(b), pergi = new Set(tp.map(r => r.data.negeri));
    isi('brd', `<h2 style="margin-top:0">Mesej semangat</h2><div class="kad"><form data-f="bdMesej" class="baris" style="align-items:end"><div class="isi">${medan(`Untuk ${h(nama(dia()))}`, 'teks', '', 'required maxlength="300"')}</div><button class="btn biru" style="margin-bottom:12px">Hantar</button></form>${cip('bdMesejCepat', E.MESEJ.map(x => [x, x]), '')}</div>
      ${ms.length ? `<details class="jadual"><summary>Mesej lepas (${ms.length})</summary><ul class="senarai">${ms.slice(0, 20).map(r => `<li><div class="isi"><b>${h(r.data.teks)}</b><small>${h(nama(r.data.dari))}, ${tarikhPapar(r.tarikh)}${r.data.baca ? '. Sudah dibaca' : ''}</small></div></li>`).join('')}</ul></details>` : ''}
      <h2>Cabaran dan ganjaran</h2>${cb.map(c => `<div class="kad"><div class="baris jarak"><h3>${h(c.nama)}</h3>${c.capai ? '<span class="lencana">Berjaya</span>' : ''}</div>${bar(c.jum, c.sasar)}<p>${no(c.jum)} / ${no(c.sasar)} ${E.UKUR[c.ukur][0]}</p><p class="redup">${h(nama('a'))} ${no(c.n.a)}, ${h(nama('b'))} ${no(c.n.b)}. ${julat(c.mula, c.tamat)}.${c.ganjaran ? ` Ganjaran: ${h(c.ganjaran)}.` : ''}</p>${c.capai && c.ganjaran ? `<button class="btn ${c.tuntut ? '' : 'kuning'} penuh" data-a="bdTuntut" data-v="${c.id}">${c.tuntut ? 'Ganjaran sudah dinikmati' : 'Tanda ganjaran dinikmati'}</button>` : c.luput ? '<p class="redup">Masa tamat. Cuba lagi dengan sasaran lebih kecil.</p>' : ''}<button class="teksbtn bahaya" data-a="bdPadam" data-v="${c.id}">Padam</button></div>`).join('')}<button class="btn penuh" data-a="bdCabaran">Cabaran baru</button>
      <h2>Resepi baru minggu ini</h2>${rb ? `<div class="kad"><h3>${h(M.dapat(rb.r).nama)}</h3><p class="redup">${M.dapat(rb.r).minit} minit, ${no(M.dapat(rb.r).kal)} kcal seorang</p><div class="baris" style="margin-top:10px"><button class="btn penuh" data-a="mkResepi" data-v="${rb.r}">Lihat</button><button class="btn ${rb.siap ? '' : 'utama'} penuh" data-a="bdResepiSiap">${rb.siap ? 'Sudah dimasak ✓' : 'Sudah masak'}</button></div>${rb.siap ? '' : '<button class="teksbtn" data-a="bdResepi">Tukar resepi</button>'}</div>` : '<button class="btn penuh" data-a="bdResepi">Pilihkan resepi yang belum pernah dicuba</button>'}
      <h2>Tabung percutian</h2>${tb.d ? `<div class="kad"><h3>${h(tb.d.nama)}</h3>${bar(tb.jum, tb.d.sasar)}<p><b>RM${no(tb.jum, 2)}</b> daripada RM${no(tb.d.sasar, 2)}</p>${tb.baki ? `<p class="redup">Lagi RM${no(tb.baki, 2)}${tb.sebulan ? `, sekitar RM${no(tb.sebulan, 0)} sebulan hingga ${tarikhPapar(tb.d.tarikh, { month: 'short', year: 'numeric' })}` : ''}.</p>` : '<p><b>Cukup! Jom rancang.</b></p>'}<form data-f="bdSimpanan" class="baris" style="align-items:end;margin-top:10px"><div class="isi">${nombor('Tambah (RM), guna tanda tolak jika diambil', 'rm', null, 'min="-99999" max="99999" step="0.01" required')}</div><button class="btn biru" style="margin-bottom:12px">Rekod</button></form>${tb.masuk.length ? `<details class="jadual"><summary>Rekod (${tb.masuk.length})</summary><ul class="senarai">${tb.masuk.slice(0, 40).map(r => `<li><div class="isi"><b>RM${no(r.data.rm, 2)}</b><small>${h(nama(r.data.oleh))}, ${tarikhPapar(r.tarikh)}</small></div><button class="ikonbtn" data-a="bdPadam" data-v="${r.id}" aria-label="Padam">✕</button></li>`).join('')}</ul></details>` : ''}<button class="teksbtn" data-a="bdTabung">Ubah sasaran</button></div>` : '<button class="btn penuh" data-a="bdTabung">Buat tabung</button>'}<p class="redup">Rekod sahaja. Apps tidak menyimpan atau memindahkan wang.</p>
      <h2>Tempat kita</h2><div class="kad"><div class="petanegeri" role="img" aria-label="${pergi.size} negeri atau tempat dilawati">${Object.entries(E.NEGERI).map(([n, [x, y, k]]) => `<span class="${pergi.has(n) ? 'ada' : ''}" style="grid-column:${x + 1};grid-row:${y + 1}" title="${n}">${k}</span>`).join('')}</div><p class="redup">${Object.keys(E.NEGERI).filter(n => pergi.has(n)).length} daripada 16 negeri dan wilayah.</p></div><ul class="senarai">${tp.slice(0, 30).map(r => `<li><div class="isi"><b>${h(r.data.nama)}</b><small>${h(r.data.negeri)}, ${tarikhPapar(r.tarikh, { month: 'short', year: 'numeric' })}${r.data.nota ? `. ${h(r.data.nota)}` : ''}</small></div><button class="ikonbtn" data-a="bdPadam" data-v="${r.id}" aria-label="Padam ${h(r.data.nama)}">✕</button></li>`).join('')}</ul><button class="btn penuh" style="margin-top:10px" data-a="bdTempat">Tambah tempat</button>
      <h2>Rehat bersama</h2>${rh.map(r => `<div class="kad baris"><div class="isi"><b>${tarikhPapar(r.tarikh, { weekday: 'long', day: 'numeric', month: 'short' })}</b><p class="redup">${h(r.data.idea)}</p></div><button class="ikonbtn" data-a="bdPadam" data-v="${r.id}" aria-label="Padam">✕</button></div>`).join('')}<button class="btn penuh" data-a="bdRehat">Pilih hari rehat</button>
      <h2>Anugerah bulanan</h2><div class="kad"><div class="baris jarak"><button class="btn kecil" data-a="bdBulan" data-v="-1" aria-label="Bulan sebelum">‹</button><b>${besar(tarikhPapar(b + '-01', { month: 'long', year: 'numeric' }))}</b><button class="btn kecil" data-a="bdBulan" data-v="1" aria-label="Bulan seterusnya" ${b >= iso().slice(0, 7) ? 'disabled' : ''}>›</button></div>${an.length ? `<ul class="senarai">${an.map(x => `<li><span class="medal ada" aria-hidden="true">★</span><div class="isi"><b>${x.nama}: ${siapa(x.siapa)}</b>${x.unit ? `<small>${no(x.nilai)} ${x.unit}</small>` : ''}</div></li>`).join('')}</ul>` : '<p class="kosong">Belum ada senaman direkod bulan ini.</p>'}${b === iso().slice(0, 7) && an.length ? '<p class="redup">Bulan ini belum tamat.</p>' : ''}</div>`);
  }

  /* ---------- Rumusan dan lencana ---------- */
  function rumusan() {
    const x = E.rumusan(saya()), y = E.rumusan(dia()), beza = x.minit - x.minitLepas, t = x.tabiat;
    ubahT('rumusan', x.mula);
    helai('Rumusan mingguan', `<p class="redup">${julat(x.mula, x.tamat)}</p><div class="angka"><div><b>${x.minit}</b><span>minit</span></div><div><b>${x.sesi}</b><span>sesi</span></div><div><b>${x.hari}</b><span>hari aktif</span></div><div><b>${no(x.km)}</b><span>km</span></div></div>
      <div class="kad"><p>${x.minit || x.minitLepas ? beza ? `${no(Math.abs(beza), 0)} minit ${beza > 0 ? 'lebih' : 'kurang'} dari minggu sebelumnya.` : 'Sama seperti minggu sebelumnya.' : 'Tiada senaman direkod.'}</p>${x.makan ? `<p>Purata ${no(x.makan.kal)} kcal dan ${no(x.makan.prot)} g protein, ${x.makan.hari} hari direkod.</p>` : ''}${x.sayur ? `<p>${x.sayur} hari dengan tiga jenis sayur atau lebih.</p>` : ''}${t.tidur ? `<p>Tidur purata ${no(t.tidur.nilai)} jam.</p>` : ''}${t.air ? `<p>Air purata ${no(t.air.nilai)} gelas.</p>` : ''}${x.berat !== null ? `<p>Berat ${x.berat ? `${x.berat > 0 ? 'naik' : 'turun'} ${no(Math.abs(x.berat))} kg` : 'tidak berubah'}. Naik turun kecil itu biasa.</p>` : ''}</div>
      <div class="kad"><h3>Cadangan minggu ini</h3><p>${x.cadang}</p></div><div class="kad"><h3>Berdua</h3><p>${h(nama(saya()))} ${x.minit} minit, ${h(nama(dia()))} ${y.minit} minit. Jumlah ${x.minit + y.minit} minit.</p></div>`, { bilaTutup: lukis });
  }
  const barisLencana = l => `<li><span class="medal ${l.ada ? 'ada' : ''}" aria-hidden="true">${l.ada ? '★' : ''}</span><div class="isi"><b>${l.nama}</b><small>${l.ada ? `${no(l.sasar)} ${l.unit}` : `${no(l.kini)} / ${no(l.sasar)} ${l.unit}`}</small></div></li>`;

  /* ---------- Utama dan Kemajuan ---------- */
  function mesej() { const x = E.belumBaca(saya())[0]; return x ? `<div class="kad mesej"><p class="redup">Daripada ${h(nama(x.data.dari))}</p><p><b>${h(x.data.teks)}</b></p><button class="btn kecil" style="margin-top:8px" data-a="bdBaca" data-v="${x.id}">Terima kasih</button></div>` : ''; }
  function utama() {
    const s = saya(), t = iso(), d = B.hari(s, t), r = E.rehat(t), minggu = tambahHari(K.isnin(t), -7), hari = K.dariIso(t).getDay(), sasar = B.tetapan(s).air; let k = '';
    if (r) k += `<div class="kad"><b>Hari rehat bersama</b><p class="redup">${h(r.idea)}</p></div>`;
    if ([1, 2].includes(hari) && T().rumusan !== minggu && !E.rumusan(s, minggu).kosong) k += '<div class="kad baris"><div class="isi"><b>Rumusan minggu lepas sedia</b></div><button class="btn kecil" data-a="rmBuka">Lihat</button></div>';
    const air = R.mod(t) !== 'ramadan';
    return k + `<div class="kad baris"><button class="isi" style="text-align:left" data-a="tbBuka"><b>${air ? `Air ${d.air || 0} / ${sasar}` : 'Tabiat hari ini'}</b><br><span class="redup">${d.tidur ? `Tidur ${no(d.tidur)} jam` : 'Tidur belum diisi'}${d.mood ? `, mood ${B.MOOD[d.mood - 1][1].toLowerCase()}` : ''}</span></button>${air ? '<button class="btn biru kecil" data-a="tbAirKini" aria-label="Tambah segelas air">+ Air</button>' : ''}</div>`;
  }
  const kemajuan = () => `<div class="petak dua2">${[['Berdua', 'bdBuka'], ['Tabiat', 'tbBuka'], ['Lencana', 'lcBuka'], ['Rumusan', 'rmBuka']].map(([t, a]) => `<button data-a="${a}">${t}</button>`).join('')}</div>`;

  const air = (t, v) => { const n = Math.min(30, Math.max(0, (B.hari(saya(), t).air || 0) + v)), cukup = n === B.tetapan(saya()).air && v > 0; return B.simpanHari(saya(), t, { air: n }).then(() => { semua(); if (cukup) toast('Cukup air hari ini. Bagus!'); }); };
  Object.assign(aksi, {
    tbBuka: () => { hariT = iso(); helai('Tabiat', '<div id="tbt"></div>'); lukisTabiat(); },
    tbHari: v => { const t = tambahHari(hariT, +v); if (t <= iso()) hariT = t; lukisTabiat(); },
    tbAir: v => air(hariT, +v), tbAirKini: () => air(iso(), 1), tbMood: v => B.simpanHari(saya(), hariT, { mood: B.hari(saya(), hariT).mood === +v ? 0 : +v }).then(semua),
    tbSunat: v => R.togol('sunat', saya(), v).then(semua),
    tbTetapan: () => helai('Sasaran air', `<form data-f="tbTetapan">${nombor('Gelas sehari (250 ml)', 'air', B.tetapan(saya()).air, 'min="3" max="16" step="1" required')}<p class="redup" style="margin-bottom:12px">Ikut nasihat doktor jika ada masalah buah pinggang atau jantung.</p><button class="btn utama penuh">Simpan</button></form>`),
    srBuka: v => { const x = B.saringan(saya()).find(y => y.k === v); helai(x.nama, `<form data-f="saring" data-k="${v}">${medan('Tarikh terakhir dibuat', 'akhir', x.akhir, `type="date" max="${iso()}" required`)}${nombor('Ulang setiap (bulan)', 'jarak', x.jarak, 'min="1" max="120" step="1" required')}<button class="btn utama penuh">Simpan</button></form><button class="btn penuh" style="margin-top:10px" data-a="appBorang">Buat appointment</button>`); },
    lcBuka: () => { const a = E.lencana(saya()), b = E.lencana(dia(), false).filter(x => x.ada); helai('Lencana', `<p><b>${a.filter(x => x.ada).length}</b> daripada ${a.length} lencana</p><ul class="senarai">${[...a].sort((x, y) => y.ada - x.ada).map(barisLencana).join('')}</ul><h2>${h(nama(dia()))}</h2><ul class="senarai">${b.map(barisLencana).join('') || '<li class="kosong">Belum ada lencana. Hantar mesej semangat.</li>'}</ul>`); },
    rmBuka: rumusan, bdBuka: () => { bulanA = ''; helai('Berdua', '<div id="brd"></div>'); lukisBerdua(); },
    bdMesejCepat: v => kirim(v), bdBaca: v => { const r = D.rekod.get(v); D.simpan({ ...r, data: { ...r.data, baca: Date.now() } }).then(semua); },
    bdCabaran: () => helai('Cabaran baru', `${cip('bdPraset', E.PRASET.map((p, i) => [i, p[0]]), -1, 'balut')}<form data-f="bdCabaran" style="margin-top:12px">${medan('Nama', 'nama', '', 'required maxlength="60"')}<div class="dua">${pilihan('Ukuran', 'ukur', Object.entries(E.UKUR).map(([k, x]) => [k, besar(x[0])]), 'minit')}${nombor('Sasaran berdua', 'sasar', 300, 'min="1" max="99999" step="any" required')}${medan('Mula', 'mula', iso(), 'type="date" required')}${medan('Tamat', 'tamat', tambahHari(iso(), 6), 'type="date" required')}</div>${medan('Ganjaran', 'ganjaran', '', 'maxlength="80" placeholder="Contoh: tengok wayang"')}<p class="ralat"></p><button class="btn utama penuh">Mula cabaran</button></form>`),
    bdPraset: v => { const [n, u, s, hari, g] = E.PRASET[+v], e = $('form[data-f=bdCabaran]').elements; e.nama.value = n; e.ukur.value = u; e.sasar.value = s; e.ganjaran.value = g; e.tamat.value = tambahHari(e.mula.value || iso(), hari - 1); },
    bdTuntut: v => { const r = D.rekod.get(v); D.simpan({ ...r, data: { ...r.data, tuntut: !r.data.tuntut } }).then(semua); },
    async bdPadam(v) { if (confirm('Padam? Ia turut dipadam pada telefon pasangan.')) { await D.padam(v); semua(); } },
    bdResepi: () => { const r = E.calonResepi(); r ? E.simpanResepiMinggu({ r: r.id, siap: false }).then(semua) : toast('Semua lauk sudah dicuba'); },
    bdResepiSiap: () => { const s = E.resepiMinggu().siap; E.simpanResepiMinggu({ siap: !s }).then(() => { semua(); if (!s) toast('Syabas, satu resepi baru!'); }); },
    bdTabung: () => { const d = E.tabung().d || {}; helai('Tabung percutian', `<form data-f="bdTabung">${medan('Untuk apa', 'nama', d.nama, 'required maxlength="60" placeholder="Contoh: Cuti ke Langkawi"')}${nombor('Sasaran (RM)', 'sasar', d.sasar, 'min="1" max="999999" step="0.01" required')}${medan('Tarikh sasaran (pilihan)', 'tarikh', d.tarikh, 'type="date"')}<button class="btn utama penuh">Simpan</button></form>`); },
    bdTempat: () => helai('Tambah tempat', `<form data-f="bdTempat">${medan('Nama tempat', 'nama', '', 'required maxlength="80"')}${pilihan('Negeri', 'negeri', [...Object.keys(E.NEGERI).sort(), 'Luar negara'].map(x => [x, x]), 'Selangor')}${medan('Tarikh', 'tarikh', iso(), `type="date" max="${iso()}" required`)}${medan('Nota', 'nota', '', 'maxlength="200"')}<button class="btn utama penuh">Simpan</button></form>`),
    bdRehat: () => { const t = tambahHari(iso(), (6 - K.dariIso(iso()).getDay() + 7) % 7); helai('Rehat bersama', `<form data-f="bdRehat">${medan('Hari', 'tarikh', t, `type="date" min="${iso()}" required`)}${medan('Buat apa', 'idea', E.IDEA_REHAT[Math.floor(Math.random() * E.IDEA_REHAT.length)], 'required maxlength="100" list="idRehat"')}<datalist id="idRehat">${E.IDEA_REHAT.map(x => `<option value="${x}">`).join('')}</datalist><button class="btn utama penuh">Simpan</button></form>`); },
    bdBulan: v => { const d = K.dariIso(bulanA + '-01'); d.setMonth(d.getMonth() + +v); bulanA = iso(d).slice(0, 7); lukisBerdua(); }
  });
  const kirim = async t => { if (!t.trim()) return; await E.hantar(saya(), t); semua(); toast(`Dihantar kepada ${nama(dia())}`); };
  const siap = (m = 'Disimpan') => { aksi.tutup(); semua(); toast(m); };
  Object.assign(borang, {
    async tbTidur(d) { const n = B.jamTidur(d.tidurJam, d.bangunJam); if (!n || n > 18) throw new Error('Semak masa tidur dan bangun.'); await B.simpanHari(saya(), hariT, { tidurJam: d.tidurJam, bangunJam: d.bangunJam, tidur: n }); semua(); toast(`${no(n)} jam direkod`); },
    async tbTetapan(d) { await B.simpanTetapan(saya(), { air: d.air }); siap(); },
    async saring(d, f) { await B.simpanSaringan(saya(), f.dataset.k, { akhir: d.akhir, jarak: d.jarak }); siap(); },
    async bdMesej(d) { await kirim(d.teks); },
    async bdCabaran(d) { if (d.tamat < d.mula) throw new Error('Tarikh tamat mesti selepas mula.'); await E.simpan('cabaran', { nama: d.nama.trim(), ukur: d.ukur, sasar: d.sasar, mula: d.mula, tamat: d.tamat, ganjaran: d.ganjaran.trim() }, undefined, d.mula); siap('Cabaran bermula'); },
    async bdTabung(d) { await E.simpan('tabung', { nama: d.nama.trim(), sasar: d.sasar, tarikh: d.tarikh }, 'tabung-utama'); siap(); },
    async bdSimpanan(d) { if (!d.rm) throw new Error('Isi jumlah.'); await E.simpan('simpanan', { rm: Math.round(d.rm * 100) / 100, oleh: saya() }); semua(); toast('Direkod'); },
    async bdTempat(d) { await E.simpan('tempat', { nama: d.nama.trim(), negeri: d.negeri, nota: d.nota.trim() }, undefined, d.tarikh); siap(); },
    async bdRehat(d) { await E.simpan('rehat', { idea: d.idea.trim() }, `rehat-${d.tarikh}`, d.tarikh); siap('Hari rehat disimpan'); }
  });
  return { utama, mesej, kemajuan };
}
