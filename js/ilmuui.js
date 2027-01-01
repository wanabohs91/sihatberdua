// Paparan ilmu dapur, pertolongan cemas, kafein dan udara.
import * as D from './data.js';
import * as L from './ilmu.js';
import { iso, no } from './kira.js';
import { cuacaKini, bandar } from './muka.js';
import { muatCuaca } from './latihan.js';
import { kump } from './susun.js';
import { bip, hidupkanBunyi } from './pemasa.js';

const jamKini = () => new Date().toTimeString().slice(0, 5);
export const notaKafein = s => { const n = L.jumlahKaf(s); return n ? `${n} mg hari ini` : 'Kopi, teh dan minuman tenaga'; };
export function pasang(alat) {
  const { aksi, borang, helai, h, saya, medan, nombor, toast, ubahT, $, lukis } = alat, isi = (id, x) => { const e = $('#' + id); if (e) e.innerHTML = x; };
  const jadual = j => `<table class="ilmu">${j.map(([a, b]) => `<tr><th scope="row">${a}</th><td>${b}</td></tr>`).join('')}</table>`, langkah = l => `<ol class="langkah">${l.map(x => `<li>${x}</li>`).join('')}</ol>`, awas = a => a ? `<div class="kad" style="margin-top:14px"><b>Ingat</b><br>${a}</div>` : '';
  const pautan = (u, t) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${t}</a>`;
  let detik = null, kira = 0;
  const berhenti = () => { clearInterval(detik); detik = null; };
  const senaraiIlmu = q => { const k = L.cariIlmu(q); isi('ill', k.length ? kump('', k.map(v => ({ a: 'ilTopik', v, i: L.DAPUR[v].i, t: L.DAPUR[v].t, n: L.DAPUR[v].n }))) : '<p class="kosong">Tiada topik sepadan.</p>'); };
  function lukisKaf() {
    const s = saya(), a = L.hariKaf(s), n = L.jumlahKaf(s), had = L.hadKaf(), b = L.bakiKaf(s, jamKini()), j = jamKini();
    isi('ilk', `<div class="kad"><p><b style="font-size:1.6rem">${n} mg</b> daripada had ${had} mg</p><div class="takat"><i class="${n > had ? 'lebih' : ''}" style="width:${Math.min(100, n / had * 100)}%"></i></div><p class="redup">${n > had ? 'Sudah melebihi had. Pilih minuman tanpa kafein.' : n ? `Baki ${had - n} mg. Anggaran masih dalam badan sekarang: ${b} mg.` : 'Belum ada kafein hari ini.'}</p>${n && j >= '15:00' ? '<p class="redup">Kafein petang boleh mengganggu tidur.</p>' : ''}</div>
      ${a.length ? `<ul class="senarai">${a.map((x, i) => `<li><div class="isi"><b>${h(x[0])}</b><small>${x[2]}, ${x[1]} mg</small></div><button class="ikonbtn" data-a="ilKafBuang" data-v="${i}" aria-label="Buang ${h(x[0])}">✕</button></li>`).join('')}</ul>` : ''}
      <h2>Tambah</h2><div class="cip balut">${L.KAFEIN.map(([t, m], i) => `<button data-a="ilKafTambah" data-v="${i}">${t} <small>${m} mg</small></button>`).join('')}</div>
      <form data-f="ilKaf" style="margin-top:12px"><div class="dua">${medan('Minuman lain', 'nama', '', 'maxlength="40" required')}${nombor('Kafein (mg)', 'mg', '', 'min="1" max="1000" required')}</div><p class="ralat"></p><button class="btn penuh">Tambah</button></form>
      <label class="suis" style="margin-top:12px"><input type="checkbox" data-c="ilKafHad" ${D.meta.tetapan.kafRendah ? 'checked' : ''}>Hamil atau menyusu (had 200 mg)</label><p class="redup">Nilai setiap minuman ialah anggaran dan berbeza ikut bancuhan. Had ikut EFSA untuk orang dewasa sihat. Ikut nasihat doktor jika ada penyakit jantung, tekanan darah tinggi atau gastrik.</p>`);
  }
  function lukisUdara() {
    const x = cuacaKini() ? L.udaraHariIni(D.meta.cuaca.jam, iso(), jamKini()) : null;
    if (!x) { isi('ilu', `<p class="kosong">${!bandar() ? 'Pilih bandar dahulu untuk lihat bacaan.' : navigator.onLine ? 'Mengambil bacaan.' : 'Perlu internet untuk bacaan terkini.'}</p>${bandar() ? '' : '<button class="btn utama penuh" data-a="cuBandar">Pilih bandar</button>'}`); return; }
    const kad = (t, nilai, [nama, nasihat, aras], nota) => `<div class="kad aras${aras}"><div class="baris jarak"><h3>${t}</h3><b style="font-size:1.4rem">${nilai}</b></div><p><b>${nama}</b></p><p>${nasihat}</p>${nota ? `<p class="redup">${nota}</p>` : ''}</div>`, j = y => y.t.slice(11, 16), a = x.kini?.aqi;
    isi('ilu', `<p class="redup" style="margin-bottom:10px">${h(bandar())}, ${jamKini()}</p>${a == null ? '<div class="kad"><h3>Kualiti udara</h3><p class="redup">Bacaan udara belum ada.</p></div>' : kad('Kualiti udara', a, L.tahapUdara(a), `Skala AQI Amerika, bukan IPU Malaysia. Tertinggi hari ini ${x.aqi.aqi} pada ${j(x.aqi)}.`)}
      ${x.suhu ? kad('Panas hari ini', `${no(x.suhu.suhu, 0)}°`, L.tahapPanas(x.suhu.suhu), `Paling panas pada ${j(x.suhu)}, terasa seperti ${no(x.rasa.rasa, 0)}°. Amaran rasmi MetMalaysia dikeluarkan selepas tiga hari berturut-turut.`) : ''}
      ${x.uv ? kad('Indeks UV', no(x.uv.uv, 0), L.tahapUv(x.uv.uv), `Tertinggi pada ${j(x.uv)}. Sekarang ${no(x.kini?.uv ?? 0, 0)}.${x.lindung ? ` Lindungi kulit dari ${x.lindung[0]} hingga ${x.lindung[1]}.` : ''}`) : ''}
      <details class="jadual"><summary>Tanda badan terlalu panas</summary><ul class="idea"><li>Pening, loya, lemah, berpeluh banyak atau kejang otot: berehat di tempat sejuk, longgarkan baju dan minum air.</li><li>Keliru, pengsan, sawan atau badan sangat panas: telefon 999 dan sejukkan badan sementara menunggu.</li></ul></details>
      <details class="jadual"><summary>Pelindung matahari</summary><ul class="idea"><li>Pilih SPF 30 atau lebih, jenis "broad spectrum".</li><li>Sapu pada semua kulit yang terdedah dan ulang selepas berpeluh atau berenang.</li><li>Teduh dan pakaian lebih berkesan daripada krim sahaja.</li></ul></details>
      <p class="redup" style="margin-top:12px">Ramalan Open-Meteo. Bacaan rasmi: ${pautan('https://eqms.doe.gov.my/APIMS/main', 'IPU Jabatan Alam Sekitar')} dan ${pautan('https://www.met.gov.my/iklim/status-cuaca-panas/', 'status cuaca panas MetMalaysia')}.</p><button class="btn penuh" style="margin-top:10px" data-a="cuBandar">Tukar bandar</button>`);
  }
  document.addEventListener('input', e => { if (e.target.id === 'ilq') senaraiIlmu(e.target.value); else if (e.target.id === 'ilr') { const q = e.target.value.toLowerCase().trim(); for (const r of document.querySelectorAll('#iltopik tr')) r.hidden = !r.textContent.toLowerCase().includes(q); } });
  document.addEventListener('change', async e => { if (e.target.dataset.c === 'ilKafHad') { await ubahT('kafRendah', e.target.checked); lukisKaf(); } });
  D.bilaBerubah(() => lukisKaf());
  Object.assign(aksi, {
    ilDapur: () => { helai('Ilmu dapur', '<input type="search" id="ilq" placeholder="Cari, contoh: santan" aria-label="Cari ilmu dapur"><div id="ill" style="margin-top:12px"></div>'); senaraiIlmu(''); },
    ilTopik: v => { const x = L.DAPUR[v]; helai(x.t, `<p class="redup">${x.n}</p>${x.cari ? '<input type="search" id="ilr" placeholder="Cari rempah atau masakan" aria-label="Cari rempah" style="margin:10px 0">' : ''}<div id="iltopik">${x.j && v !== 'label' ? jadual(x.j) : ''}${x.l ? langkah(x.l) : ''}${x.j && v === 'label' ? jadual(x.j) : ''}</div>${awas(x.a)}`); },
    ilCemas: () => helai('Pertolongan cemas', `<a class="btn utama penuh" href="tel:999">Telefon 999</a>${kump('', Object.entries(L.CEMAS).map(([v, x]) => ({ a: 'ilCemasBuka', v, i: x.rentak ? 'hati' : 'orang', t: x.t, n: x.n })))}<p class="redup" style="margin-top:12px">Ringkasan daripada ${pautan('https://www.nhs.uk/tests-and-treatments/first-aid/cpr/', 'NHS')}, ${pautan('https://www.sja.org.uk/get-advice/first-aid-advice/choking/adult-choking/', 'St John Ambulance')} dan ${pautan('https://www.resus.org.uk/professional-library/2025-resuscitation-guidelines/adult-basic-life-support-guidelines', 'Resuscitation Council UK 2025')}. Ini bukan pengganti kursus. Ikuti latihan CPR bersama Bulan Sabit Merah atau St John Malaysia.</p>`),
    ilCemasBuka: v => { const x = L.CEMAS[v]; berhenti(); helai(x.t, `<p class="redup">${x.n}</p><a class="btn utama penuh" href="tel:999" style="margin:12px 0">Telefon 999</a>${langkah(x.l)}${x.rentak ? '<div class="kad" style="margin-top:14px;text-align:center"><h3>Rentak tekanan dada</h3><p id="ilb" style="font-size:2rem;font-weight:800" aria-live="off">110 seminit</p><button class="btn utama penuh" data-a="ilRentak">Mula rentak</button></div>' : ''}${awas(x.a)}`, { bilaTutup: berhenti }); },
    ilRentak: (_, __, b) => { if (detik) { berhenti(); b.textContent = 'Mula rentak'; isi('ilb', '110 seminit'); return; } hidupkanBunyi(); kira = 0; b.textContent = 'Berhenti'; const k = () => { kira = kira % 30 + 1; isi('ilb', String(kira)); bip(kira === 30, .07); }; k(); detik = setInterval(k, 60000 / 110); },
    ilKaf: () => { helai('Kafein hari ini', '<div id="ilk"></div>'); lukisKaf(); },
    ilKafTambah: async v => { const [t, m] = L.KAFEIN[v]; await L.tambahKaf(saya(), t, m, jamKini()); lukisKaf(); lukis(); toast(`${t} ditambah`); },
    ilKafBuang: async v => { await L.buangKaf(saya(), +v); lukisKaf(); lukis(); },
    ilUdara: () => { helai('Udara, panas dan UV', '<div id="ilu"></div>'); lukisUdara(); if (bandar()) muatCuaca(bandar()).then(y => y && lukisUdara()).catch(() => { if (!cuacaKini()) isi('ilu', '<p class="kosong">Bacaan tidak dapat diambil. Cuba lagi sebentar.</p>'); }); }
  });
  borang.ilKaf = async d => { await L.tambahKaf(saya(), d.nama.trim(), +d.mg, jamKini()); lukisKaf(); lukis(); };
}
