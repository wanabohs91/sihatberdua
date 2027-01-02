import * as D from './data.js';
import * as K from './kira.js';
import { SENAMAN, PETA, OTOT, ALAT, TAHAP, INTENSITI, CEDERA, KARDIO, CABARAN, ADA_KG, perluElak } from './senaman.js';
import { main as mainAnim, ANIM, setGaya } from './animasi.js';
import { LAJU, TERANG } from './rentak.js';
import { kad as kadMuka, bandar } from './muka.js';
import { jam as jamSolat, baki, namaZon } from './ramadanui.js';
import { Sesi, binaLangkah, jumlahSaat, hidupkanBunyi, sebut, bip, suaraAda } from './pemasa.js';
import * as G from './graf.js';
import { pasang as pasangRamadan } from './ramadanui.js';
import { pasang as pasangMakan } from './makanui.js';
import { pasang as pasangResepi } from './resepiui.js';
import { pasang as pasangRancang } from './rancangui.js';
import { pasang as pasangKitaran } from './kitaranui.js';
import { ikon, kump, ubin } from './susun.js';
import { pasang as pasangLatihan } from './latihanui.js';
import { pasang as pasangBerdua } from './berduaui.js';
import { pasang as pasangKesihatan } from './kesihatanui.js';
import { pasang as pasangBadan } from './badanui.js';
import * as N from './badan.js';
import { pasang as pasangDapur } from './dapurui.js';
import { pasang as pasangIbadah } from './ibadahui.js';
import { pasang as pasangSihat } from './sihatui.js';
import { pasang as pasangKalis } from './kalisui.js';
import { pasang as pasangLatih } from './latihui.js';
import { pasang as pasangGim } from './gimui.js';
import { pasang as pasangBelajar } from './belajarui.js';
import { pasang as pasangDuit } from './duitui.js';
import { pasang as pasangNiaga } from './niagaui.js';
import { pasang as pasangLuar } from './luarui.js';
import { pasang as pasangHarian } from './harianui.js';
import { pasang as pasangBahasa } from './bahasaui.js';
import { pasang as pasangIlmu, notaKafein } from './ilmuui.js';
import { pasang as pasangHiit } from './hiitui.js';
import { pasang as pasangEkstra } from './ekstraui.js';
import { pasang as pasangFoto } from './foto.js';
import { pasang as pasangAI } from './menuai.js';
import { mod as modPuasa } from './ramadan.js';

const { meta } = D, { iso, no, tarikhPapar } = K;
const $ = (s, a = document) => a.querySelector(s);
const h = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const besar = s => s[0].toUpperCase() + s.slice(1);
const saya = () => meta.sesi?.siapa || 'a';
const dia = () => saya() === 'a' ? 'b' : 'a';
const nama = s => s === 'berdua' ? 'Berdua' : D.profil(s).nama || meta.nama[s] || (s === 'a' ? 'Profil 1' : 'Profil 2');
const T = () => meta.tetapan;

const ui = { hal: 'utama', cari: '', alat: '', otot: '', tahap: '', pilih: [], had: 30, julat: 'bulan', siapa: null, paceAkt: 'Joging', terkunci: true };
const alatPilih = () => T().alat || ['bodyweight', 'kettlebell'];

/* ---------- Pembantu paparan ---------- */

let jamToast;
function toast(t) {
  $('#toast').innerHTML = `<span>${h(t)}</span>`;
  clearTimeout(jamToast);
  jamToast = setTimeout(() => { $('#toast').innerHTML = ''; }, 3200);
}
const seg = (aksi, pilihan, kini) => `<div class="seg">${pilihan.map(([v, t]) => `<button data-a="${aksi}" data-v="${h(v)}" aria-pressed="${v === kini}">${h(t)}</button>`).join('')}</div>`;
const cip = (aksi, pilihan, kini, kelas = '') => `<div class="cip ${kelas}">${pilihan.map(([v, t]) => `<button type="button" data-a="${aksi}" data-v="${h(v)}" aria-pressed="${Array.isArray(kini) ? kini.includes(v) : v === kini}">${h(t)}</button>`).join('')}</div>`;
const medan = (label, n, nilai = '', x = '') => `<label>${label}<input name="${n}" value="${h(nilai)}" ${x}></label>`;
const nombor = (label, n, nilai, x = 'min="0" step="any"') => medan(label, n, nilai ?? '', `type="number" inputmode="decimal" ${x}`);
const pilihan = (label, n, senarai, kini) => `<label>${label}<select name="${n}">${senarai.map(([v, t]) => `<option value="${h(v)}" ${String(v) === String(kini) ? 'selected' : ''}>${h(t)}</option>`).join('')}</select></label>`;
const suis = (label, n, on) => `<label class="suis"><input type="checkbox" name="${n}" ${on ? 'checked' : ''}>${label}</label>`;
const untukSiapa = kini => pilihan('Untuk siapa', 'pemilik', [[saya(), nama(saya())], [dia(), nama(dia())], ['berdua', 'Berdua']], kini);
const nilaiBorang = f => {
  const o = Object.fromEntries(new FormData(f));
  f.querySelectorAll('input[type=number]').forEach(i => { if (i.name) o[i.name] = i.value === '' ? null : +i.value; });
  f.querySelectorAll('input[type=checkbox]').forEach(i => { if (i.name && !i.value.startsWith('v:')) o[i.name] = i.checked; });
  return o;
};

/* Helaian penuh di atas halaman. Butang kembali telefon menutupnya. */
const timbunan = [];
function helai(tajuk, isi, x = {}) {
  const el = document.createElement('section');
  el.className = 'helai';
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-label', tajuk);
  el.innerHTML = `<div class="dalam"><div class="kepala-h"><h1>${h(tajuk)}</h1><button class="btn kecil" data-a="tutup">Tutup</button></div><div class="badan">${isi}</div></div>`;
  $('#lapis').append(el);
  timbunan.push({ el, ...x });
  history.pushState({ helai: timbunan.length }, '');
  document.body.classList.add('beku');
  return $('.badan', el);
}
function buangAtas() {
  const t = timbunan.pop();
  t?.el.remove();
  t?.bilaTutup?.();
  if (!timbunan.length) document.body.classList.remove('beku');
}
let abaiPop = 0;
function tutup(n = 1) {
  n = Math.min(n, timbunan.length);
  if (!n) return;
  for (let i = 0; i < n; i++) buangAtas();
  abaiPop++;
  history.go(-n);
}
addEventListener('popstate', () => {
  if (abaiPop) { abaiPop--; return; }
  if (sesi) { history.pushState({}, ''); aksi.pTamat(); return; }
  if (timbunan.length) buangAtas();
});

const IKON = {
  utama: '<path d="M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  senaman: '<path d="M3 9v6M6.5 6v12M17.5 6v12M21 9v6M6.5 12h11"/>',
  makan: '<path d="M6 3v7a2 2 0 0 0 4 0V3M8 12v9M17 3c-2 1-3 4-3 7h3zm0 7v11"/>',
  puasa: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z"/>',
  kesihatan: '<path d="M12 20C6 15.5 4 12.5 4 9.300 4 6.500 6 5 8 5c1.800 0 3.200 1 4 2.700C12.800 6 14.200 5 16 5c2 0 4 1.500 4 4.300 0 3.200-2 6.200-8 10.700z"/>'
};

function temaGuna() {
  const r = document.documentElement, t = T();
  const gelap = t.mod === 'gelap' || ((!t.mod || t.mod === 'auto') && matchMedia('(prefers-color-scheme: dark)').matches);
  r.toggleAttribute('data-gelap', gelap);
  if (t.tema) r.dataset.tema = t.tema; else delete r.dataset.tema;
  r.toggleAttribute('data-ringkas', !!t.ringkas); setGaya(t.gayaAnim);
}
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', temaGuna);

function papar() {
  temaGuna();
  if (!meta.sesi || meta.sesi.tamat || ui.terkunci) return pintu();
  $('#bawah').hidden = false;
  $('#atas').innerHTML = `<img src="ikon/logo.svg" alt=""><h1>${ui.hal === 'utama' ? 'SihatBerdua' : besar(ui.hal)}</h1><button data-a="syncKini">${statusSync()}</button><button class="gear" data-a="sub" data-v="tetapan" aria-label="Tetapan">${ikon('gear')}</button>`;
  $('#bawah').innerHTML = Object.keys(IKON).map(k => `<button data-a="hal" data-v="${k}" ${ui.hal === k ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${IKON[k]}</svg>${besar(k)}</button>`).join('');
  $('#isi').innerHTML = HAL[ui.hal]();
  eks.segar(); mkn.segarBeli(); kls.segar(); lth.segar(); hrn.segar();
  document.querySelectorAll('[data-sub]').forEach(e => { const l = e.closest('.helai'), y = l.scrollTop; e.innerHTML = SUB[e.dataset.sub][1](); l.scrollTop = y; });
}
function statusSync() {
  if (meta.sesi.lokal) return 'Belum sambung';
  const n = D.belumSync();
  if (!navigator.onLine) return n ? `Offline, ${n} menunggu` : 'Offline';
  return n ? `${n} belum sync` : 'Tersimpan';
}

/* ---------- Pintu masuk ---------- */

let pintuSiapa = null, pintuMod = '';
function pintu() {
  $('#bawah').hidden = true;
  $('#atas').innerHTML = '';
  const kunci = meta.sesi && !meta.sesi.tamat;
  const siapaBtn = `<div class="siapa">${['a', 'b'].map(s => `<button type="button" data-a="pintuSiapa" data-v="${s}" aria-pressed="${pintuSiapa === s}">${h(nama(s))}</button>`).join('')}</div>`;
  const pin = '<label>PIN<input class="pin" name="pin" type="password" inputmode="numeric" autocomplete="off" pattern="[0-9]{4,8}" maxlength="8" required></label>';
  const namaPin = `<div class="dua">${medan('Nama anda', 'namaA', nama('a').startsWith('Profil') ? '' : nama('a'), 'required maxlength="30"')}${medan('Nama pasangan', 'namaB', nama('b').startsWith('Profil') ? '' : nama('b'), 'required maxlength="30"')}
    ${medan('PIN anda', 'pinA', '', 'type="password" inputmode="numeric" pattern="[0-9]{4,8}" maxlength="8" required autocomplete="off"')}${medan('PIN pasangan', 'pinB', '', 'type="password" inputmode="numeric" pattern="[0-9]{4,8}" maxlength="8" required autocomplete="off"')}</div>
    <p class="redup">PIN 4 hingga 8 angka. Lebih panjang lebih selamat.</p>`;
  let isi;
  if (kunci) isi = `<p>Hai ${h(nama(saya()))}. Masukkan PIN.</p><form data-f="bukaKunci">${pin}<p class="ralat"></p><button class="btn utama penuh">Buka</button></form>`;
  else if (pintuMod === 'pasang') isi = `<p>Kali pertama. Sediakan dua profil.</p><form data-f="pasang">${medan('Kod pemasangan', 'kod', '', 'required autocomplete="off"')}${namaPin}<p class="ralat"></p><button class="btn utama penuh">Sediakan</button></form>`;
  else if (pintuMod === 'lokal') isi = `<p>Data disimpan dalam telefon ini sahaja. Boleh sambung ke Google kemudian.</p><form data-f="lokal">${namaPin}<p class="ralat"></p><button class="btn utama penuh">Mula</button></form>`;
  else if (pintuMod === 'masukLokal') isi = `<p>Siapa yang guna?</p>${siapaBtn}<form data-f="masukLokal">${pin}<p class="ralat"></p><button class="btn utama penuh">Masuk</button></form>`;
  else if (meta.api) isi = `<p>${meta.sesi?.tamat ? 'Sesi tamat. Sila masuk semula.' : 'Siapa yang guna telefon ini?'}</p>${siapaBtn}<form data-f="masuk">${pin}<p class="ralat"></p><button class="btn utama penuh">Masuk</button></form>
    <button class="teksbtn" data-a="tukarApi">Tukar link pelayan</button>`;
  else isi = `<p>Hidup sihat, makan sihat, berdua.</p><form data-f="api">${medan('Link Apps Script', 'api', '', 'type="url" placeholder="https://script.google.com/macros/s/.../exec" required')}<p class="ralat"></p><button class="btn utama penuh">Sambung</button></form>
    <p class="redup" style="margin:18px 0 8px">Belum ada link?</p><button class="btn penuh" data-a="${Object.keys(meta.kunci).length ? 'modMasukLokal' : 'modLokal'}">Guna di telefon ini dahulu</button>`;
  $('#isi').innerHTML = `<div class="pintu"><img src="ikon/logo.svg" alt=""><h1>SihatBerdua</h1>${isi}
    ${pintuMod ? '<button class="teksbtn" data-a="pintuBalik">Kembali</button>' : ''}
    ${Object.values(T().kad || {}).some(k => k) ? '<button class="btn penuh" style="margin-top:18px" data-a="kad">Kad kecemasan</button>' : ''}</div>`;
}

async function mulaSesi(s) {
  meta.sesi = s;
  ui.terkunci = false;
  ui.siapa = null;
  ui.hal = 'utama';
  pintuMod = '';
  await D.simpanMeta();
  papar();
  laluSync();
  segarLuar();
}
const laluSync = (kuat) => D.sync().then(a => {
  if (a?.length) toast(a[0]);
  else if (kuat) toast(a ? 'Semua data sudah sync' : 'Tiada internet. Data selamat dalam telefon.');
  if (!timbunan.length) paparLembut();
}).catch(e => { if (kuat) toast(e.message); });

/* ---------- Halaman ---------- */

