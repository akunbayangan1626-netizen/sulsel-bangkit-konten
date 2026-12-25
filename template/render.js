// Pakai: node template/render.js <folder konten berisi slides.js> [lembar-pratinjau.png]
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');
const font=fs.readFileSync(path.join(__dirname,'anton.woff2')).toString('base64');
const OUT=path.resolve(process.argv[2])+'/',SHEET=process.argv[3];
const slides=require(OUT+'slides.js'),N=slides.length;
const css=`@font-face{font-family:Anton;src:url(data:font/woff2;base64,${font})}*{box-sizing:border-box;margin:0}
body{width:1080px;height:1350px;padding:80px 88px;background:#0f1424;color:#f8efdc;font-family:Inter;position:relative}
body.red{background:#b7221c}.top{display:flex;justify-content:space-between;font-weight:700;font-size:26px;letter-spacing:2.5px}.top i{display:inline-block;width:18px;height:18px;border-radius:9px;background:#e0352b;margin-right:14px}.red .top i{background:#f2b13a}
.tag{display:inline-block;font-weight:700;font-size:24px;letter-spacing:2px;padding:9px 18px;border-radius:6px;margin-right:12px;border:2px solid #f8efdc}.tag.y{background:#f2b13a;color:#0f1424;border-color:#f2b13a}
.num,h1,h2{font-family:Anton;font-weight:400;text-transform:uppercase}.num{font-size:232px;line-height:1.2;color:#f2b13a;margin-top:6px}h1{line-height:1.13}h2{font-size:84px;margin-top:44px;line-height:1.2}b{font-weight:400;color:#f2b13a}
p{font-size:32px;line-height:1.42;margin-top:22px;color:#e9e0d0}h2+p{margin-top:8px;font-size:29px}
.card{margin-top:28px;border:2px solid #2b3354;border-radius:20px;background:#1a203a;padding:30px 34px}.card.s{border-color:#f2b13a}h2+p+.card{margin-top:42px}
.lab{font-weight:700;font-size:24px;letter-spacing:2px;color:#b4b9cf;margin-bottom:20px}.card.s .lab{color:#f2b13a}
.chips{display:flex;flex-wrap:wrap;gap:14px}.chips span{font-size:28px;font-weight:600;padding:10px 20px;border-radius:10px;background:#2a3252}.chips span.s{background:#f2b13a;color:#0f1424;font-size:36px;font-weight:700}.t{font-size:30px;line-height:1.45}
.foot{position:absolute;left:88px;right:88px;bottom:76px;font-size:23px;line-height:1.45;color:#a9aec4;display:flex;justify-content:space-between;align-items:center}.foot.line{border-top:2px solid #2b3354;padding-top:32px;font-size:25px}.foot strong{color:#f8efdc;font-size:28px}.red .foot{color:#f8efdc;border-color:#f8efdc}
.tips{background:#0f1424;border-radius:24px;padding:42px 44px 20px;margin-top:48px}.tip{font-size:32px;margin-bottom:30px}.tip i{color:#f2b13a;font-style:normal;margin-right:20px}
.row{display:flex;align-items:center;gap:34px}.big{font-family:Anton;font-size:92px;line-height:1.15;color:#f2b13a;min-width:200px}.row .t{font-weight:600}`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1350}});
for(let i=0;i<N;i++){await p.setContent(`<style>${css}</style><body class="${i==N-1?'red':''}"><div class="top"><span><i></i>SULSEL BANGKIT</span><span>${i+1}/${N}</span></div>${slides[i]}</body>`);await p.evaluate(()=>document.fonts.ready);
const gap=await p.evaluate(()=>{const f=document.querySelector('.foot').getBoundingClientRect().top;return Math.min(...[...document.body.children].filter(e=>!e.classList.contains('foot')).map(e=>f-e.getBoundingClientRect().bottom))});
const wide=await p.evaluate(()=>document.documentElement.scrollWidth>1080);
console.log(`slide ${i+1}: jarak ke footer ${Math.round(gap)}${gap<20||wide?' MELUBER':''}`);
await p.screenshot({path:OUT+`slide-${i+1}.jpg`,type:'jpeg',quality:93})}
if(SHEET){await p.setViewportSize({width:1620,height:1350});await p.setContent('<body style="margin:0;display:flex;flex-wrap:wrap">'+slides.map((_,i)=>`<img width=540 src="data:image/jpeg;base64,${fs.readFileSync(OUT+`slide-${i+1}.jpg`).toString('base64')}">`).join(''));await p.screenshot({path:SHEET})}
await b.close()})();
