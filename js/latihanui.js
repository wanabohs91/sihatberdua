// Paparan program latihan, larian, regangan, ujian, acara, medal dan cuaca.
import * as D from './data.js';
import * as K from './kira.js';
import * as L from './latihan.js';

const { iso, no, tarikhPapar, minSaat } = K;

import { kump } from './susun.js';
import { bandar, ZON_BANDAR } from './muka.js';
import * as R from './ramadan.js';

export function pasang(alat, mkn, senam) {
  const { aksi, borang, helai, h, saya, cip, nombor, pilihan, lukis, toast, ubahT, $ } = alat, { isi } = mkn, T = () => D.meta.tetapan;
  const semua = () => { lukisProgram(); lukisAcara(); lukis(); };
  const masa = m => m >= 60 ? `${Math.floor(m / 60)} jam ${Math.round(m % 60)} minit` : minSaat(m);
  const AMARAN = '<p class="redup">Berhenti jika sakit dada, pening atau sesak nafas luar biasa. Jika ada penyakit, hamil atau lama tidak bersenam, tanya doktor dahulu.</p>';

  /* ---------- Program ---------- */
  function lukisProgram() {
    const el = $('#prg');
    if (!el) return;
    const k = el.dataset.k, p = L.PROGRAM[k], d = L.program(saya(), k), n = d && L.sesiSeterusnya(saya(), k), jum = L.jumlahSesi(k);
    isi('prg', `<p>${p.ringkas}.</p>${p.lari ? '<p class="redup">Setiap sesi termasuk 5 minit jalan pada awal dan akhir. Selang sekurang-kurangnya sehari antara sesi. Ulang minggu yang terasa berat.</p>' : ''}${AMARAN}
      ${!d ? '<button class="btn utama penuh" style="margin:14px 0" data-a="lpMula">Mula program</button>' : n ? `<div class="kad" style="margin-top:14px"><h3>Seterusnya: minggu ${n.m + 1}, sesi ${n.i + 1}</h3><p>${n.sesi.teks}</p>${n.sesi.minit ? `<p class="redup">Kira-kira ${n.sesi.minit} minit</p>` : ''}<button class="btn utama penuh" style="margin-top:10px" data-a="lpBuat">${p.lari ? 'Sudah siap, rekod' : 'Mula'}</button></div>` : `<div class="kad" style="margin-top:14px"><h3>Tahniah, program tamat!</h3><p>${jum} sesi siap.</p></div>`}
      ${p.minggu.map((m, i) => `<h2>Minggu ${i + 1}</h2><ul class="senarai">${m.map((s, j) => { const q = `${i + 1}-${j + 1}`; return `<li>${d ? `<button class="tik" role="checkbox" aria-checked="${d.siap.includes(q)}" aria-label="Minggu ${i + 1} sesi ${j + 1}" data-a="lpTik" data-v="${q}"></button>` : ''}<div class="isi"><b>Sesi ${j + 1}</b><small>${s.teks}</small></div></li>`; }).join('')}</ul>`).join('')}
      ${d ? '<button class="teksbtn bahaya" data-a="lpBuang">Berhenti dan padam program</button>' : ''}`);
  }
  function rekodLari(minit, km, akt = 'Joging') {
    aksi.kardioBorang();
    const f = [...document.querySelectorAll('form[data-f=kardio]')].at(-1);
    f.elements.aktiviti.value = akt; f.elements.minit.value = minit || ''; if (km) f.elements.km.value = km;
    f.dispatchEvent(new Event('input', { bubbles: true }));
  }

  /* ---------- Cuaca ---------- */
  function cuaca() {
    // Bandar ditukar dalam Tetapan.
    const b = bandar(), w = D.meta.cuaca, kini = `${iso()}T${String(new Date().getHours()).padStart(2, '0')}:00`;
    if (!b) return '<div class="kad baris"><div class="isi"><b>Bila sesuai keluar?</b><p class="redup">Pilih bandar untuk cuaca dan kualiti udara.</p></div><button class="btn kecil" data-a="cuBandar">Pilih</button></div>';
    const x = w?.bandar === b ? w.jam.find(j => j.t === kini) : null;
    if (!x) return `<div class="kad baris"><div class="isi"><b>${b}</b><p class="redup">${navigator.onLine ? 'Mengambil cuaca.' : 'Cuaca perlu internet.'}</p></div></div>`;
    const baik = L.waktuBaik(w.jam, kini), jam = t => { const j = +t.slice(11, 13); return `${t.slice(0, 10) === iso() ? 'hari ini' : 'esok'} ${j % 12 || 12} ${j < 12 ? 'pagi' : j < 14 ? 'tengah hari' : j < 19 ? 'petang' : 'malam'}`; };
    return `<div class="kad"><h3>${b} sekarang</h3><p>${x.suhu != null ? `${no(x.suhu, 0)}°C, rasa` : 'Rasa'} ${no(x.rasa, 0)}°C, hujan ${x.hujan ?? '–'}%, UV ${no(x.uv, 0)}${x.aqi != null ? `, AQI ${no(x.aqi, 0)}` : ''}</p><p><b>${L.nasihat(x)}</b></p>${baik.length ? `<p class="redup">Waktu lebih selesa: ${baik.map(y => jam(y.t)).join(' dan ')}.</p>` : ''}<p class="redup">Ramalan Open-Meteo. AQI ikut skala AS, bukan bacaan rasmi IPU.</p></div>`;
  }

  /* ---------- Acara dan medal ---------- */
  function lukisAcara() {
    if (!$('#acr')) return;
    const { baik, ralat } = L.acara(), kini = iso(), akan = baik.filter(x => x.t >= kini);
    isi('acr', `<ul class="senarai">${akan.map(x => { const a = L.sertai('a', x.id), b = L.sertai('b', x.id), aku = L.sertai(saya(), x.id); return `<li><div class="isi"><b>${h(x.nama)}</b><small>${tarikhPapar(x.t, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}, ${K.bezaHari(kini, x.t)} hari lagi${x.tempat ? `. ${h(x.tempat)}` : ''}${x.jarak ? `. ${h(x.jarak)}` : ''}${x.tutup ? `. Daftar sebelum ${tarikhPapar(x.tutup)}` : ''}</small>${a || b ? `<br><small>${[a && 'a', b && 'b'].filter(Boolean).map(s => h(alat.nama(s))).join(' dan ')} sertai</small>` : ''}${x.link ? `<br><a class="pautan" href="${h(x.link)}" target="_blank" rel="noopener noreferrer">Laman acara</a>` : ''}</div><button class="btn kecil ${aku ? 'biru' : ''}" data-a="acSertai" data-v="${h(x.id)}" aria-pressed="${aku}">${aku ? 'Sertai ✓' : 'Sertai'}</button></li>`; }).join('') || '<li class="kosong">Belum ada acara akan datang.</li>'}</ul>${ralat.map(x => `<p class="ralat">${h(x)}</p>`).join('')}
      <div class="kad" style="margin-top:12px"><h3>Isi acara dalam Google Sheets</h3>${D.meta.sesi.lokal ? '<p class="redup">Sambung ke Google dahulu di Tetapan.</p>' : '<p>Buka <b>SihatBerdua Data</b>, tab <b>ACARA LARIAN</b>. Satu baris bagi setiap acara.</p><p class="redup">Tarikh: 20/3/2027. Link mesti bermula https://. Semak laman penganjur sebelum mendaftar.</p><button class="btn penuh" style="margin-top:10px" data-a="acAmbil">Ambil sekarang</button>'}</div>`);
  }
  const barMedal = m => `<li><span class="medal ${m.ada ? 'ada' : ''}" aria-hidden="true">${m.ada ? '★' : ''}</span><div class="isi"><b>${m.nama}</b><small>${m.ada ? 'Sudah dapat' : `${no(m.kini)} / ${no(m.sasar)} km`}</small></div></li>`;

  /* ---------- Halaman Program dan bahagian Larian ---------- */
  const program = () => { const s = saya(); return kump('Program', Object.entries(L.PROGRAM).map(([k, p]) => { const d = L.program(s, k), n = d && L.sesiSeterusnya(s, k); return { a: 'lpBuka', v: k, i: k === 'kuat' ? 'kilat' : 'lari', t: p.nama, n: n ? `Seterusnya: minggu ${n.m + 1}, sesi ${n.i + 1}. ${d.siap.length} / ${L.jumlahSesi(k)} siap` : p.ringkas, l: n ? 'Aktif' : d ? 'Tamat' : '' }; })); };
  const larian = () => cuaca() + kump('Larian', [{ a: 'lariInterval', i: 'jam', t: 'Interval jalan-lari' }, { a: 'lariRamal', i: 'graf', t: 'Ramalan 5 km dan 10 km' }, { a: 'acBuka', i: 'kalendar', t: 'Acara larian' }, { a: 'medalBuka', i: 'medal', t: 'Medal maya' }]);

  Object.assign(aksi, {
    lpBuka: v => { helai(L.PROGRAM[v].nama, `<div id="prg" data-k="${v}"></div>`); lukisProgram(); },
    lpMula: () => L.mulaProgram(saya(), $('#prg').dataset.k).then(semua),
    lpTik: v => L.tandaProgram(saya(), $('#prg').dataset.k, v)?.then(semua),
    async lpBuat() {
      const k = $('#prg').dataset.k, n = L.sesiSeterusnya(saya(), k);
      if (!L.PROGRAM[k].lari) { const c = L.cycleKuat(n.m, n.i, D.profil(saya()).cedera); return senam.bina(c); }
      await L.tandaProgram(saya(), k, n.kunci, true); semua(); rekodLari(n.sesi.minit, n.sesi.km); toast('Sesi ditanda siap. Semak minit sebelum simpan');
    },
    async lpBuang() { if (!confirm('Padam kemajuan program ini?')) return; await D.padam(`prog-${saya()}-${$('#prg').dataset.k}`); semua(); },
    lariInterval: () => helai('Interval jalan-lari', `<p>Pilih satu. Guna jam telefon atau kira tiang lampu.</p>${AMARAN}<ul class="senarai">${L.INTERVAL.map(([n, t, m], i) => `<li><div class="isi"><b>${n}</b><small>${t} Kira-kira ${m} minit termasuk jalan 5 minit awal dan akhir.</small></div><button class="btn kecil" data-a="lariRekod" data-v="${m}">Rekod</button></li>`).join('')}</ul>`),
    lariRekod: v => rekodLari(+v),
    lariRamal() { const a = L.ramal(saya(), 5), b = L.ramal(saya(), 10); helai('Ramalan larian', a ? `<div class="angka" style="grid-template-columns:1fr 1fr"><div><b>${masa(a.minit)}</b><span>5 km</span></div><div><b>${masa(b.minit)}</b><span>10 km</span></div></div><p>Pace 5 km sekitar <b>${minSaat(a.minit / 5)}</b> sekilometer.</p><p class="redup">Dikira daripada ${h(a.dari.data.aktiviti.toLowerCase())} ${no(a.dari.data.km)} km dalam ${no(a.dari.data.minit)} minit pada ${tarikhPapar(a.dari.tarikh)}. Anggaran sahaja; cuaca, bukit dan latihan mengubah masa sebenar.</p>` : '<p class="kosong">Rekod satu joging sekurang-kurangnya 1.5 km dengan jarak dan minit. Ramalan guna larian 60 hari terakhir.</p><button class="btn utama penuh" data-a="lariRekod">Rekod larian</button>'); },
    ujianBuka() {
      const u = L.ujian(saya()), bulan = iso().slice(0, 7), kini = u.find(r => r.id.endsWith(bulan))?.data || {}, lepas = u.find(r => !r.id.endsWith(bulan))?.data;
      helai('Ujian bulanan', `<p class="redup">Buat selepas panaskan badan. Isi yang sempat sahaja. Banding dengan diri sendiri.</p><form data-f="ujian" style="margin-top:12px">${L.UJIAN.map(([k, n, unit]) => nombor(`${n} (${unit})${lepas?.[k] ? `, lepas ${no(lepas[k])}` : ''}`, k, kini[k], 'min="0" max="999" step="any"')).join('')}<p class="ralat"></p><button class="btn utama penuh">Simpan</button></form>
        ${u.length ? `<h2>Keputusan</h2><div style="overflow-x:auto"><table><tr><th>Bulan</th>${L.UJIAN.map(x => `<th>${x[1].split(' ')[0]}</th>`).join('')}</tr>${u.slice(0, 12).map(r => `<tr><td>${tarikhPapar(r.id.slice(-7) + '-01', { month: 'short', year: '2-digit' })}</td>${L.UJIAN.map(([k]) => `<td>${r.data[k] ? no(r.data[k]) : '–'}</td>`).join('')}</tr>`).join('')}</table></div>` : ''}`);
    },
    regangBuka: () => helai('Regangan khas', `<ul class="senarai">${Object.entries(L.REGANGAN).map(([k, x]) => `<li><div class="isi"><b>${x.nama}</b><small>${x.untuk}. ${Math.round(x.senarai.reduce((a, y) => a + y.saat, 0) / 60)} minit</small></div><button class="btn utama kecil" data-a="regangMula" data-v="${k}">Mula</button></li>`).join('')}</ul><p class="redup" style="margin-top:12px">Regang hingga terasa tegang, bukan sakit. Jika sakit menjalar ke kaki atau tangan, berhenti dan jumpa doktor.</p>`),
    regangMula: v => senam.mula(L.sesiRegangan(v)),
    acBuka: () => { helai('Acara larian', '<div id="acr"></div>'); lukisAcara(); },
    acSertai: v => { const x = L.acara().baik.find(y => y.id === v); if (x) L.togolSertai(saya(), x).then(semua); },
    async acAmbil(_, __, b) { b.disabled = true; try { toast(await mkn.rujukan(true) ? `${D.meta.rujukan.acara.length} baris diterima` : 'Tiada internet'); } catch (e) { toast(e.message); } semua(); },
    medalBuka() { const j = L.jelajah(), m = L.medal(saya()); helai('Medal maya', `<div class="kad"><h3>Jelajah Semenanjung berdua</h3><p>${j.dari} ke ${j.ke}, <b>${no(j.lagi, 0)} km lagi</b></p><div class="berdua" style="grid-template-columns:1fr"><div style="border-radius:7px"><i class="a" style="width:${j.bahagi * 100}%"></i></div></div><p class="redup">${no(j.km)} km terkumpul berdua${j.pusingan ? `, ${j.pusingan} pusingan penuh` : ''}. Jarak antara bandar ialah anggaran.</p></div><h2>Medal saya</h2><ul class="senarai">${m.map(barMedal).join('')}</ul><p class="redup" style="margin-top:10px">Joging, treadmill, brisk walk dan hiking yang ada jarak dikira.</p>`); },
    cuBandar: () => helai('Bandar', `<form data-f="bandar">${pilihan('Bandar terdekat', 'bandar', Object.keys(L.BANDAR).sort().map(b => [b, b]), bandar() || 'Kuala Lumpur')}${R.tetapan().zon ? '' : '<p>Waktu solat akan ikut zon JAKIM bandar ini.</p>'}<p class="redup" style="margin-bottom:12px">Lokasi telefon tidak digunakan. Hanya kedudukan bandar ini dihantar kepada Open-Meteo.</p><button class="btn utama penuh">Simpan</button></form>`),
    mkCuaca: () => helai('Cuaca', cuaca() + '<button class="btn utama penuh" style="margin-bottom:10px" data-a="ilUdara">Udara, panas dan UV hari ini</button><button class="btn penuh" data-a="cuBandar">Tukar bandar</button>'),
    segarCuaca: () => segar(),
    async mkZon() { await Promise.all([zonIkut(bandar()), segar()]); }
  });
  async function zonIkut(b) { if (R.tetapan().zon || !ZON_BANDAR[b]) return; await R.simpanTetapan({ zon: ZON_BANDAR[b] }); lukis(); if (await R.muatWaktu()) lukis(); }
  Object.assign(borang, {
    async ujian(d) { const x = Object.fromEntries(L.UJIAN.map(([k]) => [k, d[k] || 0])); if (!Object.values(x).some(Boolean)) throw new Error('Isi sekurang-kurangnya satu.'); await L.simpanUjian(saya(), x); aksi.tutup(); semua(); toast('Ujian disimpan'); },
    async bandar(d) { ubahT('bandar', d.bandar); aksi.tutup(); lukis(); await Promise.all([segar(), zonIkut(d.bandar)]); }
  });
  const segar = async () => { if (bandar() && await L.muatCuaca(bandar()).catch(() => false)) lukis(); };
  return { program, larian, segar, siapProgram: p => { const [k, q] = String(p || '').split(':'); if (q) L.tandaProgram(saya(), k, q, true); } };
}
