// Pemasa senaman: bina langkah, suara, bip dan skrin kekal menyala.
import { PETA, PANAS, REGANG } from './senaman.js';
import { meta } from './data.js';
import { rentak } from './rentak.js';

/* ---------- Bunyi dan suara ---------- */

let ac;
export function hidupkanBunyi() { // mesti dipanggil daripada sentuhan pengguna
  ac ||= new (window.AudioContext || window.webkitAudioContext)();
  if (ac.state === 'suspended') ac.resume();
}
/** Main fail audio melalui saluran bunyi yang sudah dibuka oleh sentuhan. Pulangkan fungsi henti. */
export async function mainFail(blob) {
  if (!ac || ac.state !== 'running') throw new Error('Bunyi belum dibuka');
  const s = ac.createBufferSource();
  s.buffer = await ac.decodeAudioData(await blob.arrayBuffer());
  s.connect(ac.destination);
  s.start();
  return () => { try { s.stop(); } catch { /* sudah tamat */ } };
}
const NADA = { bip: 'sine', digital: 'square', loceng: 'triangle' };
export function bip(tinggi = false, lama = 0.12) {
  if (!ac || meta.tetapan.senyap) return;
  const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
  const jenis = meta.tetapan.bunyi || 'bip';
  o.type = NADA[jenis];
  o.frequency.value = (jenis === 'loceng' ? 1100 : 740) * (tinggi ? 1.5 : 1);
  const kuat = jenis === 'digital' ? 0.12 : 0.35, ekor = jenis === 'loceng' ? lama * 4 : lama;
  g.gain.setValueAtTime(kuat, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + ekor);
  o.connect(g).connect(ac.destination);
  o.start(t);
  o.stop(t + ekor);
}

/** Bip pendek untuk rentak gerakan, dijadualkan `tunggu` saat lebih awal supaya tepat. */
function bipRentak(tinggi, tunggu) {
  if (!ac || meta.tetapan.senyap) return;
  const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + tunggu, jenis = meta.tetapan.bunyi || 'bip';
  o.type = NADA[jenis];
  o.frequency.value = tinggi ? 880 : 440;
  g.gain.setValueAtTime(jenis === 'digital' ? .12 : .4, t);
  g.gain.exponentialRampToValueAtTime(.001, t + .11);
  o.connect(g).connect(ac.destination);
  o.start(t);
  o.stop(t + .12);
}

export const suaraAda = () => (window.speechSynthesis?.getVoices() || []).filter(v => /^(ms|id|en)/i.test(v.lang))
  .sort((a, b) => ['ms', 'id', 'en'].indexOf(a.lang.slice(0, 2).toLowerCase()) - ['ms', 'id', 'en'].indexOf(b.lang.slice(0, 2).toLowerCase()));
export function sebut(teks, potong = true) {
  const t = meta.tetapan;
  if (!window.speechSynthesis || t.senyap || t.tanpaSuara) return;
  if (potong) speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(teks), ada = suaraAda();
  const v = ada.find(x => x.voiceURI === t.suara) || ada.find(x => /^(ms|id)/i.test(x.lang));
  if (v) u.voice = v;
  u.lang = v?.lang || 'ms-MY';
  speechSynthesis.speak(u);
}

let kunciSkrin;
async function skrinHidup(ya) {
  try {
    if (ya) kunciSkrin = await navigator.wakeLock?.request('screen');
    else { await kunciSkrin?.release(); kunciSkrin = null; }
  } catch { /* telefon tidak menyokong atau bateri rendah */ }
}

/* ---------- Bina langkah ---------- */

