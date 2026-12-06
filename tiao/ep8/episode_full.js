const SHORT=new URLSearchParams(location.search).get('short')==='1';
/* ===== EPISÓDIO 8 — "A Fila do Mercado" (mãe: "volto em dois minutinhos") ===== */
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
const rose=npc('rose',{label:'ROSE',skin:SK[2],top:0xd6402c,pants:0x2a2f3a,hair:{style:'bun',color:0x1a0f0a,tie:0xffe14d},scale:.97,cheek:0xe86a5a});
const gil=npc('gil',{skin:SK[1],top:0xd6402c,hair:{style:'short',color:0x3a2418},pants:0x2a2f3a});
const cida=npc('cida',{label:'CIDA',skin:SK[5],top:0xff9d3d,torsoStyle:'dress',hair:{style:'bun',color:0x7a3a9a,tie:0xff9d3d},glasses:0x2a2530,scale:.97,cheek:0xff6f6f,blush:.8});
const aderbal=npc('aderbal',{skin:SK[0],top:0x7a8a5a,hair:{style:'sides',color:0xd8d8d8},glasses:0x333333,must:0xd8d8d8,pants:0x4a4a52,scale:.93});
const marta=npc('marta',{skin:SK[6],top:0x8a5ad6,torsoStyle:'dress',hair:{style:'bun',color:0x3a2418,tie:0x8a5ad6},scale:.96});
const vania=npc('vania',{skin:SK[3],top:0x4aa8a0,hair:{style:'pigtails',color:0x14101a,tie:0xffe14d},scale:1.0,cheek:0xe86a5a});
const bebe=npc('bebe',{skin:SK[3],top:0xffe14d,torsoStyle:'dress',hair:{style:'tuft',color:0x14101a},scale:.4,blush:.9,cheek:0xff6f8a});
const tales=npc('tales',{label:'TALES',skin:SK[0],top:0x2fa6a0,pants:0x3a3f50,shoe:0xf2f2f2,glasses:0x2a5fd6,hair:{style:'short',color:0x6b3b1e},scale:.99});
const ex1=npc('ex1',{skin:SK[4],top:0x3a4a6a,pants:0x22262e,hair:{style:'flat',color:0x14101a},glasses:0x222222});
const ex2=npc('ex2',{skin:SK[0],top:0xff9d4d,hair:null,hat:{type:'cap',color:0x2fa6a0},scale:.92});
const ex3=npc('ex3',{skin:SK[7],top:0xe5533d,torsoStyle:'dress',hair:{style:'afro',color:0x14101a},scale:.96});
const ex4=npc('ex4',{skin:SK[2],top:0x2f7d6a,hair:null,hat:{type:'band',color:0xe5533d},scale:1.03});
const ex5=npc('ex5',{skin:SK[1],top:0x7a5cd6,hair:{style:'pompadour',color:0x3a2418},scale:.98});
const ex6=npc('ex6',{skin:SK[6],top:0xffcf2e,torsoStyle:'dress',hair:{style:'ponytail',color:0x6b3b1e},scale:.95});
const ex7=npc('ex7',{skin:SK[3],top:0x3d7fd6,hair:{style:'mohawk',color:0x14101a},scale:1.02});
const ex8=npc('ex8',{skin:SK[5],top:0xff6f91,torsoStyle:'dress',hair:{style:'sides',color:0xb0b0b8},glasses:0xb0468a,scale:.94});
const l4a=npc('l4a',{skin:SK[0],top:0x2fa86a,torsoStyle:'dress',hair:{style:'ponytail',color:0xc88a3a},scale:.96});
const l4b=npc('l4b',{skin:SK[4],top:0xd6a02c,hair:{style:'flat',color:0x14101a},scale:1.0});
const l4c=npc('l4c',{skin:SK[2],top:0xff6f91,hair:{style:'afro',color:0x3a2418},scale:.97});
const DU=dudu,NE=neide,MA=marcao,TA=tales,RO=rose,GI=gil,CI=cida,AD=aderbal,MR=marta,VA=vania,BB=bebe;
const EXT=[ex1,ex2,ex3,ex4,ex5,ex6,ex7,ex8,l4a,l4b,l4c];
const think=id=>{window.__sfxlog.push(['voice',+simT.toFixed(3),id]);showCap(SCRIPT[id],VOICE.durs[id],'',true);return sleep(VOICE.durs[id]+.1);};
const setMood=(C,m)=>{C.S.mood=m;};
function shades(C,k){const sg=C.shadesG;if(!sg)return;sg.position.set(0,.205+(.016-.205)*k,.246+(.312-.246)*k);sg.rotation.x=-.58*(1-k);}
const _hp=new THREE.Vector3();
/* ===== geometria das filas ===== */
const QX=[-2.5,-1.0,.5,2.0,3.5,5.0,6.3];          // casas da fila (x)
const QZ3=LZ[3]+.45,QZ4=LZ[4]+.45;                  // z de quem espera no caixa 3 / 4
const QF=-1.05;                                    // olhando p/ o caixa, meio virado p/ a câmera
const EXITX=-6.2,EXITZ=.8;                       // saída (depois de pagar)
const AS=[-1.5,1.5];                        // "de lado": onde o Dudu cede a vez
function qp(C,slot,face,z){place(C,QX[slot],z===undefined?QZ3:z,face===undefined?QF:face);}
/* ===== carrinhos ===== */
const CARTS=[];
function mkCart(o){o=Object.assign({w:.52,l:.86,items:8,col:0xc9ced6,sc:1,seed:3,crates:0,meat:0},o);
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
  for(let i=0;i<o.crates;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(.42,.2,.3),toon(0xffcf2e));ink(b,.008);b.position.set(0,y0+.12+(i%3)*.19,(i<3?-.2:.2));g.add(b);
    for(let k=0;k<3;k++){const bt=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.14,8),toon(0x2a8c4a));bt.position.set(-.13+k*.13,y0+.12+(i%3)*.19+.15,(i<3?-.2:.2));g.add(bt);}}
  for(let i=0;i<o.meat;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(.4,.18,.26),toon(i%2?0xd6402c:0xff7a5c));ink(b,.008);b.position.set(0,y0+.12+i*.17,0);b.rotation.y=(i%3-1)*.2;g.add(b);}
  g.scale.setScalar(o.sc);g.visible=false;scene.add(g);CARTS.push(g);return g;}
