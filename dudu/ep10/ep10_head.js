const SHORT=new URLSearchParams(location.search).get('short')==='1';const TRIM=SHORT;
/* ===== EPISÓDIO 10 — "Só o pão" (a mãe manda comprar SÓ o pão; o mercado faz o resto) ===== */
const W=s=>sleep(s);
const DM=o=>{o=Object.assign({},o);if(window.VERT&&o.dv!==undefined)o.d=o.dv;delete o.dv;if(o.d)o.d=o.d*(o.d<6?1.32:1.12);
  /* no mercado10 a câmera nunca sai do corredor (as gôndolas bloqueiam a vista de fora) */
  if(window.CURSET&&window.CURSET.name==='mercado10'&&o.at&&o.d){const f=focusPos(o.at,o.h===undefined?1:o.h),el=(o.el===undefined?8:o.el)*D,ce=Math.cos(el),az0=(o.az||0)*D,cx=f[0]+Math.sin(az0)*ce*o.d,LIM=2.45;
    if(Math.abs(cx)>LIM){const t=clamp((Math.sign(cx)*LIM-f[0])/(ce*o.d),-1,1),az=Math.asin(t);o.az=(Math.cos(az0)<0?Math.PI-az:az)/D;}}
  return o;};
const cut=o=>shot(Object.assign({},DM(o),{cut:true}));
const go=o=>shot(Object.assign({},DM(o),{cut:false}));
const EZ=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
function on(f){everyFrame.push(f);return f;}
/* placas soltas do mercado10 (FRUTAS/CHOCOLATE/OFERTA…) viram "fantasma" se a câmera passa a menos de ~2,2 m: nunca tapam o quadro (vertical anda mais para trás) */
on(()=>{const O=window.M10&&M10.occ;if(!O||!window.CURSET||CURSET.name!=='mercado10')return;const c=camera.position;
  for(const m of O){const p=m.position,dx=p.x-c.x,dy=(p.y-c.y)*.5,dz=p.z-c.z;m.visible=dx*dx+dy*dy+dz*dz>5;}});
function off(f){const i=everyFrame.indexOf(f);if(i>=0)everyFrame.splice(i,1);}
/* ===== ELENCO ===== */
const SK=[0xf0c49c,0xe3a67a,0xc88a64,0xa56d48,0x8a5a3a,0xeab48a,0xd9a07a,0xd29a72];
function npc(name,o){return regChar(makeChar(Object.assign({name,label:'',skin:SK[1],top:0xffffff,torsoStyle:'shirt',pants:0x3a3f50,shoe:0x2a2530,sole:0x14101a,scale:1,hair:{style:'short',color:0x2a1a14},cheek:0xf08a7a,blush:.5},o)));}
/* Vera (promotora da provinha), extras do mercado e do caixa */
const VE=npc('promo',{label:'VERA',skin:SK[6],top:0xe5533d,torsoStyle:'dress',apron:0xfff4de,hair:{style:'ponytail',color:0x2a1a14},scale:.96,cheek:0xe86a5a,blush:.6});
const EX=[
  npc('ex1',{skin:SK[4],top:0x3a4a6a,pants:0x22262e,hair:{style:'flat',color:0x14101a},glasses:0x222222}),
  npc('ex2',{skin:SK[0],top:0xff9d4d,hair:null,hat:{type:'cap',color:0x2fa6a0},scale:.92}),
  npc('ex3',{skin:SK[7],top:0xe5533d,torsoStyle:'dress',hair:{style:'afro',color:0x14101a},scale:.96}),
  npc('ex4',{skin:SK[2],top:0x2f7d6a,hair:null,hat:{type:'band',color:0xe5533d},scale:1.03}),
  npc('ex5',{skin:SK[1],top:0x7a5cd6,hair:{style:'pompadour',color:0x3a2418},scale:.98}),
  npc('ex6',{skin:SK[6],top:0xffcf2e,torsoStyle:'dress',hair:{style:'ponytail',color:0x6b3b1e},scale:.95}),
  npc('ex7',{skin:SK[3],top:0x3d7fd6,hair:{style:'mohawk',color:0x14101a},scale:1.02}),
  npc('ex8',{skin:SK[5],top:0xff6f91,torsoStyle:'dress',hair:{style:'sides',color:0xb0b0b8},glasses:0xb0468a,scale:.94})];
