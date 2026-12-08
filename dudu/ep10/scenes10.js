/* ===== CENAS DO EP.10 — "Só o pão" (a mãe manda comprar SÓ o pão; o mercado faz o resto) ===== */
const VV=!!window.VERT,SH=SHORT;
const HDP=VV?{x:'5%',y:'21%'}:{x:'27%',y:'5%'},PRX=VV?58:76,PRY=VV?21:26;   /* posição das manchetes e do preço, horizontal x vertical */   /* SH: corte Short (condensado, ≤2:58) */
const PROPS=[];   /* props soltos (não ligados a personagem): ST() esconde todos ao trocar de cena */
/* palco: limpa tudo e troca de cenário */
function ST(set){hideAll();useSet(set);CARTS.forEach(c=>{cartFree(c);c.visible=false;});HP.length=0;FOL.length=0;MUG.visible=false;M10.music=false;M10.doorK=0;PROPS.forEach(p=>{p.visible=false;});
  SPRAY.forEach(q=>{q.t=-1;q.m.visible=false;});HUD.show('fato',false);NARR.bub=true;
  [DU,NE,ZE,MA,VE].concat(EX).forEach(C=>{C.S.noSep=false;C.S.look=null;C.S.carry=null;});}
/* carga do carrinho: adiciona n produtos por cima */
function cartAdd(cart,n,o){o=o||{};const r=rnd((o.seed||1)*17+(cart.userData.k=(cart.userData.k||0)+1)*13),kinds=['box','bottle','can','chips','milk','box'];
  for(let i=0;i<n;i++){const L=(cart.userData.n||0)+i,it=grocery(o.kind||kinds[Math.floor(r()*kinds.length)],Math.floor(r()*40));it.scale.setScalar(o.sc||1.1);
    it.position.set((r()-.5)*.34,.5+(L>9?.2:0)+(L>17?.2:0)+(L>25?.2:0),(r()-.5)*.6);it.rotation.y=r()*6.28;cart.add(it);}
  cart.userData.n=(cart.userData.n||0)+n;}
const SOLO=(C,face)=>{setAct(C,'idle');if(face!==undefined)C.hd.t=face;};
/* atos próprios do Ep.10 */
ACTS.recibo={dur:Infinity,f:(t,C)=>Object.assign({},idleF(t,C),{side:0,uR:62+2*Math.sin(t*1.7),fR:112+3*Math.sin(t*2.1),uL:-124,fL:-158+5*Math.sin(t*3.1),lean:-2,htilt:-7,mouth:'worried',sweat:true,eo:1.3,lid:0,ba:-10,by:-10,ps:.62,lookY:.25})};
ACTS.dreamy={dur:Infinity,talkOK:1,f:(t,C)=>Object.assign({},idleF(t,C),{side:0,lean:5*Math.sin(t*.9),htilt:9*Math.sin(t*.9+.4),hipx:4*Math.sin(t*.9),uL:-30+14*Math.sin(t*.9),fL:-24+10*Math.sin(t*.9+1),uR:30-14*Math.sin(t*.9),fR:24-10*Math.sin(t*.9+1),mouth:'smile',eyes:'happy',blush:.8})};
ACTS.sip={dur:Infinity,talkOK:1,f:(t,C)=>Object.assign({},idleF(t,C),{side:0,uR:62,fR:112,lean:-1,htilt:3*Math.sin(t*.8),mouth:'smile'})};
ACTS.bags={dur:Infinity,talkOK:1,f:(t,C)=>Object.assign({},idleF(t,C),{side:0,uR:30,fR:30,uL:-30,fL:-30,lean:6,htilt:-4+2*Math.sin(t*1.3),hipx:2*Math.sin(t*1.7),mouth:'worried',sweat:true,eo:1.15,lid:.12})};

/* itens do recibo que sobe (nenhum é pão) */
const LISTA=[['ARROZ 5KG','24,90'],['SABÃO EM PÓ','18,50'],['PICANHA','89,90'],['PIZZA CONGELADA','21,90'],['VELA ANIVERSÁRIO','6,50'],['BOMBOM CAIXA','27,90'],['PILHA AAA','18,90'],['QUEIJO COALHO','16,40'],
  ['CHICLETE','3,50'],['VINHO TINTO','39,90'],['SORVETE 2L','23,90'],['ISCA DE PESCA','12,00'],['BOLACHA RECHEADA','5,20'],['ERVILHA LATA ×6','59,94'],['CARVÃO 5KG','22,90'],['CHAVEIRO ABACAXI','49,90'],
  ['REFRI 2L ×3','27,00'],['AZEITE','32,90'],['ATUM ×4','31,60'],['BATATA FRITA','11,90'],['DETERGENTE','2,90'],['MACARRÃO ×5','24,50'],['PAPEL HIGIÊNICO','19,90'],['CEREAL','18,90']];
/* ============ S0 — GANCHO: o recibo gigante de "só o pão" ============ */
async function S0(){
  ST('mercado');NARR.clear();HUD.off();
  show(DU);place(DU,1.0,-1.6,-.5);DU.S.look='cam';
  const CT=mkCart({items:14,sc:1.12,col:0xe5533d,seed:5});cartAt(CT,-.35,-1.0,.5);
  const REC=mkRecibo({H:.92,L:7,w:.22,A:.7,f:1.7,fwd:.95});REC.setLen(.3);scene.add(REC);holdIn(REC,DU,1,{oy:.06});window.REC=REC;
  setAct(DU,'recibo');
  cut({at:[1.2,.7,-.4],d:3.6,az:42,el:20,fov:40,rate:-3,dv:4.8});
  const r1=nar('R01');anim(2.8,u=>REC.setLen(.3+6.6*EZ(u)));await W(.2);NARR.head('A CONTA.',{sub:'DE UMA COMPRA',col:'cream',dur:2.4,y:'11%'});await r1;
  /* "procure o pão": o recibo sobe com tudo, menos o pão */
  go({at:DU,h:1.05,d:2.5,az:8,el:8,fov:36,k:[10,7],dv:3.4});
  const r2=nar('R02');NARR.list({rows:LISTA,dur:2.2,hold:.3});await r2;
  go({at:DU,h:1.35,d:1.9,az:6,el:3,fov:32,k:[24,9],dv:2.6});LIFE.punch(.12);
  await say(DU,'D01');
  const r3=nar('R03');
  await W(1.4);NARR.ghost(.8);flash(.5);sfx('rewind',1);
  NARR.head('DOMINGO · 10h02',{sub:'ANTES DE TUDO',col:'cream',dur:2.6,y:'11%'});
  await r3;
}

/* ============ S1 — O PEDIDO (rua): a mãe manda comprar SÓ o pão ============ */
async function S1(){
  NARR.clear();NARR.ghost(.7);
  ST('rua');
  show(NE);show(DU);place(NE,-.9,0,.95);place(DU,.9,.2,-.95);
  setAct(NE,'sip');setAct(DU,'idle');NE.S.look=DU;DU.S.look=NE;
  holdIn(MUG,NE,0,{oy:.03,ox:.02});MUG.visible=true;HUD.cafe(80);
  cut({at:[0,1.0,0],d:3.9,az:0,el:5,fov:38,push:.02,dv:5.2});
  NARR.head('O PEDIDO.',{sub:'SÓ UMA COISA',dur:2.6});
  if(SH)await W(.9);else{const r4=nar('R04');await W(2.15);LIFE.gesture(NE,'point',.9);LIFE.punch(.07);await r4;}
  go({at:NE,h:1.3,d:2.7,az:16,el:4,fov:34,k:[12,7.5],dv:3.2});
  const n1=say(NE,'N01');await W(1.5);LIFE.gesture(NE,'explain',.8);await n1;
  cut({at:DU,h:1.35,d:2.2,az:-12,el:3,fov:32,push:.03,dv:2.8});DU.S.look='cam';
  LIFE.punch(.1);const d2=say(DU,'D02');await W(.2);LIFE.gesture(DU,'chest',.8);await d2;
  go({at:NE,h:1.3,d:2.7,az:14,el:4,fov:34,k:[12,7.5],dv:3.2});
  const n2=say(NE,'N02');await W(1.7);NARR.tag('R$ 5,00',{C:DU,head:true,dur:2.2});sfx('ding',.6);LIFE.gesture(NE,'explain',.8);await n2;
  if(!SH){go({at:[0,1.0,0],d:3.9,az:0,el:5,fov:38,k:[12,7.5],dv:5.2});
  await nar('R05');}
  go({at:NE,h:1.3,d:2.6,az:16,el:4,fov:34,k:[12,7.5],dv:3.2});
  await say(NE,'N03');
  /* café quente: o relógio da mãe começa a andar */
  cut({at:NE,h:1.0,d:2.4,az:-10,el:6,fov:34,push:.02,dv:3});HUD.show('cafe');bumpEl($('cafe'));
  const r6=nar('R06');await W(.5);NARR.tag('80°C',{C:NE,head:true,dur:2.2});await r6;
  if(!SH){cut({at:DU,h:1.4,d:2.0,az:10,el:3,fov:31,push:.03,dv:2.6});
  await think('d01');}
  go({at:[0,1.0,0],d:4.2,az:0,el:5,fov:40,k:[10,7],dv:5.6});
  if(SH){const r7=nar('R07s');await W(.9);NARR.head('7 TRUQUES',{sub:'OS PIORES',col:'red',dur:2.4});await W(.8);
    setAct(DU,'walk',{to:[7,-4],speed:1.5});faceTo(DU,7,-4);setAct(NE,'wave');NE.S.look='cam';await r7;}
  else{const r7=nar('R07');await W(1.7);NARR.head('7 TRUQUES',{sub:'PARA 1 PÃO',col:'red',dur:2.4});await r7;
  const r8=nar('R08');
  setAct(DU,'walk',{to:[7,-4],speed:1.5});faceTo(DU,7,-4);setAct(NE,'wave');NE.S.look='cam';
  await r8;}
  holdOut(MUG);
}

