/* ===== EP.8 — CENAS ===== */
/* ---------- utilitários de fila ---------- */
const LQ=[];                                   // fila de trás do Dudu (índice 0 = casa 1)
function setQ(list){LQ.length=0;list.forEach(([C,cart],i)=>{show(C);place(C,QX[i+1],QZ3,QF);C.S.noSep=false;setAct(C,'idle');if(cart)cartWith(C,cart);LQ.push({C,cart});});}
async function qshift(){await Promise.all(LQ.map((e,i)=>setAct(e.C,'walk',{to:[QX[i+1],QZ3],speed:1.25}).then(()=>{e.C.hd.t=QF;})));}
function belt3(on_){MK.beltRun[3]=on_;MK.items[3].visible=on_;}
let HID=[];
function toCor(){HID=[...CHARS.filter(c=>c.root.visible),...CARTS.filter(c=>c.visible),...[JAR,LEMON,TOMATO,COUP,GUM].filter(p=>p.visible)];HID.forEach(o=>{if(o.root)o.root.visible=false;else o.visible=false;});useSet('corredor');}
function toMk(){useSet('mercado');HID.forEach(o=>{if(o.root)o.root.visible=true;else o.visible=true;});HID=[];holdOut(JAR);JAR.visible=false;}
async function leave4(C,cart,speed){await route(C,[[-3.0,-2.2],[-6.2,-2.2],[-6.2,.8]],speed||1.3);C.root.visible=false;if(cart){cartFree(cart);cart.visible=false;}}
const mv3=(C,s)=>setAct(C,'walk',{to:[QX[s],QZ3],speed:1.3}).then(()=>{C.hd.t=QF;});
/* o Dudu abre caminho e o "próximo" passa (o Dudu está na casa 0) */
async function serve(P,cart,o){o=o||{};
  const back=route(DU,[AS],1.35);LQ.shift();
  await W(.25);const goP=setAct(P,'walk',{to:[QX[0],QZ3],speed:1.35});qshift();
  faceTo(DU,QX[0],QZ3);DU.S.look=P;
  await goP;faceLeft(P);setAct(P,'idle');
  if(o.onAtCaixa)o.onAtCaixa();
  belt3(true);setAct(RO,'press');const nb=o.bips||4;await bips(nb,.2);belt3(false);setAct(RO,'idle');
  if(o.hold)await o.hold();
  const out=leave(P,cart,1.25);await W(.75);
  if(o.extra)(async()=>{await out;o.extra.forEach(c=>{cartFree(c);c.visible=false;});if(o.baby){BABY=null;BB.root.visible=false;}})();
  route(DU,[[QX[0],QZ3]],1.2).then(()=>{faceLeft(DU);DU.S.look=null;});
  await out;}
