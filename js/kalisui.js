// Paparan Cabaran Kalistenik: petak 28 hari dengan gambar lakaran, dan kad hari itu.
import * as D from './data.js';
import * as K from './kira.js';
import * as C from './kalis.js';
import { ANIM, lukis as gambar, main, pandang } from './animasi.js';
import { PETA } from './senaman.js';

export function pasang(alat, mula) {
  const { aksi, helai, h, saya, dia, nama, $, toast, lukis } = alat, { no, iso, tarikhPapar } = K;
  const cedera = () => D.profil(saya()).cedera;
  const foto = id => { const a = PETA[id].anim, A = ANIM[a], i = Math.min(A.pose.length - 1, A.pose.length > 4 ? 2 : 1); return `<svg class="bayang" viewBox="${pandang(a)}" aria-hidden="true">${gambar(a, A.ms * i / A.pose.length)}</svg>`; };
  let henti = () => {};
  function papar() {
    if (!$('#klk')) return;
    const s = saya(), p = D.profil(s), a = C.siap(s), n = C.bilSiap(s), kini = C.seterusnya(s), kg = K.beratKini(s), nd = C.bilSiap(dia());
    $('#klk').innerHTML = `<div class="dua" style="margin-bottom:12px"><div><small class="redup">Berat semasa</small><br><b>${kg ? `${no(kg)} kg` : 'Belum diisi'}</b></div><div><small class="redup">Sasaran</small><br><b>${p.sasaranBerat ? `${no(p.sasaranBerat)} kg` : 'Kekal aktif'}</b></div></div>
      <p><b style="font-size:1.4rem">${n}</b> daripada ${C.JUM} hari siap</p><div class="takat"><i style="width:${n / C.JUM * 100}%"></i></div>${nd ? `<p class="redup">${h(nama(dia()))}: ${nd} daripada ${C.JUM} hari</p>` : ''}
      ${kini ? `<button class="btn utama penuh" style="margin:12px 0 16px" data-a="klHari" data-v="${kini}">${n ? 'Sambung' : 'Mula'} hari ${kini}</button>${C.siapHariIni(s) ? '<p class="redup" style="margin:-6px 0 14px">Hari ini sudah siap. Hari seterusnya boleh dibuat esok supaya badan sempat pulih.</p>' : ''}` : `<div class="kad" style="margin:12px 0"><h3>Tahniah, 28 hari siap</h3><button class="btn utama penuh" data-a="klSemula">Mula pusingan baharu</button></div>`}
      <div class="petak28">${C.HARI.map(([t, ids], i) => { const d = i + 1; return `<button data-a="klHari" data-v="${d}" class="${a[d] ? 'siap' : d === kini ? 'kini' : ''}" aria-label="Hari ${d}, ${t}, ${a[d] ? 'sudah buat' : 'belum buat'}">${foto(C.sesi(d, cedera()).item[0].id)}${a[d] ? '<i class="tanda">✓</i>' : ''}<span>Hari ${d}</span><small>${a[d] ? 'Sudah buat' : 'Belum'}</small></button>`; }).join('')}</div>${n && kini ? '<button class="teksbtn bahaya" style="margin-top:14px" data-a="klSemula">Set semula semua hari</button>' : ''}`;
  }
  Object.assign(aksi, {
    klBuka: () => { helai('Cabaran Kalistenik', '<p class="redup" style="margin-bottom:12px">28 hari, berat badan sendiri, tanpa alat. Pilih mana-mana hari.</p><div id="klk"></div>'); papar(); },
    klHari(v) {
      const n = +v, x = C.sesi(n, cedera()), t = C.siap(saya())[n]; henti();
      const el = helai(`Hari ${n}`, `<svg class="bayang" role="img" aria-label="Animasi ${h(PETA[x.item[0].id].nama)}"></svg><p class="redup" id="kln" style="text-align:center;margin:-6px 0 10px">${h(PETA[x.item[0].id].nama)}</p><h2 style="margin-top:0">${x.tajuk}</h2><p class="redup">Kira-kira ${C.minitSesi(x)} minit. ${x.cycle} cycle, ${x.kerja} saat buat, ${x.rehat} saat rehat.${t ? ` Siap pada ${tarikhPapar(t)}.` : ''}</p>
        <ul class="senarai klpilih">${x.item.map((i, k) => `<li><button class="isi" data-a="klLihat" data-v="${i.id}" aria-pressed="${!k}"><b>${h(PETA[i.id].nama)}</b><small>${h(PETA[i.id].arahan)}</small></button></li>`).join('')}</ul><button class="btn utama penuh" style="margin-top:14px" data-a="klMula" data-v="${n}">${t ? 'Buat lagi' : 'Mula'}</button><button class="btn penuh" style="margin-top:10px" data-a="klTanda" data-v="${n}">${t ? 'Set semula kepada belum buat' : 'Tanda sudah buat'}</button>`, { bilaTutup: () => henti() });
      const s = PETA[x.item[0].id]; henti = main($('.bayang', el), s.anim, undefined, s.otot);
    },
    klLihat(v, _, b) { const el = b.closest('.helai'), s = PETA[v]; henti(); henti = main($('.bayang', el), s.anim, undefined, s.otot); $('#kln', el).textContent = s.nama; el.querySelectorAll('.klpilih [aria-pressed]').forEach(x => x.setAttribute('aria-pressed', x === b)); el.scrollTop = 0; },
    klMula: v => { const { tajuk, ...x } = C.sesi(+v, cedera()); mula(x); },
    async klTanda(v, _, b) { b.disabled = true; const ada = C.siap(saya())[v]; await (ada ? C.batal(saya(), v) : C.tanda(saya(), +v)); aksi.tutup(); papar(); lukis(); toast(`Hari ${v} ditanda ${ada ? 'belum' : 'sudah'} buat`); },
    async klSemula() { if (!confirm('Set semula semua 28 hari kepada belum buat? Rekod senaman lama tidak dipadam.')) return; await C.mulaSemula(saya()); papar(); lukis(); toast('Semua hari ditanda belum buat'); }
  });
  return { segar: papar, async siap(p, aktif) { if (!p.kalis || C.siap(saya())[p.kalis]) return; if (C.cukup(p, aktif)) await C.tanda(saya(), p.kalis); else toast('Banyak yang dilangkau, jadi hari ini belum ditanda siap'); }, nota: () => { const n = C.bilSiap(saya()), k = C.seterusnya(saya()); return !n ? '28 hari, tanpa alat' : k ? `${n} daripada 28 siap. Seterusnya hari ${k}` : 'Semua 28 hari siap'; } };
}
