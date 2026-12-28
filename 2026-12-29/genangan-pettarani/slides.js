const src='<div class="foot">Sumber: Dinas PU Makassar via detikSulsel, 28 Desember 2026.</div>';
const c=(l,t,s='w')=>`<div class="card ${s}"><div class="lab">${l}</div><div class="t" style="font-size:35px">${t}</div></div>`;
module.exports=[
`<div style="margin-top:112px"><span class="tag y">INFO MAKASSAR</span><span class="tag o">AP PETTARANI</span></div>
<h1 style="font-size:128px;margin-top:34px">PETTARANI<br>TERGENANG LAGI</h1><h1 style="font-size:128px;margin-top:10px"><b>APA ISI<br>SELOKANNYA?</b></h1>
<p style="font-size:36px">Petugas turun saat hujan deras Minggu malam, 27 Desember. Ini yang mereka temukan.</p>
<div class="foot line"><span>Bukan cuma soal hujan.</span><strong>Geser &nbsp;→</strong></div>`,
`<h2>JAWABANNYA: <b>SAMPAH</b></h2><p>Menurut Dinas PU, tiga hal ini membuat air meluap ke jalan.</p>
${c('1. SAMPAH DI SELOKAN','Banyak sampah menyumbat saluran, sehingga air sulit mengalir.','s')}${c('2. HUJAN DERAS','Intensitas hujan sedang tinggi.')}${c('3. AIR PASANG','Terjadi bersamaan, jadi air dari saluran tidak mengalir optimal.')}${src}`,
`<h2>DI MANA <b>SAJA?</b></h2><p>Ruas yang disebut dalam laporan 27 dan 28 Desember.</p>
<div class="card s"><div class="lab">TERGENANG</div><div class="chips">${['AP Pettarani','Yusuf Dg Ngawing','Depan Kantor Gubernur'].map(x=>`<span class="s">${x}</span>`).join('')}</div></div>
<div class="card w"><div class="lab">SALURANNYA DIBERSIHKAN</div><div class="chips">${['Urip Sumoharjo','Rajawali','Metro Tanjung Bunga','Pontiku','Monginsidi','Kompleks IDI','Perintis'].map(x=>`<span style="font-size:33px">${x}</span>`).join('')}</div></div>
<div class="card w"><div class="t" style="font-size:33px">Senin siang, 28 Desember, genangan di Pettarani dan Yusuf Dg Ngawing setinggi betis orang dewasa dan bikin macet.</div></div><div class="foot">Sumber: Dinas PU Makassar dan pantauan detikSulsel, 28 Desember 2026.</div>`,
`<h2>APA YANG <b>DILAKUKAN?</b></h2><p>Penanganan Dinas PU Kota Makassar.</p>
${c('SISIR TITIK RAWAN','Satgas Drainase memeriksa sekitar tujuh titik rawan genangan.','s')}${c('POMPA AIR','Dioperasikan di Pintu Air Urip dan Pintu Air Landak.')}${c('KANAL HAMPIR MELUAP','Dinas PU berkoordinasi dengan Balai Besar Wilayah Sungai.')}${src}`,
`<h1 style="font-size:128px;margin-top:62px"><b>SELOKAN BUKAN<br>TEMPAT SAMPAH.</b></h1><p style="font-size:36px">Petugas membersihkan salurannya, kita bantu dengan tidak membuang sampah ke selokan.</p>
<div class="tips"><div class="lab">MULAI DARI DEPAN RUMAH</div>${['Jangan buang sampah ke selokan','Cek dan bersihkan saluran di depan rumah','Pelan dan hati-hati saat lewat genangan','Bagikan ke grup RT atau keluarga'].map(t=>`<div class="tip"><i>✓</i>${t}</div>`).join('')}</div>
<div class="foot line"><span><strong style="font-size:30px">Jalan mana yang paling sering tergenang?</strong><br>Tulis di komentar.</span></div>`];