const jarIn=C=>holdIn(JAR,C,1,{oy:.04});
/* ============ ATO A — flash-forward: o fim da espera ============ */
function stageEnd(){
  stageBase();
  setQ([[ex3,CX1],[ex4,CX2],[ex5,CX3],[ex6,CX4],[ex7,CX5],[ex8,CX6]]);[['fan'],['hold','angry'],['tense'],['hold','angry'],['fan'],['facepalm']].forEach((a,i)=>setAct(LQ[i].C,a[0],a[1]?{hold:a[1]}:undefined));
  show(DU);place(DU,QX[0],QZ3,QF);cartWith(DU,CD);faceTo(RO,DU.S.x,DU.S.z);
  fil(23*60+8,7);
}
async function sA(){
  stageEnd();
  cut({at:[.6,1.3,-.2],d:7.4,az:3,el:6,fov:44});
  await W(.9);
  closeOn(RO,{az:38,d:2.9,h:1.45});const p1=say(RO,'A01');await p1;
  closeOn(DU,{az:-12,d:2.5,h:1.45});DU.S.look='cam';setAct(DU,'tense');const p2=say(DU,'A02');await p2;
  closeOn(RO,{az:38,d:2.9,h:1.45});setAct(RO,'hold',{hold:'point'});const p3=say(RO,'A03');await p3;
  cut({at:[1.8,1.3,-.2],d:6.8,az:-4,el:5,fov:44});window.shake=.8;sfx('sting',1);
  await W(.55);
  closeOn(DU,{az:-12,d:2.5,h:1.45});DU.S.look='cam';setAct(DU,'shrug');const p4=say(DU,'A04');await p4;
  await W(.35);
  filOff();await rewind('SÁBADO','10:02',SHORT?2.0:2.4);
}
/* ============ ATO B — a fila, a troca de caixa, "volto em dois minutinhos" ============ */
function stageB(){
  stageBase();
  [[l4a,CX1],[l4b,CX2],[l4c,CX3]].forEach(([C,k],i)=>{show(C);place(C,QX[i],QZ4,QF);cartWith(C,k);setAct(C,'idle');});
  show(ex2);place(ex2,QX[0],QZ3,QF);cartWith(ex2,CX4);
}
async function sB(){
  if(SHORT){stageB2();return sBend();}
  stageB();
  show(MR);place(MR,QX[1],QZ3,QF);cartWith(MR,CX5);show(ex1);place(ex1,QX[2],QZ3,QF);cartWith(ex1,CX6);
  show(DU);show(NE);
  // chegada
  place(DU,6.7,-1.95,-Math.PI/2);cartWith(DU,CD);place(NE,8.0,-1.95,-Math.PI/2);cartWith(NE,CM);
  cut({at:[2.2,1.2,-1.9],d:7.4,az:-26,el:8,fov:44});
  const w1=route(DU,[[3.2,-1.95]],.85),w2=route(NE,[[4.9,-1.95]],.85);const p1=say(NE,'B01');
  await Promise.all([w1,w2,p1]);
  faceTo(DU,-1,-1.95);faceTo(NE,-1,-1.95);
  closeOn(DU,{az:-14,d:2.5,h:1.45});DU.S.look=NE;faceTo(DU,NE.S.x,NE.S.z,.65);const p2=say(DU,'B02');setAct(DU,'shrug');await p2;
  closeOn(NE,{az:14,d:2.6,h:1.4});faceTo(NE,DU.S.x,DU.S.z,.65);const p3=say(NE,'B03');setAct(NE,'point');await p3;setAct(NE,'idle');
  // Dudu calcula
  cut({at:[2.0,1.4,-1.9],d:7.0,az:-18,el:8,fov:44});faceTo(DU,.5,-3.15);DU.S.look=[.5,-3.15];setAct(DU,'think');
  const p4=think('B04');await W(1.5);setAct(DU,'point');faceTo(DU,-.5,-3.15);
  go({at:[1.0,1.2,-3.0],d:6.2,az:-12,el:8,fov:44});await p4;setAct(DU,'idle');
  // vão pra fila 4
  faceCam(NE);
  const w3=route(DU,[[2.0,-2.2],[2.0,QZ4]],1.0),w4=route(NE,[[3.5,-2.2],[3.5,QZ4]],1.0);
  go({at:[1.9,1.1,-2.4],d:7.4,az:-4,el:8,fov:44});await Promise.all([w3,w4]);faceLeft(DU,NE);
  // aviso do tomate
  holdIn(TOMATO,GI,1,{oy:.05});setAct(GI,'hold',{hold:'shock'});setAct(l4a,'shrug');
  cut({at:[-1.0,1.4,-3.6],d:6.4,az:12,el:6,fov:44});
  await pa('B05');
  // a do lado voa
  cut({at:[-1.2,1.2,-.4],d:7.2,az:-10,el:6,fov:44});
  const p6=say(NE,'B06');
  faceTo(NE,-1,0);setAct(NE,'point');
  (async()=>{await W(.2);belt3(true);setAct(RO,'press');await bips(5,.14);belt3(false);setAct(RO,'idle');})();
  (async()=>{await W(.5);const lv=leave(ex2,CX4,1.5);await W(.5);mv3(MR,0);mv3(ex1,1);await lv;})();
  await p6;setAct(NE,'idle');
  // trocam
  closeOn(DU,{az:-14,d:2.4,h:1.45});const p7=say(DU,'B07');setAct(DU,'hold',{hold:'cheer'});await p7;setAct(DU,'idle');
  // Dudu e Neide atravessam o corredor até a fila 3
  const w5=route(DU,[[2.0,-2.1],[QX[2],-.7],[QX[2],QZ3]],1.35),w6=route(NE,[[3.5,-2.1],[QX[3],-.7],[QX[3],QZ3]],1.35);
  go({at:[1.4,1.2,-1.4],d:7.2,az:-8,el:8,fov:44});
  const p8=pa('B08');
  // a fila 4 flui na hora
  [[l4a,CX1],[l4b,CX2],[l4c,CX3]].forEach(([C,k],i)=>(async()=>{await W(.9+i*.7);await leave4(C,k,1.4);})());
  await Promise.all([w5,w6]);faceLeft(DU,NE);
  setAct(MR,'hold',{hold:'proud'});holdIn(COUP,MR,1,{oy:.02});
  await p8;
  // toda vez
  closeOn(DU,{az:-8,d:2.4,h:1.45});DU.S.look='cam';setAct(DU,'facepalm');await think('B09');setAct(DU,'idle');DU.S.look=null;
  await sBend();
}
function stageB2(){stageBase();show(MR);place(MR,QX[0],QZ3,QF);cartWith(MR,CX5);holdIn(COUP,MR,1,{oy:.02});setAct(MR,'hold',{hold:'proud'});
  show(ex1);place(ex1,QX[1],QZ3,QF);cartWith(ex1,CX6);show(DU);place(DU,QX[2],QZ3,QF);cartWith(DU,CD);show(NE);place(NE,QX[3],QZ3,QF);cartWith(NE,CM);}
