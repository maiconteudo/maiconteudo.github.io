/* ===== CENA 1: o saguão ===== */
async function s1(){
  stageBase();ELV.cutOK=false;
  place(DU,.1,16.0,Math.PI);show(DU);place(ZE,1.6,8.8,0);show(ZE);
  clockShow(true);
  chapter('SEGUNDA-FEIRA','8:57',2.4);
  cut({at:DU,h:1.1,d:3.7,az:165,el:5,fov:36,rate:0});
  const wk=route(DU,[[1.5,10.5]]);
  const p3=think('L03');
  go({at:DU,h:1.1,d:3.7,az:150,el:4,fov:36,rate:0});
  await Promise.all([p3,wk]);
  // conversa com seu Zé
  cut({at:[1.55,1.1,9.6],d:3.0,az:-80,el:3,fov:36,rate:0});
  ZE.S.look=DU;DU.S.look=ZE;faceTo(DU,ZE.S.x,ZE.S.z);
  const p4=say(ZE,'L04');setAct(ZE,'wave');
  await W(.7);cut({at:ZE,h:1.1,d:2.4,az:-35,el:3,fov:34,rate:0});setAct(ZE,'idle');
  await p4;
  cut({at:DU,h:1.2,d:2.4,az:215,el:3,fov:34,rate:0});setMood(DU,'happy');
  const p5=say(DU,'L05');setAct(DU,'idle');await p5;setMood(DU,null);
  // aviso
  cut({at:ZE,h:1.1,d:2.5,az:-30,el:3,fov:34,rate:0});
  const p6=say(ZE,'L06');
  await W(1.2);
  cut({at:[0,1.3,1.2],d:4.4,az:0,el:3,fov:40,rate:0});
  await W(1.5);
  // o povo chega
  show(NE);show(MA);place(NE,-.3,16.3,Math.PI);place(MA,1.1,16.9,Math.PI);
  route(NE,[[1.2,3.2]]);route(MA,[[.35,4.6]]);
  cut({at:[.4,1.1,11.5],d:3.9,az:100,el:5,fov:38,rate:0});
  await W(1.6);
  cut({at:ZE,h:1.1,d:2.5,az:35,el:3,fov:34,rate:0});setAct(ZE,'point');
  await p6;setAct(ZE,'idle');
  // Dudu vai chamar o elevador
  const wk2=route(DU,[[-.4,5.8],[-1.4,2.15]]);
  cut({at:[0,1.2,4.5],d:4.6,az:-24,el:4,fov:38,rate:0});
  await W(1.0);
  const p7=think('L07');
  await wk2;
  cut({at:[-1.3,1.1,2.1],d:2.3,az:-58,el:3,fov:34,rate:0});
  DU.S.look=null;faceTo(DU,-1.4,0);
  setAct(DU,'press');
  for(let i=0;i<5;i++){sfx('press',.8);ELV.cb.forEach(b=>b.material.color.setHex(i%2?0xffe9a8:0xff6a4a));await W(.33);}
  ELV.cb.forEach(b=>b.material.color.setHex(0xff6a4a));
  setAct(DU,'idle');
  await p7;
  // Neide e Marcão (viram para a conversa)
  faceTo(NE,NE.S.x,NE.S.z+10);faceTo(MA,MA.S.x,MA.S.z+10);faceTo(DU,DU.S.x,DU.S.z+10);
  NE.S.look='cam';
  cut({at:NE,h:1.2,d:2.5,az:25,el:3,fov:34,rate:0});
  const p8=say(NE,'L08');await p8;
  MA.S.look='cam';
  cut({at:MA,h:1.25,d:2.7,az:-25,el:3,fov:34,rate:0});
  const p9=say(MA,'L09');await p9;
  // Dudu e os cafés
  cut({at:DU,h:1.2,d:2.5,az:-20,el:3,fov:34,rate:0});DU.S.look='cam';setMood(DU,'sad');
  const p10=think('L10');setAct(DU,'shrug');
  await p10;setMood(DU,null);
  // elevador chega
  sfx('ding',1);dropCup();
  cut({at:[0,1.1,1.2],d:4.4,az:-30,el:3,fov:40,rate:0});
  await anim(1.1,(e)=>ELV.door(e),EZ);
  NE.S.look=null;MA.S.look=null;DU.S.look=null;
  const pd=route(DU,[[-.25,1.9],[0,.2]]);
  await W(.7);
  const pn=route(NE,[[.45,1.9],[1.05,.2]]);
  await W(.9);
  const pm=route(MA,[[-.4,2.0],[-.35,1.4],[-1.05,.2]]);
  await Promise.all([pd,pn,pm]);
  [DU,NE,MA].forEach(c=>faceTo(c,c.S.x,c.S.z+10));
  await W(.8);
  await anim(.9,(e)=>ELV.door(1-e),EZ);sfx('doorclose',1);
}
/* ===== CENA 2: a subida ===== */
async function s2(){
  ELV.cutOK=true;ELV.door(0);dropCup();
  rowPlace();setAct(DU,'idle');setAct(NE,'hum');setAct(MA,'idle');[DU,NE,MA].forEach(c=>{c.S.look=null;});
  clockShow(false);clima(1);sfx('hum',.45);
  wideRow();
  const p11=think('L11');
  flr(1);await W(1.2);flr(2);await W(1.3);flr(3);
  closeOn(DU,{az:-12});DU.S.look=null;setMood(DU,'happy');
  await p11;setMood(DU,null);
  // o momento
  const p12=think('L12');
  wideRow({rate:0});
  await W(.9);
  sfx('pum',1);onomato('PRRRT!');window.shake=1.6;clima(2);
  setAct(DU,'tense');setAct(MA,'tense');
  go({at:[0,1.05,.2],d:3.7,az:0,el:3,fov:34,rate:0});
  await p12;
  // regra do elevador
  const p13=think('L13');
  clima(3);
  closeOn(DU,{az:12,d:2.6});DU.S.look='cam';
  await W(2.2);
  dropEggs();closeOn(MA,{az:-18,d:2.7});setAct(MA,'fan');MA.S.look=null;
  await W(1.9);
  closeOn(NE,{az:16});setAct(NE,'hum');NE.S.look=null;
  await W(1.5);
  go({at:[0,1.7,.2],d:3.2,az:0,el:-6,fov:34,rate:0});DU.S.look=NE;
  await p13;
  // abafado hoje
  flr(4,true);
  closeOn(MA,{az:-16,d:2.7});setAct(MA,'fan');
  const p14=say(MA,'L14');await p14;
  closeOn(DU,{az:10,d:2.6});DU.S.look='cam';setAct(DU,'tense');
  const p15=say(DU,'L15');await p15;
  closeOn(NE,{az:14});
  const p16=say(NE,'L16');setMood(NE,'happy');await p16;setMood(NE,null);
  // dilema
  clima(4);
  const p17=think('L17');
  closeOn(DU,{d:2.6,az:-8});DU.S.look=NE;
  await W(1.6);DU.S.look=MA;
  await W(1.6);DU.S.look='cam';
  await p17;
  // olhar o número do andar (câmera dentro do elevador, painel voltado para dentro)
  const p18=think('L18');
  DU.S.look=[0,5];
  cutR({at:[0,2.5,1.2],d:2.6,az:180,el:-10,fov:36,rate:0});
  await p18;
  // 5º andar
  flr(5);ELV.where('f12');ELV.setSign('5º ANDAR');
  sfx('ding',1);
  place(VE,0,5.0,Math.PI);show(VE);VE.S.look=null;setAct(VE,'idle');
  cut({at:[0,1.0,1.4],d:3.8,az:-30,el:3,fov:36,rate:0});
  const pe=sayE('L29');
  await anim(1.0,e=>ELV.door(e),EZ);await pe;
  const pv=say(VE,'L19');
  route(VE,[[0,2.3]]);
  await W(1.3);
  cut({at:[0,1.25,1.6],d:3.4,az:-62,el:3,fov:36,rate:0});
  VE.S.look=DU;
  await W(.9);
  sfx('sniff',1);setAct(VE,'cough');
  await W(1.1);
  cut({at:[0,1.0,1.4],d:3.8,az:-30,el:3,fov:36,rate:0});
  route(VE,[[-1.9,3.0]]);
  await pv;
  const p20=think('L20');sfx('hum',.4);
  await anim(.9,e=>ELV.door(1-e),EZ);sfx('doorclose',1);
  show(VE,false);
  flr(6);
  closeOn(NE,{az:16});setAct(NE,'hum');
  await p20;
  // 7º andar
  flr(7);ELV.setSign('7º ANDAR');
  sfx('ding',1);
  cut({at:[-.5,1.0,1.4],d:3.8,az:-24,el:3,fov:36,rate:0});
  const pe2=sayE('L30');
  await anim(1.0,e=>ELV.door(e),EZ);await pe2;
  setAct(MA,'idle');
  const p21=say(MA,'L21');
  closeOn(MA,{az:-22,d:2.7});
  await W(.8);
  route(MA,[[-.7,1.6],[-1.2,3.2],[-3.4,6.0]],1.25);
  cut({at:[-.6,1.0,1.8],d:3.9,az:32,el:3,fov:36,rate:0});
  await p21;
  await anim(.9,e=>ELV.door(1-e),EZ);sfx('doorclose',1);show(MA,false);
  // suspeitos (agora com mais espaço entre os dois)
  place(DU,-.6,.2,0);place(NE,.8,.2,0);
  const p22=think('L22');sfx('hum',.4);
  cut({at:[.1,1.1,.2],d:3.4,az:0,el:3,fov:34,rate:0});
  faceTo(DU,NE.S.x,NE.S.z);faceTo(NE,DU.S.x,DU.S.z);DU.S.look=NE;NE.S.look=DU;setAct(DU,'tense');
  flr(8);await W(1.5);flr(9);await W(1.3);
  closeOn(NE,{az:20,d:2.8});setAct(NE,'hum');
  flr(10);await W(1.2);
  closeOn(DU,{az:-14,d:2.8});
  await p22;
  flr(11);
  const p23=say(NE,'L23');
  closeOn(NE,{az:12,d:2.8});setMood(NE,'happy');
  await p23;
  cut({at:DU,h:1.2,d:2.6,az:-10,el:3,fov:34,rate:0});DU.S.look='cam';setAct(DU,'fan');
  const p24=say(DU,'L24');await p24;
}
/* ===== CENA 3: a confissão ===== */
async function s3(){
  flr(12);ELV.setSign('12º ANDAR');sfx('ding',1);
  const pe3=sayE('L31');
  cut({at:[.1,1.0,1.4],d:3.8,az:-26,el:3,fov:36,rate:0});
  setAct(DU,'idle');
  await anim(1.0,e=>ELV.door(e),EZ);await pe3;
  clima(1,'RESOLVIDO');
  const p25=say(NE,'L25');
  cut({at:NE,h:1.2,d:2.7,az:14,el:3,fov:34,rate:0});faceTo(NE,DU.S.x,DU.S.z);NE.S.look=DU;
  await W(2.9);
  cut({at:DU,h:1.2,d:2.6,az:-12,el:3,fov:34,rate:0});setMood(DU,'shock');DU.S.look=NE;
  await W(1.7);
  // Neide sai
  cut({at:[.4,1.0,1.5],d:3.9,az:-32,el:3,fov:36,rate:0});
  route(NE,[[.8,1.5],[1.4,3.0],[3.2,5.6]],1.1);
  await p25;
  closeOn(DU,{az:-10,d:2.6});DU.S.look='cam';
  const p26=say(DU,'L26');setAct(DU,'scare');await p26;setMood(DU,null);
  const p27=think('L27');
  setAct(DU,'idle');
  go({at:DU,h:1.2,d:3.4,az:0,el:3,fov:36,rate:0});
  await W(.6);
  route(DU,[[0,4.8]],.9);
  await W(2.4);
  await p27;
  const p28=say(DU,'L28');
  cut({at:DU,h:1.2,d:2.6,az:0,el:3,fov:34,rate:0});DU.S.look='cam';setMood(DU,'happy');setAct(DU,'wave');
  await p28;
  endCard(true);await W(3.2);
}
