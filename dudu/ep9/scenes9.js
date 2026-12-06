/* ===== EP.9 — CENAS (cidade organizada: mão direita, baia de moto, lombadas, nuvem de destino) ===== */
const GATEY=1.2;
const GMA=-20,GTA=-40,GVA=30;                       // x dos portões do Marcão, Tales, Vânia
const CZ1=-45.2,CZ2=-85.2;                          // calçada norte da R1 / da R2
const BAY=[7.9,-9.7];                               // baia de moto da pizzaria (asfalto, fora da calçada)
const LW1=R1-1.2,LE1=R1+1.2,LW2=R2-1.2,LE2=R2+1.2;  // faixas: oeste (lado norte) / leste (lado sul)
const raw=o=>shot(Object.assign({},o,{cut:true,set:'cidade'}));
const cam_=(dx,dy,dz)=>()=>[MT.x+(dx||0),(dy===undefined?.9:dy),MT.z+(dz||0)];
/* ---------- A — flash-forward: "todos são azuis" ---------- */
async function sA(){
  stageBase();setDusk(.72);night(true);traffic({});
  motoAt(30,LW1,Math.PI);show(DU);mount();MT.eng=true;
  bagSet(52);hudOn('bag');entSet(2);entStars(5);hudOn('ent');voltSet(3);hudOn('volt');
  cut({at:[27.5,1.3,-44.5],d:10.2,az:45,el:5.5,fov:46});
  await W(T(.8,.45));
  await gps('A01');
  DU.S.look=[25,-46.6];closeOn(DU,{az:30,d:3.0,h:1.25,el:3,rel:true});
  const pa2=say(DU,'A02');await W(.35);DU.S.look=[36,-46.6];await pa2;
  DU.S.look=null;cut({at:[27.5,1.2,-46.2],d:5.8,az:-8,el:5,fov:42});
  await think('A03');
  await W(T(.2,.1));
  await gps('A04');
  closeOn(DU,{az:-20,d:2.6,h:1.25,el:3,rel:true});setAct(DU,'shrug');DU.S.look='cam';
  await say(DU,'A05');window.shake=.6;
  await W(T(.35,.15));
  hudOn('bag',false);hudOn('ent',false);hudOn('volt',false);night(false);
  await rewind('SEXTA','19h02',T(2.3,1.5));
}
/* ---------- B — pizzaria, lombada, etiquetas ---------- */
async function sB(){
  stageBase();setDusk(.25);traffic({});
  motoAt(BAY[0],BAY[1],Math.PI);show(DU);place(DU,10.9,-10.2,Math.PI);show(PZ);place(PZ,13.9,-10.3,-Math.PI/2);
  faceTo(DU,12.4,-12.4);
  [PK.pizza,PK.salad,PK.sorv].forEach((p,i)=>{if(p.parent)p.parent.remove(p);scene.add(p);p.scale.setScalar(1);p.visible=true;p.rotation.set(0,0,0);p.position.set(11.2+i*.85,1.13,-11.0);p.scale.setScalar(1.45);});
  stick(PK.sV,PK.pizza);stick(PK.sM,PK.salad);stick(PK.sT,PK.sorv);
  cut({at:[11.0,1.6,-10.8],d:16,az:-16,el:7,fov:46});
  await W(T(.5,.3));
  const pg=gps('B01','NOVO PEDIDO');setAct(DU,'victory');await pg;setAct(DU,'idle');
  faceTo(PZ,10.8,-8.6);closeOn(PZ,{az:-78,d:2.9,h:1.4,el:14});setAct(PZ,'hold',{hold:'point'});
  const p2=say(PZ,'B02');
  (async()=>{await W(.9);sfx('pop',.7);await W(1.35);sfx('pop',.7);await W(1.4);sfx('pop',.7);})();
  await p2;setAct(PZ,'idle');
  faceCam(DU);closeOn(DU,{az:8,d:2.0,h:1.4,el:20});DU.S.look='cam';setAct(DU,'hold',{hold:'proud'});
  await say(DU,'B03');setAct(DU,'idle');DU.S.look=null;
  // guarda tudo na bag
  hudOn('bag');bagSet(70,true);
  faceTo(DU,BAY[0],BAY[1]);
  cut({at:[9.0,1.0,-10.2],d:5.0,az:22,el:28,fov:42});
  const gB=gps('B04','BAG');
  await W(.4);
  const w1=route(DU,[[9.8,-10.5]],T(1.1,1.5));await w1;faceTo(DU,BAY[0],BAY[1]);MT.lidT=1.25;sfx('pop',.8);await W(.35);pkgIn();stick(PK.sV,PK.pizza);stick(PK.sM,PK.salad);stick(PK.sT,PK.sorv);
  await W(.45);MT.lidT=0;sfx('pop',.8);await gB;
  // sobe na moto e sai da baia pela R. do Sinal (sentido norte, faixa da direita)
  await remountFrom();
  go({at:cam_(0,0.9,0),az:22,el:26,d:6.2,fov:42});
  const pb5=say(DU,'B05');setAct(DU,'ride9');sfx('pat',1);MT.blink=1;await W(.5);
  const r1=rideRoute([[3.9,-9.8],[2.7,-13.2],[2.7,-19.0,9]],{v:9,stop:false,fast:true});
  await W(.9);MT.blink=0;
  await pb5;
  // lombada
  cut({at:[2.7,.55,-22],d:5.2,az:-78,el:5,fov:38});
  const p6=think('B06');
  await r1;
  const r2=rideRoute([[2.7,-25,9],[2.7,-30.5]],{v:9,stop:true,fast:true});
  await W(.65);MT.lidT=.9;window.shake=.9;onomato('TUM!');await W(.22);MT.lidT=0;
  go({at:cam_(0,.9,0),az:-75,el:7,d:6,fov:40});
  await p6;await r2;
  // as etiquetas soltaram
  stageStickers();
  cut({at:[2.7,.95,-30.5],d:4.2,az:-38,el:18,fov:40});
  MT.lidT=1.3;await W(.45);
  closeOn(DU,{az:-34,d:2.5,h:1.15,el:12});DU.S.look=[2.7,-30.5];
  setAct(DU,'hold',{hold:'shock'});
  await say(DU,'B07');setAct(DU,'idle');
  // uni, duni, tê
  cut({at:[2.7,1.05,-30.4],d:2.9,az:-48,el:26,fov:38});
  const p8=think('B08');
  await shuffleStickers(p8);
  MT.lidT=0;await W(.3);
  await W(T(.2,.05));
}
/* depois da lombada as etiquetas ficam soltas em cima do baú */
function stageStickers(){stick(PK.sV,null);stick(PK.sM,null);stick(PK.sT,null);MT.m.updateMatrixWorld(true);
  const pts=[[.0,.45,-.14],[.1,.45,.1],[-.12,.45,.12]];[PK.sV,PK.sM,PK.sT].forEach((s,i)=>{const w=MT.m.userData.bagItems.localToWorld(new THREE.Vector3(pts[i][0],pts[i][1]-.2,pts[i][2]));s.position.copy(w);s.rotation.order='YXZ';s.rotation.set(-Math.PI/2+.3,MT.yaw+i,0);s.visible=true;});}
