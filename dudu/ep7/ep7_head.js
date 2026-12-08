const SHORT=new URLSearchParams(location.search).get('short')==='1';
/* ===== EPISÓDIO 7 — "O Gênio da Letra Miúda" (garagem do Marcão) ===== */
const W=s=>sleep(s);
const DM=o=>{if(o.d)o=Object.assign({},o,{d:o.d*(o.d<6?1.32:1.12)});return o;};
const cut=o=>shot(Object.assign({},DM(o),{cut:true}));
const go=o=>shot(Object.assign({},DM(o),{cut:false}));
const EZ=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
function on(f){everyFrame.push(f);return f;}
function off(f){const i=everyFrame.indexOf(f);if(i>=0)everyFrame.splice(i,1);}
/* ===== elenco extra: Tales + o Gênio ===== */
const tales=regChar(makeChar({name:'tales',label:'TALES',skin:0xf0c49c,top:0x2fa6a0,torsoStyle:'shirt',pants:0x3a3f50,shoe:0xf2f2f2,sole:0x2a2530,scale:.99,glasses:0x2a5fd6,hair:{style:'short',color:0x6b3b1e},cheek:0xf08a7a}));
const genio=regChar(makeChar({name:'genio',label:'GÊNIO',skin:0x4aa8dc,top:0x4aa8dc,pants:0x4aa8dc,torsoStyle:'belly',torsoX:.7,shoulder:.15,limb:1.28,build:1.2,scale:1.12,apron:0xf2c14e,hat:{type:'fez',color:0xc8352d},must:0x14101a,cheek:0x7ac8ec,blush:.5}));
const DU=dudu,MA=marcao,TA=tales,GE=genio;
genio.LEG.forEach(L=>{L.thigh.visible=L.shin.visible=L.knee.visible=L.hip.visible=L.shoe.visible=false;});
/* cauda de fumaça do Gênio (esferas em fila, balançam) */
{const tm=toon(0x4aa8dc),parts=[];for(let i=0;i<7;i++){const r=.2-i*.026,m=mesh(sph(r,16,12),tm);ink(m,.02);genio.pel.add(m);parts.push(m);}
 genio.tail=parts;
 on((dt,t)=>{if(!genio.root.visible)return;parts.forEach((m,i)=>{m.position.set(Math.sin(t*2.1+i*.8)*.035*i+i*.012,-.07-i*.085,Math.cos(t*1.7+i*.7)*.02*i);const s=1+.05*Math.sin(t*3+i);m.scale.set(s,1,s);});});}
const think=id=>{window.__sfxlog.push(['voice',+simT.toFixed(3),id]);showCap(SCRIPT[id],VOICE.durs[id],'',true);return sleep(VOICE.durs[id]+.1);};
const setMood=(C,m)=>{C.S.mood=m;};
function shades(C,k){const sg=C.shadesG;if(!sg)return;sg.position.set(0,.205+(.016-.205)*k,.246+(.312-.246)*k);sg.rotation.x=-.58*(1-k);}
const _hp=new THREE.Vector3();
/* ===== lâmpada ===== */
let LAMPF=null;
on(()=>{if(LAMPF){LAMPF.C.ARM[LAMPF.i].hand.getWorldPosition(_hp);GAR.lamp.position.set(_hp.x,_hp.y-.03,_hp.z);GAR.lamp.rotation.set(0,LAMPF.C.hd.v+Math.PI/2*0,0);}});
const lampHold=(C,i)=>{LAMPF={C,i:i===undefined?1:i};};
const lampSet=(x,y,z)=>{LAMPF=null;GAR.lamp.position.set(x,y,z);GAR.lamp.rotation.set(0,0,0);};
const CRATE=[0,-2.9];  // onde a lâmpada pousa (caixote) e o Gênio emerge
function mkCrate(){const g=new THREE.Group();const a=new THREE.Mesh(new THREE.BoxGeometry(.5,.34,.5),toon(0xc9964e));ink(a,.012);a.position.y=.17;g.add(a);const b=new THREE.Mesh(new THREE.BoxGeometry(.52,.04,.52),toon(0xa87c4a));b.position.y=.35;g.add(b);return g;}
const CR=mkCrate();scene.add(CR);CR.visible=false;
/* ===== efeitos: fumaça, brilhos ===== */
const SMK=[];for(let i=0;i<26;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(.2,12,9),new THREE.MeshBasicMaterial({color:0xa8e6ff,transparent:true,opacity:0,depthWrite:false}));s.visible=false;scene.add(s);SMK.push(s);}
let smkI=0;
function smoke(x,y,z,n,sz,col){for(let k=0;k<n;k++){const s=SMK[smkI++%SMK.length],t0=simT+k*.02,dx=(Math.random()-.5)*.4,dz=(Math.random()-.5)*.4,up=.5+Math.random()*.8,dur=.9+Math.random()*.5,sc=(sz||1)*(.6+Math.random()*.7);
  if(col!==undefined)s.material.color.setHex(col);else s.material.color.setHex(0xa8e6ff);
  TICKERS.push({t0,dur,ease:x2=>x2,fn:(e,u)=>{if(simT<t0){s.visible=false;return;}s.visible=true;s.position.set(x+dx*e,y+up*e,z+dz*e);s.scale.setScalar(sc*(.4+1.4*e));s.material.opacity=.75*(1-e)*Math.min(1,e*8);},res:()=>{s.visible=false;}});}}
