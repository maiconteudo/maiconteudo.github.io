const SHORT=new URLSearchParams(location.search).get('short')==='1';
/* ===== EPISÓDIO 7 — "O Gênio da Letra Miúda" (garagem do Marcão) ===== */
const W=s=>sleep(s);
const DM=o=>{if(o.d)o=Object.assign({},o,{d:o.d*(o.d<6?1.32:1.12)});return o;};
const cut=o=>shot(Object.assign({},DM(o),{cut:true}));
const go=o=>shot(Object.assign({},DM(o),{cut:false}));
const EZ=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
function on(f){everyFrame.push(f);return f;}
function off(f){const i=everyFrame.indexOf(f);if(i>=0)everyFrame.splice(i,1);}
/* ===== elenco extra: Tales + o Gênio ===== */
const tales=regChar(makeChar({name:'tales',label:'TALES',skin:0xf0c49c,top:0x2fa6a0,torsoStyle:'shirt',pants:0x3a3f50,shoe:0xf2f2f2,sole:0x2a2530,scale:.99,glasses:0x2a5fd6,hair:{style:'short',color:0x6b3b1e},cheek:0xf08a7a}));
const genio=regChar(makeChar({name:'genio',label:'GÊNIO',skin:0x4aa8dc,top:0x4aa8dc,pants:0x4aa8dc,torsoStyle:'belly',torsoX:.7,shoulder:.15,limb:1.28,build:1.2,scale:1.12,apron:0xf2c14e,hat:{type:'fez',color:0xc8352d},must:0x14101a,cheek:0x7ac8ec,blush:.5}));
const DU=dudu,MA=marcao,TA=tales,GE=genio;
genio.LEG.forEach(L=>{L.thigh.visible=L.shin.visible=L.knee.visible=L.hip.visible=L.shoe.visible=false;});
/* cauda de fumaça do Gênio (esferas em fila, balançam) */
{const tm=toon(0x4aa8dc),parts=[];for(let i=0;i<7;i++){const r=.2-i*.026,m=mesh(sph(r,16,12),tm);ink(m,.02);genio.pel.add(m);parts.push(m);}
 genio.tail=parts;
 on((dt,t)=>{if(!genio.root.visible)return;parts.forEach((m,i)=>{m.position.set(Math.sin(t*2.1+i*.8)*.035*i+i*.012,-.07-i*.085,Math.cos(t*1.7+i*.7)*.02*i);const s=1+.05*Math.sin(t*3+i);m.scale.set(s,1,s);});});}
const think=id=>{window.__sfxlog.push(['voice',+simT.toFixed(3),id]);showCap(SCRIPT[id],VOICE.durs[id],'',true);return sleep(VOICE.durs[id]+.1);};
const setMood=(C,m)=>{C.S.mood=m;};
function shades(C,k){const sg=C.shadesG;if(!sg)return;sg.position.set(0,.205+(.016-.205)*k,.246+(.312-.246)*k);sg.rotation.x=-.58*(1-k);}
const _hp=new THREE.Vector3();
/* ===== lâmpada ===== */
let LAMPF=null;
on(()=>{if(LAMPF){LAMPF.C.ARM[LAMPF.i].hand.getWorldPosition(_hp);GAR.lamp.position.set(_hp.x,_hp.y-.03,_hp.z);GAR.lamp.rotation.set(0,LAMPF.C.hd.v+Math.PI/2*0,0);}});
const lampHold=(C,i)=>{LAMPF={C,i:i===undefined?1:i};};
const lampSet=(x,y,z)=>{LAMPF=null;GAR.lamp.position.set(x,y,z);GAR.lamp.rotation.set(0,0,0);};
const CRATE=[0,-2.9];  // onde a lâmpada pousa (caixote) e o Gênio emerge
function mkCrate(){const g=new THREE.Group();const a=new THREE.Mesh(new THREE.BoxGeometry(.5,.34,.5),toon(0xc9964e));ink(a,.012);a.position.y=.17;g.add(a);const b=new THREE.Mesh(new THREE.BoxGeometry(.52,.04,.52),toon(0xa87c4a));b.position.y=.35;g.add(b);return g;}
const CR=mkCrate();scene.add(CR);CR.visible=false;
/* ===== efeitos: fumaça, brilhos ===== */
const SMK=[];for(let i=0;i<26;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(.2,12,9),new THREE.MeshBasicMaterial({color:0xa8e6ff,transparent:true,opacity:0,depthWrite:false}));s.visible=false;scene.add(s);SMK.push(s);}
let smkI=0;
function smoke(x,y,z,n,sz,col){for(let k=0;k<n;k++){const s=SMK[smkI++%SMK.length],t0=simT+k*.02,dx=(Math.random()-.5)*.4,dz=(Math.random()-.5)*.4,up=.5+Math.random()*.8,dur=.9+Math.random()*.5,sc=(sz||1)*(.6+Math.random()*.7);
  if(col!==undefined)s.material.color.setHex(col);else s.material.color.setHex(0xa8e6ff);
  TICKERS.push({t0,dur,ease:x2=>x2,fn:(e,u)=>{if(simT<t0){s.visible=false;return;}s.visible=true;s.position.set(x+dx*e,y+up*e,z+dz*e);s.scale.setScalar(sc*(.4+1.4*e));s.material.opacity=.75*(1-e)*Math.min(1,e*8);},res:()=>{s.visible=false;}});}}