const pelanHariIni = () => D.rekod.get(`pelan-${saya()}-${iso()}`);
const HAL = {
  utama() {
    const s = saya(), hari = iso(), mula = K.isnin(hari), p = pelanHariIni();
    const siap = D.senarai('SENAMAN', s).some(r => r.tarikh === hari);
    const mg = x => K.jumlahMinit(x, mula, hari), sesiMg = K.aktiviti(s).filter(r => r.tarikh >= mula).length;
    const cuti = K.dalamCuti(s, hari), turut = K.hariBerturut(s), jam = new Date().getHours();
    const adaPelan = p && !p.padam, item = adaPelan ? p.data.item : [];
    const kg = K.beratKini(s);
    const app = D.senarai('APPOINTMENT').filter(r => r.tarikh >= hari).sort((a, b) => (a.tarikh + a.data.masa).localeCompare(b.tarikh + b.data.masa))[0];
    const supp = supplementHari(s).filter(x => !x.sudah).slice(0, 2);
    return `<div class="baris jarak" style="margin-bottom:12px"><h1>Selamat ${jam < 12 ? 'pagi' : jam < 14 ? 'tengah hari' : jam < 19 ? 'petang' : 'malam'}, ${h(nama(s))}</h1></div>
    ${bds.mesej()}${kadMuka({ h, jam: jamSolat, baki, namaZon })}${rmd.utama()}${sht.utama()}${ktr.utama()}${T().ringkas ? '' : bdn.utama()}${eks.utama()}<section class="${modPuasa() === 'ramadan' ? 'kad senamanpuasa' : 'hero'}"><h2>${siap ? 'Senaman hari ini siap' : cuti ? 'Rehat dahulu' : adaPelan ? h(p.data.nama) : 'Senaman hari ini'}</h2>
      <p>${siap ? 'Bagus. Boleh tambah satu lagi jika badan masih segar.' : cuti ? 'Mod sakit atau cuti sedang hidup. Streak anda selamat.' : adaPelan ? h(item.map(i => PETA[i.id]?.nama).filter(Boolean).join(', ')) : 'Belum dipilih. Tekan Auto untuk cadangan terus.'}</p>
      <div class="baris"><button class="btn utama" data-a="mulaHari">Mula</button><button class="btn kuning" data-a="auto">Auto</button></div></section>
    ${T().ringkas ? '' : `<div class="angka"><div><b>${kg ? no(kg) : '–'}</b><span>berat kg</span></div><div><b>${mg(s)}</b><span>minit minggu ini</span></div><div><b>${sesiMg}</b><span>sesi siap</span></div><div><b>${K.streak(s)}</b><span>hari streak</span></div></div>`}
    ${ubin([{ a: 'ekHariIni', i: 'cek', t: 'Hari ini' }, { a: 'ekKal', i: 'kalendar', t: 'Kalendar' }, { a: 'ibBuka', i: 'bulan', t: 'Ibadah' }, { a: 'bdBuka', i: 'berdua', t: 'Berdua' }, { a: 'sub', v: 'kemajuan', i: 'graf', t: 'Kemajuan' }, { a: 'sub', v: 'badan', i: 'ukur', t: 'Badan' }, { a: 'tbBuka', i: 'cawan', t: 'Tabiat' }, { a: 'ktBuka', i: 'titis', t: 'Period' }], 4)}
    ${kump('', [{ a: 'hrBuka', i: 'rumah', t: 'Rumah dan harian', n: 'Bahasa, resit cukai, hutang, simpan barang' }])}
    ${turut >= 3 && !cuti ? `<div class="kad amaran"><b>${turut} hari berturut-turut bersenam.</b><p class="redup">Pertimbangkan rehat aktif: jalan santai atau regangan.</p></div>` : ''}
    ${T().ringkas ? '' : `<div class="kad"><div class="baris jarak"><b>Kita minggu ini</b><span class="redup">sasaran 150 minit seorang</span></div>${barBerdua(mg)}</div>
    ${bds.utama()}`}
    ${app || supp.length ? '<h2>Terdekat</h2>' : ''}
    ${app ? `<div class="kad baris"><button class="isi" style="text-align:left" data-a="appBorang" data-v="${app.id}"><b>${h(app.data.nama)}</b><br><span class="redup">${h(nama(app.pemilik))}, ${tarikhPapar(app.tarikh, { weekday: 'short', day: 'numeric', month: 'short' })} ${h(app.data.masa)}${app.data.tempat ? ', ' + h(app.data.tempat) : ''}</span></button></div>` : ''}
    ${supp.map(x => `<div class="kad baris"><button class="tik" role="checkbox" aria-checked="false" aria-label="Sudah ambil ${h(x.nama)}" data-a="suppAmbil" data-v="${x.id}" data-w="${h(x.w)}"></button><div class="isi"><b>${h(x.nama)}</b><br><span class="redup">${h(x.w)}, ${h(x.dos)}</span></div></div>`).join('')}`;
  },

  senaman() {
    const s = saya(), bil = D.senarai('SENAMAN', s).length, fav = D.senarai('KEGEMARAN', s), b = (v, i, t, n) => ({ a: 'sub', v, i, t, n });
    return `${rmd.senaman()}${eks.hujan()}<section class="hero" style="margin-bottom:16px"><h2>Mula cepat</h2><p>Pilih masa. Apps susun senaman untuk anda.</p><div class="masa5">${[5, 10, 20, 30, 45].map(m => `<button data-a="auto" data-v="${m}"><b>${m}</b>minit</button>`).join('')}</div></section>
      ${fav.length ? `<h2>Kegemaran</h2><ul class="senarai kumptik">${fav.map(r => `<li><button class="isi" data-a="bukaFav" data-v="${r.id}"><b>${h(r.data.nama)}</b><small>${r.data.item.length} senaman</small></button><button class="ikonbtn" data-a="padam" data-v="${r.id}" aria-label="Padam ${h(r.data.nama)}">✕</button></li>`).join('')}</ul>` : ''}
      ${kump('Bersenam', [{ a: 'klBuka', i: 'trofi', t: 'Cabaran Kalistenik', n: kls.nota() }, { a: 'hiBuka', i: 'kilat', t: 'HIIT', n: 'Sesi siap 10, 15 dan 20 minit' }, b('pilih', 'senarai', 'Pilih senaman sendiri', `${SENAMAN.length} senaman, susun jadi satu cycle`), b('mod', 'jam', 'Mod senaman', 'Tabata, EMOM, AMRAP, dadu, kad terup'), b('kardio', 'lari', 'Kardio dan larian', 'Rekod jalan, joging, basikal, sukan'), b('program', 'trofi', 'Program dan cabaran', 'Kekuatan, 0 ke 5 km, cabaran 30 hari'), { a: 'regangBuka', i: 'regang', t: 'Regangan', n: 'Leher, belakang, kaki dan lain-lain' }, { a: 'ekBelakang', i: 'denyut', t: 'Sakit belakang', n: 'Regangan dan penguat pinggang' }, { a: 'ekHujan', i: 'cuaca', t: 'Senaman hari hujan', n: 'Di dalam rumah, ada pilihan senyap' }, { a: 'ekRumah', i: 'cek', t: 'Kerja rumah', n: 'Mop, berkebun dan lain-lain dikira juga' }])}
      ${lth.menu()}
      ${kump('Semak', [b('rekod', 'rekod', 'Rekod senaman', bil ? `${bil} sesi disimpan` : 'Belum ada sesi'), { a: 'ujianBuka', i: 'ukur', t: 'Ujian bulanan', n: 'Banding dengan diri sendiri' }, { a: 'gmReaksi', i: 'kilat', t: 'Ujian tindak balas', n: gim.notaReaksi() }, { a: 'gmRm', i: 'graf', t: 'Kira berat maksimum', n: 'Anggaran sekali angkat' }])}`;
  },

  makan: () => mkn.halaman(),
  puasa: () => rmd.halaman(),

  kesihatan() {
    const s = saya(), p = D.profil(s), b = K.bmi(K.beratKini(s), p.tinggi), k = K.sasaranKalori(s), lm = K.lemakKini(s), hari = iso();
    const app = D.senarai('APPOINTMENT').sort((x, y) => (x.tarikh + x.data.masa).localeCompare(y.tarikh + y.data.masa));
    const akan = app.filter(r => r.tarikh >= hari), lepas = app.filter(r => r.tarikh < hari).reverse().slice(0, 5);
    const barisApp = r => `<li><button class="isi" data-a="appBorang" data-v="${r.id}"><b>${h(r.data.nama)}</b><small>${h(nama(r.pemilik))}, ${tarikhPapar(r.tarikh)} ${h(r.data.masa)}${r.data.hasil ? '. ' + h(r.data.hasil) : ''}</small></button></li>`;
    const cuti = K.dalamCuti(s, hari), supp = D.senarai('SUPPLEMENT', s), ambil = supplementHari(s);
    return `${kump('', [{ a: 'ktBuka', i: 'titis', t: 'Period', n: ktr.isteri() ? 'Kalendar, jangkaan, simptom dan mood' : p.jantina ? `Perkara yang ${h(nama(dia()))} kongsi` : 'Tekan untuk mula' }])}
      ${kump('Rekod harian', [{ a: 'tbBuka', i: 'cawan', t: 'Tabiat', n: 'Air, tidur dan mood' }, { a: 'ilKaf', i: 'cawan', t: 'Kafein', n: notaKafein(s) }, { a: 'ksBuka', i: 'denyut', t: 'Tekanan darah, gula dan oksigen' }, { a: 'sub', v: 'badan', i: 'ukur', t: 'Berat, BMI dan body fat', n: [b ? `BMI ${no(b)}, ${K.tahapBmi(b).toLowerCase()}` : 'Sasaran, ukuran dan saiz baju', lm && `Body fat ${no(lm)}%${K.tahapLemak(lm, p.jantina) ? `, ${K.tahapLemak(lm, p.jantina).toLowerCase()}` : ''}`, k && `Sasaran sekitar ${no(k.sasaran)} kcal sehari`].filter(Boolean).join('. ') }])}
      ${k ? `<p class="redup" style="margin-bottom:14px">Kalori dan BMI ialah anggaran. Had minimum ${no(k.min)} kcal. Rujuk doktor jika hamil, menyusu atau ada penyakit.</p>` : ''}
      <div class="baris jarak tajuk"><h2>Supplement</h2><button class="teksbtn" data-a="suppBorang">Tambah</button></div>
      ${supp.length ? `<ul class="senarai kumptik">${ambil.map(x => `<li><button class="tik" role="checkbox" aria-checked="${!!x.sudah}" aria-label="${h(x.nama)} ${h(x.w)}" data-a="suppAmbil" data-v="${x.id}" data-w="${h(x.w)}"></button><button class="isi" data-a="suppBorang" data-v="${x.id}"><b>${h(x.nama)}</b><small>${h(x.w)}, ${h(x.dos)}${x.baki !== null ? `. Baki ${x.baki}` : ''}</small></button>${x.baki !== null && x.baki <= 7 ? '<span class="lencana">Hampir habis</span>' : ''}</li>`).join('')}</ul>` : '<p class="kosong">Belum ada supplement.</p>'}
      <div class="baris jarak tajuk"><h2>Appointment</h2><button class="teksbtn" data-a="appBorang">Tambah</button></div>
      ${akan.length ? `<ul class="senarai kumptik">${akan.map(barisApp).join('')}</ul>` : '<p class="kosong">Tiada appointment akan datang.</p>'}
      ${lepas.length ? `<details class="jadual"><summary>Yang lepas</summary><ul class="senarai">${lepas.map(barisApp).join('')}</ul></details>` : ''}
      ${sht.kump()}
      ${kump('Lain-lain', [{ a: 'ilCemas', i: 'hati', t: 'Pertolongan cemas', n: 'CPR dan tercekik' }, { a: 'ilUdara', i: 'matahari', t: 'Udara, panas dan UV', n: 'Bacaan hari ini di bandar anda' }, { a: 'srSenarai', i: 'cek', t: 'Saringan kesihatan', n: 'Tarikh pemeriksaan berkala' }, { a: 'cuti', i: 'rehat', t: 'Mod sakit atau cuti', n: cuti ? 'Sedang hidup. Tekan untuk tamatkan' : 'Streak tidak putus semasa hidup', l: cuti ? 'Hidup' : '' }, { a: 'kad', i: 'kad', t: 'Kad kecemasan', n: 'Boleh dibuka tanpa PIN' }, { a: 'pdfBuka', i: 'pdf', t: 'Ringkasan PDF', n: 'Untuk dibawa kepada doktor' }])}`;
  }
};

