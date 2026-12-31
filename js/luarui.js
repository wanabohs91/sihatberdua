// Paparan makan luar, pesanan di kedai dan kiraan hutang.
import * as D from './data.js';
import * as K from './kira.js';
import * as P from './rancang.js';
import * as L from './luar.js';

const { iso, tarikhPapar } = K, rm = x => `RM${(+x).toLocaleString('en-MY', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`, bulanPapar = (b, x = { month: 'long', year: 'numeric' }) => tarikhPapar(b + '-01', x);
export function pasang(alat) {
  const { aksi, borang, helai, h, saya, nama, cip, medan, nombor, pilihan, toast, $, lukis } = alat;
  const papan = { lul: lukisLuar, lup: lukisPesan, luh: lukisHutang, lus: lukisSatu }, segar = () => { for (const [id, f] of Object.entries(papan)) if ($('#' + id)) f(); }, isi = (id, x) => { const e = $('#' + id); if (e) e.innerHTML = x; };
  const siap = t => { aksi.tutup(); segar(); lukis(); toast(t || 'Disimpan'); }, orang = s => s === 'berdua' ? 'Berdua' : nama(s), hari = `type="date" max="${iso()}" required`;
  let bulan = '';

  function lukisLuar() {
    const k = L.kiraLuar(bulan), r = L.rekodLuar(bulan), b = k.n - k.lepas;
    isi('lul', `<div class="baris jarak"><button class="btn kecil" data-a="luBulan" data-v="-1" aria-label="Bulan sebelum">‹</button><b>${bulanPapar(bulan)}</b><button class="btn kecil" data-a="luBulan" data-v="1" aria-label="Bulan seterusnya" ${bulan >= iso().slice(0, 7) ? 'disabled' : ''}>›</button></div>
      <div class="kad" style="margin-top:12px"><p><b style="font-size:1.6rem">${k.n} kali</b>${k.had ? ` daripada had ${k.had}` : ''}</p>${k.had ? `<div class="takat"><i class="${k.baki < 0 ? 'lebih' : ''}" style="width:${Math.min(100, k.n / k.had * 100)}%"></i></div><p class="redup">${k.baki < 0 ? `Lebih ${-k.baki} kali daripada had` : `${k.baki} kali lagi`}</p>` : ''}<p>${rm(k.rm)} dibelanjakan</p><p class="redup">${b ? `${Math.abs(b)} kali ${b > 0 ? 'lebih' : 'kurang'} daripada jumlah ${bulanPapar(L.alihBulan(bulan, -1), { month: 'long' })}` : 'Sama dengan bulan sebelumnya'}</p>${k.cara.length ? `<p class="redup">${k.cara.map(([t, n]) => `${t} ${n}`).join(', ')}</p>` : ''}</div>
      <button class="btn utama penuh" data-a="luBaru">Rekod makan luar</button><button class="btn penuh" style="margin-top:10px" data-a="luHad">${k.had ? 'Ubah had sebulan' : 'Tetapkan had sebulan'}</button>
      <h2>Rekod</h2><ul class="senarai">${r.map(x => `<li><button class="isi" data-a="luBaru" data-v="${x.id}"><b>${h(x.data.kedai)}</b><small>${tarikhPapar(x.tarikh)}${x.data.cara ? `. ${L.CARA[x.data.cara]}` : ''}</small></button>${x.data.rm ? `<b>${rm(x.data.rm)}</b>` : ''}</li>`).join('') || '<li class="kosong">Belum ada rekod bulan ini.</li>'}</ul><p class="redup" style="margin-top:12px">Jumlah ini turut masuk dalam Bajet dan resit.</p>`);
  }
  function lukisPesan() {
    const s = L.ikutKedai();
    isi('lup', `<button class="btn utama penuh" data-a="luPesanBaru">Tambah pesanan</button>${s.map(x => `<div class="kad" style="margin-top:12px"><h3>${h(x.kedai)}</h3><ul class="senarai">${x.r.map(r => `<li><button class="isi" data-a="luPesanBaru" data-v="${r.id}"><b>${h(nama(r.data.s))}</b><small>${h(r.data.pesan)}</small></button></li>`).join('')}</ul><div class="baris" style="margin-top:10px"><button class="btn kecil" data-a="luSalin" data-v="${x.r[0].id}">Salin pesanan</button><button class="btn kecil" data-a="luBaru" data-k="${h(x.kedai)}">Rekod beli hari ini</button></div></div>`).join('') || '<p class="kosong">Contoh: Restoran Ali, mi goreng kurang minyak, teh o ais tanpa gula.</p>'}`);
  }
  const baris = x => `<li><button class="isi" data-a="luHutangLihat" data-v="${x.r.id}"><b>${h(x.d.nama)}</b><small>${orang(x.d.s)}. ${x.siap ? 'Selesai' : x.lewat ? `Lepas tarikh ${tarikhPapar(x.d.akhir)}` : x.ramal ? `Kira-kira ${x.ramal.bulan} bulan lagi` : `Dibayar ${rm(x.sudah)}`}</small><div class="takat"><i style="width:${x.sudah / x.d.jumlah * 100}%"></i></div></button><b>${x.siap ? '✓' : rm(x.baki)}</b></li>`;
  function lukisHutang() {
    const s = L.hutang(), a = L.jumlahHutang('bayar'), t = L.jumlahHutang('terima'), bah = (tajuk, y, kosong) => y.length || kosong ? `<h2>${tajuk}</h2><ul class="senarai">${y.map(baris).join('') || `<li class="kosong">${kosong}</li>`}</ul>` : '';
    isi('luh', `<div class="angka" style="grid-template-columns:1fr 1fr"><div><b>${rm(a.baki)}</b><span>perlu dibayar</span></div><div><b>${rm(t.baki)}</b><span>akan diterima</span></div></div>${a.bulanan ? `<p style="margin:10px 0">Bayaran bulanan: <b>${rm(a.bulanan)}</b></p>` : ''}
      <button class="btn utama penuh" style="margin-top:10px" data-a="luHutangBaru">Tambah hutang</button>${bah(L.ARAH.bayar, s.filter(x => !x.siap && x.d.arah === 'bayar'), 'Tiada hutang direkod.')}${bah(L.ARAH.terima, s.filter(x => !x.siap && x.d.arah === 'terima'))}${bah('Selesai', s.filter(x => x.siap))}
      <p class="redup" style="margin-top:12px">Senarai ini boleh dilihat oleh kedua-dua awak. Untuk pinjaman bank, isi jumlah baki termasuk faedah atau untung daripada penyata.</p>`);
  }
  const kalau = (baki, n) => { const x = L.ramal(baki, n); return x ? `Selesai dalam <b>${x.bulan} bulan</b>, kira-kira ${bulanPapar(x.siap)}.${x.bulan > 1 && x.akhir < n ? ` Bayaran terakhir ${rm(x.akhir)}.` : ''}` : 'Isi jumlah untuk lihat bila selesai.'; };
  function lukisSatu() {
    const e = $('#lus'), r = D.rekod.get(e.dataset.id); if (!r || r.padam) { e.innerHTML = '<p class="kosong">Rekod ini sudah dipadam.</p>'; return; }
    const x = L.kiraHutang(r), d = x.d;
    e.innerHTML = `<p class="redup">${L.ARAH[d.arah]}. ${orang(d.s)}. Sejak ${tarikhPapar(r.tarikh, { day: 'numeric', month: 'short', year: 'numeric' })}</p><div class="kad"><p><b style="font-size:1.6rem">${x.siap ? 'Selesai' : rm(x.baki)}</b>${x.siap ? '' : ' baki'}</p><div class="takat"><i style="width:${x.sudah / d.jumlah * 100}%"></i></div><p class="redup">${rm(x.sudah)} daripada ${rm(d.jumlah)} sudah dibayar</p>${x.bulanIni ? `<p>Bulan ini: ${rm(x.bulanIni)}</p>` : ''}${d.akhir ? `<p class="${x.lewat ? '' : 'redup'}">${x.lewat ? 'Sudah lepas tarikh akhir' : 'Tarikh akhir'}: ${tarikhPapar(d.akhir, { day: 'numeric', month: 'short', year: 'numeric' })}</p>` : ''}${d.nota ? `<p>${h(d.nota)}</p>` : ''}</div>
      ${x.siap ? '' : `<form data-f="luBayar" data-id="${r.id}"><div class="dua">${nombor('Bayaran (RM)', 'rm', Math.min(x.baki, d.bulanan || 0) || '', `min="0.01" max="${x.baki}" step="0.01" required`)}${medan('Tarikh', 'tarikh', iso(), hari)}</div><p class="ralat"></p><button class="btn utama penuh">Rekod bayaran</button></form><div class="kad" style="margin-top:14px"><h3>Bila habis?</h3>${nombor('Kalau bayar sebulan (RM)', 'kalau', d.bulanan || '', `min="1" step="any" data-c="luKalau" data-b="${x.baki}"`)}<p id="luk">${kalau(x.baki, d.bulanan)}</p></div>`}
      <h2>Bayaran</h2><ul class="senarai">${x.b.map(b => `<li><div class="isi"><b>${rm(b.data.rm)}</b><small>${tarikhPapar(b.tarikh, { day: 'numeric', month: 'short', year: 'numeric' })}</small></div><button class="ikonbtn" data-a="luBayarPadam" data-v="${b.id}" aria-label="Padam bayaran">✕</button></li>`).join('') || '<li class="kosong">Belum ada bayaran.</li>'}</ul>
      <div class="baris" style="margin-top:14px"><button class="btn penuh" data-a="luHutangBaru" data-v="${r.id}">Ubah</button><button class="btn penuh bahaya" data-a="luHutangPadam" data-v="${r.id}">Padam</button></div>`;
  }

  Object.assign(aksi, {
    luLuar: () => { bulan = iso().slice(0, 7); helai('Makan luar', '<div id="lul"></div>'); lukisLuar(); }, luBulan: v => { bulan = L.alihBulan(bulan, +v); lukisLuar(); },
    luBaru(v, d) { const r = v && D.rekod.get(v), x = r?.data || {}; helai(r ? 'Ubah rekod' : 'Rekod makan luar', `<form data-f="luLuar" data-id="${v || ''}">${medan('Kedai atau makanan', 'kedai', x.kedai || d?.k, 'required maxlength="60"')}${pilihan('Cara', 'cara', Object.entries(L.CARA), x.cara || 'bungkus')}<div class="dua">${nombor('Jumlah (RM, jika tahu)', 'rm', x.rm || '', 'min="0" max="100000" step="0.01"')}${medan('Tarikh', 'tarikh', r?.tarikh || iso(), hari)}</div><p class="ralat"></p><button class="btn utama penuh">Simpan</button></form>${r ? `<button class="teksbtn bahaya" data-a="luPadam" data-v="${v}">Padam</button>` : ''}`); },
    async luPadam(v) { if (!confirm('Padam rekod ini?')) return; await D.padam(v); siap('Dipadam'); },
    luHad: () => helai('Had makan luar', `<form data-f="luHad">${nombor('Paling banyak berapa kali sebulan?', 'n', P.tetapan().luarHad || '', 'min="0" max="100" step="1"')}<p class="redup" style="margin-bottom:12px">Kosongkan jika tidak mahu had.</p><button class="btn utama penuh">Simpan</button></form>`),
    luPesan: () => { helai('Pesanan di kedai', '<div id="lup"></div>'); lukisPesan(); },
    luPesanBaru(v) { const x = v ? D.rekod.get(v).data : {}; helai(v ? 'Ubah pesanan' : 'Tambah pesanan', `<form data-f="luPesan" data-id="${v || ''}">${medan('Kedai', 'kedai', x.kedai, 'required maxlength="60" list="lukedai"')}<datalist id="lukedai">${L.ikutKedai().map(k => `<option value="${h(k.kedai)}">`).join('')}</datalist>${pilihan('Pesanan siapa', 's', ['a', 'b'].map(s => [s, nama(s)]), x.s || saya())}${medan('Pesanan', 'pesan', x.pesan, 'required maxlength="200" placeholder="Contoh: mi goreng kurang minyak"')}<button class="btn utama penuh">Simpan</button></form>${v ? `<button class="teksbtn bahaya" data-a="luPadam" data-v="${v}">Padam</button>` : ''}`); },
    async luSalin(v) { const k = L.ikutKedai().find(x => x.r.some(r => r.id === v)); try { await navigator.clipboard.writeText(k.r.map(r => `- ${r.data.pesan}`).join('\n')); toast('Pesanan disalin'); } catch { toast('Tidak dapat menyalin'); } },
    luHutang: () => { helai('Kiraan hutang', '<div id="luh"></div>'); lukisHutang(); }, luHutangLihat: v => { helai(D.rekod.get(v).data.nama, `<div id="lus" data-id="${v}"></div>`); lukisSatu(); },
    luHutangBaru(v) { const r = v && D.rekod.get(v), x = r?.data || {}; helai(r ? 'Ubah hutang' : 'Tambah hutang', `<form data-f="luHutang" data-id="${v || ''}">${pilihan('Jenis', 'arah', Object.entries(L.ARAH), x.arah || 'bayar')}${medan('Nama orang, bank atau barang', 'nama', x.nama, 'required maxlength="60"')}${pilihan('Hutang siapa', 's', [['a', nama('a')], ['b', nama('b')], ['berdua', 'Berdua']], x.s || saya())}<div class="dua">${nombor('Jumlah (RM)', 'jumlah', x.jumlah, 'min="0.01" max="10000000" step="0.01" required')}${nombor('Bayar sebulan (jika ada)', 'bulanan', x.bulanan || '', 'min="0" max="10000000" step="0.01"')}${medan('Tarikh mula', 'tarikh', r?.tarikh || iso(), hari)}${medan('Tarikh akhir (jika ada)', 'akhir', x.akhir, 'type="date"')}</div>${medan('Nota (jika perlu)', 'nota', x.nota, 'maxlength="150"')}<p class="redup" style="margin-bottom:12px">Jangan tulis nombor akaun atau kata laluan.</p><p class="ralat"></p><button class="btn utama penuh">Simpan</button></form>`); },
    async luBayarPadam(v) { if (!confirm('Padam bayaran ini? Baki akan naik semula.')) return; await D.padam(v); segar(); toast('Dipadam'); },
    async luHutangPadam(v) { if (!confirm('Padam hutang ini dan semua bayarannya?')) return; await L.padamHutang(v); siap('Dipadam'); }
  });
  Object.assign(borang, {
    async luLuar(d, f) { await L.simpanLuar(f.dataset.id, d); bulan = d.tarikh.slice(0, 7); siap(); },
    async luHad(d) { await P.simpanTetapan({ luarHad: Math.round(+d.n || 0) }); siap(); },
    async luPesan(d, f) { await L.simpanPesanan(f.dataset.id, d); siap(); },
    async luHutang(d, f) { await L.simpanHutang(f.dataset.id, d); siap(); },
    async luBayar(d, f) { await L.bayar(f.dataset.id, d.rm, d.tarikh); segar(); toast(L.kiraHutang(D.rekod.get(f.dataset.id)).siap ? 'Alhamdulillah, hutang selesai' : 'Bayaran direkod'); }
  });
  document.addEventListener('input', e => { if (e.target.dataset.c === 'luKalau') $('#luk').innerHTML = kalau(+e.target.dataset.b, +e.target.value); });
  D.bilaBerubah(x => { if (x !== 'sync') return; const f = document.activeElement?.closest?.('#lus'); for (const [id, g] of Object.entries(papan)) if ($('#' + id) && !(id === 'lus' && f)) g(); }); // jangan ganggu orang yang sedang menaip
  return { segar };
}
