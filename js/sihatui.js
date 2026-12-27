// Paparan ujian darah, kos perubatan, sakit badan, lantai pelvis dan tambahan period.
import * as D from './data.js';
import * as K from './kira.js';
import * as C from './kitaran.js';
import * as S from './sihat.js';
import * as F from './foto.js';
import * as G from './graf.js';
import { kump } from './susun.js';
import { bip, sebut, hidupkanBunyi } from './pemasa.js';

const { iso, no, tarikhPapar, bezaHari, tambahHari } = K;

export function pasang(alat, mkn) {
  const { aksi, borang, helai, h, saya, dia, nama, cip, medan, nombor, pilihan, toast, lukis, $ } = alat, { isi } = mkn;
  const rm = x => `RM${(+x).toLocaleString('en-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, tp = t => tarikhPapar(t, { day: 'numeric', month: 'short', year: 'numeric' });
  const tarikh = t => medan('Tarikh', 'tarikh', t || iso(), `type="date" max="${iso()}" required`), nota = v => medan('Nota (jika perlu)', 'nota', v, 'maxlength="200"');
  const skala = (aks, v) => `<div class="skala10">${Array.from({ length: 10 }, (_, i) => `<button type="button" data-a="${aks}" data-v="${i + 1}" aria-pressed="${v === i + 1}">${i + 1}</button>`).join('')}</div>`;

  /* ---------- Ujian darah ---------- */
  let uj = '';
  function lukisUjian() {
    const s = saya(), semua = S.ujian(s), ada = Object.keys(S.DARAH).filter(k => semua.some(r => r.data.ujian === k)), k = ada.includes(uj) ? uj : ada[0], a = k ? S.ujian(s, k) : [], u = S.DARAH[k];
    isi('shu', `<button class="btn utama penuh" data-a="shUjianBaru">Tambah keputusan</button>${ada.length ? `<div style="margin-top:14px">${cip('shUjianPilih', ada.map(x => [x, S.DARAH[x][0]]), k, 'balut')}</div>
      <div class="kad"><h3>${u[0]}</h3><p><b style="font-size:1.5rem">${no(a[0].data.nilai, 2)}</b> ${u[1]}, ${tp(a[0].tarikh)}</p>${a[0].data.julat ? `<p class="redup">Julat pada kertas makmal: ${h(a[0].data.julat)}</p>` : ''}${a.length > 1 ? G.garis({ tajuk: u[0], titik: [...a].reverse().map(r => ({ x: bezaHari(a.at(-1).tarikh, r.tarikh), y: r.data.nilai, label: tarikhPapar(r.tarikh) })), unit: u[1], fmt: v => no(v, 2), kelas: s }) : ''}</div>
      <ul class="senarai">${a.map(r => `<li><button class="isi" data-a="shUjianBaru" data-v="${r.id}"><b>${no(r.data.nilai, 2)} ${u[1]}</b><small>${tp(r.tarikh)}${r.data.nota ? `. ${h(r.data.nota)}` : ''}</small></button></li>`).join('')}</ul>` : '<p class="kosong">Belum ada keputusan. Salin daripada kertas makmal.</p>'}
      <p class="redup" style="margin-top:14px">Apps hanya menyimpan nilai, tidak menilainya. Bawa kepada doktor untuk tafsiran.</p>`);
  }

  /* ---------- Kos perubatan ---------- */
  let tahun = +iso().slice(0, 4);
  function lukisKos() {
    const a = S.kos(saya(), tahun), j = S.jumlahKos(a);
    isi('shk', `<div class="baris jarak"><button class="btn kecil" data-a="shTahun" data-v="-1" aria-label="Tahun sebelum">‹</button><b>${tahun}</b><button class="btn kecil" data-a="shTahun" data-v="1" aria-label="Tahun seterusnya" ${tahun >= +iso().slice(0, 4) ? 'disabled' : ''}>›</button></div>
      <div class="kad" style="margin-top:12px"><p><b style="font-size:1.5rem">${rm(j.jumlah)}</b> tahun ini</p>${j.kump.map(([k, v]) => `<p class="baris jarak"><span>${k}</span><b>${rm(v)}</b></p>`).join('')}</div><button class="btn utama penuh" data-a="shKosBaru">Tambah kos</button>
      <ul class="senarai" style="margin-top:12px">${a.map(r => `<li><button class="isi" data-a="shKosBaru" data-v="${r.id}"><b>${h(r.data.nama)}</b><small>${tarikhPapar(r.tarikh)}, ${r.data.kump}${r.data.resit ? '' : '. Tiada resit'}</small></button><b>${rm(r.data.rm)}</b></li>`).join('') || '<li class="kosong">Belum ada kos direkod.</li>'}</ul>
      <p class="redup" style="margin-top:12px">Rujukan sahaja. Tidak semua kos layak untuk pelepasan cukai, dan syarat serta had berubah setiap tahun. Semak dengan LHDN dan simpan resit asal.</p>`);
  }

  /* ---------- Sakit badan ---------- */
  let sk = null;
  const rajah = (pandang, peta) => `<svg class="rajah" viewBox="8 0 84 196" role="group" aria-label="${pandang === 'd' ? 'Hadapan' : 'Belakang'} badan"><path class="bdn" d="M50 2c6 0 9 5 9 11 0 4-2 7-4 9v7l17 4c4 1 6 4 7 8l5 27 4 24c1 6-1 12-4 12s-5-3-6-8l-4-20-7-26-1 20 2 22-3 32-1 20 2 34c0 5 2 8 0 10h-9c-2-2-1-6-1-10l-2-34-4-42-4 42-2 34c0 4 1 8-1 10h-9c-2-2 0-5 0-10l2-34-1-20-3-32 2-22-1-20-7 26-4 20c-1 5-3 8-6 8s-5-6-4-12l4-24 5-27c1-4 3-7 7-8l17-4v-7c-2-2-4-5-4-9 0-6 3-11 9-11z"/>
    ${Object.entries(S.BADAN).filter(([, x]) => x[1] === pandang).map(([k, [n, , [x, y, l, t]]]) => { const v = peta[k] || 0; return `<rect class="${v >= 7 ? 's3' : v >= 4 ? 's2' : v ? 's1' : ''}" x="${x}" y="${y}" width="${l}" height="${t}" rx="5" role="button" tabindex="0" data-a="shSakitBaru" data-b="${k}" aria-label="${n}${v ? `, tahap ${v}` : ''}"/>`; }).join('')}</svg>`;
  function lukisSakit() {
    const s = saya(), peta = S.petaSakit(s), a = S.sakit(s), ulang = S.berulang(s);
    isi('shs', `<p class="redup">Tekan bahagian yang sakit. Warna menunjukkan 30 hari lepas.</p><div class="duarajah"><div>${rajah('d', peta)}<span>Hadapan</span></div><div>${rajah('b', peta)}<span>Belakang</span></div></div><p class="petunjuk sakitpt"><span class="s1"></span>1 hingga 3 <span class="s2"></span>4 hingga 6 <span class="s3"></span>7 hingga 10</p>
      ${ulang.length ? `<div class="kad amaran"><p>${ulang.map(k => S.BADAN[k][0]).join(', ')} sakit pada tiga hari atau lebih dalam dua minggu.</p><p class="redup">Kurangkan beban pada bahagian itu dan jumpa doktor atau ahli fisioterapi jika berterusan.</p></div>` : ''}
      <h2>Rekod</h2><ul class="senarai">${a.slice(0, 30).map(r => `<li><button class="isi" data-a="shSakitBaru" data-v="${r.id}"><b>${S.BADAN[r.data.bahagian]?.[0] || 'Badan'}, ${r.data.skala}/10</b><small>${tarikhPapar(r.tarikh)}${r.data.rasa?.length ? `. ${r.data.rasa.map(h).join(', ')}` : ''}${r.data.nota ? `. ${h(r.data.nota)}` : ''}</small></button></li>`).join('') || '<li class="kosong">Belum ada rekod.</li>'}</ul>
      <p class="redup" style="margin-top:14px">Hubungi 999 jika sakit dada, sesak nafas atau lemah sebelah badan. Jumpa doktor segera jika kebas di celah paha, hilang kawalan kencing, demam bersama sakit belakang, atau sakit selepas jatuh.</p>`);
  }
  const lukisBorangSakit = () => isi('shsb', `<p class="label">Tahap sakit</p>${skala('shSkala', sk.skala)}<p class="label">Rasa</p>${cip('shRasa', S.RASA.map(x => [x, x]), sk.rasa, 'balut')}`);

  /* ---------- Lantai pelvis ---------- */
  let pv = 0, jam = null;
  const hentiPv = () => { clearInterval(jam); jam = null; };
  function lukisPelvis() {
    const [, k, r, n] = S.PELVIS[pv], m = S.pelvisMinggu(saya());
    isi('shp', `${cip('shPvTahap', S.PELVIS.map((x, i) => [i, x[0]]), pv, 'balut')}<p>Kemut ${k} saat, lepaskan ${r} saat, ${n} kali. ${m ? `${m} set dalam 7 hari.` : ''}</p><div class="pelvis" id="shpv"><b>Sedia</b><span></span></div><button class="btn utama penuh" data-a="shPvMula">Mula</button>
      <div class="kad" style="margin-top:14px"><h3>Cara buat</h3><ul class="idea"><li>Bayangkan menahan kencing dan angin serentak. Tarik ke atas dan ke dalam.</li><li>Jangan kemut punggung, paha atau tahan nafas.</li><li>Lepaskan sepenuhnya. Rehat sama penting dengan kemut.</li><li>Sesuai untuk lelaki dan perempuan. Cuba tiga set sehari.</li></ul></div><p class="redup">Jangan selalu berlatih semasa kencing. Berhenti dan jumpa doktor atau ahli fisioterapi jika sakit, baru bersalin atau baru dibedah.</p>`);
  }
  function jalanPelvis() {
    hidupkanBunyi(); hentiPv();
    const l = S.langkahPelvis(pv), i = pv, jumlah = S.PELVIS[pv][3]; let n = 0, akhir = 0;
    const mula = () => { akhir = Date.now() + l[n][1] * 1000; bip(l[n][0] === 'Kemut', .15); if (l[n][1] > 2) sebut(l[n][0]); };
    mula(); $('[data-a=shPvMula]').textContent = 'Henti';
    const detik = async () => {
      const e = $('#shpv'); if (!e) return hentiPv();
      if (Date.now() >= akhir) { n++; if (n >= l.length) { hentiPv(); bip(true, .5); await S.simpanPelvis(saya(), i); lukisPelvis(); toast('Satu set direkod'); return; } mula(); }
      e.className = `pelvis ${l[n][0] === 'Kemut' ? 'kemut' : ''}`; e.innerHTML = `<b>${l[n][0]}</b><span>${Math.max(1, Math.ceil((akhir - Date.now()) / 1000))}</span><small>${l[n][2]} / ${jumlah}</small>`;
    };
    jam = setInterval(detik, 200); detik();
  }

  /* ---------- Tambahan period ---------- */
  let sg = null, kd = [];
  mkn.periodTambahan = () => {
    const s = saya(), r = S.ringkasSenggugut(s), x = S.ringkasSuci(s), k = S.kad(s);
    return `${x ? `<div class="kad"><h3>Tarikh suci</h3>${x.suci ? `<p>Suci pada ${tarikhPapar(x.suci.tarikh)}${x.suci.waktu ? `, waktu ${x.suci.waktu}` : ''}. ${x.sejak ? `Sudah ${x.sejak} hari.` : ''}</p>` : `<p>${x.period.data.tamat ? `Period tamat ${tarikhPapar(x.period.data.tamat)}` : `Hari ke-${x.lama + 1} sejak period bermula`}. Tarikh suci belum diisi.</p>`}${x.lebih ? '<p class="redup">Sudah melebihi 15 hari. Dalam mazhab Syafie, haid paling lama 15 hari. Rujuk ustazah tentang solat, dan doktor tentang darah.</p>' : ''}<button class="btn kecil" style="margin-top:8px" data-a="shSuci" data-v="${x.period.id}">${x.suci ? 'Ubah' : 'Saya sudah suci'}</button></div>` : ''}
      ${r ? `<div class="kad"><h3>Senggugut 90 hari</h3><p>${r.hari} hari, purata ${no(r.purata)} dan paling kuat ${r.tinggi} daripada 10.</p>${r.lega.length ? `<p class="redup">Paling kerap melegakan: ${r.lega.map(h).join(', ').toLowerCase()}.</p>` : ''}</div>` : ''}
      ${kump('', [{ a: 'shKad', i: 'kad', t: `Kad untuk ${h(nama(dia()))}`, n: k ? `Dihantar hari ini, ${(k.siap || []).length} daripada ${k.pesan.length} siap` : 'Beritahu apa yang anda perlukan hari ini' }, { a: 'shCuti', i: 'kalendar', t: 'Semak tarikh bercuti', n: 'Adakah period jatuh semasa cuti?' }])}`;
  };
  mkn.periodTanda = s => S.tanda(s);
  mkn.periodHari = (s, t) => { const x = S.senggugut(s, t); return `<div class="kad"><div class="baris jarak"><div class="isi"><h3>Senggugut</h3><p class="redup">${x.skala ? `${x.skala}/10${x.lokasi?.length ? `, ${x.lokasi.map(h).join(', ').toLowerCase()}` : ''}${x.lega?.length ? `. Lega dengan ${x.lega.map(h).join(', ').toLowerCase()}` : ''}` : 'Skala, tempat dan apa yang melegakan'}</p></div><button class="btn kecil" data-a="shSenggugut" data-v="${t}">${x.skala ? 'Ubah' : 'Catat'}</button></div></div>`; };
  const lukisSg = () => isi('shg', `<p class="label">Tahap sakit</p>${skala('shSgSkala', sg.skala)}<p class="label">Di mana</p>${cip('shSgLok', S.LOKASI.map(x => [x, x]), sg.lokasi, 'balut')}<p class="label">Apa yang melegakan</p>${cip('shSgLega', S.LEGA.map(x => [x, x]), sg.lega, 'balut')}<button class="btn utama penuh" data-a="shSgSimpan" ${sg.skala ? '' : 'disabled'}>Simpan</button>${S.senggugut(saya(), sg.t).skala ? '<button class="teksbtn bahaya" data-a="shSgBuang">Buang catatan</button>' : ''}<p class="redup" style="margin-top:12px">Jumpa doktor jika sakit mengganggu kerja atau tidur, atau ubat biasa tidak membantu.</p>`);
  const lukisKad = () => isi('shkd', `<p class="redup" style="margin-bottom:10px">Pilih apa yang anda mahu ${h(nama(dia()))} tahu hari ini. Tarikh dan simptom period tidak disertakan. Kad hilang esok.</p>${cip('shKadPilih', S.PESAN.map(x => [x, x]), kd, 'balut')}<button class="btn utama penuh" data-a="shKadHantar" ${kd.length || S.kad(saya()) ? '' : 'disabled'}>${S.kad(saya()) ? kd.length ? 'Kemas kini kad' : 'Tarik balik kad' : 'Hantar kad'}</button>`);
  const togol = (a, v) => a.includes(v) ? a.filter(x => x !== v) : [...a, v], segarPeriod = () => { aksi.ktSegar?.(); lukis(); };
  mkn.qada = s => { const a = S.qadaTahun(s); return a.length ? `<h2>Mengikut tahun</h2><ul class="senarai">${a.map(x => `<li><div class="isi"><b>Ramadan ${x.tahun}</b>${x.period ? `<small>${x.period} hari kerana period</small>` : ''}</div><b>${x.n} hari</b></li>`).join('')}</ul><p class="redup">Setiap Ramadan dikira sendiri daripada hari yang ditanda tidak puasa.</p>` : ''; };

  Object.assign(aksi, {
    shUjian: () => { helai('Ujian darah', '<div id="shu"></div>'); lukisUjian(); }, shUjianPilih: v => { uj = v; lukisUjian(); },
    shUjianBaru(v) { const r = v && D.rekod.get(v), d = r?.data || {}; helai(r ? 'Ubah keputusan' : 'Tambah keputusan', `<form data-f="shUjian" data-id="${v || ''}">${pilihan('Ujian', 'ujian', Object.entries(S.DARAH).map(([k, u]) => [k, `${u[0]} (${u[1]})`]), d.ujian || uj || 'kol')}<div class="dua">${nombor('Nilai', 'nilai', d.nilai, 'step="any" min="0" required')}${tarikh(r?.tarikh)}</div>${medan('Julat pada kertas makmal (jika ada)', 'julat', d.julat, 'maxlength="40" placeholder="Contoh: kurang 5.2"')}${nota(d.nota)}<p class="ralat"></p><button class="btn utama penuh">Simpan</button></form>${r ? `<button class="teksbtn bahaya" data-a="shPadam" data-v="${v}">Padam</button>` : ''}`); },
    shKos: () => { tahun = +iso().slice(0, 4); helai('Kos perubatan', '<div id="shk"></div>'); lukisKos(); }, shTahun: v => { tahun += +v; lukisKos(); },
    shKosBaru(v) { const r = v && D.rekod.get(v), d = r?.data || {}, id = v || D.idBaru(); helai(r ? 'Ubah kos' : 'Tambah kos', `<form data-f="shKos" data-id="${id}">${medan('Perkara', 'nama', d.nama, 'required maxlength="80" placeholder="Contoh: Klinik ABC"')}<div class="dua">${nombor('Jumlah (RM)', 'rm', d.rm, 'min="0.01" max="1000000" step="0.01" required')}${tarikh(r?.tarikh)}</div>${pilihan('Jenis', 'kump', S.KOS.map(x => [x, x]), d.kump || S.KOS[0])}${alat.suis('Ada resit asal', 'resit', d.resit ?? true)}${F.kotak('kos-' + id, 'Tambah gambar resit')}<p class="redup" style="margin-bottom:12px">Gambar kekal dalam telefon ini sahaja.</p><p class="ralat"></p><button class="btn utama penuh">Simpan</button></form>${r ? `<button class="teksbtn bahaya" data-a="shPadam" data-v="${v}">Padam</button>` : ''}`); },
    async shPadam(v) { if (!confirm('Padam rekod ini?')) return; await D.padam(v); await F.buang('kos-' + v).catch(() => {}); aksi.tutup(); semua(); toast('Dipadam'); },
    shSakit: () => { helai('Sakit badan', '<div id="shs"></div>'); lukisSakit(); },
    shSakitBaru(v, d) { const r = v && D.rekod.get(v), x = r?.data || {}; sk = { skala: x.skala || 0, rasa: x.rasa || [], bahagian: x.bahagian || d.b }; helai(S.BADAN[sk.bahagian][0], `<div id="shsb"></div><form data-f="shSakit" data-id="${v || ''}">${tarikh(r?.tarikh)}${nota(x.nota)}<p class="ralat"></p><button class="btn utama penuh">Simpan</button></form>${r ? `<button class="teksbtn bahaya" data-a="shPadam" data-v="${v}">Padam</button>` : ''}`); lukisBorangSakit(); },
    shSkala: v => { sk.skala = +v; lukisBorangSakit(); }, shRasa: v => { sk.rasa = togol(sk.rasa, v); lukisBorangSakit(); },
    shPelvis: () => { helai('Senaman lantai pelvis', '<div id="shp"></div>', { bilaTutup: hentiPv }); lukisPelvis(); }, shPvTahap: v => { hentiPv(); pv = +v; lukisPelvis(); }, shPvMula: () => { if (jam) { hentiPv(); lukisPelvis(); } else jalanPelvis(); },
    shSuci: v => { const x = S.suci(v) || {}; helai('Tarikh suci', `<form data-f="shSuci" data-id="${v}">${tarikh(x.tarikh)}${pilihan('Waktu solat semasa suci', 'waktu', [['', 'Tidak pasti'], ...S.WAKTU_SUCI.map(w => [w, w])], x.waktu || '')}<p class="redup" style="margin-bottom:12px">Untuk rujukan mandi wajib, solat dan qada. Bertanya kepada ustazah jika darah datang semula atau tidak menentu.</p><p class="ralat"></p><button class="btn utama penuh">Simpan</button></form>`); },
    shSenggugut: v => { const x = S.senggugut(saya(), v); sg = { t: v, skala: x.skala || 0, lokasi: x.lokasi || [], lega: x.lega || [] }; helai('Senggugut', '<div id="shg"></div>'); lukisSg(); },
    shSgSkala: v => { sg.skala = +v; lukisSg(); }, shSgLok: v => { sg.lokasi = togol(sg.lokasi, v); lukisSg(); }, shSgLega: v => { sg.lega = togol(sg.lega, v); lukisSg(); },
    async shSgSimpan() { const { t, ...x } = sg, sim = C.hari(saya(), t).simptom || []; await C.simpanHari(saya(), t, { senggugut: x, simptom: sim.includes('Senggugut') ? sim : [...sim, 'Senggugut'] }); await C.kongsi(saya()); aksi.tutup(); segarPeriod(); toast('Disimpan'); },
    async shSgBuang() { await C.simpanHari(saya(), sg.t, { senggugut: null, simptom: (C.hari(saya(), sg.t).simptom || []).filter(x => x !== 'Senggugut') }); await C.kongsi(saya()); aksi.tutup(); segarPeriod(); },
    shKad: () => { kd = S.kad(saya())?.pesan || []; helai(`Kad untuk ${nama(dia())}`, '<div id="shkd"></div>'); lukisKad(); }, shKadPilih: v => { kd = kd.includes(v) || kd.length < 6 ? togol(kd, v) : kd; lukisKad(); },
    async shKadHantar(_, __, b) { b.disabled = true; await S.hantarKad(saya(), kd); aksi.tutup(); segarPeriod(); toast(kd.length ? 'Kad dihantar' : 'Kad ditarik balik'); }, shKadSiap: v => S.siapKad(dia(), S.PESAN[+v]).then(lukis),
    shCuti: () => helai('Semak tarikh bercuti', `<form data-f="shCuti"><div class="dua">${medan('Dari', 'dari', '', `type="date" min="${iso()}" required`)}${medan('Hingga', 'hingga', '', `type="date" min="${iso()}" required`)}</div><p class="ralat"></p><button class="btn utama penuh">Semak</button></form><div id="shc" aria-live="polite"></div>`)
  });
  const semua = () => { for (const [e, f] of [['#shu', lukisUjian], ['#shk', lukisKos], ['#shs', lukisSakit]]) if ($(e)) f(); lukis(); };
  Object.assign(borang, {
    async shUjian(d, f) { await S.simpanUjian(saya(), d, f.dataset.id); uj = d.ujian; aksi.tutup(); semua(); toast('Disimpan'); },
    async shKos(d, f) { await S.simpanKos(saya(), d, f.dataset.id); tahun = +d.tarikh.slice(0, 4); aksi.tutup(); semua(); toast('Disimpan'); },
    async shSakit(d, f) { await S.simpanSakit(saya(), { ...d, ...sk }, f.dataset.id); aksi.tutup(); semua(); toast('Disimpan'); },
    async shSuci(d, f) { await S.simpanSuci(saya(), f.dataset.id, d.tarikh, d.waktu); aksi.tutup(); segarPeriod(); toast('Disimpan'); },
    async shCuti(d) {
      if (d.hingga < d.dari) throw new Error('Tarikh "hingga" mesti selepas "dari".');
      if (bezaHari(iso(), d.hingga) > 370) throw new Error('Pilih tarikh dalam masa setahun.');
      const x = S.semasaCuti(saya(), d.dari, d.hingga), jul = (a, b) => `${tarikhPapar(a)} hingga ${tarikhPapar(b)}`;
      $('#shc').innerHTML = `<div class="kad" style="margin-top:14px">${!x ? '<p>Belum boleh dijangka. Tambah tarikh period terakhir atau hidupkan jangkaan.</p>' : !x.length ? '<p><b>Period tidak dijangka semasa cuti itu.</b></p>' : `${x.map(y => `<p><b>${y.pasti ? 'Mungkin period' : 'Ada kemungkinan period'}</b> sekitar ${jul(y.mula, y.tamat)}.</p><p class="redup">Boleh berubah antara ${jul(y.awal, y.lewat)}.</p>`).join('')}<p style="margin-top:8px">Bawa pad lebih, seluar dalam tambahan, beg kecil dan pakaian gelap.</p>`}<p class="redup" style="margin-top:8px">Anggaran sahaja. Semakin jauh tarikhnya, semakin kurang tepat. Untuk umrah atau haji, bincang dengan doktor beberapa bulan lebih awal.</p></div>`;
    }
  });
  // Rajah boleh digunakan dengan papan kekunci.
  document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('rect[data-a]')) { e.preventDefault(); aksi.shSakitBaru('', e.target.dataset); } });
  return {
    kump: () => kump('Rekod perubatan', [{ a: 'shUjian', i: 'denyut', t: 'Ujian darah', n: 'Kolesterol, HbA1c dan lain-lain' }, { a: 'shSakit', i: 'orang', t: 'Sakit badan', n: 'Tandakan pada rajah' }, { a: 'shKos', i: 'rekod', t: 'Kos perubatan', n: 'Jumlah setahun dan resit' }, { a: 'shPelvis', i: 'jam', t: 'Senaman lantai pelvis', n: 'Pemasa kemut dan rehat' }]),
    /** Kad pasangan dan peringatan period di halaman Utama. */
    utama() {
      const k = S.kad(dia()), s = saya(), n = +C.tetapan(s).ingat || 0, j = n && D.profil(s).jantina === 'P' ? C.jangka(s) : null, lagi = j ? bezaHari(iso(), j.mula) : -1; let x = '';
      if (k) x += `<div class="kad kadkasih"><h3>Daripada ${h(nama(dia()))}</h3><ul class="senarai">${k.pesan.map(p => [p, S.PESAN.indexOf(p)]).filter(p => p[1] >= 0).map(([p, i]) => `<li><button class="tik" role="checkbox" aria-checked="${(k.siap || []).includes(p)}" aria-label="${p}" data-a="shKadSiap" data-v="${i}"></button><div class="isi">${p}</div></li>`).join('')}</ul></div>`;
      if (j && lagi >= 0 && lagi <= n && !C.dalamPeriod(s, iso())) x += `<div class="kad baris"><div class="isi"><b>Period dijangka ${lagi ? `${lagi} hari lagi` : 'hari ini'}</b><p class="redup">Sediakan pad dan ringankan jadual jika perlu. Anggaran sahaja.</p></div><button class="btn kecil" data-a="ktBuka">Buka</button></div>`;
      return x;
    }
  };
}
