/* ===== EP.13 · CAP.1 — "A INFÂNCIA DURA UM SÉCULO" (escola → adolescência → faculdade → 312 anos → boleto) · a MESMA cozinha ===== */
const AGE=(a,o)=>{E13.age(DU,a);HUD2.age(a,o);};
const PHM=mkPhone([(c,w,h)=>{c.fillStyle='#f4f6fb';c.fillRect(0,0,w,h);c.fillStyle='#2a6af0';c.fillRect(0,0,w,46);c.fillStyle='#fff';c.font='700 24px Fredoka,Arial';c.textAlign='center';c.fillText('E-MAIL',w/2,32);
  c.fillStyle='#14101a';c.font='700 19px Fredoka,Arial';c.fillText('Orientação do TCC',w/2,86);c.font='600 15px Fredoka,Arial';c.fillStyle='#667';c.fillText('enviado há 3 anos',w/2,112);
  c.fillStyle='#e5533d';c.fillRect(14,140,w-28,40);c.fillStyle='#fff';c.font='700 18px Fredoka,Arial';c.fillText('SEM RESPOSTA',w/2,167);c.fillStyle='#ccd3e0';c.fillRect(14,200,w-28,12);c.fillRect(14,222,w-60,12);}]);
async function C1(){
  /* 1 · primeiro dia de aula (60 anos): de costas, a mochila maior que ele; a mãe lá no fundo com a marmita (3 planos de profundidade) */
  NARR.ghost(.4);stageC({age:60,era:0,chin:[-.55,-.55,.6]});E13.packOn(DU);faceTo(DU,NX,-6);
  cut({at:[DX+.05,.85,DZ],d:3.0,dv:3.3,az:-8,el:7,fov:36});
  NARR.head('SEGUNDA · 07h30',{sub:'1º DIA DE AULA',col:'cream',dur:2.2,y:'17%'});
  const r1=nar('c1_01');go({at:[DX+.1,.95,DZ],d:2.5,dv:2.9,az:-4,el:6,fov:36,k:[2,2]});
  await W(1.5);HUD2.show(true);await W(.9);
  faceTo(DU,DX+1.2,DZ+4);setAct(DU,'hop');E13.wob(E13.packG,.14,1.0);sfx('boing',.5);E13.recoil(DU,.6);await r1;
  /* 2 · "Mãe… quando eu me formo?" */
  CU(DU,{h:1.05,d:2.0,dv:2.4,az:12});DU.S.look='cam';
  const d2=say(DU,'c1_02');LIFE.gesture(DU,'shrug',1.2);await d2;
  /* 3 · a mãe traz o pão: "cento e cinquenta anos, filho. Come o pão." */
  E13.packOff(DU);setAct(NE,'walk',{to:[DX+1.05,DZ-.35],speed:2.6});faceTo(NE,DX+1.05,DZ-.35);DU.S.look=NE;faceTo(DU,DX+1.05,DZ-.35);
  WIDE({az:-18,at:[-.2,1.18,-1.9]});E13.bunOn(NE,1);
  const n3=say(NE,'c1_03');await W(1.0);faceTo(NE,DX,DZ);setAct(NE,'offer');
  await W(1.0);NARR.stamp('150 ANOS',{col:'#d6342c',rot:-6,y:21,size:1.0});sfx('ding',.5);E13.recoil(DU,.8);await n3;
  /* 4 · a escola em números (a mesma cozinha vira sala de aula) */
  NARR.ghost(.3);E13.bunOff();NEback();place(NE,NX,NZ,0);faceTo(NE,NX,-6);
  E13.boardTxt(['ESCOLA','12 anos']);E13P.board.visible=true;E13P.desk.position.set(DX+.05,0,DZ+.72);E13P.desk.rotation.y=.25;E13P.desk.visible=true;
  place(DU,DX,DZ,0);faceTo(DU,-2.0,-2.4);calm(DU);HUD2.age(75,{dur:.3});E13.age(DU,75);
  WIDE({az:-2,at:[-1.5,1.18,-1.9]});
  const r4=nar('c1_04');await W(1.9);E13.boardTxt(['ESCOLA','150 anos'],'#ffe14d');sfx('chime',.5);E13.cnt(12,150,{label:'ANOS DE ESCOLA',dur:1.6,y:'27%'});E13.pages(8,{dur:1.2,x0:-1,xw:4});await r4;
  /* 5 · Marcão na lousa: "Quem sabe quanto é sete vezes oito?" — o Dudu levanta a mão na hora */
  show(MA);place(MA,-2.95,-2.1,0);faceTo(MA,DX,DZ);calm(MA);E13.boardTxt(['7 × 8 = ?']);
  setAct(DU,'raise');DU.S.look=MA;
  CU(MA,{h:1.3,d:2.6,dv:3.1,az:34,el:3,face:false});
  const m5=say(MA,'c1_05');await W(1.2);E13.recoil(DU,.5);await m5;
  /* 6 · mão levantada por 30 anos: teia, poeira e o calendário voando */
  E13.webMk&&0;const web=E13.webMk(.5);scene.add(web);E13.web1=web;holdIn(web,DU,1,{oy:.2,oz:.04});
  NARR.ghost(.3);cut({at:[DX-.1,1.1,DZ],d:3.6,dv:3.9,az:30,el:2,fov:36});E13P.dust.position.set(DX,0,DZ+.1);E13P.dust.visible=true;
  const r6=nar('c1_06');HUD2.age(90,{dur:.5});E13.age(DU,90);await W(.9);E13.pages(10,{dur:1.6,x0:-2,xw:4});
  go({at:[DX-.1,1.2,DZ],d:3.0,dv:3.3,az:26,el:2,fov:36,k:[2,2]});E13.age(DU,105);HUD2.age(105,{dur:1.2});await W(1.4);
  web.visible=true;web.scale.setScalar(1);E13.pin(web,.4,'pop');await W(.6);
  HUD2.age(120,{dur:.9});E13.age(DU,120);setAct(DU,'hold',{hold:'proud'});NARR.tag('56?!',{C:DU,head:true,dur:1.8});sfx('ding',.6);
  setAct(MA,'hold',{hold:'shock'});await r6;
  holdOut(web);web.visible=false;E13P.dust.visible=false;setAct(MA,'idle');
  /* 7 · recreio de 15 minutos (que ninguém multiplicou) */
  NARR.ghost(.3);E13P.cd.visible=true;E13.cdTxt('RECREIO','15:00');E13.bunOn(DU,1);setAct(DU,'hum');DU.S.look=null;faceTo(DU,DX+1.3,DZ+3);HUD2.age(140,{dur:.3});E13.age(DU,140);
  WIDE({az:8,at:[.1,1.3,-1.9]});
  const r7=nar('c1_07');await W(.8);sfx('bell',.7);
  await anim(2.2,u=>{const s=Math.max(0,Math.round(900*(1-u*u)));E13.cdTxt('RECREIO',String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'),u>.8?'#ff5a4a':'#ffe14d');},x=>x);
  sfx('bell',.8);window.shake=2;await r7;
  CU(DU,{h:1.1,d:2.0,dv:2.4,az:16});DU.S.look='cam';E13.bunOff();setAct(DU,'hold',{hold:'shock'});E13.recoil(DU,1.2);
  await say(DU,'c1_08');E13P.cd.visible=false;E13P.board.visible=false;E13P.desk.visible=false;MA.root.visible=false;
  /* 8 · adolescência: 75 anos de "eu não pedi pra nascer" */
  NARR.ghost(.35);HUD2.age(150,{dur:.3});AGE(150,{snap:true});E13.hphOn(DU);setAct(DU,'mad');faceTo(DU,DX-1,DZ+2);DU.S.look=null;
  WIDE({az:-14});
  const r8=nar('c1_13');NARR.stamp('75 ANOS',{col:'#7a3fd6',rot:-6,y:28,size:1.0});await W(2.1);NARR.tag('EU NÃO PEDI PRA NASCER',{C:DU,head:true,dur:2.3});await r8;
  /* 9 · "NINGUÉM ME ENTENDE!" — bate a porta; a paciência desce 1% */
  CU(DU,{h:1.25,d:2.0,dv:2.4,az:10,el:-4});DU.S.look='cam';setAct(DU,'hold',{hold:'angry'});AGE(175,{dur:.3});
  const d14=say(DU,'c1_14');LIFE.gesture(DU,'hands',1.0);await W(.6);window.shake=5;sfx('bang',.8);sfx('doorclose',.7);HUD2.pac(99,true);E13.recoil(DU,1.5);E13.wob(E13.cm,.25,1.0);await d14;
  /* 10 · a mãe, calma: "Sua avó me aguentou setenta e cinco anos" (a foto da Vovó na parede) */
  E13.hphOff(DU);setAct(DU,'idle');DU.S.look=NE;E13P.vpic.visible=true;NElook(DU);
  cut({at:[.8,1.5,-2.4],d:3.1,dv:4.1,az:-4,el:3,fov:34});
  const n15=say(NE,'c1_15');await W(2.3);NARR.tag('VOVÓ',{P:[1.55,2.18,-3.5],dur:1.8});go({at:[1.1,1.5,-2.4],d:2.7,dv:3.6,az:-2,el:3,fov:34,k:[2,2]});await n15;
  /* 11 · paciência 99% → 100% em um segundo */
  NEback();WIDE({az:6});setAct(DU,'idle');DU.S.look=NE;
  const r16=nar('c1_16');HUD2.pac(99,false);await W(2.8);HUD2.pac(100,true);NARR.stamp('100%',{col:'#1f9d4d',rot:-7,y:26,size:.9});sfx('ding',.7);await r16;
  /* 12 · "Mãe… eu tenho duzentos anos!" / "Faz duzentos anos que eu pergunto." */
  AGE(200,{dur:.5});E13.chinAt(.9,-.4,.6);
  CU(DU,{h:1.3,d:2.1,dv:2.4,az:14});DU.S.look='cam';setAct(DU,'hold',{hold:'angry'});
  const d17=say(DU,'c1_17');LIFE.gesture(DU,'hands',1.2);await d17;
  NElook(DU);faceTo(NE,NE.S.x+1.2,NE.S.z+2);CU(NE,{h:1.28,d:2.2,dv:2.5,az:12,face:false});
  await say(NE,'c1_18');
  /* 13 · faculdade: 50 anos; TCC: 6 — a pilha chega no teto */
  NARR.ghost(.35);NEback();AGE(225,{snap:true});E13.capOn(DU);setAct(DU,'idle');DU.S.look=null;faceTo(DU,.6,-1.0);
  place(DU,-.5,-1.3,0);faceTo(DU,1.15,-1.2);show(ZE);place(ZE,1.15,-1.2,0);faceTo(ZE,-.5,-1.3);calm(ZE);E13P.desk.position.set(1.15,0,-.65);E13P.desk.rotation.y=Math.PI;E13P.desk.visible=true;
  E13P.tcc.position.set(-1.7,0,-2.0);E13P.tcc.visible=true;E13.tccSet(.05);
  WIDE({az:-6,at:[-.2,1.3,-1.9],dv:5.9,fov:38});
  const r9=nar('c1_09');await W(1.6);E13.cnt(0,6,{label:'ANOS DE TCC',dur:1.5,y:'27%'});
  anim(1.8,u=>E13.tccSet(.05+2.5*EZ(u)),x=>x);sfx('rumble',.4);await r9;
  /* 14 · "Professor, o senhor viu meu e-mail?" / "Hum… tô vendo." */
  CU(DU,{h:1.2,d:2.2,dv:2.6,az:18,el:3,face:false});faceTo(DU,ZE.S.x,ZE.S.z);DU.S.look=ZE;phHold(PHM,DU,1,-.05,.05,.12,0,.5,0);PHM.userData.scr(0);
  const d10=say(DU,'c1_10');LIFE.gesture(DU,'explain',1.0);await d10;
  phOff(PHM);CU(ZE,{h:1.3,d:2.3,dv:2.6,az:-18,face:false});setAct(ZE,'think');ZE.S.look='cam';
  const z11=say(ZE,'c1_11');await W(.8);NARR.tag('VISUALIZADO',{C:ZE,head:true,dur:1.6});await z11;
  /* 15 · 25 semanas para responder (pra ele, foi rápido) */
  calm(ZE);ZE.S.look=null;WIDE({az:-4,at:[-.2,1.3,-1.9],dv:5.9,fov:38});
  const r12=nar('c1_12');E13.pages(14,{dur:1.8,x0:-3,xw:6});E13.cnt(0,25,{label:'SEMANAS PRA RESPONDER',dur:1.8,y:'27%'});
  await W(2.8);setAct(ZE,'shrug');NARR.stamp('RÁPIDO',{col:'#1f9d4d',rot:-7,y:30,size:1.0});sfx('ding',.6);await r12;
  /* 16 · 312 anos: sair de casa numa vida normal = 25 anos */
  NARR.ghost(.35);E13.capOff(DU);ZE.root.visible=false;E13P.desk.visible=false;E13P.tcc.visible=false;AGE(312,{snap:true});E13.bagOn(DU);
  place(DU,-.2,-.6,0);faceTo(DU,-3.8,-.6);calm(DU);setAct(NE,'knead');
  WIDE({az:20,at:[-.8,1.2,-1.5]});
  const r19=nar('c1_19');await W(1.6);NARR.stamp('312 ANOS',{col:'#d6342c',rot:-6,y:28,size:1.05});sfx('ding',.6);
  setAct(DU,'walk',{to:[-3.5,-.6],speed:1.1});go({at:[-1.8,1.2,-1.2],d:4.3,dv:4.9,az:20,el:4,fov:36,k:[1.5,1.5]});await r19;
  /* 17 · "Só que o Dudu não saiu. Ele fez pior. Ele assinou um boleto." */
  const r20=nar('c1_20');setAct(DU,'idle');faceTo(DU,DX+2.2,DZ+.2);await W(.2);
  E13.bagOff();place(DU,1.0,-.7,0);faceTo(DU,1.9,-1.1);E13.penOn(DU);setAct(DU,'hold',{hold:'proud'});
  cut({at:[1.2,.9,-.9],d:3.4,dv:4.2,az:22,el:12,fov:36});
  await W(1.6);sfx('paper',.8);NARR.tag('BOLETO ASSINADO',{C:DU,head:true,dur:1.8});
  const fn=E13.ribFall(1.0,1.05,-.45);await anim(2.2,u=>E13.rib(fn,.04+.96*EZ(u),.13),x=>x);
  go({at:[2.2,.6,-.5],d:4.8,dv:5.6,az:28,el:22,fov:38,k:[1.5,1.5]});await r20;E13.penOff();
}
