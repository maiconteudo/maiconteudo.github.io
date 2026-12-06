// uso: node shotat.js "?only=sC" T out.jpg 'JS que muda a câmera (ex: raw({...}))'
const {chromium}=require('playwright');
(async()=>{const q=process.argv[2],T=+process.argv[3],out=process.argv[4],js=process.argv[5];
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:700,height:420},deviceScaleFactor:1});
 p.on('pageerror',e=>console.log('PE',e.message));
 await p.route('**/three.min.js',r=>r.fulfill({path:__dirname+'/three.min.js',contentType:'application/javascript'}));
 await p.addInitScript(()=>{Object.defineProperty(window,'__freeze',{get:()=>true,set:()=>{},configurable:true});window.__maxPR=3;let a=1234567;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};});
 await p.goto('file://'+__dirname+'/index.html'+q);await p.waitForFunction(()=>window.__ready,null,{timeout:60000}).catch(()=>{});await p.evaluate(()=>Promise.all([document.fonts.load('700 20px Fredoka'),document.fonts.load('500 20px Fredoka'),document.fonts.load('20px Anton'),document.fonts.load('900 20px "Playfair Display"')]).then(()=>document.fonts.ready)).catch(()=>{});await p.waitForTimeout(600);
 let n=Math.round(T*30)-1;while(n>0){const k=Math.min(n,150);await p.evaluate(k=>window.__vstep(k,false),k);n-=k;}
 if(js){await p.evaluate(js);}
 await p.evaluate(()=>window.__vstep(1,true));
 const el=await p.$('#stage');await el.screenshot({path:out,type:'jpeg',quality:90});await b.close();})();