const SPK2=[];for(let i=0;i<14;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:starTex,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));s.visible=false;scene.add(s);SPK2.push(s);}
let spkI=0;
function sparkle(x,y,z,n,rad){for(let k=0;k<n;k++){const s=SPK2[spkI++%SPK2.length],t0=simT+k*.05,a=Math.random()*TAU,r=(rad||.4)*(.4+Math.random()*.7),dy=Math.random()*.6;
  TICKERS.push({t0,dur:.7,ease:x2=>x2,fn:(e)=>{if(simT<t0){s.visible=false;return;}s.visible=true;s.position.set(x+Math.cos(a)*r*e,y+dy*e+.1,z+Math.sin(a)*r*e);const q=.16*(1-e*.5)*(.6+.4*Math.sin(e*18));s.scale.set(q,q,1);s.material.opacity=1-e;},res:()=>{s.visible=false;}});}}
/* esfregar a lâmpada: balança + brilho */
async function rubLamp(sec){sfx('rub',1);GAR.glow.visible=true;const t0=simT;const f=on(()=>{const u=(simT-t0)/sec;GAR.lamp.rotation.z=.18*Math.sin((simT-t0)*26)*(.4+u);const g=.1+.5*u*u;GAR.glow.scale.set(g,g,1);});
  await W(sec);off(f);GAR.lamp.rotation.z=0;}
/* o Gênio sai da lâmpada */
async function genieAppear(x,z,face){
  const C=GE;GAR.glow.visible=true;GAR.glow.scale.set(.9,.9,1);flash(.8);sfx('poof',1);window.shake=1.4;
  const lp=GAR.lampXYZ();show(C);C.S.frozen=true;place(C,x,z,face);C.S.x=x;C.S.z=z;setAct(C,'zen');
  smoke(lp[0]+.2,lp[1]+.2,lp[2],12,1.2);sparkle(lp[0],lp[1]+.2,lp[2],12,.7);
  const x0=lp[0],y0=lp[1]-.3,z0=lp[2];
  await anim(.9,(e)=>{const k=Math.max(.02,easeOutBack(e));C.root.position.set(x0+(x-x0)*e,y0*(1-e),z0+(z-z0)*e);C.yawG.scale.setScalar(k);},x=>x);
  C.yawG.scale.setScalar(1);C.S.frozen=false;C.S.x=x;C.S.z=z;GAR.glow.visible=false;
}
/* ===== HUD: desejos, termos, carimbo, rebobinar ===== */
let DES=3;
function desejos(n,bump){DES=n;const d=$('des');d.classList.add('on');[...d.querySelectorAll('.pip')].forEach((p,i)=>p.classList.toggle('on',i<n));
  if(bump!==false){d.classList.remove('bump');void d.offsetWidth;d.classList.add('bump');}}
