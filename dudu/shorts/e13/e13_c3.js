/* ===== EP.13 · CAP.3 — "MIL NATAIS" (Vera: café que esfria 4 anos → namoro de 37 anos → casamento → louça com FÓSSIL → o pavê VIVO → superpoder) ===== */
E13.shirtTex=[0xe5533d,0x3d7fd6,0x2f9a4a,0xffd23f,0x8a4acb,0xff6fa0].map(c=>ctex(64,64,(g,w,h)=>{g.fillStyle='#'+c.toString(16).padStart(6,'0');g.beginPath();g.moveTo(14,6);g.lineTo(26,10);g.quadraticCurveTo(32,16,38,10);g.lineTo(50,6);g.lineTo(62,22);g.lineTo(50,30);g.lineTo(46,26);g.lineTo(46,60);g.lineTo(18,60);g.lineTo(18,26);g.lineTo(14,30);g.lineTo(2,22);g.closePath();g.fill();g.strokeStyle='#14101a';g.lineWidth=3;g.stroke();}));
E13.shirts=(n,o)=>E13.pages(n,Object.assign({tex:E13.shirtTex,sz:.5,dur:1.8},o||{}));
/* capa de super-herói (a paciência da Neide) */
E13.cape=(C,on_)=>{if(!C.capeM){const m=new THREE.Mesh(new THREE.PlaneGeometry(.62,.8),new THREE.MeshToonMaterial({color:0xe5222d,side:THREE.DoubleSide,gradientMap:toonGrad}));m.position.set(0,.38,-.1);m.geometry.translate(0,-.3,0);C.pel.add(m);C.capeM=m;}
  C.capeM.visible=!!on_;};
