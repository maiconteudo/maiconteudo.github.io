/* ===== SHORT 5 — "SENHA DO WI-FI DA TIA" (sala do Ep.11 sem Natal · ~44 s) =====
   Dudu pede a senha · regras impossíveis (lista) · HUD TENTATIVAS ×1…×9 · roteador com raiva · adesivo "12345678" = "a de ontem" · "agora liga a TV" · loop/CTA. */
function ST(set){hideAll();useSet(set);PROPS.forEach(p=>{p.visible=false;});HP.length=0;NARR.bub=true;
  [DU,NE,ZE,MA].forEach(C=>{C.S.noSep=false;C.S.look=null;C.S.carry=null;});}
/* ---------- roteador (na parede, acima do sofá) ---------- */
const RT=(()=>{const g=new THREE.Group();
  const bx=(w,h,d,col,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),toon(col));m.position.set(x,y,z);ink(m,.006);g.add(m);return m;};
  bx(.34,.2,.07,0x2b2f3a,0,0,0);bx(.5,.025,.16,0x7a4a2a,0,-.115,.03);
  const lab=ctex(256,128,(c,w,h)=>{c.fillStyle='#fffdf2';c.fillRect(0,0,w,h);c.fillStyle='#14101a';c.font='700 24px Fredoka,Arial';c.textAlign='center';c.fillText('WI-FI · SENHA',w/2,34);c.font='700 40px "Courier New",monospace';c.fillText('12345678',w/2,82);
    c.fillStyle='#14101a';for(let i=0;i<46;i++)c.fillRect(24+i*4.4,98,(i%3)+1.2,20);});
  const st=new THREE.Mesh(new THREE.PlaneGeometry(.27,.1),new THREE.MeshBasicMaterial({map:lab}));st.position.set(.02,-.03,.037);g.add(st);
  g.userData.sticker=st;
  [-.12,0,.12].forEach((x,i)=>{const a=new THREE.Mesh(new THREE.CylinderGeometry(.008,.01,.24,8),toon(0x1a1d24));a.position.set(x,.2,0);a.rotation.z=(i-1)*-.28;ink(a,.004);g.add(a);});
  const led=[];[-.12,-.07,-.02,.03].forEach(x=>{const m=new THREE.Mesh(new THREE.SphereGeometry(.012,10,8),new THREE.MeshBasicMaterial({color:0x35e06a}));m.position.set(x,.065,.037);g.add(m);led.push(m);});
  g.userData.led=led;g.userData.rage=0;g.scale.setScalar(1.7);g.position.set(.15,1.35,-3.3);g.visible=false;scene.add(g);return g;})();
on((dt,t)=>{const r=RT.userData.rage;RT.userData.led.forEach((m,i)=>{const bad=r>0&&(Math.floor(t*6+i)%2===0);m.material.color.setHex(r>0?(bad?0xff3a2a:0x5a1a14):0x35e06a);});
  RT.position.x=.15+(r>0?Math.sin(t*70)*.006*r:0);});
/* ---------- celular do Dudu ---------- */
const PH5=mkPhone([
 (c,w,h)=>{c.fillStyle='#f4f7fb';c.fillRect(0,0,w,h);c.fillStyle='#2f6fd6';c.fillRect(0,0,w,46);c.fillStyle='#fff';c.font='700 24px Fredoka,Arial';c.textAlign='center';c.fillText('Wi-Fi da Tia',w/2,32);
   c.fillStyle='#14101a';c.font='500 20px Fredoka,Arial';c.fillText('Digite a senha',w/2,100);c.strokeStyle='#8a94a6';c.lineWidth=3;c.strokeRect(14,120,w-28,48);c.fillStyle='#14101a';for(let i=0;i<9;i++){c.beginPath();c.arc(30+i*15,144,5,0,7);c.fill();}
   c.fillStyle='#2f6fd6';c.fillRect(30,200,w-60,50);c.fillStyle='#fff';c.font='700 22px Fredoka,Arial';c.fillText('CONECTAR',w/2,233);},
 (c,w,h)=>{c.fillStyle='#fff3f0';c.fillRect(0,0,w,h);c.fillStyle='#d6342c';c.fillRect(0,0,w,46);c.fillStyle='#fff';c.font='700 24px Fredoka,Arial';c.textAlign='center';c.fillText('Wi-Fi da Tia',w/2,32);
   c.fillStyle='#d6342c';c.beginPath();c.arc(w/2,125,42,0,7);c.fill();c.fillStyle='#fff';c.font='700 66px Fredoka,Arial';c.fillText('×',w/2,148);c.fillStyle='#d6342c';c.font='700 24px Fredoka,Arial';c.fillText('SENHA',w/2,205);c.fillText('INCORRETA',w/2,236);}]);
