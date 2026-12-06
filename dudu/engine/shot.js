// uso: node shot.js steps.json outdir [scale]  -- steps: [{js:"...", adv:30, name:"x"}]
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{
 const steps=JSON.parse(fs.readFileSync(process.argv[2],'utf8')),DIR=process.argv[3],DSF=+(process.argv[4]||1.6);fs.mkdirSync(DIR,{recursive:true});
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:700,height:420},deviceScaleFactor:DSF});
 const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('console',m=>{if(m.type()==='error')errs.push('console:'+m.text())});
 await p.route('**/three.min.js',r=>r.fulfill({path:__dirname+'/three.min.js',contentType:'application/javascript'}));
 await p.addInitScript(()=>{window.__freeze=true;window.__maxPR=3;let a=1234567;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};});
 await p.goto('file://'+__dirname+'/index.html');await p.waitForFunction(()=>window.__ready,null,{timeout:60000}).catch(()=>{});await p.waitForTimeout(1500);
 if(errs.length)console.log('ERR(load):',errs.join(' | '));
 const el=await p.$('#stage');
 for(const s of steps){
  if(s.js){const r=await p.evaluate(s.js);if(r!==undefined)console.log(s.name||'',JSON.stringify(r));}
  if(s.adv)await p.evaluate(n=>window.__vstep(n,false),s.adv);
  if(s.name){await p.evaluate(()=>window.__vstep(1,true));await el.screenshot({path:DIR+'/'+s.name+'.jpg',type:'jpeg',quality:92});}
  if(errs.length){console.log('ERR:',errs.join(' | '));errs.length=0;}
 }
 await b.close();})();