/** p: { mod, item:[{id,kg}], kerja, rehat, cycle, panas, regang, minit, ulang } */
export function binaLangkah(p) {
  const L = [], S = p.item.map(i => ({ ...PETA[i.id], kg: i.kg })), n = S.length;
  const cara = s => L.push({ jenis: 'cara', saat: 10, s }, { jenis: 'sedia', saat: 3, s });
  const kerja = (s, saat, x) => L.push({ jenis: 'kerja', saat, s, ...x });
  const rehat = (saat, s, x) => { if (saat > 0) L.push({ jenis: 'rehat', saat, s, ...x }); };
  if (p.panas) PANAS.forEach(s => L.push({ jenis: 'panas', saat: 30, s }));

  if (p.mod === 'regangan') {
    p.senarai.forEach(s => L.push({ jenis: 'regang', saat: s.saat || 30, s }));
    return L;
  }
  if (p.mod === 'tabata') {
    for (let b = 0; b < n; b += 2) {
      const dua = S.slice(b, b + 2);
      dua.forEach((s, i) => { L.push({ jenis: 'cara', saat: 10, s }); if (i === dua.length - 1) L.push({ jenis: 'sedia', saat: 3, s: dua[0] }); });
      for (let r = 0; r < 8; r++) {
        kerja(dua[r % dua.length], 20, { label: `Pusingan ${r + 1} / 8` });
        if (r < 7) rehat(10, dua[(r + 1) % dua.length]);
      }
      if (b + 2 < n) rehat(60, S[b + 2]);
    }
  } else if (p.mod === 'emom') {
    S.forEach(s => L.push({ jenis: 'cara', saat: 10, s }));
    L.push({ jenis: 'sedia', saat: 3, s: S[0] });
    for (let m = 0; m < p.minit; m++) kerja(S[m % n], 60, { label: `Minit ${m + 1} / ${p.minit}`, nota: `${p.ulang || 10} ulangan, kemudian rehat hingga minit tamat`, emom: true, had: p.ulang || 10 });
  } else if (p.mod === 'amrap') {
    S.forEach(s => L.push({ jenis: 'cara', saat: 10, s }));
    L.push({ jenis: 'sedia', saat: 3, s: S[0] });
    kerja({ nama: 'AMRAP', arahan: '' }, p.minit * 60, { label: `${p.ulang || 10} ulangan setiap satu`, amrap: S });
  } else {
    const c = p.cycle, sup = p.mod === 'superset';
    for (let r = 0; r < c; r++) for (let i = 0; i < n; i++) {
      const s = S[i];
      if (r === 0) cara(s);
      kerja(s, p.kerja, { label: `Cycle ${r + 1} / ${c} · ${i + 1} / ${n}` });
      const akhir = r === c - 1 && i === n - 1;
      const pasangan = sup && i % 2 === 0 && i + 1 < n;
      if (!akhir && !pasangan) rehat(p.rehat, S[(i + 1) % n]);
    }
  }
  if (p.regang) REGANG.forEach(s => L.push({ jenis: 'regang', saat: 30, s }));
  return L;
}
export const jumlahSaat = L => L.reduce((j, l) => j + l.saat, 0);

/* ---------- Enjin ---------- */

