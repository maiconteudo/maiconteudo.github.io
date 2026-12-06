const SHORT=new URLSearchParams(location.search).get('short')==='1';const TRIM=SHORT;
/* ===== EPISÓDIO 10 — "Só o pão" (a mãe manda comprar SÓ o pão; o mercado faz o resto) ===== */
const W=s=>sleep(s);
const DM=o=>{if(o.d)o=Object.assign({},o,{d:o.d*(o.d<6?1.32:1.12)});return o;};
const cut=o=>shot(Object.assign({},DM(o),{cut:true}));
const go=o=>shot(Object.assign({},DM(o),{cut:false}));
const EZ=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
function on(f){everyFrame.push(f);return f;}
function off(f){const i=everyFrame.indexOf(f);if(i>=0)everyFrame.splice(i,1);}
/* ===== ELENCO ===== */
const SK=[0xf0c49c,0xe3a67a,0xc88a64,0xa56d48,0x8a5a3a,0xeab48a,0xd9a07a,0xd29a72];
function npc(name,o){return regChar(makeChar(Object.assign({name,label:'',skin:SK[1],top:0xffffff,torsoStyle:'shirt',pants:0x3a3f50,shoe:0x2a2530,sole:0x14101a,scale:1,hair:{style:'short',color:0x2a1a14},cheek:0xf08a7a,blush:.5},o)));}
const DU=dudu,NE=neide;
/* ===== carrinhos ===== */
const CARTS=[];
function mkCart(o){o=Object.assign({w:.52,l:.86,items:8,col:0x7c93b4,sc:1,seed:3},o);
  const g=new THREE.Group(),m=toon(o.col),dk=toon(0x2a2f3a),bw=o.w,bl=o.l,bh=.34,y0=.46;
  const mk=(w,h,d,x,y,z,mat)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat||m);b.position.set(x,y,z);b.castShadow=true;g.add(b);return b;};
  mk(bw,.03,bl,0,y0,0);mk(.03,bh,bl,-bw/2,y0+bh/2,0);mk(.03,bh,bl,bw/2,y0+bh/2,0);mk(bw,bh,.03,0,y0+bh/2,bl/2);
  mk(bw,bh*.55,.03,0,y0+bh*.28,-bl/2);
  mk(bw,.035,.035,0,y0+bh+.32,-bl/2-.12);mk(.03,.34,.03,-bw/2,y0+bh+.15,-bl/2-.06).rotation.x=.32;mk(.03,.34,.03,bw/2,y0+bh+.15,-bl/2-.06).rotation.x=.32;
  mk(bw*.9,.03,bl*.9,0,.16,0);
  for(const sx of[-1,1])for(const sz of[-1,1]){const w=new THREE.Mesh(new THREE.SphereGeometry(.05,10,8),dk);w.position.set(sx*bw*.42,.07,sz*bl*.4);g.add(w);}
  const r=rnd(o.seed),cols=[0xe5533d,0xffcf2e,0x3d7fd6,0x2fa86a,0xff8a3d,0x9a5ad6,0xff6f91,0xffffff];
  for(let i=0;i<o.items;i++){const iw=.12+r()*.14,ih=.12+r()*.2,id=.1+r()*.12;const b=new THREE.Mesh(new THREE.BoxGeometry(iw,ih,id),toon(cols[Math.floor(r()*cols.length)]));ink(b,.006);
    b.position.set((r()-.5)*(bw-.18),y0+.02+ih/2+(i>5?.12:0),(r()-.5)*(bl-.2));b.rotation.y=r()*.6;b.castShadow=true;g.add(b);}
  g.scale.setScalar(o.sc);g.visible=false;scene.add(g);CARTS.push(g);return g;}
