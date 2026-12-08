/* ===== CENAS DO EP.11 — NATAL: "Falta muito?" ===== */
const VV=!!window.VERT,SH=SHORT;
const HDP=VV?{x:'5%',y:'21%'}:{x:'27%',y:'5%'};
/* palco: limpa tudo e troca de cenário */
function ST(set){hideAll();useSet(set);PROPS.forEach(p=>{p.visible=false;});HP.length=0;NARR.bub=true;
  [DU,NE,ZE,MA].forEach(C=>{C.S.noSep=false;C.S.look=null;C.S.carry=null;});}
/* ============ S0 — GANCHO: 19h00, escritório às escuras; a mãe liga; faltam 5 horas pro Natal ============ */
async function S0(){
  ST('escritorio');NARR.clear();HUD.off();
  OFC.clock(19,0);OFC.cal(false);OFC.chairD.position.set(-.4,0,-1.5);MONV(true);
  POSTIT.visible=true;POSTIT.position.set(POST0.x,POST0.y,POST0.z);POSTIT.rotation.set(0,0,.07);POSTIT.scale.setScalar(1);
  TREE.visible=true;TREE.position.set(TREE0.x,TREE0.y,TREE0.z);TREE.rotation.set(0,0,0);
  OFC.door(0);
  show(DU);place(DU,-.4,-1.5,Math.PI,0);DU.S.look=null;setAct(DU,'sitSleep');
  phoneRest();PH.userData.vib=1;HANDC.visible=false;
  HUD.faltam(300);
  /* 1) o celular vibra na mesa, no escuro (plano fechado) */
  cut({at:[.15,.86,-1.82],d:.5,az:62,el:36,fov:38,dv:.3});
  sfx('vibe',1);sfx('ring',.9);
  await W(.35);HUD.showF(true);HUD.faltam(300,true);sfx('pop',.8);
  await W(.4);HUD.call('ring','MÃE','CHAMADA DE');
  await W(.6);
  /* 2) Dudu apagado em cima do teclado acorda */
  cut({at:DU,h:.98,d:2.0,az:200,el:8,fov:36,dv:2.3});MONV(false);
  NARR.tag('Zzz',{C:DU,head:true,dur:1.1});
  await W(.55);setAct(DU,'sitWake');
  go({at:DU,h:1.0,d:1.7,az:196,el:6,fov:34,k:[7,6],dv:2.0});
  await W(1.15);
  /* alcança o celular (o braço sai de quadro) e corta para o toque no botão verde: viva-voz */
  setAct(DU,'sitReach');PH.userData.vib=0;
  await W(.4);
  cut({at:[.15,.86,-1.82],d:.5,az:62,el:36,fov:38,dv:.3});
  PH.rotation.set(-Math.PI/2,0,.25);PH.position.set(PHR.x,PHR.y,PHR.z);
  await W(.2);sfx('pop',.6);PH.userData.tap();
  await W(.22);PH.userData.setScr('talk');HUD.call('talk','MÃE','EM CHAMADA');sfx('bip',.8);
  await W(.4);
  /* 3) a mãe (no viva-voz): "Filho! Já comprou o presente? E a roupa da ceia?" */
  NARR.bub=false;
  DU.S.look=[PHR.x,PHR.z];setAct(DU,'sitPhone');PH.userData.talk=1;
  closeOn(DU,{h:1.2,d:1.6,az:105,el:6,fov:32,dv:1.7,k:[9,7],face:false});
  const n1=nar('n01');
  await W(1.1);setAct(DU,'sitPhoneEyes');
  await n1;PH.userData.talk=0;NARR.bub=true;
  /* 4) "Hoje é… vinte e quatro?!" — no rosto; em "vinte e quatro" corta para a agenda, o susto arranca o post-it e o 24 aparece vermelho */
  const d1=say(DU,'D01');DU.S.look=null;setAct(DU,'sitShock');
  closeOn(DU,{h:1.2,d:1.6,az:150,el:5,fov:32,dv:1.7,face:false});
  await W(1.55);
  show(DU,false);MONV(true);
  cut({at:[-.3,1.07,-2.098],d:.7,az:0,el:0,fov:30,dv:.8});
  sfx('whoosh',.9);
  const p1=POSTIT.position.clone();
  await W(.35);
  anim(.8,u=>{POSTIT.position.set(p1.x-.1*u,p1.y-.42*u*u+.1*Math.sin(u*3),p1.z+.6*u);POSTIT.rotation.set(.7*u,1.5*u,.07+3.2*u);});
  OFC.cal(true);sfx('sting',1);flash(.35);window.shake=.8;
  await W(.9);POSTIT.visible=false;
  show(DU);setAct(DU,'sitShock');MONV(false);
  cut({at:DU,h:1.1,d:1.6,az:152,el:5,fov:32,dv:2.0});
  await d1;
  /* 5) o narrador: o cérebro do Dudu ainda está em 1º de dezembro */
  const r1=nar('R01');
  cut({at:DU,h:1.05,d:2.0,az:150,el:7,fov:34,dv:2.6});
  setAct(DU,'sitDread');
  await W(.5);NARR.tag('CÉREBRO: "É DIA 1º"',{C:DU,head:true,dur:2.4});
  await W(2.6);
  go({at:DU,h:1.15,d:1.6,az:150,el:5,fov:30,k:[10,7],dv:2.1});
  await r1;
  /* 6) "Mãe, o que a senhora quer de presente?" */
  const d2=say(DU,'D02');DU.S.look=[PHR.x,PHR.z];setAct(DU,'sitPhoneEyes');
  closeOn(DU,{h:1.2,d:1.6,az:105,el:6,fov:32,dv:1.7,face:false});
  await d2;
  NARR.bub=false;const n2=nar('n02');PH.userData.talk=1;
  await W(.4);setAct(DU,'sitPhone');
  await n2;PH.userData.talk=0;NARR.bub=true;
  /* 7) "Tá bom!" (desliga) — pausa — "Nada… então ela quer tudo." */
  setAct(DU,'sitGlad');
  await say(DU,'D03');
  HUD.call('off');sfx('bip',.6);PH.userData.setScr('off');DU.S.look=null;
  setAct(DU,'sitFreeze');
  await W(.7);
  setAct(DU,'sitDread');
  closeOn(DU,{h:1.15,d:1.5,az:150,el:4,fov:30,dv:1.9,face:false});LIFE.punch(.12);
  await say(DU,'D04');
  /* 8) o narrador faz a conta: faltam cinco horas */
  const r2=nar('R02');
  cut({at:DU,h:1.05,d:2.4,az:156,el:8,fov:36,dv:2.7});
  HUD.faltam(300,true);sfx('ding',.7);
  NARR.list({rows:[['PRESENTE','☐'],['ROUPA DA CEIA','☐'],['PANETONE','☐'],['CARTÃO','☐']],dur:2.6,hold:.6,y:VV?'12.5%':'12%'});
  await r2;
  /* 9) "uma coisa que ele escreveu quando era criança, e cobriu com a mão" */
  const r3=nar('R03');
  cut({at:[-.1,.92,-2.0],d:1.5,az:34,el:10,fov:34,dv:1.9});MONV(true);
  setAct(DU,'sitDread');DU.S.look=[.1,-2.2];
  await W(3.2);
  go({at:[-.02,DECK+.11,-2.06],d:.9,az:38,el:8,fov:30,k:[9,7],dv:1.15});
  await W(1.4);
  HANDC.visible=true;HANDC.scale.setScalar(1.3);HANDC.rotation.set(.2,0,0);const dq=new THREE.Vector3(.0,DECK+.11,-1.99);
  await anim(.5,u=>HANDC.position.set(dq.x-.6*(1-u),dq.y+.15*(1-u),dq.z),EZ);
  setAct(DU,'sitCover');sfx('thud',.5);
  await W(1.3);
  await r3;
  /* 10) "repara no canto: um vírgula zero" — o relógio real nunca muda */
  const r4=nar('R04');HANDC.visible=false;DU.S.look=null;
  cut({at:DU,h:1.0,d:2.4,az:14,el:9,fov:38,dv:2.8});
  setAct(DU,'sitFreeze');
  await W(.6);HUD.rel(true);sfx('ding',.8);HUD.relHit();
  await W(2.2);
  HUD.faltam(299,true);
  await W(2.4);
  /* 11) Dudu levanta e corre; esbarra na mini árvore que cai piscando */
  setAct(DU,'idle');DU.S.look='cam';faceTo(DU,.2,3);
  cut({at:[0.1,.9,-.9],d:4.4,az:-18,el:12,fov:40,dv:5.2});
  route(DU,[[.12,-1.0],[.1,.4],[0,3.8],[0,6.2]],1.0,'run');sfx('whoosh',.8);
  await W(.55);treeFall();
  await W(.6);
  go({at:[.3,.5,-1.2],d:3.6,az:-24,el:16,fov:36,k:[5,5],dv:4.4});
  await r4;
  /* 12) manchete */
  NARR.head('FALTA MUITO?',{sub:'o episódio de Natal do Dudu',col:'red',dur:2.4,y:VV?'30%':'8%'});sfx('riser',.8);
  await W(2.3);
}
