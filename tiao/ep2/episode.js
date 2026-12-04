/* ===== EPISÓDIO 2 — "Tião vs. a Bicicleta Fugitiva" ===== */
const W=s=>sleep(s);
const DM=o=>{if(o.d)o=Object.assign({},o,{d:o.d*(o.d<6?1.32:1.12)});return o;};
const cut=o=>shot(Object.assign({},DM(o),{cut:true}));
const go=o=>shot(Object.assign({},DM(o),{cut:false}));
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
const EZ=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
function on(f){everyFrame.push(f);return f;}
function off(f){const i=everyFrame.indexOf(f);if(i>=0)everyFrame.splice(i,1);}
function ctl(C,fn){C.S.frozen=true;const f=on((dt,t)=>{const p=fn(dt,t);if(!p)return;C.S.x=p.x;C.S.y=p.y;C.S.z=p.z;C.root.position.set(p.x,p.y,p.z);if(p.face!==undefined)C.hd.t=p.face;});
  return()=>{off(f);C.S.frozen=false;};}
function ballistic(obj,from,to,T,H,fn){return anim(T,(e,u)=>{obj.position.set(from[0]+(to[0]-from[0])*u,from[1]+(to[1]-from[1])*u+4*H*u*(1-u),from[2]+(to[2]-from[2])*u);if(fn)fn(u,obj);});}
function setMood(C,m){C.S.mood=m;}
const HUDMONEY=(v,pop,col)=>{setMoney(v);if(pop)moneyPop(pop,col);};
ACTS.sitsad={dur:Infinity,f:(t,C)=>Object.assign(ACTS.sit.f(t,C),{lid:.4,ba:-14,by:-3,mouth:'worried',htilt:-9,lean:6,sweat:true,lookY:.7,blush:.2})};
ACTS.sitpoint={dur:Infinity,f:(t,C)=>Object.assign(ACTS.sit.f(t,C),{uR:128,fR:158,mouth:'grin',by:-5,lean:-3,htilt:6})};
ACTS.nod={dur:1.4,talkOK:1,f:(t,C)=>Object.assign(idleF(t,C),{htilt:6*Math.sin(t*9)*Math.max(0,1-t/1.2),mouth:'smile'})};
function mise(set,chars){hideAll();useSet(set);BK.vis=false;chars.forEach(c=>{show(c);c.S.frozen=false;c.S.carry=null;c.S.look='cam';c.S.mood=null;c.S.stars=false;detachProps(c);c.P.rot=0;c.SPR.rot&&c.SPR.rot.snap(0);setAct(c,'idle');});}
function planBadge(n,label){const b=$('bico');if(!n){b.classList.remove('on');return;}$('bn').textContent='PLANO '+n+'/3';$('bt').textContent=label;b.classList.add('on');}
function grade(on_){$('grade').classList.toggle('on',!!on_);}

/* ============ A BICICLETA (personagem!) ============ */
const BIKE=window.GOLDBIKE;scene.attach(BIKE);BIKE.scale.setScalar(1.7);BIKE.visible=false;
if(window.BIKEPOD)window.BIKEPOD.userData.free=true;
const BK={x:0,y:0,z:0,yaw:0,pitch:0,roll:0,v:0,hop:0,sq:1,vis:false,mode:'normal',look:null,blinkT:2.2,blinkU:0,ringT:0,wings:0,flap:0,flapW:0,sp:0};
const BKS=1.7,BWR=.34*BKS;
const EYE=[];
(function(){
  const white=toon(0xffffff),blk=toon(0x14101a);
  const hd=mesh(sph(.15,20,14),matGold,false);hd.position.set(.46,1.1,0);hd.scale.set(1.05,1,.95);ink(hd,.015);BIKE.add(hd);
  const nz=mesh(sph(.04,10,8),toon(0xe5533d),false);nz.position.set(.62,1.08,0);ink(nz,.01);BIKE.add(nz);
  for(const s of[-1,1]){
    const g=new THREE.Group();g.position.set(.52,1.12,s*.105);BIKE.add(g);
    const ew=mesh(sph(.1,18,12),white,false);ew.scale.set(.88,1,.55);ink(ew,.014);g.add(ew);
    const pu=mesh(sph(.058,14,10),blk,false);pu.position.z=s*.05;g.add(pu);
    const gl=mesh(sph(.02,8,6),white,false);gl.position.set(.02,.024,s*.055);pu.add(gl);
    const hap=mesh(new THREE.TorusGeometry(.068,.018,6,16,Math.PI),blk,false);hap.position.z=s*.085;hap.visible=false;g.add(hap);
    const br=mesh(new THREE.BoxGeometry(.13,.028,.03),blk,false);br.position.set(0,.105,s*.05);g.add(br);
    EYE.push({g,ew,pu,hap,br,s});
  }
  // sininho
  const bell=mesh(sph(.05,12,8),matSilver,false);bell.position.set(.4,1.04,.2);bell.scale.set(1,.8,1);BIKE.add(bell);BIKE.userData.bell=bell;
  const bb=mesh(new THREE.CylinderGeometry(.012,.012,.07,6),matSilver,false);bb.position.set(.4,1.0,.2);BIKE.add(bb);
  // asas (escondidas até o final)
  BIKE.userData.wings=[];
  for(const s of[-1,1]){
    const w=new THREE.Group();w.position.set(-.2,.98,s*.05);w.scale.z=s;w.visible=false;BIKE.add(w);
    const N=7;for(let i=0;i<N;i++){const th=i/(N-1)*1.05,L=.33+.14*Math.sin(Math.min(1,i/4)*Math.PI*.5)-(i>4?.07:0);
      const f=mesh(sph(1,12,8),toon(i%2?0xffffff:0xffe9a8),false);f.scale.set(.065,.016,L*.52);f.position.set(-Math.sin(th)*L*.5,0,Math.cos(th)*L*.5);f.rotation.y=-th;ink(f,.012);w.add(f);}
    BIKE.userData.wings.push(w);
  }
})();
function bikeShow(v){BK.vis=v;BIKE.visible=v;}
function bikeBell(){sfx('bell');BK.ringT=.45;}
function bikeSet(x,z,yaw){BK.x=x;BK.z=z;BK.y=0;BK.yaw=yaw||0;BK.pitch=BK.roll=BK.hop=0;BK.sq=1;BK.v=0;BK.wings=0;}
const HD=(dx,dz)=>Math.atan2(-dz,dx);
on((dt,t)=>{
  if(!BK.vis){BIKE.visible=false;return;}
  BIKE.visible=true;
  let hop=BK.hop;if(BK.mode==='happy')hop+=Math.abs(Math.sin(t*16))*.07;
  BIKE.position.set(BK.x,BK.y+hop,BK.z);
  BIKE.rotation.set(BK.roll,BK.yaw,BK.pitch,'YZX');
  const q=BK.sq;BIKE.scale.set(BKS*(1+(1-q)*.5),BKS*q,BKS*(1+(1-q)*.5));
  BIKE.userData.wheels.forEach(w=>{w.rotation.z-=BK.v*dt/BWR;});
  const bl=BIKE.userData.bell;bl.rotation.z=BK.ringT>0?.5*Math.sin(t*60)*BK.ringT:0;if(BK.ringT>0)BK.ringT-=dt;
  // olhos
  BK.blinkT-=dt;if(BK.blinkT<0){BK.blinkU=.14;BK.blinkT=2+((Math.sin(t*12.9)+1)*1.4);}
  const bu=BK.blinkU>0?(BK.blinkU-=dt,Math.sin(Math.max(0,BK.blinkU)/.14*Math.PI)):0;
  let tx=null;if(BK.look){const w=typeof BK.look==='function'?BK.look():BK.look;if(w){const lp=BIKE.worldToLocal(V3(w[0],w[1],w[2]));tx=lp;}}
  const md=BK.mode;
  EYE.forEach(E=>{
    const hp=md==='happy'||md==='love',big=md==='shock';
    E.ew.visible=!hp;E.pu.visible=!hp;E.hap.visible=hp;
    E.g.scale.set(1,(big?1.25:1)*(1-.88*bu),big?1.15:1);
    let px=0,py=0;if(tx){const dx=tx.x-E.g.position.x,dy=tx.y-E.g.position.y;const l=Math.max(.2,Math.hypot(dx,dy));px=dx/l*.034;py=dy/l*.034;}
    if(md==='sad')py-=.02;if(md==='shock'){px*=.5;py*=.5;}
    E.pu.position.set(px,py,E.s*.05);E.pu.scale.setScalar(md==='shock'?.7:1);
    E.br.rotation.z=md==='angry'?-.45:md==='sad'?.4:md==='sly'?-.22:0;
    E.br.position.y=md==='shock'?.15:md==='sad'?.125:.105;
  });
  // asas
  const ws=BIKE.userData.wings;ws.forEach((w,i)=>{const s=i?1:-1;w.visible=BK.wings>.02;const k=Math.min(1,BK.wings);w.scale.set(k*1.8,k*1.8,s*k*1.8);
    const fl=BK.flap>0?Math.sin(t*BK.flapW)*BK.flap:0;w.rotation.x=s*(.35+fl)*-1;w.rotation.y=0;});
});
/* movimento da bike por pontos [x,z] */
function bikeMove(pts,speed,opt){opt=opt||{};return new Promise(res=>{let i=0;const f=on((dt)=>{if(i>=pts.length){off(f);BK.v=0;res();return;}
  const tg=pts[i],dx=tg[0]-BK.x,dz=tg[1]-BK.z,d=Math.hypot(dx,dz),st=speed*dt;
  const want=HD(dx,dz);let dy=want-BK.yaw;while(dy>Math.PI)dy-=TAU;while(dy<-Math.PI)dy+=TAU;BK.yaw+=dy*Math.min(1,dt*(opt.turn||8));
  if(d<=st){BK.x=tg[0];BK.z=tg[1];i++;}else{BK.x+=dx/d*st;BK.z+=dz/d*st;}BK.v=speed;
  BK.roll=-dy*.35;});});}

