// Gambar disimpan dalam telefon ini sahaja (pangkalan data berasingan), dikecilkan dahulu. Tidak dihantar ke pelayan dan tidak masuk backup.
let db;
const buka = () => db ||= new Promise((ya, tidak) => { const r = indexedDB.open('sihatberdua-foto', 1); r.onupgradeneeded = () => r.result.createObjectStore('foto'); r.onsuccess = () => ya(r.result); r.onerror = () => { db = null; tidak(r.error); }; });
const buat = async (mod, f) => { const s = (await buka()).transaction('foto', mod), r = f(s.objectStore('foto')); return new Promise((ya, tidak) => { s.oncomplete = () => ya(r.result); s.onerror = s.onabort = () => tidak(s.error); }); };
export const dapat = id => buat('readonly', s => s.get(id));
export const buang = id => buat('readwrite', s => s.delete(id));
export async function simpan(id, fail) {
  let g;
  try { g = await createImageBitmap(fail); } catch { throw new Error('Gambar ini tidak dapat dibaca. Cuba gambar lain.'); }
  const resit = /^(cukai|resit)-/.test(id), k = Math.min(1, (resit ? 2000 : 1100) / Math.max(g.width, g.height)), c = document.createElement('canvas');
  c.width = Math.round(g.width * k); c.height = Math.round(g.height * k);
  c.getContext('2d').drawImage(g, 0, 0, c.width, c.height); g.close();
  const b = await new Promise(ya => c.toBlob(ya, 'image/jpeg', .8));
  navigator.storage?.persist?.().catch(() => {}); // minta telefon tidak membuang gambar bila ruang sempit
  try { await buat('readwrite', s => s.put(b, id)); } catch { throw new Error('Gambar tidak dapat disimpan. Semak ruang telefon.'); }
}
export const simpanFail = (id, b) => buat('readwrite', s => s.put(b, id));
/** Hantar gambar keluar daripada apps: menu kongsi telefon (Drive, galeri, WhatsApp), atau muat turun. */
export async function hantar(fail) {
  if (navigator.canShare?.({ files: fail })) { try { await navigator.share({ files: fail }); return `${fail.length} gambar dikongsi`; } catch (x) { if (x.name === 'AbortError') return 'Dibatalkan'; } }
  for (const f of fail) { const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 9000); await new Promise(r => setTimeout(r, 250)); }
  return `${fail.length} gambar dimuat turun`;
}
/** Kotak gambar. Isinya dimuat sendiri oleh pasang() selepas masuk ke halaman. */
export const kotak = (id, teks = 'Tambah gambar') => `<div class="foto" data-foto="${id}" data-teks="${teks}"></div>`;
async function isi(e) {
  const id = e.dataset.foto, b = await dapat(id).catch(() => null);
  if (!e.isConnected) return;
  const lama = e.querySelector('img'); if (lama) URL.revokeObjectURL(lama.src);
  e.innerHTML = `${b ? '<img alt="Gambar yang disimpan">' : ''}<div class="baris" style="flex-wrap:wrap"><label class="btn kecil">${b ? 'Tukar gambar' : e.dataset.teks}<input type="file" accept="image/*" data-c="foto" hidden></label>${b ? '<button type="button" class="btn kecil" data-a="fotoKongsi">Simpan keluar</button><button type="button" class="btn kecil" data-a="fotoBuang">Buang gambar</button>' : ''}</div>`;
  if (b) { const i = e.querySelector('img'); i.src = URL.createObjectURL(b); i.onload = () => URL.revokeObjectURL(i.src); }
}
export function pasang({ aksi, toast }) {
  const cari = () => document.querySelectorAll('.foto:empty').forEach(e => { if (!e.dataset.muat) { e.dataset.muat = 1; isi(e); } });
  new MutationObserver(cari).observe(document.body, { childList: true, subtree: true });
  document.addEventListener('change', async e => {
    if (e.target.dataset.c !== 'foto' || !e.target.files[0]) return;
    const k = e.target.closest('.foto');
    try { await simpan(k.dataset.foto, e.target.files[0]); toast('Gambar disimpan dalam telefon ini'); } catch (x) { toast(x.message); }
    isi(k);
  });
  aksi.fotoKongsi = async (v, d, el) => { const id = el.closest('.foto').dataset.foto, b = await dapat(id); if (b) toast(await hantar([new File([b], `${id}.jpg`, { type: 'image/jpeg' })])); };
  aksi.fotoBuang = async (v, d, el) => { if (!confirm('Buang gambar ini?')) return; const k = el.closest('.foto'); await buang(k.dataset.foto); isi(k); };
}
