const src='<div class="foot">Sumber: Pos SAR Bantaeng via detikSulsel, 27 Desember 2026.</div>';
const c=(l,t,s='w')=>`<div class="card ${s}"><div class="lab">${l}</div><div class="t" style="font-size:36px">${t}</div></div>`;
module.exports=[
`<div style="margin-top:112px"><span class="tag y">KISAH SULSEL</span><span class="tag o">BANTAENG</span></div>
<h1 style="font-size:140px;margin-top:34px">NAIK POHON<br>PANEN SUKUN,</h1><h1 style="font-size:140px;margin-top:10px"><b>TAK BISA<br>TURUN LAGI!</b></h1>
<p style="font-size:36px">Sampai Tim SAR harus datang menolong. Begini akhirnya.</p>
<div class="foot line"><span>Tenang, ceritanya berakhir baik.</span><strong>Geser &nbsp;→</strong></div>`,
`<h2>APA YANG <b>TERJADI?</b></h2><p>Sabtu pagi, 26 Desember 2026.</p>
${c('LOKASI','Jalan Ratulangi, Kelurahan Lembang, Kecamatan Bantaeng.','s')}${c('AWALNYA','Seorang pria memanjat pohon untuk memanen buah sukun.')}${c('LALU','Di atas pohon ia kelelahan, badannya melemah, dan tidak bisa turun.')}${src}`,
`<h2>TIM SAR <b>DATANG</b></h2><p>Menolongnya ternyata tidak mudah.</p>
${c('KENDALANYA','Beberapa ranting sudah lapuk dan bisa membahayakan korban maupun penolong.','s')}${c('CARANYA','Ia diturunkan dengan tali.')}${c('LAMANYA','Sekitar 30 menit.')}${src}`,
`<h2>AKHIRNYA <b>SELAMAT!</b></h2><p>Ia sampai di bawah dalam kondisi sehat.</p>
${c('KONDISI','Sehat dan selamat.','s')}${c('SETELAH ITU','Tim SAR menawarkan pemeriksaan di rumah sakit, tetapi ia memilih tidak ke sana.')}${src}`,
`<h1 style="font-size:132px;margin-top:62px"><b>MAU PANEN?<br>JANGAN NEKAT.</b></h1><p style="font-size:36px">Buahnya bisa menunggu, keselamatan tidak.</p>
<div class="tips"><div class="lab">TIPS DARI SULSEL BANGKIT</div>${['Jangan memanjat sendirian','Cek ranting, hindari yang lapuk','Turun sebelum lelah','Pakai galah kalau bisa'].map(t=>`<div class="tip"><i>✓</i>${t}</div>`).join('')}</div>
<div class="foot line"><span><strong style="font-size:30px">Tim sukun goreng atau sukun rebus?</strong><br>Tulis di komentar.</span></div>`];