function kemajuan() {
  const pilih = ui.siapa || saya(), hari = iso(), julat = { minggu: 7, bulan: 30, '3bulan': 90 }[ui.julat], dari = K.tambahHari(hari, 1 - julat);
  const orang = pilih === 'berdua' ? ['a', 'b'] : [pilih], bil = { minggu: 4, bulan: 6, '3bulan': 13 }[ui.julat];
  const lajur = Array.from({ length: bil }, (_, i) => { const m = K.tambahHari(K.isnin(hari), -7 * (bil - 1 - i)); return { label: tarikhPapar(m), nilai: orang.map(o => K.jumlahMinit(o, m, K.tambahHari(m, 6))) }; });
  let x = ubin([{ a: 'lcBuka', i: 'medal', t: 'Lencana' }, { a: 'rmBuka', i: 'rekod', t: 'Rumusan' }, { a: 'pdfBuka', i: 'pdf', t: 'Ringkasan PDF' }]) + seg('julat', [['minggu', 'Minggu'], ['bulan', 'Bulan'], ['3bulan', '3 bulan']], ui.julat)
    + cip('siapaLihat', [[saya(), nama(saya())], [dia(), nama(dia())], ['berdua', 'Berdua']], pilih)
    + `<h2>Aktiviti</h2><div class="kad"><h3>Minit aktif seminggu</h3>${G.bar({ tajuk: 'Minit aktif seminggu', lajur, unit: 'minit', sasaran: 150 * orang.length, siri: orang.map(o => ({ nama: nama(o), kelas: o })) })}</div>`;
  if (pilih === 'berdua') {
    const ses = o => K.aktiviti(o).filter(r => r.tarikh >= dari).length;
    return x + `<div class="kad"><h3>Kita berdua, ${julat} hari</h3>${barBerdua(o => K.jumlahMinit(o, dari, hari), Math.round(150 * julat / 7))}<p class="redup">${h(nama('a'))} ${ses('a')} sesi, ${h(nama('b'))} ${ses('b')} sesi. Berat badan tidak dibandingkan.</p></div>`;
  }
  const s = pilih, sendiri = s === saya(), sorok = !sendiri && D.profil(s).sembunyiBerat;
  const otot = Object.entries(K.kiraanOtot(s)).filter(([o]) => o !== 'seluruh').sort((a, b) => a[1] - b[1]).slice(0, 3), beban = [0, 7].map(n => { const m = K.tambahHari(K.isnin(hari), -n); return K.bebanMinggu(s, m, K.tambahHari(m, 6)); });
  x += `${kalendar(s)}<div class="kad"><h3>Otot jarang dilatih</h3><p>${otot.map(([o, n]) => `${besar(o)} (${n})`).join(', ')}</p><p class="redup">Bilangan senaman dalam 14 hari lepas.</p></div>${beban.some(Boolean) ? `<div class="kad"><h3>Beban diangkat</h3><p>${no(beban[0], 0)} kg minggu ini, ${no(beban[1], 0)} kg minggu lepas</p><p class="redup">Set × ulangan × berat.</p></div>` : ''}<h2>Badan</h2>`;
  if (sendiri) x += '<div class="baris" style="margin-bottom:12px"><button class="btn biru penuh" data-a="beratBorang">Catat berat, body fat atau pinggang</button></div>';
  if (sorok) x += `<div class="kad"><p class="redup">${h(nama(s))} memilih untuk menyembunyikan berat.</p></div>`;
  else for (const [k, tajuk, unit] of [['kg', 'Berat', 'kg'], ['bmi', 'BMI', ''], ['lemak', 'Body fat', '%'], ['pinggang', 'Ukuran pinggang', 'cm'], ['pinggul', 'Ukuran pinggul', 'cm'], ['lengan', 'Ukuran lengan', 'cm'], ['paha', 'Ukuran paha', 'cm']]) {
    const nilai = r => k === 'bmi' ? K.bmi(r.data.kg, D.profil(s).tinggi) : r.data[k];
    const titik = D.senarai('BERAT', s).filter(r => nilai(r) && r.tarikh >= dari).reverse().map(r => ({ x: K.bezaHari(dari, r.tarikh), y: nilai(r), label: tarikhPapar(r.tarikh) }));
    if (k === 'kg' || titik.length) x += `<div class="kad"><h3>${tajuk}</h3>${k === 'kg' && titik.length > 2 ? G.garisDua({ tajuk, siri: [{ nama: 'Purata 7 hari', titik: N.licin(titik) }, { nama: 'Bacaan', titik }], unit, kelas: s }) : G.garis({ tajuk, titik, unit, trend: k === 'kg' ? null : K.trend(titik), kelas: s })}${k === 'lemak' ? '<p class="redup">Bacaan penimbang boleh berubah ikut air dalam badan. Lihat arah aliran, bukan satu bacaan.</p>' : ''}</div>`;
  }
  const zon = [0, 0, 0, 0, 0, 0];
  D.senarai('KARDIO', s).filter(r => r.tarikh >= dari && r.data.hr && (!r.data.ukurSiapa || r.data.ukurSiapa === s)).forEach(r => { const z = K.zonHr(r.data.hr, s); if (z !== null) zon[z] += r.data.minit; });
  const maks = Math.max(...zon, 1);
  x += '<h2>Kardio</h2>';
  if (zon.some(z => z)) x += `<div class="kad"><h3>Minit setiap zon HR</h3>${ ['Bawah 50%', 'Zon 1', 'Zon 2', 'Zon 3', 'Zon 4', 'Zon 5'].map((n, i) => i || zon[0] ? `<div class="mendatar"><span>${n}</span><i style="width:${zon[i] / maks * 100}%"></i><b>${no(zon[i], 0)}</b></div>` : '').join('') + '<p class="redup">Berdasarkan purata HR setiap sesi.</p>'}</div>`;
  const akt = [...new Set(D.senarai('KARDIO', s).filter(r => r.data.km).map(r => r.data.aktiviti))];
  if (akt.length) {
    const a = akt.includes(ui.paceAkt) ? ui.paceAkt : akt[0];
    const titik = D.senarai('KARDIO', s).filter(r => r.data.aktiviti === a && r.data.km && r.tarikh >= dari).reverse().map((r, i) => ({ x: K.bezaHari(dari, r.tarikh) + i / 1000, y: K.pace(r.data), label: tarikhPapar(r.tarikh) }));
    x += `<div class="kad"><h3>Pace</h3>${cip('paceAkt', akt.map(k => [k, k]), a)}${G.garis({ tajuk: 'Pace ' + a, titik, unit: 'min/km', fmt: K.minSaat, kelas: s })}<p class="redup">Lebih rendah bermakna lebih laju.</p></div>`;
  }
  const rb = Object.entries(K.rekodTerbaik(s));
  x += `<div class="kad"><h3>Rekod terbaik</h3>${rb.length ? `<table><tr><th>Aktiviti</th><th>Minit</th><th>Jarak</th><th>Pace</th></tr>${rb.map(([k, v]) => `<tr><td>${h(k)}</td><td>${no(v.minit)}</td><td>${v.km ? no(v.km, 2) + ' km' : '–'}</td><td>${v.pace < Infinity ? K.minSaat(v.pace) : '–'}</td></tr>`).join('')}</table>` : '<p class="kosong">Rekod kardio untuk melihatnya di sini.</p>'}</div>`;
  return x;
}

function tetapan() {
  const s = saya(), lokal = meta.sesi.lokal, x = (a, i, t, n) => ({ a, i, t, n });
  return kump('Saya', [x('profilBorang', 'orang', 'Profil', `${h(nama(s))}. Badan, matlamat, alahan, kecederaan`), x('privasiBorang', 'kunci', 'Privasi dan PIN', 'Sembunyikan berat, tukar PIN'), x('kadBorang', 'kad', 'Kad kecemasan', 'Jenis darah, alahan, nombor waris'), ktr.isteri() && x('ktTetapan', 'titis', 'Perkongsian period', `Pilih apa yang ${h(nama(dia()))} boleh nampak`)])
    + kump('Senaman', [x('hadBorang', 'lari', 'Had pace dan sasaran jarak', 'Brisk walk, joging, basikal'), x('cuBandar', 'cuaca', 'Bandar untuk cuaca', bandar() || 'Belum dipilih'), x('skBuka', 'sekolah', 'Jadual sekolah', 'Senaman pendek dan bekal pada hari sekolah')])
    + kump('Makan dan minum', [x('rcTetapan', 'pinggan', 'Bilangan orang dan alahan', 'Untuk Rancang Minggu dan belanja'), x('tbTetapan', 'cawan', 'Sasaran air'), !lokal && x('mkSheets', 'simpan', 'Resepi dari Google Sheets')])
    + kump('Puasa', [x('rTetapan', 'bulan', 'Puasa dan waktu solat', 'Zon, tarikh Ramadan, baki puasa ganti')])
    + kump('Telefon ini', [x('paparanBorang', 'palet', 'Tema dan paparan', 'Warna, mod gelap, mod ringkas'), x('suaraBorang', 'suara', 'Suara dan bunyi', 'Suara, bip dan rentak gerakan')])
    + kump('Data', [x('sambungan', 'awan', 'Sambungan', lokal ? 'Belum sambung ke Google' : 'Tersambung ke Google Sheets'), x('backup', 'simpan', 'Backup', 'Muat turun atau pulihkan data'), { ...x('keluar', 'keluar', 'Keluar'), bahaya: true }]);
}
/* Halaman kecil yang dibuka sebagai helaian, dan dilukis semula bersama halaman utama. */
const SUB = {
  pilih: ['Pilih senaman', () => tabPilih()], mod: ['Mod senaman', () => tabMod()], kardio: ['Kardio dan larian', () => tabKardio()], program: ['Program dan cabaran', () => tabCabaran()], rekod: ['Rekod senaman', () => tabRekod()],
  kemajuan: ['Kemajuan', kemajuan], badan: ['Badan saya', () => bdn.halaman()], tetapan: ['Tetapan', tetapan]
};

function barBerdua(f, sasaran = 150) {
  const [a, b] = [f('a'), f('b')], w = n => Math.min(100, n / sasaran * 100);
  return `<div class="berdua"><div><i class="a" style="width:${w(a)}%"></i></div><svg viewBox="36 36 28 28" aria-hidden="true"><path d="M50 60.5C40 53 37 46.5 40.5 41.5C43.5 37.5 49 39 50 44C51 39 56.5 37.5 59.5 41.5C63 46.5 60 53 50 60.5Z" fill="#f2c230"/></svg><div><i class="b" style="width:${w(b)}%"></i></div></div>
  <div class="baris jarak"><span>${h(nama('a'))} <b>${a}</b></span><span><b>${b}</b> ${h(nama('b'))}</span></div>`;
}

function kalendar(s) {
  const hari = iso(), d = K.dariIso(hari), awal = iso(new Date(d.getFullYear(), d.getMonth(), 1, 12)), n = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  const ada = new Set(K.aktiviti(s).map(r => r.tarikh)), kosong = K.bezaHari(K.isnin(awal), awal);
  return `<div class="kad"><h3 style="margin-bottom:10px">${besar(tarikhPapar(hari, { month: 'long', year: 'numeric' }))}</h3><div class="kalendar">${['Is', 'Se', 'Ra', 'Kh', 'Ju', 'Sa', 'Ah'].map(x => `<b>${x}</b>`).join('')}${'<i></i>'.repeat(kosong)}
    ${Array.from({ length: n }, (_, i) => { const t = K.tambahHari(awal, i); return `<span class="${ada.has(t) ? 'ada' : ''} ${t === hari ? 'ini' : ''}" ${ada.has(t) ? 'aria-label="' + (i + 1) + ', aktif"' : ''}>${i + 1}</span>`; }).join('')}</div></div>`;
}

/* ---------- Tab senaman ---------- */

const lepasTeks = t => { if (!t) return 'belum pernah'; const n = K.bezaHari(t, iso()); return n <= 0 ? 'hari ini' : n === 1 ? 'semalam' : `${n} hari lepas`; };

function barisSenaman() {
  const akhir = K.kaliTerakhir(saya()), q = ui.cari.toLowerCase(), cedera = D.profil(saya()).cedera;
  const ada = SENAMAN.filter(s => (!ui.alat || s.alat === ui.alat) && (!ui.otot || s.otot === ui.otot) && (!ui.tahap || s.tahap === +ui.tahap) && (!q || s.nama.toLowerCase().includes(q)));
  return `<p class="redup">${ada.length} senaman</p><ul class="senarai">${ada.slice(0, ui.had).map(s => `<li><button class="tik" role="checkbox" aria-checked="${ui.pilih.includes(s.id)}" aria-label="Pilih ${h(s.nama)}" data-a="tik" data-v="${s.id}"></button>
    <button class="isi" data-a="butiran" data-v="${s.id}"><b>${h(s.nama)}</b><small>${ALAT[s.alat]}, ${s.otot}, ${lepasTeks(akhir[s.id])}</small></button>${perluElak(s, cedera) ? '<span class="lencana">Elak: kecederaan</span>' : s.tahap === 3 ? '<span class="lencana">Mahir</span>' : ''}</li>`).join('')}</ul>
    ${ada.length > ui.had ? '<button class="btn penuh" style="margin-top:12px" data-a="lagi">Tunjuk lagi</button>' : ''}`;
}
function tabPilih() {
  const t = K.tertumpu(ui.pilih), bil = [ui.alat, ui.otot, ui.tahap].filter(Boolean).length;
  return `
    <label><span hidden>Cari</span><input type="search" data-c="cari" value="${h(ui.cari)}" placeholder="Cari senaman" aria-label="Cari senaman"></label>
    <details class="jadual tapis" data-c="tapis" ${ui.tapis ? 'open' : ''}><summary>Penapis${bil ? ` (${bil} dipilih)` : ': alat, otot, tahap'}</summary><p class="label">Alat</p>${cip('fAlat', [['', 'Semua alat'], ...Object.entries(ALAT)], ui.alat)}<p class="label">Otot</p>${cip('fOtot', [['', 'Semua otot'], ...OTOT.map(o => [o, besar(o)])], ui.otot)}<p class="label">Tahap</p>${cip('fTahap', [['', 'Semua tahap'], ['1', 'Mudah'], ['2', 'Sederhana'], ['3', 'Mahir']], ui.tahap)}</details>
    <div id="hasil">${barisSenaman()}</div>
    ${ui.pilih.length ? `<div class="apung baris"><div class="isi"><b>${ui.pilih.length} dipilih</b>${t ? `<br><small>Terlalu tertumpu pada ${t}</small>` : ''}</div><button class="btn kecil" style="background:#fff;color:#131a2e" data-a="kosongPilih">Kosongkan</button><button class="btn utama kecil" data-a="binaPilih">Bina cycle</button></div>` : ''}`;
}

