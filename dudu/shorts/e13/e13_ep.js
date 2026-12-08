/* ===== EP.13 · CTAs dos Shorts (A–D) e epílogo do longo ===== */
/* CTA: a pergunta pro comentário + "vídeo completo no canal, link no comentário fixado" (placa) — a mesma cozinha, o Dudu acenando */
async function CTAx(id,o){
  NARR.ghost(.35);stageC({age:o.age,era:o.era||0,hud:false,chin:o.chin});E13.age(DU,o.age);
  if(o.extra)o.extra();
  faceTo(DU,DX+1.2,DZ+4);setAct(DU,'idle');DU.S.look='cam';NElook(null);NE.S.look='cam';faceTo(NE,NX+.6,NZ+3);
  cut({at:[-.4,1.15,-1.9],d:3.6,dv:4.6,az:10,el:4,fov:36});
  const r=nar(id),dur=VOICE.durs[id];
  go({at:[-.35,1.2,-1.9],d:3.1,dv:4.1,az:6,el:4,fov:36,k:[1.5,1.5]});
  await W(.5);LIFE.gesture(DU,'explain',1.2);NARR.stamp(o.stamp||'COMENTA!',{col:o.col||'#d6342c',rot:-6,y:22,size:.62});sfx('ding',.6);
  await W(dur*.5);setAct(DU,'wave');DU.S.look='cam';
  NARR.sign({title:'VÍDEO COMPLETO',label:'link no comentário fixado',note:o.note||'está no canal · tem mais Dudu lá!',y:'15%',dur:Math.max(2.4,dur*.5-.2)});
  E13.stretch(DU,.8);await r;await W(.4);
}
const CTA_A=()=>CTAx('cta_a',{age:312,era:0,stamp:'COMENTA O NÚMERO!',chin:[-.9,-.5,.6]});
const CTA_B=()=>CTAx('cta_b',{age:480,era:1,stamp:'QUAL FOI O SEU?',col:'#2a6af0',chin:[1.2,-.4,1.1]});
const CTA_C=()=>CTAx('cta_c',{age:690,era:2,stamp:'QUEM É O TIO?',col:'#7a3fd6',chin:[.2,-.5,.3],extra:()=>{E13P.pave.position.set(1.1,.785,-1.1);E13.pin(E13P.pave,.1,false);E13.paveLive=true;E13P.tree.visible=true;E13P.xl.visible=true;}});
const CTA_D=()=>CTAx('cta_d',{age:1000,era:4,stamp:'SUA TEORIA?',col:'#1f9d4d',note:'inscreva-se e vem mais Dudu!',chin:[-1.2,-.6,.4]});
/* interlúdios do longo: o tempo passa, a mãe segue perguntando (contador + folhas do calendário) */
async function TLX(o){
  NARR.ghost(.3);stageC({age:o.a0,era:o.e0,chin:o.chin||[-1.2,-.6,.6]});E13.age(DU,o.a0);HUD2.show(true);
  faceTo(DU,DX+1.0,DZ+3);DU.S.look='cam';setAct(DU,'idle');
  cut({at:[.3,1.2,-1.6],d:4.4,dv:5.6,az:8,el:3,fov:38});
  go({at:[.2,1.25,-1.7],d:3.8,dv:4.8,az:-4,el:3,fov:38,k:[.9,.9]});
  const T=o.dur||6.2;
  E13.cnt(o.q0,o.q1,{label:'PERGUNTAS DA MÃE',dur:T-.8,y:'27%',col:'#ff6fa0',fmt:v=>String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g,'.')});
  E13.pages(30,{dur:T-1,x0:-3,xw:6});
  if(o.a1!==o.a0){HUD2.age(o.a1,{dur:T-1});E13.age(DU,o.a1);}
  LIFE.gesture(DU,'shrug',1.0);
  for(let i=0;i<Math.floor((T-.9)/.5);i++){sfx('tick',.35);await W(.5);}
  NARR.stamp(o.stamp,{col:o.col||'#d6342c',rot:-6,y:22,size:.6});sfx('ding',.5);await W(.9);E13.cntOff();
}
const TL1=()=>TLX({a0:312,a1:312,e0:0,q0:113880,q1:119000,stamp:'AINDA PERGUNTANDO'});
const TL2=()=>TLX({a0:500,a1:500,e0:1,q0:182500,q1:190000,stamp:'SEM PAUSA',col:'#7a3fd6'});
const TL3=()=>TLX({a0:700,a1:800,e0:2,q0:255500,q1:292000,stamp:'SÓ AUMENTA',col:'#1f9d4d'});
/* epílogo do longo */
async function EP(){
  NARR.ghost(.4);stageC({age:1000,era:4,hud:false,chin:[-1.0,-.5,.6]});E13.age(DU,1000);
  faceTo(DU,DX+1.2,DZ+4);DU.S.look='cam';NE.S.look='cam';faceTo(NE,NX+.5,NZ+3);setAct(NE,'hold',{hold:'proud'});
  cut({at:[-.4,1.15,-1.9],d:3.6,dv:4.6,az:10,el:4,fov:36});
  const r1=nar('ep_01');NARR.stamp('COMENTA O NÚMERO!',{col:'#d6342c',rot:-6,y:22,size:.62});LIFE.gesture(DU,'explain',1.2);await r1;
  /* chinelo: ele esteve em TODAS as cenas */
  CU(DU,{h:.35,d:2.6,dv:3.0,az:8,el:30,face:false,free:true,at:[-1.0,.1,-.5]});
  E13.chinAt(-1.0,-.5,.5);E13.chin.scale.setScalar(2.4);
  const r2=nar('ep_02');await W(.4);NARR.tag('O CHINELO!',{P:[-1.0,.35,-.5],dur:2.4});sfx('ding',.6);E13.burst(-1.0,.2,-.5,{n:14,col:[0xffd23f,0xff6fa0,0x3dd6ff],r:1.2,dur:.8});await r2;
  E13.chin.scale.setScalar(1.25);E13.chinAt(-1.0,-.5,.5);
  /* próximo vídeo */
  cut({at:[-.4,1.15,-1.9],d:3.6,dv:4.6,az:10,el:4,fov:36});DU.S.look='cam';setAct(DU,'hold',{hold:'shock'});
  const r3=nar('ep_03');await W(1.4);NARR.sign({title:'PRÓXIMO VÍDEO',label:'E SE NINGUÉM PRECISASSE DORMIR?',note:'se inscreve e ativa o sininho',y:'16%',dur:9});
  await W(1.8);setAct(DU,'hold',{hold:'proud'});await r3;await W(6.5);
}

/* base de THUMB (sem HUD/legendas): Dudu de 1.000 anos chocado + a mãe + o bolo de mil velas · uso: thumb13.js (?part=TH) */
async function THUMB(){
  NARR.ghost(.01);stageC({age:1000,era:0,hud:false,chin:[-.6,-.4,.6]});E13.age(DU,1000);
  E13P.cake.visible=true;E13.flameK=1;
  place(DU,1.2,-.45,0);faceTo(DU,1.9,2.5);DU.S.look='cam';setAct(DU,'hold',{hold:'shock'});
  place(NE,2.7,-.5,0);faceTo(NE,2.2,2.5);NE.S.look='cam';setAct(NE,'hold',{hold:'angry'});
  cut({at:[1.95,1.05,-.8],d:3.2,dv:3.4,az:0,el:3,fov:38});
  await W(4);
}
