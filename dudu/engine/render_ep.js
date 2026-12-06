// uso: node render_ep.js A B DIR   (frames [A,B) 30fps, 1920x1080)
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{
 const A=+process.argv[2],B=+process.argv[3],DIR=process.argv[4];fs.mkdirSync(DIR,{recursive:true});
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:process.env.VERT?{width:360,height:640}:{width:640,height:360},deviceScaleFactor:3});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(f=>{window.__dt=1/f;},+(process.env.FPS||30));
 await p.route('**/three.min.js',r=>r.fulfill({path:__dirname+'/three.min.js',contentType:'application/javascript'}));
 await p.addInitScript(()=>{Object.defineProperty(window,'__freeze',{get:()=>true,set:()=>{},configurable:true});window.__maxPR=3;let a=1234567;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};});
 await p.goto('file://'+__dirname+'/'+(process.env.PAGE||'index.html')+(process.env.Q||''));await p.waitForFunction(()=>window.__ready,null,{timeout:60000}).catch(()=>{});await p.evaluate(()=>Promise.all([document.fonts.load('700 20px Fredoka'),document.fonts.load('500 20px Fredoka'),document.fonts.load('20px Anton'),document.fonts.load('900 20px "Playfair Display"')]).then(()=>document.fonts.ready)).catch(()=>{});{const L=await p.evaluate(()=>[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family.replace(/["']/g,'')));if(!L.includes('Fredoka')||!L.includes('Anton')){console.error('FONTES NAO CARREGARAM',JSON.stringify(L));process.exit(3);}}await p.waitForTimeout(1500);
 const el=await p.$('#stage');
 let n=A;while(n>0){const k=Math.min(n,150);await p.evaluate(k=>window.__vstep(k,false),k);n-=k;}
 const t0=Date.now();
 for(let f=A;f<B;f++){
  await p.evaluate(()=>window.__vstep(1,true));
  await el.screenshot({path:DIR+'/f_'+String(f).padStart(5,'0')+'.jpg',type:'jpeg',quality:93});
  if(f%15===0)fs.writeFileSync(DIR+'/progress.txt',String(f));
 }
 if(A===0)fs.writeFileSync(DIR+'/sfx.json',JSON.stringify(await p.evaluate(()=>window.__sfxlog)));
 console.log('done',A,B,(Date.now()-t0)/1000,'s',errs.join('|'));await b.close();})();
