/* ===== SHORT 6 — "AMIGO SECRETO DO CHEFE" (escritório do Ep.11 sem Natal, de dia · ~40 s) =====
   Dudu tira o chefe · orçamento R$ 30 estoura (HUD) · caneca embrulhada · etiqueta "Para Vera, 2022" (caminho da caneca) · Marcão: "ano que vem eu tiro o Dudu" · loop/CTA. */
const VE=vera;
function ST(set){hideAll();useSet(set);PROPS.forEach(p=>{p.visible=false;});HP.length=0;PHH.length=0;NARR.bub=true;
  [DU,NE,ZE,MA,VE].forEach(C=>{C.S.noSep=false;C.S.look=null;C.S.carry=null;});}
/* ---------- poses: oferecer o presente (braço à frente) ---------- */
ACTS.give={dur:Infinity,talkOK:1,f:(t,C)=>Object.assign({},idleF(t,C),{side:0,uR:42,fR:92,lean:3,htilt:-3,mouth:'smile',eyes:'open'})};
/* ---------- adereços ---------- */
const SLIP=(()=>{const g=new THREE.Group();
  const m=new THREE.Mesh(new THREE.PlaneGeometry(.19,.13),new THREE.MeshBasicMaterial({side:THREE.DoubleSide,map:ctex(190,130,(c,w,h)=>{c.fillStyle='#fffdf0';c.fillRect(0,0,w,h);c.strokeStyle='#cfc7a8';c.lineWidth=3;c.strokeRect(2,2,w-4,h-4);
    c.fillStyle='#14101a';c.font='700 44px "Comic Sans MS",Fredoka,Arial';c.textAlign='center';c.fillText('CHEFE',w/2,76);c.strokeStyle='#d6342c';c.lineWidth=4;c.beginPath();c.moveTo(34,92);c.lineTo(w-34,88);c.stroke();})}));
  g.add(m);g.visible=false;scene.add(g);return g;})();
const GIFT=(()=>{const g=new THREE.Group();
  const bx=(w,h,d,col,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),toon(col));m.position.set(x,y,z);ink(m,.006);g.add(m);return m;};
  bx(.26,.2,.26,0xd6342c,0,0,0);bx(.045,.205,.265,0xfff4d6,0,0,0);bx(.265,.205,.045,0xfff4d6,0,0,0);
  [-1,1].forEach(s=>{const b=new THREE.Mesh(new THREE.SphereGeometry(.05,12,10),toon(0xfff4d6));b.scale.set(1,.55,.7);b.position.set(s*.045,.125,0);b.rotation.z=s*.5;ink(b,.005);g.add(b);});
  g.userData.top=.1;g.visible=false;scene.add(g);return g;})();