async function sBend(){
  // a lista de cupons da Marta (a fila trava) e a mamãe lembra do requeijão
  setAct(MR,'idle');
  cut({at:[-.5,1.2,-.3],d:6.4,az:6,el:6,fov:44});
  setAct(RO,'press');bips(9,.55);
  const p10=say(NE,'B10');setAct(NE,'hold',{hold:'shock'});
  closeOn(NE,{az:10,d:2.5,h:1.4});await p10;
  closeOn(DU,{az:-12,d:2.4,h:1.45});DU.S.look=NE;faceTo(DU,NE.S.x,NE.S.z,.65);const p11=say(DU,'B11');setAct(DU,'facepalm');await p11;
  // a mãe sai
  closeOn(NE,{az:10,d:2.6,h:1.4});faceTo(NE,DU.S.x,DU.S.z,.65);setAct(NE,'idle');const p12=say(NE,'B12');setAct(NE,'point');
  await W(1.9);
  cartAt(CM,QX[2]+.15,QZ3+1.0,-1.05);
  go({at:[1.4,1.2,0],d:6.6,az:8,el:6,fov:44});
  await W(1.2);
  fil(0,0,true);filRun(1);
  const wk=route(NE,[[QX[3]+.2,1.4],[7.4,1.4]],1.25);await p12;
  closeOn(DU,{az:-12,d:2.5,h:1.45});DU.S.look='cam';setAct(DU,'idle');
  await think('B13');
  await wk;NE.root.visible=false;
}