function desejosOff(){$('des').classList.remove('on');}
function termos(on_,hi){const t=$('termos');t.classList.toggle('on',!!on_);[...t.querySelectorAll('li')].forEach((l,i)=>l.classList.toggle('hi',i===hi));}
function carimbo(txt){const s=$('stamp');s.textContent=txt||'APROVADO';s.classList.remove('go');void s.offsetWidth;s.classList.add('go');sfx('stamp',1);}
async function rewindFx(label,sec){const r=$('rew');r.classList.add('on');sfx('rewind',1);if(label)chapter('⏪',label,sec);await W(sec);r.classList.remove('on');}
/* ===== adereços: holerite, prancheta, nuvem de tempestade ===== */
const HOL=new THREE.Mesh(new THREE.PlaneGeometry(.42,.58),new THREE.MeshBasicMaterial({map:GAR.holTex,side:THREE.DoubleSide}));scene.add(HOL);HOL.visible=false;
const HS={C:null,k:1,ox:0,oz:.45};
on(()=>{if(!HS.C||!HOL.visible)return;const C=HS.C,a=C.hd.v,fx=Math.sin(a),fz=Math.cos(a),rx=Math.cos(a),rz=-Math.sin(a);
  HOL.position.set(C.S.x+fx*HS.oz*Math.max(1,HS.k*.45)+rx*HS.ox,Math.max(1.1,.29*HS.k+.04),C.S.z+fz*HS.oz*Math.max(1,HS.k*.45)+rz*HS.ox);HOL.rotation.set(0,a,0);HOL.scale.setScalar(HS.k);});
function holShow(C,k,ox,oz){HOL.visible=true;HS.C=C;HS.k=k;HS.ox=ox||0;HS.oz=oz===undefined?.45:oz;}
function holHide(){HOL.visible=false;HS.C=null;}
function mkClip(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(.17,.23,.012),toon(0xa4673a));ink(b,.006);g.add(b);
  const p=new THREE.Mesh(new THREE.PlaneGeometry(.145,.2),new THREE.MeshBasicMaterial({map:ctex(145,200,(c,W2,H2)=>{c.fillStyle='#fffdf4';c.fillRect(0,0,W2,H2);c.fillStyle='#233044';c.font='700 15px Fredoka,Arial,sans-serif';c.textAlign='center';c.fillText('TERMOS',W2/2,20);c.fillStyle='#9aa7bd';for(let i=0;i<9;i++)c.fillRect(14,34+i*15,i%3===2?70:117,4);})}));p.position.z=.008;g.add(p);
  const cl=new THREE.Mesh(new THREE.BoxGeometry(.06,.025,.02),toon(0xd0d4da));cl.position.set(0,.11,.014);g.add(cl);return g;}
const CLIP=mkClip();CLIP.position.set(.01,.02,.1);CLIP.rotation.set(-.3,0,.1);
function clipOn(on_){if(on_)DU.ARM[0].hand.add(CLIP);else if(CLIP.parent)CLIP.parent.remove(CLIP);}
/* nuvem de tempestade só sobre o Tales */
const CLOUD=new THREE.Group();scene.add(CLOUD);CLOUD.visible=false;
{const c1=toon(0x4a5268),c2=toon(0x6c7690);[[0,0,0,.34,c1],[.3,-.05,.04,.26,c1],[-.3,-.04,-.04,.26,c1],[.14,.16,-.05,.26,c2],[-.12,.15,.06,.24,c2],[0,.2,.12,.2,c2],[.05,-.1,.18,.2,c1]].forEach(c=>{const m=mesh(sph(c[3],16,12),c[4]);ink(m,.02);m.position.set(c[0],c[1],c[2]);CLOUD.add(m);});}
const RAIN=new THREE.InstancedMesh(new THREE.BoxGeometry(.012,.2,.012),new THREE.MeshBasicMaterial({color:0xa8d8ff}),70);RAIN.frustumCulled=false;scene.add(RAIN);RAIN.visible=false;
const RAINS=[];{const r=rnd(5);for(let i=0;i<70;i++)RAINS.push({x:(r()-.5)*.9,z:(r()-.5)*.9,y:r()*2.2,v:3.6+r()*1.8});}
const BOLT=new THREE.Group();{const bm=new THREE.MeshBasicMaterial({color:0xfff27a});[[0,0,.0],[.08,-.2,.5],[-.04,-.42,-.5],[.09,-.62,.4]].forEach((p,i)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.04,.26,.02),bm);m.position.set(p[0],p[1],0);m.rotation.z=p[2];BOLT.add(m);});}
BOLT.visible=false;scene.add(BOLT);
const CS={C:null,on:false,zap:-1};
const _m4=new THREE.Matrix4();
on((dt,t)=>{CLOUD.visible=RAIN.visible=CS.on;if(!CS.on||!CS.C){BOLT.visible=false;return;}
  const C=CS.C,cx=C.S.x,cz=C.S.z,top=2.5;CLOUD.position.set(cx,top+.05*Math.sin(t*2),cz);CLOUD.scale.setScalar(1.7);CLOUD.rotation.y=t*.4;
  for(let i=0;i<70;i++){const d=RAINS[i];d.y-=d.v*dt;if(d.y<0)d.y+=2.2;_m4.makeTranslation(cx+d.x*.75,d.y,cz+d.z*.75);RAIN.setMatrixAt(i,_m4);}RAIN.instanceMatrix.needsUpdate=true;
  BOLT.visible=CS.zap>=0&&t-CS.zap<.16;BOLT.position.set(cx+.1,top-.35,cz+.12);BOLT.rotation.y=t*.4;});
