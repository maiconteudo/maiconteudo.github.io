/* ===== EPISÓDIO 5 — "Vida de Dudu: Quem Foi?" (primeiro dia, elevador) ===== */
const W=s=>sleep(s);
const DM=o=>{if(o.d)o=Object.assign({},o,{d:o.d*(o.d<6?1.32:1.12)});return o;};
const cut=o=>shot(Object.assign({},DM(o),{cut:true}));
const go=o=>shot(Object.assign({},DM(o),{cut:false}));
const cutR=o=>shot(Object.assign({},o,{cut:true}));
const EZ=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
function on(f){everyFrame.push(f);return f;}
function off(f){const i=everyFrame.indexOf(f);if(i>=0)everyFrame.splice(i,1);}
const DU=dudu,NE=neide,ZE=ze,MA=marcao,VE=vera;
const setMood=(C,m)=>{C.S.mood=m;};
/* pensamento: voz sem boca, legenda em itálico */
const think=id=>{window.__sfxlog.push(['voice',+simT.toFixed(3),id]);showCap(SCRIPT[id],VOICE.durs[id],'',true);return sleep(VOICE.durs[id]+.1);};
const sayE=id=>{window.__sfxlog.push(['voice',+simT.toFixed(3),id]);showCap(SCRIPT[id],VOICE.durs[id],'',false);return sleep(VOICE.durs[id]+.1);};
/* HUD */
const CL=['TRANQUILO','ESTRANHO','CONSTRANGEDOR','INSUPORTÁVEL'];
function clima(l,txt){const c=$('clima');c.classList.remove('l1','l2','l3','l4');c.classList.add('on','l'+l);$('cl').textContent=txt||CL[l-1];
  const u=c.querySelectorAll('.seg u');u.forEach(x=>x.classList.remove('pop'));void c.offsetWidth;if(u[l-1])u[l-1].classList.add('pop');}
function climaOff(){$('clima').classList.remove('on');}
function clockShow(v){$('clock').classList.toggle('on',v);}
function clockTxt(t){$('ck').textContent=t;}
function flr(n,snd){ELV.floor(String(n));$('fln').textContent=n;$('fl').classList.add('on');if(snd!==false)sfx('tick',.7);}
function flrOff(){$('fl').classList.remove('on');}
function shades(C,k){const sg=C.shadesG;if(!sg)return;sg.position.set(0,.205+(.016-.205)*k,.246+(.312-.246)*k);sg.rotation.x=-.58*(1-k);}
/* adereços */
function mkCup(){const g=new THREE.Group();const c=new THREE.Mesh(new THREE.CylinderGeometry(.05,.037,.12,14),toon(0xffffff));ink(c,.008);g.add(c);
  const sl=new THREE.Mesh(new THREE.CylinderGeometry(.052,.052,.04,14),toon(0xb5603a));sl.position.y=-.005;ink(sl,.006);g.add(sl);
  const lid=new THREE.Mesh(new THREE.CylinderGeometry(.054,.054,.014,14),toon(0x3a2418));lid.position.y=.066;g.add(lid);return g;}
