// Offline: rangkaian dahulu (supaya versi baru terus diterima), salinan simpanan jika tiada internet.
const SIMPAN = 'sihatberdua-v40';
const FAIL = ['./', 'index.html', 'gaya.css', 'manifest.json', 'js/app.js', 'js/perinci.js', 'js/data.js', 'js/kira.js', 'js/senaman.js', 'js/animasi.js',
  'js/pemasa.js', 'js/graf.js', 'js/susun.js', 'js/ramadan.js', 'js/ramadanui.js', 'js/zon.js', 'js/bahan.js', 'js/menu1.js', 'js/menu2.js', 'js/menu3.js', 'js/menu4.js', 'js/menu5.js', 'js/menu6.js', 'js/menu7.js', 'js/menu8.js', 'js/menu9.js', 'js/menu10.js', 'js/menu11.js', 'js/rentak.js', 'js/muka.js', 'js/perapan.js', 'js/makan.js', 'js/makanui.js', 'js/rancang.js', 'js/rancangui.js', 'js/kitaran.js', 'js/sekolah.js', 'js/kitaranui.js', 'js/latihan.js', 'js/tabiat.js', 'js/berdua.js', 'js/latihanui.js', 'js/berduaui.js', 'js/gerak.js', 'js/gerak2.js', 'js/agama.js', 'js/ayatpilih.js', 'js/agamaui.js', 'js/faraid.js', 'js/kerja.js', 'js/tatabahasa.js', 'js/tulis.js', 'js/negara.js', 'js/belajarui.js', 'js/duit.js', 'js/duitui.js', 'js/niaga.js', 'js/niagaui.js', 'js/gim.js', 'js/gimui.js', 'js/kesihatan.js', 'js/kesihatanui.js', 'js/badan.js', 'js/badanui.js', 'js/foto.js', 'js/dapur.js', 'js/dapurui.js', 'js/ibadah.js', 'js/ibadahui.js', 'js/sihat.js', 'js/sihatui.js', 'js/ekstra.js', 'js/ekstraui.js', 'js/lakar.js', 'js/kalis.js', 'js/kalisui.js', 'js/hiit.js', 'js/hiitui.js', 'js/harian.js', 'js/harianui.js', 'js/luar.js', 'js/luarui.js', 'js/latih.js', 'js/latihui.js', 'js/menu12.js', 'js/menu13.js', 'js/menu14.js', 'js/menu15.js', 'js/menu16.js', 'js/resepiui.js', 'js/ilmu.js', 'js/ilmuui.js', 'js/surah.js', 'js/amal.js', 'js/amalui.js', 'js/ayat.js', 'js/huruf.js', 'js/pasar.js', 'js/bahasa.js', 'js/bahasaui.js', 'js/menuai.js', 'ikon/logo.svg', 'ikon/ikon-180.png', 'ikon/ikon-192.png', 'ikon/ikon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(SIMPAN).then(c => c.addAll(FAIL.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('sihatberdua-') && x !== SIMPAN).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const c = await caches.open(SIMPAN);
    const ada = await c.match(e.request, { ignoreSearch: true });
    const baru = fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; });
    if (!ada) return baru;
    baru.catch(() => {});
    const lambat = new Promise(ya => setTimeout(() => ya(ada), 2500));
    return Promise.race([baru.catch(() => ada), lambat]);
  })());
});