/* ============ ATO C — a espera: todo mundo passa na frente ============ */
function stageC(){
  stageBase();
  show(DU);place(DU,QX[0],QZ3,QF);cartWith(DU,CD);cartAt(CM,QX[0]+.5,QZ3+1.0,-1.05);
  setQ([[AD,null],[VA,CV1],[MA,CMAR],[TA,null]]);
  cartWith(VA,CV1,.78,0);cartWith(VA,CV2,1.42,0);cartWith(VA,CV3,2.06,0);
  holdIn(LEMON,AD,1,{oy:.05});setAct(AD,'idle');
  BABY=CV1;show(BB);place(BB,CV1.position.x,CV1.position.z,QF);BB.S.y=.5;
  cartWith(MA,CMAR,1.1,0);holdIn(GUM,TA,1,{oy:.05});
}
async function sC(){
  stageC();
  // casas: [0]=AD  [1]=VA  [2]=MA  [3]=TA
  show(DU);show(AD);show(VA);show(MA);show(TA);
  // a espera começa tranquila
  filRun(0);fil(124,0,true);
  closeOn(DU,{az:-14,d:2.5,h:1.45});DU.S.look='cam';
  if(!SHORT){await think('C01');DU.S.look=null;}
  // corredor: mamãe + Cida
  if(!SHORT){
    toCor();place(NE,-1.6,1.6,.9);place(CI,1.1,1.6,-.9);show(NE);show(CI);setAct(NE,'wave');setAct(CI,'wave');
    cut({at:[0,1.3,1.6],d:4.4,az:0,el:4,fov:42,set:'corredor'});
    const p2=say(NE,'C02');await W(.9);setAct(NE,'idle');setAct(CI,'idle');mute(CI,4.6);
    filTo(520,3.6);go({at:[0,1.3,1.6],d:3.4,az:8,el:4,fov:40});await p2;
    toMk();NE.root.visible=false;CI.root.visible=false;
  }
  // 1ª vez: "Próximo!"
  filRun(0);
  cut({at:[-2.0,1.3,0],d:4.8,az:0,el:4,fov:44});show(DU);
  const p3=say(RO,'C03');setAct(RO,'hold',{hold:'point'});
  closeOn(RO,{az:30,d:2.3,h:1.45});await p3;setAct(RO,'idle');
  // cede pro Aderbal
  cut({at:[-2.0,1.2,.35],d:4.6,az:-6,el:4,fov:42});
  const p4=say(DU,'C04');setAct(DU,'point');
  await W(1.2);
  const sv1=serve(AD,null,{bips:1});filTo(600,2.4);
  await p4;
  go({at:[-2.0,1.2,.7],d:4.6,az:-10,el:6,fov:42});
  await sv1;filN(1);
  closeOn(DU,{az:-12,d:2.5,h:1.45});DU.S.look='cam';setAct(DU,'hold',{hold:'proud'});
  await think('C05');setAct(DU,'idle');DU.S.look=null;
  // 2ª vez: Vânia e as 3 carrinhos
  filTo(780,3.0);
  const p6=say(RO,'C06');await p6;
  cut({at:[-2.2,1.1,.5],d:5.0,az:-8,el:4,fov:44});
  const p7=say(DU,'C07');setAct(DU,'point');
  await W(.8);
  const sv2=serve(VA,CV1,{bips:7,extra:[CV2,CV3],baby:true,hold:async()=>{setAct(RO,'shrug');await W(.4);setAct(RO,'idle');}});
  await p7;
  await sv2;filN(2);
  closeOn(DU,{az:-12,d:2.5,h:1.45});DU.S.look='cam';setAct(DU,'facepalm');
  await think('C08');setAct(DU,'idle');DU.S.look=null;
  // corredor: oferta relâmpago + duelo
  filTo(1000,3.0);
  const wa=(async()=>{
    toCor();COR.rollOn=false;COR.roll.position.set(-7,.14,2.6);
    place(NE,-2.6,.3,Math.PI/2);place(CI,2.6,.3,-Math.PI/2);show(NE);show(CI);setAct(NE,'idle');setAct(CI,'idle');
    cut({at:[0,1.3,.4],d:5.2,az:0,el:4,fov:42,set:'corredor'});sfx('wind',1);
    const pp=pa('C09');
    await W(2.0);COR.rollOn=true;
    setAct(NE,'hold',{hold:'shock'});setAct(CI,'hold',{hold:'shock'});
    await W(1.6);
    // olhar de ponta a ponta
    closeOn(NE,{az:55,d:1.7,h:1.5,fov:26});setAct(NE,'tense');sfx('sting',1);await W(1.1);
    closeOn(CI,{az:-55,d:1.7,h:1.5,fov:26});setAct(CI,'tense');await W(1.1);
    await pp;
  })();
  await wa;
  const p10=say(NE,'C10');setAct(NE,'point');
  cut({at:[0,1.1,.4],d:5.0,az:0,el:4,fov:42});
  const wn=route(NE,[[-.55,.3]],1.8),wc=route(CI,[[.55,.3]],1.35);
  await Promise.all([wn,wc]);
  holdIn(JAR,NE,1,{oy:.06});COR.rollOn=false;
  setAct(NE,'victory');setAct(CI,'cry');sfx('cheer',1);flash(.35);window.shake=.6;
  closeOn(NE,{az:10,d:2.6,h:1.35});await p10;
  toMk();NE.root.visible=false;CI.root.visible=false;holdOut(JAR);JAR.visible=false;
  // 3ª vez: Marcão e o churrasco do time
  filTo(1180,2.6);
  const p11=say(RO,'C11');cut({at:[-1.4,1.3,0],d:6.0,az:0,el:5,fov:44});await p11;
  const p12=say(MA,'C12');
  cut({at:[-2.2,1.2,.5],d:5.2,az:-6,el:4,fov:44});
  setAct(DU,'point');
  await W(.9);
  const sv3=serve(MA,CMAR,{bips:12,hold:async()=>{window.shake=1.0;setAct(RO,'facepalm');await W(.8);setAct(RO,'idle');}});
  await p12;await sv3;filN(3);
  // quem tem o quê
  filTo(1290,3.0);
  closeOn(DU,{az:-12,d:2.5,h:1.45});DU.S.look='cam';setAct(DU,'tense');
  const p13=think('C13');
  (async()=>{await W(3.2);tem(1);sfx('ding',.8);await W(1.2);tem(2);sfx('ding',.8);await W(.8);tem(3);sfx('ding',.8);await W(1.0);tem(4,3);sfx('ding',1);})();
  await p13;await W(.3);tem(0);setAct(DU,'idle');DU.S.look=null;
  // crachá
  cut({at:[-1.8,1.25,.2],d:3.4,az:8,el:4,fov:36});
  const p14=say(RO,'C14');setAct(RO,'hold',{hold:'point'});
  await W(2.4);staff(true);sfx('pop',1);flash(.25);
  setAct(DU,'hold',{hold:'shock'});
  await p14;setAct(RO,'idle');
  // Tales e o chiclete
  if(!SHORT){
    closeOn(TA,{az:-14,d:2.6,h:1.4});const p15=say(TA,'C15');setAct(TA,'idle');await p15;
    cut({at:[-1.2,1.3,.3],d:4.2,az:-8,el:5,fov:38});setAct(DU,'shrug');
    filTo(1320,1.5);const sv4=serve(TA,null,{bips:1});await sv4;filN(4);
  }else{filTo(1320,1.5);await serve(TA,null,{bips:1});filN(4);}
  // montagem: pode passar ×3
  closeOn(DU,{az:-12,d:2.5,h:1.45});DU.S.look='cam';setAct(DU,'idle');
  const p16=say(DU,'C16');
  await W(.2);
  const pas=[[ex1,CX1,5],[ex2,CX2,6],[l4a,CX3,7]];
  for(let i=0;i<3;i++){
    const [C,k,n]=pas[i];
    show(C);place(C,QX[1],QZ3,QF);cartWith(C,k);LQ.unshift({C,cart:k});
    cut({at:[-2.2,1.2,.5],d:4.8,az:-6+i*5,el:4,fov:42});
    setAct(DU,'point');
    const sv=serve(C,k,{bips:2});await W(.6);
    filTo(1340+i*24,.9);await sv;filN(n);setAct(DU,'idle');
  }
  await p16;
}
/* ============ ATO D — mamãe volta (e a compra enfim passa) ============ */
async function sD(){
  stageEnd();
  // a mesma imagem do começo: fila furiosa, Dudu na casa 0
  cut({at:[.6,1.3,-.2],d:7.4,az:3,el:6,fov:44});
  show(NE);place(NE,7.0,1.35,-Math.PI/2);setAct(NE,'walk',{to:[-.9,1.0],speed:1.7});
  jarIn(NE);
  await W(.7);
  const p1=say(NE,'D01');
  go({at:[-1.4,1.2,.6],d:5.8,az:-4,el:6,fov:42});
  await p1;
  closeOn(NE,{az:-10,d:2.6,h:1.4});faceTo(NE,DU.S.x,DU.S.z,.45);setAct(NE,'hold',{hold:'proud'});
  const p2=say(NE,'D02');await p2;setAct(NE,'idle');
  closeOn(DU,{az:-12,d:2.5,h:1.45});DU.S.look=NE;faceTo(DU,NE.S.x,NE.S.z,.65);filTo(23*60+30,2.6);
  const p3=say(DU,'D03');setAct(DU,'tense');await p3;
  closeOn(NE,{az:-10,d:2.6,h:1.4});faceTo(NE,DU.S.x,DU.S.z,.45);setMood(NE,'happy');
  const p4=say(NE,'D04');await p4;setMood(NE,null);
  // vão pro caixa: a fila de trás ruge
  filRun(0);filOff();LQ.forEach(e=>setAct(e.C,'hold',{hold:'angry'}));
  if(SHORT){
    await W(.2);
    toCaixa();
    cut({at:[-3.2,1.3,-.1],d:4.2,az:8,el:5,fov:38});
    const p12=say(RO,'D12');setAct(RO,'hold',{hold:'shock'});await p12;
    const p13=say(NE,'D13');setAct(NE,'idle');closeOn(NE,{az:-4,d:2.6,h:1.4});await p13;
    return;
  }
  toCaixa();
  cut({at:[-3.0,1.3,.1],d:4.6,az:6,el:5,fov:40});
  const p5=say(RO,'D05');await p5;
  closeOn(NE,{az:-4,d:2.7,h:1.4});NE.hd.t=-.9;const p6=say(NE,'D06');setAct(NE,'point');await p6;setAct(NE,'idle');
  closeOn(DU,{az:-10,d:2.5,h:1.45});DU.S.look='cam';const p7=say(DU,'D07');setAct(DU,'shrug');tem(4,3);await p7;tem(0);
  // o requeijão sem preço
  cut({at:[-4.0,1.35,-.3],d:3.0,az:20,el:4,fov:36});holdOut(JAR);JAR.visible=false;holdIn(JAR,RO,1,{oy:.06});
  sfx('bip',1);await W(.45);sfx('buzz',1);await W(.4);
  const p8=pa('D08');setAct(RO,'hold',{hold:'point'});
  cut({at:[-3.0,1.3,.1],d:4.4,az:8,el:5,fov:40});
  await W(.6);
  const p9=say(RO,'D09');await p9;await p8;
  closeOn(DU,{az:-10,d:2.5,h:1.45});DU.S.look='cam';setAct(DU,'facepalm');await think('D10');setAct(DU,'idle');
  cut({at:[-4.0,1.35,-.3],d:3.4,az:20,el:4,fov:36});
  await pa('D11');
  const p12=say(RO,'D12');setAct(RO,'idle');cut({at:[-3.2,1.3,-.1],d:4.2,az:8,el:5,fov:38});await p12;
  closeOn(NE,{az:-6,d:2.6,h:1.4});const p13=say(NE,'D13');setAct(NE,'hold',{hold:'cheer'});await p13;
}
/* levam os dois pro balcão */
function toCaixa(){
  LQ.forEach(e=>{e.C.root.visible=true;});cartFree(CD);CD.visible=false;
  place(DU,-2.6,.95,-.5);place(NE,-3.45,.95,.4);cartWith(DU,CD,.78,.5);
  faceTo(RO,NE.S.x,NE.S.z);NE.hd.t=-1.0;DU.hd.t=-.85;NE.S.look=RO;DU.S.look=RO;
  belt3(true);MK.beltRun[3]=false;
}
/* ============ ATO E — "esqueci o café" (o loop) ============ */
async function sE(){
  stageBase();
  show(DU);show(NE);
  place(DU,-6.5,1.15,-1.0);place(NE,-4.5,1.15,-.9);cartWith(DU,CD,.78,0);cartWith(NE,CM,.78,0);
  cut({at:[-4.8,1.2,1.2],d:6.2,az:6,el:6,fov:44});
  setAct(NE,'walk',{to:[-5.2,1.15],speed:.6});
  const p1=say(NE,'E01');await W(.6);
  setAct(NE,'idle');NE.hd.t=-.4;
  await p1;
  closeOn(NE,{az:-10,d:2.6,h:1.4});NE.hd.t=0;const p2=say(NE,'E02');setAct(NE,'point');await W(1.6);
  route(NE,[[-3.4,1.15],[7.0,1.15]],1.6);
  await p2;
  // Dudu fica
  cut({at:[DU.S.x,1.35,DU.S.z],d:2.8,az:12,el:3,fov:34});DU.S.look='cam';
  fil(0,0,true);filRun(1);
  const p3=think('E03');
  await W(.4);go({at:[DU.S.x,1.4,DU.S.z],d:1.9,az:10,el:3,fov:30});
  await p3;
  await W(SHORT?.8:1.4);
}
/* ============ ATO F — Tradutor de Mãe ============ */
async function sF(){
  cut({at:[DU.S.x,1.3,DU.S.z],d:3.0,az:12,el:3,fov:34});
  setAct(DU,'idle');DU.S.look='cam';
  await W(.8);endCard(true);
  const n=4;for(let i=1;i<=n;i++){trad(i);sfx('ding',.7);await W(SHORT?.55:.95);}
  await W(SHORT?1.4:2.6);
}
const trad=n=>{[...document.querySelectorAll('#end .tr li')].forEach((l,i)=>l.classList.toggle('show',i<n));};