/* ============ PROPS ============ */
const LASSO=(()=>{const loop=mesh(new THREE.TorusGeometry(.45,.04,8,30),matSilver,false);ink(loop,.012);loop.visible=false;scene.add(loop);
  const rope=mesh(new THREE.CylinderGeometry(.028,.028,1,6),matSilver,false);rope.visible=false;scene.add(rope);return{loop,rope};})();
function lassoSet(hand,p,rx,ry,sc){const L=LASSO;L.loop.visible=L.rope.visible=true;L.loop.position.set(p[0],p[1],p[2]);L.loop.rotation.set(rx,ry,0);L.loop.scale.setScalar(sc);placeLimb(L.rope,V3(hand[0],hand[1],hand[2]),V3(p[0],p[1],p[2]));}
function lassoHide(){LASSO.loop.visible=LASSO.rope.visible=false;}
const OIL=(()=>{const g=new THREE.Group();const m=new THREE.MeshStandardMaterial({color:0x3b2810,roughness:.12,metalness:.35,envMap:envTex,envMapIntensity:1.2});
  const a=new THREE.Mesh(new THREE.CircleGeometry(.9,26),m);a.rotation.x=-Math.PI/2;a.position.y=.05;a.scale.set(1.15,.85,1);g.add(a);
  const b=new THREE.Mesh(new THREE.CircleGeometry(.5,22),m);b.rotation.x=-Math.PI/2;b.position.set(.7,.052,.4);g.add(b);
  const hl=new THREE.Mesh(new THREE.CircleGeometry(.14,14),new THREE.MeshBasicMaterial({color:0xfff2c0,transparent:true,opacity:.7}));hl.rotation.x=-Math.PI/2;hl.position.set(-.3,.056,-.15);hl.scale.set(2,.7,1);g.add(hl);
  g.visible=false;scene.add(g);return g;})();
const OILCAN=(()=>{const g=new THREE.Group();const red=toon(0xd6402c);const b=mesh(new THREE.CylinderGeometry(.16,.16,.3,16),red);b.position.y=.15;ink(b,.012);g.add(b);
  const lb=mesh(new THREE.CylinderGeometry(.162,.162,.12,16),toon(0xffe14d),false);lb.position.y=.16;g.add(lb);
  const sp=mesh(new THREE.CylinderGeometry(.018,.03,.32,8),toon(0xb9c2d0));sp.position.set(.18,.36,0);sp.rotation.z=-.9;ink(sp,.008);g.add(sp);
  const hd=mesh(new THREE.TorusGeometry(.1,.018,6,14,Math.PI),toon(0x2a2530),false);hd.position.y=.3;g.add(hd);g.visible=false;scene.add(g);return g;})();
