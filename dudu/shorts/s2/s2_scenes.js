/* ===== SHORT 2 — "A MÃE ACHA TUDO" v2 (CASA completa: cozinha + copa, de dia · ~30 s) =====
   Dudu na geladeira aberta: "cadê a manteiga?" · a mãe cozinhando ("na geladeira") · HUD OLHOU NA GELADEIRA ×1…×7 (a manteiga está a 12 cm do nariz) ·
   a mãe ATRAVESSA a cozinha, nem olha e tira em meio segundo (HUD "OLHADAS DA MÃE ×0") · "e o meu chinelo?" → o chinelo estava na geladeira · loop/CTA. */
function ST(set){hideAll();useSet(set);PROPS.forEach(p=>{p.visible=false;});HP.length=0;NARR.bub=true;
  [DU,NE,ZE,MA].forEach(C=>{C.S.noSep=false;C.S.look=null;C.S.carry=null;});}
const FX=-3.45,FZ=-2.74;                       /* frente da geladeira */
const DXX=-2.8,DZZ=-2.2;                      /* onde o Dudu fica diante da geladeira */
const NX=.45,NZ=-2.45;                         /* a mãe no fogão */
const mk2=(geo,col,x,y,z,o)=>{const m=new THREE.Mesh(geo,toon(col));m.position.set(x||0,y||0,z||0);if(o!==false)ink(m,.006);return m;};
function freeObj(o){const p=new THREE.Vector3(),q=new THREE.Quaternion(),sc=new THREE.Vector3();o.updateWorldMatrix(true,false);o.matrixWorld.decompose(p,q,sc);scene.add(o);o.position.copy(p);o.quaternion.copy(q);o.scale.copy(sc);}
const BUTTER=CASA.butter,CHIN=CASA.slipper;
const BW=()=>{const v=new THREE.Vector3();BUTTER.getWorldPosition(v);return [v.x,v.y+.1,v.z];};   /* manteiga no mundo */
const OLH={n:0,set(n,bump){OLH.n=n;$('olhouV').innerHTML='<small>×</small>'+n;if(bump)bumpEl($('olhou'));},show(on){$('olhou').classList.toggle('on',on!==false);},
  label(t,col){$('olhouL').textContent=t;$('olhou').style.borderColor=col||'#6af0ff';$('olhouV').style.color=col?'#ffb4a8':'#8ff0ff';}};
(()=>{const st=document.createElement('style');st.textContent=`#olhou{left:2.6%;top:4%;min-width:calc(var(--u)*27);border-color:#6af0ff}.vert #olhou{top:6.5%}#olhou b{color:#8ff0ff;font-size:calc(var(--u)*5.2);white-space:nowrap}#olhou b small{font-size:.42em;margin-right:.25em;opacity:.9}#olhou.bump{animation:bumpx .5s}#nsign b s{flex:none}`;document.head.appendChild(st);
  const d=document.createElement('div');d.id='olhou';d.className='hud9';d.innerHTML='<em id="olhouL">OLHOU NA GELADEIRA</em><b id="olhouV"><small>×</small>0</b>';$('stage').appendChild(d);})();