/* carrinhos e mesa da mãe */
const CTD=mkCart({items:0,sc:1.12,col:0xe5533d,seed:7}),CTN=mkCart({items:0,sc:1.12,col:0x3d7fd6,seed:11});
function cartTo(cart,n,seed){const have=cart.userData.n||0;if(n>have)cartAdd(cart,n-have,{seed:seed||3});}
function mkMesa(){const g=new THREE.Group();
  const t=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.05,24),toon(0xfff1c9));t.position.y=.72;ink(t,.008);g.add(t);
  const l=new THREE.Mesh(new THREE.CylinderGeometry(.05,.07,.7,10),toon(0xb07a46));l.position.y=.36;g.add(l);
  const b=new THREE.Mesh(new THREE.CylinderGeometry(.22,.24,.04,18),toon(0xb07a46));b.position.y=.02;g.add(b);
  const cx=new THREE.Mesh(new THREE.BoxGeometry(.4,.04,.4),toon(0xe5533d));cx.position.set(-.85,.45,0);ink(cx,.006);g.add(cx);
  const cb=new THREE.Mesh(new THREE.BoxGeometry(.04,.45,.4),toon(0xe5533d));cb.position.set(-1.04,.68,0);g.add(cb);
  for(const dz of[-.17,.17])for(const dx of[-.17,.17]){const lg=new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,.45,6),toon(0x6a4a2a));lg.position.set(-.85+dx,.22,dz);g.add(lg);}
  g.visible=false;scene.add(g);return g;}
const MESA=mkMesa();
/* balinhas/etc: caixa pequena colorida para as mãos */
const pegar=(C,i,kind,k)=>{const it=grocery(kind||'box',i||3);it.scale.setScalar(k||1.3);scene.add(it);holdIn(it,C,0,{oy:.02});return it;};
/* lata de ervilha (a mesma da pirâmide da OFERTA: verde com rótulo branco) na mão: braço 0 = direito, 1 = esquerdo */
const lata=(C,arm)=>{const g=new THREE.Group(),b=new THREE.Mesh(new THREE.CylinderGeometry(.034,.034,.09,14),toon(0x3ea85a));ink(b,.004);b.position.y=.045;g.add(b);
  const l=new THREE.Mesh(new THREE.CylinderGeometry(.0347,.0347,.034,14),toon(0xffffff));l.position.y=.045;g.add(l);g.scale.setScalar(2.2);scene.add(g);holdIn(g,C,arm,{oy:.02});return g;};

/* ============ S2 — TRUQUE 1: o pão fica no fundo ============ */
async function S2(){
  NARR.clear();NARR.ghost(.7);ST('mercado10');
  HUD.set({conta:0,cafe:80});
  cartAt(CTD,-.9,8.5,Math.PI);cartTo(CTD,0);
  show(DU);place(DU,0,11.3,Math.PI);setAct(DU,'idle');DU.S.look=null;
  cut({at:[-.3,1.2,10.2],d:4,az:168,el:5,fov:40,dv:5});
  const r9=nar('R09');anim(.7,u=>M10.doorK=EZ(u));
  await route(DU,[[-.9,9.4]],1.25);faceTo(DU,-.9,0);setAct(DU,'idle');await W(.1);cartWith(DU,CTD,.78,0);
  NARR.tag('PARA UM PÃO',{P:()=>[CTD.position.x,1.35,CTD.position.z],dur:2.2});
  await r9;
  /* o carrinho tem data de nascimento */
  if(!SH){HUD.fato('1937 · O CARRINHO','Um dono de mercado notou: cesta pesada, cliente parava de comprar.');
  const r9b=nar('R09b');
  closeOn(DU,{h:1.1,d:2.9,az:166,el:6,fov:34,dv:3.6,free:true});setAct(DU,'idle');
  await r9b;HUD.fatoOff();
  const r9c=nar('R09c');
  go({at:[CTD.position.x,.55,CTD.position.z],d:2.4,az:158,el:12,fov:34,k:[6,5],dv:3.2});
  await W(.6);NARR.tag('RODINHAS',{P:()=>[CTD.position.x,.2,CTD.position.z],dur:1.6});
  await r9c;}
  /* o fundo da loja: a padaria brilha lá longe */
  HUD.truque(1,'O PÃO FICA NO FUNDO');
  cut({at:[0,1.5,3],d:11,az:0,el:5,fov:42,dv:13});
  const r10=nar('R10');await W(.5);NARR.spot({P:[M10.BK.x,2.3,-12.6],r:15,dur:2.6});await r10;
  if(SH){place(DU,0,3.6,Math.PI);setAct(DU,'idle');faceTo(DU,0,-5);DU.S.look=null;}
  else{setAct(DU,'walk',{to:[0,5.6],speed:1.5});
  HUD.fato('PÃO · LEITE · OVO','O básico costuma ficar no fundo da loja, longe da porta.');
  go({at:DU,h:1.3,d:3.6,az:-28,el:6,fov:38,k:[5,5],dv:4.4});
  await nar('R11');HUD.fatoOff();
  const r12=nar('R12');setAct(DU,'walk',{to:[0,3.6],speed:1.5});go({at:DU,h:1.3,d:6,az:12,el:8,fov:40,k:[5,5],dv:7.5});await r12;
  closeOn(DU,{h:1.35,d:2.4,az:166,el:3,fov:32,dv:3.2});setAct(DU,'idle');faceTo(DU,0,-5);DU.S.look=null;
  await think('d02');}
  /* passou reto pela fruta, pelo chocolate, pelo chocolate de novo */
  const r13=nar('R13');
  route(DU,[[-.3,6.0],[.4,1.8],[0,-.2],[.5,2.9],[0,.9]],1.7);
  setAct(DU,'walk');
  go({at:DU,h:1.2,d:4.4,az:-24,el:8,fov:40,k:[4,5],dv:5.4});
  await W(.9);NARR.tag('FRUTAS',{P:[M10.pt.frutas[0],1.7,M10.pt.frutas[1]],dur:1.2});
  await W(1.5);NARR.tag('CHOCOLATE',{P:[M10.pt.choco[0],1.5,M10.pt.choco[1]],dur:1.2});HUD.contaTo(11.95,.4);
  await W(1.9);NARR.tag('CHOCOLATE (DE NOVO)',{P:[M10.pt.choco[0],1.5,M10.pt.choco[1]],dur:1.6});HUD.contaTo(23.9,.4);cartTo(CTD,2,5);
  await r13;
  setAct(DU,'idle');faceTo(DU,0,10);
  closeOn(DU,{h:1.35,d:2.2,az:12,el:3,fov:32,dv:3});LIFE.punch(.08);
  await say(DU,'D03');
  await W(.2);
}

/* ============ S3 — TRUQUE 2: a música lenta ============ */
async function S3(){
  NARR.clear();NARR.ghost(.5);ST('mercado10');
  HUD.set({conta:23.9,cafe:76,truque:[2,'MÚSICA LENTA']});
  show(DU);place(DU,0,1.0,Math.PI);cartWith(DU,CTD,.78,0);cartTo(CTD,2,5);setAct(DU,'idle');DU.S.look=null;
  show(MA);place(MA,.1,6.0,Math.PI);setAct(MA,'idle');
  show(EX[1]);place(EX[1],-1.3,8.2,Math.PI);show(EX[4]);place(EX[4],1.3,-9,0);show(EX[5]);place(EX[5],-1.3,-9.6,0);
  M10.music=true;
  cut({at:[0,3.6,-1.2],d:3.4,az:12,el:-18,fov:40,dv:4});
  sfx('note',.7);
  await nar('R14');
  HUD.fato('ESTUDO DE 1982','Música lenta faz o povo andar mais devagar (e comprar mais).');
  const r15=nar('R15');
  setAct(EX[1],'walk',{to:[-1.3,-4],speed:.45});setAct(EX[4],'walk',{to:[1.3,3],speed:.45});setAct(EX[5],'walk',{to:[-1.3,2],speed:.4});
  cut({at:[0,1.3,.3],d:3.4,az:170,el:4,fov:38,dv:4});setAct(DU,'dreamy');
  await W(3.2);go({at:DU,h:1.35,d:2.2,az:178,el:3,fov:32,k:[6,5],dv:2.8});await r15;HUD.fatoOff();
  const d4=say(DU,'D04');await d4;
  /* onze minutos: Dudu em câmera lenta enquanto o mundo passa */
  const r16=nar('R16');
  setAct(DU,'walk',{to:[0,-1.9],speed:.2});
  setAct(EX[1],'walk',{to:[-1.3,6.5],speed:1.5});setAct(EX[4],'walk',{to:[1.3,-6.5],speed:1.5});setAct(EX[5],'walk',{to:[-1.3,6.5],speed:1.6});
  go({at:DU,h:1.2,d:4.2,az:20,el:6,fov:38,k:[5,5],dv:5});
  await W(.5);NARR.head('11 MINUTOS',{sub:'NA SEÇÃO DE ARROZ',col:'cream',dur:3.2,y:'12%'});
  await r16;
  go({at:[0,1.2,1.0],d:5.2,az:14,el:8,fov:40,k:[5,5],dv:6.4});
  const m1=say(MA,'M01');setAct(MA,'walk',{to:[.1,3.0],speed:1});await m1;
  /* o celular da mãe */
  NARR.bub=false;const n1=nar('n01');NARR.notif({app:'MÃE · CHAMADA',body:'Filho, já pegou o pão?',dur:2.4,y:'13%'});await n1;NARR.bub=true;
  closeOn(DU,{h:1.35,d:2.2,az:12,el:3,fov:32,dv:2.8});setAct(DU,'idle');
  await say(DU,'D05');
  const r17=nar('R17');
  [EX[1],EX[4],EX[5],MA].forEach(c=>show(c,false));
  cut({at:[0,1.6,-5],d:14,az:0,el:5,fov:42,dv:17});
  await W(.4);NARR.tag('VOCÊ',{C:DU,head:true,dur:2.4});
  NARR.tag('PÃO',{P:[M10.BK.x,3.0,-12.6],dur:2.2});NARR.head('20 METROS',{sub:'ATÉ O PÃO',col:'red',dur:2.6,y:'12%'});
  await r17;
  HUD.contaTo(55.4,.5);cartTo(CTD,5,5);
}