const DUCK=(()=>{const g=new THREE.Group(),y=toon(0xffd83a);const b=mesh(sph(.13,16,12),y);b.scale.set(1,.8,1.2);ink(b,.012);g.add(b);
  const h=mesh(sph(.085,14,10),y);h.position.set(0,.14,.1);ink(h,.01);g.add(h);
  const bk=mesh(sph(.04,8,6),toon(0xff8a2a),false);bk.scale.set(1,.5,1.4);bk.position.set(0,.13,.2);g.add(bk);
  for(const s of[-1,1]){const e=mesh(sph(.014,6,6),toon(0x14101a),false);e.position.set(s*.05,.17,.17);g.add(e);}
  g.visible=false;return g;})();

/* árvore do gancho: empurra a copa pra trás pra Tião ficar visível no galho */
(function(){const bt=TREES.find(t=>Math.abs(t.position.x-5.5)<.01&&Math.abs(t.position.z+6.5)<.01);window.BIGTREE=bt;if(bt)bt.children.forEach((c,i)=>{if(i>0){c.position.z-=1.7;c.position.y+=.25;c.position.x+=.5;}});})();
/* ====================== CENA 0: GANCHO (na árvore) ====================== */
async function cold(){
  mise('parque',[tiao]);look(tiao,'base');moneyShow(false);planBadge(0);grade(false);
  bikeShow(true);bikeSet(2.6,-3.6,0);BK.mode='happy';BK.look=()=>[3.6,4.2,-6.5];
  place(tiao,3.5,-6.5,0,4.2);tiao.S.frozen=true;tiao.S.look='cam';setAct(tiao,'sitsad');
  // a bike dá voltinhas embaixo, tocando o sino
  let cA=0;const circ=on((dt,t)=>{cA+=dt*1.7;const cx=2.2,cz=-3.9,R=1.9;BK.x=cx+Math.cos(cA)*R;BK.z=cz+Math.sin(cA)*R;BK.yaw=HD(-Math.sin(cA),Math.cos(cA));BK.v=3.2;});
  cut({set:'parque',at:[3.6,2.9,-6.5],d:10.5,az:-46,el:-7,fov:42,rate:2});
  const p=say(tiao,'L01');
  await W(1.5);bikeBell();
  go({at:[3.5,4.0,-6.5],d:6.4,az:-38,el:-3,fov:38,rate:2.5});
  await W(1.5);bikeBell();
  go({at:[3.5,3.9,-6.5],d:4.2,az:-30,el:0,fov:36,rate:-2});
  await p;
  cut({at:[3.5,4.0,-6.5],d:3.7,az:-52,el:2,fov:36,rate:-2});
  tiao.S.look=[1.5,-3.6];
  const p2=say(tiao,'L02');
  await W(1.4);tiao.S.look='cam';tiao.S.mood=null;setAct(tiao,'shrug');
  await W(1.5);bikeBell();BK.mode='happy';
  cut({at:[2.2,.9,-3.9],d:6.5,az:30,el:5,fov:42,rate:-6});
  await p2;
  // pula da árvore
  cut({at:[3.4,2.2,-6.0],d:8.5,az:-35,el:2,fov:44,rate:5});
  tiao.S.frozen=true;setAct(tiao,'scare');
  await ballistic(tiao.root,[3.7,4.18,-6.5],[2.6,0,-5.0],.95,1.3,()=>{tiao.S.x=tiao.root.position.x;tiao.S.y=tiao.root.position.y;tiao.S.z=tiao.root.position.z;});
  sfx('thud');window.shake=2.5;puff(2.6,.1,-5.0,10,1.6,.7);
  place(tiao,2.6,-5.0,0.4,0);tiao.S.frozen=false;setAct(tiao,'fall');
  await W(.9);
  off(circ);BK.v=0;
}

/* ====================== INTRO (rua) ====================== */
async function intro(){
  mise('rua',[tiao]);look(tiao,'base');
  const pod=window.BIKEPOD;pod.visible=true;
  bikeShow(true);bikeSet(5.6,-4.6,Math.PI);BK.mode='normal';BK.look=null;
  place(tiao,-9.2,-3.4,.7);tiao.S.look='cam';
  cut({set:'rua',at:tiao,h:.78,d:3.5,az:14,el:5,fov:38,rate:5});
  chapter('EP. 2','A BICICLETA FUGITIVA',2.8);
  setAct(tiao,'wave');
  await say(tiao,'L03');
  // L04: a bike entra rolando e faz pose
  const p4=say(tiao,'L04');
  bikeSet(3.5,-5.2,Math.PI);BK.look=()=>[tiao.S.x,1.0,tiao.S.z];
  setAct(tiao,'idle');tiao.S.look=[-4,-5];
  cut({at:()=>[BK.x,.8,BK.z],d:5.2,az:-40,el:6,fov:40,rate:6});
  const mv=bikeMove([[-5.4,-5.0]],2.4);
  await W(1.6);
  go({at:()=>[(BK.x+tiao.S.x)/2,.9,(BK.z+tiao.S.z)/2],d:8.5,az:15,el:8,fov:42,rate:-5});
  await mv;bikeBell();BK.mode='sly';
  place(tiao,-9.2,-3.4,1.0);setAct(tiao,'idle');tiao.S.look=()=>0;
  tiao.S.look=[BK.x,BK.z];
  cut({at:()=>[BK.x,.9,BK.z],d:3.4,az:-60,el:6,fov:36,rate:8});
  await W(1.4);BK.hop=0;
  cut({at:tiao,h:.85,d:3.2,az:50,el:5,fov:36,rate:-4});setAct(tiao,'point');
  await p4;
  // L05: a bike ri
  BK.mode='happy';sfx('squeak');bikeBell();
  const p5=say(tiao,'L05');
  cut({at:()=>[BK.x,.95,BK.z],d:2.9,az:30,el:8,fov:34,rate:-6});
  await W(.9);bikeBell();
  cut({at:tiao,h:.85,d:2.8,az:48,el:3,fov:34,rate:-5});setMood(tiao,'shock');setAct(tiao,'idle');
  await p5;await W(.2);setMood(tiao,null);
}