const ringkasKardio = (r, s) => {
  const d = r.data, p = K.pace(d), kal = K.kalori(r, s), k = KARDIO[d.aktiviti];
  return [`${no(d.minit)} minit`, d.km ? `${no(d.km, 2)} km` : '', p ? (k?.ukur === 'laju' ? `${no(60 / p)} km/j` : k?.ukur === 'renang' ? `${K.minSaat(p / 10)} per 100 m` : `${K.minSaat(p)} min/km`) : '', kal ? `${kal} kcal` : ''].filter(Boolean).join(', ');
};
function tabKardio() {
  const s = saya(), bulan = iso().slice(0, 7), km = D.senarai('KARDIO', s).filter(r => r.tarikh.startsWith(bulan)).reduce((a, r) => a + (r.data.km || 0), 0), sasar = D.profil(s).sasaranKm;
  return `<button class="btn utama penuh" data-a="kardioBorang">Tambah aktiviti</button>
    <div class="kad" style="margin-top:14px"><b>${no(km, 1)} km bulan ini</b>${sasar ? `<div class="berdua" style="grid-template-columns:1fr"><div style="border-radius:7px"><i class="a" style="width:${Math.min(100, km / sasar * 100)}%"></i></div></div><p class="redup">Sasaran ${no(sasar)} km</p>` : '<p class="redup">Tetapkan sasaran jarak di Tetapan.</p>'}</div>
    ${ltn.larian()}<h2>Rekod kardio</h2><ul class="senarai">${D.senarai('KARDIO', s).slice(0, 30).map(r => `<li><button class="isi" data-a="kardioBorang" data-v="${r.id}"><b>${h(r.data.aktiviti === 'Lain-lain' && r.data.namaLain || r.data.aktiviti)}</b><small>${tarikhPapar(r.tarikh)}${r.pemilik === 'berdua' ? ', berdua' : ''}. ${ringkasKardio(r, s)}</small></button></li>`).join('') || '<li class="kosong">Belum ada rekod kardio.</li>'}</ul>`;
}
const MOD = {
  lima: ['5 minit', '5 senaman, 40 saat buat, 20 saat rehat'], tabata: ['Tabata', '20 saat buat, 10 saat rehat, 8 pusingan'],
  emom: ['EMOM', 'Setiap minit, siapkan ulangan kemudian rehat'], amrap: ['AMRAP', 'Seberapa banyak pusingan dalam masa tetap'],
  superset: ['Superset', 'Dua senaman terus, kemudian baru rehat'], dadu: ['Dadu senaman', 'Baling dadu, buat apa yang keluar'], terup: ['Senaman kad terup', 'Buka kad, simbol menentukan otot']
};
const tabMod = () => kump('', Object.entries(MOD).map(([k, [n, d]]) => ({ a: 'mod', v: k, i: { dadu: 'bintang', terup: 'kad', superset: 'kilat' }[k] || 'jam', t: n, n: d })));
const tabCabaran = () => ltn.program() + '<h2>Cabaran 30 hari</h2>' + Object.entries(CABARAN).filter(([k]) => !['plank', 'squat', 'burpee'].includes(k)).map(([k, c]) => {
  const r = D.rekod.get(`cabaran-${saya()}-${k}`), ada = r && !r.padam;
  return `<div class="kad"><div class="baris jarak"><h3>${c.nama}</h3>${ada ? `<span class="redup">${r.data.siap.length} / 30</span>` : `<button class="btn kecil" data-a="cabMula" data-v="${k}">Mula</button>`}</div>
    ${ada ? `<div class="hari30" style="margin-top:10px">${c.hari.map((n, i) => `<button data-a="cabTik" data-v="${k}" data-i="${i + 1}" aria-pressed="${r.data.siap.includes(i + 1)}">Hari ${i + 1}<b>${n || 'Rehat'}</b></button>`).join('')}</div><p class="redup" style="margin-top:8px">Nombor ialah ${c.unit}. Boleh dipecahkan kepada beberapa set.</p><button class="teksbtn bahaya" data-a="padam" data-v="${r.id}">Padam cabaran</button>` : ''}</div>`;
}).join('');
const tabRekod = () => `<ul class="senarai">${D.senarai('SENAMAN', saya()).slice(0, 60).map(r => { const kal = K.kalori(r, saya()); return `<li><button class="isi" data-a="sesiBuka" data-v="${r.id}"><b>${h(r.data.nama)}</b><small>${tarikhPapar(r.tarikh)}${r.pemilik === 'berdua' ? ', berdua' : ''}. ${no(r.data.minit)} minit${kal ? `, ${kal} kcal` : ''}</small></button></li>`; }).join('') || '<li class="kosong">Senaman yang siap akan muncul di sini.</li>'}</ul>`;

/* ---------- Supplement ---------- */

const suppHari = r => D.rekod.get(r);
function supplementHari(s) {
  return D.senarai('SUPPLEMENT', s).flatMap(r => (r.data.waktu || []).map(w => {
    const l = suppHari(`sl-${r.id}-${iso()}-${w.replace(':', '')}`);
    return { id: r.id, nama: r.data.nama, dos: r.data.dos, w, baki: bakiStok(r), sudah: l && !l.padam };
  })).sort((a, b) => a.w.localeCompare(b.w));
}
function bakiStok(r) {
  if (r.data.stok == null) return null;
  const guna = D.senarai('SUPPLOG').filter(l => l.data.supp === r.id && l.ubah >= (r.data.stokMasa || 0)).length;
  return Math.max(0, r.data.stok - guna * (r.data.unit || 1));
}

/* ---------- Bina cycle ---------- */

let bina = null; // { nama, mod, item, kerja, rehat, cycle, panas, regang, intensiti, minit, ulang, auto }
const nilaiIntensiti = k => ({ ...INTENSITI[k], ...(T().intensiti?.[k] || {}) });
function kgCadang(id) {
  const s = PETA[id];
  if (!ADA_KG(s)) return {};
  const x = K.beratAkhir(saya(), id);
  return { kg: x.kg || D.profil(saya()).kb || 6, naik: x.naik };
}
const itemBaru = ids => ids.map(id => ({ id, ...kgCadang(id) }));

function bukaBina(x) {
  const k = x.intensiti || T().intensitiAkhir || 'sederhana', v = nilaiIntensiti(k);
  bina = { nama: 'Cycle saya', mod: 'cycle', intensiti: k, kerja: v.kerja, rehat: v.rehat, cycle: v.cycle, panas: true, regang: true, ...x };
  helai(bina.nama, '<div id="bina"></div>', { bilaTutup: () => { bina = null; } });
  paparBina();
}
const paparBina = () => kekalSkrol(lukisBina);
function lukisBina() {
  const el = $('#bina'), b = bina;
  if (!el || !b) return;
  const tetap = ['tabata', 'emom', 'amrap', 'lima'].includes(b.mod), t = K.tertumpu(b.item.map(i => i.id));
  const minit = b.item.length ? Math.round(jumlahSaat(binaLangkah(b)) / 60) : 0;
  el.innerHTML = `${b.auto ? `<p class="label">Berapa minit?</p>${cip('autoMinit', [5, 10, 20, 30, 45].map(m => [String(m), m + ' minit']), String(b.auto.minit))}
      <p class="label">Alat yang ada</p>${cip('autoAlat', Object.entries(ALAT).filter(([k]) => !['gaya', 'roller'].includes(k)), alatPilih(), 'balut')}<p class="label">Tahap paling tinggi</p>${cip('autoTahap', [['1', 'Mudah'], ['2', 'Sederhana'], ['3', 'Mahir']], String(T().autoTahap || 2))}${eks.nota()}` : ''}
    ${['emom', 'amrap'].includes(b.mod) ? `<div class="dua" data-c="bina">${nombor('Minit', 'minit', b.minit, 'min="1" max="60"')}${nombor('Ulangan', 'ulang', b.ulang, 'min="1" max="100"')}</div>` : ''}
    ${tetap ? '' : `<p class="label">Intensiti</p>${cip('intensiti', Object.entries(INTENSITI).map(([k, v]) => [k, v.nama]), b.intensiti)}
      <div class="tiga">${nombor('Buat (saat)', 'kerja', b.kerja, 'min="5" max="600" data-c="bina"')}${nombor('Rehat (saat)', 'rehat', b.rehat, 'min="0" max="600" data-c="bina"')}${nombor('Cycle', 'cycle', b.cycle, 'min="1" max="20" data-c="bina"')}</div>`}
    <div class="baris jarak"><h2 style="margin:8px 0">Senaman</h2>${b.auto ? '<button class="btn kecil" data-a="kocok">Kocok semula</button>' : ''}</div>
    ${t ? `<div class="kad amaran">Lebih separuh senaman ini untuk ${t}. Cuba tambah otot lain.</div>` : ''}
    <ul class="senarai">${b.item.map((i, n) => { const s = PETA[i.id]; return `<li><button class="isi" data-a="butiran" data-v="${i.id}"><b>${h(s.nama)}</b><small>${s.otot}, ${TAHAP[s.tahap].toLowerCase()}${i.naik ? `. Sudah mudah, cuba ${i.naik} kg` : ''}</small></button>
      ${ADA_KG(s) ? `<input style="width:78px;margin:0" type="number" inputmode="decimal" min="1" max="100" step="any" list="kgs" value="${i.kg}" data-c="kg" data-i="${n}" aria-label="Berat ${h(s.nama)} dalam kg">` : ''}
      ${b.auto ? `<button class="ikonbtn" data-a="kunciItem" data-i="${n}" aria-pressed="${!!i.kunci}" aria-label="${i.kunci ? 'Buka kunci' : 'Kunci'} ${h(s.nama)}">${i.kunci ? '🔒' : '🔓'}</button><button class="ikonbtn" data-a="tukarItem" data-i="${n}" aria-label="Tukar ${h(s.nama)}">⟳</button>`
        : `<button class="ikonbtn" data-a="naikItem" data-i="${n}" aria-label="Naikkan ${h(s.nama)}" ${n ? '' : 'disabled'}>↑</button><button class="ikonbtn" data-a="buangItem" data-i="${n}" aria-label="Buang ${h(s.nama)}">✕</button>`}</li>`; }).join('') || '<li class="kosong">Tiada senaman sepadan. Tambah alat atau naikkan tahap.</li>'}</ul>
    <datalist id="kgs"><option value="6"><option value="12"></datalist>
    <label class="suis"><input type="checkbox" data-c="binaTik" name="panas" ${b.panas ? 'checked' : ''}>Panaskan badan (2 minit)</label>
    <label class="suis"><input type="checkbox" data-c="binaTik" name="regang" ${b.regang ? 'checked' : ''}>Regangan penutup (2 minit)</label>
    <p style="margin:14px 0"><b>Kira-kira ${minit} minit</b> termasuk tunjuk cara${b.panas || b.regang ? ', panas badan atau regangan' : ''}.</p>
    <button class="btn utama penuh" data-a="mulaBina" ${b.item.length ? '' : 'disabled'}>Mula</button>
    <div class="baris" style="margin-top:10px"><button class="btn penuh" data-a="simpanHari" ${b.item.length ? '' : 'disabled'}>Untuk hari ini</button><button class="btn penuh" data-a="simpanFav" ${b.item.length ? '' : 'disabled'}>Simpan kegemaran</button></div>`;
}
function janaAuto(kunci = []) {
  const a = K.auto({ siapa: saya(), minit: bina.auto.minit, alat: alatPilih(), tahap: T().autoTahap || 2, intensiti: bina.intensiti, kunci: kunci.map(i => i.id) });
  const lama = Object.fromEntries(kunci.map(i => [i.id, i]));
  bina.item = a.ids.map(id => lama[id] || itemBaru([id])[0]);
  bina.cycle = a.cycle;
}
const pelanData = () => { const { auto, ...b } = bina; return { ...b, item: b.item.map(({ id, kg }) => kg ? { id, kg } : { id }) }; };

/* ---------- Sesi berjalan ---------- */