/* ============ S3b — EM CASA: o café esfria (retrato da mãe esperando) ============ */
async function S3b(){
  NARR.clear();NARR.ghost(.5);ST('rua');
  HUD.set({conta:55.4,cafe:76});
  show(NE);place(NE,0,0,.15);setAct(NE,'sip');NE.S.look=null;holdIn(MUG,NE,0,{oy:.03,ox:.02});MUG.visible=true;
  cut({at:[0,1.0,0],d:4.4,az:0,el:5,fov:38,dv:5.6});
  NARR.head('EM CASA',{sub:'O CAFÉ ESFRIA',col:'cream',dur:2.4,x:'27%',y:'5%'});
  const r=nar('R17b');await W(1.2);HUD.cafeTo(70,1.8);bumpEl($('cafe'));
  go({at:NE,h:1.3,d:2.6,az:10,el:3,fov:32,k:[8,6],dv:3.2});await r;
  setAct(NE,'mad');closeOn(NE,{h:1.35,d:2.3,az:12,el:3,fov:32,dv:2.8});NE.S.look='cam';
  await say(NE,'N08');
}

/* ============ S4 — TRUQUE 3: a provinha grátis ============ */
async function S4(){
  NARR.clear();NARR.ghost(.5);ST('mercado10');
  HUD.set({conta:55.4,cafe:70,truque:[3,'PROVINHA GRÁTIS']});
  const T=M10.pt.provinha;
  show(VE);place(VE,T[0]-.85,T[1],Math.PI/2);setAct(VE,'idle');VE.S.look=null;
  show(DU);place(DU,-.2,-1.0,Math.PI);cartWith(DU,CTD,.78,0);cartTo(CTD,5,5);setAct(DU,'idle');
  cut({at:[T[0],1.15,T[1]+.4],d:4.2,az:12,el:6,fov:38,dv:5.4});
  const r18=nar('R18');
  await route(DU,[[T[0]+.85,T[1]+.9],[T[0]+.85,T[1]]],1.2);cartFree(CTD);cartAt(CTD,T[0]+1.75,T[1]-.8,.3);faceTo(DU,T[0],T[1]);setAct(DU,'idle');VE.S.look=DU;DU.S.look=VE;
  await r18;
  closeOn(VE,{h:1.3,d:2.3,az:30,el:3,fov:32,dv:2.8});
  const v1=say(VE,'V01');await W(.4);LIFE.gesture(VE,'explain',.9);await v1;
  if(!SH){HUD.fato('RECIPROCIDADE','Ganhou algo? Dá vontade de retribuir.');
  const r19=nar('R19');
  go({at:[T[0],1.15,T[1]+.4],d:4.0,az:14,el:6,fov:38,k:[6,5],dv:5});
  await r19;HUD.fatoOff();
  closeOn(DU,{h:1.35,d:2.2,az:-18,el:3,fov:32,dv:2.8});DU.S.look='cam';
  await say(DU,'D06');
  closeOn(VE,{h:1.3,d:2.3,az:30,el:3,fov:32,dv:2.8});
  await say(VE,'V02');
  closeOn(DU,{h:1.35,d:2.2,az:-18,el:3,fov:32,dv:2.8});
  await say(DU,'D07');}
  cartTo(CTD,7,5);HUD.contaTo(66,.4);
  /* sete provinhas = sete pacotes */
  const r20=nar('R20');
  cut({at:[T[0],1.1,T[1]],d:4,az:14,el:8,fov:38,dv:5});faceTo(DU,T[0],T[1]);VE.S.look=DU;
  for(let i=1;i<=7;i++){await W(.5);NARR.tag(i+'/7',{P:[T[0],1.3,T[1]],dur:.55});sfx('pop',.5);if(i===3)DU.setLook({hat:{type:'cap',color:0x2fa6a0}});if(i===5)DU.setLook({hat:{type:'band',color:0xe5533d}});}
  cartTo(CTD,12,5);HUD.contaTo(128.9,.6);
  await r20;
  DU.setLook({hat:null});
  closeOn(VE,{h:1.3,d:2.3,az:30,el:3,fov:32,dv:2.8});
  await say(VE,'V03');
  const r21=nar('R21');closeOn(DU,{h:1.35,d:2.4,az:-16,el:3,fov:32,dv:3});await W(.3);NARR.tag('R$ 73,50',{C:DU,head:true,dur:2});await r21;
  if(!SH){const r21b=nar('R21b');NARR.head('MERCADO 3 × 0 DUDU',{sub:'PLACAR',col:'cream',dur:2.6,x:'27%',y:'25%'});await r21b;}
}

/* ============ S5 — TRUQUE 4: o preço que mente com educação + OFERTA ============ */
async function S5(){
  NARR.clear();NARR.ghost(.5);ST('mercado10');
  HUD.set({conta:128.9,cafe:66,truque:[4,SH?'OFERTA!':'PREÇO ,99']});
  const O=M10.pt.oferta;
  show(DU);place(DU,-.6,-2.6,Math.PI);cartWith(DU,CTD,.78,0);cartTo(CTD,12,5);setAct(DU,'idle');
  cut({at:[.8,1.2,-4.7],d:4.2,az:14,el:7,fov:38,dv:5.2});
  const r22=nar(SH?'R22s':'R22');route(DU,[[.3,-4.0],[.5,-4.9]],1.2);
  if(SH){await W(1.7);cut(VV?{at:[O[0]+.05,1.9,O[1]-.4],d:2.8,az:-8,el:4,fov:40,dv:3.9}:{at:[O[0]+.3,1.55,O[1]-.1],d:2.8,az:-22,el:4,fov:40,dv:3.6});NARR.tag('SÓ UMA PLAQUINHA',{P:[O[0]+.05,2.5,O[1]-.5],dur:2.2});}
  await r22;
  cartFree(CTD);cartAt(CTD,-.95,-5.3,.4);faceTo(DU,O[0],O[1]);setAct(DU,'idle');
  if(!SH){
  const r23=nar('R23');await W(.3);NARR.price({int:9,cents:',99',x:78,y:26,dur:7});
  HUD.fato('O CÉREBRO LÊ O 1º NÚMERO','9,99 parece mais perto de 9 do que de 10.');
  closeOn(DU,{h:1.35,d:2.3,az:14,el:3,fov:32,dv:2.8});
  await r23;HUD.fatoOff();
  const can=pegar(DU,5,'can',2.2);
  await say(DU,'D08');
  const r24=nar('R24');NARR.priceEm(true);await W(1.2);NARR.priceOff();await r24;
  HUD.contaTo(138.9,.3);
  const r25=nar('R25');
  cut({at:[O[0]+.3,1.55,O[1]-.1],d:2.8,az:-22,el:4,fov:40,dv:3.6});
  await W(.6);NARR.tag('SÓ UMA PLAQUINHA',{P:[O[0]+.05,2.5,O[1]-.5],dur:2.6});
  await r25;
  holdOut(can);can.visible=false;
  }else HUD.contaTo(138.9,.4);
  closeOn(DU,{h:1.35,d:2.3,az:14,el:3,fov:32,dv:2.8});DU.S.look='cam';
  await say(DU,'D09');
  const r26=nar('R26');
  go({at:[.5,1.1,-4.6],d:4.4,az:16,el:8,fov:38,k:[6,5],dv:5.4});
  for(let i=1;i<=6;i++){await W(.38);NARR.tag(i+' LATA'+(i>1?'S':''),{C:DU,head:true,dur:.5});sfx('pop',.5);}
  cartTo(CTD,18,5);HUD.contaTo(188.84,.5);
  await r26;
  NARR.bub=false;const n2=nar('n02');NARR.notif({app:'MÃE · MENSAGEM',body:'E aí, o pão?',dur:2,y:'13%'});await n2;NARR.bub=true;
  const c1=lata(DU,0),c2=lata(DU,1);
  closeOn(DU,{h:1.2,d:2.2,az:14,el:4,fov:34,dv:2.8});
  await say(DU,'D10');
  const r27=nar('R27');LIFE.gesture(DU,'chest',.8);await r27;
  holdOut(c1);holdOut(c2);c1.visible=c2.visible=false;
}

/* ============ S5b — EM CASA: ela ensaia o discurso ============ */
async function S5b(){
  NARR.clear();NARR.ghost(.5);ST('rua');
  HUD.set({conta:188.84,cafe:66});
  show(NE);place(NE,0,0,-.15);setAct(NE,'sip');NE.S.look=null;holdIn(MUG,NE,0,{oy:.03,ox:.02});MUG.visible=true;
  cut({at:[0,1.0,0],d:4.4,az:0,el:5,fov:38,dv:5.6});
  NARR.head('EM CASA',{sub:'DE NOVO',col:'cream',dur:2.4,x:'27%',y:'5%'});
  const r=nar('R27b');await W(1.0);HUD.cafeTo(62,1.6);bumpEl($('cafe'));
  go({at:NE,h:1.3,d:2.6,az:-10,el:3,fov:32,k:[8,6],dv:3.2});
  await W(1.4);setAct(NE,'point');await r;
  setAct(NE,'point');closeOn(NE,{h:1.35,d:2.3,az:-12,el:3,fov:32,dv:2.8});NE.S.look='cam';
  await say(NE,'N09');
}

/* ============ S6 — TRUQUE 5: a altura dos olhos ============ */
async function S6(){
  NARR.clear();NARR.ghost(.5);ST('mercado10');
  HUD.set({conta:188.84,cafe:62,truque:[5,'ALTURA DOS OLHOS']});
  const E=M10.pt.estante;
  show(DU);place(DU,-1.2,-5.6,Math.PI);cartWith(DU,CTD,.78,0);cartTo(CTD,18,5);setAct(DU,'idle');
  cut({at:[E.x+.6,1.2,E.z],d:4.4,az:30,el:6,fov:38,dv:5.2});
  const r28=nar('R28');await W(.5);
  NARR.tag('NÍVEL DOS OLHOS',{P:[E.x+.3,1.62,E.z],dur:2.6});
  await route(DU,[[-1.4,-7.0]],1.2);cartFree(CTD);cartAt(CTD,-1.9,-6.1,.3);faceTo(DU,E.x-.5,E.z);setAct(DU,'idle');
  await r28;
  const r29=nar('R29');HUD.fato('NO NÍVEL DOS OLHOS','O que fica ali costuma vender mais. E muitas vezes é o mais caro.');
  go({at:[E.x+.2,1.1,E.z],d:3.6,az:26,el:4,fov:38,k:[5,5],dv:4.6});
  await W(.8);NARR.tag('R$ 18,90',{P:[E.x+.3,1.82,E.z+.8],dur:2.2});
  await r29;HUD.fatoOff();
  closeOn(DU,{h:1.45,d:2.2,az:28,el:3,fov:32,dv:2.8});DU.S.look='cam';
  const bx=pegar(DU,9,'box',1.5);
  await say(DU,'D11');
  const r30=nar('R30');
  cut({at:[E.x+.2,.35,E.z],d:2.6,az:30,el:10,fov:36,dv:3.2});
  await W(.6);NARR.tag('R$ 6,90',{P:[E.x+.4,.2,E.z],dur:2.6});
  await r30;
  holdOut(bx);bx.visible=false;cartTo(CTD,20,5);HUD.contaTo(226.64,.5);
  const r31=nar('R31');
  closeOn(DU,{h:1.2,d:2.8,az:26,el:6,fov:34,dv:3.4});
  await r31;
}

