// Halaman Badan saya: ringkasan, sasaran, banding bulan, saiz baju dan kemenangan bukan berat.
import * as D from './data.js';
import * as K from './kira.js';
import * as N from './badan.js';
import { kump } from './susun.js';

const { iso, no, tarikhPapar } = K;

export function pasang(alat) {
  const { aksi, borang, helai, h, saya, simpanProfil, medan, nombor, pilihan, suis, siapSimpan, lukis, toast, $ } = alat;
  const tp = t => tarikhPapar(t, { month: 'long', year: 'numeric' });

  function sasaran(s, p, kg) {
    const x = [], kk = N.kekal(s), a = N.anggaran(s), lm = K.lemakKini(s);
    if (kk) x.push(`<p><b>Kekalkan ${no(kk.sasar)} kg.</b> Purata minggu ini ${no(kk.kg)} kg. ${kk.dalam ? 'Masih dalam julat 2 kg.' : kk.beza > 0 ? 'Naik lebih 2 kg. Semak makan dan senaman minggu ini.' : 'Turun lebih 2 kg. Pastikan makan mencukupi.'}</p>`);
    else if (p.sasaranBerat && kg) x.push(`<p><b>Berat ${no(p.sasaranBerat)} kg.</b> ${a?.sampai ? 'Sasaran tercapai. Boleh hidupkan mod kekalkan berat.' : `Tinggal ${no(Math.abs(kg - p.sasaranBerat))} kg.`}</p>${a?.dari ? `<p class="redup">Jika trend sekarang berterusan: sekitar ${tp(a.dari) === tp(a.hingga) ? tp(a.dari) : `${tp(a.dari)} hingga ${tp(a.hingga)}`}. Anggaran sahaja.</p>` : a?.sebab ? `<p class="redup">${a.sebab}</p>` : ''}`);
    if (p.sasaranLemak) x.push(`<p><b>Body fat ${no(p.sasaranLemak)}%.</b> ${!lm ? 'Belum ada bacaan.' : lm <= p.sasaranLemak ? 'Sasaran tercapai.' : `Tinggal ${no(lm - p.sasaranLemak)}%.`}</p>`);
    return x.join('') || '<p class="redup">Belum ada sasaran.</p>';
  }

  function halaman() {
    const s = saya(), p = D.profil(s), kg = K.beratKini(s), b = K.bmi(kg, p.tinggi), n = N.nisbah(s), laju = N.terlaluLaju(s), dtr = N.mendatar(s), bul = N.bandingBulan(s), bj = N.baju(s), mn = N.menang(s), lm = K.lemakKini(s), pg = N.kini(s, 'pinggang');
    const v = (x, d) => x ? no(x, d) : '–', tb = (x, u) => x ? `${no(x)} ${u}` : '–';
    return `<div class="angka"><div><b>${v(kg)}</b><span>berat kg</span></div><div><b>${v(b)}</b><span>BMI</span></div><div><b>${v(lm)}</b><span>body fat %</span></div><div><b>${v(pg)}</b><span>pinggang cm</span></div></div>
      <button class="btn utama penuh" style="margin-bottom:14px" data-a="beratBorang">Catat bacaan</button>
      ${laju ? `<div class="kad amaran"><b>Berat turun agak laju</b><p>Sekitar ${no(laju.kg)} kg seminggu. Pastikan makan dan protein mencukupi. Jika anda tidak cuba menurunkan berat, jumpa doktor.</p></div>` : ''}
      ${dtr ? `<div class="kad"><h3>Berat mendatar 3 minggu</h3><p class="redup">Ini biasa berlaku. Perkara yang boleh disemak, daripada 2 minggu lepas:</p><ul class="senarai">${dtr.map(([t, perlu, y]) => `<li><div class="isi"><b>${t}</b><small>${y}</small></div>${perlu ? '<span class="lencana">Semak</span>' : ''}</li>`).join('')}</ul></div>` : ''}
      <div class="baris jarak tajuk"><h2>Sasaran</h2><button class="teksbtn" data-a="bnSasaran">Ubah</button></div><div class="kad">${sasaran(s, p, kg)}</div>
      ${n ? `<div class="kad"><h3>Nisbah pinggang dan tinggi</h3><p><b>${no(n.n, 2)}</b>, ${n.tahap.toLowerCase()}</p><p class="redup">Panduan umum: pinggang kurang separuh tinggi, iaitu bawah ${n.bawah} cm untuk anda. Tidak sesuai semasa hamil.</p></div>` : ''}
      ${bul.length ? `<div class="kad"><h3>Bulan ini dan bulan lepas</h3><table><tr><th>Purata</th><th>Ini</th><th>Lepas</th><th>Beza</th></tr>${bul.map(x => `<tr><td>${x.nama}</td><td>${tb(x.ini, x.unit)}</td><td>${tb(x.lalu, x.unit)}</td><td>${x.ini && x.lalu ? `${x.ini - x.lalu > 0.04 ? '+' : ''}${no(x.ini - x.lalu)}` : '–'}</td></tr>`).join('')}</table></div>` : ''}
      <div class="baris jarak tajuk"><h2>Kemenangan bukan berat</h2><button class="teksbtn" data-a="bnMenang">Tambah</button></div>
      ${mn.length ? `<ul class="senarai kumptik">${mn.slice(0, 5).map(r => `<li><div class="isi"><b>${h(r.data.menang)}</b><small>${tarikhPapar(r.tarikh)}</small></div><button class="ikonbtn" data-a="padam" data-v="${r.id}" aria-label="Padam">✕</button></li>`).join('')}</ul>${mn.length > 5 ? `<p class="redup">${mn.length} kemenangan setakat ini.</p>` : ''}` : '<p class="kosong">Contoh: naik tangga tidak semput.</p>'}
      <div class="baris jarak tajuk"><h2>Saiz baju</h2><button class="teksbtn" data-a="bnBaju">Tambah</button></div>
      ${bj.length ? `<ul class="senarai kumptik">${bj.slice(0, 8).map(r => `<li><div class="isi"><b>${h(r.data.baju)}, saiz ${h(r.data.saiz)}</b><small>${N.RASA_BAJU[r.data.rasa] || ''}, ${tarikhPapar(r.tarikh)}</small></div><button class="ikonbtn" data-a="padam" data-v="${r.id}" aria-label="Padam">✕</button></li>`).join('')}</ul>` : '<p class="kosong">Belum ada rekod.</p>'}
      ${kump('Lain-lain', [{ a: 'bnIngat', i: 'jam', t: 'Peringatan timbang', n: p.timbangHari != null && p.timbangHari !== '' ? `Setiap ${N.HARI[p.timbangHari]}` : 'Pilih satu hari seminggu' }, { a: 'sub', v: 'kemajuan', i: 'graf', t: 'Graf', n: 'Berat, BMI, body fat dan ukuran' }])}`;
  }

  Object.assign(aksi, {
    bnSasaran() {
      const s = saya(), p = D.profil(s);
      helai('Sasaran badan', `<form data-f="bnSasaran"><div class="dua">${nombor('Sasaran berat (kg)', 'sasaranBerat', p.sasaranBerat, 'min="25" max="300" step="0.1"')}${nombor('Sasaran body fat (%)', 'sasaranLemak', p.sasaranLemak, 'min="5" max="60" step="0.1"')}</div>
        ${suis('Mod kekalkan berat', 'modKekal', p.modKekal)}${nombor('Berat untuk dikekalkan (kg)', 'beratKekal', p.beratKekal || K.beratKini(s), 'min="25" max="300" step="0.1"')}<p class="redup" style="margin-bottom:12px">Semasa mod ini hidup, sasaran kalori tidak lagi ditolak untuk turun berat.</p><p class="ralat"></p><button class="btn utama penuh">Simpan</button></form>`);
    },
    bnMenang: () => helai('Kemenangan bukan berat', `<form data-f="bnMenang">${medan('Apa yang berubah?', 'menang', '', 'required maxlength="100" list="bnContoh"')}<datalist id="bnContoh">${N.MENANG.map(x => `<option value="${x}">`).join('')}</datalist><div class="cip balut">${N.MENANG.map(x => `<button type="button" data-a="bnPilih" data-v="${x}">${x}</button>`).join('')}</div>${medan('Tarikh', 'tarikh', iso(), `type="date" max="${iso()}" required`)}<button class="btn utama penuh">Simpan</button></form>`),
    bnPilih: (v, d, el) => { el.closest('form').elements.menang.value = v; },
    bnBaju: () => helai('Saiz baju', `<form data-f="bnBaju">${medan('Pakaian', 'baju', '', 'required maxlength="40" placeholder="Contoh: seluar jeans"')}<div class="dua">${medan('Saiz', 'saiz', '', 'required maxlength="12" placeholder="Contoh: 34 atau L"')}${pilihan('Rasa', 'rasa', Object.entries(N.RASA_BAJU), 'ngam')}</div>${medan('Tarikh', 'tarikh', iso(), `type="date" max="${iso()}" required`)}<button class="btn utama penuh">Simpan</button></form>`),
    bnIngat: () => { helai('Peringatan timbang', '<div id="bnIng"></div>'); lukisIngat(); }
  });
  function lukisIngat() {
      const p = D.profil(saya()), ada = p.timbangHari != null && p.timbangHari !== '', masa = p.timbangMasa || '07:00';
      $('#bnIng').innerHTML = `<form data-f="bnIngat"><div class="dua">${pilihan('Hari', 'timbangHari', [['', 'Tiada'], ...N.HARI.map((x, i) => [i, x])], ada ? p.timbangHari : '')}${medan('Masa', 'timbangMasa', masa, 'type="time" required')}</div><p class="redup" style="margin-bottom:12px">Kad peringatan muncul di halaman Utama pada hari itu. Hari yang sama setiap minggu memberi bacaan yang lebih adil.</p><button class="btn utama penuh">Simpan</button></form>
        ${ada ? `<a class="btn penuh" style="display:block;text-align:center;text-decoration:none;color:inherit;margin-top:12px" target="_blank" rel="noopener" href="${h(N.pautanKalendar(p.timbangHari, masa))}">Tambah ke Google Calendar</a><p class="redup" style="margin-top:8px">Calendar boleh mengingatkan walaupun apps ditutup. Tekan Simpan di sana.</p>` : ''}`;
  }
  const tarikhSah = t => { if (!t || t > iso()) throw new Error('Tarikh belum sampai.'); };
  Object.assign(borang, {
    async bnSasaran(d) {
      const p = D.profil(saya()), had = { L: 6, P: 14 }[p.jantina] || 6;
      for (const k of ['sasaranBerat', d.modKekal ? 'beratKekal' : '']) if (d[k] && p.tinggi && K.bmi(d[k], p.tinggi) < 18.5) throw new Error(`Berat itu di bawah julat sihat. Untuk tinggi anda, pilih ${no(Math.ceil(18.5 * (p.tinggi / 100) ** 2 * 10) / 10)} kg atau lebih.`);
      if (d.sasaranLemak && d.sasaranLemak < had) throw new Error(`Body fat itu terlalu rendah. Pilih ${had}% atau lebih.`);
      if (d.modKekal && !d.beratKekal) throw new Error('Isi berat untuk dikekalkan.');
      await simpanProfil(d); siapSimpan();
    },
    async bnMenang(d) { tarikhSah(d.tarikh); await D.simpan({ jenis: 'BERAT', pemilik: saya(), tarikh: d.tarikh, data: { menang: d.menang.trim() } }); siapSimpan('Tahniah! Disimpan.'); },
    async bnBaju(d) { tarikhSah(d.tarikh); await D.simpan({ jenis: 'BERAT', pemilik: saya(), tarikh: d.tarikh, data: { baju: d.baju.trim(), saiz: d.saiz.trim(), rasa: d.rasa } }); siapSimpan(); },
    async bnIngat(d) { await simpanProfil({ timbangHari: d.timbangHari === '' ? null : +d.timbangHari, timbangMasa: d.timbangMasa }); lukis(); lukisIngat(); toast('Disimpan'); }
  });
  return { halaman, utama: () => N.perluTimbang(saya()) ? '<div class="kad baris"><div class="isi"><b>Hari timbang</b><p class="redup">Timbang pada waktu yang sama seperti biasa.</p></div><button class="btn biru kecil" data-a="beratBorang">Catat</button></div>' : '' };
}