const DU=dudu,NE=neide,ZE=ze,MA=marcao;
/* pensamento do Dudu (voz com reverb, legenda azulada) */
const think=id=>{window.__sfxlog.push(['voice',+simT.toFixed(3),id]);showCap(SCRIPT[id],VOICE.durs[id],'',true);return sleep(VOICE.durs[id]+.1);};
/* ===== HUD do Ep.10: conta do mercado · café da mãe · pão · truque n/7 · curiosidade ===== */
const fmtR=v=>v.toFixed(2).replace('.',',');
const bumpEl=e=>{e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump');};
const HUD={v:0,c:80,
  show(id,on){$(id).classList.toggle('on',on!==false);},
  conta(v,bump){HUD.v=v;$('contaV').innerHTML='<small>R$</small>'+fmtR(v);const e=$('conta');e.classList.remove('mid','hi','max');if(v>=300)e.classList.add('max');else if(v>=150)e.classList.add('hi');else if(v>=40)e.classList.add('mid');if(bump)bumpEl(e);},
  contaTo(v,dur){const a=HUD.v;return anim(dur||.5,u=>HUD.conta(a+(v-a)*u),EZ);},
  cafe(t,bump){HUD.c=t;$('cafeT').innerHTML=Math.round(t)+'<small>°C</small>';$('cafeB').style.width=(clamp((t-20)/70,0,1)*100).toFixed(1)+'%';$('cafe').classList.toggle('cold',t<30);if(bump)bumpEl($('cafe'));},
  cafeTo(t,dur){const a=HUD.c;return anim(dur||.8,u=>HUD.cafe(a+(t-a)*u),EZ);},
  pao(st){const e=$('pao');e.classList.toggle('ok',st==='ok');$('paoS').textContent=st==='ok'?'PEGOU':'NÃO PEGOU';e.classList.add('on');bumpEl(e);},
  truque(n,txt){$('truque').firstElementChild.textContent='TRUQUE';$('trN').textContent=n+'/7';$('trT').textContent=txt||'';const e=$('truque');e.classList.add('on');bumpEl(e);},
  /* dica do vídeo longo (2ª tentativa): mesmo selo amarelo, rótulo "DICA n/5" */
  dica(n,txt,tot){$('truque').firstElementChild.textContent='DICA';$('trN').textContent=n+(tot===undefined?'/5':tot);$('trT').textContent=txt||'';const e=$('truque');e.classList.add('on');bumpEl(e);},
  fato(t,x){$('fatoT').textContent=t;$('fatoX').textContent=x||'';$('fato').classList.add('on');},
  fatoOff(){$('fato').classList.remove('on');},
  set(o){HUD.conta(o.conta||0);HUD.cafe(o.cafe===undefined?80:o.cafe);['conta','cafe','pao'].forEach(i=>$(i).classList.add('on'));$('pao').classList.remove('ok');$('paoS').textContent='NÃO PEGOU';
    if(o.truque){$('truque').firstElementChild.textContent='TRUQUE';$('trN').textContent=o.truque[0]+'/7';$('trT').textContent=o.truque[1];$('truque').classList.add('on');}else $('truque').classList.remove('on');$('fato').classList.remove('on');},
  off(){['conta','pao','cafe','truque'].forEach(i=>$(i).classList.remove('on'));$('fato').classList.remove('on');}};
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
/* ===== apoio de câmera: closeOn recua/gira se houver gente no caminho; limites por cenário ===== */
NARR.col.promo='#8fe6cd';NARR.bubCol.promo='#8fe6cd';
const BND={mercado10:[-2.8,2.8,-12.3,10.4],mercado:[-6.9,6.9,-5.6,6.4]};   /* mercado10: a câmera fica dentro do corredor (gôndolas bloqueiam de fora) */
const closeOn=(C,o)=>{o=Object.assign({at:C,h:1.2,d:2.5,az:0,el:3,fov:34,rate:0,face:true},o||{});if(window.VERT&&o.dv!==undefined){o.d=o.dv;}delete o.dv;if(o.rel){o.az+=C.hd.t*180/Math.PI;}const faceIt=o.face,free=o.free;delete o.rel;delete o.face;delete o.free;
  const dd=o.d*(o.d<6?1.32:1.12),ce=Math.cos(o.el*Math.PI/180),others=CHARS.filter(c=>c!==C&&c.root.visible),bn=window.CURSET&&BND[window.CURSET.name];
  const ok=a=>{const r=a*Math.PI/180,cx=C.S.x+Math.sin(r)*ce*dd,cz=C.S.z+Math.cos(r)*ce*dd;
    if(bn&&(cx<bn[0]||cx>bn[1]||cz<bn[2]||cz>bn[3]))return false;
    for(const X of others){const dx=X.S.x-C.S.x,dz=X.S.z-C.S.z,vx=cx-C.S.x,vz=cz-C.S.z,L2=vx*vx+vz*vz;
      let t=Math.max(0,Math.min(1,(dx*vx+dz*vz)/L2));const px=C.S.x+vx*t-X.S.x,pz=C.S.z+vz*t-X.S.z;
      if(Math.hypot(px,pz)<1.05)return false;if(Math.hypot(cx-X.S.x,cz-X.S.z)<1.35)return false;}
    return true;};
  let best=o.az;if(!free&&!ok(o.az)){let f=false;for(let k=1;k<=18&&!f;k++)for(const sg of [1,-1]){const a=o.az+sg*k*10;if(ok(a)){best=a;f=true;break;}}}
  o.az=best;if(faceIt){const r=best*Math.PI/180;faceTo(C,C.S.x+Math.sin(r)*ce*dd,C.S.z+Math.cos(r)*ce*dd);}return cut(o);};
function route(C,pts,speed){let i=0;const pr=setAct(C,'walk',{to:pts[0],speed:speed||1});
  if(pts.length>1){const f=on(()=>{const S=C.S;if(S.act!=='walk'){off(f);return;}if(i<pts.length-1&&Math.hypot(pts[i][0]-S.x,pts[i][1]-S.z)<.32){i++;S.walkTarget=pts[i];}if(i>=pts.length-1)off(f);});}
  return pr;}
const faceCam=(...Cs)=>Cs.forEach(c=>faceTo(c,c.S.x,c.S.z+10));
/* ===== canecas de café (vapor proporcional à temperatura) e cuspe de café ===== */
function mkMug(){const g=new THREE.Group();
  const b=new THREE.Mesh(new THREE.CylinderGeometry(.052,.044,.095,16),toon(0xffffff));b.position.y=.047;ink(b,.005);g.add(b);
  const c=new THREE.Mesh(new THREE.CircleGeometry(.046,16),new THREE.MeshBasicMaterial({color:0x5a2f16}));c.rotation.x=-Math.PI/2;c.position.y=.092;g.add(c);
  const h=new THREE.Mesh(new THREE.TorusGeometry(.03,.007,6,12,Math.PI*1.3),toon(0xffffff));h.position.set(.055,.05,0);h.rotation.z=-Math.PI*.65;g.add(h);
  const st=[];for(let i=0;i<3;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex([[0,'rgba(255,255,255,.9)'],[.5,'rgba(255,255,255,.35)'],[1,'rgba(255,255,255,0)']]),transparent:true,depthWrite:false,fog:false}));s.scale.set(.09,.09,1);g.add(s);st.push(s);}
  g.userData.steam=st;g.visible=false;scene.add(g);return g;}