/* ============ S7 — TRUQUE 6: o limite por cliente ============ */
async function S7(){
  NARR.clear();NARR.ghost(.5);ST('mercado10');
  HUD.set({conta:226.64,cafe:58,truque:[6,'LIMITE POR CLIENTE']});
  const L=M10.pt.limite;
  show(DU);place(DU,-.4,-5.9,Math.PI);cartWith(DU,CTD,.78,0);cartTo(CTD,20,5);setAct(DU,'idle');
  cut({at:[L[0]+.5,1.5,L[1]],d:4.4,az:20,el:2,fov:38,dv:5.4});
  await nar('R32');
  const r33=nar('R33');await W(.5);NARR.tag('MÁXIMO 3',{P:[L[0]+.8,2.5,L[1]-.5],dur:2.6});await r33;
  closeOn(DU,{h:1.35,d:2.4,az:10,el:3,fov:32,dv:3});
  await say(DU,'D12');
  const r34=nar('R34');
  cartFree(CTD);cartAt(CTD,-.3,-6.4,.3);
  setAct(DU,'run',{to:[-.9,-7.7],speed:1});
  go({at:[-.8,1.2,-7.4],d:4.2,az:22,el:6,fov:38,k:[5,5],dv:5});
  await W(1.2);faceTo(DU,L[0],L[1]);setAct(DU,'idle');
  for(let i=1;i<=3;i++){await W(.35);NARR.tag(String(i),{C:DU,head:true,dur:.4});sfx('pop',.5);}
  cartTo(CTD,23,5);HUD.contaTo(265.34,.4);
  await r34;
  const r35=nar('R35');
  route(DU,[[-.2,-6.2],[-.2,-5.2]],1.3);await W(1.2);DU.setLook({hat:{type:'cap',color:0x2fa6a0}});
  await W(.2);route(DU,[[-.9,-7.7]],1.5);
  await W(.9);NARR.tag('VISITA 2',{C:DU,head:true,dur:1.6});cartTo(CTD,26,5);HUD.contaTo(304.04,.4);
  await r35;
  /* o Marcão (de colete) pega no flagra */
  show(MA);place(MA,.9,-4.4,Math.PI);MA.setLook({apron:0xd6402c});setAct(MA,'walk',{to:[.1,-7.2],speed:1.1});
  go({at:[-.4,1.2,-7.0],d:5,az:18,el:6,fov:40,k:[5,5],dv:6});
  await W(.8);
  await say(MA,'M02');
  closeOn(DU,{h:1.45,d:2.2,az:24,el:3,fov:32,dv:2.8});DU.S.look='cam';
  await say(DU,'D13');
  await nar('R36');
  DU.setLook({hat:null});
  NARR.bub=false;const n3=nar('n03');NARR.notif({app:'MÃE · CHAMADA',body:'Filho, o café tá esfriando!',dur:2.3,y:'13%'});await n3;NARR.bub=true;
  closeOn(DU,{h:1.45,d:2.2,az:24,el:3,fov:32,dv:2.8});
  await say(DU,'D14');
  const r37=nar('R37');HUD.cafeTo(40,1.2);bumpEl($('cafe'));await r37;
  const r37b=nar('R37b');NARR.head('MERCADO 6 × 0 DUDU',{sub:'PLACAR',col:'cream',dur:2.6,x:'27%',y:'25%'});await r37b;
}

/* ===== adereços do final: balcão de ofertinhas do caixa, cartão, maquininha, celular, sacolas, bagunça de compras ===== */
function mkImpulso(){const g=new THREE.Group();
  const body=new THREE.Mesh(new THREE.BoxGeometry(2.0,1.5,.42),toon(0xd6402c));ink(body,.01);body.position.y=.75;g.add(body);
  const PR=['R$ 3,50','R$ 18,90','R$ 49,90'];
  const tx=ctex(800,560,(c,W,H)=>{c.fillStyle='#fff7dc';c.fillRect(0,0,W,H);const rh=H/3;
    for(let j=0;j<3;j++){const by=(j+1)*rh-16;
      for(let i=0;i<13;i++){const x=150+i*48;
        if(j===0){c.fillStyle=['#2fb58a','#3d7fd6','#ff6f91','#ffcf2e'][i%4];rrect(c,x,by-70,38,70,6);c.fill();c.fillStyle='#fff';c.fillRect(x+4,by-46,30,14);}
        else if(j===1){c.fillStyle='#c9d2e6';c.fillRect(x,by-96,34,96);c.fillStyle='#ff8a3d';c.fillRect(x,by-96,34,16);c.fillStyle='#2a2f3a';rrect(c,x+7,by-70,20,26,5);c.fill();rrect(c,x+7,by-38,20,26,5);c.fill();}
        else{c.fillStyle='#ffcf2e';c.beginPath();c.ellipse(x+19,by-34,17,26,0,0,6.3);c.fill();c.strokeStyle='#d99a10';c.lineWidth=3;c.beginPath();for(let k=-1;k<=1;k++){c.moveTo(x+19+k*9,by-54);c.lineTo(x+19+k*9,by-14);}c.stroke();
          c.fillStyle='#2fa86a';c.beginPath();c.moveTo(x+19,by-58);c.lineTo(x+7,by-86);c.lineTo(x+19,by-72);c.lineTo(x+31,by-86);c.closePath();c.fill();c.strokeStyle='#8a8f9a';c.lineWidth=3;c.beginPath();c.arc(x+19,by-92,6,0,6.3);c.stroke();}}
      c.fillStyle='#aeb4bf';c.fillRect(0,by,W,10);c.fillStyle='rgba(0,0,0,.18)';c.fillRect(0,by+10,W,3);
      c.fillStyle='#fff';rrect(c,10,by-92,126,60,10);c.fill();c.strokeStyle='#14101a';c.lineWidth=4;rrect(c,10,by-92,126,60,10);c.stroke();
      c.fillStyle='#d6402c';c.font='700 30px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(PR[j],73,by-62);}
    c.strokeStyle='#14101a';c.lineWidth=8;c.strokeRect(0,0,W,H);});
  const face=new THREE.Mesh(new THREE.PlaneGeometry(1.9,1.33),new THREE.MeshBasicMaterial({map:tx}));face.position.set(0,.8,.212);g.add(face);
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(1.7,.3),new THREE.MeshBasicMaterial({map:signTex('OFERTINHAS DO CAIXA','#ffe14d','#d6402c',680,120,50),side:THREE.DoubleSide}));sg.position.set(0,1.72,.21);g.add(sg);
  g.visible=false;scene.add(g);return g;}
function mkCard(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(.1,.064,.005),toon(0x2f6fd6));ink(b,.004);g.add(b);
  const ch=new THREE.Mesh(new THREE.BoxGeometry(.022,.017,.0065),toon(0xffcf2e));ch.position.set(-.028,.006,0);g.add(ch);
  const st=new THREE.Mesh(new THREE.BoxGeometry(.1,.011,.0066),toon(0x14101a));st.position.set(0,.021,0);g.add(st);g.visible=false;scene.add(g);return g;}
function mkMaq(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(.075,.16,.032),toon(0x2a2f3a));ink(b,.004);g.add(b);
  const sc=new THREE.Mesh(new THREE.PlaneGeometry(.055,.045),new THREE.MeshBasicMaterial({color:0x8ff0ad}));sc.position.set(0,.045,.0165);g.add(sc);
  const kp=new THREE.Mesh(new THREE.PlaneGeometry(.055,.06),new THREE.MeshBasicMaterial({map:ctex(64,64,(c,W,H)=>{c.fillStyle='#3a404c';c.fillRect(0,0,W,H);c.fillStyle='#cfd3da';for(let i=0;i<3;i++)for(let j=0;j<3;j++)c.fillRect(6+i*20,6+j*20,14,14);})}));kp.position.set(0,-.03,.0165);g.add(kp);
  g.visible=false;scene.add(g);return g;}
function mkPhone(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(.07,.14,.01),toon(0x14101a));ink(b,.004);g.add(b);
  const sc=new THREE.Mesh(new THREE.PlaneGeometry(.058,.122),new THREE.MeshBasicMaterial({color:0xb9e8ff}));sc.position.z=.0056;g.add(sc);g.visible=false;scene.add(g);return g;}
const IMP=mkImpulso(),CARD=mkCard(),MAQ=mkMaq(),PHONE=mkPhone();IMP.position.set(.9,0,-1.3);PROPS.push(IMP,CARD,MAQ,PHONE);
const BAGS=[0xe5533d,0xffcf2e,0x3d7fd6,0x2fa86a,0xff8a3d,0x9a5ad6].map(c=>{const b=gSacola(c,1.5);b.visible=false;scene.add(b);PROPS.push(b);return b;});
const PILE=mkPile(9,{layers:3,per:[14,10,6],y0:0,hx:.8,hz:.45,isc:1.35,tilt:1.2});PILE.visible=false;scene.add(PILE);PROPS.push(PILE);
const PAO1=mkPao(2.6);scene.add(PAO1);PAO1.visible=false;PROPS.push(PAO1);
const SAQUINHO=(()=>{const g=new THREE.Group(),b=new THREE.Mesh(new THREE.BoxGeometry(.2,.26,.12),toon(0xc9a06a));ink(b,.006);b.position.y=.13;g.add(b);
  const f=new THREE.Mesh(new THREE.BoxGeometry(.2,.04,.012),toon(0xb08650));f.position.set(0,.27,.04);g.add(f);
  const pao=mkPao(1.6);pao.position.set(0,.3,0);pao.rotation.z=.25;g.add(pao);g.visible=false;scene.add(g);PROPS.push(g);return g;})();
