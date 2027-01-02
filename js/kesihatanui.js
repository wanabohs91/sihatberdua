// Halaman tekanan darah dan gula, serta ringkasan yang boleh disimpan sebagai PDF.
import * as D from './data.js';
import * as K from './kira.js';
import * as H from './kesihatan.js';
import * as G from './graf.js';

const { iso, no, tarikhPapar, tambahHari } = K;

export function pasang(alat, mkn) {
  const { aksi, borang, helai, h, saya, nama, cip, medan, nombor, pilihan, suis, toast, ubahT, $ } = alat, { isi } = mkn;
  let tab = 'tekanan', bila = '', had = 20;
  const jam = () => new Date().toTimeString().slice(0, 5);
  const teks = r => r.data.jenis === 'oksigen' ? `${r.data.spo2}% oksigen` : r.data.jenis === 'gula' ? `${no(r.data.mmol)} mmol/L` : `${r.data.sis}/${r.data.dia} mmHg`;

  const borangBaca = (j, r) => { const d = r?.data || {}; return `<form data-f="ksBaca" data-j="${j}" data-id="${r?.id || ''}">${j === 'gula'
    ? `<div class="dua">${nombor('Gula (mmol/L)', 'mmol', d.mmol, 'min="1" max="40" step="0.1" required')}${pilihan('Bila', 'bila', Object.entries(H.BILA), d.bila || 'puasa')}</div>`
    : j === 'oksigen' ? `<div class="dua">${nombor('Oksigen (%)', 'spo2', d.spo2, 'min="50" max="100" step="1" required')}${nombor('Nadi', 'nadi', d.nadi || null, 'min="25" max="250" step="1"')}</div>`
    : `<div class="tiga">${nombor('Atas', 'sis', d.sis, 'min="50" max="280" step="1" required')}${nombor('Bawah', 'dia', d.dia, 'min="30" max="180" step="1" required')}${nombor('Nadi', 'nadi', d.nadi || null, 'min="25" max="250" step="1"')}</div>`}
    <div class="dua">${medan('Tarikh', 'tarikh', r?.tarikh || iso(), `type="date" max="${iso()}" required`)}${medan('Masa', 'masa', r ? d.masa : jam(), 'type="time"')}</div>${medan('Nota (jika perlu)', 'nota', d.nota, 'maxlength="200"')}
    <p class="ralat"></p><button class="btn utama penuh">Simpan</button></form>${r ? `<button class="teksbtn bahaya" data-a="ksPadam" data-v="${r.id}">Padam bacaan</button>` : ''}`; };

  function lukisKs() {
    if (!$('#ksh')) return;
    const s = saya(), semua = H.bacaan(s, tab), ada = Object.entries(H.BILA).filter(([k]) => semua.some(r => r.data.bila === k)), b = ada.some(x => x[0] === bila) ? bila : ada[0]?.[0];
    const g = tab === 'gula' ? semua.filter(r => r.data.bila === b).slice(0, 60) : semua.slice(0, 60);
    const graf = g.length < 2 ? '' : tab === 'gula' ? G.garis({ tajuk: 'Gula dalam darah', titik: H.titik(g, 'mmol'), unit: 'mmol/L', kelas: s })
      : tab === 'oksigen' ? G.garis({ tajuk: 'Oksigen dalam darah', titik: H.titik(g, 'spo2'), unit: '%', kelas: s }) : G.garisDua({ tajuk: 'Tekanan darah', siri: [{ nama: 'Atas', titik: H.titik(g, 'sis') }, { nama: 'Bawah', titik: H.titik(g, 'dia') }], unit: 'mmHg', kelas: s });
    isi('ksh', `<div class="seg">${[['tekanan', 'Tekanan darah'], ['gula', 'Gula'], ['oksigen', 'Oksigen']].map(([k, n]) => `<button data-a="ksTab" data-v="${k}" aria-pressed="${tab === k}">${n}</button>`).join('')}</div>
      <div class="kad">${borangBaca(tab)}</div>
      ${graf ? `<div class="kad"><h3>${{ gula: 'Gula', oksigen: 'Oksigen' }[tab] || 'Tekanan darah'}</h3>${tab === 'gula' ? cip('ksBila', ada, b, 'balut') : ''}${graf}</div>` : tab === 'gula' && ada.length > 1 ? `<div class="kad">${cip('ksBila', ada, b, 'balut')}<p class="redup">Graf muncul selepas dua bacaan.</p></div>` : ''}
      <h2>Bacaan</h2><ul class="senarai">${semua.slice(0, had).map(r => `<li><button class="isi" data-a="ksUbah" data-v="${r.id}"><b>${teks(r)}</b><small>${tarikhPapar(r.tarikh)}${r.data.masa ? ', ' + h(r.data.masa) : ''}${r.data.bila ? '. ' + H.BILA[r.data.bila] : ''}${r.data.nadi ? `. Nadi ${r.data.nadi}` : ''}${r.data.nota ? '. ' + h(r.data.nota) : ''}</small></button></li>`).join('') || '<li class="kosong">Belum ada bacaan.</li>'}</ul>
      ${semua.length > had ? '<button class="btn penuh" data-a="ksLagi">Tunjuk lagi</button>' : ''}
      ${tab === 'oksigen' ? '<p class="redup" style="margin-top:14px">Duduk diam lima minit, tangan hangat, tanpa pewarna kuku. Tunggu angka stabil sebelum dicatat. Alat jari boleh tersasar beberapa peratus.</p>' : ''}<p class="redup" style="margin-top:14px">Apps hanya menyimpan bacaan, tidak menilainya. Tunjukkan kepada doktor untuk tafsiran. Jika sakit dada, sesak nafas, lemah sebelah badan atau pengsan, hubungi 999.</p>
      <button class="btn penuh" style="margin-top:12px" data-a="pdfBuka">Buat ringkasan PDF</button>`);
  }

  /* ---------- Ringkasan PDF ---------- */
  function laporan({ dari, hingga, pilih }) {
    const s = saya(), tp = t => tarikhPapar(t, { day: 'numeric', month: 'long', year: 'numeric' });
    const jadual = b => b.baris.length ? `<table>${b.kepala.length ? `<thead><tr>${b.kepala.map(x => `<th>${h(x)}</th>`).join('')}</tr></thead>` : ''}<tbody>${b.baris.map(r => `<tr>${r.map(x => `<td>${h(x)}</td>`).join('')}</tr>`).join('')}</tbody></table>` : '';
    const graf = (k, r) => !r || r.length < 2 ? '' : k === 'tekanan' ? G.garisDua({ tajuk: 'Tekanan darah', siri: [{ nama: 'Atas', titik: H.titik(r, 'sis') }, { nama: 'Bawah', titik: H.titik(r, 'dia') }], unit: 'mmHg', kelas: 'a' }) : k === 'berat' ? G.garis({ tajuk: 'Berat', titik: H.titik(r, 'kg'), unit: 'kg', kelas: 'a' }) : '';
    const x = H.BAHAGIAN.filter(([k]) => pilih.includes(k)).map(([k, n]) => [k, n, H.bahagian(k, s, dari, hingga)]), ada = ([, , b]) => b.ayat.length || b.baris.length, kosong = x.filter(y => !ada(y)).map(y => y[1]);
    return `<h1>Ringkasan kesihatan</h1><p><b>${h(nama(s))}</b><br>${tp(dari)} hingga ${tp(hingga)}</p>${x.filter(ada).map(([k, n, b]) => `<section><h2>${n}</h2>${b.ayat.map(y => `<p>${h(y)}</p>`).join('')}${graf(k, b.rekod)}${jadual(b)}</section>`).join('')}${kosong.length ? `<p class="kaki">Tiada rekod: ${kosong.join(', ')}.</p>` : ''}
      <p class="kaki">Dijana oleh SihatBerdua pada ${tp(iso())}. Data direkod sendiri dan bukan diagnosis.</p>`;
  }
  const kertas = () => { let e = $('#cetak'); if (!e) { e = document.createElement('div'); e.id = 'cetak'; document.body.append(e); } return e; };
  const buangKertas = () => $('#cetak')?.remove();

  Object.assign(aksi, {
    ksBuka: () => { had = 20; helai('Tekanan darah, gula dan oksigen', '<div id="ksh"></div>'); lukisKs(); },
    ksTab: v => { tab = v; had = 20; lukisKs(); }, ksBila: v => { bila = v; lukisKs(); }, ksLagi: () => { had += 40; lukisKs(); },
    ksUbah: v => { const r = D.rekod.get(v); helai('Ubah bacaan', borangBaca(r.data.jenis, r)); },
    async ksPadam(v) { if (!confirm('Padam bacaan ini?')) return; await D.padam(v); aksi.tutup(); lukisKs(); toast('Dipadam'); },
    pdfBuka: () => {
      const pilih = D.meta.tetapan.pdf || H.LALAI;
      helai('Ringkasan PDF', `<form data-f="pdf"><div class="dua">${medan('Dari', 'dari', tambahHari(iso(), -89), `type="date" max="${iso()}" required`)}${medan('Hingga', 'hingga', iso(), `type="date" max="${iso()}" required`)}</div>
        <h2>Apa yang dimasukkan</h2>${H.BAHAGIAN.map(([k, n]) => suis(n, 'p_' + k, pilih.includes(k))).join('')}<p class="redup" style="margin:12px 0">Rekod anda sahaja. PDF tidak dikunci, jadi hantar kepada orang yang dipercayai sahaja.</p><p class="ralat"></p><button class="btn utama penuh">Lihat ringkasan</button></form>`);
    },
    pdfCetak: () => { kertas().innerHTML = $('.helai .laporan').innerHTML; const t = document.title; document.title = `Ringkasan-Kesihatan-${iso()}`; window.print(); setTimeout(() => { document.title = t; }, 1500); }
  });
  Object.assign(borang, {
    async ksBaca(d, f) { const j = f.dataset.j, id = f.dataset.id; if (d.tarikh > iso()) throw new Error('Tarikh belum sampai.'); await H.simpan(saya(), j, d, id); if (j === 'gula') bila = d.bila; if (id) aksi.tutup(); lukisKs(); toast('Disimpan'); },
    async pdf(d) {
      const pilih = H.BAHAGIAN.map(x => x[0]).filter(k => d['p_' + k]);
      if (!pilih.length) throw new Error('Pilih sekurang-kurangnya satu.');
      if (d.dari > d.hingga) throw new Error('Tarikh "dari" mesti sebelum "hingga".');
      ubahT('pdf', pilih);
      helai('Ringkasan', `<button class="btn utama penuh" data-a="pdfCetak">Simpan sebagai PDF</button><p class="redup" style="margin:10px 0 16px">Pada skrin cetak, pilih "Simpan sebagai PDF". Di iPhone, tekan Kongsi kemudian Simpan ke Fail.</p><div class="laporan">${laporan({ ...d, pilih })}</div>`, { bilaTutup: buangKertas });
    }
  });
  
}
