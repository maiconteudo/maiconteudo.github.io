// uso: SHOTS='[{"n":"dudu_front","ch":"DU","face":0,"cam":{...},"p":{...}}]' node charsheet.js OUTDIR
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const OUT=process.argv[2]||'../cs';const SH=JSON.parse(process.env.SHOTS);const Q=process.env.Q||'?only=ZZ&v=1';const DSF=+(process.env.DSF||3);
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:360,height:640},deviceScaleFactor:DSF});
 p.on('pageerror',e=>console.log('PE',e.message));
 await p.addInitScript(()=>{Object.defineProperty(window,'__freeze',{get:()=>true,set:()=>{},configurable:true});window.__maxPR=3;let a=1234567;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};});
 await p.goto('file://'+process.cwd()+'/index.html'+Q);await p.waitForFunction(()=>window.__ready,null,{timeout:60000});
 await p.evaluate(()=>Promise.all([document.fonts.load('700 20px Fredoka')]).then(()=>document.fonts.ready)).catch(()=>{});await p.waitForTimeout(800);await p.evaluate(()=>window.__vstep(30,false));
 await p.addStyleTag({content:'#stage>*:not(canvas){display:none!important} .hud9,#cap,#chap,#end{display:none!important}'});
 for(const s of SH){
  await p.evaluate((s)=>{
   hideAll();for(const k in SETS)SETS[k].group.visible=false;scene.fog=null;
   const C=({DU:()=>DU,NE:()=>NE,ze:()=>ze,marcao:()=>marcao,vera:()=>vera,lia:()=>lia})[s.ch]();
   CHARS.forEach(c=>c.root.visible=false);C.root.visible=true;C.hvInit=false;
   if(C.blob)C.blob.visible=false;
   {const chain=[];for(let q=C.root;q&&q!==scene;q=q.parent)chain.push(q);let par=scene;
    for(let i=chain.length-1;i>=0;i--){par.children.forEach(o=>{if(o!==chain[i]&&!o.isLight)o.visible=false;});chain[i].visible=true;par=chain[i];}}
   place(C,0,0,s.face||0);C.S.x=0;C.S.z=0;
   const f=s.face||0;C.S.look=s.look==='cam'?'cam':[Math.sin(f)*6,Math.cos(f)*6];
   const P=Object.assign({side:0,lean:0,htilt:0,mouth:'smile',eo:1,lid:.1,ba:0,by:0,lookX:0,lookY:0,blush:.35},s.p||{});
   ACTS.cs={dur:Infinity,f:(t,Cc)=>Object.assign({},idleF(0,Cc),P)};setAct(C,'cs');
   cut(Object.assign({rate:0},s.cam));
  },s);
  await p.evaluate(()=>window.__vstep(24,false));
  for(const [tag,col] of [['w',0xffffff],['k',0x000000]]){
   await p.evaluate((col)=>{scene.background=new THREE.Color(col);renderer.setClearColor(col,1);window.__vstep(1,true);},col);
   const el=await p.$('#stage');await el.screenshot({path:`${OUT}/${s.n}_${tag}.png`,type:'png'});
  }
  console.log('ok',s.n);
 }
 await b.close();})();