ACTS.phone={dur:Infinity,talkOK:1,f:(t,C)=>Object.assign({},idleF(t,C),{side:0,uR:44,fR:104,uL:-46,fL:-106,lean:2,htilt:-5,lookY:-.55,mouth:'smile'})};
ACTS.mad={dur:Infinity,talkOK:1,f:(t,C)=>Object.assign({},idleF(t,C),{side:0,lean:5,htilt:-5,uL:-34,fL:-70,uR:34,fR:70,mouth:'grit',ba:30,by:4,lid:.42,eo:.95,blush:.05,lookX:0,lookY:0})};
ACTS.offer={dur:Infinity,talkOK:1,f:(t,C)=>Object.assign({},idleF(t,C),{side:0,uR:92,fR:98,lean:3,mouth:'smile'})};
ACTS.offerL={dur:Infinity,talkOK:1,f:(t,C)=>Object.assign({},idleF(t,C),{side:0,uL:-92,fL:-98,lean:3,mouth:'smile'})};

/* ============ S8 — TRUQUE 7: o caixa (cenário "mercado" do Ep.8) ============ */
const QX=[-2.5,-1.0,.5,2.0,3.5,5.0,6.3],QZ3=LZ[3]+.45,QF=-1.05;
const CX1=mkCart({items:14,sc:1.12,col:0x2fa86a,seed:21}),CX2=mkCart({items:12,sc:1.12,col:0x3d7fd6,seed:22}),CX3=mkCart({items:13,sc:1.12,col:0xffcf2e,seed:23});
const qvis=on=>{[EX[6],EX[3]].forEach(c=>show(c,on));[CX2,CX3].forEach(k=>{k.visible=on;});};
async function S8(){
  NARR.clear();NARR.ghost(.5);ST('mercado');IMP.visible=true;
  HUD.set({conta:304.04,cafe:40,truque:[7,'O CAIXA']});
  show(MA);place(MA,-4.35,-.5,Math.PI/2);setAct(MA,'idle');MA.setLook({apron:0xd6402c});
  [[EX[2],CX1,10,0],[EX[6],CX2,8,1],[EX[3],CX3,9,2]].forEach(([C,k,n,i])=>{show(C);place(C,QX[i],QZ3,QF);cartWith(C,k);cartAdd(k,n,{seed:i+3});setAct(C,'idle');});
  show(DU);place(DU,QX[3],QZ3,QF);cartWith(DU,CTD);cartTo(CTD,26,5);setAct(DU,'idle');DU.S.look=null;
  cut({at:[VV?-.3:.4,1.2,-.4],d:7.4,az:6,el:7,fov:44,dv:VV?7.4:10});
  MK.beltRun[3]=true;MK.items[3].visible=true;setAct(MA,'press');
  const r38=nar('R38');for(let i=0;i<4;i++){await W(.38);sfx('bip',.8);}MK.beltRun[3]=false;MK.items[3].visible=false;setAct(MA,'idle');await r38;
  /* "…olhando para… bala." */
  const r39=nar('R39');
  qvis(false);closeOn(DU,{h:1.4,d:2.6,az:-14,el:3,fov:34,dv:3.2});DU.S.look='cam';
  await W(2.7);
  faceTo(DU,IMP.position.x,IMP.position.z);DU.S.look=[IMP.position.x,IMP.position.z];
  cut({at:[.9,.95,-1.3],d:3.2,az:-22,el:3,fov:38,dv:4.4});
  await W(.3);NARR.tag('BALAS, PILHAS, CHAVEIROS',{P:[1.0,1.95,-1.0],dur:1.8});
  await r39;
  /* "Ninguém veio para mais de uma coisa." */
  if(!SH){qvis(true);
  const r40=nar('R40');
  cut({at:[.2,1.1,.05],d:6.2,az:10,el:8,fov:44,dv:8.5});
  await W(.55);NARR.tag('SÓ PRA LEITE',{C:EX[2],head:true,dur:1.3});
  await W(.8);NARR.tag('SÓ PRA ALHO',{C:EX[6],head:true,dur:1.3});
  await W(.8);NARR.tag('SÓ PRA PILHA',{C:EX[3],head:true,dur:1.3});
  await W(.8);NARR.tag('SÓ O PÃO',{C:DU,head:true,dur:1.4});
  await r40;}
  /* "Chiclete. Pilha. Um chaveiro de abacaxi." */
  qvis(false);CTD.visible=false;cartFree(CTD);place(DU,-.45,-.5,0);faceTo(DU,IMP.position.x,IMP.position.z);DU.S.look=[IMP.position.x,IMP.position.z];
  const r41=nar('R41');
  cut({at:[.95,.9,-1.3],d:3.0,az:-6,el:3,fov:40,dv:4});
  await W(.25);NARR.tag('CHICLETE',{P:[1.1,1.35,-1.05],dur:1.2});HUD.contaTo(307.54,.3);
  await W(.95);NARR.tag('PILHA',{P:[1.1,.92,-1.05],dur:1.2});HUD.contaTo(326.44,.3);
  await W(.95);NARR.tag('CHAVEIRO DE ABACAXI',{P:[1.1,.5,-1.05],dur:1.4});HUD.contaTo(376.34,.3);
  await r41;
  /* o total */
  qvis(false);[EX[2]].forEach(c=>show(c,false));CX1.visible=false;
  NARR.ghost(.3);
  show(DU);place(DU,-2.95,.05,-1.15);cartFree(CTD);cartAt(CTD,-2.2,1.05,-.5);setAct(DU,'idle');DU.S.look=MA;
  place(MA,-3.75,-.45,Math.PI/2);faceTo(MA,DU.S.x,DU.S.z);
  closeOn(MA,{at:VV?[-3.4,1.45,-.2]:MA,h:1.5,d:2.7,az:-26,el:3,fov:34,dv:3.6,free:true});
  const m3=say(MA,'M03');await W(.8);NARR.price({int:412,cents:',90',x:PRX,y:PRY,dur:3.6});HUD.contaTo(412.9,.8);sfx('cash',.8);await m3;
  closeOn(DU,{h:1.2,d:2.3,az:14,el:3,fov:32,dv:2.8,free:true});DU.S.look='cam';setAct(DU,'shrug');
  const d15=say(DU,'D15');HUD.pao('no');await d15;
  /* "…o cartão da sua mãe aprovou." */
  setAct(DU,'offer');setAct(MA,'offerL');holdIn(CARD,DU,0,{oy:.0});holdIn(MAQ,MA,1,{oy:.0});DU.hd.t=-1.2;MA.hd.t=1.3;DU.S.look=null;MA.S.look=DU;
  const r42=nar('R42');
  cut({at:[-3.35,1.05,-.2],d:2.5,az:-4,el:4,fov:36,dv:3.2});
  await W(.9);NARR.tag('CARTÃO DA MÃE',{P:[-3.3,1.45,-.1],dur:1.6});
  await W(.9);sfx('bip',1);NARR.stamp('APROVADO',{col:'#1f9d4d',rot:-9,y:40});sfx('cash',.9);
  await r42;
  holdOut(MAQ);MAQ.visible=false;setAct(MA,'idle');setAct(DU,'idle');
  if(!SH){HUD.fato('CARTÃO DÓI MENOS','Pagar no cartão costuma doer menos que dinheiro, e a gente tende a gastar mais.');
  const r42b=nar('R42b');
  closeOn(DU,{h:1.2,d:2.3,az:14,el:3,fov:32,dv:2.8,free:true});DU.S.look='cam';
  await r42b;HUD.fatoOff();}
  holdOut(CARD);CARD.visible=false;
}

/* ============ S9 — O CELULAR DA MÃE (rua) ============ */
async function S9(){
  NARR.clear();NARR.ghost(.6);ST('rua');
  HUD.set({conta:412.9,cafe:40});
  show(NE);place(NE,0,0,.2);setAct(NE,'phone');NE.S.look=null;
  holdIn(MUG,NE,0,{oy:.03,ox:.02});MUG.visible=true;holdIn(PHONE,NE,1,{oy:.02});
  cut({at:[0,1.0,0],d:4.4,az:0,el:5,fov:38,dv:5.6});
  NARR.head('EM CASA',Object.assign({sub:'ENQUANTO ISSO',col:'cream',dur:2.4},HDP));
  if(SH){await W(1.7);sfx('buzz',.8);LIFE.punch(.08);go({at:NE,h:1.3,d:2.4,az:10,el:3,fov:32,k:[8,6],dv:3});await W(.6);}
  else{const r43=nar('R43');await W(1.7);sfx('buzz',.8);LIFE.punch(.08);
  go({at:NE,h:1.3,d:2.4,az:10,el:3,fov:32,k:[8,6],dv:3});
  await r43;}
  NARR.bub=false;const e1=nar('E01');NARR.notif({app:'BANCO · COMPRA APROVADA',body:'R$ 412,90 · HIPER ECONOMIZA',dur:4.8,y:'13%'});await e1;NARR.bub=true;
  closeOn(NE,{h:1.4,d:2.0,az:8,el:3,fov:30,dv:2.6});setAct(NE,'scare');
  const n4=say(NE,'N04');await W(.3);spit(NE,26,1);window.shake=Math.max(window.shake||0,3);LIFE.punch(.2);await n4;
  setAct(NE,'mad');
  const r44=nar('R44');HUD.cafeTo(23,1.6);bumpEl($('cafe'));
  cut({at:NE,h:1.3,d:2.6,az:-8,el:3,fov:34,dv:3.2});
  await W(1.9);NARR.tag('PACIÊNCIA: 0%',{C:NE,head:true,dur:2.2});
  await r44;
}

