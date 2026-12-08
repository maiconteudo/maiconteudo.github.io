/* ===== EPISÓDIO 1 — "Tião e os 5 bicos" ===== */
const W=s=>sleep(s);
const DM=o=>{if(o.d)o=Object.assign({},o,{d:o.d*(o.d<6?1.32:1.12)});return o;};
const cut=o=>shot(Object.assign({},DM(o),{cut:true}));
const go=o=>shot(Object.assign({},DM(o),{cut:false}));
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
const EZ=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
function on(f){everyFrame.push(f);return f;}
function off(f){const i=everyFrame.indexOf(f);if(i>=0)everyFrame.splice(i,1);}
/* controla posição de um personagem por função (congelado no chão/solo) */
function ctl(C,fn){C.S.frozen=true;const f=on((dt,t)=>{const p=fn(dt,t);if(!p)return;C.S.x=p.x;C.S.y=p.y;C.S.z=p.z;C.root.position.set(p.x,p.y,p.z);if(p.face!==undefined)C.hd.t=p.face;});
  return()=>{off(f);C.S.frozen=false;};}
function ballistic(obj,from,to,T,H,fn){return anim(T,(e,u)=>{obj.position.set(from[0]+(to[0]-from[0])*u,from[1]+(to[1]-from[1])*u+4*H*u*(1-u),from[2]+(to[2]-from[2])*u);if(fn)fn(u,obj);});}
function setMood(C,m){C.S.mood=m;}
function idle(C,mood){setAct(C,'idle');C.S.mood=mood||null;}
/* atos extras */
ACTS.sitsad={dur:Infinity,f:(t,C)=>Object.assign(ACTS.sit.f(t,C),{lid:.4,ba:-14,by:-3,mouth:'worried',htilt:-9,lean:6,sweat:true,lookY:.7,blush:.2})};
ACTS.sitpoint={dur:Infinity,f:(t,C)=>Object.assign(ACTS.sit.f(t,C),{uR:128,fR:158,mouth:'grin',by:-5,lean:-3,htilt:6})};
ACTS.statue2={dur:Infinity,f:(t,C)=>Object.assign(ACTS.statue.f(t,C),{mouth:'smile'})};
ACTS.nod={dur:1.4,talkOK:1,f:(t,C)=>Object.assign(idleF(t,C),{htilt:6*Math.sin(t*9)*Math.max(0,1-t/1.2),mouth:'smile'})};
const HUDMONEY=(v,pop,col)=>{setMoney(v);if(pop)moneyPop(pop,col);};
/* ---- helpers de elenco/cena ---- */
function mise(set,chars,opt){hideAll();useSet(set);chars.forEach(c=>{show(c);c.S.frozen=false;c.S.carry=null;c.S.look='cam';c.S.mood=null;c.S.stars=false;detachProps(c);c.P.rot=0;c.SPR.rot&&c.SPR.rot.snap(0);setAct(c,'idle');});
  window.__lastStage=set;}
/* pombo */
const MOTH=(()=>{const g=new THREE.Group(),m=toon(0xe9e2d0);const b=mesh(sph(.025,8,6),toon(0x6a5f50),false);b.scale.set(1,1,2);g.add(b);
  for(const s of[-1,1]){const w=new THREE.Group();const wm=mesh(sph(.06,8,6),m,false);wm.scale.set(1,.15,.8);wm.position.x=s*.05;w.add(wm);g.add(w);g.userData['w'+(s>0?'R':'L')]=w;}
  g.visible=false;scene.add(g);return g;})();
on((dt,t)=>{if(MOTH.visible){const a=Math.sin(t*46)*.9;MOTH.userData.wL.rotation.z=a;MOTH.userData.wR.rotation.z=-a;}});

/* ====================== CENA 0: GANCHO ====================== */
async function cold(){
  mise('rua',[tiao]);look(tiao,'base');tiao.setLook({apron:null,hat:null,hair:null});
  GAG.sofa.visible=true;GAG.sofa.position.set(0,0,0);GAG.sofa.rotation.set(0,0,0);
  const pz=GAG.pizzas[0];pz.visible=true;tiao.hatG.add(pz);pz.position.set(0,.33,0);pz.rotation.set(.12,.7,.08);pz.scale.set(.8,2.6,.8);
  const fpz=()=>{};
  place(tiao,0,.16,0,.3);tiao.S.frozen=true;tiao.S.look=[1.8,2];setAct(tiao,'sitsad');
  cut({set:'rua',at:[0,.9,0],d:4.3,az:-14,el:3,fov:40,rate:4});
  const p=say(tiao,'L01');
  await W(1.6);
  go({at:[0,.85,0],d:3.3,az:-8,el:2,fov:38,rate:3});
  await p;
  cut({at:[0,.85,0],d:3.5,az:18,el:4,fov:38,rate:-2});
  tiao.S.look='cam';setAct(tiao,'sitpoint');
  const p2=say(tiao,'L02',{pad:0});
  await W(1.6);
  flash(.9);onomato('VOLTA!');sfx('rewind');window.shake=3;go({d:6.5,az:-100,fov:50,k:[18,6]});
  await p2;await W(.35);flash(1);tiao.hatG.remove(pz);scene.add(pz);pz.scale.set(1,1,1);GAG.pizzas[0].visible=false;GAG.sofa.visible=false;tiao.S.frozen=false;
}

