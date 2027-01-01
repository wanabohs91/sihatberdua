// Cadangan resepi daripada Gemini. Key disimpan di Apps Script. Setiap cadangan disemak halal dan alahan, dan hanya disimpan jika pengguna tekan Simpan.
import * as D from './data.js';
import * as K from './kira.js';
import * as M from './makan.js';
import * as P from './rancang.js';
import { BAHAN } from './bahan.js';

const { iso, no, tarikhPapar } = K;
const teks = { type: 'string' }, bil = { type: 'number' };
export const SKEMA = { type: 'object', required: ['resepi'], properties: { resepi: { type: 'array', items: { type: 'object', required: ['nama', 'kat', 'protein', 'cara', 'minit', 'orang', 'bahan', 'langkah', 'kal', 'prot'],
  properties: { nama: teks, kat: { type: 'string', enum: Object.keys(M.KATEGORI) }, protein: { type: 'string', enum: Object.keys(M.PROTEIN) }, cara: { type: 'string', enum: Object.keys(M.CARA) }, minit: bil, orang: bil, kal: bil, prot: bil,
    bahan: { type: 'array', items: { type: 'object', required: ['nama', 'jumlah', 'unit'], properties: { nama: teks, jumlah: bil, unit: teks } } }, langkah: { type: 'array', items: teks } } } } } };
const HIDANG = { S: 'sarapan', T: 'makan tengah hari', P: 'snek petang', M: 'makan malam' };

/** Arahan kepada Gemini. Tiada nama, berat atau rekod kesihatan. */
export function arahan({ k, kal, orang, alahan, bahan, nota, minit, puasa }) {
  return `Cadangkan 3 resepi berbeza untuk ${puasa && k === 'S' ? 'sahur' : puasa && k === 'M' ? 'berbuka puasa' : HIDANG[k]} bagi ${orang} orang di Malaysia.
Bahasa Melayu ringkas. Masakan rumah yang sihat, bahan mudah didapati di pasar atau kedai runcit Malaysia.
WAJIB halal: tiada babi, lard, gelatin bukan halal, atau alkohol (termasuk wain masak, mirin dan sake).
${alahan ? `ALAHAN, jangan guna langsung bahan ini atau hasilannya: ${alahan}.\n` : ''}Sekitar ${kal} kcal seorang. Masa menyediakan dan memasak paling lama ${minit} minit.
${bahan ? `Guna bahan yang ada ini sebanyak mungkin: ${bahan}.\n` : ''}${nota ? `Kehendak pengguna: ${nota}.\n` : ''}Format: kal ialah kcal seorang, prot ialah gram protein seorang. jumlah ialah angka untuk ${orang} orang. unit: g, ml, biji, ulas, batang, helai, keping, cawan, sb (sudu besar) atau sk (sudu kecil).
Jika bahan ada dalam senarai ini, guna nama yang sama tepat: ${Object.keys(BAHAN).join(', ')}.
langkah: 10 hingga 15 ayat ringkas tetapi terperinci: cara basuh dan potong, tahap api, masa, tanda sudah masak, cara hidang dan cara simpan. Jangan beri nasihat perubatan atau dos.`;
}

