// Paparan belajar bahasa: pilih bahasa, sesi 5 minit, senarai ayat dan bahasa isyarat.
import * as D from './data.js';
import * as B from './bahasa.js';
import { bentuk } from './huruf.js';
import { kump } from './susun.js';

export function pasang(alat, lain) {
  const { aksi, helai, h, saya, cip, toast, ubahT, $ } = alat, T = () => D.meta.tetapan, isi = (id, x) => { const e = $('#' + id); if (e) e.innerHTML = x; };
  const bar = (a, b) => `<div class="takat"><i style="width:${b ? Math.min(100, a / b * 100) : 0}%"></i></div>`, tahap = () => ['p', 'k'].includes(T().bhTahap) ? (B.tajuk(T().bhTahap, b).length ? T().bhTahap : 'a') : ['a', 'l'].includes(T().bhTahap) ? T().bhTahap : 'h', TAHAP = [['h', 'Huruf'], ['a', 'Asas'], ['l', 'Lanjutan'], ['p', 'Pasar'], ['k', 'Kerja']];
  let b = 'ar', tj = '', q = null, cari = '';
  const nama = () => B.BAHASA[b][0], tulis = (x, kelas = '') => `<span class="tulis ${b} ${kelas}" lang="${B.BAHASA[b][1]}"${b === 'ar' ? ' dir="rtl"' : ''}>${h(x)}</span>`;
  const nota = k => { if (!k.nota) return ''; const f = b === 'ar' && bentuk(k.t); return `<small>${h(k.nota)}</small>${f ? `<small class="bentuk">${['Awal', 'Tengah', 'Akhir'].map((n, i) => `<span>${n} <b lang="ar" dir="rtl">${f[i]}</b></span>`).join('')}</small>` : ''}`; };
  const atas = id => { const e = $('#' + id)?.closest('.helai'); if (e) e.scrollTop = 0; };

  /* ---------- Suara ---------- */
  // Android melaporkan kod yang berbeza ikut enjin: zh-CN, cmn_CN, ara_SAU.
  const KOD = { ar: /^(ar|ara)([-_]|$)/i, en: /^(en|eng)([-_]|$)/i, zh: /^(zh|zho|cmn)([-_]|$)/i };
  const suara = () => (window.speechSynthesis?.getVoices() || []).filter(v => KOD[b].test(v.lang)).sort((x, y) => (y.lang.replace('_', '-') === B.BAHASA[b][1]) - (x.lang.replace('_', '-') === B.BAHASA[b][1]));
  function bantuSuara(teks) {
    if ($('#bhv')) return; teksCuba = teks;
    helai(`Pasang suara ${nama()}`, `<div id="bhv"><p>Telefon ini belum ada suara ${nama()}. Pasang sekali sahaja, percuma.</p><h2>Telefon Samsung</h2><ol class="langkah"><li>Buka <b>Tetapan</b> telefon, cari <b>Teks ke ucapan</b> (Text-to-speech).</li><li>Di <b>Enjin pilihan</b>, pilih <b>Google</b> (Speech Services by Google). Jika tiada, pasang dahulu dari Play Store.</li><li>Tekan ikon gear di sebelah Google, kemudian <b>Pasang data suara</b>.</li><li>Pilih <b>${NAMAG[b]}</b> dan muat turun.</li><li>Tutup apps ini sepenuhnya, kemudian buka semula.</li></ol><p class="redup">Nama menu boleh berbeza sedikit ikut telefon. Di iPhone, buka Tetapan, Kebolehcapaian, Kandungan Dituturkan, Suara.</p><button class="btn penuh" data-a="bhCuba">Cuba dengar juga</button></div>`);
  }
  let teksCuba = ''; const NAMAG = { ar: 'Arab (Arabic)', en: 'Inggeris (English)', zh: 'Cina (Chinese, Mandarin)' };
  function sebut(teks, perlahan, paksa) {
    if (!window.speechSynthesis) return toast('Pelayar ini tiada suara.');
    const ada = suara(); if (!paksa && !ada.length && speechSynthesis.getVoices().length) return bantuSuara(teks);
    speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(teks); if (ada[0]) u.voice = ada[0]; u.lang = ada[0]?.lang || B.BAHASA[b][1]; u.rate = perlahan ? .55 : .9; speechSynthesis.speak(u);
  }
  const butangSuara = id => `<div class="baris balut tengah"><button class="btn kecil" data-a="bhSebut" data-v="${id}">Dengar</button><button class="btn kecil" data-a="bhSebut" data-v="${id}" data-lambat="1">Perlahan</button></div>`;

  /* ---------- Laman utama bahasa ---------- */
  function lukisMenu() {
    const s = saya(), n = B.berturut(s), jb = B.BIM.reduce((x, t) => x + t.item.length, 0), ket = k => { const u = B.perluUlang(s, k).length; return `${B.jumlah(s, k)} daripada ${B.jumlahKad(k)} kad${u ? `. ${u} untuk diulang` : ''}`; };
    isi('bhm', `<div class="kad"><p><b style="font-size:1.5rem">${n} hari</b> berturut-turut</p><p class="redup">Belajar 5 minit sehari. Mula dengan huruf, kemudian ayat.</p></div>${kump('', [
      { a: 'bhBahasa', v: 'ar', i: 'buku', t: 'Arab', n: ket('ar') }, { a: 'bhBahasa', v: 'en', i: 'buku', t: 'English', n: ket('en') }, { a: 'bhBahasa', v: 'zh', i: 'buku', t: 'Mandarin', n: ket('zh') }, { a: 'bhBim', i: 'orang', t: 'Bahasa isyarat (BIM)', n: `${B.jumlah(s, 'bim')} daripada ${jb} isyarat` }])}${lain.menu()}`);
  }
  function lukisBahasa() {
    const s = saya(), th = tahap(), x = B.sesi(s, b, th), ada = suara().length || !window.speechSynthesis?.getVoices().length;
    isi('bhb', `${cip('bhTahap', TAHAP.filter(([v]) => B.tajuk(v, b).length), th)}<button class="btn utama penuh" style="margin:10px 0" data-a="bhMula" data-v="">Mula 5 minit</button><p class="redup">${x.baru.length} ${th === 'h' ? 'huruf atau bunyi' : 'ayat'} baharu${x.ulang.length ? `, ${x.ulang.length} ulang kaji` : ''}.</p>
      ${ada ? '' : `<p class="nota">Tiada suara ${nama()} dalam telefon ini. <button class="btn kecil" data-a="bhBantu">Cara pasang</button></p>`}
      <h2>Tajuk</h2><ul class="senarai">${B.tajuk(th, b).map(t => { const m = B.majuTajuk(s, b, t); return `<li><button class="isi" data-a="bhTajuk" data-v="${t.k}"><b>${t.nama}</b><small>${m} daripada ${t.ayat.length}${th === 'h' ? '' : ' ayat'}</small>${m ? bar(m, t.ayat.length) : ''}</button>${m === t.ayat.length ? '<b aria-label="Siap">✓</b>' : ''}</li>`; }).join('')}</ul>
      <p class="redup" style="margin-top:12px">${(th === 'k' ? { en: 'Ayat standard untuk emel, mesyuarat, telefon dan temu duga.' } : th === 'h' ? { ar: 'Arab dibaca dari kanan ke kiri. Bentuk huruf berubah di awal, tengah dan akhir perkataan. Untuk bacaan al-Quran, belajar makhraj dengan guru.', en: 'Nama huruf dan bunyinya tidak sama. Belajar nama dahulu, kemudian bunyi.', zh: 'Pinyin ialah ejaan rumi untuk bunyi Mandarin. Kenal nada dan pinyin dahulu, baru tulisan Cina.' } : th === 'p' ? { en: 'English pasar (Manglish) untuk sembang santai. Untuk kerja, surat dan peperiksaan, guna versi standard dalam nota.', zh: 'Mandarin cara orang Malaysia. Sebutan berbeza sikit ikut tempat, dan di utara atau Johor ramai campur Hokkien, di Kuala Lumpur campur Kantonis.' } : { ar: 'Arab standard, difahami di semua negara Arab. Ayat ditulis untuk bercakap dengan lelaki. Untuk perempuan, akhiran "ka" biasanya menjadi "ki".', en: 'Ayat English harian. Dengar, kemudian sebut kuat.', zh: 'Tulisan ringkas dan pinyin. Tanda di atas huruf ialah nada: ā rata, á naik, ǎ turun naik, à turun.' })[b]}</p>`);
  }
  function lukisTajuk() {
    const t = B.cariTajuk(tj, b), k = B.rekod(saya(), b).k;
    isi('bht', `<button class="btn utama penuh" style="margin-bottom:10px" data-a="bhMula" data-v="${tj}">Belajar tajuk ini</button><ul class="senarai">${t.ayat.map((_, i) => { const x = B.kad(`${tj}.${i}`, b); return `<li><button class="isi" data-a="bhSebut" data-v="${x.id}" aria-label="Dengar: ${h(x.ms)}"><small>${h(x.ms)}${k[x.id] ? " ✓" : ""}</small>${tulis(x.t, x.huruf ? "huruf" : "")}${x.s ? `<small>${h(x.s)}</small>` : ''}${nota(x)}</button></li>`; }).join('')}</ul><p class="redup">Tekan untuk dengar.</p>`);
  }

  /* ---------- Sesi ---------- */
  function mula(pilih) {
    const x = B.sesi(saya(), b, tahap(), pilih);
    // Ayat baharu ditunjuk dahulu, kemudian diuji selepas dua kad lain supaya bukan sekadar ingatan segera.
    const baru = x.baru.flatMap((id, i) => [{ id, tunjuk: true }, ...(i >= 2 ? [{ id: x.baru[i - 2], baru: true }] : [])]); x.baru.slice(-2).forEach(id => baru.push({ id, baru: true }));
    q = { senarai: [...x.ulang.map(id => ({ id })), ...baru], i: 0, betul: 0, uji: 0, salah: new Set(), pilih: null, pilihTajuk: pilih }; sediakan();
  }
  function sediakan() { const x = q.senarai[q.i]; q.pilih = null; if (x && !x.tunjuk) { q.opsyen = B.pilihan4(x.id, b); const k = B.kad(x.id, b); q.arah = k.dengar && suara().length && q.uji % 3 === 2 ? 'dengar' : q.uji % 2 ? 'ms' : 't'; if (q.arah === 'dengar') sebut(k.sebut); } }
  function lukisSesi() {
    const x = q.senarai[q.i];
    if (!x) return isi('bhs', `<div class="kad tengah"><h3>Sesi selesai</h3><p><b style="font-size:1.5rem">${q.betul} daripada ${q.uji}</b> betul</p><p class="redup">${B.berturut(saya())} hari berturut-turut.</p></div>${q.salah.size ? `<h2>Ulang lagi</h2><ul class="senarai">${[...q.salah].map(id => { const k = B.kad(id, b); return `<li><button class="isi" data-a="bhSebut" data-v="${id}"><small>${h(k.ms)}</small>${tulis(k.t)}${k.s ? `<small>${h(k.s)}</small>` : ''}</button></li>`; }).join('')}</ul>` : ''}<button class="btn utama penuh" style="margin-top:12px" data-a="bhLagi">Satu sesi lagi</button>`);
    const k = B.kad(x.id, b), kepala = `${bar(q.i, q.senarai.length)}<p class="redup" style="margin:8px 0">${q.i + 1} daripada ${q.senarai.length}</p>`;
    if (x.tunjuk) return isi('bhs', `${kepala}<div class="kad tengah kadbahasa"><p class="redup">${k.huruf ? 'Kenal dahulu' : 'Ayat baharu'}</p><h3>${h(k.ms)}</h3>${tulis(k.t, k.huruf ? 'besar huruf' : 'besar')}${k.s ? `<p>${h(k.s)}</p>` : ''}${nota(k)}${butangSuara(x.id)}</div><p class="redup">Dengar, kemudian sebut kuat.</p><button class="btn utama penuh" data-a="bhTerus">Seterusnya</button>`);
    const ok = q.pilih === x.id, pilihHuruf = q.arah !== 'ms';
    isi('bhs', `${kepala}<div class="kad tengah kadbahasa">${q.arah === 'dengar' ? `<p class="redup">Dengar dan pilih</p>${butangSuara(x.id)}` : q.arah === 't' ? `<p class="redup">${k.huruf ? 'Pilih yang betul' : `Pilih dalam bahasa ${nama()}`}</p><h3>${h(k.ms)}</h3>` : `<p class="redup">${k.huruf && !k.s ? 'Apa nama atau bunyinya?' : 'Apa maksudnya?'}</p>${tulis(k.t, k.huruf ? 'besar huruf' : 'besar')}${k.s ? `<p>${h(k.s)}</p>` : ''}${k.huruf && !q.pilih ? '' : butangSuara(x.id)}`}</div>
      <div class="jawapan">${q.opsyen.map(o => `<button class="btn penuh ${q.pilih ? o.id === x.id ? 'betul' : o.id === q.pilih ? 'salah' : '' : ''}" data-a="bhJawab" data-v="${o.id}" ${q.pilih ? 'disabled' : ''}>${pilihHuruf ? `${tulis(o.t)}${o.s ? `<small>${h(o.s)}</small>` : ''}` : h(o.ms)}${q.pilih && o.id === x.id ? ' ✓' : ''}</button>`).join('')}</div>
      <div role="status">${q.pilih ? `<p style="margin:10px 0"><b>${ok ? 'Betul!' : 'Belum tepat. Jawapan bertanda ✓.'}</b>${k.nota ? ` ${k.huruf ? `${h(k.ms)}. ` : ''}${h(k.nota)}.` : ''}</p>` : ''}</div>${q.pilih ? `${q.arah === 't' ? butangSuara(x.id) : ''}<button class="btn utama penuh" style="margin-top:10px" data-a="bhTerus">Seterusnya</button>` : ''}`);
  }

  /* ---------- Bahasa isyarat ---------- */
  function lukisBim() {
    const s = saya(), k = B.rekod(s, 'bim').k, th = tahap() === 'l' ? 'l' : 'a';
    isi('bhi', `<p class="redup">Tekan perkataan untuk buka lukisan dan video rasmi Persekutuan Orang Pekak Malaysia. Tanda bila sudah pandai.</p>${cip('bhTahap', TAHAP.slice(1, 3), th)}
      ${th === 'a' ? `<div class="kad"><label>Eja nama dengan jari<input id="bhEja" maxlength="20" autocomplete="off" placeholder="Contoh: Aina" value="${h(cari)}"></label><div id="bhEjaan"></div></div>` : ''}
      ${B.BIM.filter(t => t.tahap === th).map(t => `<details class="kumpbim" ${t.k === buka1 ? 'open' : ''} data-k="${t.k}"><summary><b>${t.nama}</b> <span class="redup">${t.item.filter(x => k[`${t.k}.${x.t}`]).length} daripada ${t.item.length}</span></summary><ul class="senarai">${t.item.map(x => { const id = `${t.k}.${x.t}`; return `<li><button class="tik" role="checkbox" aria-checked="${!!k[id]}" aria-label="Sudah pandai: ${h(x.t)}" data-a="bhIsyarat" data-v="${h(id)}"></button><a class="isi" href="${h(x.url)}" target="_blank" rel="noopener noreferrer"><b>${h(x.t)}</b></a><span aria-hidden="true">›</span></li>`; }).join('')}</ul></details>`).join('')}
      <p class="redup" style="margin-top:12px">Video perlukan internet. Sumber: <a href="https://bimsignbank.org" target="_blank" rel="noopener noreferrer">BIM Sign Bank</a>.</p>`);
    const e = $('#bhEja'); if (e) { e.oninput = () => { cari = e.value; eja(); }; eja(); }
    document.querySelectorAll('.kumpbim').forEach(d => d.ontoggle = () => { if (d.open) buka1 = d.dataset.k; else if (buka1 === d.dataset.k) buka1 = ''; });
  }
  let buka1 = 'abjad';
  const eja = () => isi('bhEjaan', `<div class="baris balut" style="margin-top:8px">${[...cari].map(c => B.isyaratHuruf(c)).filter(Boolean).map(x => `<a class="btn kecil" href="${h(x.url)}" target="_blank" rel="noopener noreferrer" aria-label="Isyarat huruf ${x.t}">${x.t}</a>`).join('')}</div>`);

  const segar = () => { lukisMenu(); lukisBahasa(); if ($('#bht')) lukisTajuk(); if ($('#bhi')) lukisBim(); };
  const tamat = () => { window.speechSynthesis?.cancel(); segar(); };
  Object.assign(aksi, {
    bhBuka: () => { helai('Belajar bahasa', '<div id="bhm"></div>'); lukisMenu(); },
    bhBahasa: v => { b = v; helai(`Bahasa ${nama()}`, '<div id="bhb"></div>', { bilaTutup: tamat }); lukisBahasa(); },
    bhTahap: async v => { await ubahT('bhTahap', v); buka1 = v === 'l' ? 'rasa' : 'abjad'; lukisBahasa(); if ($('#bhi')) lukisBim(); },
    bhTajuk: v => { tj = v; helai(B.cariTajuk(v, b).nama, '<div id="bht"></div>', { bilaTutup: tamat }); lukisTajuk(); },
    bhSebut: (v, d) => { const k = B.kad(v, b); sebut(k.sebut || k.t, d?.lambat); },
    bhMula: v => { mula(v); helai(`${nama()} 5 minit`, '<div id="bhs"></div>', { bilaTutup: tamat }); lukisSesi(); },
    bhBantu: () => bantuSuara(B.kad(`${B.tajuk('a')[0].k}.0`, b).t), bhCuba: () => sebut(teksCuba, false, true),
    bhLagi: () => { mula(q.pilihTajuk); lukisSesi(); atas('bhs'); },
    bhTerus: () => { window.speechSynthesis?.cancel(); q.i++; sediakan(); lukisSesi(); atas('bhs'); },
    bhJawab: async v => {
      const x = q.senarai[q.i]; if (q.pilih || !x) return; q.pilih = v; const ok = v === x.id; q.uji++;
      // Percubaan semula dalam sesi sama tidak menaikkan aras.
      if (ok) q.betul++; else { q.salah.add(x.id); q.senarai.push({ id: x.id, semula: true }); }
      if (!x.semula) await B.jawab(saya(), b, x.id, ok);
      lukisSesi();
    },
    bhBim: () => { helai('Bahasa isyarat (BIM)', '<div id="bhi"></div>', { bilaTutup: tamat }); lukisBim(); },
    bhIsyarat: async v => { const y = $('#bhi').closest('.helai')?.scrollTop; if (await B.togolIsyarat(saya(), v)) toast('Bagus!'); lukisBim(); const e = $('#bhi').closest('.helai'); if (e) e.scrollTop = y; },
  });
  window.speechSynthesis?.addEventListener?.('voiceschanged', () => $('#bhb') && lukisBahasa());
  D.bilaBerubah(f => { if (f === 'sync' && $('#bhm') && !$('#bhs') && document.activeElement?.id !== 'bhEja') segar(); });
}