/* ====================== INTRO ====================== */
async function intro(){
  mise('rua',[tiao]);look(tiao,'base');
  setMoney(0,false);moneyShow(false);
  place(tiao,-9.2,-3.4,.7);
  cut({set:'rua',at:tiao,h:.78,d:3.5,az:14,el:5,fov:38,rate:5});
  chapter('EP. 1','TIÃO E OS 5 BICOS',2.6);
  setAct(tiao,'wave');
  await say(tiao,'L03');
  // bike dourada
  place(tiao,-9.4,-4.4,2.4);tiao.S.look=[-13.4,-8.2];
  cut({at:()=>[-13.4,1.0,-8.2],d:3.7,az:25,el:9,fov:40,rate:-13});
  const bike=window.GOLDBIKE;
  sfx('ding');await W(1.3);
  const p4=say(tiao,'L04');
  setAct(tiao,'walk',{to:[-12.0,-6.6],speed:.8}).then(()=>{faceTo(tiao,-13.4,-8.2);setAct(tiao,'point');});
  await W(1.5);cut({at:()=>[-13.4,1.05,-8.2],d:2.6,az:-35,el:14,fov:36,rate:12});
  await p4;
  // preço
  const p5=say(tiao,'L05');
  place(tiao,-11.0,-6.0,.7);tiao.S.look='cam';setAct(tiao,'idle');
  cut({at:[-11.9,.9,-7.4],d:2.3,az:-18,el:6,fov:36,rate:-4});
  await W(1.6);sfx('pop');onomato('R$ 500');flash(.4);
  await W(1.2);
  cut({at:tiao,h:.8,d:3.0,az:12,el:4,fov:38,rate:3});
  setAct(tiao,'shrug');
  await W(.8);
  // traça: sai da mão
  MOTH.visible=true;const t0=simT;
  const fm=on((dt,t)=>{const hp=tiao.ARM[1].hand.getWorldPosition(V3(0,0,0));const u=t-t0;
    if(u<1.8)MOTH.position.set(hp.x,hp.y+.14+.03*Math.sin(u*9),hp.z+.05);
    else{const k=u-1.8;MOTH.position.set(hp.x+.4*k+.2*Math.sin(k*6),hp.y+.14+k*.7,hp.z+.05+.15*Math.cos(k*5));}
    MOTH.rotation.y=Math.sin(t*3)*.6;});
  await p5;
  off(fm);MOTH.visible=false;
  // plano
  const p6=say(tiao,'L06');
  moneyShow(true);setMoney(0,true);
  cut({at:tiao,h:.85,d:3.2,az:-12,el:5,fov:38,rate:-6,dRate:-.25});
  setAct(tiao,'hold',{hold:'proud'});
  await W(2.0);
  chapter('PLANO','5 BICOS × R$ 100',2.4);sfx('ding');
  go({at:tiao,h:.9,d:2.6,az:25,el:3,fov:36,rate:8});
  await W(2.4);
  setAct(tiao,'hop');cut({at:tiao,h:.8,d:4.6,az:-30,el:8,fov:40,rate:7});
  await p6;
  // desfile dos 5 bicos
  const LK=['padeiro','entregador','passeador','mudanca','estatua'];
  for(let k=0;k<5;k++){look(tiao,LK[k]);place(tiao,-9.4,-3.6,.3);setAct(tiao,k==4?'hold':'hop',{hold:'proud'});tiao.S.look='cam';
    cut({at:tiao,h:.85,d:3.7,az:(k%2?-1:1)*22,el:5,fov:38,rate:(k%2?1:-1)*9});sfx('pop');
    onomato(['PADEIRO','ENTREGADOR','PASSEADOR','MUDANÇA','ESTÁTUA'][k]);await W(.62);}
  look(tiao,'base');
}

/* ====================== BICO 1: PADEIRO ====================== */
function setDough(s,x,z,wob){const d=GAG.dough;wob=wob||0;
  const y=s<=.35?1.03+s*.55:s*.86;
  d.position.set(x,y,z);d.scale.set(s*(1+.04*wob),s*.86*(1-.05*wob),s*(1+.04*wob));}