/** Tukar jawapan kepada resepi yang sudah disemak. Pulangkan { baik:[{x, r}], tolak:[{nama, sebab}] }. */
export function baca(jawapan, k, alahan) {
  let j;
  try { j = JSON.parse(String(jawapan).replace(/^\s*```(?:json)?|```\s*$/g, '')); } catch { throw new Error('Jawapan AI tidak lengkap. Cuba lagi.'); }
  const baik = [], tolak = [];
  for (const a of (Array.isArray(j?.resepi) ? j.resepi : []).slice(0, 5)) {
    const nama = String(a?.nama || '').trim().slice(0, 80), bersih = v => String(v ?? '').replace(/[\n;]+/g, ' ').trim();
    const x = { jenis: 'resepi', nama, kat: k === 'S' ? 'sarapan' : k === 'P' && a.kat !== 'minuman' ? 'snek' : String(a?.kat), protein: String(a?.protein), waktu: k === 'S' || k === 'P' ? k : 'TM', cara: String(a?.cara), minit: Math.round(+a?.minit) || 30, orang: Math.round(+a?.orang) || 2, sukar: 1,
      bahan: (Array.isArray(a?.bahan) ? a.bahan : []).slice(0, 30).map(b => `${bersih(b?.nama)} ${+b?.jumlah > 0 ? Math.round(b.jumlah * 100) / 100 : 1} ${bersih(b?.unit)}`.trim()).join('\n'),
      langkah: (Array.isArray(a?.langkah) ? a.langkah : []).slice(0, 20).map(bersih).filter(Boolean).join('\n'), kal: Math.min(3000, Math.max(0, Math.round(+a?.kal) || 0)), prot: Math.min(200, Math.max(0, Math.round(+a?.prot) || 0)), ai: true };
    const { r, sebab } = M.resepiLuar(x, 'ai');
    if (sebab) tolak.push({ nama: nama || 'Tanpa nama', sebab });
    else if (M.kenaAlahan(r, alahan)) tolak.push({ nama, sebab: 'Mungkin mengandungi bahan alahan.' });
    else baik.push({ x, r });
  }
  if (!baik.length && !tolak.length) throw new Error('AI tidak memberi resepi. Cuba lagi.');
  return { baik, tolak };
}