const SPK2=[];for(let i=0;i<14;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:starTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));s.visible=false;scene.add(s);SPK2.push(s);}
let spkI=0;
function sparkle(x,y,z,n,rad){for(let k=0;k<n;k++){const s=SPK2[spkI++%SPK2.length],t0=simT+k*.05,a=Math.random()*TAU,r=(rad||.4)*(.4+Math.random()*.7),dy=Math.random()*.6;
  TICKERS.push({t0,dur:.7,ease:x2=>x2,fn:(e)=>{if(simT<t0){s.visible=false;return;}s.visible=true;s.position.set(x+Math.cos(a)*r*e,y+dy*e+.1,z+Math.sin(a)*r*e);const q=.16*(1-e*.5)*(.6+.4*Math.sin(e*18));s.scale.set(q,q,1);s.material.opacity=1-e;},res:()=>{s.visible=false;}});}}
/* esfregar a lâmpada: balança + brilho */
async function rubLamp(sec){sfx('rub',1);GAR.glow.visible=true;const t0=simT;const f=on(()=>{const u=(simT-t0)/sec;GAR.lamp.rotation.z=.18*Math.sin((simT-t0)*26)*(.4+u);const g=.1+.5*u*u;GAR.glow.scale.set(g,g,1);});
  await W(sec);off(f);GAR.lamp.rotation.z=0;}
/* o Gênio sai da lâmpada */
async function genieAppear(x,z,face){
  const C=GE;GAR.glow.visible=true;GAR.glow.scale.set(.9,.9,1);flash(.8);sfx('poof',1);window.shake=1.4;
  const lp=GAR.lampXYZ();show(C);C.S.frozen=true;place(C,x,z,face);C.S.x=x;C.S.z=z;setAct(C,'zen');
  smoke(lp[0]+.2,lp[1]+.2,lp[2],12,1.2);sparkle(lp[0],lp[1]+.2,lp[2],12,.7);
  const x0=lp[0],y0=lp[1]-.3,z0=lp[2];
  await anim(.9,(e)=>{const k=Math.max(.02,easeOutBack(e));C.root.position.set(x0+(x-x0)*e,y0*(1-e),z0+(z-z0)*e);C.yawG.scale.setScalar(k);},x=>x);
  C.yawG.scale.setScalar(1);C.S.frozen=false;C.S.x=x;C.S.z=z;GAR.glow.visible=false;
}
/* ===== HUD: desejos, termos, carimbo, rebobinar ===== */
let DES=3;
function desejos(n,bump){DES=n;const d=$('des');d.classList.add('on');[...d.querySelectorAll('.pip')].forEach((p,i)=>p.classList.toggle('on',i<n));
  if(bump!==false){d.classList.remove('bump');void d.offsetWidth;d.classList.add('bump');}}