function mkPot(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.CylinderGeometry(.14,.125,.13,18),toon(0x8a4a2c));ink(b,.01);g.add(b);
  const lid=new THREE.Mesh(new THREE.SphereGeometry(.14,16,8,0,TAU,0,Math.PI/2),toon(0xb9bfc8));lid.position.y=.065;lid.scale.set(1,.45,1);ink(lid,.008);g.add(lid);
  const kn=new THREE.Mesh(new THREE.SphereGeometry(.028,10,8),toon(0x3a2418));kn.position.y=.13;g.add(kn);
  for(const s of[-1,1]){const h=new THREE.Mesh(new THREE.TorusGeometry(.04,.012,8,12),toon(0x3a2418));h.position.set(s*.15,0,0);h.rotation.y=Math.PI/2;g.add(h);}
  const lb=new THREE.Mesh(new THREE.PlaneGeometry(.17,.07),new THREE.MeshLambertMaterial({map:ctex(170,70,(c,W,H)=>{c.fillStyle='#f6edd6';c.fillRect(0,0,W,H);c.fillStyle='#8a3a22';c.font='700 30px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('FEIJOADA',W/2,H/2+1);})}));lb.position.set(0,-.005,.131);g.add(lb);return g;}
function mkEggs(){const g=new THREE.Group();const tb=new THREE.Mesh(new THREE.BoxGeometry(.3,.05,.2),new THREE.MeshLambertMaterial({color:0xcfe7f5}));tb.position.y=-.02;ink(tb,.008);g.add(tb);
  for(let i=0;i<6;i++){const e=new THREE.Mesh(new THREE.SphereGeometry(.05,12,10),toon(0xfff8ea));e.scale.set(1,1.2,1);e.position.set(-.09+(i%3)*.09,.045,-.045+Math.floor(i/3)*.09);ink(e,.006);g.add(e);}return g;}
const PR={cup:mkCup(),pot:mkPot(),eggs:mkEggs()};
function giveProps(opt){opt=opt||{};
  [DU,NE,MA,ZE,VE].forEach(c=>{detachProps(c);if(c.propR){c.pel.remove(c.propR.obj);c.propR=null;}c.S.carry=null;});
  if(opt.cup!==false){DU.pel.add(PR.cup);DU.propR={obj:PR.cup,off:[0,-.01,.07]};}
  if(opt.pot!==false){attachBoth(NE,PR.pot,[0,-.02,.17],null);NE.S.carry='box';}
  if(opt.eggs!==false){attachBoth(MA,PR.eggs,[0,-.02,.2],null);MA.S.carry='box';}}
function dropCup(){if(DU.propR){DU.pel.remove(DU.propR.obj);DU.propR=null;}}
function dropEggs(){detachProps(MA);MA.S.carry=null;}
function stageBase(){
  hideAll();useSet('elevador');ELV.cutOK=false;ELV.where('lobby');ELV.door(0);ELV.floor('T');ELV.setSign('12º ANDAR');
  [DU,NE,ZE,MA,VE].forEach(c=>{show(c);c.S.frozen=false;c.S.carry=null;c.S.look=null;c.S.mood=null;c.S.stars=false;detachProps(c);c.P.rot=0;c.SPR.rot&&c.SPR.rot.snap(0);setAct(c,'idle');c.S.speed=1;c.S.noSep=false;});
  look(DU,'base');shades(DU,0);
  [ELV.tb,ELV.gb,ELV.bg,ELV.wigP].forEach(o=>o.visible=false);ELV.shoes.forEach(s=>s.visible=false);
  ZE.LEG.forEach(l=>l.shoe.visible=true);if(ZE.toupee){ZE.toupee.visible=true;ZE.toupee.rotation.y=0;}
  show(VE,false);show(ZE,false);show(NE,false);show(MA,false);
  climaOff();flrOff();clockShow(false);clockTxt('SEG 8:57');giveProps();
}
/* rota por pontos (sem parar em cada ponto) */
function route(C,pts,speed){let i=0;const pr=setAct(C,'walk',{to:pts[0],speed:speed||1});
  if(pts.length>1){const f=on(()=>{const S=C.S;if(S.act!=='walk'){off(f);return;}if(i<pts.length-1&&Math.hypot(pts[i][0]-S.x,pts[i][1]-S.z)<.32){i++;S.walkTarget=pts[i];}if(i>=pts.length-1)off(f);});}
  return pr;}
const ROW={MA:[-1.05,.2],DU:[0,.2],NE:[1.05,.2]};
function rowPlace(){place(MA,ROW.MA[0],ROW.MA[1],0);place(DU,ROW.DU[0],ROW.DU[1],0);place(NE,ROW.NE[0],ROW.NE[1],0);}
const wideRow=(o)=>cut(Object.assign({at:[0,1.05,.2],d:4.3,az:0,el:3,fov:38,rate:0},o||{}));
const closeOn=(C,o)=>cut(Object.assign({at:C,h:1.2,d:2.5,az:0,el:3,fov:34,rate:0},o||{}));
/* ===== CENA 0: o gancho ===== */
async function s0(){
  stageBase();ELV.cutOK=true;ELV.where('lobby');ELV.door(0);flr(3,false);$('fl').classList.remove('on');
  show(DU);show(NE);show(MA);rowPlace();
  setAct(NE,'hum');NE.S.carry='box';setAct(DU,'idle');setAct(MA,'idle');
  wideRow({rate:0});
  await W(.35);
  sfx('pum',1);onomato('PRRRT!');window.shake=1.6;
  [DU,MA].forEach(c=>{c.S.look=null;});setAct(DU,'tense');setAct(MA,'tense');MA.S.carry='box';
  await W(.6);
  clima(4);
  const p1=think('L01');
  go({at:[0,1.05,.2],d:3.4,az:0,el:3,fov:34,rate:0});
  MA.S.look=NE;DU.S.look=NE;
  await W(.95);
  closeOn(NE,{az:-14});NE.S.look=null;
  await W(.8);
  closeOn(MA,{az:14});MA.S.look=DU;
  await W(.7);
  MA.S.look=NE;
  closeOn(DU,{d:2.2,az:-10});DU.S.look='cam';
  await p1;
  const p2=think('L02');
  go({at:DU,h:1.1,d:1.9,az:-8,el:2,fov:30,rate:0});
  setAct(DU,'think');
  await p2;
  // rebobinar
  flash(.95);sfx('rewind',1);
}