const MUG=(()=>{const g=new THREE.Group();
  const body=new THREE.Mesh(new THREE.CylinderGeometry(.062,.056,.115,22),toon(0xffffff));ink(body,.005);g.add(body);
  const band=new THREE.Mesh(new THREE.CylinderGeometry(.0635,.0575,.03,22),toon(0x2f7d6a));band.position.y=-.02;g.add(band);
  const hd=new THREE.Mesh(new THREE.TorusGeometry(.034,.0105,8,16,Math.PI*1.05),toon(0xffffff));hd.position.set(.064,0,0);hd.rotation.z=-Math.PI/2*1.05+Math.PI*.05;ink(hd,.004);g.add(hd);
  const top=new THREE.Mesh(new THREE.CircleGeometry(.052,20),new THREE.MeshBasicMaterial({color:0x5a3a22}));top.rotation.x=-Math.PI/2;top.position.y=.0575;g.add(top);
  const lg=new THREE.Mesh(new THREE.PlaneGeometry(.075,.032),new THREE.MeshBasicMaterial({transparent:true,map:ctex(150,64,(c,w,h)=>{c.fillStyle='#2f7d6a';c.font='700 36px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('AURORA',w/2,h/2+2);})}));lg.position.set(0,.012,.0628);g.add(lg);
  const st=new THREE.Mesh(new THREE.PlaneGeometry(.1,.056),new THREE.MeshBasicMaterial({map:ctex(200,112,(c,w,h)=>{c.fillStyle='#fff7a8';c.fillRect(0,0,w,h);c.strokeStyle='#c9bd5a';c.lineWidth=3;c.strokeRect(2,2,w-4,h-4);
    c.fillStyle='#1a1d6a';c.font='700 34px "Comic Sans MS",Fredoka,Arial';c.textAlign='center';c.fillText('Para Vera',w/2,46);c.font='700 40px "Comic Sans MS",Fredoka,Arial';c.fillText('2022',w/2,92);})}));
  st.rotation.x=Math.PI/2;st.position.y=-.0585;g.add(st);
  g.userData.up=0;g.visible=false;g.scale.setScalar(1.9);scene.add(g);return g;})();
/* ---------- HUD: orçamento ---------- */
(()=>{const st=document.createElement('style');st.textContent=`#orc{left:2.6%;top:4%;min-width:calc(var(--u)*34);border-color:#35e06a}.vert #orc{top:6.5%}#orc b{color:#9af0b4;font-size:calc(var(--u)*5);white-space:nowrap}#orc.neg{border-color:#ff3a2a}#orc.neg b{color:#ff6a58}#orc.bump{animation:bumpx .5s}#nsign b s{flex:none}`;document.head.appendChild(st);
  const d=document.createElement('div');d.id='orc';d.className='hud9';d.innerHTML='<em>ORÇAMENTO</em><b id="orcV">R$ 30,00</b>';$('stage').appendChild(d);})();
const ORC={v:30,fmt:v=>(v<0?'−':'')+'R$ '+Math.abs(v).toFixed(2).replace('.',','),
  set(v,bump){ORC.v=v;$('orcV').textContent=ORC.fmt(v);$('orc').classList.toggle('neg',v<0);if(bump)bumpEl($('orc'));},
  to(v,dur){const a=ORC.v;return anim(dur||.5,u=>ORC.set(a+(v-a)*u),EZ);},
  show(on){$('orc').classList.toggle('on',on!==false);}};
const TWO6=o=>cut(Object.assign({at:[0,1.15,-.1],d:3.0,az:0,el:3,fov:38,dv:3.0},o||{}));
const AX=-.72,BX=.72,ZZ=-.1;   /* posições do par */
/* ---------- palco ---------- */
function stageS6(){
  const S=SETS.escritorio;S.bg=0xcfd8ea;S.fog=[0xcfd8ea,18,50];S.hemi=[0xfff4e6,0x9a94a6,.86];S.sunI=.5;S.sunC=0xfff0d8;S.rim=[0xffe8c8,.28];S.fill=[0xffe2b8,.12];
  NARR.clear();NARR.ghost(.5);ST('escritorio');HUD.off();NARR.bub=false;
  POSTIT.visible=false;DRAW.visible=false;MONL.intensity=.2;LAMPL.intensity=.3;OFC.door(0);OFC.clock(14,0);
  [DU,MA,VE].forEach(C=>show(C,false));
  show(DU);place(DU,AX,ZZ,0);faceTo(DU,AX,10);DU.S.look=null;setAct(DU,'idle');
  SLIP.visible=false;GIFT.visible=false;MUG.visible=false;ORC.set(30);ORC.show(false);
}
async function T6(){
  stageS6();await W(.2);
  /* A · gancho: tirou o chefe */
  place(DU,0,ZZ,0);faceTo(DU,0,10);
  setAct(DU,'tphone');phHold(SLIP,DU,1,-.01,.04,.1,0,0,0);DU.S.look=null;
  closeOn(DU,{h:1.3,d:2.0,az:0,el:3,fov:34,dv:2.3,free:true});
  NARR.tag('AMIGO SECRETO',{C:DU,head:true,dur:2.3});
  const a1=say(DU,'s6_01');await W(.9);
  setAct(DU,'hold',{hold:'shock'});DU.S.look='cam';sfx('sting',.5);await a1;
  /* B · orçamento trinta reais, para o homem que tem tudo */
  place(DU,AX,ZZ,0);faceTo(DU,AX,10);show(MA);place(MA,BX,ZZ-.9,0);faceTo(MA,BX,10);setAct(MA,'idle');MA.S.look=DU;setAct(DU,'idle');DU.S.look=null;
  TWO6({at:[0,1.15,-.5]});ORC.show(true);ORC.set(30,true);sfx('ding',.5);
  const a2=nar('s6_02');await W(.7);NARR.tag('CHEFE',{C:MA,head:true,dur:2.4});await a2;
  /* C · Vera: dá uma caneca */
  show(MA,false);show(VE);place(VE,BX,ZZ,0);faceTo(VE,BX,10);setAct(VE,'idle');VE.S.look=DU;DU.S.look=VE;
  TWO6();LIFE.gesture(VE,'explain',2.2);
  await say(VE,'s6_03');
  /* D · a conta: 24,90 + 4,00 + 3,50 → −2,40 */
  show(VE,false);DU.S.look='cam';setAct(DU,'idle');
  closeOn(DU,{h:1.25,d:2.2,az:0,el:3,fov:34,dv:2.5,free:true});
  const dn=VOICE.durs['s6_04'];const a4=nar('s6_04');
  NARR.list({rows:[['CANECA','24,90'],['EMBRULHO','4,00'],['CARTÃO','3,50']],y:'24%',h:15,dur:dn-.4,hot:[],hold:.2});
  await W(dn*.28);ORC.to(5.1,.45);sfx('cash',.6);
  await W(dn*.27);ORC.to(-2.4,.5);sfx('error',.6);setAct(DU,'hold',{hold:'shock'});NARR.stamp('ESTOUROU',{col:'#d6342c',rot:-7,y:36,size:.8});
  await a4;
  /* E · "seu amigo secreto mandou isso" */
  ORC.show(false);NARR.listOff();
  setAct(DU,'give');holdOut(GIFT);phHold(GIFT,DU,1,0,.05,.16,0,.35,0);GIFT.visible=true;
  show(MA);place(MA,BX,ZZ,0);faceTo(MA,BX,10);setAct(MA,'idle');MA.S.look=DU;DU.S.look=MA;
  TWO6();
  await say(DU,'s6_05');
  /* F · uma caneca, que surpresa */
  phOff(GIFT);GIFT.visible=false;DU.S.look=null;setAct(DU,'idle');
  setAct(MA,'give');phHold(GIFT,MA,1,0,.05,.16,0,-.35,0);GIFT.visible=true;MA.S.look='cam';
  closeOn(MA,{h:1.3,d:2.1,az:0,el:3,fov:34,dv:2.4,free:true});
  const a6=say(MA,'s6_06');await W(.55);
  phOff(GIFT);GIFT.visible=false;sfx('pop',.7);sfx('paper',.5);phHold(MUG,MA,1,0,.09,.14,0,-.2,0);MUG.visible=true;
  await a6;
  /* G · etiqueta por baixo: Para Vera, 2022 (caminho da caneca) */
  const dn7=VOICE.durs['s6_07'];const a7=nar('s6_07');
  const mh=new THREE.Vector3();MA.ARM[1].hand.getWorldPosition(mh);
  phHold(MUG,MA,1,0,.12,.17,-Math.PI/2,0,0);
  cut({at:[mh.x,mh.y+.14,mh.z+.17],d:.95,az:0,el:0,fov:34,dv:1.0,free:true});sfx('whoosh',.5);
  await W(dn7*.45);
  NARR.list({rows:[['VERA','2022'],['FINANCEIRO','2023'],['RH','2024'],['TI','2025'],['VENDAS','2025'],['CHEFE','HOJE']],y:'10%',h:14,dur:dn7*.55+1.0,hot:[5],hold:.3});
  await a7;
  /* H · Vera: essa caneca é minha */
  NARR.listOff();phHold(MUG,MA,1,0,.09,.14,0,-.2,0);
  show(VE);place(VE,AX,ZZ,0);faceTo(VE,AX,10);setAct(VE,'hold',{hold:'point'});VE.S.look=MUG;MA.S.look=VE;
  TWO6();
  await say(VE,'s6_08');
  /* I · ano que vem eu tiro o Dudu */
  show(VE,false);setAct(MA,'give');MA.S.look='cam';
  closeOn(MA,{h:1.3,d:2.0,az:0,el:3,fov:34,dv:2.3,free:true});
  const a9=say(MA,'s6_09');await W(dn*.0+1.9);setAct(MA,'hold',{hold:'proud'});await a9;
  /* J · CTA + loop (volta ao papelzinho) */
  phOff(MUG);MUG.visible=false;show(MA,false);
  place(DU,0,ZZ,0);faceTo(DU,0,10);setAct(DU,'tphone');phHold(SLIP,DU,1,-.01,.04,.1,0,0,0);DU.S.look=null;
  closeOn(DU,{h:1.3,d:2.0,az:0,el:3,fov:34,dv:2.3,free:true});
  const a10=nar('s6_10');NARR.sign({title:'COMENTA AÍ',label:'O PRESENTE MAIS RECICLADO?',y:'15%',dur:3.6});await a10;await W(.5);
}
