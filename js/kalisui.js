// Paparan Cabaran Kalistenik: petak 28 hari dengan gambar lakaran, dan kad hari itu.
import * as D from './data.js';
import * as K from './kira.js';
import * as C from './kalis.js';
import { ANIM, lukis as gambar, main, pandang } from './animasi.js';
import { PETA } from './senaman.js';

export function pasang(alat, mula) {
  const { aksi, helai, h, saya, dia, nama, $, toast, lukis } = alat, { no, iso, tarikhPapar } = K;
  const cedera = () => D.profil(saya()).cedera, KUNCI = '<svg class="mangga" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="5" y="11" width="14" height="10" rx="2.5" fill="currentColor"/></svg>';
  const foto = id => { const a = PETA[id].anim, A = ANIM[a], i = Math.min(A.pose.length - 1, A.pose.length > 4 ? 2 : 1); return `<svg class="bayang" viewBox="${pandang(a)}" aria-hidden="true">${gambar(a, A.ms * i / A.pose.length)}</svg>`; };
  let henti = () => {};
  function papar() {
    if (!$('#klk')) return;
    const s = saya(), p = D.profil(s), a = C.siap(s), n = C.bilSiap(s), kini = C.seterusnya(s), kg = K.beratKini(s), nd = C.bilSiap(dia());
    $('#klk').innerHTML = `<div class="dua" style="margin-bottom:12px"><div><small class="redup">Berat semasa</small><br><b>${kg ? `${no(kg)} kg` : 'Belum diisi'}</b></div><div><small class="redup">Sasaran</small><br><b>${p.sasaranBerat ? `${no(p.sasaranBerat)} kg` : 'Kekal aktif'}</b></div></div>
      <p><b style="font-size:1.4rem">${n}</b> daripada ${C.JUM} hari siap</p><div class="takat"><i style="width:${n / C.JUM * 100}%"></i></div>${nd ? `<p class="redup">${h(nama(dia()))}: ${nd} daripada ${C.JUM} hari</p>` : ''}
      ${kini ? `<button class="btn utama penuh" style="margin:12px 0 16px" data-a="klHari" data-v="${kini}">${n ? 'Sambung' : 'Mula'} hari ${kini}</button>${C.siapHariIni(s) ? '<p class="redup" style="margin:-6px 0 14px">Hari ini sudah siap. Hari seterusnya boleh dibuat esok supaya badan sempat pulih.</p>' : ''}` : `<div class="kad" style="margin:12px 0"><h3>Tahniah, 28 hari siap</h3><button class="btn utama penuh" data-a="klSemula">Mula pusingan baharu</button></div>`}
      <div class="petak28">${C.HARI.map(([t, ids], i) => { const d = i + 1, buka = C.terbuka(s, d); return `<button data-a="klHari" data-v="${d}" class="${a[d] ? 'siap' : buka ? 'kini' : 'tutup'}" ${buka ? '' : 'disabled'} aria-label="Hari ${d}, ${t}${a[d] ? ', siap' : buka ? '' : ', berkunci'}">${foto(C.sesi(d, cedera()).item[0].id)}${a[d] ? '<i class="tanda">✓</i>' : buka ? '' : KUNCI}<span>Hari ${d}</span></button>`; }).join('')}</div>`;
  }
  Object.assign(aksi, {
    klBuka: () => { helai('Cabaran Kalistenik', '<p class="redup" style="margin-bottom:12px">28 hari, berat badan sendiri, tanpa alat. Siapkan satu hari untuk membuka hari seterusnya.</p><div id="klk"></div>'); papar(); },
    klHari(v) {
      const n = +v, x = C.sesi(n, cedera()), t = C.siap(saya())[n]; henti();
      const el = helai(`Hari ${n}`, `<svg class="bayang" role="img" aria-label="Animasi ${h(PETA[x.item[0].id].nama)}"></svg><p class="redup" id="kln" style="text-align:center;margin:-6px 0 10px">${h(PETA[x.item[0].id].nama)}</p><h2 style="margin-top:0">${x.tajuk}</h2><p class="redup">Kira-kira ${C.minitSesi(x)} minit. ${x.cycle} cycle, ${x.kerja} saat buat, ${x.rehat} saat rehat.${t ? ` Siap pada ${tarikhPapar(t)}.` : ''}</p>
        <ul class="senarai klpilih">${x.item.map((i, k) => `<li><button class="isi" data-a="klLihat" data-v="${i.id}" aria-pressed="${!k}"><b>${h(PETA[i.id].nama)}</b><small>${h(PETA[i.id].arahan)}</small></button></li>`).join('')}</ul><button class="btn utama penuh" style="margin-top:14px" data-a="klMula" data-v="${n}">${t ? 'Buat lagi' : 'Mula'}</button>`, { bilaTutup: () => henti() });
      const s = PETA[x.item[0].id]; henti = main($('.bayang', el), s.anim, undefined, s.otot);
    },
    klLihat(v, _, b) { const el = b.closest('.helai'), s = PETA[v]; henti(); henti = main($('.bayang', el), s.anim, undefined, s.otot); $('#kln', el).textContent = s.nama; el.querySelectorAll('.klpilih [aria-pressed]').forEach(x => x.setAttribute('aria-pressed', x === b)); el.scrollTop = 0; },
    klMula: v => { const { tajuk, ...x } = C.sesi(+v, cedera()); mula(x); },
    async klSemula() { if (!confirm('Mula semula dari hari 1? Rekod senaman lama tidak dipadam.')) return; await C.mulaSemula(saya()); papar(); lukis(); toast('Pusingan baharu bermula'); }
  });
  return { segar: papar, async siap(p, aktif) { if (!p.kalis || C.siap(saya())[p.kalis]) return; if (C.cukup(p, aktif)) await C.tanda(saya(), p.kalis); else toast('Banyak yang dilangkau, jadi hari ini belum ditanda siap'); }, nota: () => { const n = C.bilSiap(saya()), k = C.seterusnya(saya()); return !n ? '28 hari, tanpa alat' : k ? `${n} daripada 28 siap. Seterusnya hari ${k}` : 'Semua 28 hari siap'; } };
}
