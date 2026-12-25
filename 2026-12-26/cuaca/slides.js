const src='Sumber: BMKG Wilayah IV Makassar via detikSulsel, 25 Desember 2026.';
const chips=(a,c)=>`<div class="chips">${a.map(x=>`<span class="${c}">${x}</span>`).join('')}</div>`;
const card=(cls,label,a)=>`<div class="card ${cls}"><div class="lab">${label}</div>${chips(a,cls)}</div>`;
module.exports=[
`<div style="margin-top:112px"><span class="tag y">CUACA EKSTREM</span><span class="tag o">26–27 DESEMBER</span></div>
<div class="num">6 DAERAH</div><h1 style="font-size:108px">SULSEL SIAGA<br>HUJAN LEBAT<br><b>AKHIR PEKAN INI!</b></h1>
<p>Gowa, Sidrap, Wajo, Enrekang, Luwu Utara, dan Toraja Utara. Makassar berstatus waspada pada Sabtu.</p>
<div class="foot line"><span>Peringatan dini BMKG Wilayah IV Makassar</span><strong>Geser &nbsp;→</strong></div>`,
`<h2>HUJAN <b>SABTU, 26 DES</b></h2><p>Cek daerahmu masuk status apa.</p>
${card('s','SIAGA · HUJAN LEBAT',['Gowa','Luwu Utara','Sidrap','Wajo'])}
${card('w','WASPADA · HUJAN SEDANG',['Makassar','Maros','Pangkep','Takalar','Barru','Jeneponto','Bantaeng','Bulukumba','Sinjai','Bone','Kep. Selayar','Pinrang','Enrekang','Luwu','Luwu Timur','Tana Toraja','Toraja Utara'])}<div class="foot">${src}</div>`,
`<h2>HUJAN <b>MINGGU, 27 DES</b></h2><p>Enrekang dan Toraja Utara naik ke status siaga.</p>
${card('s','SIAGA · HUJAN LEBAT',['Enrekang','Luwu Utara','Sidrap','Toraja Utara'])}
${card('w','WASPADA · HUJAN SEDANG',['Bantaeng','Bone','Bulukumba','Kep. Selayar','Luwu','Luwu Timur','Pinrang','Sinjai','Tana Toraja'])}<div class="foot">${src}</div>`,
`<h2>SIAGA <b>ANGIN KENCANG</b></h2><p>Status siaga berarti angin 25–35 knot, atau sekitar 46–65 km/jam.</p>
${card('s','SIAGA · SABTU, 26 DES',['Kep. Selayar','Bulukumba'])}
${card('s','SIAGA · MINGGU, 27 DES',['Kep. Selayar'])}
<div class="card w"><div class="lab">WASPADA · SABTU DAN MINGGU</div><div class="t">Makassar, Gowa, Maros, Pangkep, Takalar, Jeneponto, dan sejumlah daerah lain: 37–46 km/jam.</div></div><div class="foot">${src}</div>`,
`<h1 style="font-size:122px;margin-top:62px"><b>JANGAN LENGAH<br>DI JALAN.</b></h1><p>BMKG mengingatkan potensi banjir, longsor, pohon tumbang, dan genangan.</p>
<div class="tips"><div class="lab">YANG BISA KAMU LAKUKAN</div>${['Pantau info cuaca terbaru dari BMKG','Sesuaikan rencana perjalananmu','Kurangi aktivitas luar saat cuaca buruk','Jauhi pohon besar saat angin kencang'].map(t=>`<div class="tip"><i>✓</i>${t}</div>`).join('')}</div>
<div class="foot line"><span><strong style="font-size:30px">Di daerahmu sudah hujan?</strong><br>Tulis di komentar dan bagikan ke keluarga.</span><span style="text-align:right;font-size:20px">Data per<br>25 Des 2026</span></div>`];
