/* ===== SHORT 3 — "O CLIENTE QUE NÃO ATENDE" (família ep9: cidade + moto + Tales; kit NARR/LIFE do Ep.10) ===== */
const GX=GTA,SZ=CZ1;                               // portão laranja do Tales / calçada
const bumpEl=e=>{e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump');};
/* ---------- celulares: tela de mapa (Tales) e tela de chamada (Dudu) ---------- */
function mkPh(kind){const g=new THREE.Group();
  const b=new THREE.Mesh(new THREE.BoxGeometry(.11,.2,.016),toon(0x14101a));ink(b,.005);g.add(b);
  const tx=ctex(160,290,(c,w,h)=>{
    if(kind==='map'){c.fillStyle='#d9efcf';c.fillRect(0,0,w,h);c.fillStyle='#fff';[[0,70,w,14],[0,150,w,10],[0,215,w,14],[30,0,12,h],[92,0,10,h],[132,0,14,h]].forEach(r=>c.fillRect(...r));
      c.fillStyle='#bfe3f7';c.fillRect(100,170,60,60);
      c.strokeStyle='#ff7a1a';c.lineWidth=5;c.setLineDash([9,8]);c.beginPath();c.moveTo(34,52);c.lineTo(34,150);c.lineTo(110,150);c.lineTo(110,196);c.stroke();c.setLineDash([]);
      c.fillStyle='#ff7a1a';c.beginPath();c.arc(34,46,17,0,7);c.fill();c.fillStyle='#fff';c.font='700 18px Fredoka,Arial';c.textAlign='center';c.fillText('M',34,53);
      c.fillStyle='#2f6fd6';c.beginPath();c.arc(110,208,15,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=4;c.stroke();
      c.fillStyle='#14101a';c.fillRect(0,236,w,54);c.fillStyle='#fff';c.font='700 26px Fredoka,Arial';c.fillText('800 m · 3 min',w/2,274);}
    else{c.fillStyle='#14101a';c.fillRect(0,0,w,h);c.fillStyle='#2fd26a';c.beginPath();c.arc(w/2,115,46,0,7);c.fill();c.fillStyle='#fff';c.font='700 30px Fredoka,Arial';c.textAlign='center';c.fillText('CLIENTE',w/2,208);c.font='500 22px Fredoka,Arial';c.fillText('chamando…',w/2,240);}});
  const sc=new THREE.Mesh(new THREE.PlaneGeometry(.098,.18),new THREE.MeshBasicMaterial({map:tx}));sc.position.set(0,0,.0085);g.add(sc);
  g.scale.setScalar(2.2);g.visible=false;scene.add(g);return g;}
const PHT=mkPh('map'),PHD=mkPh('call');
/* mãos: o celular acompanha a mão (posição mundo) com rotação própria */
const _ph=new THREE.Vector3();
const PHH=[];                                            // [{o,C,i,dx,dy,dz,rx,ry,rz}]
on(()=>{for(const h of PHH){h.C.ARM[h.i].hand.getWorldPosition(_ph);h.o.position.set(_ph.x+h.dx,_ph.y+h.dy,_ph.z+h.dz);h.o.rotation.set(h.rx,h.ry,h.rz);
  if(h.o.userData.vib>0){const t=simT;h.o.position.x+=Math.sin(t*95)*.006*h.o.userData.vib;h.o.position.y+=Math.cos(t*83)*.004*h.o.userData.vib;}}});
function phHold(o,C,i,dx,dy,dz,rx,ry,rz){const k=PHH.findIndex(h=>h.o===o);if(k>=0)PHH.splice(k,1);PHH.push({o,C,i,dx,dy,dz,rx:rx||0,ry:ry||0,rz:rz||0});o.visible=true;}
function phOff(o){const k=PHH.findIndex(h=>h.o===o);if(k>=0)PHH.splice(k,1);o.visible=false;}
async function ring(o,sec){o.userData.vib=1;sfx('ding',.5);await W(sec||.35);o.userData.vib=0;}
/* poses de celular (acts próprios): esquerda do personagem = braço 1 (uL/fL), direita = braço 0 (uR/fR) */
ACTS.tphone={dur:Infinity,talkOK:1,f:(t,C)=>Object.assign({},idleF(t,C),{side:0,uR:70,fR:120,lean:8,htilt:6,mouth:'smile',eyes:'open',lid:.3,lookY:-.75,ba:6,by:-2})};
ACTS.dcall={dur:Infinity,talkOK:1,f:(t,C)=>Object.assign({},idleF(t,C),{side:0,uR:95,fR:170,lean:2,htilt:-5,mouth:'smile',eyes:'open'})};
/* ---------- HUD: ligações (cresce) e olhadas pra cima (fica zerada) ---------- */
(()=>{const st=document.createElement('style');st.textContent=`#lig,#cima{left:2.6%;min-width:calc(var(--u)*27)}#lig{top:4%;border-color:#ff6a5a}#cima{top:calc(4% + var(--u)*11.2);border-color:#8ff0ff}.vert #lig{top:6.5%}.vert #cima{top:calc(6.5% + var(--u)*13.2)}
#lig b,#cima b{font-size:calc(var(--u)*5.2);white-space:nowrap}#lig b{color:#ffb4a8}#cima b{color:#8ff0ff}#lig b small,#cima b small{font-size:.42em;margin-right:.25em;opacity:.9}#lig.bump,#cima.bump{animation:bumpx .5s}#nsign b s{flex:none}`;document.head.appendChild(st);
  const mk=(id,l,v)=>{const d=document.createElement('div');d.id=id;d.className='hud9';d.innerHTML='<em>'+l+'</em><b id="'+id+'V"><small>×</small>'+v+'</b>';$('stage').appendChild(d);};mk('lig','LIGAÇÕES',0);mk('cima','OLHOU PRA CIMA',0);})();
const LIG={n:0,set(n,bump){LIG.n=n;$('ligV').innerHTML='<small>×</small>'+n;if(bump)bumpEl($('lig'));},show(on){$('lig').classList.toggle('on',on!==false);},showC(on){$('cima').classList.toggle('on',on!==false);}};
/* voz do aplicativo: banner de notificação no topo + voz E + legenda */
function appSay(id,app,body){window.__sfxlog.push(['voice',+(simT+.3).toFixed(3),id]);NARR.notif({app,body,dur:VOICE.durs[id]+.35,y:'4%'});showCap(SCRIPT[id],VOICE.durs[id]+.3,'',false);return sleep(VOICE.durs[id]+.5);}
/* ---------- palco ---------- */
function stageS3(){
  stageBase();setDusk(.1);night(false);traffic({av:false,rn:false,rs:false,r:false});
  NARR.clear();NARR.ghost(.5);NARR.bub=false;look(DU,'ent9b');
  show(TA);place(TA,GX-.95,SZ,0);faceCam(TA);
  show(DU);place(DU,GX+.95,SZ,0);faceCam(DU);
  motoAt(GX+3.6,-43.6,Math.PI/2);
  PHT.visible=false;PHD.visible=false;PHH.length=0;PHT.userData.vib=0;PHD.userData.vib=0;
  LIG.set(0);LIG.show(false);LIG.showC(false);
}
const TWO=(o)=>cut(Object.assign({at:[GX,1.15,SZ],d:3.0,az:0,el:3,fov:40},o||{}));
const LIGL=t=>{$('lig').firstChild.textContent=t;};
const near=(C,o)=>closeOn(C,Object.assign({az:0,d:2.1,h:1.3,el:3},o||{}));
/* ---------- a cena ---------- */
async function T3(){
  stageS3();
  setAct(TA,'tphone');phHold(PHT,TA,1,-.02,.02,.1,0,0,0);TA.S.look=null;
  setAct(DU,'dcall');phHold(PHD,DU,1,-.07,.02,.12,0,0,0);DU.S.look='cam';
  await W(.2);
  /* A · gancho: Dudu na porta, ligando; o cliente do lado, olhando o mapa */
  TWO({d:3.2});LIG.show(true);
  const a1=say(DU,'s3_01');await W(.25);LIG.set(1,true);ring(PHT,.5);NARR.tag('MOTOBOY',{C:DU,head:true,dur:1.4});NARR.tag('CLIENTE',{C:TA,head:true,dur:1.4});await a1;
  /* B · "o mapa diz que ele tá longe" */
  TWO({d:3.0,at:[GX-.1,1.2,SZ]});
  const a2=say(TA,'s3_02');await W(.9);LIG.set(2,true);ring(PHT,.5);await a2;
  /* C · o mapa não tem janela — macro na tela, depois abre pra mostrar o Dudu ao lado */
  const hp=new THREE.Vector3();TA.ARM[1].hand.getWorldPosition(hp);
  cut({at:[hp.x+.02,hp.y+.05,hp.z],d:1.5,az:0,el:2,fov:36});
  const a3=nar('s3_03');await W(.8);
  go({at:[GX,1.2,SZ],d:3.4,az:0,el:3,fov:40});LIG.set(3,true);ring(PHT,.5);await a3;
  /* D · "tô aqui! na sua frente!" */
  near(DU,{d:2.4});setAct(DU,'hold',{hold:'shock'});phOff(PHD);
  const a4=say(DU,'s3_04');await W(.5);LIG.set(4,true);ring(PHT,.4);await a4;
  /* E · voz do aplicativo */
  setAct(DU,'hold',{hold:'angry'});DU.S.look='cam';
  TWO({d:3.0});
  const a5=appSay('s3_05','APP DE ENTREGA','MOTOBOY A 800 m · CHEGADA EM 3 MIN');await W(2.2);LIG.set(5,true);ring(PHT,.4);await a5;
  /* F · cinco ligações, zero olhadas pra cima */
  LIG.showC(true);near(TA,{d:2.4,az:0});
  const a6=nar('s3_06');await W(1.8);bumpEl($('cima'));await a6;
  /* G · finalmente olha pra cima */
  near(TA,{d:1.9,h:1.35});setAct(TA,'hold',{hold:'shock'});TA.S.look='cam';sfx('boing',.7);
  const a7=say(TA,'s3_07');$('cimaV').innerHTML='<small>×</small>1';bumpEl($('cima'));await a7;
  /* H · "há seis minutos." */
  near(DU,{d:1.9,h:1.4});setAct(DU,'hold',{hold:'angry'});DU.S.look='cam';LIGL('ESPERANDO');LIG.set(6,true);$('ligV').innerHTML='6<small style="margin-left:.15em">min</small>';
  const a8=say(DU,'s3_08');await a8;
  /* I · app × realidade × gorjeta */
  TWO({d:3.4,at:[GX,1.55,SZ]});LIG.show(false);LIG.showC(false);setAct(TA,'idle');TA.S.look=DU;
  const a9=nar('s3_09');NARR.list({rows:[['APP','3 MIN'],['REALIDADE','6 MIN'],['GORJETA','R$ 0,00']],hot:[1,2],y:'9%',h:16,keep:true});await a9;NARR.listOff();
  /* J · novo pedido do mesmo cliente */
  TWO({d:3.1,at:[GX,1.45,SZ]});setAct(TA,'tphone');TA.S.look=null;setAct(DU,'dcall');phHold(PHD,DU,1,-.07,.02,.12,0,0,0);phHold(PHT,TA,1,-.02,.02,.1,0,0,0);
  const a10=appSay('s3_10','NOVO PEDIDO','MESMO CLIENTE · PORTÃO LARANJA');await a10;
  /* K · "de novo?" */
  near(DU,{d:2.0,h:1.4});setAct(DU,'shrug');DU.S.look='cam';phOff(PHD);
  const a11=say(DU,'s3_11');await a11;
  /* L · CTA + loop (de novo ele ligando e o cliente no mapa) */
  setAct(DU,'dcall');phHold(PHD,DU,1,-.07,.02,.12,0,0,0);LIG.set(1);LIGL('LIGAÇÕES');LIG.show(true);
  TWO({d:3.2,at:[GX,1.5,SZ]});ring(PHT,.5);
  const a12=nar('s3_12');NARR.sign({title:'COMENTA AÍ',label:'JÁ ESPEROU O MOTOBOY OLHANDO O MAPA?',y:'15%',dur:3.6});await a12;await W(.5);
}
