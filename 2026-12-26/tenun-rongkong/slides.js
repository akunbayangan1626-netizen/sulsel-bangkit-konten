const src='<div class="foot">Sumber: detikSulsel, 14 Desember 2026.</div>';
const row=(n,t,c='w')=>`<div class="card ${c}"><div class="row"><div class="big">${n}</div><div class="t">${t}</div></div></div>`;
module.exports=[
`<div style="margin-top:112px"><span class="tag y">BUDAYA SULSEL</span><span class="tag o">LUWU UTARA</span></div>
<h1 style="font-size:172px;margin-top:30px"><b>TENUN<br>RONGKONG</b></h1><h1 style="font-size:108px;margin-top:12px">RESMI JADI<br>WARISAN BUDAYA!</h1>
<p>Kain khas Luwu Utara ini ditetapkan Kementerian Kebudayaan sebagai Warisan Budaya Tak Benda.</p>
<div class="foot line"><span>Bangga jadi orang Sulsel.</span><strong>Geser &nbsp;→</strong></div>`,
`<h2>APA <b>ARTINYA?</b></h2><p>Sertifikat diberikan Jumat, 11 Desember 2026.</p>
<div class="card s"><div class="lab">PENGAKUAN RESMI</div><div class="t">Teknik menenun dan motif Tenun Rongkong kini punya legitimasi sebagai warisan budaya.</div></div>
<div class="card w"><div class="lab">HARAPAN BUPATI LUWU UTARA</div><div class="t">Status ini membuka ruang promosi yang lebih luas, memantik ekowisata budaya, dan memberdayakan ekonomi kreatif warga.</div></div>
<div class="card w"><div class="lab">KATA BUPATI ANDI ABDULLAH RAHIM</div><div class="t">“...wajib terus dijaga kelestariannya agar tidak punah tergerus zaman...”</div></div>${src}`,
`<h2>PERJALANAN <b>PANJANG</b></h2><p>Pengakuan ini tidak datang dalam semalam.</p>
${row('2020','Sertifikat hak cipta motif Tenun Rongkong dan kain Roto')}${row('2021','Sertifikat kekayaan intelektual komunal')}${row('2026','Ditetapkan sebagai Warisan Budaya Tak Benda','s')}${src}`,
`<h2>KENALI <b>MOTIFNYA</b></h2><p>Enam motif yang dicatat peneliti Universitas Negeri Makassar.</p>
<div class="card s"><div class="chips">${['Ulu Karua','Sekong Sirenden Sipomandi','Lampa-Lampa','Rundun Lolo','Pori Lonjong','Pori Situtu'].map(x=>`<span class="s">${x}</span>`).join('')}</div></div>
<div class="card w"><div class="lab">TAHUKAH KAMU?</div><div class="t">Proses tradisionalnya dimulai dari memintal kapas, lalu mewarnai benang dengan bahan alami dari tumbuhan.</div></div>
<div class="foot">Sumber: penelitian UNM (motif) dan jurnal Harmoni Unismuh Makassar (proses).</div>`,
`<h1 style="font-size:122px;margin-top:62px"><b>JAGA BARENG,<br>BIAR TAK PUNAH.</b></h1><p>Warisan ini bertahan kalau kita ikut mengenal dan memakainya.</p>
<div class="tips"><div class="lab">CARA IKUT MELESTARIKAN</div>${['Pakai tenun lokal di acara spesial','Beli langsung dari perajin','Kenalkan motifnya ke anak muda','Bagikan cerita ini ke temanmu'].map(t=>`<div class="tip"><i>✓</i>${t}</div>`).join('')}</div>
<div class="foot line"><span><strong style="font-size:30px">Kamu punya kain tenun khas Sulsel?</strong><br>Ceritakan di komentar.</span></div>`];
