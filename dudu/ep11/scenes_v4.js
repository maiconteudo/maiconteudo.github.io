/* ===== Ep.11 v4 — tela dividida: cenas por painel (cada uma renderiza 9:8; o compositor empilha) ===== */
/* ---------- PAINEL DE CIMA: Dudu 6 anos × cozinha da mãe, 19 dias antes ---------- */
const stoolAt=(x,z)=>KIT.stool.position.set(x,0,z);
async function KP4(){
  ST('cozinha11');NARR.clear();HUD.off();
  KCAL.draw(5,true);KCLK.set(10,10,0);PNL.set('6 ANOS','19 DIAS',true);
  show(KID4);show(NEY);
  stoolAt(0,-2.4);place(KID4,0,-2.4,-1.15,.27);place(NEY,1.35,-2.1,-1.3,0);
  KID4.S.look=[-.9,-3.0];NEY.S.look=[0,-2.4];
  setAct(KID4,'point');setAct(NEY,'idle');
  cut({at:[.35,1.08,-2.5],d:3.4,az:-12,el:4,fov:34,dv:3.2});
  await W(1.3);                                  /* 1,3 s: Neide fala "Faltam dezenove dias, filho." */
  setAct(KID4,'hold',{hold:'shock'});KID4.S.look=null;
  go({at:[-.1,1.1,-2.4],d:3.0,az:-22,el:3,fov:32,k:[8,6],dv:2.9});
  await W(1.5);                                  /* 2,8 s: "DEZENOVE?!" */
  setAct(KID4,'hold',{hold:'dizzy'});
  await W(1.5);                                  /* 4,3 s: desmaia de dramático */
  await W(3);
}
/* ---------- PAINEL DE BAIXO: Dudu 30 anos × escritório, 5 horas antes ---------- */
async function AP4(){
  ST('escritorio');NARR.clear();HUD.off();
  OFC.clock(19,0);OFC.cal(false);OFC.chairD.position.set(-.4,0,-1.5);MONV(false);
  POSTIT.visible=true;POSTIT.position.set(POST0.x,POST0.y,POST0.z);POSTIT.rotation.set(0,0,.07);POSTIT.scale.setScalar(1);
  TREE.visible=true;TREE.position.set(TREE0.x,TREE0.y,TREE0.z);TREE.rotation.set(0,0,0);OFC.door(0);
  PNL.set('30 ANOS','5 HORAS',false);
  show(DU);place(DU,-.4,-1.5,Math.PI,0);DU.S.look=null;setAct(DU,'sitSleep');phoneRest();HANDC.visible=false;
  cut({at:DU,h:1.22,d:2.4,az:196,el:8,fov:36,dv:2.7});
  await W(2.2);
  setAct(DU,'sitFreeze');
  await W(1.6);                                  /* 3,8 s: celular da MÃE no viva-voz */
  PH.userData.setScr('talk');PH.userData.talk=1;HUD.call('talk','MÃE','CHAMADA DE');
  setAct(DU,'sitWake');
  closeOn(DU,{h:1.28,d:1.9,az:178,el:6,fov:34,dv:2.6,face:false});
  await W(2.4);                                  /* 6,2 s: "CINCO HORAS?!" */
  HUD.call('off');PH.userData.talk=0;setAct(DU,'sitShock');
  await W(2.4);
  await W(2);
}

/* ---------- elenco da v4 lado a lado (aprovação dos personagens): Dudu 6 × 30 · Neide 36 × 60 ---------- */
async function LINE4(){
  ST('cozinha11');NARR.clear();HUD.off();stoolAt(9,9);
  show(KID4);show(DU);show(NEY);show(NE);
  place(KID4,-1.75,-1.6,.12,0);place(DU,-.6,-1.6,0,0);place(NEY,.6,-1.6,0,0);place(NE,1.8,-1.6,-.12,0);
  [KID4,DU,NEY,NE].forEach(c=>{c.S.look=null;setAct(c,'idle');});
  cut({at:[.05,.92,-1.6],d:4.1,az:0,el:2,fov:34,dv:4.1});
  await W(2);
}
