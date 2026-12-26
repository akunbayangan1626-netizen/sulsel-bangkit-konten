// Video Shorts dinamis 1080x1920.
// Pakai: node template/video.js <folder konten berisi video.js> <folder kerja sementara> [detik,detik,... untuk pratinjau saja]
// video.js mengekspor [{d:detik, bg:'navy|red|gold|cloth', html}]. Elemen dengan data-t (detik mulai) dan data-a
// Narasi: isi say:['kalimat',...] dan buat html sebagai fungsi (p)=>... ; p[i] = detik mulai kalimat ke-i. Durasi adegan mengikuti narasi.
// Perlu variabel SUARA=<folder dari siapkan-suara.sh>.
// polos:true menghilangkan pola tenun di latar (pakai saat membahas motif asli, dan untuk topik yang bukan kain).
// (up|left|right|pop|slam|stamp|grow) masuk otomatis dan diberi efek suara. data-count="2026" menghitung naik.
const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),{execFileSync:x}=require('child_process');
const OUT=path.resolve(process.argv[2])+'/',W=path.resolve(process.argv[3])+'/',PRE=process.argv[4];fs.mkdirSync(W,{recursive:true});
const font=fs.readFileSync(path.join(__dirname,'anton.woff2')).toString('base64');
// kata(teks, mulai, jeda, animasi): tiap kata masuk bergantian; *kata* berwarna emas
global.kata=(s,t=0,step=.16,a='slam')=>s.split(' ').map((w,i)=>`<span class="w${w[0]=='*'?' y':''}" data-t="${(t+i*step).toFixed(2)}" data-a="${a}">${w.replace(/\*/g,'')}</span>`).join(' ');
const scenes=require(OUT+'video.js'),say=[],GAP=.22;
if(scenes.some(s=>s.say)){const all=scenes.flatMap(s=>s.say||[]),S=path.resolve(process.env.SUARA);fs.writeFileSync(W+'kalimat.json',JSON.stringify(all));
 x(S+'/v/bin/python',[path.join(__dirname,'narasi.py'),S,W+'kalimat.json',W]);const D=JSON.parse(fs.readFileSync(W+'durasi.json'));let k=0,acc=0;
 for(const s of scenes){let t=acc?.25:.1;const p=[];for(const _ of s.say||[]){p.push(t);say.push([acc+t,`${W}n${String(k).padStart(3,'0')}.wav`,D[k]]);t+=D[k++]+GAP}s.d=Math.ceil(Math.max(s.d||0,t+(s.ekor??.35))*30)/30;if(typeof s.html=='function')s.html=s.html(p);acc+=s.d}}