function zap(){CS.zap=simT;flash(.55);sfx('thunder',1);window.shake=1.0;}
function cloudOn(C,v){CS.C=C;CS.on=!!v;}
/* ===== rota, closeOn (câmera sempre dentro da garagem, sem personagem na frente) ===== */
function route(C,pts,speed){let i=0;const pr=setAct(C,'walk',{to:pts[0],speed:speed||1});
  if(pts.length>1){const f=on(()=>{const S=C.S;if(S.act!=='walk'){off(f);return;}if(i<pts.length-1&&Math.hypot(pts[i][0]-S.x,pts[i][1]-S.z)<.32){i++;S.walkTarget=pts[i];}if(i>=pts.length-1)off(f);});}
  return pr;}
const closeOn=(C,o)=>{o=Object.assign({at:C,h:1.2,d:2.5,az:0,el:3,fov:34,rate:0},o||{});
  const dd=o.d*(o.d<6?1.32:1.12),ce=Math.cos(o.el*Math.PI/180),others=CHARS.filter(c=>c!==C&&c.root.visible);
  const ok=a=>{const r=a*Math.PI/180,cx=C.S.x+Math.sin(r)*ce*dd,cz=C.S.z+Math.cos(r)*ce*dd;
    if(cx<-5.7||cx>5.7||cz>6.2||cz<-4.8)return false;
    for(const X of others){const dx=X.S.x-C.S.x,dz=X.S.z-C.S.z,vx=cx-C.S.x,vz=cz-C.S.z,L2=vx*vx+vz*vz;
      let t=Math.max(0,Math.min(1,(dx*vx+dz*vz)/L2));const px=C.S.x+vx*t-X.S.x,pz=C.S.z+vz*t-X.S.z;
      if(Math.hypot(px,pz)<1.25)return false;if(Math.hypot(cx-X.S.x,cz-X.S.z)<1.6)return false;}
    return true;};
  let best=o.az;if(!ok(o.az)){let f=false;for(let k=1;k<=18&&!f;k++)for(const sg of [1,-1]){const a=o.az+sg*k*10;if(ok(a)){best=a;f=true;break;}}}
  o.az=best;return cut(o);};
/* sussurro mudo: boca mexe sem áudio */
function mute(C,sec){const n=Math.ceil(sec*30)+5,env=[];for(let i=0;i<n;i++)env.push(22+26*Math.abs(Math.sin(i*.55))*(i%11<8?1:.2));C.S.env=env;C.S.vis=null;C.S.envT0=simT;C.S.envPrev=0;C.S.talk=true;return sleep(sec).then(()=>{C.S.env=null;C.S.talk=false;});}
/* ===== estado base de cada ato ===== */
function stageBase(o){o=o||{};
  hideAll();useSet('garagem');GAR.chaos(!!o.chaos);GAR.flick=!!o.chaos;GAR.bulbOn(true);CR.visible=true;CR.position.set(CRATE[0],0,CRATE[1]);
  [DU,MA,TA].forEach(c=>{show(c);c.S.frozen=false;c.S.look=null;c.S.mood=null;c.S.stars=false;c.P.rot=0;c.SPR&&c.SPR.rot&&c.SPR.rot.snap(0);setAct(c,'idle');c.S.speed=1;c.S.noSep=false;c.S.carry=null;});
  GE.root.visible=false;GE.S.frozen=false;GE.yawG.scale.setScalar(1);
  look(DU,'base');shades(DU,0);clipOn(false);holHide();cloudOn(TA,false);termos(false);desejosOff();LAMPF=null;GAR.glow.visible=false;
  lampSet(CRATE[0],.37,CRATE[1]);
  $('rew').classList.remove('on');
}
const faceCam=(...Cs)=>Cs.forEach(c=>faceTo(c,c.S.x,c.S.z+10));
