// Simpanan dalam telefon (IndexedDB) dan sync ke Apps Script.
// Semua rekod dimuat ke ingatan semasa mula. Rekod "kotor" belum dihantar ke pelayan.

export const meta = { api: '', sesi: null, seq: 0, privasi: 0, kunci: {}, tetapan: {}, nama: {}, syncAkhir: 0 };
export const rekod = new Map();
const pendengar = new Set();
export const bilaBerubah = f => pendengar.add(f);
const beritahu = sebab => pendengar.forEach(f => f(sebab));

let db;
const tunggu = r => new Promise((ya, tidak) => { r.onsuccess = () => ya(r.result); r.onerror = () => tidak(r.error); });

export async function buka() {
  const r = indexedDB.open('sihatberdua', 1);
  r.onupgradeneeded = () => { r.result.createObjectStore('rekod', { keyPath: 'id' }); r.result.createObjectStore('meta'); };
  db = await tunggu(r);
  db.onversionchange = () => db.close(); // jangan sekat tab lain
  const t = db.transaction(['rekod', 'meta']);
  const [semua, m] = await Promise.all([tunggu(t.objectStore('rekod').getAll()), tunggu(t.objectStore('meta').get('meta'))]);
  semua.forEach(x => rekod.set(x.id, x));
  Object.assign(meta, m || {});
  navigator.storage?.persist?.();
}

export const simpanMeta = () => tunggu(db.transaction('meta', 'readwrite').objectStore('meta').put(JSON.parse(JSON.stringify(meta)), 'meta'));

function tulis(senarai, buang = []) {
  return new Promise((ya, tidak) => {
    const t = db.transaction('rekod', 'readwrite'), s = t.objectStore('rekod');
    senarai.forEach(x => s.put(x));
    buang.forEach(id => s.delete(id));
    t.oncomplete = ya;
    t.onerror = t.onabort = () => tidak(t.error);
  });
}

export const idBaru = () => Date.now().toString(36) + '-' + crypto.getRandomValues(new Uint32Array(2)).reduce((a, b) => a + b.toString(36), '');

export async function simpan(x) {
  const r = { id: x.id || idBaru(), jenis: x.jenis, pemilik: x.pemilik, tarikh: x.tarikh || '', data: x.data || {}, ubah: Date.now(), padam: !!x.padam, kotor: 1 };
  rekod.set(r.id, r);
  await tulis([r]);
  beritahu('rekod');
  syncNanti();
  return r;
}
export const padam = id => { const r = rekod.get(id); return r && simpan({ ...r, padam: true }); };

/** Rekod aktif mengikut jenis, terbaru dahulu. siapa: 'a' atau 'b' termasuk rekod berdua. */
export function senarai(jenis, siapa) {
  return [...rekod.values()]
    .filter(r => r.jenis === jenis && !r.padam && (!siapa || r.pemilik === siapa || r.pemilik === 'berdua'))
    .sort((a, b) => b.tarikh.localeCompare(a.tarikh) || b.ubah - a.ubah);
}
export const profil = s => rekod.get('profil-' + s)?.data || {};

/* ---------- Pelayan ---------- */

export const apiSah = u => /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(u)
  || (location.hostname === 'localhost' && u === location.origin + '/api');

export async function panggil(aksi, isi = {}, api = meta.api) {
  let j;
  try {
    const r = await fetch(api, { method: 'POST', body: JSON.stringify({ aksi, ...isi }) });
    j = await r.json();
  } catch { throw new Error('Tidak dapat hubungi pelayan. Semak internet atau link.'); }
  if (!j.ok) { const e = new Error(j.mesej || 'Ralat pelayan.'); e.kod = j.kod; throw e; }
  return j;
}

const bolehHantar = (r, s) => r.pemilik === s || (r.jenis !== 'PROFIL' && (r.pemilik === 'berdua' || ['KARDIO', 'SENAMAN', 'APPOINTMENT'].includes(r.jenis)));
export const belumSync = () => [...rekod.values()].filter(r => r.kotor).length;

let jam, sedang = null;
export function syncNanti() { clearTimeout(jam); jam = setTimeout(() => sync().catch(() => {}), 1500); }

export function sync() {
  if (!meta.sesi?.token || !navigator.onLine) return Promise.resolve(null);
  return sedang ||= laksana().finally(() => { sedang = null; });
}