async function b1(){
  mise('padaria',[tiao,neide]);look(tiao,'padeiro');
  PADDOOR.rotation.y=0;
  GAG.dough.visible=true;GAG.dough.rotation.set(0,0,0);setDough(.3,.2,-1.6);
  window.JAR&&(JAR.rotation.set(0,0,0),JAR.position.set(1.4,1.2,-1.9));
  place(neide,-1.7,-.8,.9);place(tiao,4.6,0,-1.6);
  bicoBadge(1,'PADEIRO');chapter('BICO 1','PADEIRO',2.2);
  cut({set:'padaria',at:[1.2,.8,-.5],d:6.6,az:-22,el:7,fov:42,rate:5});
  const p7=say(tiao,'L07');
  setAct(tiao,'walk',{to:[.5,-.4],speed:1.1}).then(()=>{faceTo(tiao,-1.7,-.8);setAct(tiao,'hop');});
  await W(1.3);cut({at:tiao,h:.8,d:3.8,az:30,el:5,fov:38,rate:-5});
  await p7;
  // dona Neide explica
  faceTo(neide,.5,-.4);faceTo(tiao,-1.7,-.8);tiao.S.look=neide;
  cut({at:neide,h:.85,d:3.3,az:-8,el:4,fov:36,rate:4});
  const p8=say(neide,'L08');
  await W(2.4);cut({at:()=>[.35,1.0,-1.6],d:3.5,az:40,el:14,fov:38,rate:-8});setAct(neide,'point');
  await W(1.2);cut({at:tiao,h:.8,d:3.3,az:-25,el:4,fov:38,rate:3});setAct(tiao,'nod');
  await p8;
  // tião amassa
  neide.S.look=tiao;tiao.S.look=[.2,-1.6];
  place(tiao,-.9,-.4,Math.PI/2*1.05);
  cut({at:()=>[.1,1.1,-1.6],d:4.2,az:20,el:10,fov:40,rate:-6});
  setAct(tiao,'knead');
  const p9=say(tiao,'L09');
  let wob=0;const fk=on((dt,t)=>{if(GAG.dough.visible&&GAG.dough.scale.x<.5)setDough(GAG.dough.scale.x/(1+.04*wob),.2,-1.6,wob=Math.sin(t*7.5));});
  await W(1.6);go({at:()=>[0,1.0,-1.5],d:3.4,az:-10,el:6,fov:36,rate:7});
  await p9;
  // fermento demais
  off(fk);
  setAct(tiao,'idle');tiao.S.look='cam';tiao.S.mood='happy';
  cut({at:tiao,h:.8,d:2.8,az:8,el:3,fov:34,rate:0});
  const p10=say(tiao,'L10');
  await W(.9);
  cut({at:()=>[1.0,1.2,-1.8],d:3.2,az:-35,el:8,fov:38,rate:5});
  tiao.S.look=[1.4,-1.9];setAct(tiao,'point');
  if(window.JAR){anim(.6,(e)=>{JAR.rotation.z=-1.5*e;JAR.position.set(1.4-.5*e,1.2+.35*e,-1.9+.25*e);});}
  puff(.2,1.2,-1.6,10,1.0,.5,0xffffff);sfx('pop');
  await W(.7);
  // massa cresce
  go({at:()=>[0.2,GAG.dough.position.y,-1.4],d:6.2,az:15,el:8,fov:46,rate:6,dRate:.5});
  const gr=anim(5.4,(e,u)=>{const s=.3+2.15*e*e;setDough(s,.2,-1.4,Math.sin(simT*9)*(1-u*.4));});
  setAct(neide,'idle');
  await p10;await W(1.0);
  const p11=say(neide,'L11');setMood(neide,'shock');setAct(neide,'hold',{hold:'angry'});
  sfx('gasp');onomato('NHOOOOM');window.shake=1.6;
  place(tiao,-1.3,-.2,1.5);setAct(tiao,'scare');
  cut({at:()=>[0.1,1.4,-1.0],d:7.4,az:-18,el:6,fov:48,rate:8});
  await p11;
  await gr;
  // massa engole o Tião
  const p12=say(tiao,'L12');
  tiao.S.look='cam';setAct(tiao,'hold',{hold:'shock'});
  cut({at:()=>[-.3,1.2,-.6],d:6.0,az:30,el:9,fov:46,rate:-7});
  const dx0=.2;
  await W(1.3);
  anim(1.6,(e)=>{setDough(2.45+.05*Math.sin(simT*10),dx0+.95*e,-1.4+.9*e,Math.sin(simT*11));});
  sfx('splat');onomato('SPLOT!');
  await p12;
  // dentro da massa
  const p13=say(tiao,'L13');
  let dpos=GAG.dough.position,ds=GAG.dough.scale;
  const rel=ctl(tiao,()=>({x:dpos.x,y:dpos.y+ds.y*.98-.7,z:dpos.z+.05,face:0}));
  setAct(tiao,'hold',{hold:'shock'});tiao.S.look='cam';
  cut({at:()=>[dpos.x,dpos.y+.4,dpos.z],d:7.4,az:-6,el:4,fov:48,rate:4});
  // rola até a porta, aperta e passa
  await W(.6);
  const door=PADDOOR;
  const roll=anim(2.7,(e,u)=>{const x=1.15+2.35*EZ(u),z=-.5-3.45*EZ(u);const sq=1-.55*Math.sin(clamp((u-.55)/.4,0,1)*Math.PI*.5);
    GAG.dough.position.set(x,2.1*(1-.3*u),z);GAG.dough.scale.set(2.5*sq,2.1*(1+.4*(1-sq)),2.5*sq);GAG.dough.rotation.z=-u*3;
    if(u>.7)door.rotation.y=-Math.min(1.9,(u-.7)*9);});
  await W(2.0);sfx('whoosh');window.shake=2;flash(.5);
  await roll;await p13;
  rel();GAG.dough.visible=false;door.rotation.y=-1.9;
  GAG.dough.scale.set(1,1,1);
  puff(3.5,1.2,-4.0,14,2,.7,0xfff0d0);
  cut({at:[3.4,1.2,-3.6],d:4.2,az:8,el:4,fov:38,rate:-5});sfx('whoosh');
  await W(1.0);
  // multa
  place(tiao,3.0,-2.8,.4);tiao.S.look=neide;setAct(tiao,'hold',{hold:'shock'});
  place(neide,1.2,-1.6,1.2);faceTo(neide,3.0,-2.8);setAct(neide,'hold',{hold:'point'});setMood(neide,'angry');
  cut({at:[2.1,.9,-2.2],d:5.4,az:-10,el:5,fov:42,rate:3});
  const p14=say(neide,'L14');
  await W(1.2);HUDMONEY(100,'+R$ 100');sfx('ding');
  await W(1.8);HUDMONEY(60,'-R$ 40','#ff5a5a');sfx('thud');window.shake=1;
  setAct(tiao,'facepalm');
  await p14;chapter('BICO 1 ✔','R$ 60 NO BOLSO',1.6);sfx('ding');await W(1.6);
  bicoBadge(0);
}

