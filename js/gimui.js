// Paparan rancangan gim, kira berat maksimum dan ujian tindak balas.
import * as G from './gim.js';
import { no, tarikhPapar } from './kira.js';
import { bip, hidupkanBunyi } from './pemasa.js';

export function pasang(alat) {
  const { aksi, borang, helai, h, saya, dia, nama, nombor, toast, lukis, $ } = alat;
  const nota = () => { const n = Object.keys(G.siap(saya())).length; return n ? `${n} daripada ${G.JUM} sesi siap` : 'Tiga hari seminggu, seluruh badan'; };

  /* ---------- Gim ---------- */
  function papar() {
    const e = $('#gmh'); if (!e) return; const s = saya(), a = G.siap(s), n = G.seterusnya(s), bil = Object.keys(a).length;
    let x = ''; for (let m = 1; m <= 12; m++) { const f = G.hari(m * 3 - 2).fasa; if (m === 1 || f !== G.hari(m * 3 - 5).fasa) x += `<p class="label" style="grid-column:1/-1;margin:10px 0 0">${f}</p>`; for (let k = 1; k <= 3; k++) { const i = (m - 1) * 3 + k; x += `<button data-a="gmHari" data-v="${i}" aria-pressed="${!!a[i]}" aria-label="Minggu ${m} hari ${'ABC'[k - 1]}, ${a[i] ? 'sudah buat' : 'belum buat'}">Minggu ${m}<b>${'ABC'[k - 1]}</b></button>`; } }
    e.innerHTML = `<p class="redup">Tiga sesi seminggu dengan sehari rehat di antaranya. Kira-kira 50 minit setiap sesi.</p><p><b style="font-size:1.4rem">${bil}</b> daripada ${G.JUM} siap</p><div class="takat"><i style="width:${bil / G.JUM * 100}%"></i></div>${n ? `<button class="btn utama penuh" style="margin:12px 0" data-a="gmHari" data-v="${n}">${bil ? 'Sambung' : 'Mula'} minggu ${Math.ceil(n / 3)} hari ${'ABC'[(n - 1) % 3]}</button>` : '<div class="kad" style="margin:12px 0"><h3>Tahniah, 12 minggu siap</h3></div>'}
      <div class="hari30" style="grid-template-columns:repeat(3,minmax(0,1fr))">${x}</div>${bil ? '<button class="teksbtn bahaya" style="margin-top:14px" data-a="gmSemula">Set semula semua sesi</button>' : ''}
      <p class="redup" style="margin-top:14px">Baru mula, sedang hamil atau ada penyakit jantung, darah tinggi atau sakit belakang: tanya doktor dahulu. Minta jurulatih gim tunjukkan gaya squat, bench press dan deadlift.</p>`;
  }
  function sesi(v) {
    const n = +v, s = saya(), x = G.hari(n), w = G.kg(s), ada = G.siap(s)[n];
    helai(`Minggu ${x.minggu} hari ${x.huruf}`, `<h2 style="margin-top:0">${x.fasa}</h2><p>${x.panduan}</p><p class="redup">Panaskan badan 5 minit dahulu. Isi berat yang diangkat supaya minggu depan senang.</p>
      <form data-f="gmSesi" data-n="${n}">${x.angkat.map(y => `<div class="kad"><h3>${y.nama}</h3><p><b>${y.set} set, ${y.ulang}${y.tanpaKg ? '' : ' kali'}</b>. Rehat ${y.rehat}.</p><p class="redup">${y.cara}</p><p class="redup">Ganti: ${y.ganti}.</p>${y.tanpaKg ? '' : nombor(`Berat (kg)${w[y.id] && x.ringan ? `, cadangan ${no(G.bundar(w[y.id] * .6))}` : ''}`, y.id, x.ringan ? null : w[y.id], 'min="0" max="500" step="0.5"')}</div>`).join('')}
      ${nombor('Berapa minit tadi?', 'minit', 50, 'min="5" max="240" step="1" required')}<p class="ralat"></p><button class="btn utama penuh">${ada ? 'Kemas kini sesi' : 'Simpan, sudah buat'}</button></form>${ada ? `<button class="btn penuh" style="margin-top:10px" data-a="gmBatal" data-v="${n}">Set semula kepada belum buat</button>` : ''}
      <p class="redup" style="margin-top:12px">Jika semua set siap dengan kemas, minggu depan tambah 2.5 kg untuk badan atas atau 5 kg untuk kaki.</p>`);
  }

  /* ---------- Tindak balas ---------- */
  let ms = [], jam = null, mula = 0, tahap = 'sedia';
  const nyata = (k, t, n) => { const e = $('#gmr'); if (!e) return; tahap = k; e.className = `reaksi ${k}`; e.innerHTML = `${t}<small>${n}</small>`; };
  const tunggu = () => { nyata('merah', 'Tunggu hijau', `Cubaan ${ms.length + 1} daripada ${G.CUBA}`); jam = setTimeout(() => { if (!$('#gmr')) return; nyata('hijau', 'TEKAN', ''); mula = performance.now(); }, 1500 + Math.random() * 2800); };
  async function tekan() {
    if (tahap === 'merah') { clearTimeout(jam); return nyata('sedia', 'Terlalu awal', 'Tekan untuk cuba semula'); }
    if (tahap !== 'hijau') { hidupkanBunyi(); if (ms.length >= G.CUBA) ms = []; return tunggu(); }
    const t = Math.round(performance.now() - mula);
    if (t < 100) return nyata('sedia', 'Terlalu awal', 'Tekan untuk cuba semula');
    ms.push(t); bip(true);
    if (ms.length < G.CUBA) return nyata('sedia', `${t} ms`, 'Tekan untuk cubaan seterusnya');
    const lama = G.terbaik(saya()); await G.simpanReaksi(saya(), ms); const p = G.reaksi(saya())[0].data.ms;
    nyata('sedia', `Purata ${p} ms`, lama && p < lama ? 'Rekod baru. Tekan untuk main lagi' : 'Tekan untuk main lagi'); senaraiR(); lukis();
  }
  function senaraiR() {
    const e = $('#gmrs'); if (!e) return; const s = saya(), a = G.reaksi(s), d = G.terbaik(dia());
    e.innerHTML = `${a.length || d ? `<div class="kad"><p class="baris jarak"><span>Terbaik saya</span><b>${a.length ? `${G.terbaik(s)} ms` : 'Belum ada'}</b></p><p class="baris jarak"><span>${h(nama(dia()))}</span><b>${d ? `${d} ms` : 'Belum ada'}</b></p></div>` : ''}${a.length ? `<h2>Rekod</h2><ul class="senarai">${a.slice(0, 10).map(r => `<li><span class="isi"><b>${r.data.ms} ms</b><small>${tarikhPapar(r.tarikh)}, paling laju ${r.data.laju} ms</small></span></li>`).join('')}</ul>` : ''}<p class="redup">Skrin telefon menambah sedikit masa, jadi banding dengan telefon yang sama sahaja.</p>`;
  }

  Object.assign(aksi, {
    gmBuka: () => { helai('Gim 12 minggu', '<div id="gmh"></div>'); papar(); }, gmHari: sesi,
    async gmBatal(v) { await G.batal(saya(), +v); aksi.tutup(); papar(); lukis(); toast('Ditanda belum buat'); },
    async gmSemula() { if (!confirm('Mula pusingan baru? Berat terakhir dan rekod senaman kekal.')) return; await G.semula(saya()); papar(); lukis(); },
    gmRm: () => helai('Berat maksimum', `<p class="redup">Isi berat dan bilangan ulangan yang boleh dibuat dengan kemas. Tidak perlu cuba angkat paling berat.</p><form data-f="gmRm"><div class="dua">${nombor('Berat (kg)', 'kg', null, 'min="1" max="600" step="0.5" required')}${nombor('Ulangan', 'ulang', null, 'min="1" max="10" step="1" required')}</div><p class="ralat"></p><button class="btn utama penuh">Kira</button></form><div id="gmrm" aria-live="polite"></div>`),
    gmReaksi: () => { ms = []; clearTimeout(jam); helai('Ujian tindak balas', '<p class="redup">Tekan secepat mungkin apabila kotak bertukar hijau. Lima cubaan.</p><button type="button" id="gmr" class="reaksi sedia">Tekan untuk mula<small>Lima cubaan</small></button><div id="gmrs" style="margin-top:14px"></div>', { bilaTutup: () => clearTimeout(jam) }); tahap = 'sedia'; const e = $('#gmr'); e.addEventListener('pointerdown', tekan); e.addEventListener('keydown', x => { if ((x.key === ' ' || x.key === 'Enter') && !x.repeat) { x.preventDefault(); tekan(); } }); senaraiR(); }
  });
  Object.assign(borang, {
    async gmSesi(d, f) { const { minit, ...w } = d, x = {}; for (const k in w) if (w[k] !== '') x[k] = +w[k]; await G.simpanSesi(saya(), +f.dataset.n, x, +minit); aksi.tutup(); papar(); lukis(); toast('Sesi gim disimpan'); },
    gmRm(d) { const m = G.rm(+d.kg, +d.ulang); $('#gmrm').innerHTML = `<div class="kad" style="margin-top:14px"><h3>Anggaran maksimum</h3><p><b style="font-size:1.6rem">${no(m)} kg</b></p></div><table class="jadualgm">${G.PERATUS.map(([p, u]) => `<tr><td>${p}%</td><td><b>${no(G.bundar(m * p / 100))} kg</b></td><td>${u} ulangan</td></tr>`).join('')}</table><p class="redup" style="margin-top:10px">Purata dua formula biasa, Epley dan Brzycki. Semakin banyak ulangan, semakin kurang tepat. Jangan cuba berat maksimum tanpa orang jaga.</p>`; }
  });
  return { nota, notaReaksi: () => { const t = G.terbaik(saya()); return t ? `Terbaik ${t} ms` : 'Secepat mana anda menekan?'; } };
}
