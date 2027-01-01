// Susun atur yang sama untuk semua halaman: baris menu berkumpulan dan ubin ikon.
const h = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);

const GARIS = {
  rumah: 'M4 11.500l8-7 8 7V20h-5.500v-5.500h-5V20H4z',
  garfu: 'M7 3.500v6a2.500 2.500 0 0 0 5 0v-6M9.500 3.500V20.500M16.500 20.500V3.500c2 1 3 4 3 8.500h-3',
  tkk: 'M12 3.500a8.500 8.500 0 1 0 0 17 8.500 8.500 0 0 0 0-17zM6 6l12 12',
  matahari: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2.500v2.500M12 19v2.500M2.500 12H5M19 12h2.500M5.300 5.300L7 7M17 17l1.700 1.700M18.700 5.300L17 7M7 17l-1.700 1.700',
  botol: 'M10 3.500h4M10.500 3.500V8L8 11v9.500h8V11l-2.500-3V3.500M8 14.500h8',
  kilat: 'M13 3L5 14h6l-1 7 8-11h-6z', senarai: 'M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01', jam: 'M12 7.5V12l3 2M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17z',
  lari: 'M14.5 4.5h.01M6 12l3-4 4 1 2 3h3M12.5 9.5L10 14l4 2.5V21M10 14l-1.5 3H5', trofi: 'M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1 4 3 4.500M17 6h3c0 3-1 4-3 4.500M12 14v4M8 20.500h8',
  rekod: 'M6 4h12v17H6zM9.500 9h5M9.500 13h5M9.500 17h3', regang: 'M12 4.500h.01M12 8v6M4 9l8 1 8-1M12 14l-5 6M12 14l5 6', ukur: 'M4 19L19 4l2 2L6 21zM9 14l1.500 1.500M12 11l1.500 1.500M15 8l1.500 1.500',
  kalendar: 'M4 6h16v14H4zM4 10.500h16M8 3.500v4M16 3.500v4', troli: 'M3 4h2.500l2.500 11h9.500L20 7.500H6.500M9 19.500h.01M16.500 19.500h.01', bintang: 'M12 4l1.800 5.200L19 11l-5.200 1.800L12 18l-1.800-5.200L5 11l5.200-1.800zM19 17v4M17 19h4',
  pinggan: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z', hati: 'M12 20C6 15.500 4 12.500 4 9.300 4 6.500 6 5 8 5c1.800 0 3.200 1 4 2.700C12.800 6 14.200 5 16 5c2 0 4 1.500 4 4.300 0 3.200-2 6.200-8 10.700z',
  mangkuk: 'M3.500 11h17a8.500 8.500 0 0 1-17 0zM8 20.500h8M9 7.500c0-1.500 1.500-1.500 1.500-3M14 7.500c0-1.500 1.500-1.500 1.500-3', daun: 'M5 19c0-9 5-14 15-14 0 10-5 14-12 14M5 21c1-5 4-8 8-10', epal: 'M12 8c-2-1.500-7-1-7 4.500C5 17 8 20.500 10 20.500c1 0 1-.500 2-.500s1 .500 2 .500c2 0 5-3.500 5-8C19 7 14 6.500 12 8zM12 8c0-2 1-4 3-4.500',
  cawan: 'M6 5h12l-1.500 15h-9zM6.500 10h11', periuk: 'M5 10h14v7a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM2.500 12H5M19 12h2.500M4 7h16M12 7V4.500', titis: 'M12 3.500c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z',
  bulan: 'M20 14.500A8.500 8.500 0 0 1 9.500 4 8.500 8.500 0 1 0 20 14.500z', graf: 'M4 20V10M10 20V4M16 20v-8M22 20H2', berdua: 'M8 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM16 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM2.500 20c0-4 2.500-6 5.500-6 1.600 0 3 .600 4 1.700 1-1.100 2.400-1.700 4-1.700 3 0 5.500 2 5.500 6',
  denyut: 'M3 12h4l2.500-6 4 12 2.500-6h5', pil: 'M8 20a5 5 0 0 1-4-8.500L11.500 4a5 5 0 0 1 8.500 4 5 5 0 0 1-1.500 3.500L11.500 19A5 5 0 0 1 8 20zM8 8l7.500 7.500', cek: 'M12 3.500l7 3V12c0 4.500-3 7.500-7 9-4-1.500-7-4.500-7-9V6.500zM9 12l2.200 2.200L15.500 10',
  kad: 'M3 6h18v13H3zM8 10v5M5.500 12.500h5M14 11h4M14 14.500h4', rehat: 'M3 18v-9M3 14h18v4M21 14c0-3-2-4-5-4h-5v4M7 9.500h.01', orang: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-4 4-6 8-6s8 2 8 6', kunci: 'M6 11h12v9H6zM8.500 11V8a3.500 3.500 0 0 1 7 0v3',
  suara: 'M4 9.500v5h3.500L12 18.500v-13L7.500 9.500zM15.500 9a4 4 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11', palet: 'M12 3.500a8.500 8.500 0 1 0 0 17c1.500 0 2-1 1.500-2-.700-1.500.200-2.500 1.500-2.500h2.500c2 0 3-1.500 3-4 0-5-4-8.500-8.500-8.500zM8 11h.01M11 7.500h.01M15.500 8.500h.01',
  buku: 'M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14', sekolah: 'M3 9l9-4 9 4-9 4zM7 11v5c2.500 2 7.500 2 10 0v-5M21 9v6', cuaca: 'M7 18.500a4 4 0 0 1 0-8 5.500 5.500 0 0 1 10.500 1 3.500 3.500 0 0 1 0 7z', simpan: 'M12 4v11M7.500 10.500L12 15l4.500-4.500M4 20h16', awan: 'M9.500 14.500l5-5M8 12l-2 2a3.500 3.500 0 0 0 5 5l2-2M16 12l2-2a3.500 3.500 0 0 0-5-5l-2 2',
  keluar: 'M14 4H5v16h9M10 12h10M16.500 8.500L20 12l-3.500 3.500', pdf: 'M6 3.500h8l4 4v13H6zM14 3.500v4h4M9 13h6M9 16.500h6', medal: 'M12 9a5.500 5.500 0 1 0 0 11 5.500 5.500 0 0 0 0-11zM9 9.500L6 3.500M15 9.500l3-6', gear: 'M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM18.6 10.4L21.5 10.5L21.5 13.5L18.6 13.6L17.8 15.5L19.8 17.6L17.6 19.8L15.5 17.8L13.6 18.6L13.5 21.5L10.5 21.5L10.4 18.6L8.5 17.8L6.4 19.8L4.2 17.6L6.2 15.5L5.4 13.6L2.5 13.5L2.5 10.5L5.4 10.4L6.2 8.5L4.2 6.4L6.4 4.2L8.5 6.2L10.4 5.4L10.5 2.5L13.5 2.5L13.6 5.4L15.5 6.2L17.6 4.2L19.8 6.4L17.8 8.5z'
};
export const ikon = n => `<svg class="ik" viewBox="0 0 24 24" aria-hidden="true"><path d="${GARIS[n]}"/></svg>`;
const arah = x => `data-a="${x.a}"${x.v === undefined ? '' : ` data-v="${h(x.v)}"`}`;
/** Baris menu berkumpulan. x: { a, v, i: ikon, t: tajuk, n: nota, l: lencana, bahaya }. Tajuk dan nota sudah selamat (tiada teks pengguna mentah). */
export const kump = (tajuk, senarai) => { const s = senarai.filter(Boolean); return s.length ? `${tajuk ? `<h2>${tajuk}</h2>` : ''}<ul class="kump">${s.map(x => `<li><button ${arah(x)}${x.bahaya ? ' class="bahaya"' : ''}><span class="bulat">${ikon(x.i)}</span><span class="isi"><b>${x.t}</b>${x.n ? `<small>${x.n}</small>` : ''}</span>${x.l ? `<span class="lencana">${x.l}</span>` : ''}<span class="anak" aria-hidden="true">›</span></button></li>`).join('')}</ul>` : ''; };
/** Ubin ikon, tiga atau empat sebaris. */
export const ubin = (senarai, lajur = 3) => `<div class="ubin" style="--l:${lajur}">${senarai.map(x => `<button ${arah(x)}><span class="bulat">${ikon(x.i)}</span>${x.t}</button>`).join('')}</div>`;