/* ====================== BICO 2: ENTREGADOR ====================== */
async function b2(){
  mise('rua',[tiao,ze]);look(tiao,'entregador');
  const sc=GAG.scooter;sc.visible=true;sc.position.set(9.0,0,-7.0);sc.rotation.set(0,0,0);sc.userData.spin=0;
  const bx=GAG.pizzas;bx.forEach((p,i)=>{p.visible=true;p.rotation.set(0,i*.3,0);});
  const stack=on(()=>{if(!sc.userData.stackOn)return;bx.forEach((p,i)=>{if(p.userData.free)return;p.position.set(sc.position.x-.72*Math.cos(sc.rotation.y)*-1*0+(-.72)*Math.cos(sc.rotation.z)*(sc.rotation.y?1:1),sc.position.y+.72+i*.065,sc.position.z);p.rotation.set(0,i*.25,sc.rotation.z*1);});});
  sc.userData.stackOn=false;
  bx.forEach((p,i)=>{p.userData.free=false;p.position.set(12.0+(i%2)*.06,1.0+i*.065,-9.3);});
  bicoBadge(2,'ENTREGADOR');chapter('BICO 2','ENTREGADOR DE PIZZA',2.2);
  place(ze,12.4,-9.2,-1.9);place(tiao,7.0,-9.8,1.2);tiao.S.look=ze;
  cut({set:'rua',at:[9.4,.8,-8.0],d:8,az:-26,el:8,fov:42,rate:5});
  const p15=say(tiao,'L15');
  setAct(tiao,'walk',{to:[11.0,-9.1],speed:1.4});
  await W(1.5);cut({at:tiao,h:.8,d:3.6,az:22,el:5,fov:38,rate:-5});
  await p15;
  // Zé entrega as pizzas
  faceTo(tiao,12.4,-9.2);faceTo(ze,10.6,-8.6);tiao.S.look=ze;ze.S.look=tiao;
  cut({at:ze,h:.85,d:3.6,az:-16,el:4,fov:36,rate:4});
  const p16=say(ze,'L16');
  await W(2.0);
  // caixas vão para a moto
  bx.forEach((p,i)=>{p.userData.free=true;ballistic(p,[12.0,1.0+i*.065,-9.3],[9.0-.72,.74+i*.065,-7.0],.5+.04*i,.6,null);});
  sfx('pop');
  await W(1.3);cut({at:()=>[10.0,.9,-8.2],d:4.2,az:28,el:6,fov:40,rate:-9});setAct(ze,'point');
  await p16;await W(.5);
  // monta na moto
  const p17=say(tiao,'L17');
  sc.userData.stackOn=true;bx.forEach(p=>p.userData.free=false);
  sc.rotation.set(0,0,0);sc.position.set(9.0,0,-7.0);
  const relT=ctl(tiao,()=>({x:sc.position.x-.18*Math.cos(sc.rotation.z)-.28*Math.sin(sc.rotation.z),y:sc.position.y+.26*Math.cos(sc.rotation.z)-.18*Math.sin(sc.rotation.z),z:sc.position.z,face:Math.PI/2}));
  setAct(tiao,'ride');tiao.S.look='cam';
  cut({at:()=>[sc.position.x,.9,sc.position.z],d:3.6,az:-40,el:6,fov:36,rate:-8});
  sfx('honk');
  await W(1.5);cut({at:()=>[sc.position.x,.8,sc.position.z],d:3.3,az:30,el:4,fov:36,rate:6});
  await p17;
  // vai para a rampa
  sc.position.set(1.0,0,-1.0);sc.rotation.set(0,0,0);zeSet();
  function zeSet(){place(ze,14.9,-1.5,-Math.PI/2);ze.S.look=[8,-1];setAct(ze,'idle');}
  const p18=say(tiao,'L18',{pad:0});
  cut({at:()=>[sc.position.x+2.2,.9,-1.0],d:7.2,az:-60,el:6,fov:42,rate:-3});
  let spd=1.5;sc.userData.spin=spd/.2;
  const dr=on((dt)=>{if(sc.userData.drive){sc.position.x+=sc.userData.v*dt;sc.userData.spin=sc.userData.v/.2;}});
  sc.userData.drive=true;sc.userData.v=2;
  anim(2.2,(e,u)=>{sc.userData.v=2+5*e;});
  await W(1.1);cut({at:()=>[10.1,.8,-1.0],d:7.5,az:-25,el:5,fov:44,rate:7});
  await p18;
  // rampa!
  const p19=say(tiao,'L19',{pad:0});
  while(sc.position.x<8.8)await W(.03);
  cut({at:()=>[sc.position.x+.3,.9,sc.position.z],d:5.6,az:-90,el:3,fov:40,rate:0});
  sc.userData.drive=false;
  const rampT=.4;
  await anim(rampT,(e,u)=>{const x=8.8+2.5*u;sc.position.set(x,.06+(x-8.85)*.45,-1.0);sc.rotation.z=.42;sc.userData.spin=9/.2;});
  sc.userData.stackOn=true;
  // voo
  sfx('whoosh');
  cut({at:()=>[sc.position.x,sc.position.y+.4,sc.position.z],d:5.4,az:-80,el:2,fov:40,rate:-16});
  const from=[11.3,1.08,-1.0],to=[15.3,0,-1.0];
  zePizzaHit=false;
  bx.forEach((p,i)=>{p.userData.free=true;const tx=12.2+i*.45,tz=-2.4+((i*37)%7)*.4;
    anim(.01,()=>{}).then(()=>ballistic(p,from.map((v,k)=>k==1?v+.7+i*.06:v),i===3?[14.9,1.6,-1.5]:[tx+1.4,.04,tz],1.05+.08*i,i===3?2.2:2.5+i*.1,null).then(()=>{if(i===3)zeHit();else{sfx('thud');puff(tx+1.4,.1,tz,3,1,.3);}}));});
  function zeHit(){
    sfx('thud');sfx('crash');flash(.7);window.shake=2.4;
    // peruca voa
    if(ze.toupee){scene.attach(ze.toupee);const tp=ze.toupee;const t0=simT,p0=tp.position.clone();anim(1.2,(e,u)=>{tp.position.set(p0.x-1.6*u,p0.y+1.8*Math.sin(u*Math.PI)*1.1,p0.z+1.2*u);tp.rotation.y+=.5;tp.rotation.x+=.2;});}
    const pz=bx[3];const hp=V3(0,0,0);on(()=>{ze.head.getWorldPosition(hp);pz.position.set(hp.x,hp.y+.3,hp.z);pz.rotation.set(.1,.4,.18);});
    setMood(ze,'shock');setAct(ze,'hold',{hold:'shock'});
  }
  const flight=anim(1.15,(e,u)=>{const x=from[0]+(to[0]-from[0])*u,y=from[1]+(to[1]-from[1])*u+4*2.2*u*(1-u);sc.position.set(x,y,from[2]);sc.rotation.z=.42-.9*u;sc.userData.spin=9/.2;});
  await flight;
  sc.userData.spin=0;sfx('crash');window.shake=3;
  relT();setAct(tiao,'fall');place(tiao,15.2,-1.0,-1.4);
  anim(1.2,(e,u)=>{sc.position.x=15.3+.9*u;sc.rotation.z=-.2*u;sc.userData.spin=6*(1-u)/.2;});
  puff(15.3,.2,-1,12,2,.6);
  await p19;await W(1.0);
  // reação do Zé
  cut({at:()=>[14.8,1.0,-1.4],d:4.6,az:-65,el:6,fov:38,rate:5});
  const p20=say(ze,'L20');
  setAct(ze,'hold',{hold:'angry'});setMood(ze,'angry');
  await W(2.6);cut({at:tiao,h:.4,d:3.4,az:-35,el:8,fov:38,rate:-6});
  await p20;
  const p21=say(tiao,'L21');
  await W(.2);sfx('ding');HUDMONEY(130,'+R$ 70');
  await p21;chapter('BICO 2 ✔','R$ 130 NO BOLSO',1.6);sfx('ding');await W(1.6);
  off(stack);off(dr);
  bicoBadge(0);
  bx.forEach(p=>p.visible=false);sc.visible=false;
  ze.toupee&&(ze.toupee.visible=false);
}
var zePizzaHit=false;