const MUG=mkMug();
on((dt,t)=>{if(!MUG.visible)return;const k=clamp((HUD.c-35)/45,0,1);MUG.userData.steam.forEach((s,i)=>{const u=(t*.45+i/3)%1;s.position.set(Math.sin(t*2+i*2)*.012,.12+u*.22,0);s.material.opacity=k*.75*Math.sin(u*Math.PI);s.scale.setScalar(.05+u*.11);});});
const SPRAY=[];
for(let i=0;i<26;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.018+Math.random()*.014,8,6),new THREE.MeshBasicMaterial({color:0x6b3a1c}));m.visible=false;scene.add(m);SPRAY.push({m,t:-1,vx:0,vy:0,vz:0});}
let _spk=0;
function spit(C,n,dir){const hp=new THREE.Vector3();C.head.getWorldPosition(hp);const a=C.hd.v;
  for(let i=0;i<(n||18);i++){const q=SPRAY[_spk++%SPRAY.length],sp=1.6+Math.random()*2.2,sa=a+(Math.random()-.5)*.9;q.t=0;q.vx=Math.sin(sa)*sp*(dir||1);q.vz=Math.cos(sa)*sp*(dir||1);q.vy=.6+Math.random()*1.5;q.m.position.set(hp.x+Math.sin(a)*.2,hp.y-.12,hp.z+Math.cos(a)*.2);q.m.visible=true;}
  sfx('splat',.9);}
on(dt=>{for(const q of SPRAY){if(q.t<0)continue;q.t+=dt;q.vy-=7*dt;q.m.position.x+=q.vx*dt;q.m.position.y+=q.vy*dt;q.m.position.z+=q.vz*dt;if(q.m.position.y<.02||q.t>1.6){q.t=-1;q.m.visible=false;}}});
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
