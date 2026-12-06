// uso: [VERT=1] K=A node thumb10.js out.jpg   (Ep.10 — thumbs SEM texto; configs em thumbs10.json: conceitos A recibo · B carrinho · C mãe)
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const V=process.env.VERT?1:0;const DSF=+(process.env.DSF||3);
 const ALL=JSON.parse(fs.readFileSync(__dirname+'/thumbs10.json','utf8'));const C=Object.assign({k:process.env.K||'A'},ALL[process.env.K||'A']);
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:V?{width:360,height:640}:{width:640,height:360},deviceScaleFactor:DSF});
 p.on('pageerror',e=>console.log('PE',e.message));p.on('console',m=>{if(m.type()==='error')console.log('CE',m.text())});
 await p.route('**/three.min.js',r=>r.fulfill({path:__dirname+'/three.min.js',contentType:'application/javascript'}));
 await p.addInitScript(()=>{Object.defineProperty(window,'__freeze',{get:()=>true,set:()=>{},configurable:true});window.__maxPR=3;let a=1234567;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};});
 await p.goto('file://'+__dirname+'/index.html?only=sZ'+(V?'&v=1':''));await p.waitForFunction(()=>window.__ready);
 await p.evaluate(()=>Promise.all([document.fonts.load('700 20px Fredoka'),document.fonts.load('500 20px Fredoka'),document.fonts.load('20px Anton')]).then(()=>document.fonts.ready)).catch(()=>{});await p.waitForTimeout(1200);
 await p.addStyleTag({content:'.hud9,#conta,#pao,#cafe,#truque,#fato,#cap,#sfxT,#chap,#end,#rew,#stamp,#pop,#money{display:none!important}'});
 await p.evaluate(()=>window.__vstep(20,false));
 await p.evaluate(([V,C])=>stageThumb(V,C),[V,C]);
 await p.evaluate(()=>window.__vstep(14,false));
 await p.evaluate(()=>window.__vstep(1,true));
 const el=await p.$('#stage');await el.screenshot({path:process.argv[2],type:'jpeg',quality:94});
 await b.close();})();
