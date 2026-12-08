// uso: node probe.js "5,10,12.5" outdir [DSF]
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{
 const times=process.argv[2].split(',').map(Number),DIR=process.argv[3],DSF=+(process.argv[4]||1);fs.mkdirSync(DIR,{recursive:true});
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:process.env.VERT?{width:400,height:700}:{width:700,height:420},deviceScaleFactor:DSF});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console:'+m.text())});
 await p.addInitScript(f=>{window.__dt=1/f;},+(process.env.FPS||30));
 await p.route('**/three.min.js',r=>r.fulfill({path:__dirname+'/three.min.js',contentType:'application/javascript'}));
 await p.addInitScript(()=>{Object.defineProperty(window,'__freeze',{get:()=>true,set:()=>{},configurable:true});window.__maxPR=3;let a=1234567;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};});
 await p.goto('file://'+__dirname+'/'+(process.env.PAGE||'index.html')+(process.env.Q||''));await p.waitForFunction(()=>window.__ready,null,{timeout:60000}).catch(()=>{});await p.evaluate(()=>Promise.all([document.fonts.load('700 20px Fredoka'),document.fonts.load('500 20px Fredoka'),document.fonts.load('20px Anton'),document.fonts.load('900 20px "Playfair Display"')]).then(()=>document.fonts.ready)).catch(()=>{});await p.waitForTimeout(800);
 await p.addStyleTag({content:'.hud9,#balas,#ncap,#nhead,#nlist,#nnotif,#nprice,#nr,#nsign,#nspot,#nstamp,#ghost,#cap,#spk,.ntag{display:none!important}'});const el=await p.$('#stage');let cur=0;const t0=Date.now();
 for(const T of times){
  let n=Math.round((T-cur)*(+(process.env.FPS||30)))-1;if(n<0)n=0;
  while(n>0){const k=Math.min(n,150);await p.evaluate(k=>window.__vstep(k,false),k);n-=k;}
  await p.evaluate(()=>window.__vstep(1,true));cur=T;
  if(process.env.DBG)console.log('T',T,JSON.stringify(await p.evaluate(()=>({cam:[camera.position.x,camera.position.y,camera.position.z].map(v=>+v.toFixed(2)),ch:CHARS.filter(c=>c.root.visible).map(c=>[c.name||c.label,+c.S.x.toFixed(2),+c.S.z.toFixed(2)])}))));
  await el.screenshot({path:DIR+'/t'+String(T).padStart(6,'0')+'.jpg',type:'jpeg',quality:88});
  const e=await p.evaluate(()=>window.__err||null);if(e){console.log('EPERR',e);break;}
  if(errs.length){console.log('ERR@'+T,errs.join(' | '));errs.length=0;}
 }
 console.log('marks',JSON.stringify(await p.evaluate(()=>window.__marks)));console.log('done',(Date.now()-t0)/1000,'s',await p.evaluate(()=>({done:window.__done,total:window.__total})));
 await b.close();})();
