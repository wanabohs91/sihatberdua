// Paparan ayat dan hadis harian, tajwid, kisah nabi, sirah, panduan umrah dan haji, serta anggaran faraid.
import * as D from './data.js';
import * as G from './agama.js';
import * as F from './faraid.js';
import { audio } from './amal.js';
import { iso } from './kira.js';
import { kump } from './susun.js';

export function pasang(alat) {
  const { aksi, borang, helai, h, nombor, pilihan, suis, toast, ubahT, $ } = alat, T = () => D.meta.tetapan;
  const isi = (id, x) => { const e = $('#' + id); if (e) e.innerHTML = x; }, arab = x => `<p class="arab" lang="ar" dir="rtl">${x}</p>`, luar = (u, t) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${t}</a>`, ul = a => `<ul class="idea">${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
  let bunyi = null, geserA = 0, geserH = 0, pusing = 0;
  const henti = () => { bunyi?.pause(); bunyi = null; };
  const ayat = r => r.split(':')[0] * 1 in G.NAMA_SURAH ? `Surah ${G.NAMA_SURAH[r.split(':')[0]]}, ayat ${r.split(':')[1]}` : `Al-Quran ${r}`;

  function lukisHari() {
    const [r, a, t] = G.ayatHari(iso(), geserA), d = G.hadisHari(iso(), geserH);
    isi('agh', `<div class="kad"><h3>Ayat</h3>${arab(a)}<p>${t}</p><p class="redup">${ayat(r)}. ${luar(G.pautAyat(r), 'Baca terjemahan penuh')}</p><div class="baris balut"><button class="btn kecil" data-a="agDengar" data-v="${r}">Dengar</button><button class="btn kecil" data-a="agLagi" data-v="a">Ayat lain</button></div></div>
      <div class="kad"><h3>Hadis</h3><p>${d.t}</p><p class="redup">${d.sumber}. ${luar(d.url, 'Baca teks penuh')}</p><button class="btn kecil" data-a="agLagi" data-v="h">Hadis lain</button></div>
      <p class="redup">Ayat dan hadis di atas ialah ringkasan maksud, bukan terjemahan penuh. Teks Arab daripada ${luar('https://tanzil.net', 'Tanzil')}. Untuk hukum, rujuk guru atau pejabat mufti.</p>`);
  }
  const panduan = (k, tajuk, langkah, rukun, wajib, lain) => {
    const a = T()[`ag${k}`] || []; let n = 0;
    return `<div class="kad amaran"><p>Panduan ringkas untuk ulang kaji. Ikut pembimbing dan jadual kumpulan anda apabila berbeza.</p></div><div class="kad"><h3>Rukun</h3>${ul(rukun)}<p class="redup">Tertinggal satu rukun, ${tajuk} belum sah.</p><h3>Wajib</h3>${ul(wajib)}<p class="redup">Tertinggal satu wajib, ${tajuk} sah tetapi dikenakan dam.</p></div>
      ${langkah.map(([t, x]) => `<h2>${t}</h2><ul class="senarai kumptik">${x.map(y => { const i = n++; return `<li><button class="tik" role="checkbox" aria-checked="${a.includes(i)}" aria-label="${h(y)}" data-a="agTik" data-v="${i}" data-k="${k}"></button><span class="isi">${y}</span></li>`; }).join('')}</ul>`).join('')}${lain}
      ${a.length ? `<button class="teksbtn bahaya" data-a="agKosong" data-v="${k}">Kosongkan semua tanda</button>` : ''}
      <p class="redup" style="margin-top:14px">Ikut mazhab Syafi'i. Rujukan: ${k === 'Umrah' ? `${luar('https://nu.or.id/syariah/lima-rukun-ibadah-umrah-pVRwb', 'rukun umrah')}, ${luar('https://nu.or.id/syariah/wajib-umrah-mulai-ihram-dari-miqat-sampai-menjauhkan-larangan-A6931', 'wajib umrah')}` : `${luar('https://nu.or.id/syariah/inilah-rukun-rukun-haji-celAC', 'rukun haji')}, ${luar('https://www.nu.or.id/syariah/ini-sebab-jamaah-haji-harus-bayar-dam-s2yXf', 'wajib haji dan dam')}`} (NU Online). Untuk pendaftaran dan kursus, rujuk ${luar('https://www.tabunghaji.gov.my', 'Tabung Haji')}.</p>`;
  };
  const lukisPanduan = () => {
    const kira = `<div class="kad tengah"><h3>Kira pusingan</h3><p class="redup">Untuk tawaf atau saie. Telefon jangan mengganggu orang lain.</p><p style="font-size:2.4rem;font-weight:800;margin:6px 0" role="status">${pusing} / 7</p><button class="btn utama penuh" data-a="agPusing" ${pusing >= 7 ? 'disabled' : ''}>${pusing >= 7 ? 'Lengkap tujuh' : 'Tambah satu'}</button><button class="teksbtn" data-a="agPusing" data-v="0">Mula semula</button></div>`;
    isi('agu', panduan('Umrah', 'umrah', G.UMRAH, G.RUKUN_UMRAH, G.WAJIB_UMRAH, `${kira}<h2>Larangan ihram</h2>${ul(G.LARANGAN)}<p class="redup">Jika terlanggar larangan, tanya pembimbing segera tentang dam.</p><h2>Jika datang haid</h2>${ul(['Boleh berniat ihram dan kekal menjaga larangan ihram.', 'Tunggu suci dan mandi wajib sebelum tawaf.', 'Maklumkan pembimbing jika masa pulang sudah dekat.'])}`));
    isi('agj', panduan('Haji', 'haji', G.HAJI, G.RUKUN_HAJI, G.WAJIB_HAJI, kira));
  };
  const buka = (t, id, f) => { helai(t, `<div id="${id}"></div>`, { bilaTutup: henti }); f(); };

  Object.assign(aksi, {
    agHari: () => { geserA = geserH = 0; buka('Ayat dan hadis hari ini', 'agh', lukisHari); },
    agLagi: v => { henti(); v === 'a' ? geserA++ : geserH++; lukisHari(); },
    agDengar: async v => { const sama = bunyi?.dataset?.r === v; henti(); if (sama) return; const [s, a] = v.split(':'); bunyi = new Audio(audio(s, a)); bunyi.dataset.r = v; bunyi.onended = () => { bunyi = null; }; try { await bunyi.play(); } catch { toast('Bacaan perlukan internet.'); } },
    agTajwid: () => helai('Tajwid asas', `<p class="redup">Tekan contoh untuk dengar ayatnya. Tajwid perlu dipelajari dengan guru supaya bacaan dibetulkan.</p>${G.TAJWID.map(([t, a]) => `<h2>${t}</h2>${a.map(([n, c, r, x, k]) => `<div class="kad"><h3>${n}</h3><p>${c}</p>${arab(x)}<div class="baris jarak"><span class="redup">${k}. ${G.ayatPenuh(r).nama}, ayat ${r.split(':')[1]}</span><button class="btn kecil" data-a="agDengar" data-v="${r}">Dengar</button></div></div>`).join('')}`).join('')}<p class="redup">Bacaan: Syeikh Mahmoud Khalil al-Husary melalui everyayah.com. Perlukan internet.</p>`, { bilaTutup: henti }),
    agNabi: () => helai('Kisah 25 nabi', `<ul class="senarai">${G.NABI.map((x, i) => `<li><button class="isi" data-a="agNabiBuka" data-v="${i}"><b>${i + 1}. Nabi ${x.nama}</b><small>${x.ajar}</small></button></li>`).join('')}</ul>`),
    agNabiBuka: v => { const x = G.NABI[v]; helai(`Nabi ${x.nama}`, `<p style="font-size:1.05rem;line-height:1.7">${x.kisah}</p><div class="kad"><h3>Pengajaran</h3><p>${x.ajar}</p></div><h2>Baca dalam al-Quran</h2><ul class="idea">${x.rujuk.map(r => `<li>${luar(G.pautAyat(r), `Surah ${G.NAMA_SURAH[r.split(':')[0]]}, ayat ${r.split(':')[1].replace('-', ' hingga ')}`)}</li>`).join('')}</ul>${+v < 24 ? `<button class="btn utama penuh" data-a="agNabiTerus" data-v="${+v + 1}">Nabi ${G.NABI[+v + 1].nama}</button>` : ''}`); },
    agNabiTerus: v => { aksi.tutup(); setTimeout(() => aksi.agNabiBuka(v), 60); },
    agSirah: () => helai('Sirah Rasulullah ﷺ', `<p class="redup">Peristiwa utama ikut turutan. Tahun Masihi ialah anggaran.</p><ol class="langkah">${G.SIRAH.map(([m, t, r]) => `<li><b>${t}</b><br><span class="redup">${m}</span><br>${r}</li>`).join('')}</ol>`),
    agUmrah: () => { pusing = 0; buka('Panduan umrah', 'agu', lukisPanduan); }, agHaji: () => { pusing = 0; buka('Panduan haji', 'agj', lukisPanduan); },
    agPusing: v => { pusing = v === '0' ? 0 : Math.min(7, pusing + 1); navigator.vibrate?.(60); lukisPanduan(); },
    agTik: (v, d) => { const k = `ag${d.k}`, a = T()[k] || [], i = +v; ubahT(k, a.includes(i) ? a.filter(x => x !== i) : [...a, i]); lukisPanduan(); }, agKosong: v => { ubahT(`ag${v}`, []); lukisPanduan(); },
    agFaraid: () => helai('Anggaran faraid', `<div class="kad amaran"><p>Anggaran untuk kes biasa sahaja. Pembahagian sebenar perlu Sijil Faraid daripada Mahkamah Syariah.</p></div><form data-f="agFaraid">
      ${nombor('Jumlah harta (RM)', 'harta', null, 'min="1" step="any" required')}${nombor('Tolak hutang dan kos pengurusan jenazah (RM)', 'hutang', 0, 'min="0" step="any"')}${nombor('Wasiat kepada bukan waris (RM)', 'wasiat', 0, 'min="0" step="any"')}
      ${pilihan('Si mati', 'jantina', [['L', 'Lelaki'], ['P', 'Perempuan']], 'L')}${nombor('Isteri atau suami yang masih hidup', 'pasangan', 1, 'min="0" max="4" step="1"')}<div class="dua">${nombor('Anak lelaki', 'lelaki', 0, 'min="0" max="30" step="1"')}${nombor('Anak perempuan', 'perempuan', 0, 'min="0" max="30" step="1"')}</div>
      ${suis('Bapa masih hidup', 'bapa', false)}${suis('Ibu masih hidup', 'ibu', false)}<div class="dua">${nombor('Adik-beradik lelaki', 'abang', 0, 'min="0" max="30" step="1"')}${nombor('Adik-beradik perempuan', 'kakak', 0, 'min="0" max="30" step="1"')}</div><p class="redup">Adik-beradik seibu sebapa sahaja.</p><p class="ralat"></p><button class="btn utama penuh">Kira</button></form><div id="agf" aria-live="polite"></div>`)
  });
  const rm = x => `RM${x.toLocaleString('en-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  borang.agFaraid = d => {
    const b = F.bersih(d.harta, d.hutang, d.wasiat), r = F.kira(d);
    isi('agf', `<div class="kad" style="margin-top:14px"><p>Harta untuk dibahagi</p><p><b style="font-size:1.5rem">${rm(b.bersih)}</b></p>${b.dihadkan ? `<p class="redup">Wasiat dihadkan kepada satu pertiga, ${rm(b.wasiat)}. Lebih daripada itu perlu persetujuan waris.</p>` : ''}</div>
      <ul class="senarai">${r.baris.map(x => `<li><span class="isi"><b>${x.nama}${x.orang > 1 ? `, ${x.orang} orang` : ''}</b><small>${x.sebab}. ${x.orang > 1 ? `Seorang ${F.pecahan(x.bhg, r.asal, x.orang)}, ${rm(b.bersih * x.bhg / r.asal / x.orang)}` : x.sebab.startsWith(F.pecahan(x.bhg, r.asal)) ? "" : F.pecahan(x.bhg, r.asal)}</small></span><b>${rm(b.bersih * x.bhg / r.asal)}</b></li>`).join('')}${r.baki > 1e-9 ? `<li><span class="isi"><b>Baki</b><small>Kepada asabah lain seperti datuk, bapa saudara atau sepupu lelaki. Jika tiada, Baitulmal. ${F.pecahan(r.baki, r.asal)}</small></span><b>${rm(b.bersih * r.baki / r.asal)}</b></li>` : ''}</ul>
      ${r.aul ? '<p class="redup">Jumlah bahagian melebihi harta, jadi semua bahagian dikecilkan mengikut kadar (aul).</p>' : ''}${r.terhalang ? '<p class="redup">Adik-beradik terhalang kerana ada bapa atau anak lelaki.</p>' : ''}
      <p class="redup" style="margin-top:12px">Belum mengira datuk, nenek, cucu, adik-beradik sebapa atau seibu, harta sepencarian, hibah, KWSP dan takaful bernama. Asas: ${luar('https://quran.com/4/11-12', 'Surah an-Nisa\' ayat 11, 12')} dan ${luar('https://quran.com/4/176', '176')}. Sahkan dengan Mahkamah Syariah atau pejabat pusaka kecil.</p>`);
    $('#agf').scrollIntoView({ block: 'start', behavior: 'smooth' });
  };
  return { belajar: () => kump('Belajar', [{ a: 'agHari', i: 'buku', t: 'Ayat dan hadis hari ini', n: 'Ringkasan maksud dengan sumber' }, { a: 'agTajwid', i: 'suara', t: 'Tajwid asas', n: 'Hukum bacaan dengan contoh bunyi' }, { a: 'agNabi', i: 'bintang', t: 'Kisah 25 nabi', n: 'Ringkas dengan pengajaran' }, { a: 'agSirah', i: 'kalendar', t: 'Sirah Rasulullah ﷺ', n: 'Peristiwa utama ikut turutan' }]),
    panduan: [{ a: 'agUmrah', i: 'rumah', t: 'Umrah', n: 'Langkah, larangan dan kira pusingan' }, { a: 'agHaji', i: 'rumah', t: 'Haji', n: 'Jadual 8 hingga 13 Zulhijjah' }], faraid: { a: 'agFaraid', i: 'kad', t: 'Anggaran faraid', n: 'Bahagian waris untuk kes biasa' } };
}
