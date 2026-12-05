const {chromium}=require('playwright');
(async()=>{const frames=process.argv[2].split(',').map(Number);
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:640,height:360},deviceScaleFactor:3});
 await p.route('**/three.min.js',r=>r.fulfill({path:__dirname+'/three.min.js',contentType:'application/javascript'}));
 await p.addInitScript(()=>{window.__freeze=true;window.__maxPR=3;let a=1234567;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};});
 await p.goto('file://'+__dirname+'/index.html');await p.waitForFunction(()=>window.__ready);await p.waitForTimeout(1500);
 await p.addStyleTag({content:'#culpa{display:none!important}#cap{display:none!important}#clock{display:none!important}#sfxT{display:none!important}#fl{display:none!important}#clima{display:none!important}#onom{display:none!important}#chap{display:none!important}'});
 const el=await p.$('#stage');let cur=0;
 for(const F of frames){let n=F-cur-1;while(n>0){const k=Math.min(n,150);await p.evaluate(k=>window.__vstep(k,false),k);n-=k;}
  await p.evaluate(()=>window.__vstep(1,true));cur=F;await el.screenshot({path:'../out6/thumb_f'+F+'.jpg',type:'jpeg',quality:94});}
 await b.close();})();