let sesi = null, hentiAnim = () => {}, paparL = null;
function mulaSesiSenaman(p) {
  if (sesi) return;
  const langkah = binaLangkah(p);
  if (!ibd.bolehMula(jumlahSaat(langkah))) return;
  hidupkanBunyi();
  const el = document.createElement('div');
  el.id = 'pemasa';
  document.body.append(el);
  document.body.classList.add('beku');
  history.pushState({}, '');
  sesi = new Sesi(langkah, paparPemasa, (s, siap) => tamatSesi(p, s, siap));
  sesi.pusingan = 0;
  paparL = null;
  sesi.mula();
}
const masaPapar = s => s >= 100 ? K.minSaat(s / 60) : s;
function paparPemasa(s, detik) {
  const el = $('#pemasa'), l = s.l;
  if (!el || !l) return;
  const saat = Math.max(0, Math.ceil(s.baki / 1000));
  if (detik && paparL === s.i) {
    $('.jam', el).textContent = masaPapar(saat);
    if ($('.bil', el)) $('.bil', el).textContent = s.bil;
    $('.progres i', el).style.width = (s.i + 1 - s.baki / 1000 / l.saat) / s.L.length * 100 + '%';
    return;
  }
  hentiAnim();
  paparL = s.i;
  const FASA = { cara: 'Tunjuk cara', sedia: 'Sedia', kerja: l.label, rehat: 'Rehat', panas: 'Panaskan badan', regang: 'Regangan' }[l.jenis];
  const gambar = l.s?.anim ? '<svg class="bayang"></svg>' : '', jam = `<div class="kecil-masa jam">${masaPapar(saat)}</div>`;
  let t;
  if (l.jenis === 'cara') t = `<h2>${h(l.s.nama)}</h2>${gambar}<p>${h(l.s.arahan)}</p><p style="opacity:.85">Elak: ${h(l.s.silap)}</p>${jam}`;
  else if (l.jenis === 'rehat') t = `<div class="besar jam">${masaPapar(saat)}</div><p>Seterusnya</p><h2>${h(l.s.nama)}</h2>${gambar.replace('bayang', 'bayang" style="max-height:24vh')}`;
  else if (l.jenis === 'panas' || l.jenis === 'regang') t = `<h2>${h(l.s.nama)}</h2><p>${h(l.s.arahan)}</p><div class="besar jam">${masaPapar(saat)}</div>`;
  else if (l.amrap) t = `<div class="besar panjang jam">${masaPapar(saat)}</div><ul>${l.amrap.map(x => `<li>${h(x.nama)}${x.kg ? ` ${x.kg} kg` : ''}</li>`).join('')}</ul><button class="btn kuning" data-a="pusingan">Pusingan siap: <span id="pus">${s.pusingan}</span></button>`;
  else t = `<div class="besar jam">${masaPapar(saat)}</div><h2>${h(l.s.nama)}</h2>${l.emom ? `<p>${h(l.nota)}</p>` : ''}${gambar}${s.r ? `<p class="ulangan">${s.r.jenis === 'tahan' ? '' : `Ulangan <b class="bil">${s.bil}</b>${l.had ? ` / ${l.had}` : ''}. `}${T().rentak === 'tutup' ? '' : TERANG[s.r.jenis]}</p>` : ''}`;
  el.className = `pemasa ${l.jenis}`;
  el.innerHTML = `<div class="progres"><i style="width:${s.i / s.L.length * 100}%"></i></div><div class="baris jarak"><span class="fasa">${s.jeda_ ? 'Jeda' : h(FASA)}</span><button data-a="pTamat" style="min-height:44px;font-weight:700;color:#fff">Tamat</button></div>
    <div class="tengah">${t}</div>
    <div class="kawal"><button data-a="pUlang">Ulang</button><button class="jeda" data-a="pJeda">${s.jeda_ ? 'Sambung' : 'Jeda'}</button><button data-a="pLangkau">Langkau</button><button data-a="pSenyap">${T().senyap ? 'Bunyikan' : 'Senyap'}</button></div>
    ${s.r ? `<div class="kawal dua"><button data-a="pRentak">Rentak: ${LAJU[T().rentak || '']?.[0] || 'Biasa'}</button>${l.s.id ? '<button data-a="pCara">Lihat cara semula</button>' : '<span></span>'}</div>` : ''}`;
  if (gambar) hentiAnim = mainAnim($('.bayang', el), l.s.anim, l.jenis === 'kerja' ? ms => s.masaAnim(ms) : undefined, l.s.otot);
}

async function tamatSesi(p, s, siap) {
  hentiAnim();
  $('#pemasa')?.remove();
  sesi = null;
  document.body.classList.toggle('beku', !!timbunan.length);
  abaiPop++;
  history.back();
  const minit = Math.round(s.aktif / 6000) / 10;
  if (!siap && minit < 1) return toast('Terlalu singkat, tidak direkod');
  const item = p.item.map(i => ({ id: i.id, ...(i.kg ? { kg: i.kg } : {}), set: p.mod === 'amrap' ? s.pusingan : s.selesai[i.id] || 0, ulang: ['emom', 'amrap'].includes(p.mod) ? p.ulang : null })).filter(i => siap || i.set);
  if (siap) { ltn.siapProgram(p.prog); await kls.siap(p, s.aktif); await lth.siap(p, s.aktif); }
  await simpanSesi(p.nama, item, minit, p.met || INTENSITI[p.intensiti]?.met || 6, { mod: p.mod });
}
async function simpanSesi(nm, item, minit, met, x = {}) {
  const r = await D.simpan({ jenis: 'SENAMAN', pemilik: saya(), tarikh: iso(), data: { nama: nm, item, minit, met, ...x } });
  setTimeout(() => { if (timbunan.length) tutup(timbunan.length); setTimeout(() => sesiBorang(r, true), 60); }, 60);
}
function sesiBorang(r, baru) {
  const kal = K.kalori(r, saya());
  helai(baru ? 'Syabas, senaman siap' : r.data.nama, `<div class="angka" style="grid-template-columns:repeat(3,1fr)"><div><b>${no(r.data.minit)}</b><span>minit</span></div><div><b>${kal ?? '–'}</b><span>kcal anggaran</span></div><div><b>${K.streak(saya())}</b><span>hari streak</span></div></div>
    <p class="redup" style="margin-bottom:14px">${baru ? 'Sudah direkod. Tambah butiran jika mahu.' : tarikhPapar(r.tarikh, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
    <form data-f="sesi" data-id="${r.id}">${untukSiapa(r.pemilik)}${pilihan('Bagaimana rasanya?', 'rasa', [['', 'Pilih'], ['ringan', 'Ringan'], ['sesuai', 'Sesuai'], ['berat', 'Berat']], r.data.rasa || '')}
    ${(r.data.item || []).map((i, n) => `<fieldset><legend>${h(PETA[i.id]?.nama || i.id)}</legend><div class="tiga">${nombor('Set', `set${n}`, i.set)}${nombor(PETA[i.id]?.tahan ? 'Saat' : 'Ulangan', `ulang${n}`, i.ulang)}${ADA_KG(PETA[i.id]) ? nombor('Kg', `kg${n}`, i.kg) : ''}</div></fieldset>`).join('')}
    ${baru ? '' : `<div class="dua">${medan('Tarikh', 'tarikh', r.tarikh, `type="date" max="${iso()}" required`)}${nombor('Minit', 'minit', r.data.minit, 'min="0.1" step="any" required')}</div>`}
    <button class="btn utama penuh">Simpan</button></form>${baru ? '' : `<button class="teksbtn bahaya" data-a="padam" data-v="${r.id}">Padam rekod</button>`}`);
}

/* Dadu dan kad terup: tiada pemasa, kira masa dari mula hingga tamat */
let main2 = null;
const calonMudah = otot => SENAMAN.filter(s => alatPilih().includes(s.alat) && s.tahap <= (T().autoTahap || 2) && !s.tahan && (!otot || otot.includes(s.otot)) && !perluElak(s, D.profil(saya()).cedera));
const rawak = a => a[Math.floor(Math.random() * a.length)];
const SIMBOL = { '♥': ['dada', 'bahu', 'lengan', 'belakang'], '♦': ['core'], '♣': ['kaki', 'punggung'], '♠': ['kardio', 'seluruh'] };
function mulaMain(jenis) {
  hidupkanBunyi();
  main2 = { jenis, mula: Date.now(), item: {}, kini: null };
  if (jenis === 'terup') {
    main2.dek = Object.keys(SIMBOL).flatMap(b => Array.from({ length: 13 }, (_, i) => [b, i + 1]));
    for (let i = 51; i; i--) { const j = Math.floor(Math.random() * (i + 1)); [main2.dek[i], main2.dek[j]] = [main2.dek[j], main2.dek[i]]; }
    main2.peta = Object.fromEntries(Object.entries(SIMBOL).map(([k, o]) => [k, rawak(calonMudah(o).length ? calonMudah(o) : calonMudah())]));
  }
  if (!calonMudah().length) return toast('Tiada senaman sepadan. Semak alat dan kecederaan.');
  helai(MOD[jenis][0], '<div id="main2"></div>', { bilaTutup: () => { main2 = null; } });
  paparMain();
}
function paparMain() {
  const m = main2, k = m.kini, bil = Object.values(m.item).reduce((a, i) => a + i.set, 0);
  $('#main2').innerHTML = `${m.jenis === 'terup' ? `<p class="redup">${Object.entries(m.peta).map(([b, s]) => `${b} ${h(s.nama)}`).join(', ')}. J, Q, K = 10. As = 11.</p>` : ''}
    ${k ? `<div class="terup ${'♥♦'.includes(k.simbol) ? 'm' : ''}">${h(k.muka)}${k.simbol ? `<br>${k.simbol}` : ''}</div><h2 style="text-align:center">${k.ulang} × ${h(k.s.nama)}</h2><p style="text-align:center;margin-bottom:16px">${h(k.s.arahan)}</p>` : `<p style="margin:20px 0">${MOD[m.jenis][1]}. Berhenti bila-bila masa.</p>`}
    <button class="btn utama penuh" data-a="mainSeterus" ${m.dek && !m.dek.length ? 'disabled' : ''}>${m.jenis === 'dadu' ? 'Baling dadu' : m.dek.length ? `Buka kad (${m.dek.length} lagi)` : 'Kad habis'}</button>
    ${bil ? `<button class="btn penuh" style="margin-top:10px" data-a="mainTamat">Tamat dan simpan (${bil} set)</button>` : ''}`;
}

/* ---------- Borang ---------- */

function kardioKira(d) {
  if (!d.minit) return '<p class="redup">Isi minit untuk melihat kiraan.</p>';
  const s = d.pemilik === 'berdua' ? saya() : d.pemilik, x = { ...d, ukurSiapa: s }, r = { jenis: 'KARDIO', data: x }, k = K.kalori(r, s), z = K.zonHr(d.hr, s), b = K.bandingKardio(x, s, d.id, d.tarikh);
  return `<p><b>${ringkasKardio(r, s)}</b></p><p>Tahap ${K.NAMA_TAHAP[K.tahapKardio(x, s)].toLowerCase()}${z !== null ? `, ${z ? 'zon HR ' + z : 'bawah zon 1'}` : ''}${d.lompat ? `, ${no(d.lompat / d.minit, 0)} lompatan seminit` : ''}</p>
    ${k === null ? '<p class="redup">Isi berat badan di Tetapan, Profil, untuk anggaran kalori.</p>' : ''}${d.hr && !K.hrMax(s) ? '<p class="redup">Isi umur di Tetapan, Profil, untuk zon HR.</p>' : ''}
    ${d.hrLepas && d.hrAkhir ? `<p>HR turun ${no(d.hrAkhir - d.hrLepas, 0)} dalam 1 minit</p>` : ''}${b.hasil.map(t => `<p class="redup">${t}</p>`).join('')}${b.terbaik.map(t => `<span class="lencana">Rekod baru: ${t}</span> `).join('')}`;
}
const dataKardio = f => { const d = nilaiBorang(f); if (d.pusingan) d.km = Math.round(d.pusingan * (d.trek || 400)) / 1000; d.id = f.dataset.id; return d; };

function salinKad() { // simpanan khas supaya kad boleh dibuka tanpa PIN
  const kad = {};
  for (const s of ['a', 'b']) { const k = D.profil(s).kad; if (k) kad[s] = { nama: nama(s), ...k }; }
  T().kad = { ...(T().kad || {}), ...kad };
  return D.simpanMeta();
}
const simpanProfil = d => D.simpan({ id: 'profil-' + saya(), jenis: 'PROFIL', pemilik: saya(), data: { ...D.profil(saya()), ...d } });

