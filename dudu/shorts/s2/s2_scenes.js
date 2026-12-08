/* ===== SHORT 2 — "A MÃE ACHA TUDO" (cozinha do Ep.11 sem Natal · ~27 s) =====
   Dudu na geladeira aberta: "cadê a manteiga?" · a mãe: "na geladeira" · HUD OLHOU NA GELADEIRA ×1…×7 (a manteiga está a 12 cm do nariz) ·
   a mãe tira em meio segundo sem olhar (HUD "OLHADAS DA MÃE ×0") · "e o meu chinelo?" → o chinelo estava na geladeira · loop/CTA. */
const HDP=window.VERT?{x:'5%',y:'21%'}:{x:'27%',y:'5%'};
function ST(set){hideAll();useSet(set);PROPS.forEach(p=>{p.visible=false;});HP.length=0;NARR.bub=true;
  [DU,NE,ZE,MA].forEach(C=>{C.S.noSep=false;C.S.look=null;C.S.carry=null;});}
const FX=-3.0,FZ=-2.55;
/* ---------- a geladeira (porta de baixo abre; congelador fechado em cima) ---------- */
const FR=(()=>{const g=new THREE.Group();const W=1.05,H=1.95,D=.82;
  const wm=toon(0x3f9fd0),inm=new THREE.MeshBasicMaterial({color:0xcfeaf2}),shm=toon(0xdff2f6),hm=toon(0x5a7a8a),lin=new THREE.MeshBasicMaterial({color:0xe3f3f4}),ceil=toon(0xf2f6ee);
  const bx=(w,h,d,mat,x,y,z,o,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;if(o!==false)ink(m,.01);(par||g).add(m);return m;};
  bx(.06,H,D,wm,-W/2+.03,H/2,0);bx(.06,H,D,wm,W/2-.03,H/2,0);bx(W,.06,D,wm,0,H-.03,0);bx(W,.12,D,wm,0,.06,0);
  bx(W-.1,H-.1,.04,inm,0,H/2,-D/2+.02,false);
  bx(W-.1,.05,D-.05,ceil,0,1.4,0);                                   /* divisória do congelador */
  for(const sx of[-1,1])bx(.02,1.28,D-.1,lin,sx*(W/2-.075),.76,-.02,false);   /* forro branco das laterais */
  for(const y of[.5,.86,1.16])bx(W-.12,.03,D-.1,shm,0,y,.02,false);   /* prateleiras */
  /* congelador (fixo) */
  bx(W,.52,.07,wm,0,1.68,D/2+.035);bx(.04,.16,.05,hm,W/2-.1,1.5,D/2+.09);
  /* porta de baixo (pivô na dobradiça esquerda) */
  const door=new THREE.Group();door.position.set(-W/2,0,D/2);g.add(door);
  bx(W,1.26,.07,wm,W/2,.12+.63,.035,true,door);bx(.04,.5,.05,hm,W-.07,.85,.1,true,door);
  for(const [x,y,c] of[[.22,1.05,0xff6f91],[.42,.7,0x4aa5ff],[.7,1.1,0xffd24a]])bx(.07,.07,.02,toon(c),x,y,.08,true,door);
  bx(.3,.22,.012,new THREE.MeshBasicMaterial({color:0xfff8e8}),.3,.55,.078,false,door);   /* bilhete na porta */
  const lamp=new THREE.PointLight(0xfff2da,0,3.2,1.6);lamp.userData.k=.25;lamp.position.set(0,1.1,.25);g.add(lamp);
  g.userData.open=0;
  g.setOpen=function(u){g.userData.open=u;door.rotation.y=-u*1.95;lamp.intensity=u*.25;};
  g.setOpen(0);g.visible=false;scene.add(g);PROPS.push(g);return g;})();
