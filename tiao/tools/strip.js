// uso: node strip.js T0 N STEP DIR  (N frames consecutivos a partir de T0, a cada STEP quadros)
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const T0=+process.argv[2],N=+process.argv[3],ST=+process.argv[4],DIR=process.argv[5];fs.mkdirSync(DIR,{recursive:true});
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:640,height:360},deviceScaleFactor:1.5});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.route('**/three.min.js',r=>r.fulfill({path:__dirname+'/three.min.js',contentType:'application/javascript'}));
 await p.addInitScript(()=>{window.__freeze=true;window.__maxPR=3;let a=1234567;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};});
 await p.goto('file://'+__dirname+'/index.html'+(process.env.Q||''));await p.waitForFunction(()=>window.__ready,null,{timeout:60000}).catch(()=>{});await p.waitForTimeout(800);
 const el=await p.$('#stage');let n=Math.round(T0*30);while(n>0){const k=Math.min(n,150);await p.evaluate(k=>window.__vstep(k,false),k);n-=k;}
 for(let i=0;i<N;i++){await p.evaluate(s=>window.__vstep(s,true),ST);await el.screenshot({path:DIR+'/s'+String(i).padStart(3,'0')+'.jpg',type:'jpeg',quality:88});}
 console.log('err',errs.join('|'),await p.evaluate(()=>window.__err||null));await b.close();})();
