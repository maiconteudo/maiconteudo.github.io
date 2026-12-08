/* ===== EP.13 · CAP.2 — "A CASA PRÓPRIA" (emprego → reunião de 11 anos → banco → financiamento de 375 anos → "na planta") ===== */
const LONGMODE=new URLSearchParams(location.search).get('part')==='LONG';
const CHAP=(n,sub)=>{if(LONGMODE)NARR.head('CAPÍTULO '+n,{sub,col:'cream',dur:2.4,y:'17%'});};
/* "escritório/banco" na mesma cozinha: carteira do chefe à direita + lousa atrás; o Dudu à esquerda */
function officeSet(lines,col){E13P.desk.position.set(1.25,0,-.75);E13P.desk.rotation.y=Math.PI;E13P.desk.visible=true;E13P.board.position.set(1.55,0,-2.7);E13P.board.rotation.y=-.2;E13P.board.visible=true;E13.boardTxt(lines,col);
  show(MA);place(MA,1.25,-1.3,0);faceTo(MA,-.3,-1.3);calm(MA);}
const OWIDE=o=>cut(Object.assign({at:[.45,1.25,-1.9],d:4.5,dv:5.8,az:6,el:4,fov:38},o||{}));
async function C2(){
  /* H · GANCHO: o boleto de 375 anos atravessa a cozinha (o Dudu pequeno, olhando pra cima) */
  NARR.ghost(.4);stageC({age:312,era:1,chin:[-.9,-.3,.5]});E13.tie(DU,0xe5533d);
  faceTo(DU,DX+1.0,DZ+4);DU.S.look=null;setAct(DU,'tense');
  cut({at:[-.5,1.0,-1.5],d:3.8,dv:4.5,az:4,el:-2,fov:38});
  CHAP(2,'A CASA PRÓPRIA');HUD2.show(true);
  const t0=simT,fly=E13.ribFly(),f=on(()=>E13.rib(fly,Math.min(1,(simT-t0)/1.5+.02),.15,1.5));
  const r0=nar('c2_00');go({at:[-.2,1.15,-1.5],d:3.4,dv:4.3,az:-6,el:0,fov:38,k:[1.6,1.6]});
  await W(2.4);E13.cnt(0,375,{label:'ANOS DE FINANCIAMENTO',dur:1.6,y:'30%',col:'#ffe14d'});sfx('rumble',.4);await r0;off(f);E13.ribOff();E13.cntOff();
  /* 1 · emprego: segunda-feira, 8h */
  NARR.ghost(.3);stageC({age:312,era:1,chin:[-1.2,-.6,.7]});E13.tie(DU,0xe5533d);E13.bagOn(DU);faceTo(DU,-3.4,-1.3);
  cut({at:[-1.4,1.15,-1.6],d:3.8,dv:5.0,az:16,el:4,fov:36});
  NARR.head('SEGUNDA · 08h00',{sub:'1º EMPREGO',col:'cream',dur:2.2,y:'17%'});
  const r1=nar('c2_01');setAct(DU,'walk',{to:[-3.0,-1.3],speed:.9});NElook(DU);E13.lunchOn(NE,1);await W(2.6);
  setAct(DU,'idle');E13.bagOff();E13.lunchOff();faceTo(DU,DX+1.4,DZ+3);NARR.tag('EMPREGO',{C:DU,head:true,dur:1.8});E13.recoil(DU,.6);NEback();await r1;
  /* 2 · vaga de estagiário: 60 anos de experiência */
  NARR.ghost(.3);E13.tieOff(DU);E13.tie(MA,0xd6342c);place(DU,-.35,-1.3,0);officeSet(['VAGA:','ESTAGIÁRIO','exige 60 anos de exp.']);faceTo(DU,1.25,-1.3);DU.S.look=MA;setAct(DU,'idle');
  OWIDE();
  const m2=say(MA,'c2_02');await W(2.2);NARR.stamp('60 ANOS DE EXPERIÊNCIA',{col:'#d6342c',rot:-5,y:21,size:.55});sfx('ding',.5);await m2;
  CU(DU,{h:1.25,d:2.0,dv:2.4,az:14,el:3,face:false});DU.S.look='cam';setAct(DU,'hold',{hold:'angry'});
  const d3=say(DU,'c2_03');LIFE.gesture(DU,'hands',1.0);await d3;
  CU(MA,{h:1.35,d:2.4,dv:2.8,az:-20,face:false});setAct(MA,'hold',{hold:'proud'});E13.boardTxt(['TRAINEE','SÊNIOR'],'#ffe14d');
  await say(MA,'c2_04');NARR.tag('TRAINEE SÊNIOR',{C:DU,head:true,dur:1.8});
  /* 3 · reunião que podia ser um e-mail: 11 anos (a barba do chefe cresce até o chão) */
  calm(MA);E13.boardTxt(['REUNIÃO','11 anos'],'#9fe8ff');OWIDE({az:-8});setAct(DU,'idle');
  const r5=nar('c2_05');HUD2.age(323,{dur:3});E13.age(DU,323);E13.cnt(0,11,{label:'ANOS DE REUNIÃO',dur:2.0,y:'27%',col:'#9fe8ff'});
  anim(4.2,u=>E13.beard(MA,1.7*EZ(u),0x2a1a14),x=>x);E13.pages(10,{dur:2,x0:-2,xw:5});
  await W(3.8);E13.boardTxt(['E-MAIL:','"ok"'],'#f4f1e6');NARR.stamp('"ok"',{col:'#14101a',rot:-4,y:24,size:.9});sfx('ding',.5);await r5;
  /* 4 · hora de sair de casa → banco */
  NARR.ghost(.3);E13.beard(MA,0);E13.tieOff(MA);E13.tie(MA,0x1f6ad6);E13.boardTxt(['BANCO','sempre com você']);place(DU,-.35,-1.3,0);E13.age(DU,340);HUD2.age(340,{dur:.3});faceTo(DU,1.25,-1.3);
  OWIDE({az:-4});
  const r6=nar('c2_06');setAct(DU,'walk',{to:[.35,-1.3],speed:1.1});await r6;calm(DU);faceTo(DU,1.25,-1.3);
  /* 5 · apartamento novinho: 375 anos */
  E13.boardTxt(['APTO NOVINHO','375 anos de financ.'],'#ffe14d');CU(MA,{h:1.35,d:2.5,dv:2.9,az:-22,el:3,face:false});setAct(MA,'hold',{hold:'proud'});
  const m7=say(MA,'c2_07');await W(.6);sfx('printer',.6);const fnC=E13.ribFall(1.4,.8,-.55);anim(3.4,u=>E13.rib(fnC,.04+.9*EZ(u),.12),x=>x);await m7;
  /* 6 · "E a parcela?" · dois mil × 4.500 */
  CU(DU,{h:1.2,d:2.0,dv:2.4,az:16,face:false});DU.S.look='cam';calm(DU);faceTo(DU,1.0,-1.0);
  await say(DU,'c2_08');calm(MA);E13.boardTxt(['R$ 2.000','× 4.500 vezes'],'#ffe14d');OWIDE({az:-4});
  const m9=say(MA,'c2_09');await W(1.4);E13.cnt(0,4500,{label:'PARCELAS',pre:'× ',dur:1.6,y:'27%',col:'#ff9d2e'});await m9;
  /* 7 · nove milhões por 40 m² */
  const r10=nar('c2_10');CU(DU,{h:1.2,d:2.2,dv:2.6,az:14,face:false});DU.S.look='cam';setAct(DU,'hold',{hold:'shock'});E13.recoil(DU,1.3);
  E13.cnt(0,9000000,{pre:'R$ ',label:'POR 40 m²',dur:2.2,y:'27%',col:'#ffe14d'});window.shake=2;await r10;
  const d11=say(DU,'c2_11');setAct(DU,'hold',{hold:'angry'});LIFE.gesture(DU,'hands',.9);await d11;
  /* 8 · "Vai ser. Quando ele tiver 715 anos." */
  OWIDE({az:2});calm(DU);const r12=nar('c2_12');E13.pages(12,{dur:1.6,x0:-2,xw:5});NARR.stamp('QUITADO: 715 ANOS',{col:'#7a3fd6',rot:-5,y:21,size:.6});sfx('ding',.6);await r12;
  /* 9 · entrega das chaves: "você comprou NA PLANTA" */
  NARR.ghost(.3);E13P.desk.visible=false;E13P.board.visible=false;E13.tieOff(MA);E13.beard(MA,0);place(MA,.9,-1.3,0);faceTo(MA,-.4,-1.3);
  E13.age(DU,378);HUD2.age(378,{dur:.3});place(DU,-.4,-1.3,0);faceTo(DU,.9,-1.3);
  E13.plantAt(.15,-.95,1.6);E13.plantGrow(0);E13P.plant.visible=true;E13.pin(E13P.plant,.5);
  OWIDE({az:-2,at:[.25,1.0,-1.9]});setAct(MA,'offer');
  const m13=say(MA,'c2_13');await W(1.4);NARR.tag('CHAVE',{P:[.4,.78,-.82],dur:1.6});await m13;
  CU(DU,{h:1.1,d:2.2,dv:2.6,az:16,face:false});setAct(DU,'hold',{hold:'point'});DU.S.look=null;faceTo(DU,.15,-.95);
  await say(DU,'c2_14');
  CU(MA,{h:1.3,d:2.4,dv:2.8,az:-20,face:false});setAct(MA,'shrug');
  await say(MA,'c2_15');
  /* 10 · obra atrasada: a planta cresce enquanto o calendário voa */
  OWIDE({az:-4,at:[.25,1.2,-1.9]});calm(DU);calm(MA);const r16=nar('c2_16');
  anim(3.6,u=>E13.plantGrow(1.0*EZ(u)),x=>x);E13.pages(14,{dur:2.4,x0:-2,xw:5});HUD2.age(416,{dur:3});E13.age(DU,416);
  await W(1.2);E13.cnt(0,37.5,{label:'ANOS DE ATRASO',dur:1.8,y:'27%',fmt:v=>v.toFixed(1).replace('.',','),col:'#ff9d2e'});await r16;
  /* 11 · em casa: a mãe pergunta de novo — "então REGA" */
  NARR.ghost(.35);E13P.plant.visible=false;MA.root.visible=false;E13.cntOff();stageC({age:416,era:1,chin:[-1.1,-.3,.9]});E13.plantAt(-.3,-.7,1.2);E13.plantGrow(1);E13P.plant.visible=true;
  faceTo(DU,NX,NZ);NElook(DU);
  CU(NE,{h:1.28,d:2.3,dv:2.7,az:12,face:false});
  await say(NE,'c2_17');
  CU(DU,{h:1.2,d:2.1,dv:2.5,az:14,face:false});faceTo(DU,DX+1.0,DZ+3);DU.S.look='cam';setAct(DU,'hold',{hold:'angry'});
  const d18=say(DU,'c2_18');LIFE.gesture(DU,'hands',1.0);await d18;
  E13.canOn(NE);setAct(NE,'offer');CU(NE,{h:1.25,d:2.2,dv:2.6,az:10,face:false});
  await say(NE,'c2_19');
  /* 12 · ela ganhou a discussão */
  E13.canOff();E13.canOn(DU);setAct(DU,'offer');faceTo(DU,-.3,-.7);OWIDE({az:6,at:[-.2,1.1,-1.8]});E13.plantGrow(0.4);
  const r20=nar('c2_20');await W(.5);E13.pour(()=>{const p=new THREE.Vector3();DU.ARM[1].hand.getWorldPosition(p);return[p.x+.25,p.y+.08,p.z+.1];},[-.3,.8,-.7],2.2);
  anim(2.4,u=>E13.plantGrow(.4+.9*EZ(u)),x=>x);await W(1.8);NARR.stamp('GANHOU A DISCUSSÃO',{col:'#1f9d4d',rot:-6,y:21,size:.6});sfx('ding',.7);await r20;E13.canOff();
  CU(NE,{h:1.28,d:2.3,dv:2.7,az:12,face:false});HUD2.age(416,{dur:.2});
  await say(NE,'c2_21');
  /* 13 · tease: aos 500 anos, o Dudu conheceu alguém */
  NARR.ghost(.3);E13P.plant.visible=false;HUD2.age(500,{dur:1.6});E13.age(DU,500);place(DU,DX,DZ,0);faceTo(DU,3.6,-.6);calm(DU);NEback();
  show(VE);place(VE,4.0,-.2,0);faceTo(VE,DX,DZ);setAct(VE,'walk',{to:[2.6,-.5],speed:1.2});
  WIDE({az:10,at:[1.2,1.2,-1.5],dv:5.6,fov:38});
  const r22=nar('c2_22');E13.pages(8,{dur:1.4,x0:-2,xw:5});await W(2.2);E13.hearts(DU,8);NARR.tag('NOVO DESTINATÁRIO',{C:VE,head:true,dur:2.6});sfx('chime',.6);await r22;
}