/* ====================== BICO 3: PASSEADOR ====================== */
async function b3(){
  mise('parque',[tiao,neide]);look(tiao,'passeador');
  if(ze.toupee){ze.hairG.add(ze.toupee);ze.toupee.visible=true;}
  const dog=GAG.dog;dog.root.visible=true;
  // trajeto do cachorro
  const pts=[[1.0,-.7],[3.0,1.9],[4.4,-1.0],[2.2,-3.6],[-.8,-1.6],[0.4,2.6],[3.2,0.6],[4.3,-3.2],[4.4,-5.4]].map(p=>V3(p[0],0,p[1]));
  const curve=new THREE.CatmullRomCurve3(pts,false,'centripetal');const LEN=curve.getLength();
  const T0=curve.getTangentAt(0);const rope=1.7;
  dog.S.x=1.0;dog.S.z=-.7;dog.S.hd=Math.atan2(T0.x,T0.z);dog.S.pose='sit';dog.S.spd=0;dog.S.y=0;
  const tiStart=[1.0-T0.x*rope,-.7-T0.z*rope];
  const LEASH=GAG.leash;LEASH.visible=true;
  const holder={x:tiStart[0],z:tiStart[1]};
  LEASH.userData.a=()=>V3(dog.S.x+Math.sin(dog.S.hd)*.17,.47,dog.S.z+Math.cos(dog.S.hd)*.17);
  LEASH.userData.b=()=>{const p=tiao.ARM[1].hand.getWorldPosition(V3(0,0,0));return p;};
  place(neide,-1.6,-2.2,.6);
  place(tiao,-5.8,0.8,1.2);
  bicoBadge(3,'PASSEADOR');chapter('BICO 3','PASSEADOR DE CACHORRO',2.2);
  cut({set:'parque',at:[0,.8,-.6],d:8.6,az:-24,el:8,fov:44,rate:5});
  const p22=say(tiao,'L22');
  setAct(tiao,'walk',{to:[tiStart[0],tiStart[1]],speed:1.5}).then(()=>{faceTo(tiao,1.0,-.7);});
  await W(1.4);cut({at:tiao,h:.9,d:3.8,az:25,el:5,fov:38,rate:-5});
  await p22;
  // Neide apresenta
  faceTo(neide,tiStart[0],tiStart[1]);neide.S.look=tiao;tiao.S.look=neide;
  cut({at:neide,h:.85,d:3.3,az:-14,el:4,fov:36,rate:4});
  const p23=say(neide,'L23');
  dog.S.pose='idle';
  await W(1.5);cut({at:()=>[dog.S.x,.55,dog.S.z],d:2.6,az:35,el:8,fov:36,rate:-6});dog.S.pose='lick';dog.S.tail=1.6;
  await W(1.5);dog.S.pose='sit';cut({at:neide,h:.85,d:3.0,az:10,el:4,fov:34,rate:3});setAct(neide,'point');
  await W(1.2);
  // esquilo!
  SQUIRREL.visible=true;SQUIRREL.position.set(5.9,0,-5.6);
  cut({at:()=>[6.0,.4,-5.4],d:3.6,az:-30,el:8,fov:36,rate:7});sfx('squeak');
  await p23;
  const p24=say(tiao,'L24');
  tiao.S.look=[-3,3];
  cut({at:tiao,h:.9,d:3.4,az:15,el:4,fov:36,rate:-3});
  await W(.8);tiao.S.look=[3,-3];
  dog.S.pose='alert';dog.S.spd=0;
  await p24;
  cut({at:()=>[dog.S.x,.55,dog.S.z],d:2.4,az:20,el:6,fov:34,rate:-4});sfx('squeak');
  await W(.9);
  // o cachorro dispara
  const p25=say(tiao,'L25',{pad:0});
  sfx('bark');onomato('AU AU!');window.shake=1.5;
  cut({at:()=>[dog.S.x,.6,dog.S.z],d:6.2,az:-55,el:9,fov:44,rate:14});
  dog.S.pose='run';
  const D=6.4;let relD=ctl(tiao,()=>null);
  let tPrev=simT;
  const t0=simT;const sp=(u)=>u*u*(3-2*u)*.5+u*.5;
  const fdog=on((dt,t)=>{const u=clamp((t-t0)/D,0,1),su=sp(u),sd=clamp(su*LEN,0,LEN);
    const P=curve.getPointAt(Math.min(1,sd/LEN)),Tn=curve.getTangentAt(Math.min(1,sd/LEN));
    dog.S.x=P.x;dog.S.z=P.z;dog.S.hd=Math.atan2(Tn.x,Tn.z);dog.S.spd=u<1?clamp((sd-dog.S.pd||0)/dt*.1,0,5):0;dog.S.spd=u<1?4.6:0;
    // Tião preso à guia
    const s=sd-rope;let q;
    if(s>=0){const Pt=curve.getPointAt(s/LEN),Tt=curve.getTangentAt(Math.min(1,s/LEN));q={x:Pt.x,z:Pt.z,face:Math.atan2(Tt.x,Tt.z)};}
    else q={x:1.0+T0.x*s,z:-.7+T0.z*s,face:Math.atan2(T0.x,T0.z)};
    holder.x=q.x;holder.z=q.z;holder.face=q.face;});
  relD();
  const relT=ctl(tiao,()=>({x:holder.x,y:Math.abs(Math.sin(simT*14))*.09,z:holder.z,face:holder.face}));
  setAct(tiao,'drag');tiao.S.look='cam';
  // câmera acompanha em órbita
  await W(1.6);cut({at:tiao,h:.8,d:4.0,az:70,el:6,fov:38,rate:-18});
  await W(1.7);cut({at:()=>[dog.S.x,.6,dog.S.z],d:5.4,az:-120,el:12,fov:42,rate:16});
  await W(1.7);
  await p25;
  // trombada com a árvore
  while(simT-t0<D)await W(.03);
  off(fdog);relT();
  dog.S.spd=0;dog.S.pose='alert';
  place(tiao,holder.x,holder.z,holder.face);setAct(tiao,'fall');
  // momentum até o tronco
  anim(.7,(e,u)=>{tiao.S.x=holder.x+(5.2-holder.x)*u*.8;tiao.S.z=holder.z+(-6.0-holder.z)*u*.8;});
  cut({at:()=>[4.9,.7,-5.5],d:4.4,az:-20,el:6,fov:38,rate:0});
  sfx('thud');window.shake=3;onomato('TUM!');flash(.5);
  // esquilo foge
  anim(1.2,(e)=>{SQUIRREL.position.set(5.9+.2*e,1.6*e*e*3,-5.6-.4*e);});
  dog.S.pose='lick';
  const p26=say(tiao,'L26',{pad:.1});
  await W(.9);cut({at:tiao,h:.4,d:3.2,az:-25,el:10,fov:36,rate:7});
  await p26;
  HUDMONEY(170,'+R$ 40');sfx('ding');
  await W(.6);chapter('BICO 3 ✔','R$ 170 NO BOLSO',1.6);await W(1.6);
  LEASH.visible=false;dog.root.visible=false;SQUIRREL.visible=false;
  bicoBadge(0);
}