export function pasang(alat, mkn) {
  const { aksi, borang, helai, h, saya, medan, pilihan, toast, $, lukis } = alat;
  let hasil = null;
  const kad = (c, i) => { const { r, siap } = c; return `<div class="kad"><h3>${h(r.nama)}</h3><p class="redup">${r.minit} minit, sekitar ${no(r.kal)} kcal dan ${no(r.prot)} g protein seorang</p>
    ${r.semak.length ? `<p class="amaran">Semak logo halal: ${h(r.semak.join(', '))}</p>` : ''}
    <details class="jadual"><summary>Bahan (${r.bahan.length}) untuk ${r.orang} orang</summary><ul class="idea">${r.bahan.map(b => `<li>${h(M.bahanTeks(b))}</li>`).join('')}</ul></details>
    <details class="jadual"><summary>Langkah</summary><ol class="idea">${r.langkah.map(l => `<li>${h(l)}</li>`).join('')}</ol></details>
    ${siap ? `<p style="margin-top:10px"><b>${siap}</b></p>` : `<div class="baris balut" style="margin-top:12px"><button class="btn biru kecil" data-a="aiMenu" data-v="${i}">Simpan dan masuk menu</button><button class="btn kecil" data-a="aiSimpan" data-v="${i}">Simpan resepi sahaja</button></div>`}</div>`; };
  function papar() {
    const { t, k, baik, tolak } = hasil, slot = P.slotHari(t).find(x => x[0] === k)[1].toLowerCase();
    mkn.isi('aih', `<p>Untuk ${tarikhPapar(t, { weekday: 'long', day: 'numeric', month: 'short' })}, ${slot}. Semak dahulu. Tiada apa disimpan sehingga anda tekan Simpan.</p><div style="height:12px"></div>${baik.map(kad).join('')}
      ${tolak.map(x => `<p class="redup">Ditolak: ${h(x.nama)}. ${h(x.sebab)}</p>`).join('')}<p class="redup">AI boleh silap. Semak bahan, alahan dan logo halal sendiri sebelum masak.</p>`);
  }
  async function simpan(i, menu) {
    const c = hasil.baik[+i];
    if (c.siap) return;
    c.siap = 'Menyimpan…';
    try {
      const r = await D.simpan({ jenis: 'RESEPI', pemilik: 'berdua', data: c.x });
      if (menu) await P.tambahMenu(hasil.t, hasil.k, r.id);
      c.siap = menu ? 'Disimpan dan masuk menu' : 'Disimpan dalam resepi';
    } catch (e) { c.siap = ''; throw e; }
    papar(); aksi.rcSegar?.(); lukis(); toast('Disimpan');
  }
  const belum = `<h2 style="margin-top:0">Hidupkan menu AI</h2><p>Menu AI belum dihidupkan. Pemilik Apps Script perlu buat sekali sahaja:</p><ol class="idea" style="margin:12px 0"><li>Buka <b>aistudio.google.com/apikey</b> dengan Gmail peribadi dan tekan Create API key.</li><li>Buka projek Apps Script, Project Settings, Script Properties.</li><li>Tambah property <b>GEMINI_KEY</b> dan tampal key itu.</li><li>Di Editor, pilih fungsi <b>semakAI</b> dan tekan Run. Benarkan akses.</li></ol><p class="redup">Jangan kongsi key atau letak di GitHub.</p>`;

  Object.assign(aksi, {
    aiBuka: () => {
      if (D.meta.sesi.lokal) return helai('Cadangan AI', '<p>Menu AI perlukan sambungan Google. Sambung dahulu di Tetapan.</p>');
      const t = iso(), slot = P.slotHari(t), jam = new Date().getHours(), puasa = slot.length === 3, kini = puasa ? 'M' : jam < 9 ? 'S' : jam < 14 ? 'T' : 'M', a = P.alahanMenu();
      helai('Cadangan AI', `<form data-f="ai"><div class="dua">${medan('Tarikh', 'tarikh', t, `type="date" min="${t}" required`)}${pilihan('Waktu', 'k', puasa ? slot : [['S', 'Sarapan'], ['T', 'Tengah hari'], ['P', 'Snek'], ['M', 'Malam']], kini)}</div>
        ${medan('Bahan yang ada (jika mahu)', 'bahan', '', 'maxlength="300" placeholder="Contoh: ayam, brokoli, telur"')}${medan('Kehendak lain (jika mahu)', 'nota', '', 'maxlength="200" placeholder="Contoh: berkuah, tak pedas"')}${pilihan('Masa memasak', 'minit', [[15, '15 minit'], [30, '30 minit'], [45, '45 minit'], [60, '1 jam']], 30)}
        <p class="redup" style="margin-bottom:12px">Alahan diambil kira: ${h(a || 'tiada direkod')}. Yang dihantar kepada Google Gemini: waktu makan, sasaran kalori, alahan dan apa yang anda tulis di sini. Nama tidak dihantar. Dalam versi percuma, Google boleh guna teks itu untuk memperbaiki produknya.</p><p class="ralat"></p><button class="btn utama penuh">Minta cadangan</button></form>`);
    },
    aiSimpan: v => simpan(v, false), aiMenu: v => simpan(v, true)
  });
  Object.assign(borang, {
    async ai(d, f) {
      const slot = P.slotHari(d.tarikh), b = $('button:not([type=button])', f);
      if (!slot.some(x => x[0] === d.k)) throw new Error('Waktu ini tiada pada bulan Ramadan. Pilih waktu lain.');
      const puasa = slot.length === 3, alahan = P.alahanMenu(), kal = Math.round(P.sasaranSlot(d.tarikh, d.k, saya()) / 50) * 50, siapa = saya();
      const mula = Date.now(), tulis = () => { b.textContent = `AI sedang berfikir… ${Math.round((Date.now() - mula) / 1000)} saat`; }, detik = setInterval(tulis, 1000);
      tulis();
      let j, had;
      try { j = await Promise.race([new Promise((_, gagal) => { had = setTimeout(() => gagal(new Error('AI terlalu lama menjawab. Cuba lagi sebentar.')), 80000); }), D.panggil('ai', { token: D.meta.sesi.token, arahan: arahan({ k: d.k, kal, orang: P.orang(), alahan, bahan: d.bahan.trim(), nota: d.nota.trim(), minit: +d.minit, puasa }), skema: SKEMA })]); }
      catch (e) {
        if (e.kod === 'AI' || /tidak dikenali/.test(e.message)) return void helai('Cadangan AI', belum);
        throw e;
      } finally { clearInterval(detik); clearTimeout(had); b.textContent = 'Minta cadangan'; }
      if (saya() !== siapa || !f.isConnected) return;
      hasil = { t: d.tarikh, k: d.k, ...baca(j.teks, d.k, alahan) };
      helai('Semak cadangan', '<div id="aih"></div>'); papar();
    }
  });
}
