const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage({viewport:{width:640,height:360}});p.on('pageerror',e=>console.log('PE',e.message));
await p.route('**/three.min.js',r=>r.fulfill({path:__dirname+'/three.min.js',contentType:'application/javascript'}));
await p.addInitScript(()=>{window.__freeze=true;window.__maxPR=3;let a=1234567;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};});
await p.goto('file://'+__dirname+'/index.html');await p.waitForFunction(()=>window.__ready);
for(let i=0;i<100;i++){await p.evaluate(()=>window.__vstep(150,false));if(await p.evaluate(()=>window.__done||window.__err))break;}
const r=await p.evaluate(()=>({log:window.__sfxlog,total:window.__total,marks:window.__marks,err:window.__err}));
fs.writeFileSync('sfx.json',JSON.stringify(r));console.log(r.total,r.marks,r.err,r.log.length);await b.close();})();
