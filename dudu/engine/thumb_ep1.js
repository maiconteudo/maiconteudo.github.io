// node thumb.js out.png  -> imagem 1920x1080 sem texto (stage sem HUD)
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{
 const OUT=process.argv[2],VAR=process.argv[3]||'A';
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:640,height:360},deviceScaleFactor:3});
 await p.route('**/three.min.js',r=>r.fulfill({path:__dirname+'/three.min.js',contentType:'application/javascript'}));
 await p.addInitScript(()=>{window.__freeze=true;window.__maxPR=3;window.__thumb=true;let a=99;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};});
 p.on('pageerror',e=>console.log('ERR',e.message));
 await p.goto('file://'+__dirname+'/index.html');await p.waitForFunction(()=>window.__ready);await p.waitForTimeout(1200);
 await p.evaluate(()=>{window.__ep_stop=true;});
 const js={
 A:`(()=>{TICKERS.length=0;everyFrame.length=0;waiters.length=0;
  hideAll();useSet('rua');show(tiao);look(tiao,'base');tiao.S.frozen=false;detachProps(tiao);
  place(tiao,-10.4,-4.6,.3);tiao.S.look='cam';setAct(tiao,'hold',{hold:'shock'});
  GOLDBIKE.parent.userData.free=true;
  document.querySelectorAll('#cap,#spk,#money,#bico,#chap,#sfxT,#pop,#end,#flash').forEach(e=>e.style.display='none');
  window.shake=0;
  shot({set:'rua',at:[-11.5,1.05,-6.0],d:4.6,az:16,el:5,fov:40,cut:true});return 1})()`,
 B:`(()=>{TICKERS.length=0;everyFrame.length=0;waiters.length=0;
  hideAll();useSet('rua');show(tiao);look(tiao,'base');tiao.S.frozen=false;detachProps(tiao);
  place(tiao,-10.8,-4.8,-.25);tiao.S.look='cam';setAct(tiao,'hold',{hold:'cheer'});
  document.querySelectorAll('#cap,#spk,#money,#bico,#chap,#sfxT,#pop,#end,#flash').forEach(e=>e.style.display='none');
  shot({set:'rua',at:[-11.9,1.0,-6.2],d:4.4,az:-14,el:4,fov:42,cut:true});return 1})()`};
 await p.evaluate(js[VAR]);
 await p.evaluate(()=>window.__vstep(40,false));
 if(VAR==='A')await p.evaluate(()=>{coinBurst(-11.6,2.0,-5.6,60,4.5,2.2);});
 await p.evaluate(()=>window.__vstep(9,false));
 await p.evaluate(()=>window.__vstep(1,true));
 const el=await p.$('#stage');await el.screenshot({path:OUT,type:'png'});await b.close();console.log('ok');})();