/* ---------- itens da geladeira (coordenadas locais da geladeira) ---------- */
function frAdd(o,x,y,z,ry){FR.add(o);o.position.set(x,y,z);o.rotation.set(o.userData.rx||0,ry||0,0);o.scale.setScalar(o.userData.s0||1);return o;}
/* tira o objeto da geladeira (mantém o tamanho no mundo) para a mão de um personagem */
function freeObj(o){const p=new THREE.Vector3(),q=new THREE.Quaternion(),sc=new THREE.Vector3();o.updateWorldMatrix(true,false);o.matrixWorld.decompose(p,q,sc);scene.add(o);o.position.copy(p);o.quaternion.copy(q);o.scale.copy(sc);}
const mk2=(geo,col,x,y,z,o)=>{const m=new THREE.Mesh(geo,toon(col));m.position.set(x||0,y||0,z||0);if(o!==false)ink(m,.006);return m;};
/* manteiga (peça que vai sair da geladeira) */
const BUTTER=(()=>{const g=new THREE.Group();
  g.add(mk2(new THREE.BoxGeometry(.24,.1,.14),0xe9b100,0,.05,0));
  g.add(mk2(new THREE.BoxGeometry(.245,.104,.05),0xf6e08a,.0,.052,.0));
  g.add(mk2(new THREE.BoxGeometry(.05,.01,.145),0xe5533d,-.07,.102,0,false));
  return g;})();
BUTTER.userData.s0=1.1;BUTTER.scale.setScalar(1.1);FR.add(BUTTER);
/* leite, ovos, pote, iogurtes, alface, chinelo */
const MILK=(()=>{const g=new THREE.Group();g.add(mk2(new THREE.BoxGeometry(.14,.3,.14),0xffffff,0,.15,0));g.add(mk2(new THREE.BoxGeometry(.14,.1,.145),0x2a5ea6,0,.1,0,false));g.add(mk2(new THREE.ConeGeometry(.1,.08,4),0xffffff,0,.34,0,false));g.children[2].rotation.y=Math.PI/4;return g;})();
const EGGS=(()=>{const g=new THREE.Group();g.add(mk2(new THREE.BoxGeometry(.34,.04,.16),0xcdb892,0,.02,0));for(let i=0;i<6;i++){const e=mk2(new THREE.SphereGeometry(.05,10,8),0xfff1d6,-.12+(i%3)*.12,.075,(i<3?-.035:.035));e.scale.set(.9,1.1,.9);g.add(e);}return g;})();
const JARR=(()=>{const g=new THREE.Group();g.add(mk2(new THREE.CylinderGeometry(.07,.07,.2,12),0xb02a1c,0,.1,0));g.add(mk2(new THREE.CylinderGeometry(.072,.072,.04,12),0xffffff,0,.22,0));return g;})();
const YOG=()=>{const g=new THREE.Group();g.add(mk2(new THREE.CylinderGeometry(.045,.035,.08,10),0xd8407f,0,.04,0));g.add(mk2(new THREE.CylinderGeometry(.047,.047,.012,10),0xffffff,0,.086,0,false));return g;};
const LETT=(()=>{const g=new THREE.Group();g.add(mk2(new THREE.SphereGeometry(.12,12,9),0x2f9d3d,0,.12,0));g.add(mk2(new THREE.SphereGeometry(.09,10,8),0x4fb84a,.04,.2,.02));return g;})();
const CHIN=(()=>{const g=new THREE.Group();
  const sole=mk2(new THREE.CylinderGeometry(.075,.075,.025,14),0x16a34a,0,.0125,0);sole.scale.set(1,1,2.2);g.add(sole);
  const top=mk2(new THREE.CylinderGeometry(.068,.068,.012,14),0xffffff,0,.03,0,false);top.scale.set(1,1,2.1);g.add(top);
  const st=new THREE.Mesh(new THREE.TorusGeometry(.055,.012,6,12,Math.PI),toon(0xffd24a));st.position.set(0,.03,-.07);st.rotation.set(0,Math.PI/2,0);g.add(st);st.scale.set(1,1,1.3);
  const st2=new THREE.Mesh(new THREE.TorusGeometry(.055,.012,6,12,Math.PI),toon(0xffd24a));st2.position.set(0,.03,-.07);st2.rotation.set(0,Math.PI/2+.0,0);st2.scale.set(1,1,1);
  g.scale.setScalar(1.2);g.userData.s0=1.2;return g;})();