/* o Dudu escolhe "uni, duni, tê" e cola cada etiqueta no pacote errado (gira para o próximo) */
async function shuffleStickers(pTalk){
  const pk=[PK.pizza,PK.salad,PK.sorv],st=[PK.sV,PK.sM,PK.sT];
  // resultado final: pizza=MARCÃO, salada=TALES, sorvete=VÂNIA (etiqueta certa, conteúdo errado)
  const dest=[PK.sorv,PK.pizza,PK.salad];            // V -> sorvete, M -> pizza, T -> salada
  for(let i=0;i<3;i++){const s=st[i],d=dest[i],p0=s.position.clone();
    sfx('tick',.8);await W(.34);
    sfx('pop',.7);
    await anim(.4,e=>{const tgt=_v3.copy(d.userData.stk);d.localToWorld(tgt);s.position.set(p0.x+(tgt.x-p0.x)*e,p0.y+(tgt.y-p0.y)*e+Math.sin(e*Math.PI)*.18,p0.z+(tgt.z-p0.z)*e);},x=>x);
    stick(s,d);}
  await pTalk;
}
async function remountFrom(){const C=DU;C.S.frozen=true;const x0=C.S.x,z0=C.S.z,y0=C.S.y;const p=motoSeat();faceTo(C,p.x,p.z);
  await anim(.42,e=>{const u=EZ(e);C.root.position.set(x0+(p.x-x0)*u,y0+(p.y-.42-y0)*u+Math.sin(u*Math.PI)*.22,z0+(p.z-z0)*u);},x=>x);mount();}
