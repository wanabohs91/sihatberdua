// Paparan ibadah harian, azan, kiblat, tasbih, doa, zakat dan persediaan Ramadan serta raya.
import * as D from './data.js';
import * as K from './kira.js';
import * as M from './makan.js';
import * as P from './rancang.js';
import * as R from './ramadan.js';
import * as I from './ibadah.js';
import * as F from './foto.js';
import { gunaMenu } from './dapur.js';
import { jam, namaZon } from './ramadanui.js';
import { bandar } from './muka.js';
import { kump } from './susun.js';
import { pasang as pasangAmal } from './amalui.js';
import { pasang as pasangAgama } from './agamaui.js';
import { bip, sebut, hidupkanBunyi, mainFail } from './pemasa.js';

const { iso, no, tarikhPapar, tambahHari } = K;
const AZAN = 'azan-audio';

export function pasang(alat, mkn) {
  const { aksi, borang, helai, h, saya, cip, medan, nombor, pilihan, suis, toast, ubahT, lukis, $, besar } = alat, { isi } = mkn;
  const T = () => D.meta.tetapan, rm = x => `RM${(+x).toLocaleString('en-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, kal = k => `<span class="kal">${no(k, 0)} kcal</span>`;
  const panjang = t => tarikhPapar(t, { weekday: 'long', day: 'numeric', month: 'long' });

  const aml = pasangAmal(alat, () => lukisIbadah()), agm = pasangAgama(alat);
  /* ---------- Halaman ibadah ---------- */
  let hariI = iso();
  function lukisIbadah() {
    if (!$('#ibd')) return;
    const s = saya(), t = hariI, d = I.hari(s, t), w = R.waktu(t), zon = R.tetapan().zon, q = I.tetapan(s), uz = I.uzur(s, t), kini = Date.now() / 1000, jumaat = K.dariIso(t).getDay() === 5, sd = I.sedekahBulan(s);
    isi('ibd', `<div class="baris jarak"><button class="btn kecil" data-a="ibHari" data-v="-1" aria-label="Hari sebelum">‹</button><div style="text-align:center"><b>${t === iso() ? 'Hari ini' : panjang(t)}</b><br><span class="redup">${I.hijriTeks(t)}${I.hijri(t).rasmi ? '' : ' (jangkaan)'}</span></div><button class="btn kecil" data-a="ibHari" data-v="1" aria-label="Hari seterusnya" ${t >= iso() ? 'disabled' : ''}>›</button></div>
      <div class="kad" style="margin-top:12px"><h3>Solat lima waktu</h3>${zon ? `<p class="redup">${h(namaZon(zon))}</p>` : ''}${uz ? '<p class="redup" style="margin-top:6px">Hari period. Solat tidak perlu ditanda.</p>' : ''}
        <ul class="senarai">${I.LIMA.map(([k, n]) => `<li>${uz ? '' : `<button class="tik" role="checkbox" aria-checked="${(d.solat || []).includes(k)}" aria-label="Sudah solat ${n}" data-a="ibSolat" data-v="${k}" ${t === iso() && w && w[k] > kini ? 'disabled' : ''}></button>`}<div class="isi"><b>${n}</b></div><span>${w ? jam(w[k]) : ''}</span></li>`).join('')}</ul>
        ${w ? `<p class="redup" style="margin-top:8px">Imsak ${jam(w.imsak)}, syuruk ${jam(w.syuruk)}. Sumber: e-Solat JAKIM.</p>` : zon ? '<p class="redup">Waktu solat belum ada. Apps cuba lagi bila ada internet.</p>' : ''}<button class="teksbtn" data-a="rTetapan">${zon ? 'Tukar zon' : 'Pilih zon'}</button></div>
      ${uz ? '' : `<div class="kad"><h3>Solat sunat</h3>${cip('ibSunat', I.SUNAT, d.sunat || [], 'balut')}${w ? `<p class="redup">Dhuha kira-kira ${jam(w.syuruk + 1680)} hingga ${jam(w.zohor - 600)}.</p>` : ''}</div>`}
      <div class="kad"><div class="baris jarak"><h3>Al-Quran</h3><b>${d.quran || 0} / ${q.sasarQuran} muka</b></div><div class="takat"><i style="width:${Math.min(100, (d.quran || 0) / q.sasarQuran * 100)}%"></i></div>
        <p class="redup">Sekarang di muka surat ${q.muka}. Dengan sasaran ini, khatam sekitar ${tarikhPapar(I.khatamPada(s), { month: 'long', year: 'numeric' })}.${q.khatam ? ` Sudah khatam ${q.khatam} kali.` : ''}</p>
        <div class="baris" style="margin-top:8px">${[-1, 1, 5].map(v => `<button class="btn kecil" data-a="ibBaca" data-v="${v}" ${v < 0 && !d.quran ? 'disabled' : ''}>${v > 0 ? '+' : '−'}${Math.abs(v)}</button>`).join('')}<button class="teksbtn" data-a="ibQuran">Ubah sasaran</button></div></div>
      <div class="kad"><div class="baris jarak"><div class="isi"><h3>Sedekah${jumaat ? ' Jumaat' : ''}</h3><p class="redup">${d.sedekah ? `${rm(d.sedekah)} direkod. ` : jumaat ? 'Hari ini Jumaat. ' : ''}${sd ? `Bulan ini ${rm(sd)}.` : 'Belum ada rekod bulan ini.'}</p></div><button class="btn kecil" data-a="ibSedekah">Catat</button></div></div>
      ${aml.menu({ belajar: agm.belajar(), panduan: agm.panduan, faraid: agm.faraid, tasbih: { a: 'ibTasbih', i: 'pinggan', t: 'Tasbih digital', n: d.zikir ? `${no(d.zikir, 0)} zikir hari ini` : '' }, doa: { a: 'ibDoa', i: 'rekod', t: 'Doa harian', n: `${I.DOA.length} doa pendek` }, kiblat: { a: 'ibKiblat', i: 'jam', t: 'Arah kiblat' }, azan: { a: 'ibAzan', i: 'suara', t: 'Azan dalam apps', n: T().azan?.on ? 'Hidup semasa apps terbuka' : 'Dimatikan' }, besar: { a: 'ibBesar', i: 'kalendar', t: 'Hari besar Islam' }, zakat: { a: 'ibZakat', i: 'kad', t: 'Kira zakat' } })}
      <p class="redup">Solat, al-Quran, zikir, hafazan dan sedekah hanya untuk anda. Bahagian Berdua, korban dan akikah dikongsi.</p>`);
  }
  const selepas = p => p.then(() => { lukisIbadah(); lukis(); });

  /* ---------- Tasbih ---------- */
  const tb = () => T().tasbih || { z: 0, n: 0 };
  function lukisTasbih() {
    const x = tb(), [nama, sasar] = I.ZIKIR[x.z];
    isi('ibt', `${cip('ibZikir', I.ZIKIR.map(([n], i) => [i, n]), x.z, 'balut').replaceAll('aria-pressed="false"', 'aria-pressed="false" ')}<button class="tasbih" data-a="ibKira" aria-label="Kira ${nama}"><b>${x.n}</b><span>${nama}</span><small>${x.n >= sasar ? 'Cukup' : `sasaran ${sasar}`}</small></button><div class="baris"><button class="btn penuh" data-a="ibUndur" ${x.n ? '' : 'disabled'}>Undur satu</button><button class="btn penuh" data-a="ibSifar" ${x.n ? '' : 'disabled'}>Mula semula</button></div>`);
  }
  const simpanZikir = async () => { const n = zikirBaru; zikirBaru = 0; if (n > 0) { const s = saya(); await I.simpanHari(s, iso(), { zikir: (I.hari(s, iso()).zikir || 0) + n }); lukisIbadah(); } };
  let zikirBaru = 0;

  /* ---------- Kiblat ---------- */
  let kb = null;
  function lukisKiblat(arah) {
    const e = $('#ibk'); if (!e || !kb) return;
    const x = kb.darjah - (arah ?? 0), beza = Math.abs(((x % 360) + 540) % 360 - 180);
    $('#ibkMuka').style.transform = `rotate(${-(arah ?? 0)}deg)`; $('#ibkTeks').textContent = arah == null ? `${Math.round(kb.darjah)}° dari utara, ke arah barat laut` : beza < 5 ? 'Menghadap kiblat' : `Pusing ${((x % 360) + 360) % 360 < 180 ? 'ke kanan' : 'ke kiri'} ${Math.round(beza)}°`;
    e.classList.toggle('tepat', arah != null && beza < 5);
  }
  const dengar = ev => { const a = ev.webkitCompassHeading ?? (ev.absolute && ev.alpha != null ? 360 - ev.alpha + (screen.orientation?.angle || 0) : null); if (a != null) lukisKiblat((a + 360) % 360); };
  const berhenti = () => { removeEventListener('deviceorientationabsolute', dengar); removeEventListener('deviceorientation', dengar); kb = null; };

  /* ---------- Azan ---------- */
  let main = null, hentiFail = null, sudah = '';
  // Telefon hanya benarkan bunyi selepas skrin disentuh sekali.
  document.addEventListener('pointerdown', () => { if (T().azan?.on) hidupkanBunyi(); });
  const henti = () => { hentiFail?.(); hentiFail = null; if (main) { main.pause(); URL.revokeObjectURL(main.src); main = null; } window.speechSynthesis?.cancel(); };
  async function bunyi(nama) {
    henti();
    const b = T().azan?.fail ? await F.dapat(AZAN).catch(() => null) : null;
    if (b) {
      try { main = new Audio(URL.createObjectURL(b)); await main.play(); return true; } catch { main = null; }
      try { hentiFail = await mainFail(b); return true; } catch { /* guna loceng */ }
    }
    bip(false, .5); setTimeout(() => bip(true, .8), 700); setTimeout(() => sebut(`Telah masuk waktu ${nama}`), 1700);
    return false;
  }
  setInterval(() => {
    if (!T().azan?.on || !D.meta.sesi || document.visibilityState === 'hidden' && !main) return;
    const x = I.baruMasuk(); if (!x || sudah === x.k + x.masa) return;
    sudah = x.k + x.masa;
    if (I.uzur(saya())) return;
    if ($('#pemasa')) { sebut(`Telah masuk waktu ${x.nama}`, false); return; } // jangan ganggu pemasa senaman
    bunyi(x.nama); helai(`Waktu ${x.nama}`, `<p class="langkahbesar">Telah masuk waktu ${x.nama}</p><p class="redup">${jam(x.masa)}, ${h(namaZon(R.tetapan().zon))}</p><button class="btn utama penuh" style="margin-top:14px" data-a="tutup">Tutup</button>`, { bilaTutup: henti });
  }, 5000);
  function lukisAzan() {
    const x = T().azan || {};
    isi('iba', `<form data-f="ibAzan">${suis('Bunyikan bila masuk waktu', 'on', x.on)}<button class="btn utama penuh">Simpan</button></form>
      <div class="kad" style="margin-top:14px"><h3>Bunyi</h3><p>${x.fail ? `Fail azan anda: <b>${h(x.fail)}</b>` : 'Loceng dan suara "Telah masuk waktu".'}</p><div class="baris balut" style="margin-top:10px"><label class="btn kecil" style="display:inline-flex;align-items:center;margin:0">${x.fail ? 'Tukar fail' : 'Pilih fail azan'}<input type="file" accept="audio/*" data-c="ibAudio" hidden></label><button class="btn kecil" data-a="ibCuba">Cuba bunyi</button><button class="btn kecil" data-a="ibHenti">Henti</button>${x.fail ? '<button class="btn kecil" data-a="ibBuangAudio">Guna loceng</button>' : ''}</div><p class="redup" style="margin-top:8px">Pilih rakaman azan yang sudah ada dalam telefon. Fail kekal dalam telefon ini sahaja.</p></div>
      <p class="redup">Azan hanya berbunyi semasa apps terbuka di skrin. Sentuh skrin sekali selepas membuka apps supaya telefon membenarkan bunyi. Bila apps ditutup atau skrin terkunci, telefon menghentikannya. Semasa pemasa senaman berjalan, hanya suara akan memberitahu.</p>${R.tetapan().zon ? '' : '<button class="btn penuh" style="margin-top:10px" data-a="rTetapan">Pilih zon waktu solat</button>'}`);
  }

  /* ---------- Zakat ---------- */
  let zk = 'gaji';
  function lukisZakat() {
    const emas = T().hargaEmas || '';
    isi('ibz', `${cip('ibZJenis', [['gaji', 'Pendapatan'], ['simpanan', 'Simpanan'], ['fitrah', 'Fitrah']], zk)}<form id="ibzf">${zk === 'gaji' ? `<div class="dua">${nombor('Gaji sebulan (RM)', 'gaji')}${nombor('Pendapatan lain setahun (RM)', 'lain')}${nombor('Tolakan dibenarkan setahun (RM)', 'tolak')}${nombor('Harga emas segram (RM)', 'emas', emas)}</div>` : zk === 'simpanan' ? `<div class="dua">${nombor('Baki terendah setahun (RM)', 'simpanan')}${nombor('Harga emas segram (RM)', 'emas', emas)}</div>` : `<div class="dua">${nombor('Kadar negeri seorang (RM)', 'kadar')}${nombor('Bilangan tanggungan', 'orang', 2, 'min="1" max="50" step="1"')}</div>`}</form><div id="ibzh" aria-live="polite"></div>
      <p class="redup" style="margin-top:12px">${zk === 'fitrah' ? 'Kadar fitrah berbeza ikut negeri dan jenis beras. Semak kadar tahun ini dengan pihak zakat negeri.' : 'Nisab ialah nilai 85 g emas. Harga emas, tolakan dan cara kiraan rasmi berbeza ikut negeri.'} Kiraan ini anggaran sahaja.</p>
      <h2>Pihak zakat</h2><ul class="senarai">${I.ZAKAT_LAMAN.map(([n, u]) => `<li><a class="isi" href="${u}" target="_blank" rel="noopener" style="color:var(--pautan);font-weight:700">${n}</a></li>`).join('')}</ul><p class="redup">Negeri lain: cari laman majlis agama Islam atau pusat zakat negeri anda.</p>`);
    kiraZ();
  }
  function kiraZ() {
    const f = $('#ibzf'); if (!f) return;
    const d = Object.fromEntries([...f.elements].filter(e => e.name).map(e => [e.name, +e.value || 0])), x = I.zakat(zk, d);
    if (d.emas) ubahT('hargaEmas', d.emas);
    $('#ibzh').innerHTML = zk === 'fitrah' ? (d.kadar ? `<div class="kad"><p>Jumlah fitrah <b>${rm(x.jumlah)}</b></p></div>` : '') : !x.asas || !d.emas ? '<p class="redup">Isi jumlah dan harga emas untuk melihat kiraan.</p>' : `<div class="kad"><p>Nisab sekitar ${rm(x.nisab)}</p>${x.cukup ? `<p>Zakat 2.5%: <b>${rm(x.jumlah)}</b> setahun${zk === 'gaji' ? `, sekitar ${rm(x.sebulan)} sebulan` : ''}</p>` : '<p>Belum cukup nisab.</p>'}</div>`;
  }

  /* ---------- Persediaan Ramadan dan raya ---------- */
  let mr = null, bz = null;
  function lukisMenuR() {
    const j = mr.j;
    isi('ibm', `<p class="redup" style="margin-bottom:12px">${mr.hari.length} hari, mulai ${j.disahkan ? '' : 'jangkaan '}${tarikhPapar(j.mula, { day: 'numeric', month: 'long', year: 'numeric' })}. Sekitar ${no(mr.kal)} kcal sehari untuk seorang, termasuk tiga biji kurma. Tiada hidangan berulang.</p><div class="baris" style="margin-bottom:12px"><button class="btn penuh" data-a="ibMenuLain">Menu lain</button><button class="btn utama penuh" data-a="ibMenuGuna">Guna menu ini</button></div>
      ${mr.hari.map((x, i) => `<div class="kad"><div class="baris jarak"><h3>Hari ${i + 1}, ${tarikhPapar(tambahHari(j.mula, i))}</h3><span class="redup">${no(x.kal, 0)} kcal</span></div>${[['S', 'Sahur'], ['M', 'Berbuka'], ['P', 'Moreh']].map(([k, n]) => `<div class="slot"><span class="redup">${n}</span><div class="isi">${x.m[k].map(id => `<button class="isi" style="text-align:left;display:block" data-a="mkResepi" data-v="${id}">${h(M.dapat(id).nama)}</button>`).join('')}</div></div>`).join('')}</div>`).join('')}`);
  }
  function lukisBazar() {
    const p = bz.pilih, jum = I.BAZAR.reduce((a, [, r, k], i) => { const n = p[i] || 0; return [a[0] + r * n, a[1] + k * n, a[2] + n]; }, [0, 0, 0]);
    isi('ibb', `<div class="kad"><p><b style="font-size:1.4rem">${rm(jum[0])}</b> daripada bajet ${rm(bz.had)}</p><div class="takat"><i class="${jum[0] > bz.had ? 'lebih' : ''}" style="width:${Math.min(100, jum[0] / bz.had * 100)}%"></i></div><p>${jum[0] > bz.had ? `Lebih ${rm(jum[0] - bz.had)}. Buang satu.` : `Baki ${rm(bz.had - jum[0])}.`} ${jum[1] ? `Sekitar ${no(jum[1])} kcal semuanya.` : ''}</p>${cip('ibBazarHad', [15, 20, 30, 40, 50].map(x => [x, `RM${x}`]), bz.had, 'balut')}</div>
      ${[1, 0].map(r => `<h2>${r ? 'Pilihan lebih ringan' : 'Sekali-sekala, kongsi berdua'}</h2><ul class="senarai">${I.BAZAR.map((x, i) => [...x, i]).filter(x => x[3] === r).map(([n, hg, k, , i]) => `<li><div class="isi"><b>${n}</b><small>${kal(k)} sekitar RM${hg}</small></div><button class="btn kecil" data-a="ibBazar" data-v="${i}" data-n="-1" aria-label="Kurang ${n}" ${p[i] ? '' : 'disabled'}>−</button><b style="min-width:1.2em;text-align:center">${p[i] || 0}</b><button class="btn kecil" data-a="ibBazar" data-v="${i}" data-n="1" aria-label="Tambah ${n}">+</button></li>`).join('')}</ul>`).join('')}
      <button class="btn utama penuh" style="margin-top:14px" data-a="ibBazarSimpan" ${jum[2] ? '' : 'disabled'}>Masukkan ke bajet bulanan</button><p class="redup" style="margin-top:8px">Harga dan kalori ialah anggaran. Beli selepas senarai siap, dan bawa bekas sendiri.</p>`);
  }
  function lukisRaya() {
    const s = I.raya(), siap = s.filter(r => r.data.siap).length, kumpulan = [...new Set([...Object.keys(I.RAYA), ...s.map(r => r.data.kump)])];
    isi('ibr', `${s.length ? `<p><b>${siap} daripada ${s.length}</b> siap</p><div class="takat"><i style="width:${siap / s.length * 100}%"></i></div>` : '<button class="btn utama penuh" style="margin-bottom:12px" data-a="ibRayaIsi">Mula dengan senarai biasa</button>'}<form data-f="ibRaya"><div class="dua">${medan('Tambah', 'nama', '', 'required maxlength="60"')}${pilihan('Kumpulan', 'kump', kumpulan.map(x => [x, x]), 'Rumah')}</div><button class="btn biru penuh">Tambah</button></form>
      ${kumpulan.map(k => { const g = s.filter(r => r.data.kump === k).sort((a, b) => a.data.siap - b.data.siap || a.data.nama.localeCompare(b.data.nama)); return g.length ? `<h2>${h(k)}</h2><ul class="senarai">${g.map(r => `<li><button class="tik" role="checkbox" aria-checked="${!!r.data.siap}" aria-label="${h(r.data.nama)}" data-a="ibRayaTik" data-v="${r.id}"></button><div class="isi">${h(r.data.nama)}</div><button class="ikonbtn" data-a="ibBuang" data-v="${r.id}" aria-label="Buang ${h(r.data.nama)}">✕</button></li>`).join('')}</ul>` : ''; }).join('')}<p class="redup" style="margin-top:12px">Dikongsi berdua.</p>`);
  }
  function lukisDuit() {
    const s = I.duitRaya(), x = I.kiraDuit();
    isi('ibu', `<div class="kad"><p><b style="font-size:1.4rem">${rm(x.jumlah)}</b> untuk ${x.bil} sampul</p>${x.nota.length ? `<p class="redup">Tukar di bank: ${x.nota.map(([n, b]) => `RM${n} × ${b}`).join(', ')}.</p>` : ''}</div><form data-f="ibDuit">${medan('Penerima atau kumpulan', 'nama', '', 'required maxlength="50" placeholder="Contoh: anak saudara"')}<div class="dua">${nombor('RM setiap sampul', 'rm', null, 'min="1" max="10000" step="1" required')}${nombor('Bilangan sampul', 'bil', 1, 'min="1" max="500" step="1" required')}</div><button class="btn biru penuh">Tambah</button></form>
      <ul class="senarai" style="margin-top:12px">${s.map(r => `<li><button class="tik" role="checkbox" aria-checked="${!!r.data.siap}" aria-label="Sudah beri ${h(r.data.nama)}" data-a="ibDuitTik" data-v="${r.id}"></button><div class="isi"><b>${h(r.data.nama)}</b><small>${r.data.bil} × RM${no(r.data.rm)}${r.data.siap ? ', sudah diberi' : ''}</small></div><b>${rm(r.data.rm * r.data.bil)}</b><button class="ikonbtn" data-a="ibBuang" data-v="${r.id}" aria-label="Buang ${h(r.data.nama)}">✕</button></li>`).join('') || '<li class="kosong">Belum ada penerima.</li>'}</ul>`);
  }
  const semuaRaya = () => { lukisRaya(); lukisDuit(); };

  Object.assign(aksi, {
    mkSolat: () => aksi.ibBuka(), ibBuka() { hariI = iso(); helai('Ibadah', '<div id="ibd"></div>'); lukisIbadah(); },
    ibHari: v => { const t = tambahHari(hariI, +v); if (t <= iso()) hariI = t; lukisIbadah(); },
    ibSolat: v => selepas(I.togol(saya(), hariI, 'solat', v)), ibSunat: v => selepas(I.togol(saya(), hariI, 'sunat', v)),
    ibBaca: async v => { const k = await I.baca(saya(), +v, hariI); lukisIbadah(); if (k) toast('Alhamdulillah, khatam 604 muka surat'); },
    ibQuran: () => { const x = I.tetapan(saya()); helai('Sasaran al-Quran', `<form data-f="ibQuran"><div class="dua">${nombor('Muka surat sehari', 'sasarQuran', x.sasarQuran, 'min="1" max="604" step="1" required')}${nombor('Muka surat terakhir dibaca', 'muka', x.muka, 'min="0" max="603" step="1" required')}</div><button class="btn utama penuh">Simpan</button></form>`); },
    ibSedekah: () => helai('Sedekah', `<form data-f="ibSedekah">${nombor('Jumlah pada hari ini (RM)', 'sedekah', I.hari(saya(), hariI).sedekah, 'min="0" max="1000000" step="0.01"')}<p class="redup" style="margin-bottom:12px">Catatan peribadi. Tidak dikongsi dan tidak masuk bajet makanan.</p><button class="btn utama penuh">Simpan</button></form>`),
    ibTasbih: () => { zikirBaru = 0; helai('Tasbih digital', '<div id="ibt"></div>', { bilaTutup: simpanZikir }); lukisTasbih(); },
    ibZikir: v => { ubahT('tasbih', { z: +v, n: 0 }); lukisTasbih(); }, ibSifar: () => { ubahT('tasbih', { ...tb(), n: 0 }); lukisTasbih(); }, ibUndur: () => { ubahT('tasbih', { ...tb(), n: Math.max(0, tb().n - 1) }); zikirBaru--; lukisTasbih(); },
    ibKira: () => { const x = { ...tb(), n: tb().n + 1 }; ubahT('tasbih', x); zikirBaru++; navigator.vibrate?.(x.n === I.ZIKIR[x.z][1] ? [120, 60, 120] : 25); lukisTasbih(); },
    ibDoa: () => helai('Doa harian', `${I.DOA.map(([t, a, r, m, s]) => `<details class="jadual tapis"><summary>${t}</summary><p class="arab" lang="ar" dir="rtl">${a}</p><p><i>${r}</i></p><p style="margin-top:6px">${m}</p><p class="redup">${s}</p></details>`).join('')}<p class="redup" style="margin-top:14px">Rumi hanya panduan sebutan. Rujuk guru atau buku doa JAKIM untuk bacaan yang tepat.</p>`),
    async ibKiblat() {
      const b = bandar(); if (!b) { toast('Pilih bandar dahulu'); return aksi.cuBandar(); }
      kb = { darjah: I.kiblatBandar(b) };
      helai('Arah kiblat', `<div id="ibk" class="kompas"><div id="ibkMuka"><span class="u">U</span><i style="transform:rotate(${kb.darjah}deg)"><b>Kaabah</b></i></div></div><p id="ibkTeks" class="langkahbesar" style="text-align:center" aria-live="polite"></p><p class="redup" style="text-align:center">Kiblat dari ${h(b)}: ${no(kb.darjah, 1)}° dari utara.</p><p class="redup" style="margin-top:12px">Letak telefon mendatar dan jauhkan daripada besi atau magnet. Jika kompas tidak bergerak, cari utara dahulu dan ikut rajah. Bandingkan dengan masjid berdekatan jika boleh.</p>`, { bilaTutup: berhenti });
      lukisKiblat(null);
      try { if (typeof DeviceOrientationEvent !== 'undefined' && DeviceOrientationEvent.requestPermission && await DeviceOrientationEvent.requestPermission() !== 'granted') return; } catch { return; }
      if (kb) { addEventListener('deviceorientationabsolute', dengar); addEventListener('deviceorientation', dengar); }
    },
    ibAzan: () => { helai('Azan dalam apps', '<div id="iba"></div>', { bilaTutup: henti }); lukisAzan(); },
    async ibCuba() { hidupkanBunyi(); const f = await bunyi('solat'); if (T().azan?.fail && !f) toast('Fail itu tidak dapat dimainkan. Loceng digunakan.'); }, ibHenti: henti,
    async ibBuangAudio() { henti(); await F.buang(AZAN); ubahT('azan', { ...T().azan, fail: '' }); lukisAzan(); },
    ibBesar: () => helai('Hari besar Islam', `<ul class="senarai">${I.hariBesar().map(x => `<li><div class="isi"><b>${x.nama}</b><small>${tarikhPapar(x.t, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}${x.rasmi ? '' : ', jangkaan'}</small></div><span class="redup">${K.bezaHari(iso(), x.t) || 'Hari ini'}${K.bezaHari(iso(), x.t) ? ' hari' : ''}</span></li>`).join('')}</ul><p class="redup" style="margin-top:12px">Tarikh jangkaan boleh berbeza sehari daripada pengumuman rasmi.</p>`),
    ibZakat: () => { helai('Kira zakat', '<div id="ibz"></div>'); lukisZakat(); }, ibZJenis: v => { zk = v; lukisZakat(); },
    ibMenu() { const j = R.semuaJulat().find(x => x.tamat >= iso()); if (!j) return toast('Tarikh Ramadan belum ada'); mr = { j, benih: Date.now() % 9973, kal: K.sasaranKalori(saya())?.sasaran || 1800 }; mr.hari = I.menuRamadan(K.bezaHari(j.mula, j.tamat) + 1, mr.kal, mr.benih); helai('Menu 30 hari Ramadan', '<div id="ibm"></div>'); lukisMenuR(); },
    ibMenuLain: () => { mr.benih++; mr.hari = I.menuRamadan(mr.hari.length, mr.kal, mr.benih); lukisMenuR(); },
    async ibMenuGuna(_, __, b) { b.disabled = true; const n = await gunaMenu(mr.hari, mr.j.mula); b.disabled = false; aksi.rcSegar?.(); toast(n ? `${n} waktu diisi dalam Rancang Minggu` : 'Semua waktu itu sudah diisi'); },
    ibBazarBuka: () => { bz = { had: T().hadBazar || 30, pilih: {} }; helai('Rancang bazar Ramadan', '<div id="ibb"></div>'); lukisBazar(); }, ibBazarHad: v => { bz.had = +v; ubahT('hadBazar', +v); lukisBazar(); }, ibBazar: (v, d) => { bz.pilih[v] = Math.min(20, Math.max(0, (bz.pilih[v] || 0) + +d.n)); lukisBazar(); },
    async ibBazarSimpan(_, __, b) { b.disabled = true; const x = I.BAZAR.map((y, i) => [y, bz.pilih[i] || 0]).filter(y => y[1]); await D.simpan({ jenis: 'BELANJA', pemilik: 'berdua', tarikh: iso(), data: { jenis: 'resit', nama: 'Resit', kedai: 'Bazar Ramadan', rm: x.reduce((a, [y, n]) => a + y[1] * n, 0), guna: 'luar', nota: x.map(([y, n]) => `${y[0]}${n > 1 ? ` × ${n}` : ''}`).join(', ').slice(0, 120) } }); aksi.tutup(); toast('Dimasukkan ke bajet. Betulkan jumlah sebenar di Bajet dan resit.'); },
    ibRayaBuka: () => { helai('Persediaan raya', '<div id="ibr"></div>'); lukisRaya(); }, async ibRayaIsi(_, __, b) { b.disabled = true; for (const [k, a] of Object.entries(I.RAYA)) for (const n of a) await I.tambahRaya(k, n); lukisRaya(); },
    ibRayaTik: v => { const r = D.rekod.get(v); D.simpan({ ...r, data: { ...r.data, siap: !r.data.siap } }).then(semuaRaya); }, ibBuang: v => D.padam(v).then(semuaRaya),
    ibDuitBuka: () => { helai('Duit raya', '<div id="ibu"></div>'); lukisDuit(); }, ibDuitTik: v => I.simpanDuit(v, { siap: !D.rekod.get(v).data.siap }).then(lukisDuit)
  });
  Object.assign(borang, {
    async ibQuran(d) { await I.simpanTetapan(saya(), d); aksi.tutup(); lukisIbadah(); toast('Disimpan'); },
    async ibSedekah(d) { await I.simpanHari(saya(), hariI, { sedekah: d.sedekah || 0 }); aksi.tutup(); lukisIbadah(); toast('Disimpan'); },
    async ibAzan(d) { hidupkanBunyi(); ubahT('azan', { ...T().azan, on: d.on }); lukisAzan(); lukisIbadah(); toast(d.on ? R.tetapan().zon ? 'Azan dihidupkan' : 'Pilih zon waktu solat juga' : 'Azan dimatikan'); },
    async ibRaya(d) { await I.tambahRaya(d.kump, d.nama.trim()); lukisRaya(); },
    async ibDuit(d) { await I.simpanDuit('', { nama: d.nama.trim(), rm: d.rm, bil: d.bil, siap: false }); lukisDuit(); }
  });
  document.addEventListener('input', e => { if (e.target.closest?.('#ibzf')) kiraZ(); });
  document.addEventListener('submit', e => { if (e.target.id === 'ibzf') e.preventDefault(); }, true);
  document.addEventListener('change', async e => {
    if (e.target.dataset.c !== 'ibAudio' || !e.target.files[0]) return;
    const f = e.target.files[0];
    if (!/^audio\//.test(f.type)) return toast('Pilih fail audio seperti MP3.');
    if (f.size > 20e6) return toast('Fail terlalu besar. Pilih bawah 20 MB.');
    try { await F.simpanFail(AZAN, f); ubahT('azan', { ...T().azan, fail: f.name.slice(0, 60) }); lukisAzan(); toast('Fail azan disimpan'); } catch { toast('Fail tidak dapat disimpan. Semak ruang telefon.'); }
  });
  return {
    nazar: () => aml.nazar(),
    /** Baris untuk halaman Puasa. */
    persediaan: () => kump('Persediaan', [{ a: 'ibMenu', i: 'kalendar', t: 'Menu 30 hari Ramadan', n: 'Sahur, berbuka dan moreh' }, { a: 'ibBazarBuka', i: 'troli', t: 'Rancang bazar', n: 'Bajet dan pilihan lebih ringan' }, { a: 'ibRayaBuka', i: 'cek', t: 'Persediaan raya', n: 'Senarai semak berdua' }, { a: 'ibDuitBuka', i: 'kad', t: 'Duit raya', n: 'Penerima, jumlah dan wang kertas' }]),
    /** Tanya dahulu jika waktu solat masuk semasa sesi. */
    bolehMula(saat) { const x = I.uzur(saya()) ? null : I.solatDalam(saat); return !x || confirm(`${x.nama} masuk pada ${jam(x.masa)}, sebelum sesi ini tamat. Teruskan bersenam?`); }
  };
}
