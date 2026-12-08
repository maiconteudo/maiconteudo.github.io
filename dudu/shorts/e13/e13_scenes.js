/* ===== EP.13 — TESTE "E SE A VIDA DURASSE 1.000 ANOS?" (prólogo + montagem de idades · casa completa · vertical) =====
   timecard · HUD de 2 medidores (IDADE + PACIÊNCIA DA MÃE) · balões na cor do personagem · gags 3D (chupeta que voa, aviãozinho, folhas de calendário) ·
   Dudu envelhece (cabelo branco, barba, bengala) em 5 épocas da MESMA cozinha · a mãe não muda · chinelo escondido em cada época. */
function ST(){hideAll();PROPS.forEach(p=>{p.visible=false;});HP.length=0;NARR.bub=true;
  [DU,NE,ZE,MA].forEach(C=>{C.S.noSep=false;C.S.look=null;C.S.carry=null;});}
const NX=.3,NZ=-2.45;            /* a mãe no fogão */
const DX=-1.0,DZ=-1.25;          /* o Dudu perto da mesa */
NARR.bubCol.tiao='#a8e0ff';NARR.bubCol.neide='#ff9fcf';NARR.col.tiao='#a8e0ff';
const PH13=mkPhone([(c,w,h)=>{c.fillStyle='#14101a';c.fillRect(0,0,w,h);const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#ff5a8a');g.addColorStop(1,'#ffb84a');c.fillStyle=g;c.fillRect(10,40,w-20,150);c.fillStyle='#fff';c.font='700 26px Fredoka,Arial';c.textAlign='center';c.fillText('▶ ROLANDO…',w/2,126);c.fillStyle='#333a4a';c.fillRect(10,206,w-20,16);c.fillRect(10,232,w-60,16);}]);
let EAGE=30;
function stageE13(){
  NARR.clear();CASA.setMode('day');ST();useSet('casa');E13.mount();E13.mount2();E13.mount3();E13.mount4();E13.reset();E13.era(0,30);CASA.steam(true);CASA.fridge(0);
  E13.ageOff(DU);E13.babyOff(DU);E13.spoonOff();HUD2.age(30,{snap:true});HUD2.pac(100);HUD2.show(false);
  show(DU);place(DU,DX,DZ,0);faceTo(DU,NX+.4,NZ);setAct(DU,'tphone');DU.S.look=null;phHold(PH13,DU,1,-.02,.02,.1,0,0,0);PH13.userData.scr(0);
  show(NE);place(NE,NX,NZ,0);faceTo(NE,NX,-6);setAct(NE,'knead');NE.S.look=null;
  E13.chinAt(1.45,-0.35,.4);
}
/* a MESMA cozinha em outra época: luz/janela/calendário mudam, o Dudu envelhece, a mãe não */
function eraCut(i,age,chin){E13.era(i,age);E13.age(DU,age);HUD2.age(age,{dur:.4});E13.chinAt(chin[0],chin[1],chin[2]);sfx('whoosh',.6);window.shake=Math.max(window.shake||0,1.5);}

/* ===== helpers dos capítulos ===== */
const CU=(C,o)=>closeOn(C,Object.assign({h:1.3,d:2.2,dv:2.5,az:14,el:3,fov:34,free:true},o||{}));
const NEback=()=>{setAct(NE,'knead');NE.S.look=null;faceTo(NE,NX,-6);};
const NElook=(at)=>{faceTo(NE,NE.S.x+1.2,NE.S.z+2);setAct(NE,'hold',{hold:'proud'});NE.S.look=at||DU;};
const calm=C=>{setAct(C,'idle');C.S.look=null;};
if(!ACTS.raise)ACTS.raise={dur:Infinity,talkOK:1,f:(t,C)=>Object.assign({},idleF(t,C),{uR:148+3*Math.sin(t*2),fR:150,lean:-3,htilt:5,mouth:'smile',eyes:'open',by:-4,ba:4})};
E13.mount4=function(){if(E13.m4)return;E13.m4=1;
  {const g=E13g();g.add(e13m(new THREE.SphereGeometry(.09,12,8),0xe6b36a,0,0,0,1.3,.8,.8));g.add(e13m(new THREE.SphereGeometry(.03,6,5),0xc08a40,.02,.05,.0,2,.5,1,false));E13P.bun=g;g.visible=false;scene.add(g);}
  E13.bunOn=(C,i)=>holdIn(E13P.bun,C,i===undefined?1:i,{oy:.04,oz:.08});E13.bunOff=()=>{holdOut(E13P.bun);E13P.bun.visible=false;};
  {const g=E13g();const ar=new THREE.Mesh(new THREE.TorusGeometry(.37,.05,8,22,Math.PI),toon(0xff3d8a));ar.position.y=-.02;g.add(ar);ink(ar,.012);for(const s of[-1,1]){const c=e13m(new THREE.CylinderGeometry(.15,.15,.11,16),0x2a2530,s*.34,-.04,0);c.rotation.z=Math.PI/2;g.add(c);g.add(e13m(new THREE.CylinderGeometry(.13,.13,.03,16),0xff3d8a,s*.41,-.04,0)).rotation.z=Math.PI/2;}
    E13P.hph=g;g.visible=false;}
  E13.hphOn=C=>{C.head.add(E13P.hph);E13P.hph.visible=true;};E13.hphOff=C=>{E13P.hph.visible=false;};
  {const g=E13g();g.add(e13m(new THREE.BoxGeometry(.46,.58,.04),0x7a4a2a,0,0,0));const cv=ctex(128,160,(c,w,h)=>{c.fillStyle='#bfe3d0';c.fillRect(0,0,w,h);c.fillStyle='#8a4acb';c.beginPath();c.ellipse(64,150,46,40,0,0,7);c.fill();c.fillStyle='#e9b890';c.beginPath();c.arc(64,86,30,0,7);c.fill();c.fillStyle='#f2f2f6';c.beginPath();c.arc(64,52,18,0,7);c.fill();c.beginPath();c.arc(64,66,28,Math.PI,0);c.fill();c.fillStyle='#4a2a6a';c.fillRect(42,82,18,3);c.fillRect(68,82,18,3);c.fillStyle='#14101a';c.beginPath();c.arc(52,88,2.5,0,7);c.arc(76,88,2.5,0,7);c.fill();c.strokeStyle='#c0504a';c.lineWidth=3;c.beginPath();c.arc(64,98,9,.2,2.9);c.stroke();});
    const pn=new THREE.Mesh(new THREE.PlaneGeometry(.4,.52),new THREE.MeshBasicMaterial({map:cv}));pn.position.z=.025;g.add(pn);g.position.set(1.55,1.78,-3.54);e13reg('vpic',g);}
  {const g=E13g();g.add(e13m(new THREE.CylinderGeometry(.008,.008,.16,5),0x1f7ab0,0,0,0));E13P.pen=g;g.visible=false;scene.add(g);}
  E13.penOn=C=>holdIn(E13P.pen,C,1,{oy:.03,oz:.05});E13.penOff=()=>{holdOut(E13P.pen);E13P.pen.visible=false;};
  const _r=E13.reset;E13.reset=function(){_r();E13.bunOff();E13.penOff();[DU,NE,ZE,MA,VE,VO].forEach(C=>E13.hphOff(C));};
};
/* palco de um capítulo: a MESMA cozinha, a mãe no fogão, o Dudu na idade pedida */
function stageC(o){o=o||{};const age=o.age||30;
  NARR.clear();CASA.setMode('day');ST();useSet('casa');E13.mount();E13.mount2();E13.mount3();E13.mount4();E13.reset();E13.era(o.era||0,age);CASA.steam(o.steam!==false);CASA.fridge(0);
  E13.age(DU,age);E13.babyOff(DU);E13.spoonOff();HUD2.age(age,{snap:true});HUD2.pac(o.pac||100);HUD2.show(o.hud!==false);
  show(DU);place(DU,DX,DZ,0);faceTo(DU,NX+.4,NZ);setAct(DU,'idle');DU.S.look=null;
  show(NE);place(NE,NX,NZ,0);faceTo(NE,NX,-6);setAct(NE,'knead');NE.S.look=null;
  if(o.chin!==false)E13.chinAt(...(o.chin||[1.45,-0.35,.4]));window.shake=0;}

const WIDE=o=>cut(Object.assign({at:[-.35,1.18,-1.9],d:4.0,dv:4.7,az:14,el:4,fov:36},o||{}));
async function T13(){
  stageE13();
  /* A · timecard + gancho: câmera atrás do Dudu, a mãe lá no fogão (3 planos de profundidade) */
  cut({at:[-.35,1.25,-1.95],d:3.0,dv:3.0,az:9,el:5,fov:36});
  NARR.head('TERÇA · 17h02',{sub:'COZINHA DA MÃE',col:'cream',dur:2.0,y:'17%'});
  const n1=say(NE,'e13_01');LIFE.gesture(NE,'explain',1.6);
  await W(1.0);HUD2.show(true);await n1;
  /* B · "Mãe, eu tenho trinta anos!" — close do Dudu, de frente */
  closeOn(DU,{h:1.32,d:2.1,dv:2.3,az:16,el:3,fov:34,free:true});DU.S.look='cam';setAct(DU,'hold',{hold:'angry'});phOff(PH13);
  const d2=say(DU,'e13_02');LIFE.gesture(DU,'hands',1.2);await d2;
  /* C · "Faz trinta anos que eu pergunto." — a mãe vira só a cabeça */
  faceTo(NE,NE.S.x+1.2,NE.S.z+2);setAct(NE,'hold',{hold:'proud'});NE.S.look=DU;
  closeOn(NE,{h:1.28,d:2.2,dv:2.4,az:12,el:3,fov:34,free:true,face:false});
  await say(NE,'e13_03');
  /* D · a conta: "oitenta anos…" "e se durasse mil?" */
  setAct(NE,'knead');NE.S.look=null;faceTo(NE,NX,-6);setAct(DU,'idle');DU.S.look=null;
  WIDE();
  const r4=nar('e13_04');go({at:[-.3,1.18,-1.9],d:4.3,dv:4.9,az:2,el:4,fov:36,k:[2,2]});await r4;
  const r5=nar('e13_05');
  NARR.head('E SE A VIDA DURASSE',{col:'cream',dur:2.4,y:'17%'});NARR.stamp('1.000 ANOS?',{col:'#d6342c',rot:-5,y:33,size:1.0});E13.pages(12);window.shake=2.5;
  await r5;
  /* E · a conta do bebê */
  closeOn(DU,{h:1.2,d:2.6,dv:2.9,az:22,el:4,fov:34,free:true});DU.S.look='cam';setAct(DU,'idle');
  const r6=nar('e13_06');
  await W(3.2);E13.baby(DU);sfx('pop',.8);NARR.stamp('≈ 2,5 ANOS',{col:'#d6342c',rot:-7,y:26,size:.85});setAct(DU,'hold',{hold:'shock'});
  await r6;
  /* F · a mãe chega com o aviãozinho (perfil, pelo lado esquerdo) */
  setAct(DU,'idle');
  E13.spoonOn(NE);setAct(NE,'walk',{to:[DX+1.2,DZ-.15],speed:2.6});faceTo(NE,DX+1.2,DZ-.15);
  cut({at:[-.45,1.2,-1.4],d:3.0,dv:3.0,az:4,el:3,fov:36});
  const n7=say(NE,'e13_07');
  await W(1.5);faceTo(NE,DX,DZ);setAct(NE,'plane');sfx('whoosh',.5);faceTo(DU,NE.S.x,NE.S.z);DU.S.look=NE;
  go({at:[-.45,1.22,-1.35],d:2.3,dv:2.3,az:-6,el:3,fov:34,k:[3,3]});
  await n7;
  /* G · "Mãe… eu tenho trinta!" — POP da chupeta */
  closeOn(DU,{h:1.3,d:2.0,dv:2.3,az:14,el:3,fov:34,free:true});DU.S.look='cam';setAct(DU,'hold',{hold:'angry'});setAct(NE,'idle');E13.spoonOff();
  const d8=say(DU,'e13_08');E13.pop(DU);await d8;
  /* H · "Ela tá certa. Ele ainda é um bebê." */
  WIDE({az:-10});setAct(DU,'idle');DU.S.look=NE;faceTo(NE,DX,DZ);setAct(NE,'hold',{hold:'proud'});NE.S.look=DU;
  const r9=nar('e13_09');await W(.7);NARR.stamp('BEBÊ',{col:'#d6342c',rot:-8,x:72,y:30,size:.9});sfx('ding',.6);await r9;
  /* I · montagem: em mil anos tudo muda (a MESMA cozinha, outra época) */
  E13.babyOff(DU);setAct(NE,'knead');NE.S.look=null;faceTo(NE,NX,-6);setAct(DU,'idle');DU.S.look=null;faceTo(DU,NX+1.5,NZ+1.2);
  const r10=nar('e13_10');
  NARR.ghost(.35);E13.pages(16,{dur:1.6});eraCut(1,150,[-0.4,-1.0,-.5]);WIDE();DU.S.look='cam';
  await W(2.0);HUD2.pac(100,true);NARR.tag('NEM 1%',{C:NE,head:true,dur:1.8});
  await r10;
  /* J · mãe pergunta de novo — idade 400 (noite) */
  NARR.ghost(.3);eraCut(2,400,[2.6,-0.2,1.9]);WIDE({az:-12});E13.pages(8,{dur:1.2});
  setAct(NE,'hold',{hold:'point'});NE.S.look=DU;faceTo(NE,NX+2,NZ+1);
  await say(NE,'e13_11');
  /* K · idade 700 (manhã) */
  NARR.ghost(.3);eraCut(3,700,[-1.9,.2,-.9]);closeOn(DU,{h:1.3,d:2.8,dv:3.1,az:22,el:3,fov:34,free:true});DU.S.look='cam';E13.pages(8,{dur:1.2});
  setAct(NE,'knead');NE.S.look=null;faceTo(NE,NX,-6);
  const n12=say(NE,'e13_12');await n12;
  /* L · idade 850 */
  NARR.ghost(.3);eraCut(3,850,[3.3,-2.0,2.2]);WIDE({az:14});E13.pages(8,{dur:1.2});
  setAct(NE,'hold',{hold:'point'});NE.S.look=DU;faceTo(NE,NX+2,NZ+1);
  await say(NE,'e13_13');
  /* M · idade 1000 (ouro) — "Já pensou em sair de casa?" */
  NARR.ghost(.3);eraCut(4,1000,[0.9,-3.0,.3]);cut({at:[-.3,1.2,-1.8],d:4.4,dv:4.9,az:-6,el:3,fov:36});E13.pages(10,{dur:1.4});
  setAct(NE,'knead');NE.S.look=null;faceTo(NE,NX,-6);
  await say(NE,'e13_14');
  /* N · Dudu de barba e bengala: "tenho mil anos!" / a mãe: "faz mil anos que eu pergunto" */
  closeOn(DU,{h:1.32,d:2.2,dv:2.4,az:14,el:3,fov:34,free:true});DU.S.look='cam';setAct(DU,'hold',{hold:'angry'});
  const d15=say(DU,'e13_15');LIFE.gesture(DU,'hands',1.2);await d15;
  faceTo(NE,NE.S.x+1.2,NE.S.z+2);setAct(NE,'hold',{hold:'proud'});NE.S.look=DU;
  closeOn(NE,{h:1.28,d:2.2,dv:2.4,az:12,el:3,fov:34,free:true,face:false});
  await say(NE,'e13_16');
  /* O · paciência da mãe: 100% */
  WIDE({az:8});setAct(NE,'knead');NE.S.look=null;faceTo(NE,NX,-6);setAct(DU,'idle');DU.S.look=NE;
  const r17=nar('e13_17');HUD2.pac(100,true);await W(1.2);NARR.stamp('100%',{col:'#1f9d4d',rot:-7,y:26,size:1.0});sfx('ding',.7);await r17;
  NARR.head('CAPÍTULO 1',{sub:'A INFÂNCIA DURA UM SÉCULO',col:'cream',dur:2.4,y:'17%'});
  await W(2.6);
}