/* ====================== BICO 4: MUDANÇA ====================== */
async function b4(){
  mise('escada',[tiao,marcao]);look(tiao,'mudanca');
  const sofa=GAG.sofa;sofa.visible=true;
  function sofaY(x){if(x<=STAIR.x0)return STAIR.n*STAIR.rise;if(x>=STAIR.x0+STAIR.n*STAIR.run)return 0;return STAIR.n*STAIR.rise-(x-STAIR.x0)/STAIR.run*STAIR.rise;}
  const slope=Math.atan2(STAIR.rise,STAIR.run);
  sofa.position.set(-6.0,3.6,.7);sofa.rotation.set(0,0,0);
  place(marcao,-7.6,.7,Math.PI/2*.8,3.6);place(tiao,-10.2,.7,Math.PI/2*.8,3.6);
  bicoBadge(4,'AJUDANTE DE MUDANÇA');chapter('BICO 4','AJUDANTE DE MUDANÇA',2.2);
  cut({set:'escada',at:[-6.4,4.2,.7],d:9.4,az:-26,el:8,fov:44,rate:4});
  const p27=say(tiao,'L27');
  setAct(tiao,'walk',{to:[-8.2,.7],speed:1.4}).then(()=>{faceTo(tiao,-6,.7);setAct(tiao,'hop');});
  await W(1.4);cut({at:tiao,h:.9,d:3.6,az:30,el:5,fov:38,rate:-5});
  await p27;
  // Marcão explica
  faceTo(marcao,-6,.7);marcao.S.look=tiao;faceTo(tiao,-7.6,.7);tiao.S.look=marcao;
  cut({at:marcao,h:.95,d:4.4,az:-12,el:3,fov:38,rate:4});
  const p28=say(marcao,'L28');
  await W(1.8);setAct(marcao,'point');cut({at:()=>[-5.2,4.1,.7],d:5.2,az:34,el:12,fov:42,rate:-8});
  await W(1.5);cut({at:tiao,h:.9,d:3.4,az:-20,el:4,fov:38,rate:3});setAct(tiao,'nod');
  await p28;
  // Tião "segura firme", Marcão some
  place(tiao,-5.3,.7,Math.PI/2*.9,3.6);tiao.S.look=[-4.2,.7];
  setAct(tiao,'hold',{hold:'proud'});
  cut({at:tiao,h:.9,d:3.8,az:15,el:4,fov:38,rate:-4});
  const p29=say(tiao,'L29');
  setAct(marcao,'walk',{to:[-11,.7],speed:1.2});
  await W(1.6);go({at:tiao,h:.9,d:2.8,az:-25,el:5,fov:34,rate:6});
  await p29;
  // olha pro lado: cadê o Marcão?
  const p30=say(tiao,'L30');
  tiao.S.look=[-11,.7];setAct(tiao,'idle');
  cut({at:tiao,h:.9,d:3.2,az:20,el:3,fov:36,rate:-3});
  await W(.5);tiao.S.look=[-12,.7];gaze(tiao,-.8,0);
  // sofá começa a escorregar
  let sx=-6.0,vx=0,sliding=false,slideT=0;
  const relS=ctl(tiao,()=>({x:sofa.position.x+.2,y:sofa.position.y+.1,z:sofa.position.z+.55,face:Math.PI/2*.9}));
  relS();
  const fsofa=on((dt,t)=>{if(!sliding)return;slideT+=dt;vx+=(1.3+slideT*.85)*dt;sx+=vx*dt;
    const y=sofaY(sx)+(sx>STAIR.x0?Math.abs(Math.sin(slideT*17))*.14:0);
    sofa.position.set(sx,y,.7);sofa.rotation.z=sx>STAIR.x0&&sx<STAIR.x0+STAIR.n*STAIR.run?-slope:0;sofa.rotation.y=.12*Math.sin(slideT*5);});
  await W(1.3);
  sliding=true;onomato('RANGE...');sfx('slip');
  setAct(tiao,'scare');
  cut({at:()=>[sofa.position.x+.2,sofa.position.y+.9,.7],d:5.2,az:25,el:9,fov:42,rate:10});
  await p30;
  // rei das escadas
  const p31=say(tiao,'L31');
  tiao.S.look='cam';
  const rel2=ctl(tiao,()=>({x:sofa.position.x+.1,y:sofa.position.y+.62,z:sofa.position.z+.1,face:Math.PI/2*.55}));
  setAct(tiao,'victory');
  cut({at:()=>[sofa.position.x,sofa.position.y+.8,.7],d:5.0,az:60,el:6,fov:44,rate:-26});
  await W(.9);cut({at:()=>[sofa.position.x+1,sofa.position.y+.6,.7],d:6.0,az:-70,el:4,fov:46,rate:30});
  while(sx<8.3)await W(.03);
  // batida
  sliding=false;sfx('crash');window.shake=4;flash(.9);
  rel2();puff(8.4,.2,.7,16,2.4,.8);
  const tp=tiao.root.position.clone();
  setAct(tiao,'tumble');
  ballistic(tiao.root,[8.4,.9,.8],[10.8,.1,.9],.95,3.2,()=>{tiao.S.x=tiao.root.position.x;tiao.S.y=tiao.root.position.y;tiao.S.z=tiao.root.position.z;});
  tiao.S.frozen=true;
  anim(1.1,(e,u)=>{sofa.position.set(8.4+.7*u,.25*Math.sin(u*Math.PI)*2,.7);sofa.rotation.set(.6*u,0,-slope*(1-u)+.9*u);});
  cut({at:()=>[9.6,.9,.8],d:7.0,az:-18,el:6,fov:44,rate:5});
  await p31;await W(.5);
  tiao.S.frozen=false;place(tiao,10.8,.9,-.5,0);setAct(tiao,'fall');
  off(fsofa);
  // Marcão reaparece
  place(marcao,9.0,-.1,Math.PI/2*-.6,0);setAct(marcao,'hold',{hold:'angry'});marcao.S.look=tiao;setMood(marcao,'angry');
  cut({at:()=>[9.8,.9,.8],d:5.0,az:30,el:5,fov:40,rate:-4});
  const p32=say(marcao,'L32');
  await W(1.7);HUDMONEY(260,'+R$ 90');sfx('ding');
  await p32;chapter('BICO 4 ✔','R$ 260 NO BOLSO',1.6);sfx('ding');await W(1.6);
  bicoBadge(0);sofa.visible=false;
}