const borang = {
  async api(d) {
    const u = d.api.trim();
    if (!D.apiSah(u)) throw new Error('Link mesti bermula https://script.google.com/macros/s/ dan berakhir /exec');
    const j = await D.panggil('status', {}, u);
    meta.api = u;
    pintuMod = j.sedia ? '' : 'pasang';
    await D.simpanMeta();
    if (timbunan.length) { tutup(timbunan.length); meta.sesi = null; await D.simpanMeta(); ui.terkunci = true; }
    papar();
  },
  async pasang(d) {
    await D.panggil('pasang', d);
    meta.nama = { a: d.namaA, b: d.namaB };
    pintuSiapa = 'a';
    await borang.masuk({ pin: d.pinA });
  },
  async masuk(d) {
    if (!pintuSiapa) throw new Error('Pilih profil dahulu.');
    const j = await D.panggil('masuk', { siapa: pintuSiapa, pin: d.pin });
    meta.nama = { ...meta.nama, ...j.nama };
    await D.tetapPin(j.siapa, d.pin);
    const p = D.profil(j.siapa);
    await mulaSesi({ token: j.token, siapa: j.siapa });
    await D.sync().catch(() => {});
    if (!D.profil(j.siapa).nama) await simpanProfil({ ...p, nama: meta.nama[j.siapa] });
    papar();
  },
  async lokal(d) {
    meta.nama = { a: d.namaA, b: d.namaB };
    await D.tetapPin('a', d.pinA);
    await D.tetapPin('b', d.pinB);
    await mulaSesi({ lokal: true, siapa: 'a' });
    await simpanProfil({ nama: d.namaA });
  },
  async masukLokal(d) {
    if (!pintuSiapa) throw new Error('Pilih profil dahulu.');
    if (!await D.semakPin(pintuSiapa, d.pin)) throw new Error('PIN salah.');
    await mulaSesi({ lokal: true, siapa: pintuSiapa });
  },
  async bukaKunci(d) {
    if (!await D.semakPin(saya(), d.pin)) throw new Error('PIN salah.');
    ui.terkunci = false;
    papar();
    laluSync();
    segarLuar();
  },
  async sesi(d, f) {
    const r = D.rekod.get(f.dataset.id);
    const item = (r.data.item || []).map((i, n) => ({ ...i, set: d['set' + n], ulang: d['ulang' + n], ...(d['kg' + n] ? { kg: d['kg' + n] } : {}) }));
    await D.simpan({ ...r, pemilik: d.pemilik, tarikh: d.tarikh || r.tarikh, data: { ...r.data, item, rasa: d.rasa, minit: d.minit || r.data.minit } });
    siapSimpan();
  },
  async kardio(_, f) {
    const { id, pemilik, tarikh, pusingan, trek, ...d } = dataKardio(f);
    Object.keys(d).forEach(k => { if (d[k] === null || d[k] === '') delete d[k]; });
    if (d.skala) d.skala = +d.skala;
    d.ukurSiapa = pemilik === 'berdua' ? saya() : pemilik;
    await D.simpan({ id: id || undefined, jenis: 'KARDIO', pemilik, tarikh, data: d });
    siapSimpan();
  },
  async berat(d, f) {
    if (!N.UKUR.some(([k]) => d[k])) throw new Error('Isi sekurang-kurangnya satu bacaan.');
    if (d.tinggi) await simpanProfil({ tinggi: d.tinggi });
    await D.simpan({ id: f.dataset.id || `berat-${saya()}-${d.tarikh}`, jenis: 'BERAT', pemilik: saya(), tarikh: d.tarikh, data: Object.fromEntries(N.UKUR.map(([k]) => [k, d[k]]).filter(x => x[1])) });
    siapSimpan();
  },
  async profil(d, f) {
    d.cedera = [...f.querySelectorAll('[name=cederaV]:checked')].map(i => i.value.slice(2));
    delete d.cederaV;
    const kg = d.berat; delete d.berat;
    if (kg && kg !== K.beratKini(saya())) await D.simpan({ id: `berat-${saya()}-${iso()}`, jenis: 'BERAT', pemilik: saya(), tarikh: iso(), data: { ...(D.rekod.get(`berat-${saya()}-${iso()}`)?.data || {}), kg } });
    await simpanProfil(d);
    siapSimpan();
    const t = d.sasaranBerat && d.tinggi && K.bmi(d.sasaranBerat, d.tinggi) < 18.5;
    if (t) toast('Sasaran berat itu di bawah julat sihat. Semak semula.');
  },
  async app(d, f) {
    const { pemilik, tarikh, susulan, ...x } = d;
    await D.simpan({ id: f.dataset.id || undefined, jenis: 'APPOINTMENT', pemilik, tarikh, data: x });
    if (susulan) await D.simpan({ jenis: 'APPOINTMENT', pemilik, tarikh: susulan, data: { nama: x.nama + ' (susulan)', masa: x.masa, tempat: x.tempat, ingat: x.ingat } });
    siapSimpan();
  },
  async supp(d, f) {
    const lama = D.rekod.get(f.dataset.id), waktu = [d.w1, d.w2, d.w3].filter(Boolean).sort();
    const tukarStok = !lama || d.stok !== bakiStok(lama);
    await D.simpan({ id: lama?.id, jenis: 'SUPPLEMENT', pemilik: saya(), data: { nama: d.nama, dos: d.dos, waktu: [...new Set(waktu)], unit: d.unit || 1, ingat: d.ingat,
      stok: tukarStok ? d.stok : lama.data.stok, stokMasa: tukarStok ? Date.now() : lama.data.stokMasa } });
    siapSimpan();
  },
  async kad(d) {
    const { kadKongsi, buka, ...k } = d;
    await simpanProfil({ kad: buka ? k : null, kadKongsi });
    if (!buka && T().kad) delete T().kad[saya()];
    await salinKad();
    siapSimpan();
  },
  async paparan(d) { Object.assign(T(), d); await D.simpanMeta(); siapSimpan(); },
  async suara({ kiraSuara, ...d }) { Object.assign(T(), d, { tanpaKira: !kiraSuara }); await D.simpanMeta(); siapSimpan(); },
  async privasi(d) {
    T().tanpaKunci = !d.kunciBuka;
    await D.simpanMeta();
    await simpanProfil({ sembunyiBerat: d.sembunyiBerat });
    siapSimpan();
  },
  async pin(d) {
    if (d.baru !== d.ulangPin) throw new Error('PIN baru tidak sama.');
    if (meta.sesi.lokal) { if (!await D.semakPin(saya(), d.lama)) throw new Error('PIN lama salah.'); }
    else await D.panggil('tukarPin', { token: meta.sesi.token, lama: d.lama, baru: d.baru });
    await D.tetapPin(saya(), d.baru);
    siapSimpan('PIN sudah ditukar');
  },
  async had(d) {
    const had = {};
    [['Brisk walk', 'bw'], ['Joging', 'jg'], ['Basikal', 'bs']].forEach(([n, k]) => { if (d[k + 0] && d[k + 1]) had[n] = [d[k + 0], d[k + 1]]; });
    await simpanProfil({ had, sasaranKm: d.sasaranKm });
    siapSimpan();
  }
};
/** Tutup borang dan kembali ke halaman yang membukanya (contoh: Tetapan), atau ke halaman utama tab. */
const keSub = () => tutup(timbunan.length - 1 - timbunan.findLastIndex(t => t.sub));
function siapSimpan(t = 'Disimpan') { keSub(); papar(); toast(t); }

/* ---------- Aksi butang ---------- */

