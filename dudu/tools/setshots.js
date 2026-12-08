// uso (dentro do workspace): SETS_CFG='[{"set":"padaria","cams":[{"n":"a","at":[0,1.3,0],"d":8,"az":0,"el":6,"fov":50}]}]' OUT=dir DSF=1 node setshots.js
const {chromium}=require('playwright');
(async()=>{const OUT=process.env.OUT;const CFG=JSON.parse(process.env.SETS_CFG);const DSF=+(process.env.DSF||1);const V=!!process.env.VERT;
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:V?{width:360,height:640}:{width:640,height:360},deviceScaleFactor:DSF});p.on('pageerror',e=>console.log('PE',e.message));
 await p.addInitScript(()=>{Object.defineProperty(window,'__freeze',{get:()=>true,set:()=>{},configurable:true});window.__maxPR=4;let a=1234567;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};});
 await p.goto('file://'+process.cwd()+'/index.html?only=ZZ'+(V?'&v=1':''));await p.waitForFunction(()=>window.__ready,null,{timeout:60000});await p.waitForTimeout(500);
 await p.addStyleTag({content:'#stage>*:not(canvas){display:none!important} .hud9,#cap,#chap,#end{display:none!important}'});
 for(const S of CFG){
  await p.evaluate((n)=>{hideAll();useSet(n);},S.set);
  for(const c of S.cams){
   await p.evaluate((c)=>{PART.pts.visible=false;shot(Object.assign({rate:0,cut:true},c));},c);
   await p.evaluate(()=>window.__vstep(6,false));
   await p.evaluate(()=>window.__vstep(1,true));
   const el=await p.$('#stage');await el.screenshot({path:`${OUT}/${S.set}_${c.n}.jpg`,type:'jpeg',quality:93});
  }
  console.log('ok',S.set);
 }
 await b.close();})();
