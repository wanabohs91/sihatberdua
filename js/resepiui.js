// Ubah sukatan, nota, tahap pedas, air fryer, menu belum dicuba dan buku resepi PDF.
import * as D from './data.js';
import * as M from './makan.js';
import { perinci } from './perinci.js';
import { iso, no } from './kira.js';

/** Suhu dan masa oven ditukar untuk air fryer. */
export const keAirFryer = (c, minit) => ({ c: Math.max(120, Math.min(200, Math.round((c - 20) / 5) * 5)), minit: Math.max(1, Math.round(minit * .8)) });
export function ovenResepi(r) {
  if (!r.cara.includes('oven')) return null;
  const x = [...r.langkah.join(' ').matchAll(/(\d{3})°C (?:selama )?(\d+)(?: hingga (\d+))? minit/g)].pop();
  return x ? { asal: [+x[1], +x[2]], ...keAirFryer(+x[1], +x[2]) } : null;
}
export const PEDAS = [['kurang', 'Kurang pedas', .4], ['biasa', 'Biasa', 1], ['lebih', 'Lebih pedas', 1.5]];

export function pasang(alat, mkn) {
  const { aksi, borang, helai, h, saya, cip, pilihan, suis, toast, $, ubahT } = alat;
  let buku = null;

  /* ---------- Dalam halaman resepi ---------- */
  mkn.tambahan.push({ resepi: r => {
    const u = M.ubahsuai(r.id), a = ovenResepi(r);
    return `${a ? `<div class="kad" style="margin-top:12px"><h3>Guna air fryer</h3><p>Oven ${a.asal[0]}°C, ${a.asal[1]} minit menjadi <b>air fryer ${a.c}°C, ${a.minit} minit</b>.</p><p class="redup">Semak 3 minit lebih awal dan jangan penuhkan bakul.</p></div>` : ''}
      ${u?.nota ? `<div class="kad" style="margin-top:12px"><h3>Nota kami</h3><p style="white-space:pre-wrap">${h(u.nota)}</p></div>` : ''}
      ${r.sendiri || r.luar ? '' : `<button class="btn penuh" style="margin-top:10px" data-a="rsUbah" data-v="${r.id}">${u ? 'Ubah sukatan atau nota kami' : 'Ubah sukatan atau tambah nota'}</button>`}`;
  } });

  /* ---------- Buku resepi ---------- */
  const pilihBuku = k => { const s = k === 'berdua' ? M.tapis({ fav: 'berdua' }, saya()) : k === 'saya' ? M.tapis({ fav: 'saya' }, saya()) : k === 'sendiri' ? M.semua().filter(r => r.sendiri) : k === 'nota' ? M.semua().filter(r => M.ubahsuai(r.id)) : M.tapis({ kol: k }, saya()); return [...s].sort((a, b) => a.nama.localeCompare(b.nama)); };
  const SUMBER = () => [['saya', 'Favourite saya'], ['berdua', 'Favourite berdua'], ['sendiri', 'Resepi sendiri'], ['nota', 'Resepi yang kami ubah'], ...Object.entries(M.KOLEKSI).map(([k, v]) => [k, v[0]])];
  const muka = (r, orang) => `<section class="resepibuku"><h2>${h(r.nama)}</h2><p>${r.minit} minit, ${orang} orang, ${no(r.kal)} kcal dan ${r.prot} g protein seorang</p>${r.semak.length ? `<p>Semak logo halal: ${r.semak.map(h).join(', ')}</p>` : ''}<ul>${r.bahan.map(b => `<li>${h(M.bahanTeks(b, orang / r.orang))}</li>`).join('')}</ul><ol>${(r.sendiri || r.luar ? r.langkah : perinci(r, orang / r.orang)).map(l => `<li>${h(l)}</li>`).join('')}</ol>${M.ubahsuai(r.id)?.nota ? `<p><b>Nota:</b> ${h(M.ubahsuai(r.id).nota)}</p>` : ''}</section>`;
  function lukisBuku() {
    const s = pilihBuku(buku.k), n = s.filter(r => !buku.buang.has(r.id)).length;
    mkn.isi('rsb', `${n ? `<button class="btn utama penuh" data-a="rsCetak">Buat PDF ${Math.min(n, 60)} resepi</button>${n > 60 ? '<p class="redup">60 resepi pertama sahaja dimasukkan dalam satu buku.</p>' : ''}` : ''}
      <ul class="senarai" style="margin-top:12px">${s.slice(0, 120).map(r => `<li><button class="tik" role="checkbox" aria-checked="${!buku.buang.has(r.id)}" aria-label="${h(r.nama)}" data-a="rsTik" data-v="${r.id}"></button><div class="isi"><b>${h(r.nama)}</b><small>${no(r.kal)} kcal</small></div></li>`).join('') || '<li class="kosong">Tiada resepi di sini lagi. Tekan hati pada resepi untuk jadikan Favourite.</li>'}</ul>`);
  }

  Object.assign(aksi, {
    rsPedas: v => { ubahT('pedas', v); mkn.segarSatu(); },
    rsUbah(v) {
      const r = M.dapat(v), asal = M.asal(v), u = M.ubahsuai(v);
      helai('Ubah resepi', `<p class="redup" style="margin-bottom:12px">${h(r.nama)}, untuk ${asal.orang} orang. Resepi asal tidak hilang. Tulis 0 untuk buang bahan.</p><form data-f="rsUbah" data-id="${v}">
        ${asal.bahan.map(([b, j], i) => `<label class="baris jarak" style="align-items:center"><span class="isi">${h(b)}<small class="redup" style="display:block">Asal ${h(M.bahanTeks([b, j]))}</small></span><input type="number" name="b${i}" inputmode="decimal" min="0" max="5000" step="any" required value="${u?.bahan?.[b] ?? j}" style="width:96px;margin:0" aria-label="Jumlah ${h(b)}"></label>`).join('')}
        <label style="margin-top:14px">Nota kami<textarea name="nota" rows="4" maxlength="1000" placeholder="Contoh: letak cili separuh, tambah masa 5 minit">${h(u?.nota || '')}</textarea></label><p class="redup" style="margin-bottom:12px">Dikongsi berdua. Kalori, harga dan senarai belanja ikut sukatan baharu.</p><p class="ralat"></p><button class="btn utama penuh">Simpan</button></form>${u ? `<button class="teksbtn bahaya" data-a="rsAsal" data-v="${v}">Kembali kepada resepi asal</button>` : ''}`);
    },
    async rsAsal(v) { if (!confirm('Buang ubahan dan nota, kembali kepada resepi asal?')) return; await D.padam('ubah-' + v); aksi.tutup(); mkn.segarSatu(); toast('Resepi asal dikembalikan'); },
    rsBuku: () => { buku = { k: 'saya', buang: new Set() }; helai('Buku resepi PDF', `${pilihan('Resepi daripada', 'rsSumber', SUMBER(), 'saya')}<div id="rsb"></div>`); lukisBuku(); },
    rsTik: v => { buku.buang.has(v) ? buku.buang.delete(v) : buku.buang.add(v); lukisBuku(); },
    rsCetak() {
      const s = pilihBuku(buku.k).filter(r => !buku.buang.has(r.id)).slice(0, 60), orang = r => r.ramai ? r.orang : D.meta.tetapan.orang || 2;
      let e = $('#cetak'); if (!e) { e = document.createElement('div'); e.id = 'cetak'; document.body.append(e); }
      e.innerHTML = `<h1>Buku resepi kami</h1><p>${h(SUMBER().find(x => x[0] === buku.k)[1])}. ${s.length} resepi.</p>${s.map(r => muka(r, orang(r))).join('')}<p class="kaki">Dijana oleh SihatBerdua. Kalori dan protein ialah anggaran.</p>`;
      const t = document.title; document.title = `Buku-Resepi-${iso()}`; window.print(); setTimeout(() => { document.title = t; }, 1500);
    }
  });
  borang.rsUbah = async (d, f) => {
    const id = f.dataset.id, asal = M.asal(id), bahan = {};
    asal.bahan.forEach(([b, j], i) => { const n = d['b' + i]; if (!(n >= 0)) throw new Error(`Isi jumlah ${b}.`); if (n !== j) bahan[b] = n; });
    if (asal.bahan.every(([b]) => bahan[b] === 0)) throw new Error('Tinggalkan sekurang-kurangnya satu bahan.');
    await M.simpanUbah(id, { bahan, nota: d.nota.trim() });
    aksi.tutup(); mkn.segarSatu(); toast('Resepi dikemas kini');
  };
  document.addEventListener('change', e => { if (e.target.name === 'rsSumber') { buku = { k: e.target.value, buang: new Set() }; lukisBuku(); } });
}
