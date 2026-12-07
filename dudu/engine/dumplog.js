const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:640,height:360}});
await p.route('**/three.min.js',r=>r.fulfill({path:__dirname+'/three.min.js',contentType:'application/javascript'}));
await p.addInitScript(f=>{window.__dt=1/f;},+(process.env.FPS||30));
await p.addInitScript(()=>{window.__freeze=true;window.__maxPR=3;let a=1234567;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+__dirname+'/index.html'+(process.env.Q||''));await p.waitForFunction(()=>window.__ready);await p.waitForTimeout(800);
let k=0;while(!(await p.evaluate(()=>window.__done))&&k<1200){await p.evaluate(()=>window.__vstep(60,false));k++;}
const o=await p.evaluate(()=>({log:window.__sfxlog,total:window.__total,marks:window.__marks}));
fs.writeFileSync('sfx.json',JSON.stringify(o));console.log(o.total,o.log.length,JSON.stringify(o.marks));
const c={};o.log.forEach(x=>{c[x[0]]=(c[x[0]]||0)+1});console.log(JSON.stringify(c));
await b.close();})();
