const src='<div class="foot">Sumber: detikSulsel, 26 Desember 2026.</div>';
const row=(n,t,c='w')=>`<div class="card ${c}"><div class="row"><div class="big">${n}</div><div class="t" style="font-size:35px">${t}</div></div></div>`;
module.exports=[
`<div style="margin-top:112px"><span class="tag y">PSM MAKASSAR</span><span class="tag o">SUPER LEAGUE</span></div>
<h1 style="font-size:150px;margin-top:34px"><b>KEPALA<br>DIPERBAN,</b></h1><h1 style="font-size:118px;margin-top:10px">TETAP CETAK GOL<br>KEMENANGAN!</h1>
<p style="font-size:36px">Bek PSM Nenad Lalic jadi penentu saat Juku Eja menang 2-1 di kandang Persijap Jepara.</p>
<div class="foot line"><span>Sabtu, 26 Desember 2026.</span><strong>Geser &nbsp;→</strong></div>`,
`<h2>JALANNYA <b>GOL</b></h2><p>Persijap 1-2 PSM, Stadion Gelora Bumi Kartini, Jepara.</p>
${row("36'",'Fahrul Aditia menyundul umpan Luka Bulatovic. PSM unggul 1-0.')}${row("40'",'Persijap menyamakan skor jadi 1-1.')}${row("78'",'Nenad Lalic menyundul sepak pojok Sergio Aguero. PSM menang 2-1!','s')}${src}`,
`<h2>MOMEN <b>NENAD LALIC</b></h2><p>Dari luka di wajah sampai gol penentu.</p>
<div class="card w"><div class="lab">1. LUKA SAAT DUEL</div><div class="t" style="font-size:35px">Wajah bek asal Serbia ini terluka setelah berduel dengan pemain Persijap, Vasko Kalezic.</div></div>
<div class="card w"><div class="lab">2. LANJUT MAIN</div><div class="t" style="font-size:35px">Lalic tetap bermain dengan kepala terlilit perban.</div></div>
<div class="card s"><div class="lab">3. GOL PENENTU</div><div class="t" style="font-size:35px">Menit ke-78, ia melompat bebas menyambut sepak pojok dan menyundul bola ke gawang.</div></div>${src}`,
`<h2>APA <b>HASILNYA?</b></h2><p>Posisi PSM setelah laga pekan ke-17.</p>
${row('10','Posisi PSM di klasemen sementara, naik setelah kemenangan ini','s')}${row('22','Poin yang sudah dikumpulkan Juku Eja')}
<div class="card w"><div class="t" style="font-size:33px">Klasemen bisa berubah mengikuti hasil laga tim lain.</div></div>${src}`,
`<h1 style="font-size:150px;margin-top:62px"><b>EWAKO,<br>PSM!</b></h1><p style="font-size:36px">Kemenangan tandang yang diraih dengan kerja keras.</p>
<div class="tips"><div class="lab">SEKARANG GILIRANMU</div>${['Siapa pemain terbaik PSM di laga ini?','PSM finis di posisi berapa musim ini?','Bagikan ke sesama pendukung Juku Eja'].map(t=>`<div class="tip"><i>✓</i>${t}</div>`).join('')}</div>
<div class="foot line"><span><strong style="font-size:30px">Siapa pemain terbaik pilihanmu?</strong><br>Tulis di komentar.</span></div>`];
