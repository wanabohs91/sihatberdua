// Halaman Puasa: Ramadan, ganti, sunat (termasuk enam Syawal) dan waktu solat. Pembantu paparan diterima daripada app.js.
import * as D from './data.js';
import * as K from './kira.js';
import * as R from './ramadan.js';
import { ZON } from './zon.js';
import { cadangSunat, bilSunat } from './tabiat.js';

const { iso, no, tarikhPapar } = K;
export const jam = t => new Date(t * 1000).toLocaleTimeString('en-MY', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kuala_Lumpur' }).toUpperCase();
export const baki = t => { const s = Math.max(0, Math.round(t - Date.now() / 1000)); return `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };
const BULAN = '<svg class="bulan" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z" fill="#fde68a"/></svg>';
export const namaZon = k => { const z = ZON.find(x => x[0] === k); return z ? `${z[2].split(',')[0]}, ${z[1]}` : ''; };

export function pasang({ aksi, borang, helai, h, saya, cip, medan, nombor, pilihan, suis, lukis, siapSimpan, toast, ubahT, $ }) {
  let anjak = 0, tab = '', tambah = null;
  const detik = x => `<b class="detik" data-detik="${x.masa}">${baki(x.masa)}</b>`;
  const tajukHari = hari => { const j = R.julat(hari); return j && hari >= j.mula && hari <= j.tamat ? `Ramadan hari ke-${K.bezaHari(j.mula, hari) + 1}` : 'Percubaan Mod Ramadan'; };
  const status = (t, v) => cip('rStatus', [['puasa', 'Puasa'], ['tak', 'Tak puasa hari ini']], v).replaceAll('data-a="rStatus"', `data-a="rStatus" data-t="${t}"`);

  /* ---------- Halaman Utama ---------- */
  function utama() {
    const hari = iso(), m = R.mod(hari), j = R.julat(hari), s = saya();
    if (m === 'ramadan') {
      const w = R.waktu(hari), x = R.seterusnya();
      return `<section class="hero ramadan">${BULAN}<h2>${tajukHari(hari)}</h2>
        ${x ? `<p>${x.nama} lagi</p>${detik(x)}<p>Imsak ${jam(w.imsak)}, berbuka ${jam(w.maghrib)}. ${h(namaZon(R.tetapan().zon))}</p>`
          : `<p>${R.tetapan().zon ? 'Waktu solat belum ada. Apps akan cuba lagi sendiri bila ada internet.' : 'Pilih zon untuk melihat waktu imsak dan berbuka.'}</p>`}
        <div class="baris"><button class="btn kuning" data-a="${R.tetapan().zon ? 'rJejak' : 'rTetapan'}">${R.tetapan().zon ? 'Jejak hari ini' : 'Pilih zon'}</button></div></section>`;
    }
    if (m === 'syawal') {
      const g = R.ganti(s), n = R.enam(s, j);
      return `<div class="kad baris"><div class="isi"><b>Mod Syawal</b><p class="redup">Puasa enam ${Math.min(6, n)} / 6${g.baki ? `. Perlu ganti ${g.baki} hari` : ''}</p></div><button class="btn kecil" data-a="rJejak">Buka</button></div>`;
    }
    const lagi = j && !R.tetapan().mati ? K.bezaHari(hari, j.mula) : 999;
    if (lagi > 30) return '';
    const g = R.ganti(s).baki;
    return `<div class="kad baris"><div class="isi"><b>Ramadan ${j.disahkan ? '' : 'dijangka '}${lagi} hari lagi</b><p class="redup">${g ? `Perlu ganti ${g} hari sebelum itu.` : tarikhPapar(j.mula, { weekday: 'long', day: 'numeric', month: 'long' })}</p></div><button class="btn kecil" data-a="rJejak">Buka</button></div>`;
  }

  /* ---------- Bahagian Ramadan ---------- */
  const airKad = () => {
    const t = R.tarikhMalam(), n = R.jejak(saya(), t).air || 0;
    let k = 0;
    return `<div class="kad"><div class="baris jarak"><h3>Air dari berbuka hingga sahur</h3><b style="white-space:nowrap">${n} / ${R.SASAR_AIR} gelas</b></div>
      <div class="gelas" aria-hidden="true">${Array.from({ length: R.SASAR_AIR }, (_, i) => `<i class="${i < n ? 'penuh' : ''}"></i>`).join('')}</div>
      <p class="redup">${R.AIR.map(([nm, g]) => { k += g; return `${nm} ${g}${n >= k ? ' ✓' : ''}`; }).join(', ')}. Sasaran umum; ikut nasihat doktor jika had air anda berbeza.</p>
      <div class="baris" style="margin-top:8px"><button class="btn kecil" data-a="rAir" data-v="-1" ${n ? '' : 'disabled'}>Kurang</button><button class="btn biru kecil" data-a="rAir" data-v="1">Tambah segelas</button></div></div>`;
  };
  function hidangan() {
    const k = K.sasaranKalori(saya()), hari = iso();
    return `<h2>Cadangan makan</h2>${Object.entries(R.HIDANG).map(([kunci, x]) => `<div class="kad"><div class="baris jarak"><h3>${x.tajuk}</h3>${k ? `<span class="redup">sekitar ${no(Math.round(k.sasaran * { sahur: .35, buka: .5, moreh: .15 }[kunci] / 10) * 10)} kcal</span>` : ''}</div>
        <ul class="idea">${R.cadang(kunci, hari, anjak).map(p => `<li>${h(p)}</li>`).join('')}</ul><p class="redup">${x.petua}</p></div>`).join('')}
      <button class="btn penuh" style="margin-bottom:12px" data-a="rTukar">Tukar cadangan</button>
      ${k ? '<p class="redup" style="margin-bottom:12px">Sasaran kalori sama seperti biasa dan tidak diturunkan lagi kerana puasa.</p>' : ''}`;
  }

  /* ---------- Senaman ---------- */
  function senaman() {
    if (R.mod() !== 'ramadan') return '';
    const w = R.waktu(iso());
    return `<div class="kad"><h3>Senaman bulan puasa</h3><p class="redup">Tekan masa yang sesuai. Auto akan pilih senaman ringan.</p><ul class="senarai">${Object.entries(R.SLOT).map(([k, x]) => `<li><button class="isi" data-a="rSlot" data-v="${k}"><b>${x.nama}${w ? `, ${x.bila(w).map(jam).join(' hingga ')}` : ''}</b><small>${x.minit} minit. ${x.nota}</small></button></li>`).join('')}</ul></div>`;
  }

  /* ---------- Halaman Puasa ---------- */
  const tabLalai = () => ({ ramadan: 'ramadan', syawal: 'sunat' })[R.mod()] || (R.ganti(saya()).baki ? 'ganti' : 'sunat');
  function ramadan() {
    const s = saya(), hari = iso(), j = R.julat(hari), g = R.ganti(s);
    if (R.mod(hari) !== 'ramadan') {
      const akan = R.semuaJulat().find(k => k.mula > hari);
      return `<div class="kad">${akan ? `<h3>${K.bezaHari(hari, akan.mula)} hari lagi</h3><p>${akan.disahkan ? '' : 'Dijangka '}${tarikhPapar(akan.mula, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</p>` : '<h3>Ramadan</h3>'}<p class="redup" style="margin-top:6px">${R.tetapan().mati ? 'Mod Ramadan dimatikan di Tetapan.' : 'Bahagian ini hidup sendiri pada bulan Ramadan: jejak puasa, terawih, tadarus, air dan cadangan sahur, berbuka dan moreh.'}</p><button class="btn penuh" style="margin-top:12px" data-a="rCuba">Cuba lihat hari ini</button></div>`;
    }
    const d = R.jejak(s, hari), dm = R.jejak(s, R.tarikhMalam()), r = j ? R.ringkasan(s, j) : null, n = j ? K.bezaHari(j.mula, j.tamat) + 1 : 0;
    let x = `<div class="kad"><h3>${tajukHari(hari)}</h3>${status(hari, d.status)}<label class="suis"><input type="checkbox" data-c="rSahur" ${d.sahur ? 'checked' : ''}>Sudah sahur</label></div>
        <div class="kad"><h3>Terawih malam ini</h3>${cip('rTerawih', [['0', 'Belum'], ['8', '8 rakaat'], ['20', '20 rakaat']], String(dm.terawih || 0))}
          <div class="baris jarak"><h3>Tadarus</h3><span><b>${dm.tadarus || 0}</b> muka surat</span></div><div class="baris" style="margin-top:8px">${[-1, 1, 5].map(v => `<button class="btn kecil" data-a="rTadarus" data-v="${v}" ${v < 0 && !dm.tadarus ? 'disabled' : ''}>${v > 0 ? '+' : '−'}${Math.abs(v)}</button>`).join('')}</div>
          ${r && hari >= j.mula ? `<p class="redup" style="margin-top:8px">Jumlah ${r.tadarus} daripada ${R.MUKA_QURAN} muka surat.</p>` : ''}</div>${airKad()}`;
    if (j && hari >= j.mula) x += `<div class="angka"><div><b>${r.puasa}</b><span>hari puasa</span></div><div><b>${r.tak}</b><span>tak puasa</span></div><div><b>${r.terawih}</b><span>malam terawih</span></div><div><b>${g.baki}</b><span>perlu ganti</span></div></div>
        <div class="kad"><h3>${n} hari</h3><div class="hari30" style="margin-top:10px">${Array.from({ length: n }, (_, i) => { const t = K.tambahHari(j.mula, i), v = R.jejak(s, t).status; return `<button data-a="rHari" data-v="${t}" class="${v || ''}" ${t > hari ? 'disabled' : ''} aria-label="Hari ${i + 1}, ${v === 'puasa' ? 'puasa' : v === 'tak' ? 'tak puasa' : 'belum diisi'}">${i + 1}<b>${v === 'puasa' ? '✓' : v === 'tak' ? '–' : ' '}</b></button>`; }).join('')}</div><p class="redup" style="margin-top:8px">Tekan hari lepas untuk mengisi atau membetulkan.</p></div>`;
    return x + hidangan() + (D.meta.tetapan.cubaRamadan === hari ? '<button class="teksbtn" data-a="rCuba">Tamatkan percubaan</button>' : '');
  }
  function ganti() {
    const s = saya(), hari = iso(), g = R.ganti(s), sudah = R.ada('ganti', s, hari), sebab = R.halangan(hari), akan = R.semuaJulat().find(k => k.mula > hari);
    return `<div class="kad"><p style="font-size:2.2rem;font-weight:800;line-height:1.1">${g.baki}</p><p>hari lagi perlu diganti</p>${g.baki && akan ? `<p class="redup">Ramadan seterusnya ${K.bezaHari(hari, akan.mula)} hari lagi.</p>` : ''}
        <button class="btn ${sudah ? '' : 'biru'} penuh" style="margin-top:12px" data-a="rTogol" data-v="ganti" ${!sudah && (sebab || !g.baki) ? 'disabled' : ''}>${sudah ? 'Batal tanda hari ini' : 'Saya puasa ganti hari ini'}</button>${sebab ? `<p class="redup" style="margin-top:8px">${sebab}</p>` : ''}</div>
      <div class="angka" style="grid-template-columns:repeat(3,1fr)"><div><b>${g.lama}</b><span>baki lama</span></div><div><b>${g.tak}</b><span>tak puasa direkod</span></div><div><b>${g.siap}</b><span>sudah ganti</span></div></div>
      ${tambah?.qada?.(s) || ''}<p class="redup">Isi baki lama di Tetapan, Puasa dan waktu solat.</p>`;
  }
  function sunat() {
    const s = saya(), hari = iso(), sebab = R.halangan(hari), sudah = R.ada('sunat', s, hari), g = R.ganti(s).baki, akan = cadangSunat(s).slice(0, 6), j = R.julat(hari); let x = '';
    if (R.mod(hari) === 'syawal') {
      const n = R.enam(s, j), ada = R.ada('syawal', s, hari);
      x = `<div class="kad"><div class="baris jarak"><h3>Puasa enam Syawal</h3><b>${Math.min(6, n)} / 6 hari</b></div><p class="redup">${sebab || `Hari ke-${K.bezaHari(j.tamat, hari)} Syawal.`}</p><button class="btn ${ada ? '' : 'biru'} penuh" style="margin-top:10px" data-a="rTogol" data-v="syawal" ${sebab && !ada ? 'disabled' : ''}>${ada ? 'Batal tanda hari ini' : 'Saya puasa enam hari ini'}</button></div>`;
    }
    return x + `<div class="kad"><div class="baris jarak"><h3>Puasa sunat</h3><b>${bilSunat(s)} hari tahun ini</b></div>${g ? `<p class="redup">Masih ada ${g} hari puasa ganti. Boleh dahulukan yang itu.</p>` : ''}${sebab ? `<p class="redup">${sebab}</p>` : ''}<button class="btn ${sudah || x ? '' : 'biru'} penuh" style="margin-top:10px" data-a="rSunat" data-v="${hari}" ${sebab && !sudah ? 'disabled' : ''}>${sudah ? 'Batal tanda hari ini' : 'Saya puasa sunat hari ini'}</button></div>
      <h2>Hari yang digalakkan</h2><ul class="senarai kumptik">${akan.map(d => `<li><button class="tik" role="checkbox" aria-checked="${d.ada}" aria-label="Puasa ${tarikhPapar(d.t)}" data-a="rSunat" data-v="${d.t}"></button><div class="isi"><b>${tarikhPapar(d.t, { weekday: 'long', day: 'numeric', month: 'short' })}</b>${d.sebab.includes('putih') ? '<small>Hari putih</small>' : ''}</div></li>`).join('') || '<li class="kosong">Tiada cadangan dalam dua minggu ini.</li>'}</ul>${R.tetapan().zon ? '' : '<p class="redup">Pilih zon di bahagian Waktu untuk melihat hari putih.</p>'}`;
  }
  function waktu() {
    const w = R.waktu(iso()), zon = R.tetapan().zon;
    return `<div class="kad"><h3>Waktu solat hari ini</h3>${zon ? `<p class="redup">${h(namaZon(zon))}</p>` : ''}${w ? `<table style="margin-top:6px">${R.SOLAT.map(([k, n]) => `<tr><th>${n}</th><td style="text-align:right">${jam(w[k])}</td></tr>`).join('')}</table><p class="redup" style="margin-top:8px">Sumber: e-Solat JAKIM. Ikut azan tempat anda jika berbeza.</p>` : zon ? '<p class="kosong">Waktu solat belum ada. Apps akan cuba lagi sendiri bila ada internet.</p>' : '<p class="kosong">Pilih zon tempat tinggal dahulu.</p><button class="btn biru penuh" data-a="rTetapan">Pilih zon</button>'}</div>`;
  }
  function halaman() {
    const kini = tab || tabLalai(), lagi = kini === 'ramadan' ? tambah?.persediaan() || '' : kini === 'ganti' ? tambah?.nazar() || '' : kini === 'waktu' ? '<button class="btn penuh" data-a="ibBuka">Buka Ibadah: solat, al-Quran, zikir, doa</button>' : '';
    return `<div class="seg">${[['ramadan', 'Ramadan'], ['ganti', 'Ganti'], ['sunat', 'Sunat'], ['waktu', 'Waktu']].map(([v, t]) => `<button data-a="rTab" data-v="${v}" aria-pressed="${v === kini}">${t}</button>`).join('')}</div>${{ ramadan, ganti, sunat, waktu }[kini]()}${lagi}`;
  }

  const kekal = () => lukis(), hariMalam = fn => { const s = saya(), t = R.tarikhMalam(); return R.simpanJejak(s, t, fn(R.jejak(s, t))).then(kekal); };

  Object.assign(aksi, {
    rJejak: () => { tab = ''; aksi.hal('puasa'); },
    rTab: v => { tab = v; lukis(); },
    rSunat: v => R.togol('sunat', saya(), v).then(kekal),
    rStatus: (v, d) => R.simpanJejak(saya(), d.t, { status: R.jejak(saya(), d.t).status === v ? '' : v }).then(kekal),
    rTerawih: v => hariMalam(() => ({ terawih: +v })),
    rTadarus: v => hariMalam(d => ({ tadarus: Math.max(0, (d.tadarus || 0) + +v) })),
    rAir: v => hariMalam(d => ({ air: Math.min(20, Math.max(0, (d.air || 0) + +v)) })),
    rTukar: () => { anjak++; lukis(); },
    rTogol: v => R.togol(v, saya(), iso()).then(kekal),
    rSlot: v => { ubahT('slotRamadan', v); aksi.auto(R.SLOT[v].minit); },
    rCuba: () => { const buka = D.meta.tetapan.cubaRamadan !== iso(); ubahT('cubaRamadan', buka ? iso() : ''); tab = buka ? 'ramadan' : ''; siapSimpan(buka ? 'Mod Ramadan hidup untuk hari ini' : 'Percubaan ditamatkan'); },
    rHari(v) {
      const d = R.jejak(saya(), v), j = R.julat(v);
      helai(`Hari ke-${K.bezaHari(j.mula, v) + 1}`, `<p class="redup" style="margin-bottom:12px">${tarikhPapar(v, { weekday: 'long', day: 'numeric', month: 'long' })}</p><form data-f="rHari" data-t="${v}">${pilihan('Puasa', 'status', [['', 'Belum diisi'], ['puasa', 'Puasa'], ['tak', 'Tak puasa']], d.status || '')}
        ${pilihan('Terawih', 'terawih', [[0, 'Tidak'], [8, '8 rakaat'], [20, '20 rakaat']], d.terawih || 0)}${nombor('Tadarus (muka surat)', 'tadarus', d.tadarus || 0, 'min="0" max="604" step="1"')}${suis('Sahur', 'sahur', d.sahur)}<button class="btn utama penuh">Simpan</button></form>`);
    },
    rTetapan() {
      const t = R.tetapan(), j = R.julat();
      helai('Puasa dan waktu solat', `<form data-f="rTetapan">${pilihan('Zon waktu solat', 'zon', [['', 'Pilih zon'], ...ZON.map(([k, n, d]) => [k, `${n}: ${d}`])], t.zon || '')}
        ${j ? `<div class="dua">${medan('Hari pertama puasa', 'mula', j.mula, 'type="date" required')}${medan('Hari terakhir puasa', 'tamat', j.tamat, 'type="date" required')}</div><p class="redup" style="margin-bottom:12px">${j.disahkan ? 'Tarikh ini telah anda simpan.' : 'Tarikh ini jangkaan. Betulkan selepas pengumuman rasmi.'}</p>` : ''}
        ${suis('Hidupkan sendiri pada bulan Ramadan', 'auto', !t.mati)}<p class="redup" style="margin-bottom:12px">Zon, tarikh dan mod dikongsi dengan pasangan.</p>${nombor('Baki lama puasa ganti saya (hari)', 'baki', R.ganti(saya()).lama, 'min="0" max="999" step="1" required')}<p class="ralat"></p><button class="btn utama penuh">Simpan</button></form>`);
    }
  });
  Object.assign(borang, {
    async rTetapan(d) {
      if (!ZON.some(z => z[0] === d.zon)) throw new Error('Pilih zon dahulu.');
      const x = { zon: d.zon, mati: !d.auto }, j = R.julat();
      if (j && (d.mula !== j.mula || d.tamat !== j.tamat)) {
        const n = K.bezaHari(d.mula, d.tamat) + 1;
        if (n !== 29 && n !== 30) throw new Error('Ramadan mesti 29 atau 30 hari. Semak tarikh.');
        if (Math.abs(K.bezaHari(j.mula, d.mula)) > 5) throw new Error('Tarikh mula terlalu jauh daripada jangkaan.');
        x.tarikh = { ...(R.tetapan().tarikh || {}), [j.tahun]: { mula: d.mula, tamat: d.tamat } };
      }
      await R.simpanTetapan(x);
      if ((d.baki || 0) !== R.ganti(saya()).lama) await R.simpanBaki(saya(), d.baki || 0);
      siapSimpan();
      aksi.segarCuaca?.();
      if (await R.muatWaktu()) lukis(); else if (!R.waktu(iso())) toast('Waktu solat belum dapat dimuat turun. Cuba lagi bila ada internet.');
    },
    async rHari(d, f) {
      await R.simpanJejak(saya(), f.dataset.t, { status: d.status, terawih: +d.terawih, tadarus: d.tadarus || 0, sahur: d.sahur });
      aksi.tutup();
      kekal();
    }
  });
  document.addEventListener('change', e => { if (e.target.dataset.c === 'rSahur') R.simpanJejak(saya(), iso(), { sahur: e.target.checked }); });
  setInterval(() => document.querySelectorAll('[data-detik]').forEach(el => {
    if (+el.dataset.detik * 1000 <= Date.now()) lukis(); else el.textContent = baki(+el.dataset.detik);
  }), 1000);
  return { utama, halaman, senaman, sambung: x => { tambah = x; }, segar: () => R.muatWaktu().then(a => { if (a) lukis(); }) };
}
