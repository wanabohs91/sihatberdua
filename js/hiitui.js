// Paparan HIIT: pilih tahap dan masa, lihat gerakan, terus mula.
import * as D from './data.js';
import * as H from './hiit.js';
import { minitSesi } from './kalis.js';
import { main } from './animasi.js';
import { PETA } from './senaman.js';
import { mod } from './ramadan.js';
import { iso } from './kira.js';
import { kump } from './susun.js';

export function pasang(alat, mula) {
  const { aksi, helai, h, saya, cip, $, ubahT } = alat, T = () => D.meta.tetapan;
  let n = 0, henti = () => {};
  const pilih = () => ({ tahap: 'mudah', minit: 10, senyap: false, ...(T().hiit || {}) }), kini = () => { const p = pilih(); return H.sesi(p.tahap, p.minit, n, { senyap: p.senyap, cedera: D.profil(saya()).cedera }); };
  const set = x => { ubahT('hiit', { ...pilih(), ...x }); papar(); };
  function papar() {
    if (!$('#hii')) return;
    const p = pilih(), t = H.TAHAP[p.tahap], x = kini(), s = PETA[x.item[0].id], mg = H.mingguIni(saya()); henti();
    $('#hii').innerHTML = `<p class="label" style="margin-top:0">Tahap</p>${cip('hiTahap', Object.entries(H.TAHAP).map(([k, v]) => [k, v.nama]), p.tahap, 'balut')}<p class="label">Masa</p>${cip('hiMinit', H.MASA.map(m => [m, `${m} minit`]), p.minit, 'balut')}
      ${p.tahap === 'mudah' ? '' : cip('hiSenyap', [['1', 'Tanpa lompatan']], p.senyap ? '1' : '', 'balut')}
      ${mod(iso()) === 'ramadan' ? '<div class="kad amaran"><p>Bulan puasa: buat selepas berbuka, dan pilih tahap mudah.</p></div>' : H.baruBuat(saya()) ? '<div class="kad amaran"><p>Baru buat HIIT hari ini atau semalam. Selang sehari lebih baik supaya badan sempat pulih.</p></div>' : ''}
      <svg class="bayang" role="img" aria-label="Animasi cara"></svg><p class="redup" id="kln" style="text-align:center;margin:-6px 0 10px">${h(s.nama)}</p>
      <p><b>${t.kerja} saat buat, ${t.rehat} saat rehat, ${x.cycle} pusingan.</b> ${p.senyap || p.tahap === 'mudah' ? 'Tanpa lompatan' : t.nota}. Kira-kira ${minitSesi(x)} minit termasuk panaskan badan dan regangan.</p>
      <button class="btn utama penuh" style="margin:10px 0" data-a="hiMula">Mula</button><button class="btn penuh" data-a="hiLain">Tukar senaman</button>
      <ul class="senarai klpilih" style="margin-top:10px">${x.item.map((i, k) => `<li><button class="isi" data-a="klLihat" data-v="${i.id}" aria-pressed="${!k}"><b>${h(PETA[i.id].nama)}</b><small>${h(PETA[i.id].arahan)}</small></button></li>`).join('')}</ul>
      ${kump('Cara HIIT lain', [{ a: 'mod', v: 'tabata', i: 'kilat', t: 'Tabata', n: '20 saat buat, 10 saat rehat' }, { a: 'mod', v: 'emom', i: 'jam', t: 'EMOM', n: 'Siapkan ulangan setiap minit' }, { a: 'mod', v: 'amrap', i: 'medal', t: 'AMRAP', n: 'Seberapa banyak pusingan' }])}
      <p class="redup">${mg ? `${mg} hari HIIT minggu ini. ` : ''}Dua atau tiga kali seminggu sudah cukup. Tanya doktor dahulu jika ada sakit jantung, darah tinggi atau sedang hamil. Berhenti jika sakit dada atau pening.</p>`;
    henti = main($('#hii .bayang'), s.anim, undefined, s.otot);
  }
  Object.assign(aksi, {
    hiBuka: () => { n = 0; helai('HIIT', '<div id="hii"></div>', { bilaTutup: () => henti() }); papar(); },
    hiTahap: v => { n = 0; set({ tahap: v }); }, hiMinit: v => set({ minit: +v }), hiSenyap: () => set({ senyap: !pilih().senyap }), hiLain: () => { n++; papar(); }, hiMula: () => mula(kini())
  });
}
