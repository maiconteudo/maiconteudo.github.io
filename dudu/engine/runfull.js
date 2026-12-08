// uso: node runfull.js "?query"  -> corre a linha do tempo inteira sem renderizar; imprime marcas, total e erros
const {chromium}=require('playwright');
(async()=>{const q=process.argv[2]||'';
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:700,height:420},deviceScaleFactor:1});
 p.on('pageerror',e=>console.log('PE',e.message));p.on('console',m=>{if(m.type()==='error')console.log('CE',m.text().slice(0,300));});
 await p.route('**/three.min.js',r=>r.fulfill({path:__dirname+'/three.min.js',contentType:'application/javascript'}));
 await p.addInitScript(()=>{Object.defineProperty(window,'__freeze',{get:()=>true,set:()=>{},configurable:true});window.__maxPR=3;let a=1234567;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};});
 await p.goto('file://'+__dirname+'/index.html'+q);await p.waitForFunction(()=>window.__ready,null,{timeout:60000}).catch(()=>{});
 const t0=Date.now();let n=0;
 while(n<30*60*12){await p.evaluate(()=>window.__vstep(120,false));n+=120;const st=await p.evaluate(()=>({d:window.__done,e:window.__err}));if(st.e){console.log('ERR',st.e);break;}if(st.d)break;}
 console.log(JSON.stringify(await p.evaluate(()=>({marks:window.__marks,total:window.__total,err:window.__err,sfx:window.__sfxlog.length}))));
 console.log('wall',((Date.now()-t0)/1000).toFixed(1),'s frames',n);await b.close();})();
