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