/* ---------- HUD ---------- */
(()=>{const st=document.createElement('style');st.textContent=`#tent{left:2.6%;top:4%;min-width:calc(var(--u)*27);border-color:#ff9d2e}.vert #tent{top:6.5%}#tent b{color:#ffd29a;font-size:calc(var(--u)*5.2);white-space:nowrap}#tent b small{font-size:.42em;margin-right:.25em;opacity:.9}#tent.bump{animation:bumpx .5s}#nsign b s{flex:none}`;document.head.appendChild(st);
  const d=document.createElement('div');d.id='tent';d.className='hud9';d.innerHTML='<em>TENTATIVAS</em><b id="tentV"><small>×</small>0</b>';$('stage').appendChild(d);})();
const TNT={n:0,set(n,bump){TNT.n=n;$('tentV').innerHTML='<small>×</small>'+n;if(bump)bumpEl($('tent'));},show(on){$('tent').classList.toggle('on',on!==false);}};
const TWO5=o=>cut(Object.assign({at:[0,1.15,-.4],d:3.0,az:0,el:3,fov:38,dv:3.0},o||{}));
/* ---------- palco ---------- */
function stageS5(){
  const S=SETS.sala11;S.bg=0xe3c9a6;S.fog=[0xe3c9a6,16,44];S.hemi=[0xfff0dc,0xa48670,.74];S.sunI=.36;S.sunC=0xffe6c0;S.rim=[0xffe0b0,.25];
  NARR.clear();NARR.ghost(.5);ST('sala11');HUD.off();NARR.bub=false;
  S.group.children.forEach(o=>{if(o.position&&Math.abs(o.position.y-2.8)<.05&&o.rotation&&Math.abs(o.rotation.x)>1)o.visible=false;});
  SALA.tree.visible=false;SALA.fio.forEach(e=>{e.b.visible=false;e.gl.visible=false;});SALA.gl.intensity=0;SALA.tl.intensity=0;
  S.group.children.forEach(o=>{const p=o.position;if(p&&p.x>2.0&&p.z<-1.8&&p.z>-3.2&&p.y<.5&&o.geometry)o.visible=false;});
  place(NE,-.8,-.5,0);faceTo(NE,-.8,10);show(NE);place(DU,.7,-.5,0);faceTo(DU,.7,10);show(DU);
  RT.visible=true;RT.userData.rage=0;PH5.userData.scr(0);PH5.userData.vib=0;
  setAct(DU,'tphone');phHold(PH5,DU,1,-.02,.02,.1,0,0,0);DU.S.look=null;setAct(NE,'idle');NE.S.look=null;
  TNT.set(0);TNT.show(false);
}
async function T5(){
  stageS5();await W(.2);
  /* A · gancho */
  TWO5();TNT.show(true);
  await say(DU,'s5_01');
  /* B · as regras impossíveis */
  closeOn(NE,{h:1.3,d:2.0,az:0,el:3,fov:34,dv:2.3,free:true});TNT.show(false);
  const a2=say(NE,'s5_02');LIFE.gesture(NE,'explain',2.5);
  NARR.list({rows:[['1','NOME DO CACHORRO'],['2','TUDO JUNTO'],['3','MAIÚSCULA NO MEIO'],['4','ANO QUE ELE NASCEU'],['5','PONTO NO FINAL']],y:'8%',h:20,dur:6.6,hold:.2});
  await a2;
  /* C · "só falta um dicionário, um cartório e o cachorro" */
  closeOn(DU,{h:1.35,d:2.2,az:0,el:3,fov:34,dv:2.4,free:true});setAct(DU,'hold',{hold:'shock'});DU.S.look='cam';
  await nar('s5_03');
  /* D · a senha não entrou */
  setAct(DU,'tphone');DU.S.look=null;phHold(PH5,DU,1,-.02,.02,.1,0,0,0);
  const hp=new THREE.Vector3();DU.ARM[1].hand.getWorldPosition(hp);
  cut({at:[hp.x,hp.y+.03,hp.z],d:1.5,az:0,el:2,fov:34,dv:1.5,free:true});TNT.show(true);
  const a4=say(DU,'s5_04');await W(.5);PH5.userData.scr(1);sfx('error',.6);TNT.set(1,true);PH5.userData.vib=1;await W(.35);PH5.userData.vib=0;await a4;
  /* E · tenta de novo, com carinho */
  TWO5();setAct(NE,'hold',{hold:'proud'});NE.S.look=DU;
  const a5=say(NE,'s5_05');
  for(let i=2;i<=4;i++){await W(.6);PH5.userData.scr(0);await W(.12);PH5.userData.scr(1);sfx('error',.5);TNT.set(i,true);}
  await a5;
  /* F · tentativa nove — o wi-fi também tá com raiva */
  cut({at:[.15,1.2,-3.3],d:3.0,az:0,el:2,fov:36,dv:3.2});
  const a6=nar('s5_06');
  for(let i=5;i<=9;i++){await W(.38);sfx('error',.4);TNT.set(i,true);if(i===6){RT.userData.rage=1;NARR.tag('WI-FI: COM RAIVA',{P:()=>[.15,2.05,-3.3],dur:2.2});}}
  await a6;RT.userData.rage=0;
  /* G · achei no adesivo do roteador */
  TWO5();setAct(DU,'hold',{hold:'cheer'});DU.S.look='cam';NE.S.look=null;setAct(NE,'idle');
  const a7=say(DU,'s5_07');await W(.9);
  cut({at:[.17,1.32,-3.3],d:1.3,az:0,el:1,fov:34,dv:1.35,free:true});sfx('ding',.6);await a7;
  /* H · essa é a de ontem */
  TWO5({at:[0,1.3,-.6]});NARR.stamp('A DE ONTEM',{col:'#d6342c',rot:-8,y:22,size:.85});
  setAct(NE,'shrug');NE.S.look='cam';setAct(DU,'idle');DU.S.look=null;
  await say(NE,'s5_08');
  /* I · a senha de hoje só a tia sabe */
  setAct(DU,'idle');DU.S.look=NE;TWO5();
  const a9=nar('s5_09');await W(1.3);NARR.tag('SENHA DE HOJE: ???',{C:NE,head:true,dur:2.4});await a9;
  /* J · agora liga a TV */
  closeOn(NE,{h:1.3,d:2.1,az:0,el:3,fov:34,dv:2.3,free:true});setAct(NE,'hold',{hold:'point'});NE.S.look='cam';
  await say(NE,'s5_10');
  /* K · socorro */
  closeOn(DU,{h:1.35,d:2.1,az:0,el:3,fov:34,dv:2.3,free:true});setAct(DU,'hold',{hold:'shock'});DU.S.look='cam';TNT.show(true);$('tentV').innerHTML='∞';bumpEl($('tent'));
  await say(DU,'s5_11');
  /* L · CTA + loop (volta ao celular e à primeira pergunta) */
  setAct(DU,'tphone');phHold(PH5,DU,1,-.02,.02,.1,0,0,0);PH5.userData.scr(0);setAct(NE,'idle');NE.S.look=null;TNT.set(0);
  TWO5();
  const a12=nar('s5_12');NARR.sign({title:'COMENTA AÍ',label:'A SENHA DE WI-FI MAIS DIFÍCIL?',y:'15%',dur:3.6});await a12;await W(.5);
}