/* ============ S10 — A VIRADA: sem pão, Seu Zé, a mãe também cai ============ */
const stageRua=()=>{show(NE);place(NE,-.9,0,.95);show(DU);place(DU,.9,.2,-.95);setAct(NE,'mad');setAct(DU,'idle');NE.S.look=DU;DU.S.look=NE;};
async function S10(){
  NARR.clear();NARR.ghost(.6);ST('rua');
  HUD.set({conta:412.9,cafe:23});
  show(NE);place(NE,-.9,0,.95);setAct(NE,'mad');NE.S.look='cam';
  show(DU);place(DU,SH?5.3:8.5,SH?-1.4:-2.4,-1.0);setAct(DU,'bags');DU.S.look=null;
  BAGS.forEach((b,i)=>holdIn(b,DU,i%2,{ox:[-.12,.12,-.05,.05,.0,.0][i],oy:-.18-.05*(i>>1),oz:[-.02,.02,.04,-.04,.0,.07][i]}));
  cut({at:[2.4,1.0,-.8],d:6.4,az:-4,el:5,fov:40,dv:8});
  const w=route(DU,[[1.05,.15]],SH?1.25:1.1);
  await w;faceTo(DU,NE.S.x,NE.S.z);faceTo(NE,DU.S.x,DU.S.z);NE.S.look=DU;
  closeOn(DU,{h:1.2,d:2.6,az:-14,el:3,fov:34,dv:3.2});DU.S.look='cam';
  await say(DU,'D16');
  closeOn(NE,{h:1.35,d:2.3,az:12,el:3,fov:32,dv:2.8});LIFE.punch(.12);NE.S.look='cam';
  await say(NE,'N05');
  closeOn(DU,{h:1.2,d:2.4,az:-12,el:3,fov:32,dv:3});
  const d17=say(DU,'D17');await W(.4);setAct(DU,'shrug');await d17;
  /* tem de tudo, menos o pão */
  BAGS.forEach(b=>{holdOut(b);b.visible=false;});PILE.position.set(.2,0,1.5);PILE.visible=true;PILE.scale.setScalar(.01);sfx('thud',.8);window.shake=Math.max(window.shake||0,1.5);
  anim(.45,u=>PILE.scale.setScalar(.01+1.24*Math.min(1,EZ(u)*1.08)));
  HUD.pao('no');
  const r45=nar('R45');
  cut({at:[.2,.7,.9],d:3.8,az:8,el:12,fov:40,dv:4.3});
  await W(.9);NARR.sign({title:'LISTA DA MÃE',label:'SÓ O PÃO',ok:false,note:'FALTOU 1 ITEM',y:'13%',dur:3});
  await r45;
}
async function S10b(){
  NARR.clear();NARR.ghost(.5);ST('mercado10');
  HUD.set({conta:412.9,cafe:23});
  const B=M10.BK,bl=M10.pt.balanca;
  show(ZE);place(ZE,bl[0]-1.05,B.z-.95,0);setAct(ZE,'idle');ZE.S.look='cam';
  PAO1.position.set(bl[0],bl[1]+.06,bl[2]);PAO1.visible=true;
  cut({at:[bl[0]-.55,1.2,B.z-.4],d:3.6,az:6,el:5,fov:38,dv:4.8});
  const z1=say(ZE,'Z01');await W(.3);setAct(ZE,'wave');await z1;setAct(ZE,'idle');
  const r46=nar('R46');
  go({at:[bl[0],1.2,bl[2]],d:2.2,az:10,el:10,fov:32,k:[5,5],dv:3.2});
  NARR.spot({P:[bl[0],bl[1]+.08,bl[2]],r:14,dur:3.2});
  await W(.9);NARR.tag('ESPEROU',{P:[bl[0],bl[1]+.45,bl[2]],dur:2.2});
  await r46;NARR.spot(false);
}
async function S10c(){
  NARR.clear();NARR.ghost(.5);ST('rua');
  HUD.set({conta:412.9,cafe:23});
  stageRua();PILE.position.set(.2,0,1.55);PILE.scale.setScalar(1.25);PILE.visible=true;
  cut({at:[0,1.0,.3],d:4.6,az:0,el:7,fov:38,dv:5.8});
  setAct(NE,'point');
  const n6=say(NE,'N06');await W(.9);LIFE.punch(.1);await n6;
  const r47=nar('R47');
  setAct(NE,'walk',{to:[9,-3.5],speed:2.0});faceTo(NE,9,-3.5);
  go({at:[2.4,1.0,-.6],d:6.2,az:-6,el:5,fov:40,k:[4,5],dv:8});
  await W(.7);NARR.stamp('DE NOVO?',{col:'#d6342c',rot:-7,y:34,size:.8});
  await r47;
  /* depois: a mãe volta empurrando o CARRINHO do mercado */
  NARR.ghost(.7);NARR.head('1 HORA DEPOIS',Object.assign({col:'cream',dur:2.2},HDP));
  PILE.visible=false;
  place(NE,8.8,-3.0,-1.0);setAct(NE,'walk');cartWith(NE,CTN,.78,0);cartTo(CTN,30,9);
  place(DU,.2,.4,-1.0);setAct(DU,'idle');DU.S.look=NE;
  cut({at:[2.7,1.0,-.4],d:6.2,az:-4,el:5,fov:40,dv:8});
  const wk=route(NE,[[1.6,.1]],1.4);await wk;cartFree(CTN);cartAt(CTN,1.0,.9,-.4);faceTo(NE,DU.S.x,DU.S.z);setAct(NE,'idle');faceTo(DU,NE.S.x,NE.S.z);
  closeOn(DU,{h:1.3,d:2.4,az:-12,el:3,fov:32,dv:3});DU.S.look='cam';
  await say(DU,'D18');
  closeOn(NE,{h:1.35,d:2.3,az:12,el:3,fov:32,dv:2.8});NE.S.look=null;setAct(NE,'shrug');
  await say(NE,'N07');
  const r48=nar('R48');
  cut({at:[.6,1.0,.4],d:5.2,az:6,el:6,fov:38,dv:7});
  await W(.5);NARR.stamp('DE FAMÍLIA',{col:'#d6342c',rot:-8,y:36,size:.85});
  await r48;
}
async function S10d(){
  NARR.clear();NARR.ghost(.5);ST('mercado10');
  HUD.set({conta:412.9,cafe:23});
  const B=M10.BK,bl=M10.pt.balanca;
  show(ZE);place(ZE,bl[0]-1.05,B.z-.95,0);setAct(ZE,'idle');ZE.S.look='cam';
  PAO1.visible=false;
  SAQUINHO.position.set(bl[0],bl[1]+.07,bl[2]);SAQUINHO.visible=true;
  cut({at:[bl[0]-.55,1.2,B.z-.4],d:3.6,az:6,el:5,fov:38,dv:4.8});
  const z2=say(ZE,'Z02');await W(.3);setAct(ZE,'wave');await z2;setAct(ZE,'idle');
  const r49=nar('R49');
  go({at:[bl[0],1.2,bl[2]],d:2.4,az:10,el:8,fov:32,k:[5,5],dv:3.4});
  await W(.5);NARR.price({int:5,cents:',00',x:PRX,y:PRY,dur:3.4});
  await r49;
}

/* ============ S11 — TRADUTOR DE MERCADO (cartão final) ============ */
async function S11(){
  NARR.clear();
  const B=M10.BK,bl=M10.pt.balanca;
  cut({at:[bl[0]-.1,1.25,B.z-.4],d:3.2,az:6,el:5,fov:38,dv:4.6});
  $('end').classList.remove('cta');
  const r50=nar(SH?'R50':'R50L');await W(.35);endCard(true);if(!VV)HUD.off();   /* 16:9: o HUD (conta/café/pão/dica) saía desbotado por trás do cartão e encostava no título */
  const li=[...document.querySelectorAll('#end .tr li')];li.forEach(l=>l.classList.remove('show'));
  await r50;
  if(SH){for(let i=0;i<li.length;i++){li[i].classList.add('show');sfx('ding',.7);await W(.52);}await W(.4);}
  else for(let i=0;i<li.length;i++){const r=nar('R'+(51+i));await W(.45);li[i].classList.add('show');sfx('ding',.7);await r;}
  $('end').classList.add('cta');
  await nar('R56',{nocap:true});
  await W(SH?1:1.4);
}

/* =====================================================================================================
   EXTENSÃO DO VÍDEO LONGO (S10e–S10i) — só entra no longo (o Short não usa): a "2ª tentativa" do Dudu,
   com o efeito Gruen e 5 dicas (barriga cheia · lista · cesta · olhar para baixo · teto na fila) + bônus do cartão
   ===================================================================================================== */
ACTS.baixo={dur:Infinity,talkOK:1,f:(t,C)=>Object.assign({},idleF(t,C),{side:0,lean:4,htilt:3,lookY:-.9,lookX:0,mouth:'smile',eo:1.0})};
ACTS.ceu={dur:Infinity,talkOK:1,f:(t,C)=>Object.assign({},idleF(t,C),{side:0,lean:-3,htilt:-4,lookY:.85,lookX:0,mouth:'smile',eo:1.08})};
/* cesta de mão vermelha: a origem é o topo da alça (fica na mão; o corpo da cesta pende para baixo) */
const CESTA=(()=>{const g=new THREE.Group(),mt=toon(0xe5533d);
  const bx=(w,h,d,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mt);ink(m,.005);m.position.set(x,y,z);g.add(m);};
  bx(.34,.018,.22,0,-.33,0);bx(.34,.2,.016,0,-.22,.11);bx(.34,.2,.016,0,-.22,-.11);bx(.016,.2,.22,.17,-.22,0);bx(.016,.2,.22,-.17,-.22,0);
  const h=new THREE.Mesh(new THREE.TorusGeometry(.12,.011,6,18,Math.PI),toon(0x2a2f3a));h.position.y=-.12;g.add(h);
  g.visible=false;scene.add(g);PROPS.push(g);return g;})();