frAdd(BUTTER,.16,1.18,.26,-.12);
frAdd(JARR,-.26,1.18,.05);
frAdd(MILK,-.25,.88,.08);frAdd(EGGS,.12,.88,.12);
{const y1=YOG();frAdd(y1,-.3,.52,.2);const y2=YOG();frAdd(y2,-.2,.52,.24);const y3=YOG();frAdd(y3,-.1,.52,.2);}
frAdd(LETT,-.3,.52,.0);
CHIN.userData.rx=-.25;frAdd(CHIN,.2,.55,.14,-.5);
const CHIN0={x:.2,y:.55,z:.14,ry:-.5};
const OLH={n:0,set(n,bump){OLH.n=n;$('olhouV').innerHTML='<small>×</small>'+n;if(bump)bumpEl($('olhou'));},show(on){$('olhou').classList.toggle('on',on!==false);},
  label(t,col){$('olhouL').textContent=t;$('olhou').style.borderColor=col||'#6af0ff';$('olhouV').style.color=col?'#ffb4a8':'#8ff0ff';}};
(()=>{const st=document.createElement('style');st.textContent=`#olhou{left:2.6%;top:4%;min-width:calc(var(--u)*27);border-color:#6af0ff}.vert #olhou{top:6.5%}#olhou b{color:#8ff0ff;font-size:calc(var(--u)*5.2);white-space:nowrap}#olhou b small{font-size:.42em;margin-right:.25em;opacity:.9}#olhou.bump{animation:bumpx .5s}#nsign b s{flex:none}`;document.head.appendChild(st);
  const d=document.createElement('div');d.id='olhou';d.className='hud9';d.innerHTML='<em id="olhouL">OLHOU NA GELADEIRA</em><b id="olhouV"><small>×</small>0</b>';$('stage').appendChild(d);})();
