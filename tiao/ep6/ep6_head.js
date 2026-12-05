const SHORT=new URLSearchParams(location.search).get('short')==='1';
/* ===== EPISÓDIO 6 — "Vida doDudu: Novato sempre leva a culpa?" (1º dia no escritório) ===== */
const W=s=>sleep(s);
const DM=o=>{if(o.d)o=Object.assign({},o,{d:o.d*(o.d<6?1.32:1.12)});return o;};
const cut=o=>shot(Object.assign({},DM(o),{cut:true}));
const go=o=>shot(Object.assign({},DM(o),{cut:false}));
const cutR=o=>shot(Object.assign({},o,{cut:true}));
const EZ=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
function on(f){everyFrame.push(f);return f;}
function off(f){const i=everyFrame.indexOf(f);if(i>=0)everyFrame.splice(i,1);}
/* elenco extra: Tales (o novo novato do final) */
const tales=regChar(makeChar({name:'tales',label:'TALES',skin:0xf0c49c,top:0x2fa6a0,torsoStyle:'shirt',pants:0x3a3f50,shoe:0xf2f2f2,sole:0x2a2530,scale:.99,glasses:0x2a5fd6,hair:{style:'short',color:0x6b3b1e},cheek:0xf08a7a}));
const DU=dudu,NE=neide,MA=marcao,VE=vera,TA=tales;
const think=id=>{window.__sfxlog.push(['voice',+simT.toFixed(3),id]);showCap(SCRIPT[id],VOICE.durs[id],'',true);return sleep(VOICE.durs[id]+.1);};
const setMood=(C,m)=>{C.S.mood=m;};
/* HUD: Culpômetro */
let CULPA=0;
function culpa(p,bump){CULPA=p;const c=$('culpa');c.classList.add('on');c.classList.remove('c1','c2','c3','c4');c.classList.add(p<30?'c1':p<60?'c2':p<90?'c3':'c4');
  $('cp').textContent=p+'%';$('cpb').style.width=p+'%';if(bump!==false){c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump');}}
function culpaOff(){$('culpa').classList.remove('on');}
function clockShow(v){$('clock').classList.toggle('on',v);}
function clockTxt(t){$('ck').textContent=t;}
function shades(C,k){const sg=C.shadesG;if(!sg)return;sg.position.set(0,.205+(.016-.205)*k,.246+(.312-.246)*k);sg.rotation.x=-.58*(1-k);}
/* adereços */
function mkYog(label){const g=new THREE.Group();const c=new THREE.Mesh(new THREE.CylinderGeometry(.05,.038,.1,14),toon(0xff7aa8));ink(c,.008);g.add(c);
  const lid=new THREE.Mesh(new THREE.CylinderGeometry(.052,.052,.012,14),toon(0xffffff));lid.position.y=.056;g.add(lid);
  const lb=new THREE.Mesh(new THREE.PlaneGeometry(.075,.05),new THREE.MeshLambertMaterial({map:ctex(75,50,(c2,W,H)=>{c2.fillStyle='#fff';c2.fillRect(0,0,W,H);c2.fillStyle='#d6336c';c2.font='700 15px Fredoka,Arial Black,sans-serif';c2.textAlign='center';c2.fillText(label||'MORANGO',W/2,20);c2.font='700 11px Fredoka,Arial,sans-serif';c2.fillText('iogurte',W/2,38);})}));lb.position.set(0,0,.047);g.add(lb);return g;}
function mkBag(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(.26,.2,.1),toon(0x7a3a55));ink(b,.01);g.add(b);const h=new THREE.Mesh(new THREE.TorusGeometry(.07,.011,8,14,Math.PI),toon(0x4a2236));h.position.y=.1;g.add(h);return g;}
const PR={yog:mkYog('MORANGO'),yog2:mkYog('MORANGO'),bag:mkBag()};
function giveProps(){[DU,NE,MA,VE,TA].forEach(c=>{detachProps(c);if(c.propR){c.pel.remove(c.propR.obj);c.propR=null;}c.S.carry=null;});}
function stageBase(){
  hideAll();useSet('escritorio');OFC.door(0);OFC.wifi(true);OFC.cafeDisp('PRONTO');OFC.smokeOn=false;OFC.fdoorSet(0);OFC.sheetsReset();OFC.trophy.visible=false;
  OFC.chairM.position.set(2.5,0,-3.35);OFC.cableSet(1.78);OFC.plug.position.y=.03;OFC.plug.rotation.set(0,0,0);OFC.pled.material.color.setHex(0x42ff7a);OFC.clock(9,0);
  [DU,NE,MA,VE,TA].forEach(c=>{show(c);c.S.frozen=false;c.S.carry=null;c.S.look=null;c.S.mood=null;c.S.stars=false;detachProps(c);c.P.rot=0;c.SPR.rot&&c.SPR.rot.snap(0);setAct(c,'idle');c.S.speed=1;c.S.noSep=false;});
  look(DU,'base');shades(DU,0);
  show(VE,false);show(NE,false);show(MA,false);show(TA,false);
  culpaOff();clockShow(false);clockTxt('SEG 9:00');giveProps();
}
function route(C,pts,speed){let i=0;const pr=setAct(C,'walk',{to:pts[0],speed:speed||1});
  if(pts.length>1){const f=on(()=>{const S=C.S;if(S.act!=='walk'){off(f);return;}if(i<pts.length-1&&Math.hypot(pts[i][0]-S.x,pts[i][1]-S.z)<.32){i++;S.walkTarget=pts[i];}if(i>=pts.length-1)off(f);});}
  return pr;}
const closeOn=(C,o)=>{o=Object.assign({at:C,h:1.2,d:2.5,az:0,el:3,fov:34,rate:0},o||{});
  const dd=o.d*(o.d<6?1.32:1.12),ce=Math.cos(o.el*Math.PI/180),others=CHARS.filter(c=>c!==C&&c.root.visible);
  const ok=a=>{const r=a*Math.PI/180,cx=C.S.x+Math.sin(r)*ce*dd,cz=C.S.z+Math.cos(r)*ce*dd;
    if(cx<-5.1||cx>5.1||cz>6.0||cz<-4.8)return false;
    for(const X of others){const dx=X.S.x-C.S.x,dz=X.S.z-C.S.z,vx=cx-C.S.x,vz=cz-C.S.z,L2=vx*vx+vz*vz;
      let t=Math.max(0,Math.min(1,(dx*vx+dz*vz)/L2));const px=C.S.x+vx*t-X.S.x,pz=C.S.z+vz*t-X.S.z;
      if(Math.hypot(px,pz)<.95)return false;if(Math.hypot(cx-X.S.x,cz-X.S.z)<1.2)return false;}
    return true;};
  let best=o.az;if(!ok(o.az)){let f=false;for(let k=1;k<=18&&!f;k++)for(const sg of [1,-1]){const a=o.az+sg*k*10;if(ok(a)){best=a;f=true;break;}}}
  o.az=best;return cut(o);};
const faceCam=(...Cs)=>Cs.forEach(c=>faceTo(c,c.S.x,c.S.z+10));
/* a cadeira do Marcão rola sobre o cabo e desliga o Wi-Fi */
async function chairRoll(){
  sfx('chair',1);
  const x0=2.5,x1=1.75;await anim(.9,(e)=>{OFC.chairM.position.x=x0+(x1-x0)*e;},EZ);
  sfx('plug',1);OFC.cableSet(1.45);OFC.plug.position.y=.12;OFC.plug.rotation.z=.8;OFC.wifi(false);
}
