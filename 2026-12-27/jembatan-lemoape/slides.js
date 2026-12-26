const src='<div class="foot">Sumber: detikSulsel, 25 Desember 2026.</div>';
const row=(n,t,c='w')=>`<div class="card ${c}"><div class="row"><div class="big">${n}</div><div class="t" style="font-size:34px">${t}</div></div></div>`;
module.exports=[
`<div style="margin-top:112px"><span class="tag y">KABAR BONE</span><span class="tag o">DESA LEMOAPE</span></div>
<h1 style="font-size:205px;margin-top:30px"><b>17 TAHUN</b></h1><h1 style="font-size:118px;margin-top:4px">MENUNGGU<br>JEMBATAN INI</h1>
<p style="font-size:36px">Begitu selesai diperbaiki, warganya syukuran 3 hari 3 malam.</p>
<div class="foot line"><span>Cerita dari Kabupaten Bone.</span><strong>Geser &nbsp;→</strong></div>`,
`<h2>DULU, LANTAINYA <b>KAYU</b></h2><p>Jembatan Sungai Lemoape sebelum diperbaiki.</p>
<div class="card s"><div class="lab">JEMBATAN DARURAT</div><div class="t" style="font-size:34px">Dibangun pada 2000 dengan konstruksi besi dan lantai kayu.</div></div>
<div class="card w"><div class="lab">SERING RUSAK</div><div class="t" style="font-size:34px">“...konstruksinya besi, tapi lantainya pakai kayu yang selalu ambruk.”</div><div class="t" style="margin-top:16px;color:#b4b9cf">Arsyad, Kepala Desa Lemoape</div></div>${src}`,
`<h2>PENANTIAN <b>PANJANG</b></h2><p>Dari usulan sampai peresmian.</p>
${row('2000','Jembatan darurat dibangun')}${row('2009','Kepala desa mengusulkan perbaikan sebagai prioritas')}${row('2026','Selesai diperbaiki, lalu diresmikan Bupati Bone pada Jumat, 25 Desember','s')}${src}`,
`<h2>3 HARI <b>3 MALAM</b></h2><p>Syukuran ini inisiatif warga sendiri.</p>
<div class="card s"><div class="lab">SYUKURAN WARGA</div><div class="t" style="font-size:34px">Warga berbondong-bondong membawa kue dan makanan untuk dinikmati bersama.</div></div>
<div class="card w"><div class="lab">KENAPA JEMBATAN INI PENTING?</div><div class="t" style="font-size:34px">Menghubungkan Kecamatan Palakka dan Barebbo, dan jadi jalur alternatif ke Bajoe saat kawasan kota macet.</div></div>${src}`,
`<h1 style="font-size:128px;margin-top:62px"><b>PENANTIAN<br>YANG TERBAYAR.</b></h1><p style="font-size:36px">Buat warga Lemoape, ini bukan sekadar jembatan.</p>
<div class="tips"><div class="lab">SEKARANG GILIRANMU</div>${['Sebutkan daerahmu','Jembatan atau jalan mana yang masih ditunggu?','Bagikan ke keluarga di Bone'].map(t=>`<div class="tip"><i>✓</i>${t}</div>`).join('')}</div>
<div class="foot line"><span><strong style="font-size:30px">Apa yang paling ditunggu di daerahmu?</strong><br>Tulis di komentar.</span></div>`];