const FPS=30,T=scenes.reduce((a,s)=>a+s.d,0),F=Math.round(T*FPS);
const css=`@font-face{font-family:Anton;src:url(data:font/woff2;base64,${font})}*{box-sizing:border-box;margin:0}body{width:1080px;height:1920px;overflow:hidden;background:#0f1424;font-family:Inter;color:#f8efdc}
canvas{position:absolute;inset:0}.sc{position:absolute;inset:0;padding:300px 80px 420px;display:none;flex-direction:column;justify-content:center;gap:34px}
.brand{position:absolute;left:80px;top:170px;font-weight:800;font-size:32px;letter-spacing:4px;z-index:5;text-shadow:0 2px 12px #0008}.brand i{display:inline-block;width:22px;height:22px;border-radius:50%;background:#e0352b;border:3px solid #f8efdc;margin-right:16px;vertical-align:-1px}
.src{position:absolute;left:80px;right:180px;bottom:350px;font-size:26px;color:#f8efdccc}
.h{font-family:Anton;text-transform:uppercase;line-height:1.16;font-size:150px}.w{display:inline-block}.y{color:#f2b13a}.p{font-size:46px;font-weight:600;line-height:1.35}
.tag{align-self:flex-start;background:#f2b13a;color:#0f1424;font-weight:800;font-size:36px;letter-spacing:2px;padding:14px 28px;border-radius:12px}
.box{background:#0f1424f2;border-radius:36px;padding:54px 50px;border:5px solid #f2b13a}
.r{display:flex;align-items:center;gap:36px;background:#1a203af2;border:3px solid #39436e;border-radius:28px;padding:30px 38px;font-size:42px;font-weight:700;line-height:1.25}.r.on{border-color:#f2b13a;background:#2a2440f2}.r .n{font-family:Anton;font-weight:400;font-size:112px;line-height:1.15;color:#f2b13a;min-width:235px}
.c{background:#f2b13a;color:#0f1424;border-radius:22px;padding:24px 36px;font-size:52px;font-weight:800}.c.b{background:#f8efdc}.c.d{background:#b7221c;color:#f8efdc}.cs{display:flex;flex-wrap:wrap;gap:24px}
.stamp{position:absolute;font-family:Anton;font-size:120px;color:#ff5a4d;border:12px solid #ff5a4d;border-radius:26px;padding:4px 40px;background:#0f1424e6}
.ic{width:170px;height:170px;border-radius:40px;background:#f2b13a;flex:none;display:flex;align-items:center;justify-content:center}.ic svg{width:120px;height:120px}`;
const page=(scenes)=>{
 const cv=document.querySelector('canvas'),g=cv.getContext('2d'),B={navy:'#0f1424',red:'#b7221c',gold:'#d99522',cloth:'#1c0f12'};
 const P=['#7d1a16','#f2b13a','#1a1014','#f8efdc','#a92a20','#1a1014'],C=40;
 const col=(i,j)=>{const d=Math.abs((i%14+14)%14-6.5)+Math.abs((j%14+14)%14-6.5);return P[Math.floor(d/1.6)%6]};
 const cl=u=>Math.max(0,Math.min(1,u)),out=u=>1-Math.pow(1-cl(u),3),back=u=>{u=cl(u);const c=1.9;return 1+(c+1)*Math.pow(u-1,3)+c*Math.pow(u-1,2)};
 const els=scenes.map((s,i)=>{const e=document.createElement('div');e.className='sc';e.innerHTML=s.html;document.body.appendChild(e);return e});
 let acc=0;const st=scenes.map(s=>{const a=acc;acc+=s.d;return a});
 const cells=(t,rows,al,dy)=>{g.globalAlpha=al;for(let j=-1;j<49;j++){for(let i=0;i<27;i++){const u=rows-j;if(u<=0)break;if(u<1&&((j%2)?26-i:i)>u*27)continue;const y=j*C+dy;g.fillStyle=col(i,j);g.fillRect(i*C,y,C-1,C-1);g.fillStyle=(i+j)%2?'#0003':'#ffffff14';g.fillRect(i*C,y+((i+j)%2?C*.62:0),C-1,C*.36)}}g.globalAlpha=1};
 window.draw=T0=>{let k=st.length-1;while(k&&T0<st[k])k--;const s=scenes[k],t=T0-st[k];
  g.fillStyle=B[s.bg];g.fillRect(0,0,1080,1920);
  if(s.bg=='cloth'){const rows=out(t/2.1)*50;cells(t,rows,1,0);if(rows<48.5){const j=Math.floor(rows),f=rows-j,xx=(j%2?1-f:f)*1080;g.fillStyle='#f8efdc';g.beginPath();g.ellipse(xx,j*C+20,90,20,0,0,7);g.fill();g.fillStyle='#b7221c';g.fillRect(xx-45,j*C+12,90,16)}}
  else{if(!s.polos){g.save();g.translate(0,-(T0*46%(14*C)));for(const y of[0,14*C,28*C,42*C,56*C]){g.save();g.translate(0,y);g.globalAlpha=s.bg=='navy'?.1:.13;for(let j=0;j<14;j++)for(let i=0;i<27;i++){g.fillStyle=col(i,j);g.fillRect(i*C,j*C,C-1,C-1)}g.restore()}g.restore()}
   for(const y of[0,1840])for(let i=0;i<28;i++)for(let j=0;j<2;j++){const q=(i+j+Math.floor(T0*4))%4;g.fillStyle=['#f2b13a','#b7221c','#f8efdc','#1a1014'][q];g.fillRect(i*C,y+j*C,C-2,C-2)}}
  const last=k==scenes.length-1;els.forEach((e,i)=>e.style.display=i==k?'flex':'none');
  const z=1+.035*t/s.d;els[k].style.transform=`scale(${z})`;
  els[k].querySelectorAll('[data-t]').forEach(e=>{const u=(t-+e.dataset.t),a=e.dataset.a;let tr='',o=cl(u/.12);
   if(a=='up')tr=`translateY(${(1-out(u/.4))*120}px)`;if(a=='left')tr=`translateX(${(1-back(u/.45))*-700}px)`;if(a=='right')tr=`translateX(${(1-back(u/.45))*700}px)`;
   if(a=='pop')tr=`scale(${u<0?0:back(u/.4)})`;if(a=='slam')tr=`scale(${1+1.5*(1-out(u/.24))})`;if(a=='stamp')tr=`rotate(-10deg) scale(${1+3*(1-out(u/.2))})`;if(a=='grow')tr=`scaleX(${out(u/.6)})`;
   if(a=='pop'||a=='slam')tr+=` rotate(${Math.sin(T0*2.2+(+e.dataset.t)*9)*.5}deg)`;
   e.style.opacity=u<0?0:o;e.style.transform=tr;if(e.dataset.count){const N=+e.dataset.count;e.textContent=Math.round(N-(1-out(u/.7))*26)}});
  els[k].querySelectorAll('[data-spin]').forEach(e=>e.style.transform=`rotate(${T0*+e.dataset.spin}deg)`);
  els[k].querySelectorAll('[data-sway]').forEach(e=>e.style.transform=`translateX(${Math.sin(T0*6)*+e.dataset.sway}px)`);
  const left=s.d-t,ov=document.querySelector('#ov');if(!last&&left<.3){const u=out((.3-left)/.27);ov.innerHTML=[...Array(8)].map((_,i)=>`<div style="position:absolute;top:${i*240}px;height:241px;width:1080px;background:${B[scenes[k+1].bg]};border-bottom:8px solid #f2b13a;transform:translateX(${(i%2?1:-1)*(1-u)*1080}px)"></div>`).join('')}else ov.innerHTML='';
  const bar=document.querySelector('#bar');bar.style.width=T0/acc*1080+'px'};
};
(async()=>{const b=await chromium.launch();const mk=async()=>{const p=await b.newPage({viewport:{width:1080,height:1920}});p.on('pageerror',e=>{console.error(e.message);process.exit(1)});
 await p.setContent(`<style>${css}</style><body><canvas width=1080 height=1920></canvas><div class="brand"><i></i>SULSEL BANGKIT</div><div id="ov" style="position:absolute;inset:0;z-index:8"></div><div id="bar" style="position:absolute;left:0;top:0;height:14px;background:#f2b13a;z-index:9"></div></body>`);
 await p.evaluate(page,scenes);await p.evaluate(()=>document.fonts.ready);return p};
 if(PRE){const p=await mk();const im=[];for(const t of PRE.split(',')){await p.evaluate(t=>draw(t),+t);await p.waitForTimeout(60);im.push((await p.screenshot({type:'jpeg',quality:80})).toString('base64'))}
  await p.setViewportSize({width:1800,height:640*Math.ceil(im.length/5)});await p.setContent('<body style="margin:0;display:flex;flex-wrap:wrap">'+im.map(i=>`<img width=360 height=640 src="data:image/jpeg;base64,${i}">`).join(''));await p.screenshot({path:W+'cek.png'});return b.close()}
 await Promise.all([0,1,2,3].map(async q=>{const p=await mk();await p.evaluate(()=>{draw(0)});for(let f=q;f<F;f+=4){await p.evaluate(t=>draw(t),f/FPS);await p.screenshot({path:`${W}f${String(f).padStart(5,'0')}.jpg`,type:'jpeg',quality:92})}}));await b.close();
 let acc=0;const fx=[];for(const s of scenes){if(acc)fx.push([acc-.28,'whoosh']);for(const m of s.html.matchAll(/data-t="([\d.]+)" data-a="(\w+)"/g))fx.push([acc+ +m[1],m[2]]);if(s.bg=='cloth')fx.push([acc,'loom']);acc+=s.d}
 fs.writeFileSync(W+'fx.json',JSON.stringify({T,fx,say}));x('python3',[path.join(__dirname,'musik_video.py'),W+'fx.json',W+'a.wav']);
 x('ffmpeg',['-y','-loglevel','error','-framerate',String(FPS),'-i',W+'f%05d.jpg','-i',W+'a.wav','-frames:v',String(F),'-c:v','libx264','-crf','20','-preset','fast','-pix_fmt','yuv420p','-af','loudnorm=I=-15:TP=-1.5:LRA=11','-ar','44100','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',OUT+'short.mp4']);
 console.log('durasi',T.toFixed(1),'bingkai',F)})();