async function laksana() {
  const s = meta.sesi.siapa, token = meta.sesi.token, amaran = [];
  for (let pusingan = 0; pusingan < 50; pusingan++) {
    const hantar = [...rekod.values()].filter(r => r.kotor && !r.ditolak && bolehHantar(r, s)).slice(0, 200);
    let j;
    try {
      j = await panggil('sync', { token, sejak: meta.seq, privasi: meta.privasi,
        ubah: hantar.map(({ id, jenis, pemilik, tarikh, data, ubah, padam: p }) => ({ id, jenis, pemilik, tarikh, data, ubah, padam: p })) });
    } catch (e) {
      if (e.kod === 'TOKEN') { meta.sesi = { ...meta.sesi, token: '', tamat: true }; await simpanMeta(); beritahu('sesi'); }
      throw e;
    }
    if (meta.sesi?.token !== token) return null; // sudah keluar semasa menunggu
    const tukar = [], buang = [];
    if (j.privasi !== meta.privasi) {
      for (const r of rekod.values()) if (!r.kotor && r.pemilik !== s && r.pemilik !== 'berdua') { rekod.delete(r.id); buang.push(r.id); }
    }
    const terima = new Set(j.terima), tolak = new Map(j.tolak.map(x => [x.id, x.sebab]));
    for (const h of hantar) {
      const kini = rekod.get(h.id);
      if (!kini || kini.ubah !== h.ubah) continue; // diubah lagi semasa menghantar
      if (terima.has(h.id)) { delete kini.kotor; tukar.push(kini); }
      else if (tolak.has(h.id)) { kini.ditolak = tolak.get(h.id); tukar.push(kini); }
    }
    for (const x of j.rekod) {
      const kini = rekod.get(x.id);
      if (kini?.kotor && kini.ubah > x.ubah) continue;
      rekod.set(x.id, x);
      tukar.push(x);
    }
    await tulis(tukar, buang.filter(id => !rekod.has(id)));
    amaran.push(...j.amaran);
    Object.assign(meta, { seq: j.seq, privasi: j.privasi, nama: { ...j.nama, ...meta.nama }, syncAkhir: Date.now() });
    await simpanMeta();
    if (tukar.length || buang.length) beritahu('sync');
    if (hantar.length < 200) break;
  }
  return amaran;
}

/** Keluar: buang salinan dalam telefon, tetapi simpan rekod yang belum sempat dihantar. */
export async function keluar() {
  const { token } = meta.sesi || {};
  if (token) {
    if (navigator.onLine) await panggil('keluar', { token }).catch(() => {});
    const buang = [...rekod.values()].filter(r => !r.kotor).map(r => r.id);
    buang.forEach(id => rekod.delete(id));
    await tulis([], buang);
    meta.seq = 0; meta.privasi = 0;
  }
  meta.sesi = null;
  await simpanMeta();
}

/* ---------- Kunci PIN dalam telefon ---------- */

async function cincang(pin, garam) {
  const k = await crypto.subtle.importKey('raw', new TextEncoder().encode(pin), 'PBKDF2', false, ['deriveBits']);
  const b = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: new TextEncoder().encode(garam), iterations: 150000 }, k, 256);
  return btoa(String.fromCharCode(...new Uint8Array(b)));
}
export async function tetapPin(s, pin) {
  const garam = idBaru();
  meta.kunci[s] = { garam, hash: await cincang(pin, garam), gagal: 0, t: 0 };
  await simpanMeta();
}
export async function semakPin(s, pin) {
  const k = meta.kunci[s];
  if (!k) return false;
  const baki = k.gagal >= 5 ? k.t + 30000 - Date.now() : 0;
  if (baki > 0) throw new Error(`Terlalu banyak cubaan. Tunggu ${Math.ceil(baki / 1000)} saat.`);
  const ok = await cincang(pin, k.garam) === k.hash;
  k.gagal = ok ? 0 : k.gagal + 1;
  k.t = Date.now();
  await simpanMeta();
  return ok;
}

/* ---------- Backup ---------- */

export const eksport = () => JSON.stringify({ apps: 'SihatBerdua', versi: 1, dibuat: new Date().toISOString(),
  rekod: [...rekod.values()].map(({ kotor, ditolak, ...r }) => r) }, null, 1);

export async function import_(teks) {
  let j;
  try { j = JSON.parse(teks); } catch { throw new Error('Fail backup tidak dapat dibaca.'); }
  if (j.apps !== 'SihatBerdua' || !Array.isArray(j.rekod)) throw new Error('Ini bukan fail backup SihatBerdua.');
  const masuk = j.rekod.filter(r => /^[\w-]{4,60}$/.test(r.id) && typeof r.jenis === 'string' && ['a', 'b', 'berdua'].includes(r.pemilik)
    && (!r.tarikh || /^\d{4}-\d{2}-\d{2}$/.test(r.tarikh)) && r.data && typeof r.data === 'object' && !(rekod.get(r.id)?.ubah >= r.ubah))
    .map(r => ({ id: r.id, jenis: r.jenis, pemilik: r.pemilik, tarikh: r.tarikh || '', data: r.data, ubah: +r.ubah || Date.now(), padam: !!r.padam, kotor: 1 }));
  masuk.forEach(r => rekod.set(r.id, r));
  await tulis(masuk);
  beritahu('rekod');
  syncNanti();
  return masuk.length;
}
