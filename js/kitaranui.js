// Paparan kitaran dan jadual sekolah.
import * as D from './data.js';
import * as K from './kira.js';
import * as C from './kitaran.js';
import * as S from './sekolah.js';
import * as P from './rancang.js';
import * as M from './makan.js';
import { dalamRamadan } from './ramadan.js';

const { iso, tarikhPapar, tambahHari, no } = K;
const AMARAN = 'Anggaran sahaja, bukan cara cegah kehamilan.';

export function pasang(alat, mkn) {
  const { aksi, borang, helai, h, saya, dia, nama, simpanProfil, cip, medan, nombor, pilihan, suis, lukis, siapSimpan, toast, $, besar } = alat;
  const { isi } = mkn;
  let bulan = iso().slice(0, 7) + '-01', hariK = null;
  const julat = (a, b) => a === b ? tarikhPapar(a) : `${tarikhPapar(a)} hingga ${tarikhPapar(b)}`;
  const semua = () => { lukisKitaran(); lukisHari(); lukisSekolah(); lukis(); };

  /* ---------- Kitaran ---------- */
  function ringkas(s) {
    const kini = iso(), p = C.period(s)[0]?.data, j = C.jangka(s);
    if (!p) return 'Belum ada rekod.';
    if (C.dalamPeriod(s, kini)) return `Period hari ke-${K.bezaHari(p.mula, kini) + 1}`;
    if (C.tetapan(s).jeda) return 'Jangkaan sedang dijeda.';
    if (!j) return `Period terakhir ${tarikhPapar(p.mula)}. Rekod sudah lama, jadi tiada jangkaan.`;
    return j.lewat ? `Dijangka ${tarikhPapar(j.mula)}, sudah lewat ${j.lewat} hari` : `Period dijangka ${tarikhPapar(j.mula)}, ${K.bezaHari(kini, j.mula)} hari lagi`;
  }
  function lukisKitaran() {
    if (!$('#ktr') || !isteri()) return;
    const s = saya(), kini = iso(), t = C.tetapan(s), j = C.jangka(s), k = C.kiraan(s), ps = C.period(s), kiniP = ps[0] && C.dalamPeriod(s, kini) && !ps[0].data.tamat, d = K.dariIso(bulan), n = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
    const sel = Array.from({ length: n }, (_, i) => { const x = tambahHari(bulan, i), p = C.dalamPeriod(s, x), jj = j && !p && x > kini && x >= j.mula && x <= j.tamat, sb = j?.subur && !p && x >= j.subur.mula && x <= j.subur.tamat, ada = C.hari(s, x), log = ada.aliran || ada.mood?.length || ada.simptom?.length || ada.nota;
      return `<button data-a="ktHari" data-v="${x}" class="${p ? 'pd' : jj ? 'jk' : sb ? 'sb' : ''} ${x === kini ? 'ini' : ''}" ${x > kini ? 'disabled' : ''} aria-label="${tarikhPapar(x)}${p ? ', period' : jj ? ', jangkaan period' : sb ? ', anggaran subur' : ''}${log ? ', ada catatan' : ''}">${i + 1}${log ? '<i></i>' : ''}</button>`; }).join('');
    isi('ktr', `<div class="kad"><h3>${ringkas(s)}</h3>${j && j.awal !== j.akhir ? `<p class="redup">Period seterusnya mungkin antara ${julat(j.awal, j.akhir)}.</p>` : ''}${j?.subur ? `<p>Anggaran hari subur ${julat(j.subur.mula, j.subur.tamat)}</p>` : ''}
        <div class="baris balut" style="margin-top:12px">${kiniP ? '<button class="btn utama penuh" data-a="ktTamat">Period tamat hari ini</button>' : C.dalamPeriod(s, kini) ? '' : '<button class="btn utama penuh" data-a="ktMula">Period bermula hari ini</button>'}<button class="btn penuh" data-a="ktHari" data-v="${kini}">Catat hari ini</button></div></div>
      ${j ? `<div class="kad amaran"><b>${AMARAN}</b><p class="redup">${k.bil < 3 ? `Jangkaan daripada ${k.bil ? `${k.bil} kitaran sahaja` : `kitaran ${k.kitar} hari yang ditetapkan`}. Lebih tepat selepas tiga kitaran.` : 'Kitaran boleh berubah kerana stres, sakit, perjalanan atau ubat.'}</p></div>` : ''}
      ${(mkn.periodTanda || C.perhatian)(s).map(x => `<div class="kad amaran"><p>${x}</p><p class="redup">Jika berterusan atau anda risau, bincang dengan doktor.</p></div>`).join('')}
      <div class="kad"><div class="baris jarak"><button class="btn kecil" data-a="ktBulan" data-v="-1" aria-label="Bulan sebelum">‹</button><b>${besar(tarikhPapar(bulan, { month: 'long', year: 'numeric' }))}</b><button class="btn kecil" data-a="ktBulan" data-v="1" aria-label="Bulan seterusnya">›</button></div>
        <div class="kalendar kitar">${['Is', 'Se', 'Ra', 'Kh', 'Ju', 'Sa', 'Ah'].map(x => `<b>${x}</b>`).join('')}${'<em></em>'.repeat(K.bezaHari(K.isnin(bulan), bulan))}${sel}</div><p class="petunjuk"><span class="pd"></span>Period <span class="jk"></span>Jangkaan <span class="sb"></span>Anggaran subur</p></div>
      ${mkn.periodTambahan?.() || ''}
      <h2>Rekod period</h2><ul class="senarai">${ps.slice(0, 12).map(r => `<li><button class="isi" data-a="ktPeriod" data-v="${r.id}"><b>${tarikhPapar(r.data.mula, { day: 'numeric', month: 'short', year: 'numeric' })}</b><small>${r.data.tamat ? `${K.bezaHari(r.data.mula, r.data.tamat) + 1} hari, tamat ${tarikhPapar(r.data.tamat)}` : 'Tarikh tamat belum diisi'}</small></button></li>`).join('') || '<li class="kosong">Tambah tarikh period terakhir untuk mula.</li>'}</ul>
      ${k.bil ? `<p class="redup" style="margin-top:8px">Purata kitaran ${k.kitar} hari, period ${k.tempoh} hari.</p>` : ''}
      <button class="btn penuh" style="margin:12px 0" data-a="ktPeriod">Tambah tarikh lepas</button>
      <p class="redup" style="margin-top:12px">${t.kongsi && Object.values(t.kongsi).some(Boolean) ? `${h(nama(dia()))} hanya nampak perkara yang anda pilih.` : `${h(nama(dia()))} tidak nampak apa-apa daripada halaman ini.`} Ubah di Tetapan, Perkongsian period.${D.meta.sesi.lokal ? '' : ' Data disimpan dalam Google Sheets, jadi sesiapa yang boleh membuka Sheet itu boleh membacanya di sana.'}</p>`);
  }
  function lukisHari() {
    if (!$('#kth') || !hariK) return;
    const s = saya(), d = C.hari(s, hariK);
    isi('kth', `<p class="label">Aliran</p>${cip('ktAliran', C.ALIRAN.map((x, i) => [i, x || 'Tiada']), d.aliran || 0, 'balut')}<p class="label">Simptom</p>${cip('ktSimptom', C.SIMPTOM.map(x => [x, x]), d.simptom || [], 'balut')}<p class="label">Mood</p>${cip('ktMood', C.MOOD.map(x => [x, x]), d.mood || [], 'balut')}${mkn.periodHari?.(s, hariK) || ''}
      <form data-f="ktNota"><label>Nota<textarea name="nota" maxlength="500">${h(d.nota)}</textarea></label><button class="btn utama penuh">Siap</button></form>${d.aliran > 1 && !C.dalamPeriod(s, hariK) ? '<div class="kad amaran" style="margin-top:12px"><p>Hari ini belum masuk dalam mana-mana period.</p><button class="btn kecil" data-a="ktMulaPada">Period bermula pada hari ini</button></div>' : ''}`);
  }
  async function mulaPada(t) {
    await C.simpanPeriod(saya(), t, ''); semua();
    toast('Period direkod');
  }
  const cuba = f => async (...a) => { try { await f(...a); } catch (e) { toast(e.message); } };

  function kadPasangan() {
    const d = C.dikongsi(dia());
    if (!d) return '';
    const kini = iso(), x = [];
    if (d.period) x.push(`Sedang period sejak ${tarikhPapar(d.period.mula)}.`);
    if (d.jangka && d.jangka.akhir >= kini && !d.period) x.push(`Period dijangka ${tarikhPapar(d.jangka.mula)}.`);
    if (d.subur && d.subur.tamat >= kini) x.push(`Anggaran hari subur ${julat(d.subur.mula, d.subur.tamat)}. ${AMARAN}`);
    if (d.hari === kini && d.mood) x.push(`Mood: ${d.mood.map(h).join(', ')}.`);
    if (d.hari === kini && d.simptom) x.push(`Simptom: ${d.simptom.map(h).join(', ')}.`);
    return `<div class="kad"><h3>${h(nama(dia()))}</h3>${x.map(y => `<p>${y}</p>`).join('') || '<p class="redup">Tiada maklumat baru dikongsi hari ini.</p>'}</div>`;
  }

  /* ---------- Jadual sekolah ---------- */
  function lukisSekolah() {
    if (!$('#skl')) return;
    const t = S.tetapan(), { baik, ralat } = S.senarai(), kini = iso(), akan = baik.filter(c => c.tamat >= kini);
    isi('skl', `<form data-f="sekolah">${suis('Hidupkan mod hari sekolah', 'hidup', t.hidup)}${pilihan('Untuk siapa', 'siapa', [['berdua', 'Berdua'], ['a', nama('a')], ['b', nama('b')]], t.siapa)}${pilihan('Hujung minggu sekolah', 'weekend', [['sa', 'Sabtu dan Ahad'], ['js', 'Jumaat dan Sabtu']], t.weekend)}${nombor('Minit senaman pada hari sekolah', 'minit', t.minit, 'min="5" max="60" step="1" required')}<p class="redup" style="margin-bottom:12px">Pada hari sekolah, Auto senaman lebih pendek dan auto menu mengutamakan bekal dan masakan bawah 40 minit. Tetapan ini dikongsi.</p><button class="btn utama penuh">Simpan</button></form>
      <h2>Cuti akan datang</h2><ul class="senarai">${akan.slice(0, 40).map(c => `<li><div class="isi"><b>${h(c.nama)}</b><small>${S.jenisTeks[c.jenis]}, ${julat(c.mula, c.tamat)}</small></div></li>`).join('') || `<li class="kosong">Belum ada tarikh.${t.hidup ? ' Semua hari selain hujung minggu dianggap hari sekolah.' : ''}</li>`}</ul>
      ${ralat.map(x => `<p class="ralat">${h(x)}</p>`).join('')}<div class="kad" style="margin-top:12px"><h3>Isi tarikh dalam Google Sheets</h3>${D.meta.sesi.lokal ? '<p class="redup">Sambung ke Google dahulu di Tetapan.</p>' : '<p>Buka <b>SihatBerdua Data</b>, tab <b>JADUAL SEKOLAH</b>. Satu baris bagi setiap cuti.</p><p class="redup">Mula dan Tamat: 20/3/2027. Jenis: Cuti sekolah, Cuti umum atau Acara. Ikut takwim rasmi negeri anda.</p><button class="btn penuh" style="margin-top:10px" data-a="skAmbil">Ambil sekarang</button>'}</div>`);
  }
  function utama() {
    const s = saya(), kini = iso(), t = S.tetapan(); let x = '';
    if (t.hidup && S.untuk(s)) {
      const c = S.cutiPada(kini), a = S.akan(kini, 30), esok = S.seterusnya(kini), sklEsok = esok === tambahHari(kini, 1), hariBekal = S.hariSekolah(kini) && new Date().getHours() < 12 ? kini : sklEsok ? esok : '', bekal = hariBekal && !dalamRamadan(hariBekal) ? P.isiSlot(hariBekal, 'T').map(M.dapat).filter(r => r.tag.includes('bekal')) : [];
      const nota = [a ? `${h(a.nama)} dalam ${K.bezaHari(kini, a.mula)} hari.` : '', bekal.length ? `Bekal ${hariBekal === kini ? 'hari ini' : 'esok'}: ${bekal.map(r => h(r.nama)).join(', ')}.` : ''].filter(Boolean).join(' ');
      if (S.hariSekolah(kini)) x += `<div class="kad baris"><div class="isi"><b>Hari sekolah</b><p class="redup">Senaman pendek ${no(t.minit)} minit sudah cukup. ${nota}</p></div>${hariBekal && !dalamRamadan(hariBekal) ? '<button class="btn kecil" data-a="mkBuka" data-v="bekal">Bekal</button>' : ''}</div>`;
      else if (c) x += `<div class="kad"><b>${h(c.nama)}</b><p class="redup">${S.jenisTeks[c.jenis]} hingga ${tarikhPapar(c.tamat)}.${esok ? ` Sekolah semula ${tarikhPapar(esok, { weekday: 'long', day: 'numeric', month: 'short' })}.` : ''}</p></div>`;
      else if (nota) x += `<div class="kad"><p>${nota}</p></div>`;
    }
    if (isteri() && C.tetapan(s).utama) x += `<div class="kad baris"><div class="isi"><b>${ringkas(s)}</b>${C.jangka(s) ? `<p class="redup">${AMARAN}</p>` : ''}</div><button class="btn kecil" data-a="ktBuka">Buka</button></div>`;
    return x;
  }
  const isteri = () => D.profil(saya()).jantina === 'P';
  // Pengguna yang tidak merekod period: tunjuk perkara yang pasangan pilih untuk kongsi, atau tanya dahulu jika jantina belum diisi.
  const bukanSaya = () => {
    if (!D.profil(saya()).jantina) return `<div class="kad"><h3>Siapa yang guna telefon ini?</h3><p class="redup">Rekod period dibuka untuk perempuan. Jawapan ini disimpan dalam profil anda.</p><div class="baris" style="margin-top:12px"><button class="btn utama penuh" data-a="ktJantina" data-v="P">Perempuan</button><button class="btn penuh" data-a="ktJantina" data-v="L">Lelaki</button></div></div>`;
    const n = h(nama(dia()));
    return kadPasangan() || `<div class="kad"><h3>Belum ada yang dikongsi</h3><p class="redup">${n} merekod period dalam telefon sendiri dan memilih apa yang dikongsi di Tetapan, Perkongsian period.</p></div>`;
  };

  mkn.BUKA.bekal = () => mkn.bukaSenarai({ tag: ['bekal'] }, 'Bekal sekolah');
  Object.assign(aksi, {
    ktSegar: () => { lukisKitaran(); lukisHari(); },
    ktBuka: () => { bulan = iso().slice(0, 7) + '-01'; helai('Period', `<div id="ktr">${isteri() ? '' : bukanSaya()}</div>${isteri() ? kadPasangan() : ''}`); lukisKitaran(); },
    async ktJantina(v) { await simpanProfil({ jantina: v }); $('#ktr').innerHTML = isteri() ? '' : bukanSaya(); lukisKitaran(); lukis(); },
    ktBulan: v => { const d = K.dariIso(bulan); d.setMonth(d.getMonth() + +v); bulan = iso(d); lukisKitaran(); },
    ktMula: cuba(() => mulaPada(iso())), ktMulaPada: cuba(() => mulaPada(hariK)),
    ktTamat: cuba(async () => { const p = C.period(saya())[0]; await C.simpanPeriod(saya(), p.data.mula, iso(), p.id); semua(); toast('Tarikh tamat disimpan'); }),
    ktHari: v => { hariK = v; helai(tarikhPapar(v, { weekday: 'long', day: 'numeric', month: 'long' }), '<div id="kth"></div>', { bilaTutup: () => { hariK = null; } }); lukisHari(); },
    ktAliran: v => catat({ aliran: +v }), ktSimptom: v => catat({ simptom: togol('simptom', v) }), ktMood: v => catat({ mood: togol('mood', v) }),
    ktPeriod(v) { const d = v ? D.rekod.get(v).data : {}; helai(v ? 'Ubah period' : 'Tambah period', `<form data-f="ktPeriod" data-id="${v || ''}">${medan('Tarikh mula', 'mula', d.mula, `type="date" max="${iso()}" required`)}${medan('Tarikh tamat', 'tamat', d.tamat, `type="date" max="${iso()}"`)}<p class="redup" style="margin-bottom:12px">Biarkan tarikh tamat kosong jika masih period.</p><p class="ralat"></p><button class="btn utama penuh">Simpan</button></form>${v ? `<button class="teksbtn bahaya" data-a="ktBuang" data-v="${v}">Padam</button>` : ''}`); },
    async ktBuang(v) { if (!confirm('Padam rekod period ini?')) return; await C.buangPeriod(saya(), v); aksi.tutup(); semua(); },
    ktTetapan() { const s = saya(), t = C.tetapan(s), g = t.kongsi || {}; helai('Perkongsian period', `<form data-f="ktTetapan"><h3>Apa yang ${h(nama(dia()))} boleh nampak</h3><p class="redup">Semua ditutup pada mulanya. Nota tidak pernah dikongsi.</p>${C.PILIHAN_KONGSI.map(([k, n]) => suis(n, 'k_' + k, g[k])).join('')}<h2>Paparan</h2>${suis('Tunjuk di halaman Utama saya', 'utama', t.utama)}${pilihan('Ingatkan di halaman Utama sebelum period', 'ingat', [[0, 'Tidak'], [1, '1 hari sebelum'], [2, '2 hari sebelum'], [3, '3 hari sebelum'], [5, '5 hari sebelum'], [7, '7 hari sebelum']], t.ingat || 0)}${suis('Jeda jangkaan', 'jeda', t.jeda)}<p class="redup" style="margin-bottom:12px">Jeda jika hamil, menyusu, selepas keguguran, menopaus atau menggunakan perancang keluarga berhormon.</p><div class="dua">${nombor('Panjang kitaran biasa (hari)', 'kitar', t.kitar || 28, 'min="15" max="60" step="1" required')}${nombor('Lama period biasa (hari)', 'tempoh', t.tempoh || 5, 'min="1" max="15" step="1" required')}</div><p class="redup" style="margin-bottom:12px">Digunakan sehingga ada rekod anda sendiri.</p><button class="btn utama penuh">Simpan</button></form>`); },
    skBuka: () => { helai('Jadual sekolah', '<div id="skl"></div>'); lukisSekolah(); },
    async skAmbil(_, __, b) { b.disabled = true; try { toast(await mkn.rujukan(true) ? `${D.meta.rujukan.cuti.length} baris diterima` : 'Tiada internet'); } catch (e) { toast(e.message); } semua(); }
  });
  const togol = (k, v) => { const a = C.hari(saya(), hariK)[k] || []; return a.includes(v) ? a.filter(x => x !== v) : [...a, v]; };
  const catat = async d => { await C.simpanHari(saya(), hariK, d); await C.kongsi(saya()); semua(); };
  Object.assign(borang, {
    async ktNota(d) { if ((C.hari(saya(), hariK).nota || '') !== d.nota.trim()) await C.simpanHari(saya(), hariK, { nota: d.nota.trim() }); aksi.tutup(); semua(); toast('Disimpan'); },
    async ktPeriod(d, f) { await C.simpanPeriod(saya(), d.mula, d.tamat, f.dataset.id || undefined); aksi.tutup(); semua(); toast('Disimpan'); },
    async ktTetapan(d) { await C.simpanTetapan(saya(), { kongsi: Object.fromEntries(C.PILIHAN_KONGSI.map(([k]) => [k, !!d['k_' + k]])), utama: !!d.utama, ingat: +d.ingat || 0, jeda: !!d.jeda, kitar: d.kitar, tempoh: d.tempoh }); await C.kemas(saya()); siapSimpan(); lukisKitaran(); },
    async sekolah(d) { await S.simpanTetapan({ hidup: !!d.hidup, siapa: d.siapa, weekend: d.weekend, minit: d.minit }); semua(); toast('Disimpan'); }
  });
  return { utama, isteri, segar: async () => { if (D.meta.sesi && isteri()) await C.kemas(saya()); }, minitSekolah: () => S.hariSekolah(iso()) && S.untuk(saya()) ? S.tetapan().minit : 0 };
}