/* ====================== BICO 5: ESTÁTUA VIVA ====================== */
async function b5(){
  mise('rua',[tiao,neide,ze,lia]);look(tiao,'estatua');
  ze.hairG&&ze.toupee&&(ze.hairG.add(ze.toupee));
  PED.visible=true;TIPHAT.visible=true;
  const pg=GAG.pigeon;pg.visible=false;
  place(tiao,0,-3.4,0,.8);tiao.S.frozen=true;
  place(neide,-3.0,-.4,-.4);place(ze,3.2,-.4,.4);place(lia,1.8,.6,-.1);
  [neide,ze,lia].forEach(c=>{c.S.look=tiao;});
  bicoBadge(5,'ESTÁTUA VIVA');chapter('BICO 5','ESTÁTUA VIVA',2.2);
  cut({set:'rua',at:[0,1.2,-3.4],d:7.2,az:-16,el:6,fov:42,rate:5});
  setAct(tiao,'hold',{hold:'proud'});
  const p33=say(tiao,'L33');
  await W(1.2);cut({at:[0,1.4,-3.4],d:3.6,az:24,el:3,fov:36,rate:-5});
  await p33;
  setAct(tiao,'idle');
  const p34=say(tiao,'L34');
  cut({at:[0,1.3,-3.4],d:4.2,az:-8,el:5,fov:38,rate:4});
  await W(2.0);cut({at:[0,1.2,-3.4],d:3.0,az:40,el:3,fov:34,rate:-3});
  await W(1.1);
  setAct(tiao,'statue2');tiao.S.trem=0;sfx('pop');
  await p34;
  // multidão se aproxima e joga moedas
  cut({at:[0,1.0,-2.6],d:6.8,az:-30,el:10,fov:44,rate:5});
  setMood(lia,'happy');
  const hat=TIPHAT;
  // moedinhas no chapéu
  const dropC=(from,n)=>{coinBurst(from[0],from[1],from[2],n,2.2,.3);};
  // pigeon pousa
  const p35=say(tiao,'L35',{pad:0});
  setAct(neide,'walk',{to:[-2.0,-2.4],speed:1.2}).then(()=>{faceTo(neide,0,-3.4);setAct(neide,'idle');});
  setAct(lia,'walk',{to:[1.7,-2.2],speed:1.1}).then(()=>{faceTo(lia,0,-3.4);setAct(lia,'idle');});
  await W(.8);sfx('ding');moneyPop('+R$ 5');dropC([-.3,1.2,-1.5],3);
  await W(.7);cut({at:[0,2.15,-3.4],d:3.8,az:15,el:8,fov:36,rate:-4});
  pg.visible=true;pg.position.set(-1.2,3.2,-2.4);pg.userData.flap=1;
  ballistic(pg,[-1.2,3.2,-2.4],[0,2.0,-3.4],.7,.6,null).then(()=>{pg.userData.flap=0;pg.rotation.y=0;sfx('pop');});
  await W(.7);
  const pgf=on(()=>{pg.position.set(tiao.root.position.x,tiao.root.position.y+1.66,tiao.root.position.z+.02);pg.rotation.set(0,0,.1*Math.sin(simT*5));});
  cut({at:()=>[0,2.15,-3.4],d:3.6,az:-10,el:6,fov:36,rate:0});
  // tremedeira cresce
  anim(3.4,(e)=>{tiao.S.trem=e*1.6;});
  await W(2.7);
  tiao.S.trem=2;
  setAct(tiao,'sneeze');
  cut({at:()=>[0,1.75,-3.4],d:3.5,az:12,el:5,fov:36,rate:0,dutch:0});
  window.onSneeze=(C)=>{
    off(pgf);pg.userData.flap=1;const pp=pg.position.clone();anim(1.4,(e,u)=>{pg.position.set(pp.x-2.5*u,pp.y+3*u,pp.z+1.5*u);});
    onomato('ACHÚ!');flash(1);window.shake=3;
    [neide,ze,lia].forEach(c=>{setAct(c,'scare');});
    coinBurst(0,1.1,-1.7,55,5.4,2.2);sfx('cash');
    cut({at:[0,1.0,-2.2],d:6.2,az:-25,el:14,fov:44,rate:14});
    anim(2.4,(e)=>{setMoney(Math.round(260+227*e));});moneyPop('+R$ 227');
  };
  await p35;
  window.onSneeze=null;await W(1.6);
  // comemoração
  const p36=say(tiao,'L36');
  tiao.S.frozen=false;
  tiao.S.frozen=true;tiao.root.position.set(0,.8,-3.4);
  setAct(tiao,'victory');tiao.S.look='cam';
  [neide,ze,lia].forEach(c=>{setAct(c,'hop');});
  setMood(tiao,'happy');
  cut({at:()=>[0,1.5,-3.4],d:4.6,az:-18,el:6,fov:38,rate:12});
  await W(2.4);cut({at:()=>[0,1.5,-3.4],d:6.6,az:80,el:16,fov:44,rate:-15,dRate:.4});
  await p36;
  pg.visible=false;
  bicoBadge(0);
  tiao.S.frozen=false;PED.visible=false;TIPHAT.visible=false;coinsClear();
}