function desejosOff(){$('des').classList.remove('on');}
function termos(on_,hi){const t=$('termos');t.classList.toggle('on',!!on_);[...t.querySelectorAll('li')].forEach((l,i)=>l.classList.toggle('hi',i===hi));}
function carimbo(txt){const s=$('stamp');s.textContent=txt||'APROVADO';s.classList.remove('go');void s.offsetWidth;s.classList.add('go');sfx('stamp',1);}
async function rewindFx(label,sec){const r=$('rew');r.classList.add('on');sfx('rewind',1);if(label)chapter('⏪',label,sec);await W(sec);r.classList.remove('on');}
/* ===== adereços: holerite, prancheta, nuvem de tempestade ===== */
const HOL=new THREE.Mesh(new THREE.PlaneGeometry(.42,.58),new THREE.MeshBasicMaterial({map:GAR.holTex,side:THREE.DoubleSide}));scene.add(HOL);HOL.visible=false;
const HS={C:null,k:1,ox:0,oz:.45};
on(()=>{if(!HS.C||!HOL.visible)return;const C=HS.C,a=C.hd.v,fx=Math.sin(a),fz=Math.cos(a),rx=Math.cos(a),rz=-Math.sin(a);
  HOL.position.set(C.S.x+fx*HS.oz*Math.max(1,HS.k*.45)+rx*HS.ox,Math.max(1.1,.29*HS.k+.04),C.S.z+fz*HS.oz*Math.max(1,HS.k*.45)+rz*HS.ox);HOL.rotation.set(0,a,0);HOL.scale.setScalar(HS.k);});
function holShow(C,k,ox,oz){HOL.visible=true;HS.C=C;HS.k=k;HS.ox=ox||0;HS.oz=oz===undefined?.45:oz;}
function holHide(){HOL.visible=false;HS.C=null;}
function mkClip(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(.17,.23,.012),toon(0xa4673a));ink(b,.006);g.add(b);
  const p=new THREE.Mesh(new THREE.PlaneGeometry(.145,.2),new THREE.MeshBasicMaterial({map:ctex(145,200,(c,W2,H2)=>{c.fillStyle='#fffdf4';c.fillRect(0,0,W2,H2);c.fillStyle='#233044';c.font='700 15px Fredoka,Arial,sans-serif';c.textAlign='center';c.fillText('TERMOS',W2/2,20);c.fillStyle='#9aa7bd';for(let i=0;i<9;i++)c.fillRect(14,34+i*15,i%3===2?70:117,4);})}));p.position.z=.008;g.add(p);
  const cl=new THREE.Mesh(new THREE.BoxGeometry(.06,.025,.02),toon(0xd0d4da));cl.position.set(0,.11,.014);g.add(cl);return g;}
const CLIP=mkClip();CLIP.position.set(.01,.02,.1);CLIP.rotation.set(-.3,0,.1);
function clipOn(on_){if(on_)DU.ARM[0].hand.add(CLIP);else if(CLIP.parent)CLIP.parent.remove(CLIP);}
/* nuvem de tempestade só sobre o Tales */
const CLOUD=new THREE.Group();scene.add(CLOUD);CLOUD.visible=false;
{const c1=toon(0x4a5268),c2=toon(0x6c7690);[[0,0,0,.34,c1],[.3,-.05,.04,.26,c1],[-.3,-.04,-.04,.26,c1],[.14,.16,-.05,.26,c2],[-.12,.15,.06,.24,c2],[0,.2,.12,.2,c2],[.05,-.1,.18,.2,c1]].forEach(c=>{const m=mesh(sph(c[3],16,12),c[4]);ink(m,.02);m.position.set(c[0],c[1],c[2]);CLOUD.add(m);});}
const RAIN=new THREE.InstancedMesh(new THREE.BoxGeometry(.012,.2,.012),new THREE.MeshBasicMaterial({color:0xa8d8ff}),70);RAIN.frustumCulled=false;scene.add(RAIN);RAIN.visible=false;
const RAINS=[];{const r=rnd(5);for(let i=0;i<70;i++)RAINS.push({x:(r()-.5)*.9,z:(r()-.5)*.9,y:r()*2.2,v:3.6+r()*1.8});}
const BOLT=new THREE.Group();{const bm=new THREE.MeshBasicMaterial({color:0xfff27a});[[0,0,.0],[.08,-.2,.5],[-.04,-.42,-.5],[.09,-.62,.4]].forEach((p,i)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.04,.26,.02),bm);m.position.set(p[0],p[1],0);m.rotation.z=p[2];BOLT.add(m);});}
BOLT.visible=false;scene.add(BOLT);
const CS={C:null,on:false,zap:-1};
const _m4=new THREE.Matrix4();
on((dt,t)=>{CLOUD.visible=RAIN.visible=CS.on;if(!CS.on||!CS.C){BOLT.visible=false;return;}
  const C=CS.C,cx=C.S.x,cz=C.S.z,top=2.5;CLOUD.position.set(cx,top+.05*Math.sin(t*2),cz);CLOUD.scale.setScalar(1.7);CLOUD.rotation.y=t*.4;
  for(let i=0;i<70;i++){const d=RAINS[i];d.y-=d.v*dt;if(d.y<0)d.y+=2.2;_m4.makeTranslation(cx+d.x*.75,d.y,cz+d.z*.75);RAIN.setMatrixAt(i,_m4);}RAIN.instanceMatrix.needsUpdate=true;
  BOLT.visible=CS.zap>=0&&t-CS.zap<.16;BOLT.position.set(cx+.1,top-.35,cz+.12);BOLT.rotation.y=t*.4;});