/* ponta de gôndola com "PROMOÇÃO!" (nem sempre é promoção) */
const PONTA=(()=>{const g=new THREE.Group();
  const base=new THREE.Mesh(new THREE.BoxGeometry(1.5,.5,.9),toon(0x3d7fd6));ink(base,.01);base.position.y=.25;g.add(base);
  const cc=[0xffcf2e,0xe5533d,0x2fa86a,0xff6f91];
  for(let L=0;L<3;L++)for(let k=0;k<4-L;k++){const m=new THREE.Mesh(new THREE.BoxGeometry(.3,.22,.5),toon(cc[(k+L)%4]));ink(m,.006);m.position.set(-.45+L*.15+k*.3,.61+L*.22,0);g.add(m);}
  const pole=new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,1.4,6),toon(0x444444));pole.position.set(.72,1.2,-.3);g.add(pole);
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.54),new THREE.MeshBasicMaterial({map:signTex('PROMOÇÃO!','#ffe14d','#d6402c',600,216,84),side:THREE.DoubleSide}));sg.position.set(.2,1.95,-.3);g.add(sg);
  g.visible=false;scene.add(g);PROPS.push(g);return g;})();
/* chaveiro de abacaxi (o mesmo da prateleira do caixa) */
const ABX=(()=>{const g=new THREE.Group();
  const b=new THREE.Mesh(new THREE.SphereGeometry(.045,12,10),toon(0xffcf2e));b.scale.set(.85,1.25,.85);b.position.y=-.07;ink(b,.004);g.add(b);
  for(let i=0;i<5;i++){const l=new THREE.Mesh(new THREE.ConeGeometry(.014,.07,5),toon(0x2fa86a));const a=i/5*6.28;l.position.set(Math.cos(a)*.017,.0,Math.sin(a)*.017);l.rotation.z=-Math.cos(a)*.4;l.rotation.x=Math.sin(a)*.4;g.add(l);}
  const r=new THREE.Mesh(new THREE.TorusGeometry(.02,.004,6,12),toon(0x8a8f9a));r.position.y=.055;g.add(r);
  g.scale.setScalar(3.0);g.visible=false;scene.add(g);PROPS.push(g);return g;})();

/* ============ S10e — DIA SEGUINTE (em casa): "aprendeu a lição. Mais ou menos." ============ */
async function S10e(){
  NARR.clear();NARR.ghost(.7);ST('rua');
  HUD.set({conta:0,cafe:80});
  show(NE);show(DU);place(NE,-.9,0,.95);place(DU,.9,.2,-.95);
  setAct(NE,'sip');setAct(DU,'idle');NE.S.look=DU;DU.S.look=NE;
  holdIn(MUG,NE,0,{oy:.03,ox:.02});MUG.visible=true;
  cut({at:[0,1.0,0],d:3.9,az:0,el:5,fov:38,push:.02,dv:5.2});
  const r57=nar('R57');
  await W(.4);NARR.stamp('LIÇÃO APRENDIDA',{col:'#1f9d4d',rot:-6,y:34,size:.8});sfx('ding',.6);
  await W(1.7);LIFE.gesture(DU,'shrug',.9);NARR.stamp('MAIS OU MENOS',{col:'#d6342c',rot:6,y:50,size:.72});
  await W(1.3);NARR.head('DIA SEGUINTE',Object.assign({sub:'2ª TENTATIVA',col:'cream',dur:2.6},HDP));LIFE.gesture(NE,'point',.9);
  await r57;
  go({at:NE,h:1.3,d:2.7,az:16,el:4,fov:34,k:[12,7.5],dv:3.2});
  const n11=say(NE,'N11');await W(2.9);LIFE.gesture(NE,'point',.9);await n11;
  closeOn(DU,{h:1.35,d:2.2,az:-12,el:3,fov:32,dv:2.8});DU.S.look='cam';
  const d19=say(DU,'D19');
  await W(.1);NARR.tag('LISTA',{C:DU,head:true,dur:.9});
  await W(.95);NARR.tag('BARRIGA CHEIA',{C:DU,head:true,dur:.9});LIFE.gesture(DU,'chest',.8);
  await W(.95);NARR.tag('CESTA',{C:DU,head:true,dur:.9});
  await d19;
  holdOut(MUG);
}

/* ============ S10f — A 2ª TENTATIVA: efeito Gruen + dicas 1, 2 e 3 ============ */
async function S10f(){
  NARR.clear();NARR.ghost(.5);ST('mercado10');
  HUD.set({conta:0,cafe:80});
  const B=M10.BK,C0=M10.pt.choco;
  show(DU);place(DU,0,11.3,Math.PI);setAct(DU,'idle');DU.S.look=null;holdIn(CESTA,DU,0,{oy:.02});
  cut({at:[-.3,1.2,10.2],d:4,az:168,el:5,fov:40,dv:5});
  anim(.7,u=>M10.doorK=EZ(u));M10.music=true;
  const r58=nar('R58');
  await route(DU,[[0,8.8]],1.3);
  cut({at:[0,1.5,3],d:11,az:0,el:5,fov:42,dv:13});
  setAct(DU,'walk',{to:[0,1.6],speed:1.15});
  NARR.spot({P:[B.x,2.3,-12.6],r:15,dur:2.2});
  await r58;
  /* efeito Gruen */
  const r59=nar('R59');
  go({at:DU,h:1.25,d:3.4,az:-24,el:7,fov:38,k:[5,5],dv:4.4});
  await W(2.3);HUD.fato('EFEITO GRUEN','O ambiente te confunde de leve e você esquece o que veio buscar.');
  await W(1.0);setAct(DU,'dreamy');
  for(let i=0;i<3;i++){await W(.4);NARR.tag('?',{C:DU,head:true,dy:-.05*i,dur:.8});}
  await W(.5);NARR.sign({title:'O QUE EU VIM FAZER?',label:'???',ok:false,y:VV?'27%':'13%',dur:1.6});
  await r59;HUD.fatoOff();
  /* dica 1: barriga cheia */
  setAct(DU,'idle');HUD.dica(1,'BARRIGA CHEIA');
  const r60=nar('R60');
  closeOn(DU,{h:1.35,d:2.3,az:-14,el:3,fov:32,dv:2.8});DU.S.look='cam';
  await W(1.3);LIFE.gesture(DU,'chest',.9);NARR.tag('FOME: 0%',{C:DU,head:true,dur:1.8});sfx('ding',.6);
  await W(1.9);
  M10.music=false;cut({at:[B.x,1.4,B.z],d:6.5,az:8,el:5,fov:40,dv:8});
  NARR.spot({P:[B.x,1.6,B.z],r:22,dur:1.9});NARR.tag('CHEIRINHO DE PÃO',{P:[B.x,2.5,B.z],dur:1.7});
  await W(2.3);NARR.spot(false);
  show(EX[2]);place(EX[2],.5,-5.5,0);cartWith(EX[2],CX1);cartAdd(CX1,10,{seed:9});setAct(EX[2],'walk',{to:[.5,4],speed:1.1});
  cut({at:[.2,1.1,-1.2],d:5.4,az:8,el:8,fov:40,dv:7});
  await W(.5);NARR.tag('COM FOME',{C:EX[2],head:true,dur:2});
  await r60;
  show(EX[2],false);cartFree(CX1);CX1.visible=false;
  /* dica 2: lista */
  HUD.dica(2,'LISTA');
  const r61=nar('R61');
  place(DU,0,C0[1]+3.2,Math.PI);setAct(DU,'idle');holdIn(CESTA,DU,0,{oy:.02});
  closeOn(DU,{h:1.35,d:2.3,az:-14,el:3,fov:32,dv:2.8});DU.S.look='cam';
  NARR.sign({title:'LISTA DO DUDU',label:'SÓ O PÃO',ok:true,note:'O RESTO NÃO ENTRA',y:VV?'27%':'13%',dur:3.2});
  await W(2.6);
  setAct(DU,'walk',{to:[0,C0[1]-2.4],speed:1.5});
  cut({at:[.8,1.2,C0[1]],d:5.2,az:-35,el:6,fov:38,dv:6.4});
  NARR.tag('CHOCOLATE',{P:[C0[0],1.5,C0[1]],dur:1.5});await W(.4);NARR.stamp('FORA DA LISTA',{col:'#d6342c',rot:-8,y:58,size:.7});
  await r61;
  /* dica 3: cesta, não carrinho */
  NARR.clear();
  HUD.dica(3,'CESTA, NÃO CARRINHO');
  const r62=nar('R62');
  place(DU,-.2,-1.2,Math.PI);setAct(DU,'idle');holdIn(CESTA,DU,0,{oy:.02});
  closeOn(DU,{h:1.1,d:2.6,az:-20,el:4,fov:34,dv:3.2});DU.S.look='cam';
  await W(1.3);NARR.tag('CESTA',{C:DU,head:true,dur:1.4});
  await W(1.9);setAct(DU,'bags');NARR.tag('PESA!',{C:DU,head:true,dur:1.2});
  await W(1.2);setAct(DU,'idle');
  cartAt(CTD,-.6,-3.4,Math.PI*.9);cartTo(CTD,22,5);
  cut({at:[-.5,.7,-3.4],d:3.8,az:150,el:10,fov:38,dv:4.8});NARR.tag('CABE TUDO',{P:[-.5,1.4,-3.4],dur:1.6});
  await r62;
}

/* ============ S10g — NA PADARIA: "Leva mais um?" — "Só o pão." ============ */
async function S10g(){
  NARR.clear();NARR.ghost(.5);ST('mercado10');
  const B=M10.BK,bl=M10.pt.balanca;
  show(ZE);place(ZE,bl[0]-1.05,B.z-.95,0);setAct(ZE,'idle');ZE.S.look='cam';
  PAO1.position.set(bl[0],bl[1]+.06,bl[2]);PAO1.visible=true;
  show(DU);place(DU,bl[0]-.3,B.z+4.2,Math.PI);setAct(DU,'idle');holdIn(CESTA,DU,0,{oy:.02});
  cut({at:[bl[0]-.5,1.2,B.z+.6],d:5.2,az:8,el:5,fov:38,dv:6.2});
  await route(DU,[[bl[0]-.3,B.z+1.5]],2.4);faceTo(DU,bl[0]-.6,B.z);setAct(DU,'idle');DU.S.look=ZE;
  const z3=say(ZE,'Z03');await W(.3);setAct(ZE,'wave');await z3;setAct(ZE,'idle');
  closeOn(DU,{h:1.35,d:2.2,az:-8,el:3,fov:32,dv:2.8});DU.S.look='cam';
  await say(DU,'D23');
  const r72=nar('R72');
  PAO1.visible=false;holdIn(PAO1,DU,1,{oy:.04});HUD.pao('ok');sfx('ding',.8);NARR.tag('PÃO NA MÃO',{C:DU,head:true,dur:1.8});
  await r72;
  const d24=say(DU,'D24');LIFE.gesture(DU,'chest',.8);NARR.tag('2 MINUTOS',{C:DU,head:true,dur:1.7});NARR.stamp('11 MIN → 2 MIN',{col:'#1f9d4d',rot:-5,x:VV?50:24,y:VV?58:46,size:VV?.5:.5});await d24;
}