/* ====================== FINAL ====================== */
async function finale(){
  mise('rua',[tiao,ze]);look(tiao,'base');
  PED.visible=false;TIPHAT.visible=false;
  const bike=window.GOLDBIKE,pod=window.BIKEPOD;pod.userData.free=false;
  const pg=GAG.pigeon;pg.visible=true;pg.userData.flap=0;pg.position.set(-8.0,0,-4.6);pg.rotation.set(0,Math.PI/2,0);
  setMoney(487,true);moneyShow(true);
  place(tiao,-9.4,-4.8,-1.3);tiao.S.look=[-13,-8];
  place(ze,-11.6,-6.8,1.9);ze.S.look=tiao;
  cut({set:'rua',at:tiao,h:.8,d:4.2,az:-22,el:6,fov:40,rate:-5});
  setAct(tiao,'idle');setMood(tiao,'sad');
  sfx('ding');moneyPop('487 / 500','#ffe14d');await W(1.2);
  const p37=say(tiao,'L37');
  await W(1.2);go({at:[-13.4,1.0,-8.2],d:6.0,az:18,el:8,fov:40,rate:6});
  await p37;
  // pombo com a moeda
  setMood(tiao,null);
  const coin=COINS[0];coin.visible=true;coin.userData.on=false;
  const fc=on(()=>{coin.position.set(pg.position.x+.02,pg.position.y+.32,pg.position.z+.26*Math.cos(pg.rotation.y)*0+.0);coin.rotation.set(Math.PI/2,0,simT*3);});
  const p38=say(tiao,'L38');
  cut({at:()=>[pg.position.x,.5,pg.position.z],d:2.6,az:30,el:8,fov:34,rate:-8});
  setAct(pg===null?tiao:tiao,'idle');
  pg.userData.flap=1;
  await ballistic(pg,[-8.0,0,-4.6],[-9.0,0,-5.4],.8,.5,()=>{});
  pg.userData.flap=0;
  cut({at:tiao,h:.9,d:3.0,az:-14,el:4,fov:34,rate:5});
  setMood(tiao,'shock');
  await W(.6);
  // pega a moeda
  off(fc);coin.visible=false;sfx('ding');onomato('R$ 13!');
  setAct(tiao,'jump');
  HUDMONEY(500,'+R$ 13');
  await p38;
  pg.userData.flap=1;ballistic(pg,[pg.position.x,0,pg.position.z],[-6,6,-8],1.6,1,null);
  // compra
  tiao.S.mood=null;setAct(tiao,'idle');
  place(ze,-11.5,-6.7,1.8);ze.S.look=tiao;
  cut({at:ze,h:.9,d:3.8,az:-16,el:5,fov:38,rate:4});
  const p39=say(ze,'L39');
  await W(1.5);sfx('cash');coinBurst(-11.0,1.0,-6.5,22,3,1);
  await W(1.4);
  // a bike treme
  cut({at:()=>[-13.4,1.0,-8.2],d:3.6,az:20,el:6,fov:36,rate:-9});
  anim(1.4,(e,u)=>{bike.rotation.z=.08*Math.sin(u*60)*u;pod.userData.free=true;});
  sfx('tick');
  await p39;
  // a bike foge sozinha
  scene.attach(bike);bike.rotation.set(0,0,0);bike.scale.setScalar(1.7);
  const BY=.34*1.7;
  bike.position.set(-13.4,BY,-8.2);
  place(tiao,-12.2,-6.4,1.0);
  const p40=say(tiao,'L40');
  const wheels=[bike.children[0],bike.children[1]];
  const H=[];let bt=0,bv=0,bx=-13.4,bz=-8.2,by=BY,pitch=0,yaw=0,air=false,airT=0,vy=0,vxA=0;
  const RAMP=[8.9,-1.0];
  const fb=on((dt,t)=>{bt+=dt;
    if(!air){bv=Math.min(6.2,bv+dt*2.2);
      const k=clamp((bx+13.4)/(RAMP[0]+13.4),0,1);const tz=-8.2+(RAMP[1]+8.2)*EZ(Math.min(1,k*1.15));
      const nx=bx+bv*dt;const dz=tz-bz;bx=nx;bz+=dz*Math.min(1,dt*6);yaw=-Math.atan2(dz*3,bv);
      if(bx>=RAMP[0]){air=true;vy=4.5;vxA=bv;pitch=.5;by=BY;}}
    else{airT+=dt;bx+=vxA*dt;vy+=1.6*dt;by+=vy*dt;bz+=-.5*dt;yaw*=.9;pitch=Math.min(.9,.5+airT*.4);}
    bike.position.set(bx,by,bz);bike.rotation.set(0,yaw,air?pitch:0,'YXZ');bike.rotation.z=air?pitch:0;
    wheels.forEach(w=>{if(w)w.rotation.z-=bv*dt/.58;});
    H.push([bt,bx,bz]);});
  const hist=(lag)=>{const tt=Math.max(0,bt-lag);for(let i=H.length-1;i>=0;i--)if(H[i][0]<=tt)return H[i];return[0,-12.2,-6.4];};
  const rt=ctl(tiao,()=>{const h=hist(.8),h2=hist(.7);const gx=h[1],gz=h[2]+.5;return{x:Math.min(gx,RAMP[0]+.2),y:0,z:gz,face:Math.atan2(h2[1]-h[1]+.001,h2[2]-h[2])};});
  setAct(tiao,'run');tiao.S.look='cam';
  sfx('vroom');
  const mid=()=>[(bx+tiao.S.x)/2,1.0,(bz+tiao.S.z)/2];
  cut({at:()=>[bx+.4,.8,bz],d:4.2,az:-70,el:6,fov:42,rate:-10});
  await W(1.5);cut({at:()=>[(bx*2+tiao.S.x)/3,.9,(bz*2+tiao.S.z)/3],d:7,az:60,el:9,fov:44,rate:12});
  await W(1.6);cut({at:()=>[bx-.5,.8,bz],d:5.2,az:170,el:5,fov:42,rate:-14});
  await p40;
  // despedida
  const p41=say(tiao,'L41');
  let rampWait=0;
  cut({at:()=>[bx+.5,.8,bz],d:5.5,az:-110,el:6,fov:42,rate:9});
  while(!air&&rampWait<5){await W(.05);rampWait+=.05;}
  sfx('whoosh');onomato('NHÉÉÉ!');
  cut({at:()=>[bx-1.5,by*.6+.8,bz],d:9,az:-30,el:12,fov:46,rate:7});
  await W(1.8);
  rt();setAct(tiao,'jump');place(tiao,RAMP[0]+.4,-1.0,Math.PI/2,0.5);
  cut({at:()=>[bx,by,bz],d:16,az:-10,el:22,fov:50,rate:6,dRate:1.4});
  await p41;
  endCard(true);sfx('ding');
  await W(4.2);
  off(fb);
}

/* ====================== TIMELINE ====================== */
(async()=>{
  const S=async(n,f)=>{(window.__marks=window.__marks||[]).push([n,+simT.toFixed(2)]);await f();};
  await W(1.0);
  await S('cold',cold);await S('intro',intro);await S('b1',b1);await S('b2',b2);await S('b3',b3);await S('b4',b4);await S('b5',b5);await S('finale',finale);
  window.__done=true;window.__total=simT;
})().catch(e=>{console.error('EPISODE ERR',e&&e.stack||e);window.__err=String(e&&e.stack||e);});
window.__ready=true;requestAnimationFrame(tick);