const SEDIA = 1000; // satu saat selepas "Mula" sebelum bip pertama
export class Sesi {
  constructor(langkah, papar, tamat) {
    Object.assign(this, { L: langkah, papar, bilaTamat: tamat, i: -1, jeda_: false, aktif: 0, selesai: {} });
    this.nampak = () => { if (document.visibilityState === 'visible' && !this.jeda_) skrinHidup(true); };
  }
  mula() {
    hidupkanBunyi();
    skrinHidup(true);
    document.addEventListener('visibilitychange', this.nampak);
    this.akhir = Date.now();
    this.pergi(0);
    this.jam = setInterval(() => this.detik(), 100);
  }
  get l() { return this.L[this.i]; }
  pergi(i, baki) {
    if (i >= this.L.length) return this.henti(true);
    this.i = Math.max(0, i);
    this.baki = baki ?? this.l.saat * 1000;
    this.papar_ = null;
    this.asas = this.lalu + SEDIA;
    this.dulu = 0;
    this.ke = 0;
    this.setRentak();
    this.umum();
    this.papar(this);
  }
  /* Rentak gerakan: `asas` ialah masa rentak bermula dalam langkah ini, `dulu` ulangan sebelum tempo ditukar. */
  get lalu() { return this.l.saat * 1000 - this.baki; }
  setRentak() { this.r = ['kerja', 'panas'].includes(this.l.jenis) && !this.l.amrap ? rentak(this.l.s, meta.tetapan.rentak || '') : null; }
  tukarRentak() { this.dulu = this.bil; this.asas = this.lalu + 300; this.ke = 0; this.setRentak(); }
  /** Masa animasi dalam ms pada tempo asal, supaya gambar serentak dengan bip. */
  masaAnim(ms) {
    const kini = Math.max(0, this.lalu + (this.jeda_ ? 0 : Date.now() - this.akhir) - this.asas);
    if (!this.r || this.r.jenis === 'tahan') return kini;
    return this.cukup ? 0 : kini / this.r.ms * ms;
  }
  get bil() {
    if (!this.r) return 0;
    const x = (this.lalu - this.asas) / this.r.ms, kira = this.r.titik.filter(t => t[2]);
    const n = x < 0 ? 0 : Math.floor(x) * kira.length + kira.filter(t => t[0] <= x % 1).length;
    return Math.min(this.dulu + n, this.l.had || Infinity);
  }
  /** Ulangan EMOM sudah cukup dan gerakan terakhir selesai. */
  get cukup() {
    const { r, l } = this;
    if (!r || !l.had || r.jenis === 'tahan') return false;
    return this.lalu >= this.asas + Math.ceil((l.had - this.dulu) / r.titik.filter(t => t[2]).length) * r.ms;
  }
  jadualRentak() {
    const { r, l } = this;
    if (!r || meta.tetapan.rentak === 'tutup') return;
    for (;;) {
      const m = r.titik.length, k = this.ke, [b, tinggi] = r.titik[k % m], pusing = Math.floor(k / m), t = this.asas + (pusing + b) * r.ms;
      if (t > this.lalu + 250 || t >= l.saat * 1000 - 3200) return;
      const kira = r.titik.filter(x => x[2]).length;
      if (l.had && r.jenis !== 'tahan' && this.dulu + pusing * kira + (r.jenis === 'silih' ? k % m : 0) >= l.had) return;
      this.ke++;
      if (t >= this.lalu - 120) bipRentak(tinggi, Math.max(0, t - this.lalu) / 1000);
    }
  }
  umum() {
    const { jenis, s, amrap, emom, nota } = this.l;
    if (jenis === 'cara') sebut(`${s.nama}. ${s.arahan}`);
    else if (jenis === 'sedia') sebut('Tiga, dua, satu');
    else if (jenis === 'kerja') { bip(true, 0.35); sebut(amrap ? 'Mula' : emom ? `${s.nama}. ${nota.split(',')[0]}` : 'Mula'); }
    else if (jenis === 'rehat') { bip(false, 0.3); sebut(`Rehat. Seterusnya, ${s.nama}`); }
    else sebut(`${s.nama}. ${s.arahan}`);
  }
  detik() {
    const kini = Date.now(), beza = kini - this.akhir;
    this.akhir = kini;
    if (this.jeda_) return;
    if (beza > 5000) return this.jeda(true); // telefon terkunci atau apps di latar
    this.baki -= beza;
    if (this.l.jenis !== 'cara' && this.l.jenis !== 'sedia') this.aktif += beza;
    this.jadualRentak();
    if (this.cukup && !this.rehatEmom) { this.rehatEmom = true; sebut('Cukup. Rehat hingga minit tamat'); } else if (!this.cukup) this.rehatEmom = false;
    const saat = Math.ceil(this.baki / 1000), bil = this.bil;
    if (bil !== this.bil_) { this.bil_ = bil; this.sebutBil(bil); if (saat === this.papar_) this.papar(this, true); }
    if (saat !== this.papar_) {
      this.papar_ = saat;
      const { jenis } = this.l;
      if (jenis !== 'cara' && saat <= 3 && saat > 0) bip(false);
      if (['kerja', 'regang'].includes(jenis) && !this.l.emom && this.l.saat >= 20 && saat === Math.floor(this.l.saat / 2)) {
        const tukar = this.l.s.sebelah || /Tukar sebelah/.test(this.l.s.arahan);
        sebut(tukar ? 'Separuh masa. Tukar sebelah' : 'Separuh masa');
      }
      this.papar(this, true);
    }
    if (this.baki <= 0) {
      this.kira();
      this.pergi(this.i + 1);
    }
  }
  /** Sebut bilangan ulangan. Gerakan laju disebut setiap lima, dan tidak memotong arahan lain. */
  sebutBil(n) {
    const { r } = this;
    if (!n || !r || r.jenis === 'tahan' || meta.tetapan.tanpaKira || this.baki < 3500 || window.speechSynthesis?.speaking) return;
    if (r.ms / r.titik.filter(t => t[2]).length >= 1400 || n % 5 === 0) sebut(String(n), false);
  }
  kira() { const { jenis, s } = this.l; if (jenis === 'kerja' && s.id) this.selesai[s.id] = (this.selesai[s.id] || 0) + 1; }
  jeda(ya = !this.jeda_) {
    this.jeda_ = ya;
    if (ya) { window.speechSynthesis?.cancel(); skrinHidup(false); } else { hidupkanBunyi(); skrinHidup(true); }
    this.papar(this);
  }
  langkau() { this.jeda_ = false; this.pergi(this.i + 1); }
  ulang() { // awal langkah ini, atau langkah sebelum jika baru bermula
    this.jeda_ = false;
    this.pergi(this.l.saat * 1000 - this.baki < 2500 ? this.i - 1 : this.i);
  }
  cara() { const s = this.l.s; if (s?.id) sebut(`${s.nama}. ${s.arahan}`); }
  henti(siap = false) {
    clearInterval(this.jam);
    document.removeEventListener('visibilitychange', this.nampak);
    window.speechSynthesis?.cancel();
    skrinHidup(false);
    if (siap) { bip(true, 0.5); sebut('Syabas, senaman tamat'); }
    this.bilaTamat(this, siap);
  }
}