on(()=>{for(const C of[NE]){if(C.capeM&&C.capeM.visible){C.capeM.rotation.x=.18+.12*Math.sin(simT*5.2);C.capeM.rotation.z=.04*Math.sin(simT*3.1);}}});
const XMAS=on_=>{E13P.xl.visible=on_;E13P.tree.visible=on_;[DU,NE,ZE,VE].forEach(C=>on_?E13.hatOn(C):E13.hatOff(C));};
const TW=o=>cut(Object.assign({at:[1.1,1.15,-1.6],d:4.4,dv:5.8,az:8,el:4,fov:38},o||{}));
async function C3(){
  /* H · GANCHO: mil Natais — e o tio do pavê entra com o prato em TODOS */
  NARR.ghost(.4);stageC({age:650,era:2,chin:[3.2,-.2,.7]});XMAS(true);E13.pin(E13P.pave,.1,false);E13P.pave.visible=false;
  show(ZE);place(ZE,4.3,.6,0);faceTo(ZE,2.2,-.3);E13P.pave.scale.setScalar(1.0);holdIn(E13P.pave,ZE,1,{oy:.12,oz:.1});E13P.pave.visible=true;E13.paveLive=true;setAct(ZE,'walk',{to:[2.5,-.3],speed:1.0});
  faceTo(DU,3.5,-.3);DU.S.look=ZE;NElook(ZE);CHAP(3,'MIL NATAIS');HUD2.show(true);
  cut({at:[1.5,1.2,-1.2],d:3.6,dv:5.0,az:-8,el:3,fov:38});
  const r0=nar('c3_00');await W(1.7);E13.cnt(0,1000,{label:'NATAIS',dur:2.4,y:'27%',col:'#ff5a4a'});sfx('bell',.6);
  await W(2.7);NARR.tag('TIO DO PAVÊ',{C:ZE,head:true,dur:1.8});await r0;holdOut(E13P.pave);E13P.pave.visible=false;E13.cntOff();
  /* 1 · sábado à noite: primeiro encontro com a Vera */
  NARR.ghost(.3);stageC({age:500,era:2,chin:[-.3,-.5,.4]});E13.tie(DU,0xe5533d);E13.bow(DU,0xffd23f);
  show(VE);place(VE,1.5,-.9,0);faceTo(VE,-.3,-1.3);calm(VE);E13.cupSet(0);E13P.cup.position.set(2.0,.785,-1.0);E13P.cup.visible=true;
  faceTo(DU,1.5,-.9);setAct(DU,'idle');
  TW({az:-2,at:[.6,1.2,-1.6]});
  NARR.head('SÁBADO · 20h00',{sub:'1º ENCONTRO',col:'cream',dur:2.2,y:'17%'});
  const r1=nar('c3_01');await W(2.4);NARR.tag('VERA',{C:VE,head:true,dur:1.8});LIFE.gesture(VE,'palms',1.2);await r1;
  /* 2 · "Vamos tomar um café?" */
  CU(VE,{h:1.3,d:2.1,dv:2.5,az:-16,face:false});VE.S.look=DU;
  const v2=say(VE,'c3_02');LIFE.gesture(VE,'explain',.9);await v2;
  /* 3 · o café esfria enquanto ele escolhe a camisa: 4 anos */
  TW({az:-6,at:[.8,1.0,-1.5]});setAct(DU,'rummage');VE.S.look=null;setAct(VE,'tense');
  const r3=nar('c3_03');E13.shirts(8,{dur:2.2,x0:-2.5,xw:3});anim(3.8,u=>E13.cupSet(EZ(u)),x=>x);E13.cnt(0,4,{label:'ANOS ESCOLHENDO A CAMISA',dur:2.4,y:'27%',col:'#9fe8ff'});E13.pages(6,{dur:1.6,x0:-1,xw:4});await r3;
  /* 4 · namoro: 3 anos viram 37 e meio */
  setAct(DU,'idle');faceTo(DU,1.5,-.9);E13.cupSet(0);E13P.cup.visible=false;HUD2.age(538,{dur:3});E13.age(DU,538);
  TW({az:0,at:[.6,1.2,-1.6]});const r4=nar('c3_04');E13.hearts(VE,5);await W(1.8);E13.cnt(0,37.5,{label:'ANOS DE NAMORO',dur:2.2,y:'27%',fmt:v=>v.toFixed(1).replace('.',','),col:'#ff6fa0'});E13.pages(10,{dur:2,x0:-2,xw:5});await r4;
  /* 5 · "Você vai me pedir em casamento?" / "Calma… tô pensando." */
  CU(VE,{h:1.3,d:2.1,dv:2.5,az:-16,face:false});faceTo(VE,VE.S.x-1.0,VE.S.z+4);VE.S.look=DU;setAct(VE,'hold',{hold:'proud'});
  await say(VE,'c3_05');
  CU(DU,{h:1.2,d:2.0,dv:2.4,az:14,face:false});DU.S.look=null;faceTo(DU,DX+1.0,DZ+3);setAct(DU,'think');
  const d6=say(DU,'c3_06');LIFE.gesture(DU,'tilt',1.2);await d6;
  /* 6 · trinta e sete anos pensando */
  TW({az:4,at:[.6,1.2,-1.6]});setAct(VE,'tense');setAct(DU,'think');const r7=nar('c3_07');
  const web=E13.webMk(.7);scene.add(web);holdIn(web,DU,1,{oy:.2,oz:.04});E13.pages(12,{dur:2,x0:-2,xw:5});HUD2.age(577,{dur:2.4});E13.age(DU,577);
  await W(2.8);NARR.stamp('RÁPIDO',{col:'#1f9d4d',rot:-7,y:24,size:.9});sfx('ding',.6);await r7;holdOut(web);web.visible=false;
  /* 7 · casamento: véu, buquê, gravata-borboleta */
  NARR.ghost(.35);E13.tieOff(DU);E13.bow(DU,0xe5533d);E13.veilOn(VE);E13.bqOn(VE);setAct(VE,'hold',{hold:'proud'});calm(DU);faceTo(DU,1.5,-.9);faceTo(VE,-.3,-1.3);
  TW({az:-4,at:[.6,1.25,-1.6],dv:5.2});HUD2.age(580,{dur:.3});E13.age(DU,580);
  CU(VE,{h:1.25,d:2.1,dv:2.5,az:-14,face:false});faceTo(VE,VE.S.x-1.0,VE.S.z+4);E13.hearts(VE,7);
  const v8=say(VE,'c3_08');LIFE.gesture(VE,'chest',1.2);await v8;
  CU(DU,{h:1.2,d:2.0,dv:2.4,az:14,face:false});DU.S.look='cam';setAct(DU,'hold',{hold:'shock'});
  const d9=say(DU,'c3_09');await W(1.4);NARR.tag('EM ALGUM MOMENTO…',{C:DU,head:true,dur:1.8});await d9;
  /* 8 · louça de 60 anos de casamento: já tem fóssil */
  NARR.ghost(.3);E13.bqOff();E13.veilOff(VE);E13.bowOff(DU);E13.age(DU,600);HUD2.age(600,{dur:.3});calm(VE);
  place(NE,-1.3,-2.7,0);faceTo(NE,-2.45,-3.0);setAct(NE,'knead');E13P.dishes.visible=true;E13.dishSet(2);
  cut({at:[-1.8,.9,-2.2],d:3.4,dv:4.2,az:22,el:-4,fov:38});
  const r10=nar('c3_10');await W(.5);anim(3.0,u=>E13.dishSet(Math.round(2+54*u*u)),x=>x);go({at:[-2.0,1.5,-2.3],d:4.2,dv:5.2,az:18,el:-6,fov:40,k:[1.2,1.2]});
  E13.pages(8,{dur:1.6,x0:-3,xw:3});E13.cnt(0,60,{label:'ANOS DE LOUÇA',dur:2.6,y:'27%',col:'#9fe8ff'});await W(3.0);sfx('chime',.6);NARR.tag('FÓSSIL',{P:[-2.45,2.55,-3.05],dur:1.6});await r10;
  /* 9 · "E quem lavou? Adivinha." — a mãe, claro */
  cut({at:[-1.7,1.15,-2.3],d:3.0,dv:3.8,az:-10,el:3,fov:36});const r11=nar('c3_11');await W(.9);NARR.tag('ADIVINHA?',{C:NE,head:true,dur:1.4});await W(.7);NARR.stamp('NEIDE',{col:'#ff6fa0',rot:-6,y:22,size:.9});sfx('ding',.6);await r11;
  /* 10 · a pergunta ganha dois destinatários */
  E13.dishSet(0);E13P.dishes.visible=false;NEback();place(NE,NX,NZ,0);faceTo(NE,NX,-6);
  place(DU,-1.25,-1.3,0);place(VE,1.75,-1.25,0);faceTo(DU,.3,-2.45);faceTo(VE,.3,-2.45);NElook(VE);faceTo(NE,NX+.5,NZ+2);
  CU(NE,{h:1.28,d:2.3,dv:2.7,az:6,face:false});
  await say(NE,'c3_12');
  CU(VE,{h:1.3,d:2.2,dv:2.6,az:-18,face:false});setAct(VE,'hold',{hold:'angry'});VE.S.look='cam';faceTo(VE,VE.S.x-1,VE.S.z+4);
  const v13=say(VE,'c3_13');LIFE.gesture(VE,'hands',1.0);await v13;
  CU(NE,{h:1.28,d:2.3,dv:2.7,az:12,face:false});setAct(NE,'hold',{hold:'proud'});
  await say(NE,'c3_14');
  TW({az:2,at:[.3,1.2,-1.8],dv:5.4});faceTo(DU,.3,-1.0);faceTo(VE,.3,-1.0);DU.S.look=NE;VE.S.look=NE;setAct(NE,'hold',{hold:'point'});
  const r15=nar('c3_15');await W(.4);NARR.tag('1º',{C:DU,head:true,dur:1.6});await W(.4);NARR.tag('2º',{C:VE,head:true,dur:1.4});sfx('ding',.5);await r15;
  /* 11 · Natal nº 650: o pavê é o mesmo de 2026 (e está VIVO) */
  NARR.ghost(.35);stageC({age:650,era:2,chin:[3.4,.1,.5]});XMAS(true);E13.tieOff(DU);E13.age(DU,650);
  show(VE);place(VE,.9,-.9,0);faceTo(VE,2.0,-1.35);show(ZE);place(ZE,3.0,-1.2,0);faceTo(ZE,2.0,-1.35);calm(ZE);faceTo(DU,2.0,-1.35);
  E13P.pave.position.set(1.9,.785,-1.25);E13P.pave.scale.setScalar(1.7);E13P.pave.visible=true;E13.paveLive=true;
  TW({az:0,at:[1.6,1.1,-1.5],dv:5.2});HUD2.show(true);
  NARR.head('NATAL Nº 650',{sub:'A CEIA',col:'cream',dur:2.2,y:'17%'});const r16=nar('c3_16');sfx('bell',.5);await r16;
  CU(ZE,{h:1.3,d:2.4,dv:2.8,az:-18,face:false});ZE.S.look='cam';
  const z17=say(ZE,'c3_17');await W(1.0);NARR.stamp('2026',{col:'#d6342c',rot:-6,y:22,size:.9});sfx('ding',.5);await z17;
  cut({at:[1.2,1.0,-1.1],d:3.2,dv:4.2,az:-14,el:3,fov:36});faceTo(DU,1.9,-1.25);DU.S.look='cam';setAct(DU,'hold',{hold:'shock'});E13.recoil(DU,1.2);
  await say(DU,'c3_18');
  cut({at:[1.9,1.0,-1.25],d:2.0,dv:2.6,az:6,el:22,fov:34});
  const z19=say(ZE,'c3_19');E13.wob(E13P.pave,.12,.7);sfx('squeak',.5);await z19;
  /* 12 · mil Natais, o pavê não perdeu um — e ninguém pesquisa */
  go({at:[1.9,.95,-1.25],d:1.5,dv:2.0,az:0,el:20,fov:34,k:[1.5,1.5]});const r20=nar('c3_20');
  await W(2.4);NARR.tag('NINGUÉM PESQUISA',{P:[1.9,1.35,-1.25],dur:2.2});await W(2.8);E13.wob(E13P.pave,.14,.7);sfx('squeak',.6);await r20;
  /* 13 · "Mãe… foram setecentos anos" — a cena do coração */
  NARR.ghost(.35);XMAS(false);E13P.pave.visible=false;E13.paveLive=false;ZE.root.visible=false;VE.root.visible=false;HUD2.age(700,{dur:.3});E13.age(DU,700);place(DU,DX,DZ,0);place(NE,NX+.5,NZ+.9,0);faceTo(NE,DX,DZ);faceTo(DU,NX+.5,NZ+.9);setAct(NE,'hold',{hold:'proud'});NE.S.look=DU;DU.S.look=NE;
  faceTo(DU,DX+1.3,DZ+3);DU.S.look=NE;CU(DU,{h:1.2,d:2.2,dv:2.6,az:14,face:false});
  const d21=say(DU,'c3_21');LIFE.gesture(DU,'chest',1.2);await d21;
  cut({at:[-.2,1.1,-1.8],d:3.0,dv:3.9,az:-6,el:3,fov:36});E13.hearts(NE,9);
  const n22=say(NE,'c3_22');await W(1.0);setAct(NE,'walk',{to:[DX+.55,DZ-.55],speed:1.8});await W(1.2);faceTo(NE,DX,DZ);setAct(NE,'hold',{hold:'proud'});E13.recoil(DU,.6);await n22;
  /* 14 · superpoder */
  NEback();place(NE,NX,NZ,0);faceTo(NE,NX,-6);E13.cape(NE,true);calm(DU);DU.S.look=NE;
  TW({az:6,at:[-.2,1.2,-1.9],dv:5.0});const r23=nar('c3_23');await W(1.4);E13.cnt(0,700,{label:'ANOS SEM PERDER A PACIÊNCIA',dur:2.2,y:'35%',col:'#1f9d4d',fmt:v=>String(Math.round(v))});
  await W(2.6);NARR.stamp('SUPERPODER',{col:'#e5222d',rot:-6,y:21,size:.8});sfx('sting',.5);await r23;E13.cntOff();
  /* 15 · lá fora o mundo ia mudar (a janela vira o futuro); a cozinha, não */
  NARR.ghost(.4);E13.cape(NE,false);E13.fut(true);E13.era(3,720);E13P.dishes.visible=false;
  cut({at:[-1.55,1.4,-2.6],d:3.8,dv:4.6,az:8,el:3,fov:38});const r24=nar('c3_24');
  go({at:[-1.55,1.7,-3.0],d:2.4,dv:3.2,az:2,el:2,fov:38,k:[1.0,1.0]});await W(1.8);NARR.tag('LÁ FORA',{P:[-1.55,2.35,-3.5],dur:1.4});await r24;
  E13.fut(false);
}
