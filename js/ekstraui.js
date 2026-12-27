// Paparan senaman tambahan, aktiviti berdua, ringkasan dan kalendar.
import * as D from './data.js';
import * as K from './kira.js';
import * as E from './berdua.js';
import * as B from './tabiat.js';
import * as P from './rancang.js';
import * as M from './makan.js';
import * as I from './ibadah.js';
import * as G from './graf.js';
import * as X from './ekstra.js';
import * as R from './ramadan.js';
import { gulaHari } from './dapur.js';
import { cuacaKini } from './muka.js';
import { kump } from './susun.js';

const { iso, no, tarikhPapar, tambahHari, bezaHari } = K;

export function pasang(alat, mkn, senam) {
  const { aksi, borang, helai, h, saya, dia, nama, cip, medan, nombor, pilihan, suis, toast, ubahT, lukis, $, besar } = alat, { isi } = mkn, T = () => D.meta.tetapan;
  const julat = (a, b) => a === b ? tarikhPapar(a) : `${tarikhPapar(a)} hingga ${tarikhPapar(b)}`, cedera = () => D.profil(saya()).cedera;

  /* ---------- Senaman ---------- */
  const senaraiCycle = (s, k) => `<ul class="senarai">${s.map((c, i) => { const n = X.cycleSiap(c, cedera()).item.length; return `<li><div class="isi"><b>${c[0]}</b><small>${c[1]}. ${n} senaman</small></div><button class="btn utama kecil" data-a="ekCycle" data-v="${k}" data-i="${i}" ${n ? '' : 'disabled'}>Buka</button></li>`; }).join('')}</ul>`;
  const lukisRumah = () => isi('ekr', `<p class="redup" style="margin-bottom:12px">Kerja yang buat anda bernafas lebih laju dikira sebagai aktiviti sederhana.</p>${cip('ekRumahMinit', [10, 15, 20, 30, 45, 60].map(m => [m, `${m} minit`]), rm, 'balut')}<ul class="senarai">${X.RUMAH.map(([n, met], i) => { const kg = K.beratKini(saya()); return `<li><div class="isi"><b>${n}</b><small>${kg ? `Kira-kira ${no(met * kg * rm / 60, 0)} kcal` : 'Isi berat untuk anggaran kalori'}</small></div><button class="btn kecil" data-a="ekRumahSimpan" data-v="${i}">Rekod</button></li>`; }).join('')}</ul>`);
  let rm = 20;

  /* ---------- Berdua ---------- */
  let dt = { jenis: '', set: [] }, rd = { nama: 'Siapa buat', sudut: 0, hasil: '' };
  const kocokDating = () => { const a = X.DATING.filter(d => !dt.jenis || d[3] === dt.jenis); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } dt.set = a.slice(0, 5); };
  const lukisDating = () => isi('ekd', `${cip('ekDatingJenis', [['', 'Semua'], ...[...new Set(X.DATING.map(d => d[3]))].map(x => [x, x])], dt.jenis, 'balut')}<ul class="senarai">${dt.set.map(([n, m, k]) => `<li><div class="isi"><b>${n}</b><small>${m} minit, ${k ? `sekitar RM${k} berdua` : 'percuma'}</small></div><button class="btn kecil" data-a="ekDatingPilih" data-v="${h(n)}">Pilih</button></li>`).join('')}</ul><button class="btn penuh" style="margin-top:12px" data-a="ekDatingLain">Idea lain</button>`);
  const pilihanRoda = () => rd.nama === 'Sendiri' ? T().roda || [] : X.RODA[rd.nama].map(x => ({ Suami: suamiIsteri('L', x), Isteri: suamiIsteri('P', x) })[x] || x);
  const suamiIsteri = (j, x) => { const s = ['a', 'b'].find(o => D.profil(o).jantina === j) || (['a', 'b'].filter(o => !D.profil(o).jantina).length === 1 ? ['a', 'b'].find(o => !D.profil(o).jantina) : ''); return s ? nama(s) : x; };
  function lukisRoda() {
    const p = pilihanRoda(), n = p.length, l = 360 / (n || 1), warna = ['var(--biru)', 'var(--merah)', 'color-mix(in srgb, var(--biru) 65%, #000)'];
    isi('eko', `${cip('ekRodaSet', [...Object.keys(X.RODA), 'Sendiri'].map(x => [x, x]), rd.nama, 'balut')}${n > 1 ? `<div class="rodabekas"><div class="roda" id="ekroda" style="transform:rotate(${rd.sudut}deg);background:conic-gradient(${p.map((_, i) => `${warna[n % 2 && i === n - 1 ? 2 : i % 2]} ${i * l}deg ${(i + 1) * l}deg`).join(',')})">${p.map((x, i) => `<span style="transform:rotate(${i * l + l / 2}deg)"><b>${h(x)}</b></span>`).join('')}</div></div><p class="langkahbesar" style="text-align:center;min-height:1.6em" aria-live="polite">${h(rd.hasil)}</p><button class="btn utama penuh" data-a="ekPutar">Pusing</button>` : '<p class="kosong">Tambah sekurang-kurangnya dua pilihan.</p>'}
      ${rd.nama === 'Sendiri' ? `<form data-f="ekRoda" style="margin-top:14px"><label>Pilihan, satu baris satu<textarea name="teks" rows="5" maxlength="400">${h((T().roda || []).join('\n'))}</textarea></label><button class="btn penuh">Simpan pilihan</button></form>` : ''}`);
  }
  const lukisPenting = () => isi('ekp', `<ul class="senarai">${X.pentingAkan().map(x => `<li><button class="isi" data-a="ekPentingBaru" data-v="${x.id}"><b>${h(x.nama)}${x.ke > 0 ? `, kali ke-${x.ke}` : ''}</b><small>${tarikhPapar(x.t, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</small></button><span class="redup">${x.lagi ? `${x.lagi} hari` : 'Hari ini'}</span></li>`).join('') || '<li class="kosong">Tambah ulang tahun, hari lahir atau tarikh yang anda berdua ingat.</li>'}</ul><button class="btn utama penuh" style="margin-top:12px" data-a="ekPentingBaru">Tambah tarikh</button>`);
  let pilihT = '';
  function lukisPeta() {
    const p = X.peta(), bil = k => p.filter(x => x.n === k).length, w = pilihT && [...D.senarai('SENAMAN'), ...D.senarai('KARDIO')].filter(r => r.tarikh === pilihT);
    isi('ekm', `<p>${bil('ab')} hari kedua-duanya aktif dalam 26 minggu.</p><div class="petaskrol"><div class="petaaktif">${p.map(x => x.n === null ? '<i></i>' : `<button class="p${x.n}" data-a="ekHariPeta" data-v="${x.t}" aria-pressed="${pilihT === x.t}" aria-label="${tarikhPapar(x.t)}: ${{ '': 'tiada', a: h(nama('a')), b: h(nama('b')), ab: 'berdua aktif' }[x.n]}"></button>`).join('')}</div></div>
      <p class="petunjuk"><span class="pa"></span>${h(nama('a'))} <span class="pb"></span>${h(nama('b'))} <span class="pab"></span>Kedua-duanya</p>${pilihT ? `<div class="kad"><b>${tarikhPapar(pilihT, { weekday: 'long', day: 'numeric', month: 'long' })}</b>${w.map(r => `<p>${r.pemilik === 'berdua' ? 'Berdua' : h(nama(r.pemilik))}: ${h(r.data.nama || r.data.namaLain || r.data.aktiviti)}, ${no(r.data.minit, 0)} minit</p>`).join('') || '<p class="redup">Tiada aktiviti.</p>'}</div>` : '<p class="redup">Tekan petak untuk melihat hari itu.</p>'}`);
    const e = $('.petaskrol'); if (e && !pilihT) e.scrollLeft = e.scrollWidth;
  }
  const lukisCuti = () => isi('ekc', `<button class="btn utama penuh" data-a="ekCutiBorang">Rancang percutian</button><ul class="senarai" style="margin-top:12px">${X.percutian().map(r => `<li><button class="isi" data-a="ekCutiBuka" data-v="${r.id}"><b>${h(r.data.nama)}</b><small>${julat(r.data.mula, r.data.tamat)}${r.data.bajet ? `. Bajet RM${no(r.data.bajet, 0)}` : ''}</small></button></li>`).join('') || '<li class="kosong">Belum ada rancangan.</li>'}</ul>`);
  let cutiId = '', cutiHari = '';
  function lukisTrip() {
    const r = D.rekod.get(cutiId); if (!r || r.padam || !$('#ekt')) return;
    const d = r.data, n = bezaHari(d.mula, d.tamat) + 1, hari = Array.from({ length: n }, (_, i) => tambahHari(d.mula, i)); if (!hari.includes(cutiHari)) cutiHari = hari[0];
    const a = d.rancang[cutiHari] || [], bg = d.barang || [];
    isi('ekt', `<p>${julat(d.mula, d.tamat)}, ${n} hari.${d.bajet ? ` Bajet RM${no(d.bajet, 0)}.` : ''}${d.mula > iso() ? ` Lagi ${bezaHari(iso(), d.mula)} hari.` : ''}</p>${cip('ekTripHari', hari.map((t, i) => [t, `Hari ${i + 1}${d.rancang[t]?.length ? ' ✓' : ''}`]), cutiHari)}
      <div class="kad"><h3>${tarikhPapar(cutiHari, { weekday: 'long', day: 'numeric', month: 'long' })}</h3>${a.map((x, i) => `<p class="baris jarak"><span>${h(x)}</span><button class="ikonbtn" data-a="ekTripBuang" data-i="${i}" aria-label="Buang ${h(x)}">✕</button></p>`).join('') || '<p class="redup">Pilih sekurang-kurangnya satu aktiviti ringan.</p>'}${cip('ekTripTambah', X.AKTIF.filter(x => !a.includes(x)).map(x => [x, x]), '', 'balut')}<form data-f="ekTrip" class="baris" style="align-items:end"><div class="isi">${medan('Aktiviti lain', 'nama', '', 'required maxlength="60"')}</div><button class="btn biru" style="margin-bottom:12px">Tambah</button></form></div>
      <h2>Barang</h2>${cip('ekBarang', [...new Set([...X.BARANG, ...bg.map(b => b.n)])].map(x => [x, x]), bg.filter(b => b.s).map(b => b.n), 'balut')}<form data-f="ekBarang" class="baris" style="align-items:end"><div class="isi">${medan('Barang lain', 'nama', '', 'required maxlength="40"')}</div><button class="btn biru" style="margin-bottom:12px">Tambah</button></form>
      <div class="baris"><button class="btn penuh" data-a="ekCutiBorang" data-v="${cutiId}">Ubah</button><button class="btn penuh" data-a="ekPadam" data-v="${cutiId}">Padam</button></div>`);
  }
  const ubahTrip = f => { const d = D.rekod.get(cutiId).data; X.simpanPercutian(cutiId, f(d)).then(() => { lukisTrip(); lukisCuti(); }); };

  /* ---------- Ringkasan ---------- */
  let thn = +iso().slice(0, 4);
  function lukisTahun() {
    const s = saya(), x = X.tahunan(s, thn), y = X.tahunan(dia(), thn, false), BLN = Array.from({ length: 12 }, (_, i) => tarikhPapar(`${thn}-${String(i + 1).padStart(2, '0')}-01`, { month: 'short' }));
    isi('ekn', `<div class="baris jarak"><button class="btn kecil" data-a="ekTahun" data-v="-1" aria-label="Tahun sebelum">‹</button><b>${thn}</b><button class="btn kecil" data-a="ekTahun" data-v="1" aria-label="Tahun seterusnya" ${thn >= +iso().slice(0, 4) ? 'disabled' : ''}>›</button></div>
      <div class="angka" style="margin-top:12px"><div><b>${x.sesi}</b><span>sesi</span></div><div><b>${no(x.minit, 0)}</b><span>minit</span></div><div><b>${x.hari}</b><span>hari aktif</span></div><div><b>${no(x.km)}</b><span>km</span></div></div>
      ${x.sesi ? `<div class="kad"><h3>Minit setiap bulan</h3>${G.bar({ tajuk: `Minit aktif ${thn}`, lajur: BLN.map((l, i) => ({ label: l, nilai: [x.bulan[i]] })), unit: 'minit', siri: [{ nama: nama(s), kelas: s }] })}</div><div class="kad">${x.terbaik >= 0 ? `<p>Bulan paling aktif: <b>${BLN[x.terbaik]}</b>, ${no(x.bulan[x.terbaik], 0)} minit.</p>` : ''}${x.kerap.length ? `<p>Paling kerap: ${x.kerap.map(([n, b]) => `${h(n)} (${b})`).join(', ')}.</p>` : ''}${x.berat !== null ? `<p>Berat berubah ${x.berat > 0 ? '+' : ''}${no(x.berat)} kg.</p>` : ''}${x.resepi ? `<p>${x.resepi} resepi berbeza dimakan.</p>` : ''}</div>` : '<p class="kosong">Tiada aktiviti direkod tahun ini.</p>'}
      <div class="kad"><h3>Berdua</h3><p>${h(nama(dia()))}: ${y.sesi} sesi, ${no(y.minit, 0)} minit, ${no(y.km)} km.</p><p>Jumlah berdua ${no(x.minit + y.minit, 0)} minit${x.sama ? `, termasuk ${x.sama} sesi bersama` : ''}.</p></div>`);
  }
  function lukisHariIni() {
    const s = saya(), t = iso(), m = P.ringkasan(s, t), k = K.sasaranKalori(s), b = B.hari(s, t), g = gulaHari(s, t), ib = I.hari(s, t), akt = K.aktiviti(s).filter(r => r.tarikh === t), min = Math.round(akt.reduce((a, r) => a + (r.data.minit || 0), 0)), menu = X.menuHari(t), puasa = R.mod(t) === 'ramadan', uz = I.uzur(s);
    const baris = (siap, tj, n, a, v) => `<li><span class="medal ${siap ? 'ada' : ''}" aria-hidden="true">${siap ? '✓' : ''}</span><button class="isi" data-a="${a}"${v ? ` data-v="${v}"` : ''}><b>${tj}</b><small>${n}</small></button></li>`;
    isi('eki', `<p class="redup">${tarikhPapar(t, { weekday: 'long', day: 'numeric', month: 'long' })}, ${I.hijriTeks(t)}</p><ul class="senarai">
      ${baris(min > 0, 'Senaman', min ? `${min} minit, ${akt.length} sesi` : K.dalamCuti(s, t) ? 'Mod sakit atau cuti' : 'Belum bersenam', 'sub', 'rekod')}
      ${baris(m.bil > 0, 'Makan', m.bil ? `${no(m.kal, 0)}${k ? ` daripada ${no(k.sasaran, 0)}` : ''} kcal, ${no(m.prot, 0)} g protein${g ? `, gula air ${no(g, 0)} g` : ''}` : 'Belum direkod', 'mkBuka', 'rekodmakan')}
      ${puasa ? '' : baris(b.air >= B.tetapan(s).air, 'Air', `${b.air || 0} / ${B.tetapan(s).air} gelas`, 'tbBuka')}
      ${baris(b.tidur >= 7, 'Tidur dan mood', `${b.tidur ? `${no(b.tidur)} jam` : 'Tidur belum diisi'}${b.mood ? `, mood ${B.MOOD[b.mood - 1][1].toLowerCase()}` : ''}`, 'tbBuka')}
      ${baris(uz || (ib.solat || []).length === 5, 'Ibadah', `${uz ? 'Hari period' : `${(ib.solat || []).length} / 5 solat`}${ib.quran ? `, ${ib.quran} muka al-Quran` : ''}`, 'ibBuka')}</ul>
      ${menu.length ? `<h2>Menu hari ini</h2><div class="kad">${menu.map(([n, a]) => `<p><b>${n}:</b> ${a.map(h).join(', ')}</p>`).join('')}</div>` : ''}<p class="redup">Dalam apps, ringkasan ini untuk anda sahaja.</p>`);
  }

  /* ---------- Kalendar ---------- */
  let bln = iso().slice(0, 7) + '-01', hariK = iso();
  function lukisKal() {
    const s = saya(), d = K.dariIso(bln), n = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(), pilih = { besar: I.hariBesar(bln, n - 1), nama }, semua = Array.from({ length: n }, (_, i) => { const t = tambahHari(bln, i); return [t, X.padaHari(s, t, pilih)]; });
    if (!hariK.startsWith(bln.slice(0, 7))) hariK = bln;
    const ini = semua.find(x => x[0] === hariK)[1], menu = X.menuHari(hariK), ada = new Set(semua.flatMap(x => x[1].map(y => y.j)));
    isi('ekk', `<div class="baris jarak"><button class="btn kecil" data-a="ekBulan" data-v="-1" aria-label="Bulan sebelum">‹</button><b>${besar(tarikhPapar(bln, { month: 'long', year: 'numeric' }))}</b><button class="btn kecil" data-a="ekBulan" data-v="1" aria-label="Bulan seterusnya">›</button></div>
      <div class="kalendar satu">${['Is', 'Se', 'Ra', 'Kh', 'Ju', 'Sa', 'Ah'].map(x => `<b>${x}</b>`).join('')}${'<em></em>'.repeat(bezaHari(K.isnin(bln), bln))}${semua.map(([t, x], i) => `<button data-a="ekHariK" data-v="${t}" class="${t === iso() ? 'ini' : ''}" aria-pressed="${t === hariK}" aria-label="${tarikhPapar(t)}${x.length ? `, ${x.length} perkara` : ''}">${i + 1}<span>${[...new Set(x.map(y => y.j))].map(j => `<i class="k-${j}"></i>`).join('')}</span></button>`).join('')}</div>
      ${ada.size ? `<p class="petunjuk satu">${Object.entries(X.JENIS).filter(([k]) => ada.has(k)).map(([k, x]) => `<span><i class="k-${k}"></i>${x}</span>`).join('')}</p>` : ''}
      <h2>${besar(tarikhPapar(hariK, { weekday: 'long', day: 'numeric', month: 'long' }))}</h2><p class="redup">${I.hijriTeks(hariK)}${I.hijri(hariK).rasmi ? '' : ' (jangkaan)'}</p><ul class="senarai">${ini.map(x => `<li><i class="titik k-${x.j}"></i>${x.a ? `<button class="isi" data-a="${x.a}"${x.v ? ` data-v="${x.v}"` : ''}>${h(x.x)}</button>` : `<div class="isi">${h(x.x)}</div>`}</li>`).join('')}${menu.map(([m, a]) => `<li><div class="isi"><b>${m}</b><small>${a.map(h).join(', ')}</small></div></li>`).join('')}${ini.length || menu.length ? '' : '<li class="kosong">Tiada apa-apa pada hari ini.</li>'}</ul>`);
  }

  mkn.berduaTambahan = () => kump('Buat bersama', [{ a: 'ekDating', i: 'berdua', t: 'Idea dating sihat', n: 'Aktif dan jimat' }, { a: 'ekRoda', i: 'bintang', t: 'Roda pilihan', n: 'Biar roda tentukan' }, { a: 'ekCuti', i: 'matahari', t: 'Percutian aktif', n: 'Rancang hari dan barang' }, { a: 'ekPenting', i: 'kalendar', t: 'Tarikh penting' }, { a: 'ekPeta', i: 'graf', t: 'Peta aktiviti berdua' }, { a: 'ekTahunBuka', i: 'trofi', t: 'Ringkasan setahun' }]);

  Object.assign(aksi, {
    ekBelakang: () => helai('Sakit belakang', `<div class="kad amaran"><p><b>Jumpa doktor segera</b> jika kebas di celah paha, kaki lemah, hilang kawalan kencing atau berak, demam, sakit selepas jatuh, atau sakit kuat pada waktu malam.</p></div><h2>Hari sedang sakit</h2><ul class="senarai"><li><div class="isi"><b>Regangan pinggang</b><small>Gerakan lembut, 4 minit</small></div><button class="btn utama kecil" data-a="regangMula" data-v="belakang">Mula</button></li></ul><h2>Kuatkan semula</h2>${senaraiCycle(X.BELAKANG, 'BELAKANG')}<p class="redup" style="margin-top:12px">Kekal aktif biasanya lebih baik daripada baring lama. Rasa tegang tidak mengapa, berhenti jika sakit bertambah atau menjalar ke kaki.</p>`),
    ekHujan: () => helai('Senaman hari hujan', `<p class="redup" style="margin-bottom:8px">Semua boleh dibuat di dalam rumah.</p>${senaraiCycle(X.HUJAN, 'HUJAN')}`),
    ekCycle: (v, d) => senam.bina({ ...X.cycleSiap(X[v === 'HUJAN' ? 'HUJAN' : 'BELAKANG'][+d.i], cedera()) }),
    ekRumah: () => { helai('Kerja rumah', '<div id="ekr"></div>'); lukisRumah(); }, ekRumahMinit: v => { rm = +v; lukisRumah(); },
    async ekRumahSimpan(v, _, b) { b.disabled = true; await X.simpanRumah(saya(), +v, rm); b.disabled = false; lukis(); toast(`${X.RUMAH[+v][0]}, ${rm} minit direkod`); },
    ekDating: () => { kocokDating(); helai('Idea dating sihat', '<div id="ekd"></div>'); lukisDating(); }, ekDatingJenis: v => { dt.jenis = v; kocokDating(); lukisDating(); }, ekDatingLain: () => { kocokDating(); lukisDating(); },
    ekDatingPilih: v => { const t = tambahHari(iso(), (6 - K.dariIso(iso()).getDay() + 7) % 7); helai('Tetapkan hari', `<form data-f="ekDating"><p style="margin-bottom:12px"><b>${h(v)}</b></p><input type="hidden" name="idea" value="${h(v)}">${medan('Hari', 'tarikh', t, `type="date" min="${iso()}" required`)}<button class="btn utama penuh">Simpan</button></form><p class="redup" style="margin-top:10px">Muncul pada hari itu di telefon kedua-duanya.</p>`); },
    ekRoda: () => { rd.hasil = ''; helai('Roda pilihan', '<div id="eko"></div>'); lukisRoda(); }, ekRodaSet: v => { rd = { nama: v, sudut: 0, hasil: '' }; lukisRoda(); },
    ekPutar(_, __, b) { const p = pilihanRoda(), e = $('#ekroda'), { i, sudut } = X.putar(p.length, rd.sudut), set = rd; b.disabled = true; const pantas = matchMedia('(prefers-reduced-motion: reduce)').matches; e.style.transition = pantas ? 'none' : 'transform 3s cubic-bezier(.12,.7,.1,1)'; e.style.transform = `rotate(${sudut}deg)`; setTimeout(() => { if (rd !== set) return; rd.sudut = sudut; rd.hasil = p[i]; lukisRoda(); navigator.vibrate?.(60); }, pantas ? 100 : 3100); },
    ekPenting: () => { helai('Tarikh penting', '<div id="ekp"></div>'); lukisPenting(); },
    ekPentingBaru: v => { const r = v && D.rekod.get(v); helai(r ? 'Ubah tarikh' : 'Tambah tarikh', `<form data-f="ekPenting" data-id="${v || ''}">${medan('Nama', 'nama', r?.data.nama, 'required maxlength="60" placeholder="Contoh: Ulang tahun kahwin"')}${medan('Tarikh asal', 'tarikh', r?.tarikh, 'type="date" required')}${suis('Ulang setiap tahun', 'ulang', r?.data.ulang ?? true)}<button class="btn utama penuh">Simpan</button></form>${r ? `<button class="teksbtn bahaya" data-a="ekPadam" data-v="${v}">Padam</button>` : ''}`); },
    ekPeta: () => { pilihT = ''; helai('Peta aktiviti berdua', '<div id="ekm"></div>'); lukisPeta(); }, ekHariPeta: v => { const y = $('.petaskrol').scrollLeft; pilihT = v; lukisPeta(); $('.petaskrol').scrollLeft = y; },
    ekCuti: () => { helai('Percutian aktif', '<div id="ekc"></div>'); lukisCuti(); },
    ekCutiBorang: v => { const d = v ? D.rekod.get(v).data : {}; helai(v ? 'Ubah percutian' : 'Rancang percutian', `<form data-f="ekCuti" data-id="${v || ''}">${medan('Ke mana', 'nama', d.nama, 'required maxlength="60"')}<div class="dua">${medan('Pergi', 'mula', d.mula, 'type="date" required')}${medan('Balik', 'tamat', d.tamat, 'type="date" required')}</div>${nombor('Bajet (RM, jika ada)', 'bajet', d.bajet, 'min="0" max="1000000" step="1"')}<p class="ralat"></p><button class="btn utama penuh">Simpan</button></form>`); },
    ekCutiBuka: v => { cutiId = v; cutiHari = ''; helai(D.rekod.get(v).data.nama, '<div id="ekt"></div>'); lukisTrip(); }, ekTripHari: v => { cutiHari = v; lukisTrip(); },
    ekTripTambah: v => ubahTrip(d => ({ rancang: { ...d.rancang, [cutiHari]: [...(d.rancang[cutiHari] || []), v].slice(0, 12) } })), ekTripBuang: (_, x) => ubahTrip(d => ({ rancang: { ...d.rancang, [cutiHari]: d.rancang[cutiHari].filter((_, i) => i !== +x.i) } })),
    ekBarang: v => ubahTrip(d => { const b = d.barang || [], a = b.find(x => x.n === v); return { barang: a ? b.map(x => x === a ? { ...x, s: !x.s } : x) : [...b, { n: v, s: true }].slice(0, 80) }; }),
    async ekPadam(v) { if (!confirm('Padam? Ia turut dipadam pada telefon pasangan.')) return; await D.padam(v); aksi.tutup(); lukisPenting(); lukisCuti(); lukisKal(); lukis(); },
    ekTahunBuka: () => { thn = +iso().slice(0, 4); helai('Ringkasan setahun', '<div id="ekn"></div>'); lukisTahun(); }, ekTahun: v => { thn += +v; lukisTahun(); },
    ekHariIni: () => { helai('Hari ini', '<div id="eki"></div>'); lukisHariIni(); },
    ekKal: () => { bln = iso().slice(0, 7) + '-01'; hariK = iso(); helai('Kalendar', '<div id="ekk"></div>'); lukisKal(); }, ekHariK: v => { hariK = v; lukisKal(); }, ekBulan: v => { const d = K.dariIso(bln); d.setMonth(d.getMonth() + +v); bln = iso(d); lukisKal(); },
    ekTangga: () => { ubahT('tanpaTangga', !T().tanpaTangga); senam.semula(); }
  });
  const tutupLukis = t => { aksi.tutup(); for (const f of [lukisPenting, lukisCuti, lukisTrip, lukisKal]) f(); lukis(); toast(t || 'Disimpan'); };
  Object.assign(borang, {
    async ekDating(d) { await E.simpan('rehat', { idea: d.idea }, `rehat-${d.tarikh}`, d.tarikh); tutupLukis('Hari dating disimpan'); },
    async ekRoda(d) { ubahT('roda', [...new Set(d.teks.split('\n').map(x => x.trim().slice(0, 24)).filter(Boolean))].slice(0, 12)); rd = { nama: 'Sendiri', sudut: 0, hasil: '' }; lukisRoda(); },
    async ekPenting(d, f) { await E.simpan('tarikhpenting', { nama: d.nama.trim(), ulang: !!d.ulang }, f.dataset.id || undefined, d.tarikh); tutupLukis(); },
    async ekCuti(d, f) { await X.simpanPercutian(f.dataset.id, { nama: d.nama.trim(), mula: d.mula, tamat: d.tamat, bajet: d.bajet || 0 }); tutupLukis(); },
    async ekTrip(d) { aksi.ekTripTambah(d.nama.trim()); }, async ekBarang(d) { aksi.ekBarang(d.nama.trim()); }
  });
  // Helaian ini dilukis semula bila pengguna kembali daripada rekod lain.
  const segar = () => { if ($('#eki')) lukisHariIni(); if ($('#ekk')) lukisKal(); };
  return {
    segar,
    /** Naik atau turun satu tahap jika perlu, dan pulangkan tetapan Auto. */
    tangga() {
      if (T().tanpaTangga) return null;
      const t = X.tangga(), g = X.kiraTangga(saya(), t), i = t.i + g; if (g || !T().tangga) ubahT('tangga', { i, sejak: g ? Date.now() : t.sejak });
      const [tahap, intensiti] = X.TANGGA[i]; if (T().autoTahap !== tahap) ubahT('autoTahap', tahap);
      if (g) toast(g > 0 ? 'Senaman naik satu tahap' : 'Senaman diringankan satu tahap');
      return { intensiti };
    },
    setTahap: v => { if (!T().tanpaTangga) ubahT('tangga', { i: X.TANGGA.findIndex(([a, b]) => a === v && (v !== 2 || b === 'sederhana')), sejak: Date.now() }); },
    nota: () => T().tanpaTangga ? '<p class="redup">Tahap tidak berubah sendiri. <button type="button" class="teksbtn" data-a="ekTangga">Hidupkan</button></p>' : `<p class="redup">Tahap ${X.tangga().i + 1} daripada ${X.TANGGA.length}. Naik sendiri bila sesi terasa ringan. <button type="button" class="teksbtn" data-a="ekTangga">Matikan</button></p>`,
    hujan: () => { const c = cuacaKini(); return X.hujan(c) ? `<div class="kad baris"><div class="isi"><b>Hujan di luar?</b><p class="redup">Peluang hujan ${c.hujan ?? '–'}%. Bersenam di dalam rumah.</p></div><button class="btn biru kecil" data-a="ekHujan">Pilih</button></div>` : ''; },
    utama: () => X.pentingAkan(iso(), 7).slice(0, 2).map(x => `<div class="kad baris"><div class="isi"><b>${h(x.nama)}</b><p class="redup">${x.lagi ? `${x.lagi} hari lagi` : 'Hari ini'}${x.ke > 0 ? `, kali ke-${x.ke}` : ''}</p></div><button class="btn kecil" data-a="ekDating">Idea</button></div>`).join('')
  };
}