/* ====================== PLANO 1: O LAÇO (rua) ====================== */
async function p1(){
  mise('rua',[tiao,ze]);look(tiao,'cowboy');grade(false);BIKEPOD.visible=true;
  const wig=ze.toupee;if(wig){ze.hairG.add(wig);wig.position.set(0,.2,.03);wig.rotation.set(0,0,0);wig.scale.set(1,1,1);wig.visible=true;}
  bikeShow(true);bikeSet(-4.6,-1.8,Math.PI);BK.mode='sly';BK.look=()=>[tiao.S.x,1,tiao.S.z];
  place(tiao,-9.0,-1.8,Math.PI/2);place(ze,-1.2,-1.8,-Math.PI/2);ze.S.look='cam';
  planBadge(1,'O LAÇO');chapter('PLANO 1','O LAÇO',2.2);
  cut({set:'rua',at:tiao,h:.9,d:3.6,az:70,el:5,fov:38,rate:-4});
  setAct(tiao,'hold',{hold:'proud'});chapter('3 PLANOS','LAÇO · ISCA · ESCADA',3.0);sfx('ding');
  await W(3.2);
  cut({at:[-5,.9,-1.8],d:8.5,az:8,el:6,fov:42,rate:-3});
  const p6=say(tiao,'L06');
  await W(1.4);cut({at:tiao,h:.9,d:3.4,az:70,el:4,fov:36,rate:-5});
  await W(1.8);cut({at:()=>[BK.x,.95,BK.z],d:3.2,az:-50,el:6,fov:36,rate:7});bikeBell();
  await W(1.4);go({at:tiao,h:.95,d:3.0,az:92,el:3,fov:34,rate:-4});
  await p6;
  // L07: gira o laço e lança
  const p7=say(tiao,'L07');
  setAct(tiao,'idle');
  const hand=()=>tiao.ARM[1].hand.getWorldPosition(V3(0,0,0)).toArray();
  const t0=simT;let phase=0;
  const spin=on((dt,t)=>{const u=t-t0;if(u<1.4){const h=hand();const a=u*13;lassoSet(h,[tiao.S.x+Math.cos(a)*.55,2.0+.1*Math.sin(u*4),tiao.S.z+Math.sin(a)*.55],Math.PI/2,0,.75);}});
  sfx('whoosh');
  cut({at:tiao,h:1.1,d:3.6,az:55,el:10,fov:38,rate:12});
  await W(1.4);off(spin);
  // lança em direção à bike (ela desvia) e sobra pra o Zé
  sfx('whoosh',1.2);setAct(tiao,'point');
  cut({at:[-5,1.2,-1.8],d:9.5,az:-4,el:5,fov:42,rate:0});
  const hLaunch=hand();
  const dodge=bikeMove([[-4.6,.2],[0.5,.5],[9,.2]],5.2,{turn:14});BK.mode='shock';
  const fl=anim(.95,(e,u)=>{const x=hLaunch[0]+(-1.45-hLaunch[0])*u;const y=1.4+Math.sin(u*Math.PI)*.4+(1.85-1.4)*u;lassoSet(hand(),[x,y,-1.8],Math.PI/2-.3*u,0,.7-.25*u);});
  await fl;
  sfx('tick');lassoSet(hand(),[-1.2,1.95,-1.8],Math.PI/2,0,.42);onomato('PEGOU!');
  await W(.2);
  // puxa: a peruca voa
  cut({at:()=>[-3.5,1.4,-1.8],d:7.5,az:-14,el:5,fov:40,rate:6});
  setAct(tiao,'drag');
  sfx('pop');
  let wp=null;
  if(wig){scene.attach(wig);wp=wig.position.clone();}
  const fw=anim(.8,(e,u)=>{lassoSet(hand(),[-1.2+(-8.6+1.2)*u,1.95+Math.sin(u*Math.PI)*.8,-1.8],Math.PI/2,0,.42+.0*u);
    if(wig)wig.position.set(wp.x+(-8.7-wp.x)*u,wp.y+(1.9-wp.y)*u+Math.sin(u*Math.PI)*1.1,wp.z);});
  setMood(ze,'shock');
  await fw;lassoHide();
  // a peruca pousa na cabeça do Tião (por cima do chapéu)
  if(wig){const hp=hand();}
  const fwig=on(()=>{if(wig){const h=hand();wig.position.set(h[0],h[1]+.12,h[2]);}});
  await p7;
  // L08 Zé reclama
  setAct(tiao,'idle');tiao.S.look=ze;
  faceTo(ze,-9,-1.8);setAct(ze,'hold',{hold:'angry'});setMood(ze,'angry');ze.S.look=tiao;
  const p8=say(ze,'L08');
  cut({at:ze,h:1.05,d:3.3,az:10,el:3,fov:36,rate:-4});
  go({at:ze,h:1.05,d:2.6,az:-8,el:3,fov:34,rate:4});
  await p8;
  // L09 Tião pede desculpa com a peruca na mão
  tiao.S.look=ze;setMood(tiao,'worried');faceTo(tiao,-1.2,-1.8);
  const p9=say(tiao,'L09');
  cut({at:tiao,h:.9,d:3.2,az:75,el:4,fov:36,rate:-5});
  setAct(tiao,'walk',{to:[-3.0,-1.8],speed:1.6});
  await p9;
  // L10 Zé manda mirar melhor
  const p10=say(ze,'L10');
  setMood(tiao,null);
  cut({at:ze,h:1.0,d:3.4,az:-30,el:4,fov:36,rate:6});
  setAct(ze,'point');
  await W(.7);
  // devolve a peruca
  off(fwig);if(wig){const hp=wig.position.clone();ze.hairG.add(wig);wig.position.set(0,.2,.03);wig.rotation.set(0,0,0);wig.scale.set(1,1,1);}
  puff(-1.2,1.9,-1.8,6,1.2,.4);sfx('pop');
  await p10;
  setMood(ze,null);
  // a bike dá risada e foge
  BK.look=()=>[tiao.S.x,1,tiao.S.z];
  await dodge;BK.yaw=HD(-1,0);BK.mode='happy';bikeBell();
  cut({at:()=>[(BK.x+tiao.S.x)/2,1,-1.2],d:12,az:-6,el:7,fov:44,rate:2});
  await W(1.4);
  planBadge(0);
}