function zap(){CS.zap=simT;flash(.55);sfx('thunder',1);window.shake=1.0;}
function cloudOn(C,v){CS.C=C;CS.on=!!v;}
/* ===== rota, closeOn (câmera sempre dentro da garagem, sem personagem na frente) ===== */
function route(C,pts,speed){let i=0;const pr=setAct(C,'walk',{to:pts[0],speed:speed||1});
  if(pts.length>1){const f=on(()=>{const S=C.S;if(S.act!=='walk'){off(f);return;}if(i<pts.length-1&&Math.hypot(pts[i][0]-S.x,pts[i][1]-S.z)<.32){i++;S.walkTarget=pts[i];}if(i>=pts.length-1)off(f);});}
  return pr;}
const closeOn=(C,o)=>{o=Object.assign({at:C,h:1.2,d:2.5,az:0,el:3,fov:34,rate:0},o||{});
  const dd=o.d*(o.d<6?1.32:1.12),ce=Math.cos(o.el*Math.PI/180),others=CHARS.filter(c=>c!==C&&c.root.visible);
  const ok=a=>{const r=a*Math.PI/180,cx=C.S.x+Math.sin(r)*ce*dd,cz=C.S.z+Math.cos(r)*ce*dd;
    if(cx<-5.7||cx>5.7||cz>6.2||cz<-4.8)return false;
    for(const X of others){const dx=X.S.x-C.S.x,dz=X.S.z-C.S.z,vx=cx-C.S.x,vz=cz-C.S.z,L2=vx*vx+vz*vz;
      let t=Math.max(0,Math.min(1,(dx*vx+dz*vz)/L2));const px=C.S.x+vx*t-X.S.x,pz=C.S.z+vz*t-X.S.z;
      if(Math.hypot(px,pz)<1.25)return false;if(Math.hypot(cx-X.S.x,cz-X.S.z)<1.6)return false;}
    return true;};
  let best=o.az;if(!ok(o.az)){let f=false;for(let k=1;k<=18&&!f;k++)for(const sg of [1,-1]){const a=o.az+sg*k*10;if(ok(a)){best=a;f=true;break;}}}
  o.az=best;return cut(o);};
