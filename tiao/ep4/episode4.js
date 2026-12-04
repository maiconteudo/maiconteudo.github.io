/* ===== EPISÓDIO 4 — "Vida de Dudu: O Elevador" ===== */
const W=s=>sleep(s);
const DM=o=>{if(o.d)o=Object.assign({},o,{d:o.d*(o.d<6?1.32:1.12)});return o;};
const cut=o=>shot(Object.assign({},DM(o),{cut:true}));
const go=o=>shot(Object.assign({},DM(o),{cut:false}));
const cutR=o=>shot(Object.assign({},o,{cut:true}));
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
const EZ=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
function on(f){everyFrame.push(f);return f;}
function off(f){const i=everyFrame.indexOf(f);if(i>=0)everyFrame.splice(i,1);}
function setMood(C,m){C.S.mood=m;}
const cheer=C=>setAct(C,'hold',{hold:'cheer'});
const DU=dudu,NE=neide,ZE=ze,MA=marcao,VE=vera;
const sayE=id=>{window.__sfxlog.push(['voice',+simT.toFixed(3),id]);showCap(SCRIPT[id],VOICE.durs[id],'');return sleep(VOICE.durs[id]+.1);};
/* HUD */
let LOADV=372;
function loadShow(v){$('load').classList.toggle('on',v);}
function loadSet(v,pulse){LOADV=v;$('lv').textContent=String(v).replace('.',',');const L=$('load');L.classList.toggle('ok',v<=350);L.classList.toggle('over',v>350);}
function clockShow(v){$('clock').classList.toggle('on',v);}
function clockTxt(t){$('ck').textContent=t;}
function shades(C,k){const sg=C.shadesG;if(!sg)return;sg.position.set(0,.205+(.016-.205)*k,.246+(.312-.246)*k);sg.rotation.x=-.58*(1-k);}
function shadesAnim(C,from,to,sec){return anim(sec,(e)=>shades(C,from+(to-from)*e),EZ);}
function stageEl(){
  ELV.cutOK=true;hideAll();useSet('elevador');ELV.where('lobby');ELV.floor('T');ELV.door(1);
  [DU,NE,ZE,MA].forEach(c=>{show(c);c.S.frozen=false;c.S.carry=null;c.S.look=null;c.S.mood=null;c.S.stars=false;detachProps(c);c.P.rot=0;c.SPR.rot&&c.SPR.rot.snap(0);setAct(c,'idle');c.S.speed=1;});
  look(DU,'base');shades(DU,0);
  place(DU,-.95,.5,.35);place(NE,-.3,-.15,.3);place(ZE,.45,.4,-.3);place(MA,1.1,-.25,-.45);
  ELV.tb.visible=true;ELV.tb.position.set(-1.2,0,-.85);ELV.tb.rotation.y=.25;
  ELV.gb.visible=true;ELV.gb.position.set(1.32,0,-.9);ELV.bg.visible=true;ELV.bg.position.set(-.7,0,.3);
  ELV.shoes.forEach(s=>s.visible=false);ELV.wigP.visible=false;
  ZE.LEG.forEach(l=>l.shoe.visible=true);if(ZE.toupee){ZE.toupee.visible=true;ZE.toupee.rotation.y=0;}
  loadSet(372);loadShow(false);clockShow(false);clockTxt('9:52');
}
const faces=(a,b)=>faceTo(a,b.S.x,b.S.z);
async function buzz(n){for(let i=0;i<(n||2);i++){sfx('buzz',1);window.shake=1.2;await W(.42);}}
/* ===== CENA 1: a acusação ===== */
async function s1(){
  stageEl();
  cut({at:[0,1.05,0],d:4.5,az:0,el:3,fov:38,rate:0});
  loadShow(true);clockShow(true);
  buzz(2);const pe=sayE('L01');
  [NE,ZE,MA,DU].forEach(c=>{c.S.look='cam';});setMood(MA,'shock');setAct(DU,'shrug');
  await pe;
  // gancho de piada: Dudu para a câmera
  cut({at:DU,h:1.05,d:2.5,az:14,el:3,fov:34,rate:-2});setMood(DU,'sad');DU.S.look='cam';
  const p2=say(DU,'L02');setAct(DU,'shrug');await p2;
  go({at:DU,h:1.05,d:2.2,az:10,el:3,fov:34,rate:-2});
  const p3=say(DU,'L03');setMood(DU,null);setAct(DU,'think');await W(3.4);setAct(DU,'idle');await p3;
  // todos olham para o Marcão
  [NE,ZE,DU].forEach(c=>{c.S.look=MA;});
  cut({at:[.2,1.1,0],d:3.9,az:-12,el:3,fov:36,rate:0});
  const p4=say(MA,'L04');MA.S.look='cam';setMood(MA,'sad');setAct(MA,'shrug');await p4;
  setMood(MA,null);
  cut({at:NE,h:1.0,d:2.6,az:16,el:3,fov:34,rate:0});NE.S.look=MA;
  const p5=say(NE,'L05');setAct(NE,'shrug');await p5;
  // Zé assume o comando
  cut({at:ZE,h:1.05,d:2.6,az:-18,el:3,fov:34,rate:0});ZE.S.look='cam';
  const p6=say(ZE,'L06');setAct(ZE,'point');await W(2.4);setAct(ZE,'idle');await p6;
  clockTxt('9:53');
  // cada um com a sua desculpa
  cut({at:NE,h:1.0,d:2.5,az:14,el:3,fov:34,rate:0});NE.S.look='cam';
  const p7=say(NE,'L07');setAct(NE,'wave');await W(1.2);setAct(NE,'idle');await p7;
  cut({at:ZE,h:1.05,d:2.5,az:-16,el:3,fov:34,rate:0});
  const p8=say(ZE,'L08');setAct(ZE,'think');await p8;setAct(ZE,'idle');
  cut({at:MA,h:1.1,d:2.9,az:-22,el:3,fov:34,rate:0});MA.S.look='cam';
  const p9=say(MA,'L09');setAct(MA,'hold',{hold:'proud'});await p9;setAct(MA,'idle');
  cut({at:DU,h:1.05,d:2.3,az:12,el:3,fov:34,rate:-2});setMood(DU,'sad');DU.S.look='cam';
  const p10=say(DU,'L10');setAct(DU,'shrug');await p10;
  cut({at:ZE,h:1.05,d:2.5,az:-14,el:3,fov:34,rate:0});setMood(DU,null);
  const p11=say(ZE,'L11');setAct(ZE,'hold',{hold:'proud'});await p11;
  // votação
  cut({at:[0,1.05,0],d:4.1,az:0,el:4,fov:36,rate:0});
  const p12=say(ZE,'L12');
  [NE,ZE,MA].forEach(c=>{c.S.look=DU;faces(c,DU);});await W(.8);
  [NE,ZE,MA].forEach(c=>{setAct(c,'hold',{hold:'point'});faces(c,DU);});sfx('ding',.7);
  await p12;
  go({at:DU,h:1.05,d:2.0,az:8,el:3,fov:34,rate:-2});setMood(DU,'shock');DU.S.look='cam';
  const p13=say(DU,'L13');setAct(DU,'scare');await p13;
}
/* ===== CENA 2: a conta ===== */
async function s2(){
  [NE,ZE,MA].forEach(c=>{setAct(c,'idle');});setMood(DU,null);
  cut({at:DU,h:1.05,d:2.6,az:12,el:3,fov:34,rate:0});DU.S.look='cam';
  const p14=say(DU,'L14');setAct(DU,'point');
  await W(3.4);go({at:[.2,2.3,.4],d:2.6,az:0,el:-3,fov:34,rate:0});$('load').classList.add('over');
  await W(2.4);setAct(DU,'idle');cut({at:DU,h:1.05,d:2.2,az:10,el:3,fov:34,rate:-2});await p14;
  const p15=say(DU,'L15');setAct(DU,'idle');await W(1.8);setAct(DU,'point');await p15;setAct(DU,'idle');
  clockTxt('9:55');
  cut({at:[-.2,1.1,.1],d:3.9,az:0,el:3,fov:36,rate:0});
  const p17=say(DU,'L17');faces(DU,MA);setAct(DU,'point');await p17;
  // Marcão tira a bolsa
  go({at:MA,h:1.05,d:2.9,az:-20,el:3,fov:34,rate:0});faces(MA,DU);
  const p18=say(MA,'L18');setAct(MA,'shrug');await p18;
  cut({at:[.8,1.0,1.2],d:3.4,az:58,el:4,fov:38,rate:0});
  const wk=setAct(MA,'walk',{to:[.5,1.7]});await wk;setAct(MA,'walk',{to:[.5,3.2]});
  // pega a bolsa (leva para fora)
  const gb=ELV.gb;const g0=[gb.position.x,gb.position.z];
  await anim(1.6,(e)=>{gb.position.x=g0[0]+(.0-g0[0])*e;gb.position.z=g0[1]+(3.5-g0[1])*e;},EZ);
  loadSet(352);sfx('thud',.6);await W(.3);
  MA.S.speed=1;faces(MA,DU);
  await buzz(1);
  sayE('L01');await W(.4);
  cut({at:MA,h:1.1,d:2.6,az:-16,el:3,fov:34,rate:0});setMood(MA,'shock');MA.S.look='cam';
  const p20=say(MA,'L20');setAct(MA,'scare');await p20;setMood(MA,null);
  // Neide protege o pão de queijo
  cut({at:NE,h:1.0,d:2.5,az:16,el:3,fov:34,rate:0});
  const p22=say(NE,'L22');faceTo(NE,-3,-2);setAct(NE,'hold',{hold:'angry'});await p22;setAct(NE,'idle');faceTo(NE,0,5);
  // Zé tira a peruca e os sapatos
  cut({at:ZE,h:1.05,d:2.6,az:-18,el:3,fov:34,rate:0});ZE.S.look='cam';
  const p23=say(ZE,'L23');await W(.6);
  if(ZE.toupee)ZE.toupee.visible=false;sfx('pop',.8);
  ELV.wigP.visible=true;ELV.wigP.position.set(.2,.0,3.0);
  await W(1.0);
  ZE.LEG.forEach(l=>l.shoe.visible=false);sfx('pop',.8);ELV.shoes.forEach((s,i)=>{s.visible=true;s.position.set(.1+i*.35,0,3.4+i*.1);});
  loadSet(350.8);
  await p23;
  clockTxt('9:56');
  cut({at:DU,h:1.05,d:2.3,az:10,el:3,fov:34,rate:-2});DU.S.look='cam';setMood(DU,'sad');
  const p25=say(DU,'L25');setAct(DU,'shrug');await p25;setMood(DU,null);
}
/* ===== CENA 3: a caixa ===== */
async function s3(){
  setAct(DU,'idle');
  cut({at:DU,h:1.05,d:2.2,az:8,el:3,fov:34,rate:0});DU.S.look='cam';
  const p26=say(DU,'L26');
  await W(1.0);setAct(DU,'think');
  // óculos descem: modo detetive
  shadesAnim(DU,0,1,.45);sfx('pop',.6);
  await W(1.0);
  // varredura pelo elevador, termina na caixa
  cut({at:[0,1.3,0],d:3.2,az:150,el:6,fov:40,rate:-22});
  await W(1.5);cut({at:[-1.15,.32,-.8],d:1.7,az:-55,el:9,fov:32,rate:0});
  sfx('ding',.9);await p26;
  setAct(DU,'idle');
  cut({at:DU,h:1.0,d:2.4,az:10,el:3,fov:34,rate:0});DU.S.look='cam';
  const p27=say(DU,'L27');setAct(DU,'point');faces(DU,{S:{x:-1.2,z:-.85}});await p27;
  cut({at:MA,h:1.1,d:2.8,az:-18,el:3,fov:34,rate:0});faceTo(MA,-1.2,-.85);
  const p28=say(MA,'L28');setAct(MA,'shrug');await p28;
  cut({at:ZE,h:1.05,d:2.5,az:-16,el:3,fov:34,rate:0});faceTo(ZE,-1.2,-.85);
  const p30=say(ZE,'L30');setAct(ZE,'think');await p30;
  // a solução
  cut({at:[-.1,1.0,1.0],d:3.8,az:52,el:4,fov:38,rate:0});faces(DU,{S:{x:-1.2,z:-.85}});
  const p31=say(DU,'L31');setAct(DU,'point');await W(1.4);
  // arrastam a caixa para fora
  place(DU,-.85,-.4,.9);
  const tb=ELV.tb,t0=[tb.position.x,tb.position.z];
  setAct(MA,'walk',{to:[-.4,-.2]});
  await W(.8);
  setAct(DU,'hold',{hold:'proud'});
  await anim(1.6,(e)=>{tb.position.x=t0[0]+(.2-t0[0])*e;tb.position.z=t0[1]+(3.2-t0[1])*e;},EZ);
  sfx('thud',.8);loadSet(325.8);$('load').classList.remove('over');
  await p31;
  clockTxt('9:58');
  const pc=sayE('L32');sfx('ding',.9);await pc;
  // volta a bolsa, sapatos e peruca: cabe tudo
  go({at:[0,1.0,.8],d:4.0,az:-30,el:4,fov:40,rate:0});
  ELV.gb.position.set(1.32,0,-.9);sfx('pop',.7);ELV.wigP.visible=false;ELV.shoes.forEach(s=>s.visible=false);
  ZE.LEG.forEach(l=>l.shoe.visible=true);if(ZE.toupee){ZE.toupee.visible=true;ZE.toupee.rotation.y=Math.PI;}loadSet(347);
  place(DU,-.95,.5,.35);place(MA,1.1,-.25,-.45);setAct(DU,'idle');setAct(MA,'idle');
  cut({at:DU,h:1.05,d:2.3,az:8,el:3,fov:34,rate:0});shadesAnim(DU,1,0,.4);setMood(DU,'happy');DU.S.look='cam';
  const p34=say(DU,'L34');cheer(DU);await p34;
  cut({at:ZE,h:1.05,d:2.5,az:-16,el:3,fov:34,rate:0});setMood(DU,null);setAct(DU,'idle');ZE.S.look='cam';
  const p35=say(ZE,'L35');setAct(ZE,'hold',{hold:'proud'});await p35;
}
/* ===== CENA 4: subida ===== */
async function s4(){
  ELV.cutOK=false;setAct(ZE,'idle');
  // dentro, olhando para as portas
  [DU,NE,ZE,MA].forEach(c=>{c.S.look=null;});place(DU,-.72,.3,0);place(NE,-1.1,-.35,0);place(ZE,.72,.3,0);place(MA,1.1,-.35,0);
  cut({at:[0,1.2,.4],d:3.1,az:180,el:4,fov:40,rate:0});
  await anim(.9,(e)=>ELV.door(1-e),EZ);sfx('doorclose',1);
  clockShow(true);
  // subindo
  const floors=['T','1','2','3','4','5','6','7','8','9','10','11','12'];
  loadShow(false);
  for(let i=0;i<floors.length;i++){ELV.floor(floors[i]);if(i%3===0)sfx('tick',.7);window.shake=.4;await W(.26);}
  clockTxt('10:03');
  go({at:[0,1.2,.4],d:2.8,az:180,el:4,fov:40,rate:0});
  sfx('ding',1);ELV.where('f12');ELV.floor('12');
  place(VE,0,3.6,Math.PI);VE.S.look=null;show(VE);setAct(VE,'idle');
  await anim(1.1,(e)=>ELV.door(e),EZ);
  await W(.4);
  // Vera esperando
  cutR({at:VE,h:1.1,d:4.5,az:180,el:2,fov:28,rate:0});
  const p36=say(VE,'L36');setAct(VE,'idle');await p36;
  // reverso: Dudu
  place(DU,-1.25,1.85,.35);
  cut({at:DU,h:1.05,d:2.5,az:-30,el:3,fov:34,rate:0});
  DU.S.look=VE;setMood(DU,'sad');
  const p37=say(DU,'L37');setAct(DU,'shrug');await p37;setMood(DU,null);
  // câmera de segurança
  cut({at:[1.3,2.72,-.88],d:1.5,az:-18,el:-9,fov:34,rate:0});
  const p38=say(VE,'L38');sfx('ding',.6);await p38;
  // reação
  cutR({at:VE,h:1.1,d:4.2,az:180,el:2,fov:24,rate:0});
  const p39=say(VE,'L39');await p39;
  cut({at:DU,h:1.05,d:2.4,az:-30,el:3,fov:34,rate:0});DU.S.look=VE;
  const p40=say(VE,'L40');setMood(DU,'shock');await p40;
  const p41=say(DU,'L41');setMood(DU,'happy');setAct(DU,'idle');await p41;
  shadesAnim(DU,0,1,.5);sfx('pop',.7);
  cutR({at:VE,h:1.1,d:4.4,az:180,el:2,fov:26,rate:0});
  const p42=say(VE,'L42');await p42;
  // Neide entrega o pão de queijo
  cut({at:[0,1.05,2.4],d:4.6,az:68,el:4,fov:38,rate:0});
  place(NE,-.3,1.5,0.1);NE.S.look=null;
  const pn=say(NE,'L45');setAct(NE,'walk',{to:[.0,3.6]});await pn;
  cutR({at:VE,h:1.1,d:4.4,az:180,el:2,fov:26,rate:0});
  const p46=say(VE,'L46');setAct(VE,'laugh');await p46;
  // Zé e a peruca ao contrário
  place(ZE,1.25,1.9,-.2);ZE.S.look=VE;
  cut({at:ZE,h:1.05,d:2.6,az:-45,el:3,fov:34,rate:0});
  const p47=say(ZE,'L47');await p47;
  cutR({at:VE,h:1.1,d:4.4,az:180,el:2,fov:26,rate:0});
  const p48=say(VE,'L48');setAct(VE,'point');await p48;
  setAct(VE,'idle');
  // olha para câmera: fecho
  cut({at:DU,h:1.05,d:2.3,az:-25,el:3,fov:34,rate:0});place(DU,-.4,1.7,.45);DU.S.look='cam';setMood(DU,'happy');
  const p50=say(DU,'L50');setAct(DU,'wave');await p50;
  go({at:DU,h:1.1,d:2.0,az:-25,el:3,fov:34,rate:2});
  const p51=say(DU,'L51');setAct(DU,'idle');await p51;
  endCard(true);await W(3.2);
}