/* ====================== PLANO 2: A ISCA (parque) ====================== */
const RIP=(()=>{const m=new THREE.Mesh(new THREE.RingGeometry(.9,1.0,40),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=.07;m.visible=false;scene.add(m);return m;})();
function ripple(x,z,T){RIP.visible=true;RIP.position.set(x,.07,z);return anim(T||1.4,(e,u)=>{RIP.scale.setScalar(.3+u*2.6);RIP.material.opacity=.85*(1-u);if(u>=1)RIP.visible=false;});}
const TMP=V3(0,0,0);
function handPos(C,i){C.ARM[i===undefined?1:i].hand.getWorldPosition(TMP);return[TMP.x,TMP.y,TMP.z];}
async function p2f(){
  mise('parque',[tiao,neide]);look(tiao,'base');grade(false);show(neide,false);
  planBadge(2,'A ISCA');chapter('PLANO 2','A ISCA',2.0);
  OIL.visible=true;OIL.position.set(-1.4,0,-8.0);OIL.scale.setScalar(.01);OILCAN.visible=true;OILCAN.position.set(.9,0,-7.0);
  bikeShow(false);bikeSet(9.5,-9.8,Math.PI);
  place(tiao,4.2,-6.6,-Math.PI/2);tiao.S.look='cam';
  const canF=on(()=>{if(!OILCAN.userData.held)return;const h=handPos(tiao,1);OILCAN.position.set(h[0],h[1]-.12,h[2]);OILCAN.rotation.set(0,Math.PI,OILCAN.userData.tilt||0);});
  OILCAN.userData.held=true;OILCAN.userData.tilt=.15;
  cut({set:'parque',at:[1.2,.9,-7.6],d:9,az:6,el:7,fov:42,rate:-3});
  const p11=say(tiao,'L11');
  setAct(tiao,'walk',{to:[.6,-7.0],speed:1.35,carry:'x'});
  await W(1.7);cut({at:tiao,h:.8,d:3.8,az:-40,el:5,fov:38,rate:5});
  await W(1.5);
  // derrama o óleo
  setAct(tiao,'idle');faceTo(tiao,-1.4,-8.0);
  sfx('splat',.7);OILCAN.userData.tilt=1.1;
  go({at:[-.8,.4,-7.6],d:5.2,az:25,el:20,fov:40,rate:-4});
  const grow=anim(2.0,(e,u)=>{OIL.scale.setScalar(.01+u*.99);});
  await W(1.9);OILCAN.userData.tilt=.15;
  cut({at:[3.8,.9,-8],d:7,az:-25,el:6,fov:42,rate:6});
  bikeShow(true);bikeSet(10.5,-9.8,Math.PI);BK.mode='sly';BK.look=()=>[tiao.S.x,1,tiao.S.z];
  await p11;
  // L12: deixa a lata e se esconde
  const p12=say(tiao,'L12');
  OILCAN.userData.held=false;OILCAN.position.set(.35,0,-6.7);OILCAN.rotation.set(0,.4,0);
  setAct(tiao,'walk',{to:[1.4,-6.3],speed:.8});
  cut({at:tiao,h:.8,d:3.8,az:62,el:5,fov:38,rate:-6});
  await p12;
  // L13: sussurro, a bike se aproxima e desvia do óleo
  const p13=say(tiao,'L13');
  faceTo(tiao,-1.4,-8.0);setAct(tiao,'idle');tiao.S.look=()=>0;tiao.S.look=[-1.4,-8];
  cut({at:tiao,h:.9,d:3.0,az:-128,el:4,fov:36,rate:-4});
  const mvb=bikeMove([[6.0,-9.7],[3.0,-9.6],[.8,-9.8],[-1.4,-9.9],[-4.2,-9.7]],1.25);
  await W(1.5);cut({at:[2.4,.8,-8.2],d:8.2,az:12,el:6,fov:40,rate:-2});
  await W(1.1);go({at:()=>[BK.x,.9,BK.z],d:5.0,az:-10,el:5,fov:38,rate:6});
  await W(2.0);BK.mode='sly';BK.look=()=>[-1.4,.05,-8.0];cut({at:[-.4,.7,-8.4],d:4.6,az:35,el:12,fov:38,rate:-5});
  await p13;
  // L14: "Ela tá vindo!" ... escorrega no óleo e voa pra lagoa
  const p14=say(tiao,'L14');
  tiao.S.look=()=>0;tiao.S.look=[BK.x,BK.z];setMood(tiao,'happy');
  cut({at:tiao,h:.8,d:3.2,az:-135,el:5,fov:36,rate:5});
  await W(1.6);setMood(tiao,null);
  faceTo(tiao,-4,-8.0);setAct(tiao,'run',{to:[-.4,-7.9],speed:1.0});
  cut({at:[-.8,.7,-7.9],d:6.5,az:15,el:6,fov:42,rate:-5});
  await W(.55);
  // escorrega
  const t0=simT;let rel=ctl(tiao,(dt,t)=>{const u=Math.min(1,(t-t0)/1.0);const x=-.4+(-3.9+.4)*(1-Math.pow(1-u,1.6));return{x,y:0,z:-7.9-.1*Math.sin(u*6),face:Math.PI*1.5-u*14};});
  setAct(tiao,'scare');sfx('slip');onomato('ÓLEOOO!');window.shake=2;
  cut({at:()=>[tiao.S.x,.7,-8],d:5.4,az:-30,el:8,fov:40,rate:10});
  await W(1.0);rel();
  // voa pra dentro da lagoa
  setAct(tiao,'tumble');tiao.S.frozen=true;
  await ballistic(tiao.root,[-3.9,0,-8.0],[-6.4,-.62,-8.1],.8,1.4,()=>{tiao.S.x=tiao.root.position.x;tiao.S.y=tiao.root.position.y;tiao.S.z=tiao.root.position.z;});
  sfx('splash');window.shake=3;puff(-6.4,.2,-8.1,18,2.4,.8,0xbfe6ff);ripple(-6.4,-8.1,1.6);
  setAct(tiao,'idle');tiao.S.look='cam';tiao.hd.t=.25;setMood(tiao,'shock');
  cut({at:[-5.4,.4,-7.5],d:6.5,az:30,el:9,fov:42,rate:-4});
  BK.mode='happy';bikeBell();
  await p14;
  // L15: Dona Neide briga
  show(neide,true);place(neide,5,-5.6,-Math.PI/2);setAct(neide,'walk',{to:[-3.4,-5.6],speed:1.3});neide.S.look=tiao;
  const p15=say(neide,'L15');
  cut({at:[-4.8,.9,-6.8],d:7.5,az:28,el:8,fov:42,rate:3});
  await W(2.4);ripple(-6.4,-8.1,1.4);
  cut({at:neide,h:.9,d:3.5,az:8,el:4,fov:36,rate:-4});
  await W(1.5);faceTo(neide,-6.4,-8.1);setAct(neide,'hold',{hold:'angry'});setMood(neide,'angry');
  cut({at:[-4.9,.7,-7],d:5.2,az:-25,el:6,fov:38,rate:5});
  await p15;
  // L16: "eu tô pensando debaixo d'água" com patinho
  const p16=say(tiao,'L16');
  setMood(tiao,null);DUCK.visible=true;DUCK.position.set(0,.34,0);DUCK.rotation.set(0,0,0);DUCK.scale.setScalar(1.3);tiao.hatG.add(DUCK);
  setAct(tiao,'think');sfx('squeak');
  cut({at:[-6.4,.62,-8.1],d:3.2,az:15,el:4,fov:34,rate:-4});
  await W(2.4);setMood(neide,null);setAct(neide,'facepalm');
  go({at:[-6.4,.62,-8.1],d:4.2,az:-10,el:5,fov:36,rate:3});
  await p16;
  // L32: sai tremendo de frio, patinho na cabeça
  const p32=say(tiao,'L32');
  setAct(neide,'idle');setMood(neide,null);
  tiao.S.frozen=true;setAct(tiao,'hop');
  cut({at:[-5.2,.8,-7.4],d:7,az:-55,el:8,fov:42,rate:-5});
  await ballistic(tiao.root,[-6.4,-.62,-8.1],[-3.7,0,-6.7],.8,1.5,()=>{tiao.S.x=tiao.root.position.x;tiao.S.y=tiao.root.position.y;tiao.S.z=tiao.root.position.z;});
  sfx('splash',.6);puff(-4.1,.2,-6.9,10,1.8,.6,0xbfe6ff);
  place(tiao,-3.7,-6.7,.4,0);tiao.S.frozen=false;setAct(tiao,'idle');setMood(tiao,'sad');tiao.S.look='cam';
  cut({at:tiao,h:.9,d:3.4,az:-60,el:4,fov:36,rate:-4});
  const shv=on((dt,t)=>{tiao.root.rotation.z=.05*Math.sin(t*45);});
  await W(1.9);
  BK.vis=true;bikeSet(4.2,-6.4,Math.PI);BK.mode='happy';BK.look=()=>[tiao.S.x,1,tiao.S.z];bikeBell();
  cut({at:[0,.9,-6.6],d:10,az:-28,el:7,fov:42,rate:2});
  await W(1.8);
  puff(tiao.S.x,.6,tiao.S.z,8,1.2,.4,0xbfe6ff);
  await p32;off(shv);tiao.root.rotation.z=0;setMood(tiao,null);
  tiao.hatG.remove(DUCK);DUCK.visible=false;OIL.visible=false;OILCAN.visible=false;off(canF);planBadge(0);
}

/* ====================== PLANO 3: A ESCADA ====================== */
async function p3(){
  mise('escada',[tiao,marcao]);look(tiao,'base');grade(false);
  planBadge(3,'A ESCADA');chapter('PLANO 3','A ESCADA',2.0);
  bikeShow(true);bikeSet(-6.4,.7,0);BK.y=3.6;BK.mode='sly';BK.look=()=>[tiao.S.x,tiao.S.y+1,tiao.S.z];
  place(tiao,11.5,.7,-Math.PI/2,0);place(marcao,7.6,.7,-Math.PI/2*.9,0);marcao.S.carry='box';marcao.S.look=tiao;
  cut({set:'escada',at:[2.2,2.3,.7],d:13,az:6,el:5,fov:42,rate:-2});
  const p17=say(tiao,'L17');
  setAct(tiao,'walk',{to:[5.0,.7],speed:1.45});
  await W(1.6);cut({at:()=>[-4.8,4.3,.7],d:5.2,az:-8,el:-4,fov:40,rate:4});bikeBell();
  await W(1.5);cut({at:tiao,h:.9,d:3.6,az:-65,el:5,fov:38,rate:5});
  await p17;
  // L18: Marcão avisa
  marcao.S.carry=null;faceTo(marcao,5.0,.7);faceTo(tiao,-4,.7);tiao.S.look=[-4,.7];
  const p18=say(marcao,'L18');setAct(marcao,'point');
  cut({at:marcao,h:.95,d:4.2,az:-60,el:4,fov:38,rate:5});
  await p18;
  // L19: rei das escadas
  const p19=say(tiao,'L19');
  setAct(tiao,'hold',{hold:'proud'});tiao.S.look='cam';tiao.hd.t=-Math.PI/2+.5;
  cut({at:tiao,h:.9,d:3.6,az:-35,el:3,fov:36,rate:-4});
  await W(1.7);go({at:[-1.4,2.0,.7],d:9,az:5,el:8,fov:44,rate:-3});
  BK.mode='sly';
  await p19;
  // L20: a bike DESCE a escada
  const p20=say(tiao,'L20');
  tiao.S.look=()=>0;tiao.S.look=[-3.5,.7];setAct(tiao,'idle');setMood(tiao,'shock');
  cut({at:()=>[BK.x,BK.y+.8,.7],d:5.5,az:-18,el:6,fov:40,rate:5});
  await W(.9);
  // tomba na beirada e desce quicando
  const slope=Math.atan2(STAIR.rise,STAIR.run),X0=STAIR.x0,X1=STAIR.x0+STAIR.n*STAIR.run;
  let bt=0,bx=-6.4,bv=1.0,done=false;
  BK.mode='shock';sfx('squeak');
  const fdown=on((dt)=>{bt+=dt;
    if(bx<X0){bv=Math.min(2.6,bv+dt*2.2);bx+=bv*dt;BK.y=STAIR.n*STAIR.rise;BK.pitch=0;BK.hop=0;if(bx>X0-.5)BK.pitch=-.5*clamp((bx-(X0-.5))/.5,0,1);}
    else if(bx<X1){bv=Math.min(5.2,bv+dt*3.6);bx+=bv*dt;const k=(bx-X0)/(X1-X0);BK.y=STAIR.n*STAIR.rise*(1-k)+.05;BK.pitch=-slope;BK.hop=Math.abs(Math.sin(bt*20))*.22;
      if(Math.floor(bt*20/Math.PI)!==BK._st){BK._st=Math.floor(bt*20/Math.PI);sfx('tick',.7);}}
    else{bx+=bv*dt;BK.y=0;BK.pitch*=.85;BK.hop=0;if(bx>12.2){off(fdown);done=true;}}
    BK.x=bx;BK.v=bv;BK.z=.7;});
  await W(1.0);go({at:()=>[BK.x,BK.y+.6,.7],d:7.5,az:-40,el:10,fov:44,rate:12});
  await W(1.2);cut({at:()=>[BK.x-1.2,BK.y+.7,.7],d:5.8,az:-18,el:3,fov:40,rate:-6});
  await W(.8);setAct(tiao,'hold',{hold:'shock'});
  // impacto no Tião
  while(bx<4.6)await W(.03);
  sfx('crash');window.shake=4;flash(.8);onomato('BOOM!');puff(4.8,.3,.7,16,2.6,.8);
  BK.mode='happy';
  tiao.S.frozen=true;setAct(tiao,'tumble');
  cut({at:[6.4,1.0,.7],d:8,az:-10,el:6,fov:44,rate:5});
  ballistic(tiao.root,[5.0,0,.7],[8.4,.2,.7],.85,2.4,()=>{tiao.S.x=tiao.root.position.x;tiao.S.y=tiao.root.position.y;tiao.S.z=tiao.root.position.z;});
  bv=5.5;
  await W(.9);
  place(tiao,8.4,.7,Math.PI/2*-.6,.2);tiao.S.frozen=false;setAct(tiao,'fall');
  await p20;
  setAct(marcao,'hold',{hold:'angry'});setMood(marcao,'angry');marcao.S.look=tiao;faceTo(marcao,8.4,.7);
  const p21=say(marcao,'L21');
  cut({at:marcao,h:.95,d:3.8,az:-30,el:4,fov:38,rate:4});
  BK.vis=false;
  await p21;setMood(marcao,null);
  const p33=say(tiao,'L33');
  tiao.S.look='cam';setMood(tiao,null);setAct(tiao,'hold',{hold:'dizzy'});
  cut({at:tiao,h:.7,d:3.2,az:-15,el:4,fov:36,rate:4});
  await W(1.6);go({at:tiao,h:.7,d:2.4,az:5,el:3,fov:34,rate:-3});
  await p33;await W(.5);
  planBadge(0);BK.vis=false;
}

/* ====================== FINAL: pôr do sol, amizade e asas ====================== */
function riderCtl(){return ctl(tiao,()=>{BIKE.updateMatrixWorld(true);const p=BIKE.localToWorld(V3(-.22,.86,0));const dx=Math.cos(BK.yaw),dz=-Math.sin(BK.yaw);return{x:p.x,y:p.y-.95,z:p.z,face:Math.atan2(dx,dz)};});}
function hearts(x,y,z,n){puff(x,y,z,n||5,.9,.38,0xff7aa0);}
async function finale(){
  mise('rua',[tiao]);look(tiao,'base');planBadge(0);grade(true);BIKEPOD.visible=true;
  bikeShow(false);bikeSet(-15,-1.0,0);BK.mode='sad';BK.look=()=>[tiao.S.x,.9,tiao.S.z];
  place(tiao,-5.4,-2.7,.1,.44);tiao.S.frozen=true;tiao.S.look=[-5,2];setAct(tiao,'sitsad');
  cut({set:'rua',at:[-5.4,.9,-2.7],d:4.8,az:-8,el:4,fov:38,rate:2});
  const p22=say(tiao,'L22');
  await W(1.2);go({at:[-5.4,.9,-2.7],d:3.6,az:6,el:3,fov:36,rate:-2});
  await p22;
  // L23: reflexão (a bike se aproxima devagar, cabisbaixa)
  const p23=say(tiao,'L23');
  tiao.S.look=[-5.4,3];
  cut({at:[-5.4,.8,-2.7],d:6.6,az:-30,el:6,fov:40,rate:3});
  await W(1.8);bikeShow(true);bikeSet(-17,-.4,0);
  const arrive=bikeMove([[-9.6,-.6]],1.7);
  go({at:[-6.5,.9,-2.0],d:9,az:-52,el:8,fov:42,rate:4});
  await W(1.6);cut({at:tiao,h:.8,d:3.0,az:-5,el:3,fov:34,rate:-2});
  await p23;
  // L24: "Você voltou?"
  setAct(tiao,'sit');tiao.S.look=()=>0;tiao.S.look=[-9,-.6];setMood(tiao,'shock');
  const p24=say(tiao,'L24');
  await arrive;
  cut({at:()=>[(BK.x+tiao.S.x)/2,.8,-1.6],d:5.0,az:-25,el:9,fov:40,rate:-3});
  const approach=bikeMove([[-6.8,-.6]],1.5);
  await W(1.3);setMood(tiao,null);setAct(tiao,'sitpoint');BK.mode='sad';
  await approach;
  // cutuca com a roda
  await bikeMove([[-6.4,-.9]],1.0);bikeBell();sfx('squeak',.6);
  await p24;
  // L25: "a gente dá um jeito. Juntos."
  const p25=say(tiao,'L25');
  tiao.S.frozen=false;place(tiao,-5.4,-2.4,.8,0);setAct(tiao,'idle');tiao.S.look=()=>[BK.x,BK.z];
  BK.mode='happy';hearts(BK.x,1.6,BK.z,6);
  cut({at:()=>[(BK.x+tiao.S.x)/2,.9,(BK.z+tiao.S.z)/2],d:5.2,az:-40,el:6,fov:38,rate:5});
  await W(1.5);setAct(tiao,'point');faceTo(tiao,BK.x,BK.z);
  await W(1.2);hearts(BK.x,1.9,BK.z,6);sfx('ding');
  go({at:()=>[BK.x,1.0,BK.z],d:3.6,az:35,el:6,fov:36,rate:-6});
  await p25;
  // L26: passeio no pôr do sol
  const p26=say(tiao,'L26');
  tiao.S.look='cam';
  bikeSet(BK.x,BK.z,BK.yaw);
  const rr=riderCtl();setAct(tiao,'ride');
  let A=-2.1;const CX=0,CZ=1.0,R=3.8;
  BK.x=CX+Math.cos(A)*R;BK.z=CZ+Math.sin(A)*R;
  const circ=on((dt)=>{A+=dt*(.5+Math.min(.35,(simT-tcirc)*.2));BK.x=CX+Math.cos(A)*R;BK.z=CZ+Math.sin(A)*R;BK.yaw=HD(-Math.sin(A),Math.cos(A));BK.v=(.5+.35)*R;BK.roll=-.12;});
  const tcirc=simT;
  BK.mode='happy';sfx('vroom',.4);
  cut({at:()=>[BK.x,.9,BK.z],d:4.6,az:-70,el:5,fov:40,rate:-12});
  await W(1.7);go({at:()=>[BK.x,1.0,BK.z],d:7.5,az:60,el:9,fov:44,rate:16});
  await W(1.9);cut({at:()=>[BK.x,1.1,BK.z],d:3.3,az:110,el:4,fov:36,rate:-14});
  await p26;
  // L27: asas!
  const p27=say(tiao,'L27');
  setMood(tiao,'shock');
  const wi=anim(.7,(e,u)=>{BK.wings=EZ(u);});
  sfx('ding');sfx('whoosh');flash(.5);onomato('ASAS!');BK.flap=.55;BK.flapW=13;
  cut({at:()=>[BK.x,1.1,BK.z],d:4.2,az:-55,el:6,fov:38,rate:8});
  await W(1.4);
  // decola em espiral
  const tl=simT;const up=on((dt,t)=>{const u=Math.max(0,t-tl-1.0);BK.y=Math.min(9,u*u*1.5);BK.pitch=.35*Math.min(1,u*.6);});
  go({at:()=>[BK.x,BK.y+1,BK.z],d:8,az:40,el:8,fov:46,rate:20});
  sfx('whoosh');
  await W(2.2);
  go({at:()=>[BK.x,BK.y+1,BK.z],d:12,az:-30,el:14,fov:48,rate:-14,dRate:1.2});
  await p27;
  // cruzeiro silencioso acima da praça
  setAct(tiao,'ride');setMood(tiao,'happy');BK.mode='happy';
  cut({at:()=>[BK.x,BK.y+1.0,BK.z],d:5.0,az:-80,el:4,fov:38,rate:-10});
  await W(1.7);go({at:()=>[BK.x,BK.y+.8,BK.z],d:9,az:40,el:-6,fov:46,rate:12,dRate:1});
  await W(1.7);cut({at:()=>[BK.x,BK.y+.8,BK.z],d:3.6,az:150,el:3,fov:34,rate:-12});
  await W(1.6);setMood(tiao,null);
  // L28: "Eu não tô preparado pra isso! De novo!"
  const p28=say(tiao,'L28');
  setAct(tiao,'ride');setMood(tiao,'shock');
  cut({at:()=>[BK.x,BK.y+1.1,BK.z],d:3.6,az:-30,el:6,fov:36,rate:12});
  sfx('whoosh');
  await W(1.3);
  go({at:()=>[BK.x,BK.y+1,BK.z],d:12,az:80,el:2,fov:48,rate:-10,dRate:2});
  await p28;
  // L34: pombo
  const pg=GAG.pigeon;pg.visible=true;pg.userData.flap=1;
  const pgf=on((dt,t)=>{pg.position.set(BK.x+2.4-Math.min(1,(t-tpg)*.0)*0,BK.y+1.7+.25*Math.sin(t*5),BK.z+1.2);pg.rotation.set(0,Math.PI*.5-.6,0);});
  const tpg=simT;
  const p34=say(tiao,'L34');
  cut({at:()=>[BK.x+1.2,BK.y+1.4,BK.z+.6],d:6.2,az:-20,el:4,fov:40,rate:-8});
  await W(1.0);
  go({at:()=>[BK.x+1.2,BK.y+1.4,BK.z+.6],d:4.4,az:30,el:6,fov:38,rate:-8});
  await p34;await W(.3);off(pgf);ballistic(pg,[pg.position.x,pg.position.y,pg.position.z],[pg.position.x+4,pg.position.y+5,pg.position.z-5],1.4,1,null);
  // L29: despedida
  const p29=say(tiao,'L29');
  cut({at:()=>[BK.x,BK.y+1,BK.z],d:15,az:-20,el:-12,fov:50,rate:5,dRate:2.2});
  await W(1.1);
  endCard(true);sfx('ding');
  await p29;
  await W(5.6);
  off(up);off(circ);rr();pg.visible=false;
}


/* ====================== PERSEGUIÇÃO (entre planos 1 e 2) ====================== */
async function ch1(){
  mise('rua',[tiao]);look(tiao,'base');planBadge(0);grade(false);BIKEPOD.visible=true;
  bikeShow(true);bikeSet(-1.0,.2,0);BK.mode='happy';BK.look=()=>[tiao.S.x,1,tiao.S.z];
  place(tiao,-8.2,.8,Math.PI/2);tiao.S.look='cam';
  cut({set:'rua',at:tiao,h:.9,d:3.6,az:55,el:4,fov:36,rate:-4});
  const p30=say(tiao,'L30');
  setAct(tiao,'hold',{hold:'angry'});
  await W(1.9);go({at:()=>[(BK.x+tiao.S.x)/2,.9,.5],d:11,az:10,el:8,fov:44,rate:3});
  bikeBell();
  await p30;
  // a bike dispara em círculos e o Tião corre atrás
  const p31=say(tiao,'L31');
  const H=[];let A=Math.PI*1.05,bt=0;const CX=0,CZ=1.2,R=4.4;
  const fb=on((dt)=>{bt+=dt;A-=dt*(.55+Math.min(.5,bt*.18));BK.x=CX+Math.cos(A)*R;BK.z=CZ+Math.sin(A)*R;BK.yaw=HD(Math.sin(A),-Math.cos(A));BK.v=4.6;BK.roll=.1;H.push([bt,BK.x,BK.z]);});
  const hist=(lag)=>{const tt=Math.max(0,bt-lag);for(let i=H.length-1;i>=0;i--)if(H[i][0]<=tt)return H[i];return[0,-8.2,.8];};
  const rr=ctl(tiao,()=>{const h=hist(1.1),h2=hist(1.0);return{x:h[1],y:0,z:h[2],face:Math.atan2(h2[1]-h[1]+.0001,h2[2]-h[2])};});
  setAct(tiao,'run');tiao.S.look='cam';sfx('vroom',.5);
  cut({at:()=>[BK.x,.8,BK.z],d:4.8,az:-100,el:6,fov:42,rate:-12});
  await W(1.8);go({at:()=>[CX,.9,CZ],d:12,az:30,el:14,fov:46,rate:14});
  await W(2.2);cut({at:tiao,h:.9,d:3.4,az:-80,el:5,fov:38,rate:14});
  await W(1.5);cut({at:()=>[BK.x,.9,BK.z],d:6.8,az:110,el:5,fov:42,rate:-16});
  await W(1.5);cut({at:()=>[CX,.8,CZ],d:13,az:-40,el:16,fov:46,rate:10});
  await p31;
  // a bike sai de cena, Tião cansado
  off(fb);rr();BK.v=0;
  setAct(tiao,'idle');setMood(tiao,'sad');tiao.S.look='cam';
  const run2=bikeMove([[BK.x+6,BK.z-3],[16,-2]],6.5);
  cut({at:tiao,h:.8,d:3.4,az:20,el:4,fov:36,rate:-3});
  await W(1.6);setAct(tiao,'facepalm');
  await run2;setMood(tiao,null);
}
