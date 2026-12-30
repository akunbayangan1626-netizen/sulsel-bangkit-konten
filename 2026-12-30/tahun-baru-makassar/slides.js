const src='<div class="foot">Sumber: Pemkot dan Polrestabes Makassar via Kompas.com & detikSulsel, 18–30/12/2026.</div>';
const c=(l,t,s='w')=>`<div class="card ${s}"><div class="lab">${l}</div><div class="t" style="font-size:35px">${t}</div></div>`;
module.exports=[
`<div style="margin-top:112px"><span class="tag y">INFO MAKASSAR</span><span class="tag o">31 DESEMBER 2026</span></div>
<h1 style="font-size:132px;margin-top:34px">MALAM TAHUN<br>BARU KE LOSARI?</h1><h1 style="font-size:132px;margin-top:10px"><b>CEK DULU<br>ATURANNYA!</b></h1>
<p style="font-size:36px">Ada yang dilarang, ada jalan yang ditutup, dan ada yang tetap boleh.</p>
<div class="foot line"><span>Simpan sebelum keluar rumah.</span><strong>Geser &nbsp;→</strong></div>`,
`<h2>YANG <b>DILARANG</b></h2><p>Disampaikan Pemkot Makassar untuk malam pergantian tahun.</p>
<div class="card s"><div class="lab">JANGAN DILAKUKAN</div><div class="chips">${['Petasan','Kembang api','Terompet','Konvoi kendaraan'].map(x=>`<span class="s">${x}</span>`).join('')}</div></div>
${c('ALASANNYA','Di sekitar Pantai Losari ada rumah sakit. Suara bising mengganggu pasien, bayi, dan warga yang beristirahat.')}${c('RAZIA PETASAN','Polisi menyatakan razia berjalan terus sampai malam tahun baru.')}${src}`,
`<h2>LOSARI: <b>BOLEH KE SANA?</b></h2><p>Boleh, asal jalan kaki. Tapi jangan berharap ada pesta.</p>
${c('BOLEH','Warga dipersilakan berjalan kaki di Pantai Losari.','s')}${c('TIDAK ADA','Acara atau izin keramaian di sepanjang Anjungan Pantai Losari.')}${c('DIJAGA','Ada patroli bersepeda dan patroli jalan kaki.')}${src}`,
`<h2>JALAN <b>DITUTUP</b></h2><p>Rekayasa lalu lintas Satlantas untuk malam tahun baru.</p>
${c('FLYOVER, PUKUL 21.00–00.00','Ditutup total dari timur dan barat. Kendaraan lewat bawah flyover.','s')}${c('SEKITAR LOSARI DAN CPI','Ditutup total: Jl. Penghibur, Pasar Ikan, Somba Opu. Akses ke barat ditutup: Jl. Jend. Sudirman, Botolempangan, Lamadukelleng, sebagian Sultan Hasanuddin.')}${c('ARAH DIBALIK','Jl. Haji Bau: barat ke timur. Jl. Lamadukelleng: selatan ke utara.')}${src}`,
`<h1 style="font-size:128px;margin-top:62px"><b>RAYAKAN<br>DENGAN AMAN.</b></h1><p style="font-size:36px">Makan malam bersama keluarga di rumah juga seru.</p>
<div class="tips"><div class="lab">SEBELUM KELUAR RUMAH</div>${['Hindari flyover pukul 21.00–00.00','Berangkat lebih awal','Siapkan jas hujan atau payung','Bagikan ke teman dan keluarga'].map(t=>`<div class="tip"><i>✓</i>${t}</div>`).join('')}</div>
<div class="foot line"><span><strong style="font-size:30px">Malam tahun baru di rumah atau keluar?</strong><br>Tulis di komentar.</span></div>`];
