// uso: node qa.js  -> roda a linha do tempo inteira com qaOn e imprime colisões
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage({viewport:{width:320,height:180}});p.on('pageerror',e=>console.log('PE',e.message));p.on('console',m=>{if(m.type()==='error')console.log('CE',m.text())});
await p.addInitScript(f=>{window.__dt=1/f;},+(process.env.FPS||30));
 await p.route('**/three.min.js',r=>r.fulfill({path:__dirname+'/three.min.js',contentType:'application/javascript'}));
await p.addInitScript(()=>{Object.defineProperty(window,'__freeze',{get:()=>true,set:()=>{},configurable:true});window.__maxPR=1;window.__qaOn=true;let a=1234567;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};});
await p.goto('file://'+__dirname+'/'+(process.env.PAGE||'index.html')+(process.env.Q||''));await p.waitForFunction(()=>window.__ready);
for(let i=0;i<400;i++){await p.evaluate(()=>window.__nr=true);await p.evaluate(()=>window.__vstep(150,false));if(await p.evaluate(()=>window.__done||window.__err))break;}
const r=await p.evaluate(()=>({total:window.__total,marks:window.__marks,err:window.__err,qa:window.__qalog,log:window.__sfxlog}));
fs.writeFileSync(process.env.QO||'qa.json',JSON.stringify(r));
console.log('total',r.total,'marks',JSON.stringify(r.marks),'err',r.err);
const agg={};r.qa.forEach(q=>{const k=q[1]+':'+q[2];(agg[k]=agg[k]||[]).push(q);});
for(const k in agg){const a=agg[k];console.log(k,'n='+a.length,'t=['+a[0][0]+'..'+a[a.length-1][0]+'] min d='+Math.min(...a.map(x=>x[3])));}
console.log('qa events',r.qa.length);await b.close();})();
