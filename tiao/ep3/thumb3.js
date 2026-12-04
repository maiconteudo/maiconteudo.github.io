// node thumb3.js out.png A|B  -> 1920x1080 sem texto
const {chromium}=require('playwright');
(async()=>{
 const OUT=process.argv[2],VAR=process.argv[3]||'A';
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:640,height:360},deviceScaleFactor:3});
 await p.route('**/three.min.js',r=>r.fulfill({path:__dirname+'/three.min.js',contentType:'application/javascript'}));
 await p.addInitScript(()=>{window.__freeze=true;window.__maxPR=3;let a=99;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};});
 p.on('pageerror',e=>console.log('ERR',e.message));
 await p.goto('file://'+__dirname+'/index.html?only=zz');await p.waitForFunction(()=>window.__ready);await p.waitForTimeout(1000);
 const HIDE="document.querySelectorAll('#cap,#spk,#money,#bico,#chap,#sfxT,#pop,#end,#flash,#clock,#lie').forEach(e=>e.style.display='none');";
 const js={A:`(()=>{mise('rua',[tiao,ze,marcao]);look(tiao,'base');FIXRAMP();GAP.visible=true;PARTY.visible=true;
  carShow(true);carSet(-1.6,0,0);CAR.y=2.6;CAR.pitch=.3;CAR.v=0;
  place(tiao,0,0,0);driverCtl();setAct(tiao,'drivescared');setMood(tiao,'shock');tiao.S.look='cam';
  wheelOff(0,0,0);WHEELS[0].g.position.set(-.2,1.6,-2.2);WHEELS[2].lost=true;scene.attach(WHEELS[2].g);WHEELS[2].g.position.set(-3.2,2.6,1.4);WHEELS[2].g.rotation.z=.8;
  CAKEBOX.visible=false;CAKE.visible=true;CAKE.scale.setScalar(1.6);CAKE.position.set(0.2,4.4,-.6);CAKE.rotation.set(.5,0,.6);
  place(marcao,-3.4,-2.6,.6);setAct(marcao,'hold',{hold:'shock'});setMood(marcao,'shock');place(ze,8.4,2.4,-1.4);setAct(ze,'hold',{hold:'cheer'});
  ${HIDE}
  shot({set:'rua',at:()=>[CAR.x+.3,CAR.y+1.6,CAR.z],d:7.5,az:30,el:2,fov:44,cut:true});return 1})()`,
  B:`(()=>{mise('rua',[tiao]);look(tiao,'base');FIXRAMP();GAP.visible=true;CONES.forEach((c,i)=>{c.g.visible=true;c.g.position.set(-2.4+i*.45,1.2+(i%4)*.9,-1.6+(i%3)*.8);c.g.rotation.set(i,i*.7,i*1.3);});
  carShow(true);carSet(-2.2,0,0);CAR.pitch=.1;CAR.wob=0;
  place(tiao,0,0,0);driverCtl();setAct(tiao,'drivescared');setMood(tiao,'shock');tiao.S.look='cam';
  ${HIDE}
  shot({set:'rua',at:()=>[CAR.x+.1,CAR.y+1.5,CAR.z],d:3.0,az:52,el:3,fov:38,cut:true});return 1})()`};
 await p.evaluate(js[VAR]);
 await p.evaluate(()=>window.__vstep(40,false));
 await p.evaluate(()=>window.__vstep(1,true));
 const el=await p.$('#stage');await el.screenshot({path:OUT,type:'png'});await b.close();console.log('ok');})();
