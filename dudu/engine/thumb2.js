// node thumb2.js out.png A|B  -> 1920x1080 sem texto
const {chromium}=require('playwright');
(async()=>{
 const OUT=process.argv[2],VAR=process.argv[3]||'A';
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:640,height:360},deviceScaleFactor:3});
 await p.route('**/three.min.js',r=>r.fulfill({path:__dirname+'/three.min.js',contentType:'application/javascript'}));
 await p.addInitScript(()=>{window.__freeze=true;window.__maxPR=3;let a=99;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};});
 p.on('pageerror',e=>console.log('ERR',e.message));
 await p.goto('file://'+__dirname+'/index.html?only=zz');await p.waitForFunction(()=>window.__ready);await p.waitForTimeout(1000);
 const js={A:`(()=>{hideAll();useSet('rua');show(tiao);look(tiao,'base');tiao.S.frozen=false;detachProps(tiao);BIKEPOD.visible=true;
  bikeShow(true);bikeSet(-8,-3,0);BK.y=2.4;BK.wings=1;BK.flap=0;BK.pitch=.22;BK.mode='sly';BK.look=()=>[camera.position.x,camera.position.y,camera.position.z];
  tiao.S.look='cam';setAct(tiao,'ride');setMood(tiao,'shock');riderCtl();grade(true);
  document.querySelectorAll('#cap,#spk,#money,#bico,#chap,#sfxT,#pop,#end,#flash').forEach(e=>e.style.display='none');
  shot({set:'rua',at:()=>[BK.x-.1,BK.y+1.15,BK.z],d:3.6,az:62,el:-4,fov:44,cut:true});return 1})()`,
  B:`(()=>{hideAll();useSet('rua');show(tiao);look(tiao,'cowboy');tiao.S.frozen=false;detachProps(tiao);BIKEPOD.visible=true;
  bikeShow(true);bikeSet(-8.8,-2.2,Math.PI*.7);BK.mode='happy';BK.look=()=>[camera.position.x,camera.position.y,camera.position.z];
  place(tiao,-10.6,-3.2,.9);tiao.S.look='cam';setAct(tiao,'hold',{hold:'angry'});grade(false);
  document.querySelectorAll('#cap,#spk,#money,#bico,#chap,#sfxT,#pop,#end,#flash').forEach(e=>e.style.display='none');
  shot({set:'rua',at:[-9.6,1.0,-2.6],d:5.6,az:10,el:4,fov:42,cut:true});return 1})()`};
 await p.evaluate(js[VAR]);
 await p.evaluate(()=>window.__vstep(40,false));
 await p.evaluate(()=>window.__vstep(1,true));
 const el=await p.$('#stage');await el.screenshot({path:OUT,type:'png'});await b.close();console.log('ok');})();