const ubahT = (k, v) => { T()[k] = v; D.simpanMeta(); };
/** Lukis semula tanpa mengubah kedudukan skrol halaman dan baris cip. */
function kekalSkrol(lukis) {
  const y = scrollY, x = [...document.querySelectorAll('.cip')].map(c => c.scrollLeft);
  lukis();
  document.querySelectorAll('.cip').forEach((c, i) => { c.scrollLeft = x[i] || 0; });
  scrollTo(0, y);
}
const pilihHasil = () => { ui.had = 30; kekalSkrol(papar); };
const aksi = {
  tutup: () => tutup(),
  hal: v => { tutup(timbunan.length); ui.hal = v; papar(); scrollTo(0, 0); },
  sub: v => { helai(SUB[v][0], `<div data-sub="${v}"></div>`); Object.assign(timbunan.at(-1), { sub: v }); papar(); },
  julat: v => { ui.julat = v; papar(); },
  siapaLihat: v => { ui.siapa = v; papar(); },
  paceAkt: v => { ui.paceAkt = v; papar(); },
  fAlat: v => { ui.alat = v; pilihHasil(); }, fOtot: v => { ui.otot = v; pilihHasil(); }, fTahap: v => { ui.tahap = v; pilihHasil(); },
  lagi: () => { ui.had += 40; $('#hasil').innerHTML = barisSenaman(); },
  tik: v => { ui.pilih = ui.pilih.includes(v) ? ui.pilih.filter(x => x !== v) : [...ui.pilih, v]; kekalSkrol(papar); },
  kosongPilih: () => { ui.pilih = []; papar(); },
  syncKini: () => meta.sesi.lokal ? aksi.sambungan() : (toast('Sedang sync'), laluSync(true)),

  pintuSiapa: (v, d, el) => { pintuSiapa = v; el.parentNode.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b === el)); $('.pin').focus(); },
  modLokal: () => { pintuMod = 'lokal'; pintu(); }, modMasukLokal: () => { pintuMod = 'masukLokal'; pintu(); },
  pintuBalik: () => { if (pintuMod === 'pasang') meta.api = ''; pintuMod = ''; pintu(); },
  tukarApi: () => { meta.api = ''; meta.sesi = null; D.simpanMeta(); pintu(); },

  butiran(v) {
    const s = PETA[v];
    let henti = () => {};
    const el = helai(s.nama, `${s.anim ? '<svg class="bayang" role="img" aria-label="Animasi cara"></svg>' : ''}<p style="font-size:1.1rem">${h(s.arahan)}</p>
      <div class="kad amaran" style="margin-top:14px"><b>Kesilapan biasa</b><p>${h(s.silap)}</p></div>
      <p class="redup">${s.anim ? 'Bahagian merah ialah otot yang bekerja. ' : ''}${ALAT[s.alat]}, ${s.otot}, ${TAHAP[s.tahap].toLowerCase()}${s.sebelah ? '. Tukar sebelah pada separuh masa' : ''}. Kali terakhir: ${lepasTeks(K.kaliTerakhir(saya())[s.id])}.</p>
      <button class="btn" style="margin-top:14px" data-a="dengar" data-v="${s.id}">Dengar arahan</button>`, { bilaTutup: () => henti() });
    henti = mainAnim($('.bayang', el), s.anim, undefined, s.otot);
  },
  dengar: v => { hidupkanBunyi(); sebut(`${PETA[v].nama}. ${PETA[v].arahan}`); },

  auto(v) { bukaBina({ nama: 'Auto senaman', item: [], ...(eks.tangga() || {}), ...(modPuasa() === 'ramadan' ? { intensiti: 'ringan' } : {}), auto: { minit: +v || ktr.minitSekolah() || T().autoMinit || 10 } }); janaAuto(); paparBina(); },
  autoMinit: v => { bina.auto.minit = +v; ubahT('autoMinit', +v); janaAuto(bina.item.filter(i => i.kunci)); paparBina(); },
  autoAlat: v => { const a = alatPilih(), b = a.includes(v) ? a.filter(x => x !== v) : [...a, v]; if (!b.length) return toast('Pilih sekurang-kurangnya satu alat'); ubahT('alat', b); janaAuto(bina.item.filter(i => i.kunci)); paparBina(); },
  autoTahap: v => { ubahT('autoTahap', +v); eks.setTahap(+v); janaAuto(bina.item.filter(i => i.kunci)); paparBina(); },
  kocok: () => { janaAuto(bina.item.filter(i => i.kunci)); paparBina(); },
  kunciItem: (_, d) => { bina.item[d.i].kunci = !bina.item[d.i].kunci; paparBina(); },
  tukarItem(_, d) {
    const lain = bina.item.filter((_, n) => n !== +d.i), a = K.auto({ siapa: saya(), minit: 10, alat: alatPilih(), tahap: T().autoTahap || 2, kunci: lain.map(i => i.id), bilangan: lain.length + 1, elak: [bina.item[d.i].id] });
    const id = a.ids.find(x => !lain.some(i => i.id === x));
    if (!id) return toast('Tiada pilihan lain');
    [bina.item[d.i]] = itemBaru([id]);
    paparBina();
  },
  naikItem: (_, d) => { const i = +d.i, a = bina.item; [a[i - 1], a[i]] = [a[i], a[i - 1]]; paparBina(); },
  buangItem: (_, d) => { bina.item.splice(+d.i, 1); paparBina(); },
  intensiti: v => { const x = nilaiIntensiti(v); Object.assign(bina, { intensiti: v, kerja: x.kerja, rehat: x.rehat, cycle: x.cycle }); if (bina.auto) janaAuto(bina.item); ubahT('intensitiAkhir', v); paparBina(); },
  binaPilih: () => bukaBina({ item: itemBaru(ui.pilih) }),
  bukaFav: v => { const r = D.rekod.get(v); bukaBina({ ...r.data, item: r.data.item.filter(i => PETA[i.id]).map(i => ({ ...itemBaru([i.id])[0] })) }); },
  mulaBina: () => { const p = pelanData(); if (!bina.auto) ui.pilih = []; mulaSesiSenaman(p); },
  async simpanFav() {
    const n = prompt('Nama kegemaran', bina.nama)?.trim();
    if (!n) return;
    await D.simpan({ jenis: 'KEGEMARAN', pemilik: saya(), data: { ...pelanData(), nama: n.slice(0, 40) } });
    toast('Disimpan dalam kegemaran');
  },
  async simpanHari() {
    await D.simpan({ id: `pelan-${saya()}-${iso()}`, jenis: 'PELAN', pemilik: saya(), tarikh: iso(), data: pelanData() });
    ui.hal = 'utama'; ui.pilih = [];
    tutup(timbunan.length);
    siapSimpan('Dijadikan senaman hari ini');
  },
  mulaHari: () => { const p = pelanHariIni(); if (p && !p.padam) bukaBina({ ...p.data, item: p.data.item.filter(i => PETA[i.id]) }); else aksi.auto(); },

  mod(v) {
    if (v === 'dadu' || v === 'terup') return mulaMain(v);
    const X = { lima: { kerja: 40, rehat: 20, cycle: 1, n: 5, panas: false, regang: false, intensiti: 'berat' }, tabata: { n: 2, intensiti: 'power' }, emom: { minit: 10, ulang: 10, n: 5, intensiti: 'berat' }, amrap: { minit: 10, ulang: 10, n: 4, intensiti: 'berat' }, superset: { n: 6 } }[v];
    const { n, ...x } = X;
    const ids = ui.pilih.length >= 2 ? ui.pilih : K.auto({ siapa: saya(), minit: 10, alat: alatPilih(), tahap: T().autoTahap || 2, bilangan: n }).ids;
    bukaBina({ nama: MOD[v][0], mod: v, item: itemBaru(ids), ...x });
  },
  cabMula: v => D.simpan({ id: `cabaran-${saya()}-${v}`, jenis: 'CABARAN', pemilik: saya(), tarikh: iso(), data: { nama: CABARAN[v].nama, siap: [] } }).then(papar),
  cabTik(v, d) { if (v === 'jalan' && !D.rekod.get(`cabaran-${saya()}-${v}`).data.siap.includes(+d.i)) toast('Rekod juga dalam Kardio supaya minit dikira'); const r = D.rekod.get(`cabaran-${saya()}-${v}`), i = +d.i, a = r.data.siap; D.simpan({ ...r, data: { ...r.data, siap: a.includes(i) ? a.filter(x => x !== i) : [...a, i] } }).then(pilihHasil); },
  sesiBuka: v => sesiBorang(D.rekod.get(v)),
  async padam(v) {
    if (!confirm('Padam rekod ini?')) return;
    await D.padam(v);
    keSub();
    papar();
    toast('Dipadam');
  },

  pJeda: () => sesi?.jeda(), pLangkau: () => sesi?.langkau(), pUlang: () => sesi?.ulang(),
  pSenyap: () => { ubahT('senyap', !T().senyap); if (T().senyap) speechSynthesis?.cancel(); paparL = null; paparPemasa(sesi); },
  pRentak: () => { const k = ['', 'laju', 'tutup', 'perlahan']; ubahT('rentak', k[(k.indexOf(T().rentak || '') + 1) % 4]); sesi.tukarRentak(); paparL = null; paparPemasa(sesi); },
  pusingan: () => { $('#pus').textContent = ++sesi.pusingan; bip(true); },
  pCara() {
    const s = sesi.l.s;
    sesi.jeda(true);
    aksi.butiran(s.id);
    const t = timbunan.at(-1);
    t.el.style.zIndex = 30;
    const asal = t.bilaTutup;
    t.bilaTutup = () => { asal(); sesi?.jeda(false); };
    sesi.cara();
  },
  pTamat() { if (!sesi) return; const s = sesi; s.jeda(true); if (confirm('Tamatkan senaman sekarang?')) s.henti(false); else s.jeda(false); },
  mainSeterus() {
    const m = main2;
    if (m.jenis === 'dadu') { const n = 1 + Math.floor(Math.random() * 6); m.kini = { muka: '⚀⚁⚂⚃⚄⚅'[n - 1], simbol: '', ulang: n * 3, s: rawak(calonMudah()) }; }
    else { const [b, n] = m.dek.pop(); m.kini = { muka: { 1: 'A', 11: 'J', 12: 'Q', 13: 'K' }[n] || String(n), simbol: b, ulang: n === 1 ? 11 : Math.min(10, n), s: m.peta[b] }; }
    const k = m.kini, i = m.item[k.s.id] ||= { id: k.s.id, set: 0, jum: 0, ...kgCadang(k.s.id) };
    i.set++; i.jum += k.ulang;
    bip(true);
    sebut(`${k.ulang} ${k.s.nama}`);
    paparMain();
  },
  mainTamat() {
    const m = main2, minit = Math.max(1, Math.round((Date.now() - m.mula) / 6000) / 10);
    simpanSesi(MOD[m.jenis][0], Object.values(m.item).map(i => ({ id: i.id, set: i.set, ulang: Math.round(i.jum / i.set), ...(i.kg ? { kg: i.kg } : {}) })), minit, 6, { mod: m.jenis });
  },

  kardioBorang(v) {
    const r = v ? D.rekod.get(v) : null, d = r?.data || { aktiviti: D.senarai('KARDIO', saya())[0]?.data.aktiviti || 'Brisk walk' };
    const f = helai(r ? 'Ubah aktiviti' : 'Tambah aktiviti', `<form data-f="kardio" data-id="${r?.id || ''}">${pilihan('Aktiviti', 'aktiviti', Object.keys(KARDIO).map(k => [k, k]), d.aktiviti)}
      <div class="lain">${medan('Nama aktiviti', 'namaLain', d.namaLain, 'maxlength="40"')}</div>
      <div class="dua">${nombor('Minit (wajib)', 'minit', d.minit, 'min="1" max="1440" step="any" required')}${nombor('Jarak (km)', 'km', d.km, 'min="0" max="500" step="any"')}
      ${medan('Tarikh', 'tarikh', r?.tarikh || iso(), `type="date" max="${iso()}" required`)}${untukSiapa(r?.pemilik || saya())}</div>
      <div class="kad" id="kira"></div>
      <details class="jadual" ${d.hr || d.kal || d.nota ? 'open' : ''}><summary>Butiran pilihan</summary><div class="dua">${nombor('Purata HR', 'hr', d.hr, 'min="30" max="240"')}${nombor('Kalori dari jam', 'kal', d.kal, 'min="1" max="9999"')}
      ${nombor('Pusingan trek', 'pusingan', '', 'min="0" step="any"')}${nombor('Meter sepusingan', 'trek', 400, 'min="50" max="5000"')}
      ${nombor('Jumlah lompatan', 'lompat', d.lompat, 'min="0"')}${pilihan('Skala penat', 'skala', [['', 'Pilih'], ...Array.from({ length: 10 }, (_, i) => [i + 1, i + 1])], d.skala || '')}
      ${nombor('HR rehat', 'hrRehat', d.hrRehat, 'min="30" max="150"')}${nombor('HR sebaik tamat', 'hrAkhir', d.hrAkhir, 'min="30" max="240"')}${nombor('HR selepas 1 minit', 'hrLepas', d.hrLepas, 'min="30" max="240"')}</div>
      <label>Catatan<textarea name="nota" maxlength="500">${h(d.nota)}</textarea></label></details>
      <p class="ralat"></p><button class="btn utama penuh">Simpan</button></form>${r ? `<button class="teksbtn bahaya" data-a="padam" data-v="${r.id}">Padam rekod</button>` : ''}`);
    const b = $('form', f), kira = () => { const x = dataKardio(b); if (x.skala) x.skala = +x.skala; $('.lain', b).hidden = x.aktiviti !== 'Lain-lain'; $('#kira').innerHTML = kardioKira(x); };
    b.addEventListener('input', kira);
    kira();
  },
  beratBorang() {
    const s = saya(), p = D.profil(s), rekod = t => { const r = D.rekod.get(`berat-${s}-${t}`); return r && !r.padam ? r.data : {}; }, d = rekod(iso());
    const ringkas = r => [r.data.kg && no(r.data.kg) + ' kg', r.data.kg && p.tinggi && 'BMI ' + no(K.bmi(r.data.kg, p.tinggi)), r.data.lemak && no(r.data.lemak) + '% lemak', ...N.UKUR.slice(2).map(([k, t]) => r.data[k] && `${t.toLowerCase()} ${no(r.data[k])} cm`)].filter(Boolean).join(', ');
    const b = helai('Berat, BMI dan body fat', `<form data-f="berat">${medan('Tarikh', 'tarikh', iso(), `type="date" max="${iso()}" required`)}<div class="dua">${nombor('Berat (kg)', 'kg', d.kg, 'min="25" max="300" step="0.1"')}${nombor('Body fat (%)', 'lemak', d.lemak, 'min="3" max="70" step="0.1"')}${nombor('Pinggang (cm)', 'pinggang', d.pinggang, 'min="40" max="200" step="0.1"')}${p.tinggi ? '' : nombor('Tinggi (cm)', 'tinggi', null, 'min="100" max="230" step="any"')}</div><details class="jadual" ${d.pinggul || d.lengan || d.paha ? 'open' : ''}><summary>Ukuran lain</summary><div class="tiga">${N.UKUR.slice(3).map(([k, t, u, a, z]) => nombor(`${t} (cm)`, k, d[k], `min="${a}" max="${z}" step="0.1"`)).join('')}</div><p class="redup">Ukur di tempat yang sama setiap kali.</p></details><div id="badanKira" aria-live="polite"></div><p class="ralat"></p><button class="btn utama penuh">Simpan</button></form>
      <h2>Rekod lepas</h2><ul class="senarai">${N.ukuran(s).slice(0, 20).map(r => `<li><div class="isi"><b>${ringkas(r)}</b><small>${tarikhPapar(r.tarikh)}</small></div><button class="ikonbtn" data-a="padam" data-v="${r.id}" aria-label="Padam">✕</button></li>`).join('') || '<li class="kosong">Belum ada rekod.</li>'}</ul>`);
    const f = $('form', b), kira = () => {
      const v = k => +f.elements[k]?.value || null, x = K.badan(v('kg'), v('lemak'), { ...p, tinggi: p.tinggi || v('tinggi') });
      $('#badanKira', b).innerHTML = x.bmi || x.lemak ? `<div class="kad">${x.bmi ? `<p>BMI <b>${no(x.bmi)}</b>, ${x.tahapBmi.toLowerCase()}</p>` : ''}${x.lemak ? `<p>Body fat <b>${no(x.lemak)}%</b>${x.tahapLemak ? `, ${x.tahapLemak.toLowerCase()}` : ''}${x.kgLemak ? `. Lemak ${no(x.kgLemak)} kg, selain lemak ${no(v('kg') - x.kgLemak)} kg` : ''}</p>${p.jantina ? '' : '<p class="redup">Isi jantina di Tetapan, Profil, untuk tahap body fat.</p>'}` : ''}<p class="redup">Rujukan sahaja, bukan diagnosis. Timbang pada waktu yang sama supaya bacaan boleh dibanding.</p></div>` : '';
    };
    f.addEventListener('input', e => { if (e.target.name === 'tarikh') { const r = rekod(e.target.value); N.UKUR.forEach(([k]) => { f.elements[k].value = r[k] ?? ''; }); } kira(); });
    kira();
  },
  profilBorang() {
    const s = saya(), p = D.profil(s);
    helai('Profil', `<form data-f="profil">${medan('Nama panggilan', 'nama', nama(s), 'required maxlength="30"')}<div class="dua">${pilihan('Jantina', 'jantina', [['', 'Pilih'], ['L', 'Lelaki'], ['P', 'Perempuan']], p.jantina || '')}${nombor('Umur', 'umur', p.umur, 'min="13" max="100"')}
      ${nombor('Tinggi (cm)', 'tinggi', p.tinggi, 'min="100" max="230" step="any"')}${nombor('Berat (kg)', 'berat', K.beratKini(s), 'min="25" max="300" step="0.1"')}${nombor('Sasaran berat (kg)', 'sasaranBerat', p.sasaranBerat, 'min="25" max="300" step="0.1"')}${nombor('Berat kettlebell (kg)', 'kb', p.kb || 6, 'min="1" max="100" step="any"')}</div>
      ${medan('Matlamat', 'matlamat', p.matlamat, 'maxlength="120" placeholder="Contoh: turun 5 kg, lebih bertenaga"')}${medan('Alahan', 'alahan', p.alahan, 'maxlength="200"')}
      <fieldset><legend>Kecederaan. Auto senaman akan elak bahagian ini.</legend>${Object.entries(CEDERA).map(([k, t]) => `<label class="suis"><input type="checkbox" name="cederaV" value="v:${k}" ${(p.cedera || []).includes(k) ? 'checked' : ''}>${t}</label>`).join('')}</fieldset>
      <button class="btn utama penuh">Simpan</button></form>`);
  },
  appBorang(v) {
    const r = v ? D.rekod.get(v) : null, d = r?.data || { ingat: true, masa: '09:00' };
    helai(r ? 'Appointment' : 'Tambah appointment', `<form data-f="app" data-id="${r?.id || ''}">${medan('Jenis', 'nama', d.nama, 'required maxlength="60" list="jenisApp" placeholder="Contoh: klinik gigi"')}<datalist id="jenisApp"><option value="Klinik"><option value="Klinik gigi"><option value="Pakar"><option value="Ujian darah"><option value="Fisioterapi"></datalist>
      <div class="dua">${medan('Tarikh', 'tarikh', r?.tarikh, 'type="date" required')}${medan('Masa', 'masa', d.masa, 'type="time" required')}</div>${untukSiapa(r?.pemilik || saya())}${medan('Tempat', 'tempat', d.tempat, 'maxlength="120"')}
      ${medan('Persediaan', 'sedia', d.sedia, 'maxlength="200" placeholder="Contoh: puasa 8 jam"')}<label>Hasil<textarea name="hasil" maxlength="1000">${h(d.hasil)}</textarea></label>${r ? medan('Tarikh susulan', 'susulan', '', `type="date" min="${iso()}"`) : ''}
      ${suis('Ingatkan melalui Google Calendar', 'ingat', d.ingat)}${meta.sesi.lokal ? '<p class="redup">Peringatan berfungsi selepas sambung ke Google.</p>' : ''}<button class="btn utama penuh">Simpan</button></form>${r ? `<button class="teksbtn bahaya" data-a="padam" data-v="${r.id}">Padam</button>` : ''}`);
  },
  suppBorang(v) {
    const r = v ? D.rekod.get(v) : null, d = r?.data || { ingat: true, waktu: ['08:00'], unit: 1 };
    helai(r ? 'Supplement' : 'Tambah supplement', `<form data-f="supp" data-id="${r?.id || ''}">${medan('Nama', 'nama', d.nama, 'required maxlength="60"')}${medan('Dos ikut label', 'dos', d.dos, 'required maxlength="80" placeholder="Salin daripada label"')}
      <div class="tiga">${[0, 1, 2].map(i => medan('Masa ' + (i + 1), 'w' + (i + 1), d.waktu?.[i], `type="time" ${i ? '' : 'required'}`)).join('')}</div><div class="dua">${nombor('Baki stok (biji)', 'stok', r ? bakiStok(r) : null, 'min="0"')}${nombor('Biji setiap kali', 'unit', d.unit, 'min="0.5" step="0.5"')}</div>
      ${suis('Ingatkan melalui Google Calendar', 'ingat', d.ingat)}<p class="redup" style="margin-bottom:12px">Apps ini tidak mencadangkan dos. Ikut label atau nasihat doktor.</p><button class="btn utama penuh">Simpan</button></form>${r ? `<button class="teksbtn bahaya" data-a="padam" data-v="${r.id}">Padam</button>` : ''}`);
  },
  async suppAmbil(v, d) {
    const id = `sl-${v}-${iso()}-${d.w.replace(':', '')}`, ada = D.rekod.get(id);
    await D.simpan({ id, jenis: 'SUPPLOG', pemilik: saya(), tarikh: iso(), data: { supp: v, w: d.w, nama: D.rekod.get(v).data.nama }, padam: ada ? !ada.padam : false });
    pilihHasil();
  },
  async cuti() {
    const c = D.profil(saya()).cuti || [], hari = iso();
    const baru = K.dalamCuti(saya(), hari) ? c.map(x => !x.hingga || x.hingga >= hari ? { ...x, hingga: K.tambahHari(hari, -1) } : x).filter(x => x.hingga >= x.dari) : [...c, { dari: hari }];
    await simpanProfil({ cuti: baru.slice(-50) });
    toast(K.dalamCuti(saya(), hari) ? 'Mod sakit atau cuti dihidupkan' : 'Mod sakit atau cuti ditamatkan');
    pilihHasil();
  },
  kad() {
    const k = Object.values(T().kad || {}).filter(Boolean);
    helai('Kad kecemasan', k.map(x => `<div class="kad"><h3>${h(x.nama)}</h3><table>${[['Jenis darah', x.darah], ['Alahan', x.alahan], ['Penyakit', x.penyakit], ['Ubat', x.ubat], ['Hubungi', x.waris]].filter(y => y[1]).map(([a, b]) => `<tr><th>${a}</th><td>${h(b)}</td></tr>`).join('')}</table>
      ${/\d{7,}/.test((x.telefon || '').replace(/\D/g, '')) ? `<a class="btn utama penuh" style="display:block;text-align:center;text-decoration:none;margin-top:12px" href="tel:${x.telefon.replace(/[^\d+]/g, '')}">Telefon ${h(x.waris || x.telefon)}</a>` : ''}</div>`).join('') + (k.length ? '' : '<p class="kosong">Kad belum diisi.</p>') + '<a class="btn penuh" style="display:block;text-align:center;text-decoration:none;color:inherit" href="tel:999">Telefon 999</a>');
  },
  kadBorang() {
    const p = D.profil(saya()), k = p.kad || {};
    helai('Kad kecemasan', `<form data-f="kad"><p class="redup" style="margin-bottom:12px">Sesiapa yang memegang telefon ini boleh melihat kad ini tanpa PIN. Isi yang perlu sahaja.</p>${suis('Hidupkan kad', 'buka', !!p.kad)}${pilihan('Jenis darah', 'darah', ['', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(x => [x, x || 'Tidak dipaparkan']), k.darah || '')}
      ${medan('Alahan', 'alahan', k.alahan ?? p.alahan, 'maxlength="200"')}${medan('Penyakit', 'penyakit', k.penyakit, 'maxlength="200"')}${medan('Ubat', 'ubat', k.ubat, 'maxlength="200"')}${medan('Nama untuk dihubungi', 'waris', k.waris ?? nama(dia()), 'maxlength="60"')}${medan('Nombor telefon', 'telefon', k.telefon, 'type="tel" maxlength="20"')}
      ${suis('Paparkan juga pada telefon pasangan', 'kadKongsi', p.kadKongsi)}<button class="btn utama penuh">Simpan</button></form>`);
  },
  paparanBorang: () => helai('Tema dan paparan', `<form data-f="paparan">${pilihan('Warna', 'tema', [['', 'Asal: biru dan merah jambu'], ['hutan', 'Hutan: hijau'], ['senja', 'Senja: ungu'], ['laut', 'Laut: biru kehijauan'], ['kopi', 'Kopi: perang'], ['mawar', 'Mawar: merah jambu'], ['zaitun', 'Zaitun: hijau pudar'], ['kelabu', 'Kelabu: tenang']], T().tema || '')}${pilihan('Mod', 'mod', [['auto', 'Ikut telefon'], ['cerah', 'Cerah'], ['gelap', 'Gelap']], T().mod || 'auto')}${pilihan('Gambar senaman', 'gayaAnim', [['lakar', 'Lakaran berotot'], ['bayang', 'Bayang hitam']], T().gayaAnim || 'lakar')}${suis('Mod ringkas: tulisan lebih besar, halaman Utama lebih pendek', 'ringkas', T().ringkas)}<button class="btn utama penuh">Simpan</button></form>`),
  suaraBorang: () => helai('Suara dan bunyi', `<form data-f="suara">${pilihan('Suara', 'suara', [['', 'Automatik (Bahasa Melayu jika ada)'], ...suaraAda().map(v => [v.voiceURI, `${v.name} (${v.lang})`])], T().suara || '')}${pilihan('Bunyi bip', 'bunyi', [['bip', 'Bip'], ['digital', 'Digital'], ['loceng', 'Loceng']], T().bunyi || 'bip')}${pilihan('Bip ikut gerakan senaman', 'rentak', [['', 'Biasa'], ['perlahan', 'Perlahan'], ['laju', 'Laju'], ['tutup', 'Tutup']], T().rentak || '')}
      ${suis('Sebut bilangan ulangan', 'kiraSuara', !T().tanpaKira)}${suis('Bip sahaja, tanpa suara', 'tanpaSuara', T().tanpaSuara)}${suis('Senyap sepenuhnya', 'senyap', T().senyap)}<button type="button" class="btn penuh" style="margin:8px 0" data-a="cubaSuara">Cuba bunyi</button><button class="btn utama penuh">Simpan</button></form>`),
  cubaSuara(_, __, el) {
    const lama = { ...T() };
    Object.assign(T(), nilaiBorang(el.form));
    hidupkanBunyi(); bip(true); sebut('Tiga, dua, satu, mula');
    meta.tetapan = lama;
  },
  privasiBorang: () => helai('Privasi dan PIN', `<form data-f="privasi">${suis(`Sembunyikan berat saya daripada ${h(nama(dia()))}`, 'sembunyiBerat', D.profil(saya()).sembunyiBerat)}${suis('Minta PIN setiap kali apps dibuka', 'kunciBuka', !T().tanpaKunci)}<button class="btn utama penuh">Simpan</button></form>
      <h2>Tukar PIN</h2><form data-f="pin">${[['PIN lama', 'lama'], ['PIN baru', 'baru'], ['Ulang PIN baru', 'ulangPin']].map(([t, n]) => medan(t, n, '', 'type="password" inputmode="numeric" pattern="[0-9]{4,8}" maxlength="8" required autocomplete="off"')).join('')}<p class="ralat"></p><button class="btn penuh">Tukar PIN</button></form>`),
  hadBorang() {
    const s = saya(), x = n => K.hadKardio(n, s);
    helai('Had pace dan sasaran', `<form data-f="had">${nombor('Sasaran jarak sebulan (km)', 'sasaranKm', D.profil(s).sasaranKm)}
      ${[['Brisk walk', 'bw', 'Ringan jika lebih (min/km)', 'Laju jika bawah (min/km)'], ['Joging', 'jg', 'Ringan jika lebih (min/km)', 'Laju jika bawah (min/km)'], ['Basikal', 'bs', 'Ringan jika bawah (km/j)', 'Laju jika lebih (km/j)']].map(([n, k, a, b]) => `<fieldset><legend>${n}</legend><div class="dua">${nombor(a, k + 0, x(n)[0])}${nombor(b, k + 1, x(n)[1])}</div></fieldset>`).join('')}
      <p class="redup" style="margin-bottom:12px">Guna perpuluhan: 6.5 bermaksud 6 minit 30 saat.</p><button class="btn utama penuh">Simpan</button></form>`);
  },
  backup: () => helai('Backup', `<p style="margin-bottom:14px">Fail backup mengandungi data kesihatan anda. Simpan di tempat yang selamat.</p><button class="btn utama penuh" data-a="muatTurun">Muat turun backup</button><label style="margin-top:20px">Pulihkan daripada fail<input type="file" accept="application/json,.json" data-c="pulih"></label><p class="redup">Rekod yang lebih baru dalam telefon tidak akan ditimpa.</p>`),
  muatTurun() {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([D.eksport()], { type: 'application/json' }));
    a.download = `sihatberdua-${iso()}.json`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  },
  sambungan: () => helai('Sambungan', meta.sesi.lokal
    ? `<p style="margin-bottom:14px">Sambung supaya data disimpan di Google Sheets dan dikongsi dengan telefon pasangan. Rekod sedia ada akan dibawa sekali.</p><form data-f="api">${medan('Link Apps Script', 'api', '', 'type="url" placeholder="https://script.google.com/macros/s/.../exec" required')}<p class="ralat"></p><button class="btn utama penuh">Sambung</button></form>`
    : `<p>Sync terakhir: ${meta.syncAkhir ? new Date(meta.syncAkhir).toLocaleString('ms-MY') : 'belum'}</p><p class="redup">${D.belumSync()} rekod menunggu.</p><button class="btn utama penuh" style="margin:14px 0" data-a="syncKini">Sync sekarang</button><button class="btn penuh" data-a="kongsi">Hantar link kepada pasangan</button><p class="redup" style="margin-top:8px">Link itu terus menyambungkan telefon pasangan. PIN masih diperlukan.</p>`),
  async kongsi() {
    const url = `${location.origin}${location.pathname}#api=${encodeURIComponent(meta.api)}`;
    try { if (navigator.share) await navigator.share({ title: 'SihatBerdua', url }); else { await navigator.clipboard.writeText(url); toast('Link disalin'); } } catch { /* dibatalkan */ }
  },
  async keluar() {
    const n = meta.sesi.lokal ? 0 : D.belumSync();
    if (!confirm(n ? `${n} rekod belum sync dan akan kekal dalam telefon ini. Keluar?` : 'Keluar daripada profil ini?')) return;
    const lokal = meta.sesi.lokal;
    await D.keluar();
    ui.terkunci = true; ui.pilih = [];
    pintuSiapa = null;
    pintuMod = lokal ? 'masukLokal' : '';
    papar();
  }
};

