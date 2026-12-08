/* ===== EP.13 · CAP.4 — "MIL ANOS DEPOIS" (o mundo mudou tudo, a mãe nada: olho-celular → carregadores → 52.000 domingos → bolo de 1.000 velas + detector com OPINIÃO → mala → Vovó) ===== */
const PHL=mkPhone([(c,w,h)=>{c.fillStyle='#14101a';c.fillRect(0,0,w,h);c.fillStyle='#e5533d';c.beginPath();c.arc(w/2,92,44,0,7);c.fill();c.fillStyle='#fff';c.font='700 44px Fredoka,Arial';c.textAlign='center';c.fillText('MÃE',w/2,106);
  c.font='600 20px Fredoka,Arial';c.fillStyle='#cfd6e6';c.fillText('chamada recebida…',w/2,170);c.fillStyle='#2fb36a';c.beginPath();c.arc(48,244,26,0,7);c.fill();c.fillStyle='#e5333d';c.beginPath();c.arc(w-48,244,26,0,7);c.fill();c.fillStyle='#fff';c.font='700 24px Fredoka,Arial';c.fillText('✓',48,252);c.fillText('✕',w-48,252);}]);
const FW=o=>cut(Object.assign({at:[.5,1.2,-1.6],d:4.4,dv:5.6,az:8,el:4,fov:38},o||{}));
async function C4(){
  /* H · GANCHO: lá fora, tudo mudou (carros voadores) — a mãe no fogão, igualzinha */
  NARR.ghost(.4);stageC({age:800,era:2,chin:[1.8,-.2,.8]});E13.fut(true);E13.visorOn(DU);faceTo(DU,DX+1.0,DZ+4);setAct(DU,'idle');DU.S.look=null;CHAP(4,'MIL ANOS DEPOIS');HUD2.show(true);
  cut({at:[-1.55,1.65,-3.0],d:3.2,dv:3.9,az:4,el:2,fov:38});
  const r0=nar('c4_00');await W(1.4);NARR.tag('O MUNDO: TUDO',{P:[-1.55,2.4,-3.5],dur:1.6});
  go({at:[-.4,1.3,-2.4],d:4.4,dv:5.6,az:6,el:3,fov:38,k:[1.6,1.6]});await W(1.2);NARR.tag('A MÃE: NADA',{C:NE,head:true,dur:1.8});sfx('ding',.5);await r0;
  /* 1 · domingo, meia-noite: a cozinha mudou quase nada */
  NARR.ghost(.3);NARR.head('DOMINGO · 00h00',{sub:'A COZINHA, QUASE NADA',col:'cream',dur:2.4,y:'17%'});E13P.cab.visible=false;
  FW({az:4});const r1=nar('c4_01');await W(2.6);NARR.tag('MESMA PANELA',{P:[.25,1.25,-3.3],dur:1.8});await W(1.8);NARR.tag('MESMO AVENTAL',{C:NE,head:true,dur:1.8});await r1;
  /* 2 · "O celular agora fica DENTRO DO OLHO!" */
  CU(DU,{h:1.28,d:2.0,dv:2.4,az:12,face:false});faceTo(DU,DX+1.0,DZ+4);DU.S.look='cam';setAct(DU,'hold',{hold:'shock'});
  const d2=say(DU,'c4_02');LIFE.gesture(DU,'hands',1.0);await d2;
  CU(NE,{h:1.28,d:2.2,dv:2.6,az:12,face:false});NElook(DU);faceTo(NE,NE.S.x+1.2,NE.S.z+2);
  await say(NE,'c4_03');
  /* 3 · celular mudou 500 vezes; o carregador, nenhum serviu */
  E13P.cab.visible=true;E13P.cab.position.set(-.45,0,-.5);FW({az:6,at:[-.2,.9,-1.6]});setAct(DU,'rummage');
  const r4=nar('c4_04');E13.cnt(0,500,{label:'CELULARES',dur:1.8,y:'27%',col:'#9fe8ff'});
  await W(2.4);for(let i=0;i<3;i++){E13.burst(-.3+i*.25,.3,-.45,{n:9,col:[0xffd23f,0xffffff],r:.8,up:.9,dur:.5,size:.05});sfx(i%2?'error':'buzz',.5);await W(.35);}
  NARR.stamp('NENHUM SERVIU',{col:'#d6342c',rot:-6,y:22,size:.7});await r4;
  /* 4 · 52.000 domingos à noite: reclamou de todos */
  E13P.cab.visible=false;calm(DU);setAct(DU,'cry');DU.S.look=null;
  FW({az:-6});const r5=nar('c4_05');E13.cnt(0,52000,{label:'DOMINGOS À NOITE',dur:3.0,y:'27%',col:'#ff9d2e'});await W(3.2);setAct(DU,'hold',{hold:'angry'});NARR.stamp('RECLAMOU DE TODOS',{col:'#7a3fd6',rot:-5,y:22,size:.6});sfx('ding',.5);await r5;
  /* 5 · 365.000 ligações: "avisa quando chegar" */
  NARR.ghost(.3);E13.visorOff(DU);calm(DU);NElook(DU);E13.cntOff();phHold(PHL,DU,1,-.04,.04,.12,0,.4,0);PHL.userData.scr(0);PHL.userData.vib=1;
  FW({az:4,at:[-.1,1.2,-1.6]});const r6=nar('c4_06');
  CU(DU,{h:1.25,d:2.1,dv:2.5,az:14,face:false});faceTo(DU,DX+1.0,DZ+4);DU.S.look=null;setAct(DU,'hold',{hold:'point'});
  await W(1.4);E13.cnt(0,365000,{label:'LIGAÇÕES: "AVISA QUANDO CHEGAR"',dur:3.4,y:'27%',col:'#ff6fa0'});sfx('bip',.5);await W(4.2);PHL.userData.vib=0;await r6;
  const d7=say(DU,'c4_07');phOff(PHL);setAct(DU,'hold',{hold:'cheer'});E13.recoil(DU,1.0);await d7;
  /* 6 · aniversário de mil anos: o bolo com mil velas */
  NARR.ghost(.4);stageC({age:1000,era:0,chin:[-.6,-.4,.6]});E13.fut(true);E13P.cake.visible=true;E13.flameK=1;HUD2.show(true);
  place(DU,-.6,-1.0,0);faceTo(DU,2.0,-1.35);place(NE,NX,NZ,0);NEback();
  cut({at:[2.0,.95,-1.35],d:3.2,dv:3.8,az:-14,el:14,fov:38});
  const r8=nar('c4_08');go({at:[2.0,.98,-1.35],d:2.1,dv:2.7,az:-10,el:10,fov:36,k:[1.6,1.6]});await W(1.0);E13.cnt(0,1000,{label:'VELAS',dur:2.0,y:'25%',col:'#ffe14d'});sfx('chime',.5);await r8;
  CU(NE,{h:1.28,d:2.2,dv:2.6,az:12,face:false});NElook(DU);faceTo(NE,NE.S.x+1.2,NE.S.z+2);E13.hearts(NE,5);
  await say(NE,'c4_09');
  /* 7 · o detector de fumaça tem opinião (chuva do sprinkler) */
  place(DU,.7,-1.0,0);faceTo(DU,2.0,-1.35);E13P.det.visible=true;E13.pin(E13P.det,.3,false);NEback();
  cut({at:[1.7,2.12,-3.0],d:2.8,dv:3.4,az:-3,el:2,fov:34});const r10=nar('c4_10');
  go({at:[1.7,2.1,-3.0],d:2.0,dv:2.5,az:0,el:2,fov:34,k:[1.2,1.2]});await W(1.0);NARR.tag('DETECTOR',{P:[1.7,2.75,-3.0],dur:1.8});
  await W(.7);E13.detAlarm(true);sfx('siren',.7);window.shake=3;await W(.8);
  go({at:[1.3,1.2,-1.9],d:4.4,dv:5.4,az:-4,el:-2,fov:38,k:[1.5,1.5]});E13P.rain.visible=true;E13.umbOn(DU);setAct(DU,'offer');anim(1.0,u=>{E13.flameK=1-u;},x=>x);sfx('rain',.6);sfx('splash',.4);await r10;
  /* 8 · "Mãe… eu vou sair de casa." / "Já?! Tava tão bom." */
  E13.detAlarm(false);E13P.det.visible=false;E13P.rain.visible=false;E13.umbOff();E13.bagOn(DU);setAct(DU,'idle');
  CU(DU,{h:1.2,d:2.1,dv:2.5,az:14,face:false});faceTo(DU,DX+1.0,DZ+4);DU.S.look='cam';
  const d11=say(DU,'c4_11');LIFE.gesture(DU,'chest',1.0);await d11;
  CU(NE,{h:1.28,d:2.2,dv:2.6,az:12,face:false});NElook(DU);setAct(NE,'hold',{hold:'shock'});E13.recoil(NE,1.0);
  await say(NE,'c4_12');
  /* 9 · mil anos pra decidir; ela queria mais um pouquinho; "come antes" (a marmita) */
  place(NE,.9,-1.5,0);faceTo(NE,DX+.4,DZ);setAct(NE,'hold',{hold:'proud'});
  FW({az:2,at:[.1,1.2,-1.7]});const r13=nar('c4_13');LIFE.gesture(NE,'palms',1.0);await W(1.6);NARR.tag('UM POUQUINHO',{C:NE,head:true,dur:1.8});await r13;
  E13.lunchOn(NE,1);setAct(NE,'offer');CU(NE,{h:1.25,d:2.2,dv:2.6,az:10,face:false});
  await say(NE,'c4_14');
  /* 10 · o prato dele nunca saiu da mesa */
  E13.lunchOff();E13.plateAt(1.35,-1.35);NEback();place(NE,NX,NZ,0);E13.chinAt(.9,-1.0,.5);
  cut({at:[1.35,.9,-1.35],d:3.0,dv:3.6,az:-18,el:12,fov:36});const r15=nar('c4_15');
  go({at:[1.35,.85,-1.35],d:2.0,dv:2.6,az:-10,el:16,fov:34,k:[1.6,1.6]});await W(2.0);setAct(DU,'walk',{to:[4.4,-.3],speed:1.2});await W(1.6);NARR.stamp('O PRATO FICOU',{col:'#d6342c',rot:-6,y:22,size:.7});sfx('ding',.5);await r15;
  /* 11 · "Mãe… tem janta?" / "Faz mil anos que eu espero." */
  NARR.ghost(.3);E13.bagOff();E13.cakeOff&&0;E13P.cake.visible=false;E13P.det.visible=false;CASA.setMode('night');E13.nightSoft();E13.fut(true);
  place(DU,4.2,-.2,0);faceTo(DU,1.6,-1.2);setAct(DU,'walk',{to:[2.6,-.7],speed:1.4});place(NE,NX,NZ,0);NEback();
  FW({az:-6,at:[1.5,1.2,-1.5]});await W(1.0);
  CU(DU,{h:1.2,d:2.1,dv:2.5,az:14,face:false});faceTo(DU,DX+1.0,DZ+4);DU.S.look='cam';calm(DU);
  const d16=say(DU,'c4_16');LIFE.gesture(DU,'shrug',.9);await d16;
  CU(NE,{h:1.28,d:2.2,dv:2.6,az:12,face:false});NElook(DU);faceTo(NE,NE.S.x+1.2,NE.S.z+2);
  await say(NE,'c4_17');
  /* 12 · a Vovó: "Neide! Quando você vai sair de casa?" */
  show(VO);place(DU,-1.05,-1.3,0);faceTo(DU,.3,-2.0);place(VO,4.0,-.2,0);faceTo(VO,NX,NZ);setAct(VO,'walk',{to:[1.9,-1.9],speed:1.3});NElook(VO);faceTo(NE,1.9,-1.9);
  FW({az:-4,at:[1.4,1.2,-1.8]});await W(2.1);setAct(VO,'idle');
  CU(VO,{h:1.15,d:2.2,dv:2.6,az:12,face:false});faceTo(VO,VO.S.x+1.0,VO.S.z+4);VO.S.look=NE;
  const g18=say(VO,'c4_18');LIFE.gesture(VO,'point',1.0);NARR.tag('VOVÓ',{P:[VO.S.x-.1,1.3,VO.S.z+.3],dur:1.8});await g18;
  CU(NE,{h:1.28,d:2.2,dv:2.6,az:12,face:false});setAct(NE,'hold',{hold:'angry'});NE.S.look='cam';faceTo(NE,NE.S.x+1.2,NE.S.z+3);
  const n19=say(NE,'c4_19');LIFE.gesture(NE,'hands',1.2);await W(1.4);NARR.tag('1.060 ANOS',{P:[NE.S.x-.5,.95,NE.S.z+.3],dur:2.0});await n19;
  CU(VO,{h:1.15,d:2.2,dv:2.6,az:12,face:false});faceTo(VO,VO.S.x+1.0,VO.S.z+4);VO.S.look='cam';setAct(VO,'hold',{hold:'proud'});
  await say(VO,'c4_20');
  CU(DU,{h:1.2,d:2.1,dv:2.5,az:14,face:false});faceTo(DU,DX+1.0,DZ+4);DU.S.look='cam';
  const d21=say(DU,'c4_21');LIFE.gesture(DU,'shrug',.9);await d21;
  /* 13 · três gerações, uma pergunta: é ciência */
  place(VO,1.2,-1.6,0);place(NE,.0,-1.6,0);place(DU,-1.2,-1.6,0);faceTo(VO,0,2);faceTo(NE,0,2);faceTo(DU,0,2);setAct(VO,'hold',{hold:'proud'});setAct(NE,'hold',{hold:'proud'});setAct(DU,'hold',{hold:'proud'});VO.S.look='cam';NE.S.look='cam';DU.S.look='cam';
  cut({at:[0,1.1,-1.6],d:4.4,dv:5.6,az:0,el:3,fov:38});E13.age(DU,1000);
  const r22=nar('c4_22');await W(1.6);E13.hearts(NE,6);NARR.tag('VOVÓ',{C:VO,head:true,dur:1.2});await W(.8);NARR.tag('NEIDE',{C:NE,head:true,dur:1.2});await W(.8);NARR.tag('DUDU',{C:DU,head:true,dur:1.2});
  await W(.6);NARR.stamp('CIÊNCIA',{col:'#2a6af0',rot:-6,y:22,size:.9});sfx('ding',.7);await r22;E13.fut(false);
}