const FOL=[];
on(()=>{for(const f of FOL){const C=f.C,a=C.hd.v,sa=Math.sin(a),ca=Math.cos(a);f.cart.position.set(C.S.x+sa*f.fz+ca*f.fx,0,C.S.z+ca*f.fz-sa*f.fx);f.cart.rotation.y=a+(f.yaw||0);}});
function cartWith(C,cart,fz,fx,yaw){cartFree(cart);FOL.push({C,cart,fz:fz===undefined?.78:fz,fx:fx||0,yaw:yaw||0});cart.visible=true;}
function cartFree(cart){const i=FOL.findIndex(f=>f.cart===cart);if(i>=0)FOL.splice(i,1);}
function cartAt(cart,x,z,yaw){cartFree(cart);cart.position.set(x,0,z);cart.rotation.y=yaw||0;cart.visible=true;}
const CD=mkCart({items:12,seed:5}),CM=mkCart({items:10,seed:9,col:0xe5533d}),CV1=mkCart({items:9,seed:12,col:0x3d7fd6}),CV2=mkCart({items:9,seed:13,col:0x2fa86a}),CV3=mkCart({items:9,seed:14,col:0xffcf2e});
const CMAR=mkCart({sc:1.45,items:4,seed:4,crates:6,meat:4,col:0xd6402c}),CX1=mkCart({items:6,seed:21}),CX2=mkCart({items:3,seed:22}),CX3=mkCart({items:5,seed:23}),CX4=mkCart({items:4,seed:24}),CX5=mkCart({items:5,seed:25}),CX6=mkCart({items:6,seed:26}),CX7=mkCart({items:4,seed:27});
/* ===== adereços na mão ===== */
const HP=[];
on(()=>{for(const h of HP){h.C.ARM[h.i].hand.getWorldPosition(_hp);h.obj.position.set(_hp.x+(h.ox||0),_hp.y+(h.oy||0),_hp.z+(h.oz||0));}});
function holdIn(obj,C,i,o){holdOut(obj);HP.push(Object.assign({obj,C,i},o||{}));obj.visible=true;}
function holdOut(obj){const k=HP.findIndex(h=>h.obj===obj);if(k>=0)HP.splice(k,1);}
function mkJar(){const g=new THREE.Group();const b=new THREE.Mesh(new THREE.CylinderGeometry(.075,.07,.17,16),toon(0xffffff));ink(b,.008);g.add(b);const l=new THREE.Mesh(new THREE.CylinderGeometry(.078,.078,.04,16),toon(0x2f6fd6));l.position.y=.1;g.add(l);
  const lb=new THREE.Mesh(new THREE.PlaneGeometry(.1,.07),new THREE.MeshBasicMaterial({map:ctex(100,70,(c,W2,H2)=>{c.fillStyle='#fff';c.fillRect(0,0,W2,H2);c.fillStyle='#d6402c';c.fillRect(0,0,W2,18);c.fillStyle='#2f6fd6';c.font='700 18px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.fillText('REQUEIJÃO',W2/2,46);})}));lb.position.set(0,0,.076);g.add(lb);g.visible=false;scene.add(g);return g;}
function mkLemon(){const m=new THREE.Mesh(new THREE.SphereGeometry(.06,12,10),toon(0xffe14d));m.scale.set(1.25,1,1);ink(m,.008);m.visible=false;scene.add(m);return m;}
function mkTomato(){const m=new THREE.Mesh(new THREE.SphereGeometry(.07,12,10),toon(0xe5333d));ink(m,.008);m.visible=false;scene.add(m);return m;}
function mkCoupons(){const g=new THREE.Group();for(let i=0;i<7;i++){const p=new THREE.Mesh(new THREE.BoxGeometry(.12,.002,.2),new THREE.MeshLambertMaterial({color:i%2?0xfff7d0:0xffffff}));p.position.set(i*.012,i*.002,0);p.rotation.y=-.5+i*.17;g.add(p);}
  const a=new THREE.Mesh(new THREE.BoxGeometry(.14,.004,.22),new THREE.MeshLambertMaterial({color:0xffcf2e}));a.position.y=.016;g.add(a);g.visible=false;scene.add(g);return g;}
const JAR=mkJar(),LEMON=mkLemon(),TOMATO=mkTomato(),COUP=mkCoupons(),GUM=(()=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.08,.11,.02),toon(0x2fb58a));ink(m,.005);m.visible=false;scene.add(m);return m;})();
/* crachá/colete do mercado (o Dudu vira funcionário) */
function staff(on_){if(on_)DU.setLook({apron:0xd6402c});else{DU.setLook({apron:null});if(DU.apronM)DU.apronM.visible=false;}}
/* ===== HUD: Filômetro (tempo na fila + quantos passaram na frente) ===== */
let FIL={t:0,n:0};
const mmss=s=>{s=Math.max(0,Math.round(s));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');};
function fil(t,n,bump){FIL.t=t;if(n!==undefined)FIL.n=n;const e=$('fil');e.classList.add('on');$('fmm').textContent=mmss(FIL.t);$('fnf').textContent=FIL.n;
  e.classList.remove('lo','mid','hi');e.classList.add(FIL.t<240?'lo':FIL.t<900?'mid':'hi');
  if(bump){e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump');}}
function filOff(){$('fil').classList.remove('on');}
async function filTo(t2,sec,n){const t1=FIL.t;await anim(sec,e=>{FIL.t=t1+(t2-t1)*e;$('fmm').textContent=mmss(FIL.t);const k=FIL.t;const el=$('fil');el.classList.remove('lo','mid','hi');el.classList.add(k<240?'lo':k<900?'mid':'hi');},EZ);if(n!==undefined)fil(t2,n,true);}
function filN(n){FIL.n=n;$('fnf').textContent=n;const e=$('fil');e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump');sfx('pop',1);}
function paIcon(v){$('pa').classList.toggle('on',v);}
/* tempo ambiente do relógio da loja (apenas texto da tela) */
function tem(rows,hi){const e=$('tem');e.classList.toggle('on',!!rows);if(rows){[...e.querySelectorAll('li')].forEach((l,i)=>{l.classList.toggle('show',i<rows);l.classList.toggle('hi',i===hi);});}}
/* a voz do alto-falante: legenda sem mexer a boca de ninguém */
function pa(id){window.__sfxlog.push(['chime',+simT.toFixed(3),1]);window.__sfxlog.push(['voice',+simT.toFixed(3)+.35,id]);MK.paT=simT;paIcon(true);
  const d=VOICE.durs[id];showCap(SCRIPT[id],d+.35,'',false);return sleep(d+.5).then(()=>paIcon(false));}
/* conversa em "blá blá" da mamãe com a Cida */
function mute(C,sec){const n=Math.ceil(sec*30)+5,env=[];for(let i=0;i<n;i++)env.push(22+26*Math.abs(Math.sin(i*.55+(C.S.x||0)))*(i%11<8?1:.2));C.S.env=env;C.S.vis=null;C.S.envT0=simT;C.S.envPrev=0;C.S.talk=true;return sleep(sec).then(()=>{C.S.env=null;C.S.talk=false;});}
/* ===== rota + câmera ===== */
function route(C,pts,speed){let i=0;const pr=setAct(C,'walk',{to:pts[0],speed:speed||1});
  if(pts.length>1){const f=on(()=>{const S=C.S;if(S.act!=='walk'){off(f);return;}if(i<pts.length-1&&Math.hypot(pts[i][0]-S.x,pts[i][1]-S.z)<.32){i++;S.walkTarget=pts[i];}if(i>=pts.length-1)off(f);});}
  return pr;}
const closeOn=(C,o)=>{o=Object.assign({at:C,h:1.2,d:2.5,az:0,el:3,fov:34,rate:0},o||{});
  const dd=o.d*(o.d<6?1.32:1.12),ce=Math.cos(o.el*Math.PI/180),others=CHARS.filter(c=>c!==C&&c.root.visible),cor=window.CURSET&&window.CURSET.name==='corredor';
  const ok=a=>{const r=a*Math.PI/180,cx=C.S.x+Math.sin(r)*ce*dd,cz=C.S.z+Math.cos(r)*ce*dd;
    if(cx<(cor?-8.4:-6.9)||cx>(cor?8.4:6.9)||cz>6.4||cz<(cor?-4.2:-5.6))return false;
    for(const X of others){const dx=X.S.x-C.S.x,dz=X.S.z-C.S.z,vx=cx-C.S.x,vz=cz-C.S.z,L2=vx*vx+vz*vz;
      let t=Math.max(0,Math.min(1,(dx*vx+dz*vz)/L2));const px=C.S.x+vx*t-X.S.x,pz=C.S.z+vz*t-X.S.z;
      if(Math.hypot(px,pz)<1.05)return false;if(Math.hypot(cx-X.S.x,cz-X.S.z)<1.35)return false;}
    return true;};
  let best=o.az;if(!ok(o.az)){let f=false;for(let k=1;k<=18&&!f;k++)for(const sg of [1,-1]){const a=o.az+sg*k*10;if(ok(a)){best=a;f=true;break;}}}
  o.az=best;return cut(o);};
const faceCam=(...Cs)=>Cs.forEach(c=>faceTo(c,c.S.x,c.S.z+10));
const faceLeft=(...Cs)=>Cs.forEach(c=>{c.hd.t=QF;});
/* a Rose atende: bip bip bip */
async function bips(n,gap){for(let i=0;i<n;i++){sfx('bip',1);await W(gap||.22);}}
/* sai depois de pagar (vai pra esquerda, na frente do balcão) e some */
async function leave(C,cart,speed){await route(C,[[QX[0]-.4,EXITZ],[EXITX,EXITZ]],speed||1.15);C.root.visible=false;if(cart){cartFree(cart);cart.visible=false;}}
/* estado base de cada ato */
function stageBase(o){o=o||{};
  hideAll();useSet('mercado');MK.beltRun[3]=MK.beltRun[4]=false;MK.items[3].visible=MK.items[4].visible=false;MK.paT=-9;
  CARTS.forEach(c=>{cartFree(c);c.visible=false;});HP.length=0;[JAR,LEMON,TOMATO,COUP,GUM].forEach(p=>p.visible=false);
  [DU,NE,MA,TA,RO,GI,CI,AD,MR,VA,BB,...EXT].forEach(c=>{c.S.frozen=false;c.S.look=null;c.S.mood=null;c.S.stars=false;c.S.noSep=false;c.S.carry=null;c.S.speed=1;c.P.rot=0;c.SPR&&c.SPR.rot&&c.SPR.rot.snap(0);setAct(c,'idle');c.root.visible=false;});
  look(DU,'base');shades(DU,0);staff(false);
  show(RO);place(RO,-4.35,-.5,Math.PI/2);show(GI);place(GI,-4.35,LZ[4]-.1,Math.PI/2);
  filOff();tem(0);paIcon(false);$('rew').classList.remove('on');endCard(false);
}
/* ===== relógio do Filômetro (corre sozinho, em segundos de história) ===== */
let FILRATE=0;
on((dt)=>{if(FILRATE){FIL.t+=dt*FILRATE;const k=FIL.t,el=$('fil');$('fmm').textContent=mmss(k);el.classList.remove('lo','mid','hi');el.classList.add(k<240?'lo':k<900?'mid':'hi');}});
const filRun=r=>{FILRATE=r;};
/* rebobinar (VHS) + cartão de capítulo */
async function rewind(n,label,sec){const r=$('rew');r.classList.add('on');sfx('rewind',1);chapter(n,label,sec);await W(sec);r.classList.remove('on');}
/* bebê sentado no carrinho */
let BABY=null;on(()=>{if(BABY&&BB.root.visible){BB.S.x=BABY.position.x-Math.sin(BABY.rotation.y)*.0;BB.S.z=BABY.position.z;BB.S.y=.5;}});
/* ===== EP.8 — CENAS ===== */
/* ---------- utilitários de fila ---------- */
const LQ=[];                                   // fila de trás do Dudu (índice 0 = casa 1)
function setQ(list){LQ.length=0;list.forEach(([C,cart],i)=>{show(C);place(C,QX[i+1],QZ3,QF);C.S.noSep=false;setAct(C,'idle');if(cart)cartWith(C,cart);LQ.push({C,cart});});}
async function qshift(){await Promise.all(LQ.map((e,i)=>setAct(e.C,'walk',{to:[QX[i+1],QZ3],speed:1.25}).then(()=>{e.C.hd.t=QF;})));}
function belt3(on_){MK.beltRun[3]=on_;MK.items[3].visible=on_;}
let HID=[];
function toCor(){HID=[...CHARS.filter(c=>c.root.visible),...CARTS.filter(c=>c.visible),...[JAR,LEMON,TOMATO,COUP,GUM].filter(p=>p.visible)];HID.forEach(o=>{if(o.root)o.root.visible=false;else o.visible=false;});useSet('corredor');}
function toMk(){useSet('mercado');HID.forEach(o=>{if(o.root)o.root.visible=true;else o.visible=true;});HID=[];holdOut(JAR);JAR.visible=false;}
async function leave4(C,cart,speed){await route(C,[[-3.0,-2.2],[-6.2,-2.2],[-6.2,.8]],speed||1.3);C.root.visible=false;if(cart){cartFree(cart);cart.visible=false;}}
const mv3=(C,s)=>setAct(C,'walk',{to:[QX[s],QZ3],speed:1.3}).then(()=>{C.hd.t=QF;});
/* o Dudu abre caminho e o "próximo" passa (o Dudu está na casa 0) */
async function serve(P,cart,o){o=o||{};
  const back=route(DU,[AS],1.35);LQ.shift();
  await W(.25);const goP=setAct(P,'walk',{to:[QX[0],QZ3],speed:1.35});qshift();
  faceTo(DU,QX[0],QZ3);DU.S.look=P;
  await goP;faceLeft(P);setAct(P,'idle');
  if(o.onAtCaixa)o.onAtCaixa();
  belt3(true);setAct(RO,'press');const nb=o.bips||4;await bips(nb,.2);belt3(false);setAct(RO,'idle');
  if(o.hold)await o.hold();
  const out=leave(P,cart,1.25);await W(.75);
  if(o.extra)(async()=>{await out;o.extra.forEach(c=>{cartFree(c);c.visible=false;});if(o.baby){BABY=null;BB.root.visible=false;}})();
  route(DU,[[QX[0],QZ3]],1.2).then(()=>{faceLeft(DU);DU.S.look=null;});
  await out;}
const jarIn=C=>holdIn(JAR,C,1,{oy:.04});
/* ============ ATO A — flash-forward: o fim da espera ============ */
function stageEnd(){
  stageBase();
  setQ([[ex3,CX1],[ex4,CX2],[ex5,CX3],[ex6,CX4],[ex7,CX5],[ex8,CX6]]);[['fan'],['hold','angry'],['tense'],['hold','angry'],['fan'],['facepalm']].forEach((a,i)=>setAct(LQ[i].C,a[0],a[1]?{hold:a[1]}:undefined));
  show(DU);place(DU,QX[0],QZ3,QF);cartWith(DU,CD);faceTo(RO,DU.S.x,DU.S.z);
  fil(23*60+8,7);
}
async function sA(){
  stageEnd();
  cut({at:[.6,1.3,-.2],d:7.4,az:3,el:6,fov:44});
  await W(.9);
  closeOn(RO,{az:38,d:2.9,h:1.45});const p1=say(RO,'A01');await p1;
  closeOn(DU,{az:-12,d:2.5,h:1.45});DU.S.look='cam';setAct(DU,'tense');const p2=say(DU,'A02');await p2;
  closeOn(RO,{az:38,d:2.9,h:1.45});setAct(RO,'hold',{hold:'point'});const p3=say(RO,'A03');await p3;
  cut({at:[1.8,1.3,-.2],d:6.8,az:-4,el:5,fov:44});window.shake=.8;sfx('sting',1);
  await W(.55);
  closeOn(DU,{az:-12,d:2.5,h:1.45});DU.S.look='cam';setAct(DU,'shrug');const p4=say(DU,'A04');await p4;
  await W(.35);
  filOff();await rewind('SÁBADO','10:02',SHORT?2.0:2.4);
}
/* ============ ATO B — a fila, a troca de caixa, "volto em dois minutinhos" ============ */
function stageB(){
  stageBase();
  [[l4a,CX1],[l4b,CX2],[l4c,CX3]].forEach(([C,k],i)=>{show(C);place(C,QX[i],QZ4,QF);cartWith(C,k);setAct(C,'idle');});
  show(ex2);place(ex2,QX[0],QZ3,QF);cartWith(ex2,CX4);
}
async function sB(){
  if(SHORT){stageB2();return sBend();}
  stageB();
  show(MR);place(MR,QX[1],QZ3,QF);cartWith(MR,CX5);show(ex1);place(ex1,QX[2],QZ3,QF);cartWith(ex1,CX6);
  show(DU);show(NE);
  // chegada
  place(DU,6.7,-1.95,-Math.PI/2);cartWith(DU,CD);place(NE,8.0,-1.95,-Math.PI/2);cartWith(NE,CM);
  cut({at:[2.2,1.2,-1.9],d:7.4,az:-26,el:8,fov:44});
  const w1=route(DU,[[3.2,-1.95]],.85),w2=route(NE,[[4.9,-1.95]],.85);const p1=say(NE,'B01');
  await Promise.all([w1,w2,p1]);
  faceTo(DU,-1,-1.95);faceTo(NE,-1,-1.95);
  closeOn(DU,{az:-14,d:2.5,h:1.45});DU.S.look=NE;faceTo(DU,NE.S.x,NE.S.z,.65);const p2=say(DU,'B02');setAct(DU,'shrug');await p2;
  closeOn(NE,{az:14,d:2.6,h:1.4});faceTo(NE,DU.S.x,DU.S.z,.65);const p3=say(NE,'B03');setAct(NE,'point');await p3;setAct(NE,'idle');
  // Dudu calcula
  cut({at:[2.0,1.4,-1.9],d:7.0,az:-18,el:8,fov:44});faceTo(DU,.5,-3.15);DU.S.look=[.5,-3.15];setAct(DU,'think');
  const p4=think('B04');await W(1.5);setAct(DU,'point');faceTo(DU,-.5,-3.15);
  go({at:[1.0,1.2,-3.0],d:6.2,az:-12,el:8,fov:44});await p4;setAct(DU,'idle');
  // vão pra fila 4
  faceCam(NE);
  const w3=route(DU,[[2.0,-2.2],[2.0,QZ4]],1.0),w4=route(NE,[[3.5,-2.2],[3.5,QZ4]],1.0);
  go({at:[1.9,1.1,-2.4],d:7.4,az:-4,el:8,fov:44});await Promise.all([w3,w4]);faceLeft(DU,NE);
  // aviso do tomate
  holdIn(TOMATO,GI,1,{oy:.05});setAct(GI,'hold',{hold:'shock'});setAct(l4a,'shrug');
  cut({at:[-1.0,1.4,-3.6],d:6.4,az:12,el:6,fov:44});
  await pa('B05');
  // a do lado voa
  cut({at:[-1.2,1.2,-.4],d:7.2,az:-10,el:6,fov:44});
  const p6=say(NE,'B06');
  faceTo(NE,-1,0);setAct(NE,'point');
  (async()=>{await W(.2);belt3(true);setAct(RO,'press');await bips(5,.14);belt3(false);setAct(RO,'idle');})();
  (async()=>{await W(.5);const lv=leave(ex2,CX4,1.5);await W(.5);mv3(MR,0);mv3(ex1,1);await lv;})();
  await p6;setAct(NE,'idle');
  // trocam
  closeOn(DU,{az:-14,d:2.4,h:1.45});const p7=say(DU,'B07');setAct(DU,'hold',{hold:'cheer'});await p7;setAct(DU,'idle');
  // Dudu e Neide atravessam o corredor até a fila 3
  const w5=route(DU,[[2.0,-2.1],[QX[2],-.7],[QX[2],QZ3]],1.35),w6=route(NE,[[3.5,-2.1],[QX[3],-.7],[QX[3],QZ3]],1.35);
  go({at:[1.4,1.2,-1.4],d:7.2,az:-8,el:8,fov:44});
  const p8=pa('B08');
  // a fila 4 flui na hora
  [[l4a,CX1],[l4b,CX2],[l4c,CX3]].forEach(([C,k],i)=>(async()=>{await W(.9+i*.7);await leave4(C,k,1.4);})());
  await Promise.all([w5,w6]);faceLeft(DU,NE);
  setAct(MR,'hold',{hold:'proud'});holdIn(COUP,MR,1,{oy:.02});
  await p8;
  // toda vez
  closeOn(DU,{az:-8,d:2.4,h:1.45});DU.S.look='cam';setAct(DU,'facepalm');await think('B09');setAct(DU,'idle');DU.S.look=null;
  await sBend();
}
function stageB2(){stageBase();show(MR);place(MR,QX[0],QZ3,QF);cartWith(MR,CX5);holdIn(COUP,MR,1,{oy:.02});setAct(MR,'hold',{hold:'proud'});
  show(ex1);place(ex1,QX[1],QZ3,QF);cartWith(ex1,CX6);show(DU);place(DU,QX[2],QZ3,QF);cartWith(DU,CD);show(NE);place(NE,QX[3],QZ3,QF);cartWith(NE,CM);}
async function sBend(){
  // a lista de cupons da Marta (a fila trava) e a mamãe lembra do requeijão
  setAct(MR,'idle');
  cut({at:[-.5,1.2,-.3],d:6.4,az:6,el:6,fov:44});
  setAct(RO,'press');bips(9,.55);
  const p10=say(NE,'B10');setAct(NE,'hold',{hold:'shock'});
  closeOn(NE,{az:10,d:2.5,h:1.4});await p10;
  closeOn(DU,{az:-12,d:2.4,h:1.45});DU.S.look=NE;faceTo(DU,NE.S.x,NE.S.z,.65);const p11=say(DU,'B11');setAct(DU,'facepalm');await p11;
  // a mãe sai
  closeOn(NE,{az:10,d:2.6,h:1.4});faceTo(NE,DU.S.x,DU.S.z,.65);setAct(NE,'idle');const p12=say(NE,'B12');setAct(NE,'point');
  await W(1.9);
  cartAt(CM,QX[2]+.15,QZ3+1.0,-1.05);
  go({at:[1.4,1.2,0],d:6.6,az:8,el:6,fov:44});
  await W(1.2);
  fil(0,0,true);filRun(1);
  const wk=route(NE,[[QX[3]+.2,1.4],[7.4,1.4]],1.25);await p12;
  closeOn(DU,{az:-12,d:2.5,h:1.45});DU.S.look='cam';setAct(DU,'idle');
  await think('B13');
  await wk;NE.root.visible=false;
}

/* ============ ATO C — a espera: todo mundo passa na frente ============ */
function stageC(){
  stageBase();
  show(DU);place(DU,QX[0],QZ3,QF);cartWith(DU,CD);cartAt(CM,QX[0]+.5,QZ3+1.0,-1.05);
  setQ([[AD,null],[VA,CV1],[MA,CMAR],[TA,null]]);
  cartWith(VA,CV1,.78,0);cartWith(VA,CV2,1.42,0);cartWith(VA,CV3,2.06,0);
  holdIn(LEMON,AD,1,{oy:.05});setAct(AD,'idle');
  BABY=CV1;show(BB);place(BB,CV1.position.x,CV1.position.z,QF);BB.S.y=.5;
  cartWith(MA,CMAR,1.1,0);holdIn(GUM,TA,1,{oy:.05});
}
async function sC(){
  stageC();
  // casas: [0]=AD  [1]=VA  [2]=MA  [3]=TA
  show(DU);show(AD);show(VA);show(MA);show(TA);
  // a espera começa tranquila
  filRun(0);fil(124,0,true);
  closeOn(DU,{az:-14,d:2.5,h:1.45});DU.S.look='cam';
  if(!SHORT){await think('C01');DU.S.look=null;}
  // corredor: mamãe + Cida
  if(!SHORT){
    toCor();place(NE,-1.6,1.6,.9);place(CI,1.1,1.6,-.9);show(NE);show(CI);setAct(NE,'wave');setAct(CI,'wave');
    cut({at:[0,1.3,1.6],d:4.4,az:0,el:4,fov:42,set:'corredor'});
    const p2=say(NE,'C02');await W(.9);setAct(NE,'idle');setAct(CI,'idle');mute(CI,4.6);
    filTo(520,3.6);go({at:[0,1.3,1.6],d:3.4,az:8,el:4,fov:40});await p2;
    toMk();NE.root.visible=false;CI.root.visible=false;
  }
  // 1ª vez: "Próximo!"
  filRun(0);
  cut({at:[-2.0,1.3,0],d:4.8,az:0,el:4,fov:44});show(DU);
  const p3=say(RO,'C03');setAct(RO,'hold',{hold:'point'});
  closeOn(RO,{az:30,d:2.3,h:1.45});await p3;setAct(RO,'idle');
  // cede pro Aderbal
  cut({at:[-2.0,1.2,.35],d:4.6,az:-6,el:4,fov:42});
  const p4=say(DU,'C04');setAct(DU,'point');
  await W(1.2);
  const sv1=serve(AD,null,{bips:1});filTo(600,2.4);
  await p4;
  go({at:[-2.0,1.2,.7],d:4.6,az:-10,el:6,fov:42});
  await sv1;filN(1);
  closeOn(DU,{az:-12,d:2.5,h:1.45});DU.S.look='cam';setAct(DU,'hold',{hold:'proud'});
  await think('C05');setAct(DU,'idle');DU.S.look=null;
  // 2ª vez: Vânia e as 3 carrinhos
  filTo(780,3.0);
  const p6=say(RO,'C06');await p6;
  cut({at:[-2.2,1.1,.5],d:5.0,az:-8,el:4,fov:44});
  const p7=say(DU,'C07');setAct(DU,'point');
  await W(.8);
  const sv2=serve(VA,CV1,{bips:7,extra:[CV2,CV3],baby:true,hold:async()=>{setAct(RO,'shrug');await W(.4);setAct(RO,'idle');}});
  await p7;
  await sv2;filN(2);
  closeOn(DU,{az:-12,d:2.5,h:1.45});DU.S.look='cam';setAct(DU,'facepalm');
  await think('C08');setAct(DU,'idle');DU.S.look=null;
  // corredor: oferta relâmpago + duelo
  filTo(1000,3.0);
  const wa=(async()=>{
    toCor();COR.rollOn=false;COR.roll.position.set(-7,.14,2.6);
    place(NE,-2.6,.3,Math.PI/2);place(CI,2.6,.3,-Math.PI/2);show(NE);show(CI);setAct(NE,'idle');setAct(CI,'idle');
    cut({at:[0,1.3,.4],d:5.2,az:0,el:4,fov:42,set:'corredor'});sfx('wind',1);
    const pp=pa('C09');
    await W(2.0);COR.rollOn=true;
    setAct(NE,'hold',{hold:'shock'});setAct(CI,'hold',{hold:'shock'});
    await W(1.6);
    // olhar de ponta a ponta
    closeOn(NE,{az:55,d:1.7,h:1.5,fov:26});setAct(NE,'tense');sfx('sting',1);await W(1.1);
    closeOn(CI,{az:-55,d:1.7,h:1.5,fov:26});setAct(CI,'tense');await W(1.1);
    await pp;
  })();
  await wa;
  const p10=say(NE,'C10');setAct(NE,'point');
  cut({at:[0,1.1,.4],d:5.0,az:0,el:4,fov:42});
  const wn=route(NE,[[-.55,.3]],1.8),wc=route(CI,[[.55,.3]],1.35);
  await Promise.all([wn,wc]);
  holdIn(JAR,NE,1,{oy:.06});COR.rollOn=false;
  setAct(NE,'victory');setAct(CI,'cry');sfx('cheer',1);flash(.35);window.shake=.6;
  closeOn(NE,{az:10,d:2.6,h:1.35});await p10;
  toMk();NE.root.visible=false;CI.root.visible=false;holdOut(JAR);JAR.visible=false;
  // 3ª vez: Marcão e o churrasco do time
  filTo(1180,2.6);
  const p11=say(RO,'C11');cut({at:[-1.4,1.3,0],d:6.0,az:0,el:5,fov:44});await p11;
  const p12=say(MA,'C12');
  cut({at:[-2.2,1.2,.5],d:5.2,az:-6,el:4,fov:44});
  setAct(DU,'point');
  await W(.9);
  const sv3=serve(MA,CMAR,{bips:12,hold:async()=>{window.shake=1.0;setAct(RO,'facepalm');await W(.8);setAct(RO,'idle');}});
  await p12;await sv3;filN(3);
  // quem tem o quê
  filTo(1290,3.0);
  closeOn(DU,{az:-12,d:2.5,h:1.45});DU.S.look='cam';setAct(DU,'tense');
  const p13=think('C13');
  (async()=>{await W(3.2);tem(1);sfx('ding',.8);await W(1.2);tem(2);sfx('ding',.8);await W(.8);tem(3);sfx('ding',.8);await W(1.0);tem(4,3);sfx('ding',1);})();
  await p13;await W(.3);tem(0);setAct(DU,'idle');DU.S.look=null;
  // crachá
  cut({at:[-1.8,1.25,.2],d:3.4,az:8,el:4,fov:36});
  const p14=say(RO,'C14');setAct(RO,'hold',{hold:'point'});
  await W(2.4);staff(true);sfx('pop',1);flash(.25);
  setAct(DU,'hold',{hold:'shock'});
  await p14;setAct(RO,'idle');
  // Tales e o chiclete
  if(!SHORT){
    closeOn(TA,{az:-14,d:2.6,h:1.4});const p15=say(TA,'C15');setAct(TA,'idle');await p15;
    cut({at:[-1.2,1.3,.3],d:4.2,az:-8,el:5,fov:38});setAct(DU,'shrug');
    filTo(1320,1.5);const sv4=serve(TA,null,{bips:1});await sv4;filN(4);
  }else{filTo(1320,1.5);await serve(TA,null,{bips:1});filN(4);}
  // montagem: pode passar ×3
  closeOn(DU,{az:-12,d:2.5,h:1.45});DU.S.look='cam';setAct(DU,'idle');
  const p16=say(DU,'C16');
  await W(.2);
  const pas=[[ex1,CX1,5],[ex2,CX2,6],[l4a,CX3,7]];
  for(let i=0;i<3;i++){
    const [C,k,n]=pas[i];
    show(C);place(C,QX[1],QZ3,QF);cartWith(C,k);LQ.unshift({C,cart:k});
    cut({at:[-2.2,1.2,.5],d:4.8,az:-6+i*5,el:4,fov:42});
    setAct(DU,'point');
    const sv=serve(C,k,{bips:2});await W(.6);
    filTo(1340+i*24,.9);await sv;filN(n);setAct(DU,'idle');
  }
  await p16;
}
/* ============ ATO D — mamãe volta (e a compra enfim passa) ============ */
async function sD(){
  stageEnd();
  // a mesma imagem do começo: fila furiosa, Dudu na casa 0
  cut({at:[.6,1.3,-.2],d:7.4,az:3,el:6,fov:44});
  show(NE);place(NE,7.0,1.35,-Math.PI/2);setAct(NE,'walk',{to:[-.9,1.0],speed:1.7});
  jarIn(NE);
  await W(.7);
  const p1=say(NE,'D01');
  go({at:[-1.4,1.2,.6],d:5.8,az:-4,el:6,fov:42});
  await p1;
  closeOn(NE,{az:-10,d:2.6,h:1.4});faceTo(NE,DU.S.x,DU.S.z,.45);setAct(NE,'hold',{hold:'proud'});
  const p2=say(NE,'D02');await p2;setAct(NE,'idle');
  closeOn(DU,{az:-12,d:2.5,h:1.45});DU.S.look=NE;faceTo(DU,NE.S.x,NE.S.z,.65);filTo(23*60+30,2.6);
  const p3=say(DU,'D03');setAct(DU,'tense');await p3;
  closeOn(NE,{az:-10,d:2.6,h:1.4});faceTo(NE,DU.S.x,DU.S.z,.45);setMood(NE,'happy');
  const p4=say(NE,'D04');await p4;setMood(NE,null);
  // vão pro caixa: a fila de trás ruge
  filRun(0);filOff();LQ.forEach(e=>setAct(e.C,'hold',{hold:'angry'}));
  if(SHORT){
    await W(.2);
    toCaixa();
    cut({at:[-3.2,1.3,-.1],d:4.2,az:8,el:5,fov:38});
    const p12=say(RO,'D12');setAct(RO,'hold',{hold:'shock'});await p12;
    const p13=say(NE,'D13');setAct(NE,'idle');closeOn(NE,{az:-4,d:2.6,h:1.4});await p13;
    return;
  }
  toCaixa();
  cut({at:[-3.0,1.3,.1],d:4.6,az:6,el:5,fov:40});
  const p5=say(RO,'D05');await p5;
  closeOn(NE,{az:-4,d:2.7,h:1.4});NE.hd.t=-.9;const p6=say(NE,'D06');setAct(NE,'point');await p6;setAct(NE,'idle');
  closeOn(DU,{az:-10,d:2.5,h:1.45});DU.S.look='cam';const p7=say(DU,'D07');setAct(DU,'shrug');tem(4,3);await p7;tem(0);
  // o requeijão sem preço
  cut({at:[-4.0,1.35,-.3],d:3.0,az:20,el:4,fov:36});holdOut(JAR);JAR.visible=false;holdIn(JAR,RO,1,{oy:.06});
  sfx('bip',1);await W(.45);sfx('buzz',1);await W(.4);
  const p8=pa('D08');setAct(RO,'hold',{hold:'point'});
  cut({at:[-3.0,1.3,.1],d:4.4,az:8,el:5,fov:40});
  await W(.6);
  const p9=say(RO,'D09');await p9;await p8;
  closeOn(DU,{az:-10,d:2.5,h:1.45});DU.S.look='cam';setAct(DU,'facepalm');await think('D10');setAct(DU,'idle');
  cut({at:[-4.0,1.35,-.3],d:3.4,az:20,el:4,fov:36});
  await pa('D11');
  const p12=say(RO,'D12');setAct(RO,'idle');cut({at:[-3.2,1.3,-.1],d:4.2,az:8,el:5,fov:38});await p12;
  closeOn(NE,{az:-6,d:2.6,h:1.4});const p13=say(NE,'D13');setAct(NE,'hold',{hold:'cheer'});await p13;
}
/* levam os dois pro balcão */
function toCaixa(){
  LQ.forEach(e=>{e.C.root.visible=true;});cartFree(CD);CD.visible=false;
  place(DU,-2.6,.95,-.5);place(NE,-3.45,.95,.4);cartWith(DU,CD,.78,.5);
  faceTo(RO,NE.S.x,NE.S.z);NE.hd.t=-1.0;DU.hd.t=-.85;NE.S.look=RO;DU.S.look=RO;
  belt3(true);MK.beltRun[3]=false;
}
/* ============ ATO E — "esqueci o café" (o loop) ============ */
async function sE(){
  stageBase();
  show(DU);show(NE);
  place(DU,-6.5,1.15,-1.0);place(NE,-4.5,1.15,-.9);cartWith(DU,CD,.78,0);cartWith(NE,CM,.78,0);
  cut({at:[-4.8,1.2,1.2],d:6.2,az:6,el:6,fov:44});
  setAct(NE,'walk',{to:[-5.2,1.15],speed:.6});
  const p1=say(NE,'E01');await W(.6);
  setAct(NE,'idle');NE.hd.t=-.4;
  await p1;
  closeOn(NE,{az:-10,d:2.6,h:1.4});NE.hd.t=0;const p2=say(NE,'E02');setAct(NE,'point');await W(1.6);
  route(NE,[[-3.4,1.15],[7.0,1.15]],1.6);
  await p2;
  // Dudu fica
  cut({at:[DU.S.x,1.35,DU.S.z],d:2.8,az:12,el:3,fov:34});DU.S.look='cam';
  fil(0,0,true);filRun(1);
  const p3=think('E03');
  await W(.4);go({at:[DU.S.x,1.4,DU.S.z],d:1.9,az:10,el:3,fov:30});
  await p3;
  await W(SHORT?.8:1.4);
}
/* ============ ATO F — Tradutor de Mãe ============ */
async function sF(){
  cut({at:[DU.S.x,1.3,DU.S.z],d:3.0,az:12,el:3,fov:34});
  setAct(DU,'idle');DU.S.look='cam';
  await W(.8);endCard(true);
  const n=4;for(let i=1;i<=n;i++){trad(i);sfx('ding',.7);await W(SHORT?.55:.95);}
  await W(SHORT?1.4:2.6);
}
const trad=n=>{[...document.querySelectorAll('#end .tr li')].forEach((l,i)=>l.classList.toggle('show',i<n));};
(async()=>{
  const S=async(n,f)=>{(window.__marks=window.__marks||[]).push([n,+simT.toFixed(2)]);await f();};
  const only=(new URLSearchParams(location.search).get('only')||'').split(',').filter(Boolean);
  const ALL=[['sA',sA],['sB',sB],['sC',sC],['sD',sD],['sE',sE],['sF',sF]];
  window.__only=only.length>0;
  await W(.4);
  for(const [n,f] of ALL){if(only.length&&!only.includes(n))continue;await S(n,f);}
  window.__done=true;window.__total=simT;
})().catch(e=>{console.error('EPISODE ERR',e&&e.stack||e);window.__err=String(e&&e.stack||e);});
window.__ready=true;requestAnimationFrame(tick);
