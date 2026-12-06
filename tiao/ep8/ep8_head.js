const SHORT=new URLSearchParams(location.search).get('short')==='1';const TRIM=SHORT;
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
function mkCart(o){o=Object.assign({w:.52,l:.86,items:8,col:0x7c93b4,sc:1,seed:3,crates:0,meat:0},o);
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
const mmss=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+'<small>min</small> '+String(s%60).padStart(2,'0')+'<small>s</small>';};
function fil(t,n,bump){FIL.t=t;if(n!==undefined)FIL.n=n;const e=$('fil');e.classList.add('on');$('fmm').innerHTML=mmss(FIL.t);$('fnf').textContent=FIL.n;
  e.classList.remove('lo','mid','hi');e.classList.add(FIL.t<240?'lo':FIL.t<900?'mid':'hi');
  if(bump){e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump');}}
function filOff(){$('fil').classList.remove('on');}
async function filTo(t2,sec,n){const t1=FIL.t;await anim(sec,e=>{FIL.t=t1+(t2-t1)*e;$('fmm').innerHTML=mmss(FIL.t);const k=FIL.t;const el=$('fil');el.classList.remove('lo','mid','hi');el.classList.add(k<240?'lo':k<900?'mid':'hi');},EZ);if(n!==undefined)fil(t2,n,true);}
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
on((dt)=>{if(FILRATE){FIL.t+=dt*FILRATE;const k=FIL.t,el=$('fil');$('fmm').innerHTML=mmss(k);el.classList.remove('lo','mid','hi');el.classList.add(k<240?'lo':k<900?'mid':'hi');}});
const filRun=r=>{FILRATE=r;};
/* rebobinar (VHS) + cartão de capítulo */
async function rewind(n,label,sec){const r=$('rew');r.classList.add('on');sfx('rewind',1);chapter(n,label,sec);await W(sec);r.classList.remove('on');}
/* bebê sentado no carrinho */
let BABY=null;on(()=>{if(BABY&&BB.root.visible){BB.S.x=BABY.position.x-Math.sin(BABY.rotation.y)*.0;BB.S.z=BABY.position.z;BB.S.y=.5;}});