/* ---------- palco ---------- */
function stageS2(){
  NARR.clear();NARR.ghost(.5);ST('casa');HUD.off();NARR.bub=false;
  CASA.clock(10,10);CASA.steam(true);CASA.drip(true);CASA.fridge(1);
  BUTTER.visible=true;CHIN.visible=false;
  show(DU);place(DU,DXX,DZZ,0);faceTo(DU,-4.9,-2.5);setAct(DU,'rummage');DU.S.look=null;
  show(NE);place(NE,NX,NZ,0);faceTo(NE,NX,-6);setAct(NE,'knead');NE.S.look=null;
  OLH.set(0);OLH.label('OLHOU NA GELADEIRA');OLH.show(false);
}
const camF=(o)=>cut(Object.assign({at:[FX+.15,1.25,-2.3],d:3.0,az:-8,el:4,fov:36,dv:3.0},o||{}));
async function T2(){
  stageS2();
  /* A · "Mãe, cadê a manteiga?" — Dudu fuçando a geladeira aberta (3/4 de frente) */
  camF({at:[FX+.2,1.25,-2.35],d:2.6,dv:2.6,az:2,el:3});DU.S.look='cam';
  const d1=say(DU,'s2_01');LIFE.gesture(DU,'hands',1.4);await W(.9);DU.S.look=[FX-.6,-3.0];await d1;
  /* B · "Na geladeira." — plano aberto: a mãe cozinhando lá no fundo, nem vira */
  go({at:[-1.45,1.25,-2.6],h:0,d:8.6,az:2,el:4,fov:36,dv:8.6,k:[3.2,3.2]});DU.S.look=[FX+1.0,-2.6];
  const n2=say(NE,'s2_02');await n2;
  /* C · "NÃO TÁ!" — olhada nº 1 */
  camF({at:[FX+.2,1.35,-2.3],d:2.4,dv:2.4,az:-2,el:3});DU.S.look='cam';setAct(DU,'mad');
  OLH.show(true);OLH.set(1,true);sfx('pop',.7);
  await say(DU,'s2_03');
  /* D · sete olhadas; a manteiga a 12 cm do nariz */
  const r4=nar('s2_04');
  const LK=[
    [{at:[FX+.1,1.3,-2.4],d:2.9,az:-2,el:5,fov:36,dv:2.9},[-3.9,-3.0]],
    [{at:[FX+.2,1.1,-2.4],d:2.2,az:2,el:6,fov:38,dv:2.2},[-3.1,-3.0]],
    [{at:[FX-.1,1.5,-2.3],d:2.1,az:-18,el:2,fov:34,dv:2.1},[-3.7,-3.0]],
    [{at:[FX+.1,.85,-2.4],d:2.4,az:-22,el:14,fov:38,dv:2.4},[-3.4,-3.0]],
    [{at:[FX+.2,1.3,-2.4],d:3.4,az:-12,el:6,fov:36,dv:3.4},[-3.5,-3.0]],
    [{at:[FX+.1,1.5,-2.4],d:2.0,az:-18,el:3,fov:34,dv:2.0},[-3.2,-3.0]]];
  await W(.25);
  for(let i=0;i<LK.length;i++){cut(LK[i][0]);DU.S.look=LK[i][1];setAct(DU,i%2?'shrug':'rummage');OLH.set(i+2,true);sfx('pop',.6+i*.04);await W(.5);}
  /* a manteiga, colada no nariz — câmera DENTRO da geladeira, olhando o rosto do Dudu */
  faceTo(DU,-3.3,-6);cut({at:[FX+.12,1.5,-2.2],d:1.6,az:4,el:1,fov:34,dv:1.6});DU.S.look=[FX+.3,-1.3];setAct(DU,'idle');
  NARR.spot({P:BW,r:48,dur:1.3});NARR.stamp('A 12 CM DO NARIZ',{col:'#d6342c',rot:-6,y:30,size:.75});sfx('ding',.6);
  await r4;
  /* E · "Não tem manteiga nessa casa!" — a mãe ATRAVESSA a cozinha (câmera acompanha) */
  NARR.spot(false);
  faceTo(DU,-4.9,-2.5);const d5=say(DU,'s2_05');
  closeOn(DU,{h:1.35,d:2.0,az:-12,el:4,fov:34,dv:2.3,free:true});DU.S.look='cam';setAct(DU,'mad');
  setAct(NE,'walk',{to:[FX+.75,-1.95],speed:3.0});faceTo(NE,FX+.75,-1.95);
  await W(.55);
  go({at:NE,h:1.2,d:3.6,az:6,el:5,fov:36,dv:3.8,k:[3,3]});
  await W(.9);
  camF({at:[FX+.5,1.25,-2.2],d:4.3,dv:4.3,az:8,el:5});
  await d5;
  /* F · "Tá aqui." — a mãe nem olha: tira em meio segundo */
  const n6=say(NE,'s2_06');
  faceTo(NE,NE.S.x,NE.S.z+6);NE.S.look=[NX,-6];setAct(NE,'offer');
  await W(.25);freeObj(BUTTER);holdIn(BUTTER,NE,1,{oy:.05});
  OLH.label('OLHADAS DA MÃE','#ff8f7a');OLH.set(0,true);sfx('ding',.7);
  await n6;
  /* G · "Superpoder de mãe: nível um." */
  const r7=nar('s2_07');
  setAct(DU,'shrug');DU.S.look=NE;faceTo(DU,NE.S.x,NE.S.z);
  await W(.4);NARR.stamp('SUPERPODER',{col:'#1f9d4d',rot:-7,y:66,size:.8});sfx('whoosh',.6);
  anim(.5,u=>CASA.fridge(1-u));
  await r7;
  /* H · "E o meu chinelo?" — a mãe volta ao fogão e pergunta de lá */
  holdOut(BUTTER);BUTTER.visible=false;setAct(DU,'idle');
  setAct(NE,'walk',{to:[NX,NZ],speed:3.0});
  go({at:NE,h:1.3,d:3.6,az:-6,el:4,fov:34,dv:3.6,k:[3,3]});
  await W(.9);faceTo(NE,NE.S.x,NE.S.z+6);setAct(NE,'point');NE.S.look='cam';await W(.45);
  closeOn(NE,{h:1.4,d:2.3,az:-10,el:4,fov:34,dv:2.5,free:true});
  const n8=say(NE,'s2_08');await n8;
  /* I · "Na… geladeira?" — o chinelo estava na geladeira */
  setAct(NE,'knead');NE.S.look=null;faceTo(NE,NX,-6);
  faceTo(DU,-4.9,-2.5);DU.S.look=[-3.6,-3.2];setAct(DU,'idle');
  CASA.slipper.visible=true;
  cut({at:[FX+.1,1.2,-2.3],d:2.4,az:-14,el:3,fov:36,dv:2.4});
  const d9=say(DU,'s2_09');anim(.55,u=>CASA.fridge(u));await W(.5);sfx('boing',.6);NARR.stamp('CHINELO',{col:'#d6342c',rot:-8,y:68,size:.7});await W(.5);
  freeObj(CHIN);holdIn(CHIN,DU,1,{oy:.04});
  closeOn(DU,{h:1.5,d:2.0,az:-16,el:4,fov:34,dv:2.4,free:true});DU.S.look='cam';setAct(DU,'shrug');
  await d9;
  /* J · "Ninguém pergunta por quê." — plano aberto da casa */
  const r10=nar('s2_10');setAct(DU,'idle');DU.S.look='cam';
  go({at:[-1.3,1.25,-2.4],h:0,d:8.4,az:2,el:4,fov:36,dv:8.4,k:[2.6,2.6]});
  await r10;
  /* K · CTA */
  const r11=nar('s2_11');
  NARR.sign({title:'COMENTA AÍ',label:'O QUE SUA MÃE ACHA EM 1 SEGUNDO?',y:'15%',dur:4.0});
  await r11;await W(.6);
}
