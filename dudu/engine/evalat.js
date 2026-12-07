// uso: node evalat.js "?only=S0" T 'expressão JS que retorna valor'
const {chromium}=require('playwright');
(async()=>{const q=process.argv[2],T=+process.argv[3],js=process.argv[4];
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:700,height:420},deviceScaleFactor:1});
 p.on('pageerror',e=>console.log('PE',e.message));
 await p.route('**/three.min.js',r=>r.fulfill({path:__dirname+'/three.min.js',contentType:'application/javascript'}));
 await p.addInitScript(()=>{Object.defineProperty(window,'__freeze',{get:()=>true,set:()=>{},configurable:true});window.__maxPR=3;let a=1234567;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};});
 await p.goto('file://'+__dirname+'/index.html'+q);await p.waitForFunction(()=>window.__ready,null,{timeout:60000}).catch(()=>{});
 let n=Math.round(T*30)-1;while(n>0){const k=Math.min(n,150);await p.evaluate(k=>window.__vstep(k,false),k);n-=k;}
 await p.evaluate(()=>window.__vstep(1,false));
 console.log(JSON.stringify(await p.evaluate(js)));await b.close();})();
