// uso: [VERT=1] CFG='{...}' node thumb9.js out.jpg   (Ep.9 — thumb SEM texto)
const {chromium}=require('playwright');
(async()=>{const V=process.env.VERT?1:0;const CFG=JSON.parse(process.env.CFG||'{}');const DSF=+(process.env.DSF||3);
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:V?{width:360,height:640}:{width:640,height:360},deviceScaleFactor:DSF});
 p.on('pageerror',e=>console.log('PE',e.message));
 await p.route('**/three.min.js',r=>r.fulfill({path:__dirname+'/three.min.js',contentType:'application/javascript'}));
 await p.addInitScript(()=>{Object.defineProperty(window,'__freeze',{get:()=>true,set:()=>{},configurable:true});window.__maxPR=3;let a=1234567;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};});
 await p.goto('file://'+__dirname+'/index.html?only=sZ'+(V?'&v=1':''));await p.waitForFunction(()=>window.__ready);await p.evaluate(()=>Promise.all([document.fonts.load('700 20px Fredoka'),document.fonts.load('500 20px Fredoka'),document.fonts.load('20px Anton')]).then(()=>document.fonts.ready)).catch(()=>{});await p.waitForTimeout(1200);
 await p.addStyleTag({content:'.hud9,#bag,#ent,#volt,#gps,#rate,#paper,#cap,#sfxT,#chap,#end,#rew,#stamp,#pop,#money,#night,#fil,#pa,#tem{display:none!important}'});
 await p.evaluate(()=>window.__vstep(20,false));
 await p.evaluate(([V,C])=>{
  stageBase();setDusk(C.dusk===undefined?.3:C.dusk);night(false);traffic({av:false,rn:false,rs:false,r:false});
  ACTS.thumbRide={dur:Infinity,f:(t,Cc)=>Object.assign({},ACTS.ride9.f(t,Cc),C.face||{mouth:'worried',eo:1.3,lid:0,ba:-12,by:-9,ps:.7,sweat:true})};
  const mx=C.mx===undefined?32:C.mx,mz=C.mz===undefined?(R1-1.2):C.mz;
  motoAt(mx,mz,C.yaw===undefined?Math.PI+.35:C.yaw);show(DU);mount();setAct(DU,'thumbRide');MT.eng=true;MT.blink=0;
  DU.S.look='cam';
  if(C.storm!==false){const s=C.storm||[8,-118,26];CITY.storm.place(s[0],s[1],s[2]);CITY.storm.show(true);}
  const cam=C.cam||(V?{at:[mx-.3,1.18,mz],d:3.3,az:-50,el:5,fov:44}:{at:[mx-.4,1.25,mz],d:4.4,az:-48,el:4,fov:38});
  cut(Object.assign({},cam,{rate:0}));
  if(C.grassDy!==undefined){scene.traverse(o=>{if(o.isMesh&&o.geometry&&o.geometry.boundingSphere&&o.geometry.boundingSphere.radius>400)o.position.y=C.grassDy;});}
  if(C.hideGrass){scene.traverse(o=>{if(o.isMesh&&o.geometry&&o.geometry.boundingSphere&&o.geometry.boundingSphere.radius>400)o.visible=false;});}
  window.__vstep(1,true);
 },[V,CFG]);
 await p.evaluate(()=>window.__vstep(14,false));
 await p.evaluate(()=>window.__vstep(1,true));
 const el=await p.$('#stage');await el.screenshot({path:process.argv[2],type:'jpeg',quality:94});
 await b.close();})();