/* ============ S10h — A VOLTA: ele passa pelos truques (montagem) + dica 4 ============ */
async function S10h(){
  NARR.clear();NARR.ghost(.4);ST('mercado10');
  const T=M10.pt.provinha,O=M10.pt.oferta,L=M10.pt.limite,E=M10.pt.estante;
  const arm=()=>{holdIn(CESTA,DU,0,{oy:.02});holdIn(PAO1,DU,1,{oy:.04});};
  /* provinha grátis: recusada */
  show(DU);place(DU,T[0]+.95,T[1]+2.8,Math.PI);setAct(DU,'idle');arm();
  show(VE);place(VE,T[0]-.85,T[1],Math.PI/2);setAct(VE,'idle');VE.S.look=null;
  cut({at:[T[0],1.15,T[1]+.5],d:4.2,az:12,el:6,fov:38,dv:5.4});
  route(DU,[[T[0]+.95,T[1]+.8]],1.1);VE.S.look=DU;
  const v1=say(VE,'V01');await W(.4);LIFE.gesture(VE,'explain',.9);await v1;
  faceTo(DU,T[0],T[1]);setAct(DU,'idle');
  closeOn(DU,{h:1.35,d:2.2,az:-18,el:3,fov:32,dv:2.8});DU.S.look='cam';
  const d20=say(DU,'D20');LIFE.gesture(DU,'palms',.8);await d20;
  const r63=nar('R63');
  cut({at:[T[0],1.15,T[1]+.5],d:4.2,az:12,el:6,fov:38,dv:5.4});
  await W(.5);NARR.stamp('RECUSADA',{col:'#d6342c',rot:-8,y:44,size:.8});
  await r63;
  /* ponta de gôndola: parece promoção */
  NARR.clear();show(VE,false);
  PONTA.position.set(1.7,0,4.4);PONTA.visible=true;
  place(DU,-.5,7.2,Math.PI);setAct(DU,'walk',{to:[-.5,2.0],speed:1.45});arm();
  const r64=nar('R64');
  cut({at:[1.1,1.25,4.4],d:3.7,az:-28,el:6,fov:40,dv:4.6});
  await W(.4);NARR.tag('PROMOÇÃO?',{P:[1.9,2.45,4.1],dur:1.3});
  await W(1.0);NARR.tag('ANTES R$ 9,90 · AGORA R$ 9,90',{P:[1.8,1.35,4.1],dur:1.7});
  await r64;
  /* oferta: ele olhou, respirou, passou reto */
  NARR.clear();PONTA.visible=false;
  place(DU,.1,O[1]-1.6,0);setAct(DU,'walk',{to:[.1,O[1]+.9],speed:1.0});arm();
  const r65=nar('R65');
  cut({at:[O[0]-.4,1.4,O[1]+.5],d:4.4,az:-62,el:5,fov:40,dv:5.4});
  await W(.5);NARR.tag('OFERTA!',{P:[O[0]+.05,2.4,O[1]-.5],dur:1.3});
  await W(1.0);faceTo(DU,O[0],O[1]);setAct(DU,'idle');DU.S.look=[O[0],O[1]];
  await W(.7);LIFE.gesture(DU,'chest',.9);
  await W(.7);DU.S.look=null;setAct(DU,'walk',{to:[.1,O[1]+4.2],speed:1.7});NARR.tag('PASSOU RETO',{C:DU,head:true,dur:1.3});
  await r65;
  /* limite: levou um */
  NARR.clear();
  place(DU,-.7,L[1]+1.8,Math.PI);setAct(DU,'idle');arm();
  const r66=nar('R66');
  cut({at:[L[0]+.5,1.5,L[1]],d:4.4,az:20,el:2,fov:38,dv:5.4});
  await W(.3);NARR.tag('MÁXIMO 3',{P:[L[0]+.8,2.5,L[1]-.5],dur:1.4});
  await W(1.3);closeOn(DU,{h:1.35,d:2.4,az:12,el:3,fov:32,dv:3});DU.S.look='cam';NARR.tag('LEVOU: 1',{C:DU,head:true,dur:1.5});
  await r66;
  /* dica 4: olhe para baixo */
  NARR.clear();HUD.dica(4,'OLHE PARA BAIXO');
  place(DU,-1.5,E.z+.3,Math.PI);faceTo(DU,E.x,E.z);setAct(DU,'idle');arm();
  const r67=nar('R67');
  cut({at:[E.x+.6,1.2,E.z],d:4.4,az:30,el:6,fov:38,dv:5.2});
  await W(.5);NARR.tag('R$ 18,90',{P:[E.x+.3,1.82,E.z+.8],dur:1.5});
  await W(1.7);setAct(DU,'baixo');cut({at:[E.x+.2,.35,E.z],d:2.6,az:30,el:10,fov:36,dv:3.2});NARR.tag('R$ 6,90',{P:[E.x+.4,.2,E.z],dur:2.1});
  await r67;
}

/* ============ S10i — NO CAIXA: olhe para o teto, bônus do cartão, "Cinco reais" e o chaveiro de abacaxi ============ */
async function S10i(){
  NARR.clear();NARR.ghost(.5);ST('mercado');IMP.visible=true;
  show(MA);place(MA,-4.35,-.5,Math.PI/2);setAct(MA,'idle');MA.setLook({apron:0xd6402c});
  show(DU);place(DU,-.45,-.5,0);faceTo(DU,IMP.position.x,IMP.position.z);setAct(DU,'idle');DU.S.look=[IMP.position.x,IMP.position.z];
  holdIn(CESTA,DU,0,{oy:.02});holdIn(PAO1,DU,1,{oy:.04});
  HUD.dica(5,'NA FILA: OLHE PRO TETO');
  const r68=nar('R68');
  cut({at:[.95,.9,-1.3],d:3.0,az:-6,el:3,fov:40,dv:4});
  await W(.6);setAct(DU,'ceu');DU.S.look=null;
  closeOn(DU,{h:1.45,d:2.2,az:-20,el:-6,fov:32,dv:2.8});NARR.tag('TETO',{C:DU,head:true,dur:1.6});
  await W(2.4);
  cut({at:[.95,.9,-1.3],d:3.0,az:-6,el:3,fov:40,dv:4});
  NARR.tag('NÃO OLHE!',{P:[1.0,1.95,-1.0],dur:1.5});
  await r68;
  /* bônus: o cartão da sua mãe tem limite */
  NARR.clear();HUD.dica('BÔNUS','O CARTÃO TEM LIMITE','');
  show(DU);place(DU,-2.95,.05,-1.15);setAct(DU,'offer');DU.S.look=null;
  holdOut(CESTA);CESTA.position.set(-2.5,.33,.5);CESTA.visible=true;holdOut(PAO1);PAO1.position.set(-3.3,1.07,-.55);PAO1.visible=true;
  place(MA,-3.75,-.45,Math.PI/2);faceTo(MA,DU.S.x,DU.S.z);setAct(MA,'idle');MA.S.look=DU;
  holdIn(CARD,DU,1,{oy:.0});DU.hd.t=-1.2;
  const r71=nar('R71');
  cut({at:[-3.35,1.05,-.2],d:2.5,az:-4,el:4,fov:36,dv:3.2});
  await W(.8);NARR.tag('LIMITE: ELA SABE',{P:[-3.3,1.5,-.1],dur:2});
  await r71;
  /* "Cinco reais." */
  setAct(MA,'offerL');holdIn(MAQ,MA,1,{oy:.0});MA.hd.t=1.3;
  const m4=say(MA,'M04');await W(.2);NARR.price({int:5,cents:',00',x:PRX,y:PRY,dur:3});HUD.contaTo(5,.5);sfx('bip',1);sfx('cash',.8);await m4;
  NARR.stamp('APROVADO',{col:'#1f9d4d',rot:-9,y:40});
  holdOut(MAQ);MAQ.visible=false;holdOut(CARD);CARD.visible=false;setAct(MA,'idle');setAct(DU,'idle');
  /* a mãe liga */
  NARR.bub=false;const n10=nar('n10');NARR.notif({app:'MÃE · CHAMADA',body:'Cinco reais?! Você tá doente?',dur:3.6,y:'13%'});
  closeOn(DU,{h:1.3,d:2.3,az:-10,el:3,fov:32,dv:2.8});DU.S.look='cam';
  await n10;NARR.bub=true;
  const d21=say(DU,'D21');LIFE.gesture(DU,'chest',.8);await d21;
  /* o chaveiro de abacaxi */
  const r69=nar('R69');
  await W(.9);setAct(DU,'offer');holdIn(ABX,DU,1,{oy:.0});ABX.visible=true;sfx('pop',.8);
  await W(1.0);const hp=new THREE.Vector3();DU.ARM[1].hand.getWorldPosition(hp);
  cut({at:[hp.x,hp.y-.11,hp.z],d:1.25,az:-10,el:2,fov:30,dv:1.6});
  NARR.tag('R$ 49,90',{P:[hp.x,hp.y+.3,hp.z],dur:1.9});HUD.contaTo(54.9,.4);
  await r69;
  /* 2ª compra aprovada → a mãe liga de novo */
  NARR.bub=false;const e2=nar('E02');NARR.notif({app:'BANCO · COMPRA APROVADA',body:'R$ 49,90 · HIPER ECONOMIZA',dur:3.9,y:'13%'});await e2;
  const n12=nar('n12');NARR.notif({app:'MÃE · CHAMADA',body:'Quarenta e nove reais?! Num chaveiro?!',dur:3.9,y:'13%'});await n12;NARR.bub=true;
  setAct(DU,'shrug');closeOn(DU,{h:1.3,d:2.3,az:-10,el:3,fov:32,dv:2.8});DU.S.look='cam';
  await say(DU,'D22');
}