const FOL=[];
on(()=>{for(const f of FOL){const C=f.C,a=C.hd.v,sa=Math.sin(a),ca=Math.cos(a);f.cart.position.set(C.S.x+sa*f.fz+ca*f.fx,0,C.S.z+ca*f.fz-sa*f.fx);f.cart.rotation.y=a+(f.yaw||0);}});
function cartWith(C,cart,fz,fx,yaw){cartFree(cart);FOL.push({C,cart,fz:fz===undefined?.78:fz,fx:fx||0,yaw:yaw||0});cart.visible=true;}
function cartFree(cart){const i=FOL.findIndex(f=>f.cart===cart);if(i>=0)FOL.splice(i,1);}
function cartAt(cart,x,z,yaw){cartFree(cart);cart.position.set(x,0,z);cart.rotation.y=yaw||0;cart.visible=true;}
/* ===== adereços na mão ===== */
const _hp=new THREE.Vector3();
const HP=[];
on(()=>{for(const h of HP){h.C.ARM[h.i].hand.getWorldPosition(_hp);h.obj.position.set(_hp.x+(h.ox||0),_hp.y+(h.oy||0),_hp.z+(h.oz||0));}});
function holdIn(obj,C,i,o){holdOut(obj);HP.push(Object.assign({obj,C,i},o||{}));obj.visible=true;}
function holdOut(obj){const k=HP.findIndex(h=>h.obj===obj);if(k>=0)HP.splice(k,1);}
/* ===== THUMBS (sem texto) — três conceitos: A recibo · B carrinho · C a mãe ===== */
const camPos=c=>{const ce=Math.cos((c.el||0)*D),a=(c.az||0)*D,d=c.d*(c.d<6?1.32:1.12);return[c.at[0]+Math.sin(a)*ce*d,c.at[1]+Math.sin((c.el||0)*D)*d,c.at[2]+Math.cos(a)*ce*d];};
function stageThumb(V,C){
  hideAll();useSet(C.set||'mercado');CARTS.forEach(c=>{cartFree(c);c.visible=false;});HP.length=0;
  const k=C.k||'A',T=V?C.v:C.h,cam=T.cam,cp=camPos(cam);
  ACTS.thShock={dur:Infinity,f:(t,Cc)=>Object.assign({},idleF(0,Cc),{side:0,lean:-5,htilt:T.htilt===undefined?7:T.htilt,uL:T.uL===undefined?-98:T.uL,fL:T.fL===undefined?-104:T.fL,uR:T.uR===undefined?150:T.uR,fR:T.fR===undefined?168:T.fR,
    mouth:'open',open:1,eo:1.5,lid:0,ba:-8,by:-10,ps:.55,sweat:true,blush:.1,lookX:0,lookY:0})};
  ACTS.thPush={dur:Infinity,f:(t,Cc)=>Object.assign({},idleF(0,Cc),{side:1,lean:10,htilt:6,uL:58,fL:84,uR:58,fR:84,mouth:'open',open:1,eo:1.5,lid:0,ba:-8,by:-10,ps:.55,sweat:true,blush:.1})};
  ACTS.thMad={dur:Infinity,f:(t,Cc)=>Object.assign({},idleF(0,Cc),{side:0,lean:5,htilt:-5,uL:T.nuL===undefined?-34:T.nuL,fL:T.nfL===undefined?-70:T.nfL,uR:T.nuR===undefined?118:T.nuR,fR:T.nfR===undefined?150:T.nfR,
    mouth:'grit',ba:30,by:4,lid:.42,eo:.95,blush:.05,lookX:0,lookY:0})};
  show(DU);place(DU,T.du[0],T.du[1],0);faceTo(DU,cp[0],cp[2],T.duFace===undefined?1:T.duFace);DU.S.look='cam';
  const REC=mkRecibo(T.rec||{});scene.add(REC);window.REC=REC;
  const PAO=mkPao(T.paoSc||1.8);scene.add(PAO);window.PAO=PAO;
  if(k==='A'){setAct(DU,'thShock');holdIn(REC,DU,1,{oy:T.recOy===undefined?.06:T.recOy,ox:T.recOx||0});holdIn(PAO,DU,0,{oy:.0,ox:T.paoOx||0,oz:T.paoOz||.05});PAO.rotation.set(1.15,T.paoRy||0,T.paoRz||.25);}
  if(k==='B'){setAct(DU,'thPush');REC.visible=false;
    const CT=mkCart({items:0,sc:T.cartSc||1.15,col:0xe5533d});CT.add(mkPile(T.seed||7,T.pile||{layers:2,per:[12,10],hx:.26,hz:.4,isc:1.2}));cartWith(DU,CT,T.fz||.95,0,0);
    PAO.position.set(0,0,0);CT.add(PAO);PAO.scale.setScalar(T.paoSc||2.4);PAO.position.set(T.paoPos?T.paoPos[0]:.03,T.paoPos?T.paoPos[1]:1.12,T.paoPos?T.paoPos[2]:.32);PAO.rotation.set(.35,.25,.08);}
  if(k==='E'){setAct(DU,'thShock');REC.visible=false;
    const cols=[0xe5533d,0xffcf2e,0x2fa86a,0x3d7fd6,0xff8a3d,0x9a5ad6,0xff6f91,0x2fa6a0],rows=T.rows||[[-.15,-.2,-.06],[0,-.2,.05],[.15,-.2,-.05],[-.08,-.45,.06],[.09,-.45,-.04],[0,-.68,.02]];
    rows.forEach((r,i)=>{const B=gSacola(cols[i%8],T.bagSc||1.5);scene.add(B);B.rotation.z=(i%3-1)*.09;holdIn(B,DU,T.bagArm===undefined?1:T.bagArm,{ox:r[0],oy:r[1],oz:r[2]});});
    holdIn(PAO,DU,0,{oy:.0,ox:T.paoOx||0,oz:.05});PAO.rotation.set(1.15,0,.25);}
  if(k==='D'){setAct(DU,'thShock');REC.visible=false;
    const CT=mkCart({items:0,sc:T.cartSc||1.35,col:0xe5533d});CT.add(mkPile(T.seed||7,T.pile));cartAt(CT,T.cart[0],T.cart[1],T.cartYaw||0);
    if(T.paoTop){const P2=mkPao(T.paoTop);P2.position.set(.02,T.paoY||1.7,0);P2.rotation.set(.3,.5,.1);CT.add(P2);}
    holdIn(PAO,DU,0,{oy:.0,ox:T.paoOx||0,oz:.05});PAO.rotation.set(1.15,0,.25);}
  if(k==='C'){show(NE);place(NE,T.ne[0],T.ne[1],0);faceTo(NE,cp[0],cp[2],1);NE.S.look='cam';setAct(NE,'thMad');setAct(DU,'thShock');
    holdIn(REC,NE,1,{oy:.06});holdIn(PAO,DU,0,{oy:0,oz:.05});PAO.rotation.set(1.15,0,.25);}
  cut(Object.assign({},cam,{rate:0}));
  window.__vstep(1,true);
}
