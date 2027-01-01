// Kad waktu solat dan cuaca pada halaman utama. Satu bandar untuk kedua-duanya.
import * as D from './data.js';
import * as R from './ramadan.js';
import { iso, no, tambahHari } from './kira.js';
import { hijriTeks } from './ibadah.js';
import { amaran } from './ilmu.js';

/** Zon JAKIM bagi setiap bandar dalam senarai cuaca. */
export const ZON_BANDAR = { 'Kuala Lumpur': 'WLY01', 'Shah Alam': 'SGR01', 'Klang': 'SGR03', 'Kajang': 'SGR01', 'Putrajaya': 'WLY01', 'Seremban': 'NGS03', 'Melaka': 'MLK01', 'Muar': 'JHR04', 'Batu Pahat': 'JHR04', 'Johor Bahru': 'JHR02', 'Kluang': 'JHR03', 'Kuantan': 'PHG02', 'Temerloh': 'PHG03', 'Kuala Terengganu': 'TRG01', 'Kemaman': 'TRG04', 'Kota Bharu': 'KTN01', 'Gua Musang': 'KTN02', 'Ipoh': 'PRK02', 'Taiping': 'PRK06', 'Teluk Intan': 'PRK05', 'George Town': 'PNG01', 'Butterworth': 'PNG01', 'Sungai Petani': 'KDH02', 'Alor Setar': 'KDH01', 'Langkawi': 'KDH06', 'Kangar': 'PLS01', 'Kota Kinabalu': 'SBH07', 'Sandakan': 'SBH01', 'Tawau': 'SBH04', 'Labuan': 'WLY02', 'Kuching': 'SWK08', 'Sibu': 'SWK04', 'Bintulu': 'SWK03', 'Miri': 'SWK02' };
/** Bandar yang dipilih, atau bandar dalam zon solat yang sudah disimpan. */
export const bandar = () => D.meta.tetapan.bandar || Object.keys(ZON_BANDAR).find(b => ZON_BANDAR[b] === R.tetapan().zon) || '';

const LIMA = R.SOLAT.filter(([k]) => !['imsak', 'syuruk'].includes(k));
/** Solat fardu seterusnya. Selepas Isyak, Subuh esok. */
export function solatSeterusnya(kini = Date.now()) {
  const hari = iso(new Date(kini)), w = R.waktu(hari), e = R.waktu(tambahHari(hari, 1));
  const x = w && LIMA.find(([k]) => w[k] * 1000 > kini);
  return x ? { k: x[0], nama: x[1], masa: w[x[0]] } : w && e ? { k: 'subuh', nama: 'Subuh esok', masa: e.subuh, esok: true } : null;
}
/** Kod cuaca WMO kepada [ikon, teks]. */
export const jenisCuaca = (k, malam) => k == null ? ['awan', 'Cuaca'] : k === 0 ? [malam ? 'bulan' : 'cerah', 'Cerah'] : k <= 2 ? [malam ? 'awan' : 'separa', 'Sebahagian berawan'] : k === 3 ? ['awan', 'Mendung'] : k <= 48 ? ['awan', 'Berkabus'] : k <= 57 ? ['hujan', 'Hujan renyai'] : k >= 95 ? ['ribut', 'Ribut petir'] : ['hujan', k === 65 || k === 82 ? 'Hujan lebat' : 'Hujan'];

const AWAN = '<path d="M7 17.500a3.800 3.800 0 0 1 0-7.600 5.400 5.400 0 0 1 10.400 1.100 3.300 3.300 0 0 1 0 6.500z" fill="#a9bbd6"/>', MATAHARI = '<circle cx="12" cy="12" r="4.500" fill="#f5b50a"/><path d="M12 2.500v2.500M12 19v2.500M2.500 12H5M19 12h2.500M5.300 5.300L7 7M17 17l1.700 1.700M18.700 5.300L17 7M7 17l-1.700 1.700" stroke="#f5b50a" stroke-width="2" stroke-linecap="round"/>';
const LUKIS = { cerah: MATAHARI, awan: AWAN, separa: `<g transform="translate(5 -3) scale(.8)">${MATAHARI}</g>${AWAN}`, bulan: '<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z" fill="#f5c542"/>',
  hujan: `<g transform="translate(0 -3)">${AWAN}</g><path d="M8 17l-1 3M12.500 17l-1 3M17 17l-1 3" stroke="#3b82f6" stroke-width="2" stroke-linecap="round"/>`, ribut: `<g transform="translate(0 -3)">${AWAN}</g><path d="M13 14l-3 4h3.500l-2 4" stroke="#f5b50a" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` };

export function cuacaKini() {
  const d = new Date(), t = `${iso()}T${String(d.getHours()).padStart(2, '0')}:00`, w = D.meta.cuaca;
  return w && w.bandar === bandar() ? w.jam.find(j => j.t === t) || null : null;
}
export function kad({ h, jam, baki, namaZon }) {
  const b = bandar(), zon = R.tetapan().zon, x = cuacaKini(), w = R.waktu(iso()), s = solatSeterusnya(), j = new Date().getHours();
  if (!b && !zon) return '<div class="kad baris"><div class="isi"><b>Waktu solat dan cuaca</b><p class="redup">Pilih bandar sekali sahaja.</p></div><button class="btn biru kecil" data-a="cuBandar">Pilih bandar</button></div>';
  const [ik, teks] = jenisCuaca(x?.kod, j < 7 || j >= 19), tiada = t => navigator.onLine ? t : 'Perlu internet.';
  const cuaca = !b ? '<button class="mk-cuaca" data-a="cuBandar"><span class="isi"><b>Cuaca</b><small>Pilih bandar terdekat</small></span></button>'
    : `<button class="mk-cuaca" data-a="mkCuaca">${x ? `<svg viewBox="0 0 24 24" aria-hidden="true">${LUKIS[ik]}</svg><b class="suhu">${no(x.suhu ?? x.rasa, 0)}°</b>` : ''}<span class="isi"><b>${h(x ? teks : b)}</b><small>${x ? `${h(b)}. Rasa ${no(x.rasa, 0)}°, hujan ${x.hujan ?? '–'}%` : tiada('Mengambil cuaca.')}</small></span></button>`;
  const solat = !zon ? `<button class="btn penuh" data-a="mkZon">Tunjuk waktu solat ${h(b)}</button>`
    : !w ? `<p class="redup">${tiada('Mengambil waktu solat.')}</p>`
    : `<button class="mk-solat" data-a="mkSolat">${s ? `<span class="baris jarak"><span>${s.nama} <b>${jam(s.masa)}</b></span><span>lagi <b class="kira" data-detik="${s.masa}">${baki(s.masa)}</b></span></span>` : ''}<span class="lima">${LIMA.map(([k, n]) => `<span class="${s && !s.esok && s.k === k ? 'kini' : ''}"><small>${n}</small><b>${jam(w[k]).replace(/\s?[AP]M$/, '')}</b></span>`).join('')}</span></button>${ZON_BANDAR[b] === zon ? '' : `<p class="redup" style="margin-top:6px">Waktu solat ${h(namaZon(zon))}</p>`}`;
  const awas = x ? amaran(D.meta.cuaca.jam, iso(), new Date().toTimeString().slice(0, 5)) : '';
  return `<section class="kad muka" aria-label="Waktu solat dan cuaca">${w ? `<p class="redup hijrah">${hijriTeks(iso())}</p>` : ''}${cuaca}${awas ? `<button class="btn penuh kecil" style="margin:8px 0" data-a="ilUdara">${awas}</button>` : ''}${solat}</section>`;
}