/* sussurro mudo: boca mexe sem áudio */
function mute(C,sec){const n=Math.ceil(sec*30)+5,env=[];for(let i=0;i<n;i++)env.push(22+26*Math.abs(Math.sin(i*.55))*(i%11<8?1:.2));C.S.env=env;C.S.vis=null;C.S.envT0=simT;C.S.envPrev=0;C.S.talk=true;return sleep(sec).then(()=>{C.S.env=null;C.S.talk=false;});}
/* ===== estado base de cada ato ===== */
function stageBase(o){o=o||{};
  hideAll();useSet('garagem');GAR.chaos(!!o.chaos);GAR.flick=!!o.chaos;GAR.bulbOn(true);CR.visible=true;CR.position.set(CRATE[0],0,CRATE[1]);
  [DU,MA,TA].forEach(c=>{show(c);c.S.frozen=false;c.S.look=null;c.S.mood=null;c.S.stars=false;c.P.rot=0;c.SPR&&c.SPR.rot&&c.SPR.rot.snap(0);setAct(c,'idle');c.S.speed=1;c.S.noSep=false;c.S.carry=null;});
  GE.root.visible=false;GE.S.frozen=false;GE.yawG.scale.setScalar(1);
  look(DU,'base');shades(DU,0);clipOn(false);holHide();cloudOn(TA,false);termos(false);desejosOff();LAMPF=null;GAR.glow.visible=false;
  lampSet(CRATE[0],.37,CRATE[1]);
  $('rew').classList.remove('on');
}
const faceCam=(...Cs)=>Cs.forEach(c=>faceTo(c,c.S.x,c.S.z+10));
/* ===== posições (garagem) ===== */
const PM=[-2.4,-2.1],PD=[2.5,-2.1],PT=[1.4,-.9],PG=[CRATE[0],CRATE[1]];
function stageMid(){stageBase();place(MA,PM[0],PM[1],0);place(DU,PD[0],PD[1],0);place(TA,PT[0],PT[1],0);show(GE);place(GE,PG[0],PG[1],0);setAct(GE,'zen');faceGE(MA,TA,DU);desejos(3,false);}
const faceGE=(...Cs)=>Cs.forEach(c=>{faceTo(c,GE.S.x,GE.S.z,c===TA?.6:1);c.S.look='cam';});
async function lampFly(to,sec){LAMPF=null;const a=GAR.lamp.position.clone();await anim(sec||.5,e=>{GAR.lamp.position.set(a.x+(to[0]-a.x)*e,a.y+(to[1]-a.y)*e+Math.sin(e*Math.PI)*.35,a.z+(to[2]-a.z)*e);GAR.lamp.rotation.z=e*TAU;},EZ);GAR.lamp.rotation.z=0;}
/* ===== ATO A: gancho — o caos já instalado ===== */
async function sA(){
  stageBase({chaos:true});desejos(1,false);
  place(MA,-1.9,-1.2,.3);faceTo(MA,0,3);setAct(MA,'hold',{hold:'shock'});holShow(MA,3.3,-1.25,.3);
  place(TA,PT[0],PT[1],0);faceTo(TA,0,4);setMood(TA,'sad');cloudOn(TA,true);
  place(DU,PD[0],PD[1],0);faceTo(DU,0,4);clipOn(true);setAct(DU,'hold',{hold:'proud'});
  show(GE);place(GE,PG[0],PG[1],0);setAct(GE,'zen');
  cut({at:[.2,1.3,-1.4],d:6.2,az:0,el:5,fov:44});
  sfx('rain',1);await W(.5);zap();await W(.8);
  closeOn(DU,{az:8,d:2.6,h:1.35});const p1=say(DU,'A01');await W(2.0);setAct(DU,'shrug');await p1;
  closeOn(GE,{az:-6,d:3.0,h:1.65});setAct(GE,'zen');const p2=say(GE,'A02');await p2;
  cut({at:[.2,1.3,-1.4],d:6.2,az:0,el:5,fov:44});await W(.5);zap();await W(SHORT?.6:2.1);
  await rewindFx('20 MINUTOS ANTES',2.6);
}
/* ===== ATO B: acharam a lâmpada, o gênio lê os termos ===== */
async function sB(){
  stageBase();
  place(MA,-5.0,-1.4,Math.PI/2);lampHold(MA,1);show(MA);
  place(TA,PT[0],PT[1],0);faceTo(TA,-2,-1);place(DU,PD[0],PD[1],0);faceTo(DU,-2,-1);
  cut({at:[-.3,1.2,-1.2],d:6.0,az:0,el:5,fov:44});
  const wk=route(MA,[[PM[0],PM[1]]],.9);const p1=say(MA,'B01');
  go({at:[-2.8,1.2,-1.9],d:3.8,az:12,el:5,fov:38});
  await p1;await wk;faceGE(MA);
  closeOn(TA,{az:-12,d:2.6});faceTo(TA,MA.S.x,MA.S.z);const p2=say(TA,'B02');setAct(TA,'shrug');await p2;
  closeOn(MA,{az:12,d:2.6});setMood(MA,'happy');const p3=say(MA,'B03');
  await W(.5);
  // esfrega a lâmpada (limpar com a manga) -> pousa no caixote e brilha
  await lampFly([CRATE[0],.5,CRATE[1]],.55);
  cut({at:[CRATE[0],.7,CRATE[1]],d:1.9,az:6,el:10,fov:34});
  await rubLamp(1.5);await p3;
  setMood(MA,null);
  // o gênio sai
  go({at:[CRATE[0],1.1,CRATE[1]],d:4.4,az:0,el:6,fov:44});
  await genieAppear(PG[0],PG[1],0);
  setAct(TA,'scare');setAct(MA,'jump');DU.S.look=GE;
  faceGE(MA,TA,DU);
  cut({at:[CRATE[0],1.5,CRATE[1]],d:5.2,az:0,el:5,fov:42});
  desejos(3);sfx('ding',1);
  await W(SHORT?.4:1.6);
  closeOn(GE,{az:-8,d:3.0,h:1.65});const p4=say(GE,'B04');await p4;
  setAct(TA,'idle');setAct(MA,'idle');
  // Marcão vai pedir
  closeOn(MA,{az:14,d:2.6});setAct(MA,'point');const p5=say(MA,'B05');await p5;setAct(MA,'idle');
  // os termos
  closeOn(GE,{az:-6,d:3.2,h:1.6});setAct(GE,'gtalk');const p6=say(GE,'B06');
  (async()=>{await W(1.5);termos(true,0);sfx('ding',.6);await W(3.9);termos(true,1);sfx('ding',.6);await W(3.4);termos(true,2);sfx('ding',.6);})();
  await W(5.0);go({at:[CRATE[0],1.4,CRATE[1]],d:5.0,az:-18,el:5,fov:44});
  await p6;setAct(GE,'zen');
  // Dudu pergunta
  closeOn(DU,{az:18,d:2.6});const p7=say(DU,'B07');await p7;
  // o gênio anterior mora num pendrive
  const p8=say(GE,'B08');cut({at:[1.9,1.0,-4.25],d:1.0,az:0,el:28,fov:34});smoke(1.9,1.05,-4.25,5,.3,0x9fe4ff);await p8;
  termos(false);
  // Dudu analisa
  closeOn(DU,{az:-14,d:2.5});DU.S.look='cam';setAct(DU,'think');
  if(!SHORT){await think('B09');}
  setAct(DU,'idle');
  closeOn(MA,{az:16,d:2.6});setAct(MA,'hop');const p10=say(MA,'B10');await p10;
  go({at:[-.2,1.2,-1.4],d:6.0,az:0,el:5,fov:44});
  const p11=say(DU,'B11');setAct(DU,'shrug');await p11;
  cut({at:[PD[0],1.25,PD[1]],d:2.4,az:-6,el:3,fov:34});DU.S.look='cam';setAct(DU,'tense');
  await think('B12');setAct(DU,'idle');
}
/* ===== ATO C: Marcão pede um aumento ===== */
async function sC(){
  if(window.__only)stageMid();
  DU.S.look=GE;
  closeOn(MA,{az:12,d:2.6});setAct(MA,'idle');
  await W(.3);faceGE(MA);
  const p1=say(MA,'C01');setAct(MA,'point');await p1;setAct(MA,'idle');
  closeOn(GE,{az:-8,d:3.0,h:1.65});const p2=say(GE,'C02');setAct(GE,'gsnap');await p2;
  desejos(2);flash(.7);sfx('poof',1);smoke(MA.S.x,1.0,MA.S.z+.3,6,.5);faceTo(MA,MA.S.x,MA.S.z+10);holShow(MA,1,0,.4);
  closeOn(MA,{az:10,d:2.4});
  const p3=say(MA,'C03');setAct(MA,'idle');await p3;
  // o holerite cresce 400%
  const p4=say(GE,'C04');
  cut({at:[MA.S.x,1.2,MA.S.z],d:4.6,az:14,el:5,fov:44});
  sfx('whoosh',1);await anim(2.2,e=>{HS.k=1+3*easeOutBack(e);HS.ox=1.2*e;HS.oz=.45;if(e>.3)window.shake=Math.max(window.shake,.2);},x=>x);
  await p4;setAct(MA,'hold',{hold:'shock'});
  if(!SHORT){go({at:[MA.S.x+.5,1.3,MA.S.z],d:6.0,az:6,el:5,fov:44});await W(1.9);}
  closeOn(MA,{az:-14,d:3.4,h:1.3});const p5=say(MA,'C05');await p5;
  closeOn(GE,{az:-8,d:3.0,h:1.65});const p6=say(GE,'C06');
  await W(1.5);go({at:[CRATE[0],1.4,CRATE[1]],d:6.0,az:6,el:5,fov:44});await p6;
  // Dudu comenta, closeup no holerite
  cut({at:[HOL.position.x,1.3,HOL.position.z],d:3.4,az:0,el:4,fov:38});
  await think('C07');
  const p8=say(MA,'C08');closeOn(MA,{az:-20,d:3.6,h:1.4});await p8;
  const p9=say(MA,'C09');setAct(MA,'hold',{hold:'angry'});closeOn(MA,{az:16,d:2.6});await p9;
  closeOn(GE,{az:-8,d:3.0,h:1.65});const p10=say(GE,'C10');await p10;
  go({at:[-.4,1.2,-1.2],d:6.4,az:0,el:5,fov:44});
  setAct(MA,'hold',{hold:'angry'});
  const p11=say(DU,'C11');DU.S.look=MA;setAct(DU,'point');await p11;setAct(DU,'idle');
  holHide();setAct(MA,'idle');
}
/* ===== ATO D: Tales pede "mais tempo" ===== */
async function sD(){
  if(window.__only)stageMid();
  closeOn(TA,{az:-12,d:2.6});await W(.4);faceGE(TA);
  const p1=say(TA,'D01');setAct(TA,'point');await p1;setAct(TA,'idle');
  closeOn(GE,{az:-8,d:3.0,h:1.65});const p2=say(GE,'D02');setAct(GE,'gsnap');await p2;
  desejos(1);
  // a nuvem aparece
  flash(.7);sfx('poof',1);cloudOn(TA,true);sfx('rain',1);smoke(TA.S.x,2.3,TA.S.z,6,.5,0x7d8aa8);
  closeOn(TA,{az:-10,d:3.4,h:1.5,el:6});setMood(TA,'sad');
  await W(.7);zap();
  const p3=say(TA,'D03');setAct(TA,'hold',{hold:'shock'});await p3;
  closeOn(GE,{az:-8,d:3.0,h:1.65});const p4=say(GE,'D04');setAct(GE,'gtalk');
  await W(4.6);cut({at:[TA.S.x,1.6,TA.S.z],d:3.6,az:-14,el:8,fov:40});zap();await p4;setAct(GE,'zen');
  await think('D05');
  closeOn(MA,{az:14,d:2.6});const p6=say(MA,'D06');setAct(MA,'shrug');await p6;
  closeOn(GE,{az:-8,d:3.0,h:1.65});const p7=say(GE,'D07');await p7;
  if(!SHORT){cut({at:[2.4,1.2,-1.4],d:6.4,az:0,el:5,fov:44});sfx('rain',.8);const rn=route(TA,[[3.9,-.5],[3.9,-3.0],[1.4,-.9]],1.7);await W(1.0);zap();await rn;faceGE(TA);setMood(TA,'sad');await W(.4);}
  cut({at:[TA.S.x,1.5,TA.S.z],d:3.4,az:-10,el:6,fov:40});const p8=say(TA,'D08');setAct(TA,'tense');await p8;
  closeOn(GE,{az:-8,d:3.0,h:1.65});const p9=say(GE,'D09');setAct(GE,'gtalk');await p9;setAct(GE,'zen');
  termos(true,1);await W(.01);termos(false);
}
/* ===== ATO E: Dudu leu o contrato ===== */
async function sE(){
  if(window.__only)stageMid();
  cloudOn(TA,true);
  closeOn(DU,{az:-12,d:2.6});clipOn(true);await W(.3);faceGE(DU);
  const p1=say(DU,'E01');setAct(DU,'hold',{hold:'proud'});await p1;
  closeOn(MA,{az:14,d:2.6});const p2=say(MA,'E02');setAct(MA,'point');await p2;setAct(MA,'idle');
  closeOn(DU,{az:12,d:2.6});const p3=say(DU,'E03');setAct(DU,'shrug');await p3;
  closeOn(TA,{az:-10,d:3.2,h:1.5});const p4=say(TA,'E04');await p4;
  // sussurro
  closeOn(DU,{az:18,d:2.4});const p5=say(DU,'E05');await p5;
  cut({at:[DU.S.x,1.35,DU.S.z],d:2.2,az:22,el:3,fov:32});setAct(DU,'idle');
  const wh=mute(DU,SHORT?3.6:4.8);await W(1.4);go({at:[DU.S.x,1.35,DU.S.z],d:1.9,az:28,el:3,fov:30});await wh;
  sfx('whoosh',.5);
  closeOn(GE,{az:-8,d:2.6,h:1.65});
  await W(.4);setAct(GE,'gopen');sfx('gasp',1);
  const p6=say(GE,'E06');await p6;
  setAct(GE,'zen');
  const p7=say(GE,'E07');setAct(GE,'gsnap');
  await W(.3);carimbo('APROVADO');window.shake=1.4;flash(.5);desejos(0);
  await p7;
  go({at:[-.2,1.3,-1.4],d:6.2,az:0,el:5,fov:44});
  setAct(GE,'zen');await W(.5);
  if(!SHORT){setAct(MA,'shrug');setAct(TA,'shrug');await W(1.6);}
  else await W(.6);
  closeOn(DU,{az:-14,d:2.5});DU.S.look='cam';setAct(DU,'hold',{hold:'proud'});await W(SHORT?1.2:2.0);
}
/* ===== ATO F: a pegadinha — o loop ===== */
async function sF(){
  await rewindFx('',1.5);
  stageBase();desejosOff();clipOn(true);
  place(MA,PM[0],PM[1],0);faceTo(MA,0,3);lampHold(MA,1);
  place(TA,PT[0],PT[1],0);faceTo(TA,-2,-1);place(DU,PD[0],PD[1],0);faceTo(DU,-2,-1);
  cut({at:[-.3,1.2,-1.2],d:6.0,az:0,el:5,fov:44});
  const p1=say(MA,'F01');setAct(MA,'idle');
  go({at:[-1.8,1.2,-1.4],d:3.6,az:10,el:5,fov:38});await p1;
  // só o Dudu lembra
  closeOn(DU,{az:10,d:2.4});DU.S.look='cam';setAct(DU,'tense');
  await think('F02');setAct(DU,'idle');
  const p3=say(DU,'F03');DU.S.look=MA;faceTo(DU,MA.S.x,MA.S.z);setAct(DU,'point');
  closeOn(DU,{az:14,d:2.6});await p3;
  closeOn(MA,{az:12,d:2.5});const p4=say(MA,'F04');setAct(MA,'shrug');
  await W(.9);await lampFly([CRATE[0],.5,CRATE[1]],.4);
  await p4;
  cut({at:[CRATE[0],.7,CRATE[1]],d:1.9,az:6,el:10,fov:34});
  await rubLamp(.9);
  go({at:[CRATE[0],1.1,CRATE[1]],d:4.4,az:0,el:6,fov:44});
  await genieAppear(PG[0],PG[1],0);
  faceGE(MA,TA,DU);
  closeOn(GE,{az:-8,d:3.0,h:1.65});const p5=say(GE,'F05');desejos(3);await p5;
  cut({at:[PD[0],1.3,PD[1]],d:2.6,az:-6,el:3,fov:34});DU.S.look='cam';
  const p6=say(DU,'F06');setAct(DU,'wave');await W(1.5);endCard(true);await p6;
  await W(SHORT?2.4:3.4);
}
(async()=>{
  const S=async(n,f)=>{(window.__marks=window.__marks||[]).push([n,+simT.toFixed(2)]);await f();};
  const only=(new URLSearchParams(location.search).get('only')||'').split(',').filter(Boolean);
  const ALL=[['sA',sA],['sB',sB],['sC',sC],['sD',sD],['sE',sE],['sF',sF]];
  window.__only=only.length>0;
  await W(.4);
  for(const [n,f] of ALL){if(only.length&&!only.includes(n))continue;await S(n,f);}
  window.__done=true;window.__total=simT;
})().catch(e=>{console.error('EPISODE ERR',e&&e.stack||e);window.__err=String(e&&e.stack||e);});
window.__ready=true;requestAnimationFrame(tick);