/* ---------- C — entregas 1 e 2 ---------- */
async function sC(){
  stageBase();setDusk(.3);traffic({});
  hudOn('bag');bagSet(66);hudOn('ent');entSet(0);entStars(0);
  motoAt(2.7,-30.5,Math.PI/2);show(DU);mount();pkgIn();
  stick(PK.sM,PK.pizza);stick(PK.sT,PK.salad);stick(PK.sV,PK.sorv);          // etiqueta certa, conteúdo errado
  // céu: a nuvem escura mostra o destino
  CITY.storm.place(GMA,-47,21);CITY.storm.show(true);
  skyShot([5.5,1.7,-27.5],[GMA-2,19,-50],52);stormPing();
  const gE=gps('C01','ENTREGA 1');
  await W(T(2.0,1.1));
  cut({at:cam_(0,.9,0),az:-72,el:16,d:6.5,fov:40});
  const r=rideRoute([[2.7,-34.5],[2.5,-37.4],[1.0,-39.9],[-1.6,-41.1],[-5.5,-41.2],[-12,-41.8],[-18.4,-42.8]],{v:9.5});
  await W(2.4);
  go({at:cam_(0,.9,0),az:-62,el:17,d:6.4,fov:42});
  await gE;await r;
  // Marcão espera na calçada
  show(MA);place(MA,GMA-.9,CZ1,0);faceTo(MA,GMA+1.8,CZ1+.6);setAct(MA,'idle');
  await dismount(GMA+1.9,CZ1+.1,-Math.PI/2);faceTo(DU,MA.S.x,MA.S.z);
  cut({at:[GMA+.5,1.2,CZ1],d:5.2,az:10,el:13,fov:42});
  await takeOut(PK.pizza,DU,1,.45);
  await giveTo(PK.pizza,DU,MA,.5);faceTo(MA,DU.S.x,DU.S.z);faceTo(DU,MA.S.x,MA.S.z);
  cut({at:[GMA+.6,1.35,CZ1],d:4.0,az:16,el:7,fov:40});MA.S.look=DU;setAct(MA,'hold',{hold:'cheer'});
  await say(MA,'C02');setAct(MA,'idle');entSet(1,true);
  // segue para o Tales (a nuvem vai junto)
  show(TA);place(TA,GTA-.9,CZ1,0);faceTo(TA,GTA+1.8,CZ1+.6);
  await W(.2);
  const gT=gps('C03','ENTREGA 2');
  skyShot([-16,1.7,-39],[GTA-1,19,-50],52);stormTo(GTA,-47,1.4,21);stormPing();
  await W(T(1.5,1.0));
  cut({at:[GMA+1,1.1,CZ1],d:5,az:-20,el:12,fov:44});
  await remountFrom();
  const r2=rideRoute([[-26,-42.2],[-32,-41.6],[-38.2,-42.8]],{v:9.5});
  go({at:cam_(0,.9,0),az:-60,el:17,d:6.5,fov:42});
  await gT;await r2;
  await dismount(GTA+1.9,CZ1+.1,-Math.PI/2);faceTo(DU,TA.S.x,TA.S.z);
  cut({at:[GTA+.5,1.2,CZ1],d:5.2,az:10,el:13,fov:42});
  await takeOut(PK.salad,DU,1,.45);
  await giveTo(PK.salad,DU,TA,.5);faceTo(TA,DU.S.x,DU.S.z);faceTo(DU,TA.S.x,TA.S.z);
  cut({at:[GTA+.6,1.35,CZ1],d:4.0,az:16,el:7,fov:40});TA.S.look=DU;setAct(TA,'hold',{hold:'cheer'});
  await say(TA,'C04');setAct(TA,'idle');
  // nota do app
  entSet(2,true);
  closeOn(DU,{az:10,d:2.8,h:1.35,el:8});DU.S.look='cam';
  const pg=gps('C05','PARABÉNS');rate(5,.6);entStars(5);await pg;
  setAct(DU,'hold',{hold:'proud'});await say(DU,'C06');setAct(DU,'idle');
  await W(T(.25,.1));
}
/* ---------- D — o portão azul (o papelzinho) ---------- */
function onlySorv(){const bi=MT.m.userData.bagItems;[PK.pizza,PK.salad].forEach(p=>{holdOff(p);if(p.parent)p.parent.remove(p);p.visible=false;});holdOff(PK.sorv);if(PK.sorv.parent)PK.sorv.parent.remove(PK.sorv);bi.add(PK.sorv);PK.sorv.position.set(.05,0,0);PK.sorv.scale.setScalar(.9);PK.sorv.rotation.set(0,0,0);PK.sorv.visible=true;}
async function sD(){
  stageBase();setDusk(.55);night(false);traffic({});
  hudOn('bag');bagSet(58);hudOn('ent');entSet(2);entStars(5);
  motoAt(-34,LE1,0);show(DU);mount();onlySorv();stick(PK.sV,PK.sorv);
  // céu: a nuvem escura lá na frente (R2) — o GPS vai levar ele pro lugar errado
  CITY.storm.place(GVA,-92,24);CITY.storm.show(true);
  skyShot([-30,1.7,-35.4],[GVA,22,-92],50);stormPing();
  const gE=gps('D01','ENTREGA 3');
  await W(T(2.3,1.2));
  cut({at:cam_(0,.9,0),az:122,el:13,d:6.0,fov:40});
  const r=rideRoute([[-20,LE1],[0,LE1],[22,LE1],[29.5,LE1]],{v:10.5});
  await W(1.7);go({at:cam_(0,.9,0),az:112,el:13,d:7,fov:42});
  await gE;await r;
  raw({at:[30,1.5,-44],az:0,el:7,d:8.2,fov:52});DU.S.look=[30,-46.6];
  setAct(DU,'idle');await say(DU,'D02');
  // o papelzinho
  closeOn(DU,{az:-30,d:2.4,h:1.25,el:8,rel:true});DU.S.look=null;
  const pT=think('D04');await W(.7);sfx('paper',1);paperShow(true,{l1:1,l2:1});await pT;
  closeOn(DU,{az:-30,d:2.6,h:1.25,el:8,rel:true});setAct(DU,'point');
  await say(DU,'D05');setAct(DU,'idle');
  paperShow(false);raw({at:[30,1.5,-44],az:0,el:7,d:8.2,fov:52});DU.S.look=[24,-46.6];setAct(DU,'shrug');
  await say(DU,'D06');setAct(DU,'idle');DU.S.look=null;
  // todos os portões brancos com parede cinza (R2)
  raw({at:[30,1.5,-84],az:-55,el:8,d:13,fov:46});
  const pD7=think('D07');window.shake=.5;sfx('sting',.8);
  go({at:[34,1.5,-84],az:-47,el:8,d:13,fov:46});
  await pD7;
  // montagem: voltas no quarteirão (sentido horário, sempre pela direita)
  voltSet(0,false);hudOn('volt');
  const pD8=say(DU,'D08');
  const laps=[[16,LE2,0,[[30,LE2],[44,LE2]],115,9,13],[58.8,-57,Math.PI/-2,[[58.8,-49],[58.8,-46.5]],0,11,13],[40,LW1,Math.PI,[[28,LW1],[21,LW1]],-76,10,12]];
  for(let k=0;k<3;k++){const L=laps[k];motoAt(L[0],L[1],L[2]);DU.S.look=null;mount();raw({at:cam_(0,.9,0),az:L[4],el:10,d:L[5],fov:L[6]+25});voltSet(k+1,true);sfx('whoosh',.7);
    const rr=rideRoute(L[3],{v:12,stop:false});await Promise.race([rr,W(T(1.5,1.1))]);MT.route=null;}
  await pD8;
  // para, olha o papel de novo (dois pontos)
  MT.route=null;motoAt(37,LE2,0);mount();MT.v=0;
  closeOn(DU,{az:-30,d:2.4,h:1.25,el:8,rel:true});paperShow(true,{hlColon:true});
  await think('D09');
  paperShow(true,{zoom:true,tiny:true,arrow:true});sfx('riser',.8);
  await think('D10');
  paperShow(true,{zoom:true,tiny:true,big:true,arrow:false});sfx('sting',1);
  closeOn(DU,{az:-26,d:2.2,h:1.3,el:8,rel:true});setAct(DU,'point');flash(.6);window.shake=.8;
  const pD11=say(DU,'D11');await W(.9);paperShow(false);await pD11;setAct(DU,'idle');
  // ele vê a árvore, volta pela faixa de cá (oeste) e encosta no meio-fio do lado do portão
  hudOn('volt',false);
  motoAt(43,LW2,Math.PI);mount();
  raw({at:cam_(0,1.2,0),az:-120,el:11,d:8,fov:42});
  const rt=rideRoute([[40,LW2,6.5],[34.6,-82.7]],{v:6.5,stop:true,yawEnd:Math.PI});
  go({at:[31,1.3,-83.5],az:35,el:9,d:10,fov:44});
  await rt;
  show(VA);place(VA,32.0,CZ2,0);faceTo(VA,MT.x,MT.z);
  await dismount(34.0,CZ2+.4,0);faceTo(DU,32.0,CZ2);faceTo(VA,DU.S.x,DU.S.z);
  raw({at:[32.8,1.2,-85.2],az:14,el:12,d:6.0,fov:42});
  await takeOutSorv();giveTo(PK.sorv,DU,VA,.5);await W(.55);
  cut({at:[33.0,1.35,CZ2],d:4.0,az:14,el:7,fov:40});VA.S.look=DU;setAct(VA,'hold',{hold:'cheer'});
  await say(VA,'D12');setAct(VA,'idle');
  raw({at:[30,.95,-86.4],az:12,el:8,d:3.2,fov:36});
  const pD13=think('D13');await pD13;
  await W(T(.25,.1));
}
async function takeOutSorv(){const hp=new THREE.Vector3(),wp=new THREE.Vector3();const p=PK.sorv;p.getWorldPosition(wp);if(p.parent)p.parent.remove(p);scene.add(p);p.scale.setScalar(1);p.position.copy(wp);p.rotation.set(0,0,0);p.visible=true;
  await anim(.4,e=>{DU.ARM[1].hand.getWorldPosition(hp);p.position.set(wp.x+(hp.x-wp.x)*e,wp.y+(hp.y-wp.y)*e+Math.sin(e*Math.PI)*.25,wp.z+(hp.z-wp.z)*e);},x=>x);hold(p,DU,1,{oy:.02});}