const alatPapar = { aksi, borang, helai, h, saya, dia, nama, simpanProfil, cip, medan, nombor, pilihan, suis, siapSimpan, toast, ubahT, $, besar,
  lukis: () => { if (!ui.terkunci && !sesi) kekalSkrol(papar); } };
const rmd = pasangRamadan(alatPapar), mkn = pasangMakan(alatPapar);
pasangRancang(alatPapar, mkn);
pasangResepi(alatPapar, mkn);
const ktr = pasangKitaran(alatPapar, mkn);
const ltn = pasangLatihan(alatPapar, mkn, { bina: x => bukaBina(x), mula: p => mulaSesiSenaman(p) });
const bds = pasangBerdua(alatPapar, mkn);
pasangKesihatan(alatPapar, mkn);
pasangAI(alatPapar, mkn);
pasangDapur(alatPapar, mkn);
pasangFoto(alatPapar);
const ibd = pasangIbadah(alatPapar, mkn);
const sht = pasangSihat(alatPapar, mkn);
const kls = pasangKalis(alatPapar, p => mulaSesiSenaman(p));
const gim = pasangGim(alatPapar), lth = pasangLatih(alatPapar, p => mulaSesiSenaman(p), gim);
pasangHiit(alatPapar, p => mulaSesiSenaman(p));
const eks = pasangEkstra(alatPapar, mkn, { bina: x => bukaBina(x), semula: () => { if (bina?.auto) paparBina(); } });
const hrn = pasangHarian(alatPapar, mkn);
pasangLuar(alatPapar);
pasangIlmu(alatPapar);
pasangBahasa(alatPapar, pasangBelajar(alatPapar));
pasangDuit(alatPapar);
pasangNiaga(alatPapar);
rmd.sambung({ ...ibd, qada: mkn.qada });
const bdn = pasangBadan(alatPapar);
const segarLuar = () => { rmd.segar(); ltn.segar(); mkn.rujukan().catch(() => {}); ktr.segar().catch(() => {}); };

/* ---------- Peristiwa ---------- */

document.addEventListener('click', e => {
  const b = e.target.closest('[data-a]');
  if (b && !b.disabled) aksi[b.dataset.a]?.(b.dataset.v, b.dataset, b);
});
document.addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target, b = $('button:not([type=button])', f), r = $('.ralat', f);
  if (b.disabled) return;
  b.disabled = true;
  if (r) r.textContent = '';
  try { await borang[f.dataset.f](nilaiBorang(f), f); } catch (x) { if (r) r.textContent = x.message; else toast(x.message); } finally { b.disabled = false; }
});
document.addEventListener('input', e => {
  const c = e.target.dataset.c;
  if (c === 'cari') { ui.cari = e.target.value; ui.had = 30; $('#hasil').innerHTML = barisSenaman(); }
});
document.addEventListener('toggle', e => { if (e.target.dataset?.c === 'tapis') ui.tapis = e.target.open; }, true);
document.addEventListener('change', async e => {
  const t = e.target, c = t.dataset.c || t.closest('[data-c]')?.dataset.c;
  if (c === 'kg') { bina.item[t.dataset.i].kg = Math.min(100, Math.max(1, +t.value || 6)); bina.item[t.dataset.i].naik = null; }
  if (c === 'binaTik') { bina[t.name] = t.checked; paparBina(); }
  if (c === 'bina') {
    const v = Math.round(Math.min(+t.max || 600, Math.max(+t.min || 0, +t.value || 0)));
    bina[t.name] = v;
    if (['kerja', 'rehat', 'cycle'].includes(t.name) && !bina.auto) ubahT('intensiti', { ...(T().intensiti || {}), [bina.intensiti]: { ...(T().intensiti?.[bina.intensiti] || {}), [t.name]: v } });
    paparBina();
  }
  if (c === 'pulih' && t.files[0]) { try { const n = await D.import_(await t.files[0].text()); siapSimpan(`${n} rekod dipulihkan`); } catch (x) { toast(x.message); } }
});

function paparLembut() { // jangan ganggu bila pengguna sedang menaip atau bersenam
  if (sesi || timbunan.length || ui.terkunci || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) return;
  kekalSkrol(papar);
}
D.bilaBerubah(async sebab => {
  if (sebab === 'sync') { await salinKad(); paparLembut(); segarLuar(); }
  if (sebab === 'sesi') { if (!sesi) { tutup(timbunan.length); papar(); } }
});
addEventListener('online', () => laluSync());
addEventListener('offline', paparLembut);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && !ui.terkunci) { laluSync(); segarLuar(); } });
setInterval(() => { if (document.visibilityState === 'visible' && !ui.terkunci && !sesi) laluSync(); }, 300000);

/* ---------- Mula ---------- */

(async () => {
  try { await D.buka(); } catch { $('#isi').innerHTML = '<p class="kosong">Telefon ini tidak membenarkan simpanan data. Tutup mod incognito dan cuba lagi.</p>'; return; }
  // Link daripada pasangan: #api=... Hanya diterima jika belum ada pelayan.
  const u = new URLSearchParams(location.hash.slice(1)).get('api');
  if (u) {
    history.replaceState(null, '', location.pathname);
    if (!meta.api && !meta.sesi && D.apiSah(u)) { meta.api = u; await D.simpanMeta(); }
  }
  ui.terkunci = !meta.sesi || !T().tanpaKunci;
  papar();
  if (!ui.terkunci) { laluSync(); segarLuar(); }
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
  window.speechSynthesis?.getVoices();
})();
