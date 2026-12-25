// Pakai: node template/short.js <folder konten> <folder kerja sementara>  -> <folder konten>/short.mp4 (1080x1920)
const {chromium}=require('playwright');const fs=require('fs'),path=require('path'),{execFileSync:x}=require('child_process');
const OUT=path.resolve(process.argv[2])+'/',W=path.resolve(process.argv[3])+'/';fs.mkdirSync(W,{recursive:true});
const css=fs.readFileSync(path.join(__dirname,'render.js'),'utf8').match(/const css=`([\s\S]*?)`;/)[1].replace('${font}',fs.readFileSync(path.join(__dirname,'anton.woff2')).toString('base64'));
const slides=require(OUT+'slides.js').map(s=>s.replace(/<strong>Geser[^<]*<\/strong>/,'<strong>Tonton sampai habis</strong>'));
const N=slides.length,FPS=30,ANIM=42,HOLD=slides.map((_,i)=>i==0?3.4:5),T=HOLD.reduce((a,b)=>a+b)+N*ANIM/FPS;
(async()=>{const b=await chromium.launch();let list='';
await Promise.all(slides.map(async(s,i)=>{const p=await b.newPage({viewport:{width:1080,height:1920}});const red=i==N-1;
 await p.setContent(`<style>${css} html{background:${red?'#b7221c':'#0f1424'}} body{top:215px}</style><body class="${red?'red':''}"><div class="top"><span><i></i>SULSEL BANGKIT</span><span>${i+1}/${N}</span></div>${s}</body>`);
 await p.evaluate(()=>document.fonts.ready);
 for(let f=0;f<ANIM;f++){await p.evaluate(t=>{[...document.body.children].forEach((e,k)=>{if(k==0)return;const u=Math.min(1,Math.max(0,(t-(k-1)*.17)/.5)),z=1-Math.pow(1-u,3);e.style.opacity=z;e.style.transform=`translateY(${(1-z)*60}px)`})},(f+1)/FPS);
  await p.screenshot({path:`${W}s${i}_${String(f).padStart(3,'0')}.jpg`,type:'jpeg',quality:94})}
 await p.close()}));await b.close();
for(let i=0;i<N;i++)for(let f=0;f<ANIM;f++)list+=`file '${W}s${i}_${String(f).padStart(3,'0')}.jpg'\nduration ${f==ANIM-1?HOLD[i]+1/FPS:1/FPS}\n`;
list+=`file '${W}s${N-1}_${String(ANIM-1).padStart(3,'0')}.jpg'\n`;fs.writeFileSync(W+'list.txt',list);
x('python3',[path.join(__dirname,'musik.py'),W+'musik.wav',String(T)]);
x('ffmpeg',['-y','-loglevel','error','-f','concat','-safe','0','-i',W+'list.txt','-i',W+'musik.wav','-f','lavfi','-i',`color=c=0xf2b13a:s=1080x10:r=${FPS}`,
'-filter_complex',`[0:v]fps=${FPS},format=yuv420p[v];[v][2:v]overlay=x='-1080+1080*t/${T}':y=0:shortest=1[o]`,'-map','[o]','-map','1:a','-t',String(T),'-c:v','libx264','-crf','19','-preset','fast','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart',OUT+'short.mp4']);
console.log('durasi',T.toFixed(1))})();