/* ---------- E — a descoberta, a perseguição no sinal, o rodízio ---------- */
async function sE(){
  stageBase();setDusk(.92);night(true);traffic({rn:true});
  hudOn('bag');bagSet(41);hudOn('ent');entSet(3);entStars(5);
  // 1) Marcão abre a caixa: pizza
  show(MA);place(MA,GMA-.1,CZ1,0);faceCam(MA);hold(PK.pizza,MA,1,{oy:.02});PK.pizza.userData.open(1);stick(PK.sM,null);PK.sM.visible=false;
  cut({at:[GMA,1.3,CZ1],d:2.7,az:2,el:4,fov:34});setAct(MA,'hold',{hold:'shock'});MA.S.look='cam';
  await say(MA,'E01');
  // 2) Tales: salada
  MA.root.visible=false;PK.pizza.visible=false;
  show(TA);place(TA,GTA-.1,CZ1,0);faceCam(TA);hold(PK.salad,TA,1,{oy:.02});stick(PK.sT,null);PK.sT.visible=false;
  closeOn(TA,{az:2,d:2.6,h:1.4});setAct(TA,'hold',{hold:'shock'});TA.S.look='cam';
  await say(TA,'E02');
  // 3) Vânia: sorvete
  TA.root.visible=false;PK.salad.visible=false;
  show(VA);place(VA,31.2,CZ2,0);faceCam(VA);hold(PK.sorv,VA,1,{oy:.02});PK.sorv.visible=true;stick(PK.sV,null);PK.sV.visible=false;
  closeOn(VA,{az:0,d:2.6,h:1.4});setAct(VA,'hold',{hold:'shock'});VA.S.look='cam';
  await say(VA,'E03');
  // 4) Dudu sai feliz pela R. do Sinal (sentido sul, faixa da direita) e para no sinal vermelho
  VA.root.visible=false;PK.sorv.visible=false;holdOff(PK.sorv);holdOff(PK.salad);holdOff(PK.pizza);
  tlSet('av','g');tlSet('rs','r');
  motoAt(-2.7,-36,Math.PI*-.5);show(DU);mount();MT.eng=true;
  raw({at:cam_(0,.95,0),az:82,el:9,d:6.5,fov:40});
  const rD=rideRoute([[-2.7,-24],[-2.7,-12.7]],{v:10.5});
  const p4=think('E04');
  // os três vêm correndo atrás dele
  show(MA);place(MA,-1.0,-40.5,Math.PI);show(TA);place(TA,-4.5,-41.2,Math.PI);show(VA);place(VA,-2.7,-44.5,Math.PI);
  setAct(MA,'run',{to:[-4.8,-15.6],speed:1.3});setAct(TA,'run',{to:[-.7,-15.6],speed:1.3});setAct(VA,'run',{to:[-2.7,-19.2],speed:1.3});
  hold(PK.pizza,MA,1,{oy:.02});PK.pizza.userData.open(0);PK.pizza.visible=true;hold(PK.salad,TA,1,{oy:.02});PK.salad.visible=true;hold(PK.sorv,VA,1,{oy:.02});PK.sorv.visible=true;
  stick(PK.sM,PK.pizza);stick(PK.sT,PK.salad);stick(PK.sV,PK.sorv);
  await p4;
  raw({at:[-2.7,1.2,-14],az:62,el:10,d:9,fov:44});
  const pE5=say(MA,'E05');
  await rD;MT.brake=true;
  await pE5;
  const pE6=say(TA,'E06');
  go({at:[-2.7,1.2,-14.5],az:48,el:10,d:9.5,fov:44});
  await pE6;
  await Promise.all([W(.2)]);
  [MA,TA,VA].forEach(c=>{faceTo(c,DU.S.x,DU.S.z);setAct(c,'idle');});
  setAct(MA,'hold',{hold:'angry'});setAct(TA,'hold',{hold:'angry'});setAct(VA,'hold',{hold:'angry'});
  closeOn(DU,{az:-30,d:3.2,h:1.2,el:6,rel:true});DU.S.look=null;
  setAct(DU,'idle');
  const p7=think('E07');DU.S.look=MA;setAct(DU,'victory');await p7;setAct(DU,'idle');
  closeOn(VA,{az:90,d:3.0,h:1.4,el:6});
  await say(VA,'E08');
  closeOn(DU,{az:-30,d:3.0,h:1.2,el:6,rel:true});DU.S.look=VA;setAct(DU,'shrug');await say(DU,'E09');setAct(DU,'idle');
  closeOn(MA,{az:70,d:3.0,h:1.5,el:6});await say(MA,'E10');
  closeOn(DU,{az:-30,d:2.8,h:1.2,el:6,rel:true});DU.S.look='cam';await say(DU,'E11');DU.S.look=null;
  closeOn(MA,{az:70,d:3.0,h:1.5,el:6});setAct(MA,'point');
  const p12=say(MA,'E12');
  await W(.9);
  // rodízio: cada um passa a sua para o próximo (Marcão -> Vânia, Vânia -> Tales, Tales -> Marcão)
  raw({at:[-2.7,1.3,-15.2],az:68,el:12,d:8.5,fov:44});
  stick(PK.sM,null);stick(PK.sT,null);stick(PK.sV,null);[PK.sM,PK.sT,PK.sV].forEach(s=>s.visible=false);
  await p12;
  await Promise.all([giveTo(PK.pizza,MA,VA,.8),giveTo(PK.sorv,VA,TA,.8),giveTo(PK.salad,TA,MA,.8)]);
  sfx('ding',1);[MA,TA,VA].forEach(c=>setAct(c,'hold',{hold:'cheer'}));
  await W(.6);
  // verde: o sentido norte da R. do Sinal anda; a avenida para
  raw({at:[-2.7,1.8,-12.5],az:-34,el:14,d:10,fov:46});
  await lightsGo(true);
  [MA,TA,VA].forEach(c=>setAct(c,'idle'));
  // avaliação
  closeOn(DU,{az:-30,d:2.8,h:1.25,el:6,rel:true});DU.S.look='cam';
  const p13=gps('E13','AVALIAÇÃO');rate(5,.7);await p13;
  setAct(DU,'hold',{hold:'proud'});await say(DU,'E14');setAct(DU,'idle');
  const p15=gps('E15','NOVO PEDIDO');await p15;
  // "De novo.": uma nuvem escura nasce no horizonte (próximo destino)
  CITY.storm.place(-2.7,-122,26);CITY.storm.show(true);stormPing();
  closeOn(DU,{az:0,d:2.7,h:1.42,el:2,rel:true,fov:38});setAct(DU,'hold',{hold:'shock'});DU.S.look='cam';
  const p16=think('E16');await W(.4);setAct(DU,'facepalm');await p16;
  await W(T(2.0,.5));
}
/* ---------- F — cartão final ---------- */
async function sF(){
  flash(.8);
  endCard(true);
  const li=[...document.querySelectorAll('#end .tr li')];li.forEach(l=>l.classList.remove('show'));
  for(let i=0;i<li.length;i++){await W(T(.95,.6));li[i].classList.add('show');sfx('pop',.9);}
  await W(T(8.2,3.4));
}
