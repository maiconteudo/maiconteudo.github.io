const SHORT=new URLSearchParams(location.search).get('short')==='1';
/* ===== EPISÓDIO 6 — "Vida doDudu: Novato sempre leva a culpa?" (1º dia no escritório) ===== */
const W=s=>sleep(s);
const DM=o=>{if(o.d)o=Object.assign({},o,{d:o.d*(o.d<6?1.32:1.12)});return o;};
const cut=o=>shot(Object.assign({},DM(o),{cut:true}));
const go=o=>shot(Object.assign({},DM(o),{cut:false}));
const cutR=o=>shot(Object.assign({},o,{cut:true}));
const EZ=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
function on(f){everyFrame.push(f);return f;}
function off(f){const i=everyFrame.indexOf(f);if(i>=0)everyFrame.splice(i,1);}
/* elenco extra: Tales (o novo novato do final) */
const tales=regChar(makeChar({name:'tales',label:'TALES',skin:0xf0c49c,top:0x2fa6a0,torsoStyle:'shirt',pants:0x3a3f50,shoe:0xf2f2f2,sole:0x2a2530,scale:.99,glasses:0x2a5fd6,hair:{style:'short',color:0x6b3b1e},cheek:0xf08a7a}));
const DU=dudu,NE=neide,MA=marcao,VE=vera,TA=tales;
const think=id=>{window.__sfxlog.push(['voice',+simT.toFixed(3),id]);showCap(SCRIPT[id],VOICE.durs[id],'',true);return sleep(VOICE.durs[id]+.1);};
const setMood=(C,m)=>{C.S.mood=m;};
/* HUD: Culpômetro */
let CULPA=0;
function culpa(p,bump){CULPA=p;const c=$('culpa');c.classList.add('on');c.classList.remove('c1','c2','c3','c4');c.classList.add(p<30?'c1':p<60?'c2':p<90?'c3':'c4');
  $('cp').textContent=p+'%';$('cpb').style.width=p+'%';if(bump!==false){c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump');}}
function culpaOff(){$('culpa').classList.remove('on');}
function clockShow(v){$('clock').classList.toggle('on',v);}
function clockTxt(t){$('ck').textContent=t;}
function shades(C,k){const sg=C.shadesG;if(!sg)return;sg.position.set(0,.205+(.016-.205)*k,.246+(.312-.246)*k);sg.rotation.x=-.58*(1-k);}
/* adereços */
function mkYog(label){const g=new THREE.Group();const c=new THREE.Mesh(new THREE.CylinderGeometry(.05,.038,.1,14),toon(0xff7aa8));ink(c,.008);g.add(c);
  const lid=new THREE.Mesh(new THREE.CylinderGeometry(.052,.052,.012,14),toon(0xffffff));lid.position.y=.056;g.add(lid);
  const lb=new THREE.Mesh(new THREE.PlaneGeometry(.075,.05),new THREE.MeshLambertMaterial({map:ctex(75,50,(c2,W,H)=>{c2.fillStyle='#fff';c2.fillRect(0,0,W,H);c2.fillStyle='#d6336c';c2.font='700 15px Fredoka,Arial Black,sans-serif';c2.textAlign='center';c2.fillText(label||'MORANGO',W/2,20);c2.font='700 11px Fredoka,Arial,sans-serif';c2.fillText('iogurte',W/2,38);})}));lb.position.set(0,0,.047);g.add(lb);return g;}
function mkBag(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(.26,.2,.1),toon(0x7a3a55));ink(b,.01);g.add(b);const h=new THREE.Mesh(new THREE.TorusGeometry(.07,.011,8,14,Math.PI),toon(0x4a2236));h.position.y=.1;g.add(h);return g;}
const PR={yog:mkYog('MORANGO'),yog2:mkYog('MORANGO'),bag:mkBag()};
function giveProps(){[DU,NE,MA,VE,TA].forEach(c=>{detachProps(c);if(c.propR){c.pel.remove(c.propR.obj);c.propR=null;}c.S.carry=null;});}
function stageBase(){
  hideAll();useSet('escritorio');OFC.door(0);OFC.wifi(true);OFC.cafeDisp('PRONTO');OFC.smokeOn=false;OFC.fdoorSet(0);OFC.sheetsReset();OFC.trophy.visible=false;
  OFC.chairM.position.set(2.5,0,-3.35);OFC.cableSet(1.78);OFC.plug.position.y=.03;OFC.plug.rotation.set(0,0,0);OFC.pled.material.color.setHex(0x42ff7a);OFC.clock(9,0);
  [DU,NE,MA,VE,TA].forEach(c=>{show(c);c.S.frozen=false;c.S.carry=null;c.S.look=null;c.S.mood=null;c.S.stars=false;detachProps(c);c.P.rot=0;c.SPR.rot&&c.SPR.rot.snap(0);setAct(c,'idle');c.S.speed=1;c.S.noSep=false;});
  look(DU,'base');shades(DU,0);
  show(VE,false);show(NE,false);show(MA,false);show(TA,false);
  culpaOff();clockShow(false);clockTxt('SEG 9:00');giveProps();
}
function route(C,pts,speed){let i=0;const pr=setAct(C,'walk',{to:pts[0],speed:speed||1});
  if(pts.length>1){const f=on(()=>{const S=C.S;if(S.act!=='walk'){off(f);return;}if(i<pts.length-1&&Math.hypot(pts[i][0]-S.x,pts[i][1]-S.z)<.32){i++;S.walkTarget=pts[i];}if(i>=pts.length-1)off(f);});}
  return pr;}
const closeOn=(C,o)=>{o=Object.assign({at:C,h:1.2,d:2.5,az:0,el:3,fov:34,rate:0},o||{});
  const dd=o.d*(o.d<6?1.32:1.12),ce=Math.cos(o.el*Math.PI/180),others=CHARS.filter(c=>c!==C&&c.root.visible);
  const ok=a=>{const r=a*Math.PI/180,cx=C.S.x+Math.sin(r)*ce*dd,cz=C.S.z+Math.cos(r)*ce*dd;
    if(cx<-5.1||cx>5.1||cz>6.0||cz<-4.8)return false;
    for(const X of others){const dx=X.S.x-C.S.x,dz=X.S.z-C.S.z,vx=cx-C.S.x,vz=cz-C.S.z,L2=vx*vx+vz*vz;
      let t=Math.max(0,Math.min(1,(dx*vx+dz*vz)/L2));const px=C.S.x+vx*t-X.S.x,pz=C.S.z+vz*t-X.S.z;
      if(Math.hypot(px,pz)<.95)return false;if(Math.hypot(cx-X.S.x,cz-X.S.z)<1.2)return false;}
    return true;};
  let best=o.az;if(!ok(o.az)){let f=false;for(let k=1;k<=18&&!f;k++)for(const sg of [1,-1]){const a=o.az+sg*k*10;if(ok(a)){best=a;f=true;break;}}}
  o.az=best;return cut(o);};
const faceCam=(...Cs)=>Cs.forEach(c=>faceTo(c,c.S.x,c.S.z+10));
/* a cadeira do Marcão rola sobre o cabo e desliga o Wi-Fi */
async function chairRoll(){
  sfx('chair',1);
  const x0=2.5,x1=1.75;await anim(.9,(e)=>{OFC.chairM.position.x=x0+(x1-x0)*e;},EZ);
  sfx('plug',1);OFC.cableSet(1.45);OFC.plug.position.y=.12;OFC.plug.rotation.z=.8;OFC.wifi(false);
}
/* ===== ATO A: chegada, Wi-Fi cai ===== */
async function sA(){
  stageBase();clockShow(true);
  place(DU,0,7.3,Math.PI);show(DU);
  place(VE,1.3,3.1,0);show(VE);faceTo(VE,0,6.5);
  place(MA,3.0,-2.7,0);show(MA);place(NE,-3.0,-1.8,0);show(NE);
  chapter('SEGUNDA-FEIRA','9:00',2.3);
  cut({at:[0,1.25,6.0],d:4.4,az:180,el:3,fov:38,rate:0});
  sfx('ding',1);
  const p1=think('A01');
  await W(.35);anim(1.1,e=>OFC.door(e),EZ);
  await W(.55);
  const wk=route(DU,[[0,3.5]]);
  go({at:[0,1.25,5.0],d:4.4,az:180,el:3,fov:38,rate:0});
  await W(2.0);
  DU.S.look=VE;go({at:[.3,1.25,4.0],d:4.0,az:200,el:3,fov:38,rate:0});
  await Promise.all([p1,wk]);
  // Vera apresenta o RH
  culpa(0,false);
  faceTo(DU,VE.S.x,VE.S.z);DU.S.look=VE;VE.S.look=DU;
  closeOn(VE,{az:-40,d:2.5});setAct(VE,'wave');
  const p2=say(VE,'A02');
  await W(4.4);setAct(VE,'idle');
  closeOn(DU,{az:24,d:2.5});setMood(DU,'sad');DU.S.look='cam';
  await p2;
  const p3=say(DU,'A03');setAct(DU,'shrug');await p3;setMood(DU,null);
  closeOn(VE,{az:-20,d:2.5});const p4=say(VE,'A04');setAct(VE,'shrug');await p4;
  // sua mesa
  const p5=say(VE,'A05');setAct(VE,'point');faceTo(VE,-.4,-2);
  cut({at:[-.2,1.3,-.6],d:4.6,az:8,el:6,fov:48,rate:0});
  const wk2=route(DU,[[-.4,-.55]]);
  await W(2.6);setAct(VE,'idle');VE.S.look=DU;
  go({at:[-.4,1.2,-.4],d:5.0,az:10,el:4,fov:38,rate:0});
  await Promise.all([p5,wk2]);
  // conectar no Wi-Fi
  faceTo(DU,-.4,-2);DU.S.look=null;
  closeOn(DU,{az:-28,d:2.6});setAct(DU,'press');
  const p6=think('A06');
  await W(3.0);
  cut({at:[-.4,1.1,-2.0],d:2.3,az:38,el:6,fov:34,rate:0});
  await p6;
  // a internet cai (e a causa aparece por 2 segundos)
  setAct(DU,'idle');
  cut({at:[2.1,.45,-3.35],d:2.3,az:-15,el:14,fov:36,rate:0});
  await chairRoll();
  culpa(15);onomato('SEM SINAL!');sfx('wifidown',1);window.shake=1.2;
  await W(.9);
  cut({at:[-.4,1.1,-2.0],d:2.2,az:-38,el:6,fov:34,rate:0});
  await W(1.1);
  // reações
  [MA,NE,VE].forEach(c=>{c.S.look=DU;});
  closeOn(MA,{az:12,d:2.6});MA.S.look=null;faceTo(MA,0,10);
  const p7=say(MA,'A07');await p7;
  closeOn(NE,{az:-14,d:2.6});NE.S.look=null;faceTo(NE,0,10);
  const p8=say(NE,'A08');await p8;
  closeOn(VE,{az:-18,d:2.6});VE.S.look=DU;
  const p9=say(VE,'A09');await p9;
  closeOn(DU,{az:14,d:2.5});DU.S.look='cam';setAct(DU,'tense');
  const p10=think('A10');
  await W(1.6);DU.S.look=MA;await W(1.2);DU.S.look=NE;await W(1.0);DU.S.look='cam';
  await p10;culpa(25);
  const p11=say(DU,'A11');setAct(DU,'shrug');
  closeOn(DU,{az:-10,d:2.3});await p11;
  cut({at:[-.4,1.2,-.8],d:4.6,az:0,el:5,fov:48,rate:0});
  [MA,NE,VE].forEach(c=>{c.S.look=DU;});
  const p12=say(VE,'A12');
  await W(.6);closeOn(VE,{az:-18,d:2.6});await p12;
  go({at:[0,1.3,-.8],d:4.6,az:0,el:5,fov:48,rate:0});
  await W(1.0);
}
/* ===== ATO B: a cafeteira ===== */
async function sB(){
  stageBase();clockShow(true);culpa(25,false);
  place(DU,-.4,-.2,0);place(MA,1.2,.6,0);show(MA);place(NE,-1.9,.4,0);show(NE);place(VE,.3,2.0,0);show(VE);
  [MA,NE,VE].forEach(c=>{c.S.look=DU;});faceTo(DU,1.2,.6);
  closeOn(MA,{az:-16,d:2.7});
  const p1=say(MA,'B01');setAct(MA,'hold',{hold:'cheer'});
  await W(3.2);setAct(MA,'idle');
  cut({at:[.4,1.25,-.6],d:4.6,az:5,el:4,fov:48,rate:0});
  await p1;
  // Dudu vai até a máquina
  [MA,NE,VE].forEach(c=>{c.S.look=null;});
  const p2=think('B02');
  const wk=route(DU,[[-2.6,-.4],[-4.5,-1.7]]);
  route(NE,[[-3.5,-3.0]],.9);route(MA,[[-3.3,-.3]],.85);route(VE,[[-3.4,1.2]],.8);
  cut({at:[-2.3,1.2,-.5],d:5.6,az:62,el:4,fov:38,rate:0});
  await W(1.8);
  go({at:[-3.8,1.2,-1.3],d:4.2,az:78,el:3,fov:36,rate:0});
  await Promise.all([p2,wk]);
  faceTo(DU,-5.4,-2.0);
  // aperta o botão
  cut({at:[-5.0,1.05,-1.9],d:2.6,az:82,el:4,fov:34,rate:0});
  setAct(DU,'press');
  for(let i=0;i<3;i++){sfx('press',.8);await W(.4);}
  setAct(DU,'idle');
  await W(.35);
  OFC.smokeOn=true;OFC.cafeDisp('ERRO 404\nCAFÉ NÃO\nENCONTRADO','#ff5a4a');sfx('error',1);sfx('poof',1);onomato('PUFF!');window.shake=1.4;
  go({at:[-5.0,1.05,-1.9],d:2.2,az:78,el:5,fov:32,rate:0});
  await W(1.5);
  closeOn(NE,{az:70,d:2.6});NE.S.look=null;faceTo(NE,-5.4,-2.0);
  const p3=say(NE,'B03');await p3;
  closeOn(MA,{az:60,d:2.7});MA.S.look=DU;faceTo(MA,-4.5,-1.7);
  const p4=say(MA,'B04');setAct(MA,'point');await p4;setAct(MA,'idle');culpa(45);
  cut({at:[-4.5,1.2,-1.7],d:2.5,az:84,el:3,fov:34,rate:0});DU.S.look='cam';setAct(DU,'hold',{hold:'shock'});
  const p5=say(DU,'B05');await p5;
  const p6=think('B06');
  setAct(DU,'shrug');
  go({at:[-4.6,1.2,-1.7],d:2.2,az:80,el:2,fov:30,rate:0});
  await W(3.0);
  place(DU,-4.2,-.2,.9);
  cut({at:[-5.4,.85,-2.0],d:1.9,az:94,el:4,fov:30,rate:0});   // a garantia (pista!)
  await p6;
}
/* ===== ATO C: o iogurte ===== */
async function sC(){
  stageBase();clockShow(true);culpa(45,false);
  OFC.cafeDisp('ERRO 404\nCAFÉ NÃO\nENCONTRADO','#ff5a4a');OFC.smokeOn=true;
  place(NE,-4.4,.7,-Math.PI/2);show(NE);OFC.fdoorSet(1);
  place(DU,-1.8,.4,0);show(DU);DU.pel.add(PR.yog);DU.propR={obj:PR.yog,off:[0,-.01,.07]};
  place(MA,-3.0,-1.0,0);show(MA);place(VE,-.5,1.9,0);show(VE);
  // Neide na geladeira (perfil)
  cut({at:[-4.8,1.25,.8],d:3.0,az:30,el:3,fov:36,rate:0});
  NE.S.look=null;
  await W(1.0);
  faceTo(NE,-1.5,.5);setAct(NE,'hold',{hold:'shock'});
  const p1=say(NE,'C01');
  await W(3.6);
  closeOn(NE,{az:70,d:2.5});
  await p1;setAct(NE,'idle');
  [MA,NE,VE].forEach(c=>{c.S.look=DU;});
  closeOn(VE,{az:-14,d:2.5});VE.S.look=null;faceTo(VE,DU.S.x,DU.S.z);
  const p2=say(VE,'C02');await p2;
  cut({at:[-1.8,1.05,.4],d:2.4,az:8,el:6,fov:34,rate:0});setMood(DU,'sad');DU.S.look='cam';
  const p3=say(DU,'C03');setAct(DU,'shrug');await p3;setMood(DU,null);
  // zoom no iogurte
  cut({at:[-1.75,1.0,.55],d:1.5,az:10,el:3,fov:30,rate:0});
  const p4=think('C04');
  await W(2.0);
  closeOn(DU,{az:-8,d:2.4});DU.S.look='cam';setAct(DU,'tense');
  await p4;
  closeOn(NE,{az:60,d:2.5});NE.S.look=DU;faceTo(NE,DU.S.x,DU.S.z);
  setAct(NE,'hold',{hold:'point'});
  culpa(65);
  const p5=say(NE,'C05');await p5;setAct(NE,'idle');
}
/* ===== ATO D: a impressora ===== */
async function sD(){
  stageBase();clockShow(true);culpa(SHORT?45:65,false);
  place(DU,-.2,.5,0);place(MA,1.2,1.0,0);show(MA);place(NE,-1.6,1.6,0);show(NE);place(VE,.4,2.4,0);show(VE);
  if(!SHORT){DU.pel.add(PR.yog);DU.propR={obj:PR.yog,off:[0,-.01,.07]};}
  OFC.cafeDisp('ERRO 404\nCAFÉ NÃO\nENCONTRADO','#ff5a4a');OFC.smokeOn=true;
  faceTo(DU,1.2,1.0);[MA,NE,VE].forEach(c=>{c.S.look=DU;});
  closeOn(MA,{az:-16,d:2.7});MA.S.look=null;faceTo(MA,-.2,.5);
  const p1=say(MA,'D01');setAct(MA,'point');await p1;setAct(MA,'idle');
  // Dudu vai imprimir
  [MA,NE,VE].forEach(c=>{c.S.look=null;});
  const wk=route(DU,[[2.2,.2],[4.3,-1.0]]);
  route(MA,[[2.6,.9]],.9);route(NE,[[1.8,-1.8]],.8);route(VE,[[1.0,1.9]],.8);
  cut({at:[2.0,1.25,-.4],d:4.6,az:-20,el:4,fov:48,rate:0});
  await wk;faceTo(DU,5.5,-1.0);
  cut({at:[4.9,1.1,-1.0],d:3.0,az:-80,el:4,fov:34,rate:0});
  setAct(DU,'press');sfx('press',.8);await W(.45);setAct(DU,'idle');
  await W(.4);
  // chuva de papel
  OFC.printBurst(47,.07);
  go({at:[4.9,1.1,-1.0],d:3.3,az:-72,el:5,fov:36,rate:0});
  await W(1.2);
  [MA,NE,VE].forEach(c=>{c.S.look=DU;});
  cut({at:[3.4,1.2,-.4],d:6.2,az:-45,el:5,fov:38,rate:0});
  await W(1.3);
  closeOn(MA,{az:-50,d:2.7});MA.S.look=null;faceTo(MA,4.3,-1.0);
  const p2=say(MA,'D02');setAct(MA,'hold',{hold:'shock'});await p2;setAct(MA,'idle');
  closeOn(DU,{az:-8,d:2.5});DU.S.look='cam';setAct(DU,'tense');
  const p3=think('D03');
  await W(1.6);
  cut({at:[3.6,1.2,-.6],d:5.8,az:-65,el:5,fov:40,rate:0});[MA,NE,VE].forEach(c=>{c.S.look=DU;});
  culpa(85);await W(1.4);
  closeOn(DU,{az:-4,d:2.4});
  await p3;
  closeOn(VE,{az:-70,d:2.7});VE.S.look=DU;faceTo(VE,4.3,-1.0);
  const p4=say(VE,'D04');
  await W(2.6);
  culpa(100);sfx('siren',1);flash(.5);window.shake=1.0;
  await p4;
}
/* folhas já caídas no chão (a partir do Ato E) */
function sheetsPile(){const r=rnd(31);OFC.sheets.forEach((m,i)=>{m.visible=true;const tx=3.4+r()*1.7,tz=-2.8+r()*3.2,spin=(r()-.5)*7,rz=(r()-.5)*3;m.position.set(tx,.012+i*.0009,tz);m.rotation.set(-Math.PI/2,spin,rz*.2);});}
function offClear(){OFC.cableSet(1.78);OFC.plug.position.y=.03;OFC.plug.rotation.set(0,0,0);OFC.chairM.position.set(2.5,0,-3.35);OFC.wifi(true);}
/* ===== ATO E: a defesa ===== */
async function sE(){
  stageBase();clockShow(true);culpa(100,false);
  OFC.cafeDisp('ERRO 404\nCAFÉ NÃO\nENCONTRADO','#ff5a4a');OFC.smokeOn=true;sheetsPile();OFC.wifi(false);OFC.cableSet(1.45);OFC.plug.position.y=.12;OFC.plug.rotation.z=.8;OFC.chairM.position.x=1.75;
  place(DU,-.2,.6,0);place(VE,-2.2,2.4,0);show(VE);place(MA,2.1,2.0,0);show(MA);place(NE,.2,3.8,0);show(NE);
  [MA,NE,VE].forEach(c=>{c.S.look=DU;});
  closeOn(DU,{az:30,d:2.6});DU.S.look='cam';setAct(DU,'hold',{hold:'angry'});
  const p1=say(DU,'E01');await p1;setAct(DU,'idle');
  closeOn(VE,{az:-32,d:2.6});VE.S.look=DU;faceTo(VE,DU.S.x,DU.S.z);setAct(VE,'hold',{hold:'point'});
  const p2=say(VE,'E02');await W(.7);sfx('bang',1);window.shake=1.2;await p2;setAct(VE,'idle');
  // PROVA A: a internet / a cadeira
  onomato('PROVA A!');sfx('ding',1);
  const p3=say(DU,'E03');
  cut({at:[.4,1.2,0],d:4.2,az:-10,el:4,fov:38,rate:0});
  const wk=route(DU,[[1.4,-1.0],[2.4,-2.3]]);
  route(MA,[[3.5,-1.6]],.85);route(VE,[[.8,-1.2]],.8);route(NE,[[-1.0,-.3]],.8);
  await W(1.5);
  go({at:[2.2,1.0,-2.6],d:5.0,az:-24,el:5,fov:38,rate:0});
  await wk;faceTo(DU,2.5,-3.35);
  OFC.wifi(true);offClear();
  cut({at:[2.1,.55,-3.35],d:2.9,az:22,el:8,fov:36,rate:0});
  await W(.6);setAct(DU,'point');
  await W(.7);
  setAct(DU,'idle');await chairRoll();sfx('wifidown',1);window.shake=.8;
  await W(.6);
  culpa(70);
  await p3;
  closeOn(MA,{az:30,d:2.7});MA.S.look='cam';
  const p4=say(MA,'E04');setAct(MA,'shrug');await p4;
  // PROVA B: a cafeteira (garantia)
  onomato('PROVA B!');sfx('ding',1);
  place(DU,-4.4,-1.6,Math.PI/2);faceTo(DU,-5.4,-2.0);
  const p5=say(DU,'E05');
  cut({at:[-5.0,1.0,-1.9],d:2.8,az:88,el:4,fov:34,rate:0});
  await W(2.0);setAct(DU,'point');
  go({at:[-5.35,.85,-2.0],d:2.0,az:94,el:4,fov:30,rate:0});
  await W(2.6);
  cut({at:[-4.7,1.15,-1.7],d:2.6,az:84,el:3,fov:34,rate:0});setAct(DU,'idle');DU.S.look='cam';
  culpa(45);
  await p5;
  if(!SHORT){
  // PROVA C: a bolsa
  onomato('PROVA C!');sfx('ding',1);
  place(NE,-3.3,-2.2,0);attachBoth(NE,PR.bag,[0,-.02,.17],null);NE.S.carry='box';place(DU,-1.8,-1.4,0);faceTo(DU,-3.3,-2.2);DU.S.look=NE;faceTo(NE,-1.8,-1.4);NE.S.look=DU;
  const p6=say(DU,'E06');setAct(DU,'point');
  cut({at:[-2.5,1.2,-1.8],d:4.4,az:8,el:4,fov:38,rate:0});
  await p6;setAct(DU,'idle');
  closeOn(NE,{az:-12,d:2.6});NE.S.look='cam';setMood(NE,'sad');
  detachProps(NE);NE.S.carry=null;NE.pel.add(PR.yog2);NE.propR={obj:PR.yog2,off:[0,-.01,.07]};
  const p7=say(NE,'E07');setAct(NE,'shrug');sfx('pop',.9);await p7;setMood(NE,null);setAct(NE,'idle');
  culpa(25);
  }
  // PROVA D: as 47 cópias
  onomato('PROVA D!');sfx('ding',1);
  place(DU,4.3,-1.0,-Math.PI/2);place(MA,2.9,-.4,Math.PI/2);faceTo(DU,2.9,-.4);DU.S.look=MA;MA.S.look=DU;
  const p8=say(DU,'E08');setAct(DU,'point');
  cut({at:[3.6,1.2,-.7],d:4.6,az:-70,el:5,fov:38,rate:0});
  await W(3.4);
  closeOn(DU,{az:-40,d:2.5});
  await p8;setAct(DU,'idle');
  closeOn(MA,{az:-52,d:2.7});MA.S.look='cam';setMood(MA,'sad');
  const p9=say(MA,'E09');setAct(MA,'shrug');await p9;setMood(MA,null);
  culpa(0);sfx('ding',1);
  place(DU,.0,1.0,0);closeOn(DU,{az:6,d:2.6});DU.S.look='cam';setAct(DU,'hold',{hold:'proud'});
  const p10=think('E10');await p10;
}
/* ===== ATO F: desfecho ===== */
async function sF(){
  stageBase();clockShow(true);culpa(0,false);
  sheetsPile();OFC.smokeOn=true;OFC.cafeDisp('ERRO 404\nCAFÉ NÃO\nENCONTRADO','#ff5a4a');
  place(DU,-.6,.8,0);place(MA,1.5,1.1,0);show(MA);place(NE,-2.6,1.4,0);show(NE);place(VE,.4,2.7,0);show(VE);
  [MA,NE,VE].forEach(c=>{c.S.look=VE;});DU.S.look=VE;
  closeOn(VE,{az:-18,d:2.6});VE.S.look=null;faceTo(VE,-.6,.8);
  const p1=say(VE,'F01');setAct(VE,'hold',{hold:'proud'});await p1;setAct(VE,'idle');
  closeOn(DU,{az:16,d:2.5});DU.S.look='cam';
  const p2=say(DU,'F02');setAct(DU,'hold',{hold:'shock'});await p2;setAct(DU,'idle');
  closeOn(VE,{az:-14,d:2.6});VE.S.look='cam';
  const p3=say(VE,'F03');setMood(VE,'happy');await p3;setMood(VE,null);
  // Marcão abraça (a dois metros, sem fundir)
  cut({at:[.4,1.2,.9],d:4.3,az:-6,el:4,fov:38,rate:0});
  const wk=route(MA,[[.55,.85]],.9);
  const p4=say(MA,'F04');
  await wk;faceTo(MA,-.6,.8);faceTo(DU,.55,.85);DU.S.look=MA;
  setAct(MA,'hold',{hold:'cheer'});setAct(DU,'shrug');
  await W(2.2);closeOn(MA,{az:-28,d:2.8});
  await W(2.2);cut({at:[-.1,1.2,.9],d:4.0,az:12,el:4,fov:36,rate:0});
  await p4;setAct(MA,'idle');
  closeOn(DU,{az:10,d:2.5});DU.S.look='cam';setAct(DU,'idle');setMood(DU,'sad');
  const p5=think('F05');await p5;setMood(DU,null);
  await W(.4);
}
/* ===== ATO G: terça-feira (o novo novato) ===== */
async function sG(){
  stageBase();clockShow(true);clockTxt('TER 9:00');
  $('culpa').querySelector('em').textContent='CULPÔMETRO';culpa(0,false);culpaOff();
  place(TA,0,7.3,Math.PI);show(TA);
  place(VE,1.3,3.1,0);show(VE);faceTo(VE,0,6.5);
  place(DU,-1.7,.3,0);faceTo(DU,0,3);DU.S.look=null;
  place(MA,3.0,-2.7,0);show(MA);place(NE,-3.0,-1.8,0);show(NE);
  chapter('TERÇA-FEIRA','9:00',2.3);
  cut({at:[0,1.25,6.0],d:4.4,az:180,el:3,fov:38,rate:0});
  sfx('ding',1);
  const p1=say(VE,'G01');
  await W(.35);anim(1.1,e=>OFC.door(e),EZ);
  await W(.6);
  const wk=route(TA,[[.1,3.4]],.9);
  go({at:[.3,1.25,5.0],d:4.4,az:195,el:3,fov:38,rate:0});
  await W(2.2);
  closeOn(VE,{az:-22,d:2.5});VE.S.look=TA;faceTo(VE,.1,3.4);
  await Promise.all([p1,wk]);
  faceTo(TA,VE.S.x,VE.S.z);TA.S.look=VE;
  closeOn(TA,{az:22,d:2.4});TA.S.look='cam';
  const p2=say(TA,'G02');setAct(TA,'shrug');await p2;
  closeOn(VE,{az:-18,d:2.5});VE.S.look=TA;
  const p3=say(VE,'G03');await p3;
  // a cadeira de novo
  cut({at:[2.1,.45,-3.35],d:2.3,az:-15,el:14,fov:36,rate:0});
  await chairRoll();onomato('SEM SINAL!');sfx('wifidown',1);window.shake=1.0;
  await W(.6);
  closeOn(NE,{az:-14,d:2.6});NE.S.look=null;faceTo(NE,0,10);
  const p4=say(NE,'G04');await p4;
  // Dudu desconfia
  $('culpa').querySelector('em').textContent='CULPÔMETRO: TALES';
  closeOn(DU,{az:12,d:2.4});DU.S.look='cam';setAct(DU,'tense');
  await W(.5);
  const p5=say(DU,'G05');
  const wk2=route(DU,[[-.1,1.0]],.6);
  go({at:[0,1.2,1.5],d:5.6,az:6,el:4,fov:38,rate:0});
  await p5;await wk2;
  faceTo(DU,.1,3.4);DU.S.look=TA;
  culpa(100);sfx('siren',1);
  closeOn(TA,{az:-20,d:2.2});TA.S.look='cam';setAct(TA,'hold',{hold:'shock'});
  const p6=say(TA,'G06');await p6;setAct(TA,'idle');
  closeOn(DU,{az:-8,d:2.4});DU.S.look='cam';setMood(DU,'happy');
  const p7=think('G07');await p7;
  // chamada final
  endCard(true);
  closeOn(DU,{az:6,d:2.7});DU.S.look='cam';
  const p8=say(DU,'G08');setAct(DU,'wave');await p8;
  await W(1.6);
}
(async()=>{
  const S=async(n,f)=>{(window.__marks=window.__marks||[]).push([n,+simT.toFixed(2)]);await f();};
  const only=(new URLSearchParams(location.search).get('only')||'').split(',').filter(Boolean);
  const ALL=[['sA',sA],['sB',sB],['sC',sC],['sD',sD],['sE',sE],['sF',sF],['sG',sG]];
  await W(.4);
  for(const [n,f] of ALL){if(only.length&&!only.includes(n))continue;await S(n,f);}
  window.__done=true;window.__total=simT;
})().catch(e=>{console.error('EPISODE ERR',e&&e.stack||e);window.__err=String(e&&e.stack||e);});
window.__ready=true;requestAnimationFrame(tick);