/* ---------- palco ---------- */
function stageS2(){
  NARR.clear();NARR.ghost(.5);ST('cozinha11');HUD.off();NARR.bub=false;
  /* cozinha sem Natal: some árvore/pisca-pisca/mesa/banquinho/teto escuro/geladeira velha; o calendário vira lista de compras */
  const sg=SETS.cozinha11.group;
  KIT.mini.visible=false;KIT.lights.forEach(l=>{l.visible=false;});KIT.stool.visible=false;
  sg.children.forEach(o=>{const p=o.position;if(!p)return;
    if(Math.abs(p.x+3.0)<.5&&p.z>-3.0&&p.z<-2.15&&p.y<2.0)o.visible=false;                 /* geladeira velha + desenho */
    if(Math.abs(p.x+2.5)<.12&&Math.abs(p.z+.9)<.12)o.visible=false;                          /* mesa */
    if(Math.abs(p.y-2.7)<.05&&Math.abs(o.rotation.x)>1)o.visible=false;});                   /* teto marrom → fundo creme */
  (()=>{const c=KCAL.cv.getContext('2d'),W=256;c.fillStyle='#fff8e8';c.fillRect(0,0,W,320);c.fillStyle='#d6402c';c.fillRect(0,0,W,56);c.fillStyle='#fff';c.font='700 34px Fredoka,Arial,sans-serif';c.textAlign='center';c.fillText('COMPRAS',W/2,40);
    c.textAlign='left';c.font='600 25px Fredoka,Arial,sans-serif';
    [['leite',1],['ovos',1],['manteiga',1],['pão',0],['café',0]].forEach(([t,ok],i)=>{const y=100+i*46;c.fillStyle='#3a2a22';c.fillText(t,60,y);c.strokeStyle='#3a2a22';c.lineWidth=3;c.strokeRect(18,y-22,26,26);
      if(ok){c.strokeStyle='#1f9a4a';c.lineWidth=5;c.beginPath();c.moveTo(21,y-9);c.lineTo(30,y);c.lineTo(48,y-27);c.stroke();}});KCAL.tex.needsUpdate=true;})();
  FR.visible=true;FR.scale.setScalar(1.25);FR.position.set(FX,0,FZ);FR.setOpen(1);
  BUTTER.visible=true;frAdd(BUTTER,.16,1.18,.26,-.12);CHIN.visible=true;frAdd(CHIN,CHIN0.x,CHIN0.y,CHIN0.z,CHIN0.ry);
  show(DU);place(DU,DX,FZ+1.0,Math.PI);faceTo(DU,DX,FZ-2);setAct(DU,'idle');DU.S.look=null;
  show(NE);place(NE,1.9,-1.95,Math.PI);faceTo(NE,1.9,-4);setAct(NE,'idle');NE.S.look=null;
  OLH.set(0);OLH.label('OLHOU NA GELADEIRA');OLH.show(false);
}
const DX=FX-.45;
const fr=(o)=>cut(Object.assign({at:[FX-.3,1.3,FZ+.8],d:3.2,az:12,el:5,fov:36,dv:3.2},o||{}));
const BW=()=>{const v=new THREE.Vector3();BUTTER.getWorldPosition(v);return [v.x,v.y+.1,v.z];};   /* manteiga no mundo */
async function T2(){
  stageS2();
  /* A · "Mãe, cadê a manteiga?" — Dudu já com a geladeira aberta */
  fr({d:3.5,dv:3.5,az:14});DU.S.look=[DX+.3,FZ-2];
  const d1=say(DU,'s2_01');setAct(DU,'shrug');await d1;
  /* B · "Na geladeira." — a mãe de costas, ao longe, nem vira */
  setAct(DU,'idle');
  cut({at:[1.9,1.1,-2.3],d:5.2,az:-8,el:4,fov:36,dv:5.2});
  const n2=say(NE,'s2_02');setAct(NE,'press');await n2;setAct(NE,'idle');
  /* C · "NÃO TÁ!" — olhada nº 1 */
  fr({at:[FX-.4,1.4,FZ+.8],d:2.7,az:10,el:4,fov:34,dv:2.7});DU.S.look=[FX-1.2,FZ+.2];setAct(DU,'mad');
  OLH.show(true);OLH.set(1,true);sfx('pop',.7);
  await say(DU,'s2_03');
  /* D · sete olhadas; a manteiga a 12 cm do nariz */
  const r4=nar('s2_04');
  const LK=[
    [{at:[FX-.3,1.3,FZ+.8],d:3.0,az:20,el:5,fov:36,dv:3.0},[FX-1.4,FZ+.4]],
    [{at:[FX-.2,1.1,FZ+.5],d:2.3,az:0,el:3,fov:38,dv:2.3},[FX+1.4,FZ+.6]],
    [{at:[FX-.4,1.45,FZ+.7],d:2.2,az:-14,el:2,fov:34,dv:2.2},[FX-.6,FZ+1.6]],
    [{at:[FX-.15,.8,FZ+.5],d:2.4,az:6,el:10,fov:38,dv:2.4},[FX+1.2,FZ-.5]],
    [{at:[FX-.3,1.3,FZ+.8],d:3.4,az:-6,el:6,fov:36,dv:3.4},[FX-1.0,FZ-.4]],
    [{at:[FX-.4,1.5,FZ+.8],d:2.1,az:10,el:3,fov:34,dv:2.1},[FX+.2,FZ+1.8]]];
  await W(.25);
  for(let i=0;i<LK.length;i++){cut(LK[i][0]);DU.S.look=LK[i][1];setAct(DU,i%2?'shrug':'idle');OLH.set(i+2,true);sfx('pop',.6+i*.04);await W(.52);}
  /* a manteiga, colada no nariz — câmera DENTRO da geladeira, atrás da manteiga, olhando o rosto do Dudu */
  cut({at:[FX-.12,1.55,FZ+.7],d:1.55,az:6,el:1,fov:34,dv:1.55});DU.S.look=[FX+.4,FZ+.2];setAct(DU,'idle');
  NARR.spot({P:BW,r:48,dur:1.3});NARR.stamp('A 12 CM DO NARIZ',{col:'#d6342c',rot:-6,y:30,size:.75});sfx('ding',.6);
  await r4;
  /* E · "Não tem manteiga nessa casa!" — a mãe vem vindo */
  NARR.spot(false);
  closeOn(DU,{h:1.35,d:2.1,az:14,el:4,fov:34,dv:2.2,free:true});DU.S.look='cam';setAct(DU,'mad');
  const d5=say(DU,'s2_05');
  setAct(NE,'walk',{to:[FX+.75,FZ+1.0],speed:3.0});faceTo(NE,FX+.75,FZ+1.0);
  await W(1.25);
  fr({at:[FX+.15,1.25,FZ+.8],d:4.4,az:0,el:5,fov:36,dv:4.4});
  await d5;
  /* F · "Tá aqui." — a mãe nem olha: tira em meio segundo */
  const n6=say(NE,'s2_06');
  faceTo(NE,NE.S.x,NE.S.z+5);NE.S.look=[FX+5,FZ+3];setAct(NE,'offer');
  freeObj(BUTTER);holdIn(BUTTER,NE,0,{oy:.04});
  OLH.label('OLHADAS DA MÃE','#ff8f7a');OLH.set(0,true);sfx('ding',.7);
  await n6;
  /* G · "Superpoder de mãe: nível um." */
  const r7=nar('s2_07');
  setAct(DU,'shrug');DU.S.look=NE;faceTo(DU,NE.S.x,NE.S.z);
  await W(.4);NARR.stamp('SUPERPODER',{col:'#1f9d4d',rot:-7,y:70,size:.8});sfx('whoosh',.6);
  await r7;
  /* H · "E o meu chinelo?" — a mãe de volta ao balcão */
  holdOut(BUTTER);BUTTER.visible=false;setAct(DU,'idle');setAct(NE,'point');NE.S.look='cam';faceTo(NE,NE.S.x,NE.S.z+5);
  closeOn(NE,{h:1.45,d:2.4,az:38,el:4,fov:34,dv:2.5,free:true});
  const n8=say(NE,'s2_08');await n8;
  /* I · "Na… geladeira?" — o chinelo estava na geladeira */
  faceTo(DU,DX,FZ-2);DU.S.look=[DX,FZ-2];setAct(DU,'idle');
  setAct(NE,'walk',{to:[1.9,-1.95],speed:2.2});
  cut({at:[FX+.15,.85,FZ+.35],d:1.5,az:-4,el:10,fov:38,dv:1.5});
  const d9=say(DU,'s2_09');await W(.5);sfx('boing',.6);NARR.stamp('CHINELO',{col:'#d6342c',rot:-8,y:68,size:.7});await W(.5);
  freeObj(CHIN);holdIn(CHIN,DU,1,{oy:.04});
  closeOn(DU,{h:1.55,d:2.2,az:14,el:4,fov:34,dv:2.5,free:true});DU.S.look='cam';setAct(DU,'shrug');
  await d9;
  /* J · "Ninguém pergunta por quê." */
  const r10=nar('s2_10');setAct(DU,'idle');DU.S.look='cam';
  await r10;
  /* K · CTA */
  const r11=nar('s2_11');
  NARR.sign({title:'COMENTA AÍ',label:'O QUE SUA MÃE ACHA EM 1 SEGUNDO?',y:'15%',dur:4.0});
  await r11;await W(.6);
}
