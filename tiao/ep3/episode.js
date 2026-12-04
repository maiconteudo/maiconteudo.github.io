/* ===== EPISÓDIO 3 — "Tião e a Mentira que Cresce" ===== */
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
// dirigindo: braços à frente no volante
ACTS.drive={dur:Infinity,f:(t,C)=>Object.assign(ACTS.sit.f(t,C),{uL:64,fL:92,uR:64,fR:92,mouth:'big',eo:1.15,lid:0,lean:-2+1.2*Math.sin(t*14),htilt:2*Math.sin(t*9)})};
ACTS.drivescared={dur:Infinity,f:(t,C)=>Object.assign(ACTS.drive.f(t,C),{mouth:'worried',eo:1.4,sweat:true,htilt:5*Math.sin(t*22),lean:3*Math.sin(t*17)})};
function mise(set,chars){hideAll();useSet(set);CARG.visible=false;CAR.vis=false;chars.forEach(c=>{show(c);c.S.frozen=false;c.S.carry=null;c.S.look='cam';c.S.mood=null;c.S.stars=false;detachProps(c);c.P.rot=0;c.SPR.rot&&c.SPR.rot.snap(0);setAct(c,'idle');});}
const TMP=V3(0,0,0);
const cheer=C=>setAct(C,'hold',{hold:'cheer'});

/* ============ HUD: relógio + mentirômetro ============ */
const CLK={v:180,rate:0,show:false};
function clockShow(on_){CLK.show=on_;$('clock').classList.toggle('on',on_);}
function clockSet(v){CLK.v=v;}
function clockRun(rate){CLK.rate=rate;}
function clockTo(v,sec){const a=CLK.v;return anim(sec,(e)=>{CLK.v=a+(v-a)*e;},EZ);}
on((dt)=>{if(CLK.rate)CLK.v=Math.max(0,CLK.v-dt*CLK.rate);const s=Math.ceil(CLK.v-1e-6);const m=Math.floor(s/60),ss=s%60;
  const txt=m+':'+String(ss).padStart(2,'0');if($('ck').textContent!==txt)$('ck').textContent=txt;$('clock').classList.toggle('low',CLK.v<=31&&CLK.show);});
let LIEN=0;
function lieShow(on_){$('lie').classList.toggle('on',on_);if(!on_){$('lie').classList.remove('boom');}}
function lieSet(n){LIEN=n;const us=document.querySelectorAll('#lie .seg u');us.forEach((u,i)=>{u.className=(i<n?'f'+(i+1):'');});
  if(n>0){const u=us[n-1];void u.offsetWidth;u.classList.add('pop');}$('lie').classList.remove('boom');lieShow(true);sfx('ding');}
function lieBoom(){$('lie').classList.add('boom');sfx('crash',.6);}

/* ============ A VAN ============ */
const CARG=new THREE.Group();scene.add(CARG);CARG.visible=false;
const CAR={x:0,y:0,z:0,yaw:0,pitch:0,roll:0,v:0,sq:1,vis:false,steer:0,shake:0,wob:0,wipers:false};
const WHEELS=[];let WIPER=null,SEAT=null,CAKEBOX=null;
(function(){
  const cream=toon(0xffe0a0),red=toon(0xd6402c),dk=toon(0x2a2530),gl=new THREE.MeshToonMaterial({color:0xbfe6ff,transparent:true,opacity:.55,gradientMap:toonGrad});
  const bx=(w,h,d,m,x,y,z,k)=>{const o=mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);if(k!==false)ink(o,.018);CARG.add(o);return o;};
  bx(3.0,.42,1.5,red,0,.58,0);                      // chassi vermelho
  bx(1.25,1.0,1.46,cream,-.95,1.28,0);              // baú
  const pao=ctex(256,128,(c,Wd,H)=>{c.fillStyle='#fff0c8';c.fillRect(0,0,Wd,H);c.fillStyle='#d6402c';c.fillRect(0,H*.78,Wd,H*.22);c.fillStyle='#8a4d22';c.font='700 46px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.fillText('PÃO',Wd/2,H*.46);c.fillText('QUENTE',Wd/2,H*.8-6);});
  for(const s of[-1,1]){const p=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.8),new THREE.MeshBasicMaterial({map:pao}));p.position.set(-.95,1.3,s*.735);if(s<0)p.rotation.y=Math.PI;CARG.add(p);}
  bx(1.0,.5,1.46,cream,1.0,.98,0);                  // capô
  bx(.14,.28,1.5,dk,1.52,.58,0);                    // parachoque
  for(const s of[-1,1]){const h=mesh(sph(.13,12,8),toon(0xffe14d),false);h.position.set(1.5,.92,s*.5);h.scale.set(.6,1,1);ink(h,.01);CARG.add(h);}
  // para-brisa
  const ws=new THREE.Mesh(new THREE.PlaneGeometry(.9,.55),gl);ws.position.set(.42,1.5,0);ws.rotation.set(0,Math.PI/2,0);ws.rotation.z=0;CARG.add(ws);ws.visible=false;
  ws.rotation.order='YXZ';ws.rotation.x=-.45;
  // limpador (vira o gag)
  WIPER=new THREE.Group();WIPER.position.set(.5,1.2,.3);const wb=mesh(new THREE.BoxGeometry(.03,.03,.34),dk,false);wb.position.set(0,.01,-.17);WIPER.add(wb);WIPER.rotation.order='XYZ';CARG.add(WIPER);
  // bancos e volante
  SEAT=bx(.5,.28,1.3,toon(0x7a3a2a),.0,.9,0);bx(.12,.5,1.3,toon(0x7a3a2a),-.3,1.2,0);
  const wh=mesh(new THREE.TorusGeometry(.21,.035,8,18),dk,false);wh.position.set(.38,1.12,-.3);wh.rotation.set(0,Math.PI/2,0);wh.rotation.x=-.5;wh.rotation.order='YXZ';CARG.add(wh);CARG.userData.wheel=wh;
  const col=mesh(new THREE.CylinderGeometry(.03,.03,.34,6),dk,false);col.position.set(.5,1.0,-.3);col.rotation.z=1.0;CARG.add(col);
  // caixa de bolo no banco do carona
  CAKEBOX=new THREE.Group();CAKEBOX.position.set(0,1.15,.35);CARG.add(CAKEBOX);
  const cb=mesh(new THREE.BoxGeometry(.5,.18,.5),toon(0xffffff));ink(cb,.012);cb.position.y=.09;CAKEBOX.add(cb);
  // rodas
  for(const [x,z] of[[1.0,-.78],[1.0,.78],[-1.0,-.78],[-1.0,.78]]){
    const g=new THREE.Group();g.position.set(x,.4,z);CARG.add(g);
    const tr=mesh(new THREE.CylinderGeometry(.4,.4,.26,18),dk);tr.rotation.x=Math.PI/2;ink(tr,.02);g.add(tr);
    const hb=mesh(new THREE.CylinderGeometry(.2,.2,.28,12),toon(0xe9e4da),false);hb.rotation.x=Math.PI/2;g.add(hb);
    const sp=mesh(new THREE.BoxGeometry(.34,.05,.3),dk,false);g.add(sp);
    const sp2=sp.clone();sp2.rotation.z=Math.PI/2;g.add(sp2);
    WHEELS.push({g,x,z,lost:false,sp:0,front:x>0});
  }
  CARG.traverse(o=>{if(o.isMesh)o.castShadow=true;});
})();
function carShow(v){CAR.vis=v;CARG.visible=v;}
function carSet(x,z,yaw){CAR.x=x;CAR.z=z;CAR.y=0;CAR.yaw=yaw||0;CAR.pitch=CAR.roll=0;CAR.sq=1;CAR.v=0;CAR.steer=0;CAR.shake=0;CAR.wob=0;WHEELS.forEach(w=>{CARG.add(w.g);w.lost=false;w.g.visible=true;w.g.position.set(w.x,.4,w.z);w.g.rotation.set(0,0,0);w.g.scale.setScalar(1);});}
const CS=1.0;
on((dt,t)=>{
  if(!CAR.vis){CARG.visible=false;return;}
  CARG.visible=true;
  const sh=CAR.shake;const jx=sh?Math.sin(t*61)*.025*sh:0,jy=sh?Math.sin(t*73)*.03*sh:0;
  CARG.position.set(CAR.x,CAR.y+jy,CAR.z);
  CARG.rotation.set(CAR.roll+CAR.wob*Math.sin(t*9)*.05,CAR.yaw,CAR.pitch+jx,'YZX');
  const q=CAR.sq;CARG.scale.set(CS*(1+(1-q)*.4),CS*q,CS*(1+(1-q)*.4));
  WHEELS.forEach(w=>{if(w.lost)return;w.sp+=CAR.v*dt/.4;w.g.rotation.order='YXZ';w.g.rotation.set(0,w.front?-CAR.steer:0,-w.sp);});
  CARG.userData.wheel.rotation.z=CAR.steer*1.2;
  if(CAR.wipers){WIPER.rotation.x=-.9+.9*Math.sin(t*14);}else WIPER.rotation.x=0;
});
const HD=(dx,dz)=>Math.atan2(-dz,dx);
function carMove(pts,speed,opt){opt=opt||{};return new Promise(res=>{let i=0;const f=on((dt,t)=>{if(i>=pts.length){off(f);CAR.v=0;res();return;}
  const tg=pts[i],dx=tg[0]-CAR.x,dz=tg[1]-CAR.z,d=Math.hypot(dx,dz),sp=(typeof speed==='function'?speed(t):speed),st=sp*dt;
  const want=HD(dx,dz);let dy=want-CAR.yaw;while(dy>Math.PI)dy-=TAU;while(dy<-Math.PI)dy+=TAU;CAR.yaw+=dy*Math.min(1,dt*(opt.turn||6));
  CAR.steer=clamp(dy*1.5,-.6,.6);CAR.roll=clamp(-dy*.25,-.25,.25);
  if(d<=st){CAR.x=tg[0];CAR.z=tg[1];i++;}else{CAR.x+=dx/d*st;CAR.z+=dz/d*st;}CAR.v=sp;});});}
function driverCtl(){return ctl(tiao,()=>{CARG.updateMatrixWorld(true);const p=CARG.localToWorld(V3(-.1,.78,-.3));const dx=Math.cos(CAR.yaw),dz=-Math.sin(CAR.yaw);return{x:p.x,y:p.y-.42,z:p.z,face:Math.atan2(dx,dz)};});}

function wheelOff(i,dx,dz){const w=WHEELS[i];if(w.lost)return;w.lost=true;scene.attach(w.g);const v=V3(dx,3+Math.random()*2,dz);const f=on((dt)=>{v.y-=16*dt;w.g.position.addScaledVector(v,dt);w.g.rotation.z-=9*dt;if(w.g.position.y<.4){w.g.position.y=.4;v.y*=-.4;v.x*=.7;v.z*=.7;if(Math.abs(v.y)<.6){off(f);}}});}
function wheelsScatter(){const sp=[[10.4,.4,2.0],[13.4,.4,.8],[8.4,.4,-1.8],[13.0,.4,-3.6]];WHEELS.forEach((w,i)=>{w.lost=true;scene.add(w.g);w.g.visible=true;w.g.position.set(...sp[i]);w.g.rotation.set(0,.5*i,0);});}
/* ============ PROPS DA RUA ============ */
const CONES=[];
(function(){
  const or=toon(0xff7a1a),wh=toon(0xffffff),dk=toon(0x2a2530);
  for(let i=0;i<12;i++){const g=new THREE.Group();
    const b=mesh(new THREE.BoxGeometry(.5,.06,.5),dk);b.position.y=.03;g.add(b);
    const c=mesh(new THREE.CylinderGeometry(.04,.2,.62,14),or);c.position.y=.37;ink(c,.014);g.add(c);
    const s=mesh(new THREE.CylinderGeometry(.095,.13,.12,14),wh,false);s.position.y=.4;g.add(s);
    g.visible=false;scene.add(g);CONES.push({g,x:-3.0+i*.78,z:0,hit:false,v:null,av:null});}
})();
const GAP=new THREE.Group();scene.add(GAP);GAP.visible=false;GAP.position.x=-5;
(function(){
  const pit=new THREE.Mesh(new THREE.PlaneGeometry(3.6,7.6),new THREE.MeshBasicMaterial({color:0x140a0a}));pit.rotation.x=-Math.PI/2;pit.position.set(9.0,.05,0);GAP.add(pit);
  const edge=ctex(64,64,(c,Wd,H)=>{c.fillStyle='#6b4a2a';c.fillRect(0,0,Wd,H);c.fillStyle='#4a3018';for(let i=0;i<30;i++)c.fillRect(Math.random()*Wd,Math.random()*H,8,3);});
  for(const x of[7.1,10.9]){const e=new THREE.Mesh(new THREE.BoxGeometry(.35,.12,7.6),new THREE.MeshLambertMaterial({map:edge}));e.position.set(x,.06,0);GAP.add(e);}
  // barreiras laterais listradas
  const strip=ctex(128,32,(c,Wd,H)=>{for(let i=0;i<8;i++){c.fillStyle=i%2?'#ffffff':'#ff7a1a';c.fillRect(i*16,0,16,H);}});
  for(const z of[-4.1,4.1])for(const x of[7.2,9.0,10.8]){const b=mesh(new THREE.BoxGeometry(1.3,.3,.14),new THREE.MeshLambertMaterial({map:strip}));b.position.set(x,.7,z);GAP.add(b);for(const dx of[-.55,.55]){const l=mesh(new THREE.CylinderGeometry(.04,.04,.7,6),toon(0x2a2530),false);l.position.set(x+dx,.35,z);GAP.add(l);}}
  // placa OBRA
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1.0),new THREE.MeshLambertMaterial({map:ctex(256,170,(c,Wd,H)=>{c.fillStyle='#ffd24d';c.fillRect(0,0,Wd,H);c.strokeStyle='#14101a';c.lineWidth=10;c.strokeRect(5,5,Wd-10,H-10);c.fillStyle='#14101a';c.font='700 62px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.fillText('OBRA',Wd/2,H*.5);c.font='700 30px Fredoka,Arial Black,sans-serif';c.fillText('PONTE QUEBRADA',Wd/2,H*.82);}),side:THREE.DoubleSide}));
  sg.position.set(6.2,1.5,-2.4);sg.rotation.y=-.3;GAP.add(sg);const pl=mesh(new THREE.CylinderGeometry(.04,.04,1.5,6),toon(0x2a2530),false);pl.position.set(6.2,.75,-2.4);GAP.add(pl);
  // rampa de lançamento (sobe até 1 m em x=7.1)
  const rp=mesh(new THREE.BoxGeometry(3.0,.16,2.6),toon(0xb5803f));rp.position.set(5.6,.5,0);rp.rotation.z=Math.atan2(1.0,2.8);ink(rp,.016);GAP.add(rp);
  for(const s of[-1,1]){const sd=mesh(new THREE.BoxGeometry(2.9,.08,.12),toon(0xffd24d),false);sd.position.set(5.6,.56,s*1.26);sd.rotation.z=Math.atan2(1.0,2.8);GAP.add(sd);}
  const sp=mesh(new THREE.BoxGeometry(.2,1.0,2.6),toon(0x8a5a2a));sp.position.set(7.0,.5,0);GAP.add(sp);
  // rampa de chegada
  const ld=mesh(new THREE.BoxGeometry(2.4,.14,3.0),toon(0xb5803f));ld.position.set(11.2,.45,0);ld.rotation.z=-Math.atan2(.9,2.2);ink(ld,.016);GAP.add(ld);
})();
const PARTY=new THREE.Group();scene.add(PARTY);PARTY.visible=false;PARTY.position.x=-5;
const BALLOONS=[];
(function(){
  const tb=new THREE.Group();tb.position.set(15.4,0,-3.0);PARTY.add(tb);
  const top=mesh(new THREE.CylinderGeometry(1.0,1.0,.1,24),toon(0xfff4e0));top.position.y=.95;ink(top,.014);tb.add(top);
  const cl=mesh(new THREE.CylinderGeometry(1.03,1.03,.04,24),toon(0xd6402c),false);cl.position.y=.9;tb.add(cl);
  const lg=mesh(new THREE.CylinderGeometry(.08,.1,.9,8),toon(0x6a3a1c),false);lg.position.y=.45;tb.add(lg);
  // bolo-modelo (fica na mesa até o final: mesa vazia no começo)
  PARTY.userData.table=tb;
  // faixa
  const bn=new THREE.Mesh(new THREE.PlaneGeometry(5.2,1.1),new THREE.MeshLambertMaterial({map:ctex(512,110,(c,Wd,H)=>{c.fillStyle='#ff5d9e';c.fillRect(0,0,Wd,H);c.fillStyle='#ffe14d';for(let i=0;i<14;i++){c.beginPath();c.arc(20+i*37,H-8,10,0,TAU);c.fill();}c.fillStyle='#fff';c.font='700 66px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.strokeStyle='#7a1a4a';c.lineWidth=8;c.strokeText('PARABÉNS, ZÉ!',Wd/2,H*.66);c.fillText('PARABÉNS, ZÉ!',Wd/2,H*.66);}),side:THREE.DoubleSide}));
  bn.position.set(15.6,2.9,-4.6);PARTY.add(bn);
  for(const x of[13.0,18.2]){const p=mesh(new THREE.CylinderGeometry(.06,.06,3.2,8),toon(0x6a3a1c),false);p.position.set(x,1.6,-4.6);PARTY.add(p);}
  // balões
  const cols=[0xff5d7a,0xffe14d,0x5db8ff,0x7be36a,0xff9d4d,0xc27aff];
  for(let i=0;i<14;i++){const g=new THREE.Group(),x=12.8+(i%7)*.95+((i*37)%5)*.1,z=-3.6-(i%3)*.5,h=2.6+((i*53)%10)*.1;g.position.set(x,h,z);
    const b=mesh(sph(.28,14,10),toon(cols[i%6]),false);b.scale.set(1,1.15,1);ink(b,.012);g.add(b);
    const s=mesh(new THREE.CylinderGeometry(.006,.006,h,4),toon(0xffffff),false);s.position.y=-h/2-.3;g.add(s);
    PARTY.add(g);BALLOONS.push({g,ph:i});}
})();
on((dt,t)=>{if(PARTY.visible)BALLOONS.forEach(b=>{b.g.rotation.z=.08*Math.sin(t*1.6+b.ph);b.g.position.y+=Math.sin(t*1.3+b.ph)*.0015;});});
// BOLO
const CAKE=(()=>{const g=new THREE.Group();
  const l1=mesh(new THREE.CylinderGeometry(.34,.36,.22,22),toon(0xf6d28a));ink(l1,.012);l1.position.y=.12;g.add(l1);
  const l1i=mesh(new THREE.CylinderGeometry(.36,.36,.07,22),toon(0xff8fb8),false);l1i.position.y=.25;g.add(l1i);
  const l2=mesh(new THREE.CylinderGeometry(.22,.24,.2,22),toon(0xf6d28a));ink(l2,.012);l2.position.y=.38;g.add(l2);
  const l2i=mesh(new THREE.CylinderGeometry(.24,.24,.06,22),toon(0xfff4e0),false);l2i.position.y=.49;g.add(l2i);
  const ch=mesh(sph(.06,10,8),toon(0xd6102c),false);ch.position.y=.56;g.add(ch);
  for(const a of[0,2.1,4.2]){const c=mesh(new THREE.CylinderGeometry(.015,.015,.14,5),toon(0x5db8ff),false);c.position.set(Math.cos(a)*.14,.58,Math.sin(a)*.14);g.add(c);
    const f=mesh(sph(.025,6,5),new THREE.MeshBasicMaterial({color:0xffc84a}),false);f.position.set(Math.cos(a)*.14,.68,Math.sin(a)*.14);g.add(f);}
  g.visible=false;scene.add(g);return g;})();
function cakeOnSeat(){CAKE.visible=true;CAKEBOX.visible=true;}

/* ============ CENAS ============ */
function sky_(){}
// ---- 1. GANCHO + PLACA (rua) ----
async function s1(){
  mise('rua',[tiao]);look(tiao,'base');moneyShow(false);lieShow(false);clockShow(false);CAKE.visible=false;
  GAP.visible=false;PARTY.visible=false;CONES.forEach(c=>c.g.visible=false);
  place(tiao,-6.2,-2.2,0.35);tiao.S.look='cam';setAct(tiao,'wave');
  cut({set:'rua',at:tiao,h:.8,d:3.4,az:18,el:5,fov:38,rate:4});
  say(tiao,'L01');
  await W(2.8);
  go({at:tiao,h:.85,d:2.6,az:-14,el:4,fov:34,rate:-4});
  setAct(tiao,'idle');
  await W(5.4);
  chapter('EP. 3','A MENTIRA QUE CRESCE',2.8);
  await W(2.8);
}
async function s2(){
  mise('rua',[tiao]);look(tiao,'base');
  // cartaz na parede (usa a placa OBRA reciclada? não: monta um cartaz local)
  place(tiao,-5.6,-9.2,.1);tiao.S.look=[-4.6,-12];
  const cz=new THREE.Mesh(new THREE.PlaneGeometry(1.4,1.0),new THREE.MeshLambertMaterial({map:ctex(256,180,(c,Wd,H)=>{c.fillStyle='#fffbe8';c.fillRect(0,0,Wd,H);c.strokeStyle='#d6402c';c.lineWidth=10;c.strokeRect(6,6,Wd-12,H-12);c.fillStyle='#d6402c';c.font='700 34px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.fillText('PRECISA-SE',Wd/2,H*.28);c.fillText('ENTREGADOR',Wd/2,H*.5);c.fillStyle='#2f8f5b';c.font='700 42px Fredoka,Arial Black,sans-serif';c.fillText('R$ 200',Wd/2,H*.76);c.fillStyle='#14101a';c.font='700 20px Fredoka,Arial Black,sans-serif';c.fillText('EXIGE: SABER DIRIGIR',Wd/2,H*.92);})}));
  cz.position.set(-3.6,1.55,-11.88);scene.add(cz);
  cut({at:[-4.2,1.5,-11.5],d:4.2,az:0,el:2,fov:36,rate:0});
  const p2=say(tiao,'L02');
  await W(1.8);go({at:[-3.8,1.55,-11.8],d:2.9,az:0,el:1,fov:32,rate:0});
  await p2;
  tiao.S.look='cam';
  cut({at:tiao,h:.85,d:2.9,az:10,el:3,fov:34,rate:-3});
  const p3=say(tiao,'L03');setMood(tiao,'sad');setAct(tiao,'shrug');
  await W(2.6);setMood(tiao,'happy');setAct(tiao,'idle');
  await p3;
  scene.remove(cz);
}
// ---- 2. PADARIA: a primeira mentira ----
async function s3(){
  mise('padaria',[tiao,neide]);look(tiao,'base');moneyShow(false);
  place(neide,-1.3,-.6,.95);place(tiao,4.2,-.4,-.95);
  neide.S.look='cam';tiao.S.look='cam';
  cut({set:'padaria',at:[1.4,.9,-.5],d:6.8,az:-12,el:6,fov:42,rate:-3});
  setAct(tiao,'walk',{to:[.4,-.4],speed:1.2}).then(()=>{tiao.hd.t=-.95;setAct(tiao,'idle');});
  const p4=say(neide,'L04');setAct(neide,'wave');
  await W(2.0);
  cut({at:neide,h:.85,d:3.2,az:18,el:4,fov:36,rate:3});
  await p4;setAct(neide,'idle');
  // a primeira mentira
  tiao.hd.t=-.95;setMood(tiao,'happy');
  cut({at:tiao,h:.85,d:3.0,az:-18,el:4,fov:36,rate:-4});
  const p5=say(tiao,'L05');setAct(tiao,'idle');
  await W(1.2);setAct(tiao,'point');
  await p5;setAct(tiao,'idle');
  sfx('tick');lieSet(1);onomato('MENTIRINHA!');
  await W(1.4);
  // Neide entrega o bolo e explica o prazo
  cut({at:neide,h:.85,d:3.3,az:18,el:4,fov:36,rate:3});
  setMood(tiao,null);
  const p6=say(neide,'L06');setAct(neide,'point');
  await W(2.6);
  cut({at:()=>[0,.9,-.6],d:6.0,az:25,el:10,fov:42,rate:-6});
  CAKE.visible=true;CAKE.scale.setScalar(1.9);CAKE.position.set(.2,1.0,-1.6);CAKE.rotation.set(0,0,0);sfx('pop');
  await p6;
  setAct(neide,'idle');
  const p7=say(neide,'L07');
  clockShow(true);clockSet(180);sfx('tick');
  cut({at:neide,h:.95,d:3.0,az:20,el:2,fov:34,rate:-3});setAct(neide,'point');
  await W(3.2);
  go({at:tiao,h:.85,d:3.0,az:-18,el:4,fov:34,rate:3});setMood(tiao,'shock');
  await p7;setAct(neide,'idle');
  const p8=say(tiao,'L08');setMood(tiao,null);setAct(tiao,'hop');
  await p8;
  CAKE.visible=false;clockRun(1);sfx('ding');
}
// ---- 3. NA VAN ----
const FIXRAMP=()=>SETS.rua.group.children.forEach(o=>{if(o.position&&Math.abs(o.position.z-3.1)<.3&&o.children&&o.children.length>=4)o.visible=false;if(o.position&&Math.abs(o.position.z+1.0)<.05&&o.position.x>9.5&&o.position.x<12)o.visible=false;if(o.position&&Math.abs(o.position.z+.15)<.05&&Math.abs(o.position.x-10.1)<.1)o.visible=false;});
function resetWorld(){GAP.visible=false;PARTY.visible=false;CAKE.visible=false;CONES.forEach(c=>{c.g.visible=false;c.hit=false;c.v=null;});}
async function s4(){
  mise('rua',[tiao]);look(tiao,'base');moneyShow(false);resetWorld();
  carShow(true);carSet(-3.6,-.2,.0);CAKEBOX.visible=true;
  place(tiao,-3.6,-.2,0);const rl=driverCtl();setAct(tiao,'sitsad');tiao.S.look='cam';
  cut({set:'rua',at:()=>[CAR.x,1.0,CAR.z],d:6.0,az:30,el:8,fov:40,rate:-4});
  const p9=say(tiao,'L09');
  await W(1.4);go({at:()=>[CAR.x,1.3,CAR.z],d:3.6,az:55,el:5,fov:36,rate:-4});
  await p9;
  const p10=say(tiao,'L10');setAct(tiao,'drivescared');
  cut({at:()=>[CAR.x+.2,1.4,CAR.z],d:3.4,az:50,el:8,fov:38,rate:5});
  await W(1.5);onomato('PRIIIIII');sfx('squeak');CAR.wipers=true;
  cut({at:()=>[CAR.x+.5,1.4,CAR.z],d:2.8,az:70,el:6,fov:36,rate:-5});
  await W(1.4);sfx('honk');CAR.sq=.88;CAR.shake=1;
  await W(.6);CAR.sq=1;
  go({at:()=>[CAR.x,1.0,CAR.z],d:7.5,az:20,el:10,fov:44,rate:5});
  await W(.6);
  sfx('vroom');onomato('VRRUUM!');window.shake=1.4;
  const mv=carMove([[-1.0,-.2],[1.4,.5]],3.6,{turn:3});
  await p10;await mv;CAR.wipers=false;CAR.shake=0;
  puff(CAR.x-1.2,.3,CAR.z,8,1.2,.6,0xe9e4da);
  await W(.5);
  rl();
}
// ---- 4. MARCÃO: categoria Z + cones ----
async function s5(){
  mise('rua',[tiao,marcao]);look(tiao,'base');moneyShow(false);resetWorld();
  carShow(true);carSet(-9.4,.2,0);CAKEBOX.visible=true;
  place(tiao,CAR.x,CAR.z,0);const rl=driverCtl();setAct(tiao,'drive');tiao.S.look='cam';
  place(marcao,-3.6,-1.7,-1.57);marcao.S.look=[CAR.x,CAR.z];setAct(marcao,'idle');
  clockRun(0);clockSet(158);
  cut({set:'rua',at:()=>[-6.5,.9,.0],d:7.4,az:20,el:6,fov:42,rate:2});
  const mv=carMove([[-5.9,.2]],5.2);
  const p11=say(marcao,'L11');setAct(marcao,'point');sfx('whistle');
  await mv;sfx('squeak');CAR.sq=.9;await W(.25);CAR.sq=1;CAR.pitch=.08;await W(.2);CAR.pitch=0;
  go({at:marcao,h:.9,d:3.4,az:-130,el:4,fov:36,rate:-4});
  await p11;setAct(marcao,'idle');
  // tião inventa categoria Z
  setAct(tiao,'idle');setMood(tiao,'happy');
  cut({at:()=>[CAR.x,1.4,CAR.z],d:3.0,az:55,el:5,fov:34,rate:-3});
  const p12=say(tiao,'L12');
  await W(3.4);setAct(tiao,'sitpoint');
  await p12;
  cut({at:marcao,h:.95,d:3.0,az:-120,el:3,fov:34,rate:3});
  const p13=say(marcao,'L13');setMood(marcao,'shock');setAct(marcao,'shrug');
  await p13;setMood(marcao,null);
  cut({at:()=>[CAR.x,1.4,CAR.z],d:3.2,az:45,el:4,fov:36,rate:-3});
  const p14=say(tiao,'L14');setAct(tiao,'sitpoint');
  await W(2.6);setMood(tiao,null);
  await p14;sfx('tick');lieSet(2);onomato('MENTIRÃO!');
  await W(1.0);
  // prova dos cones
  const p15=say(marcao,'L15');setAct(marcao,'point');
  CONES.forEach((c)=>{c.g.visible=true;c.g.position.set(c.x,0,c.z);c.g.rotation.set(0,0,0);c.g.scale.setScalar(.01);anim(.35,(e)=>{c.g.scale.setScalar(Math.max(.01,e));},easeOutBack);});
  sfx('pop');
  cut({at:[-.5,.5,0],d:10.5,az:15,el:14,fov:44,rate:3});
  await p15;setAct(marcao,'idle');
  setAct(tiao,'drivescared');setMood(tiao,null);
  // slalom desastrado
  const p16=say(tiao,'L16');
  cut({at:()=>[CAR.x+1.2,.8,CAR.z],d:5.2,az:-70,el:7,fov:40,rate:6});
  const hits=on((dt)=>{CONES.forEach((c,i)=>{if(!c.hit&&CAR.x+1.5>c.x&&CAR.v>0){c.hit=true;const s=(i%2?1:-1);c.v=V3(2.2+Math.random()*1.5,6+Math.random()*3,s*(2.5+Math.random()*2.5));c.av=V3(Math.random()*6,0,s*8);
      if(i%3===0)sfx('thud',.7);if(i%4===1)sfx('squeak',.6);}
    if(c.v){c.v.y-=18*dt;c.g.position.addScaledVector(c.v,dt);c.g.rotation.x+=c.av.x*dt;c.g.rotation.z+=c.av.z*dt;if(c.g.position.y<0){c.g.position.y=0;c.v.y*=-.35;c.v.x*=.6;c.v.z*=.6;c.av.multiplyScalar(.6);}}});});
  const wob=[];for(let i=0;i<12;i++)wob.push([-3.0+i*.78+.4,(i%2?1:-1)*(1.0-.04*i)]);
  CAR.wob=1;
  const run=carMove(wob.concat([[6.8,0]]),4.4,{turn:4});
  await W(1.8);
  go({at:()=>[CAR.x+.8,1.0,CAR.z],d:4.2,az:-60,el:6,fov:38,rate:-8});
  await W(1.2);onomato('TRÁS! POC!');window.shake=1.6;
  await p16;
  await run;
  off(hits);CAR.wob=0;sfx('squeak');CAR.sq=.88;await W(.25);CAR.sq=1;
  clockTo(120,1.5);
  cut({at:()=>[1.5,.6,0],d:12,az:10,el:12,fov:46,rate:2});
  await W(.9);
  const p17=say(tiao,'L17');
  go({at:()=>[CAR.x,1.4,CAR.z],d:3.2,az:50,el:4,fov:36,rate:-4});setAct(tiao,'shrug');
  await p17;
  const p18=say(marcao,'L18');
  place(marcao,5.4,-1.8,-1.57);marcao.S.look=[CAR.x,CAR.z];
  cut({at:marcao,h:.95,d:3.4,az:-120,el:3,fov:36,rate:3});setMood(marcao,'angry');
  await W(3.3);setMood(marcao,null);setAct(marcao,'point');clockTo(70,3);
  go({at:()=>[CAR.x,1.2,CAR.z],d:5.5,az:20,el:6,fov:40,rate:5});
  await p18;
  rl();CONES.forEach(c=>c.g.visible=false);
}
// ---- 5. A VALETA ----
function stageGap(){FIXRAMP();GAP.visible=true;PARTY.visible=true;CAKE.visible=false;CONES.forEach(c=>c.g.visible=false);}
async function s6(){
  mise('rua',[tiao,marcao,ze,lia]);look(tiao,'base');moneyShow(false);
  stageGap();
  carShow(true);carSet(-8.0,0,0);CAKEBOX.visible=true;
  place(tiao,CAR.x,CAR.z,0);const rl=driverCtl();setAct(tiao,'drive');tiao.S.look='cam';
  place(ze,8.2,2.0,-1.57);ze.S.look=[-2,0];place(lia,12.4,1.9,-1.57);lia.S.look=[-2,0];
  place(marcao,-1.6,-1.9,2.2);marcao.S.look=[CAR.x,CAR.z];
  clockSet(70);clockRun(0);
  cut({at:ze,h:1.0,d:3.4,az:-125,el:4,fov:34,rate:3});
  const p19=say(ze,'L19');setAct(ze,'point');
  await W(1.0);clockTo(30,3.2);
  go({at:()=>[4,1.0,0],d:15,az:15,el:10,fov:44,rate:-3});
  await p19;
  setAct(ze,'idle');
  cut({at:()=>[CAR.x,1.0,CAR.z],d:6,az:30,el:7,fov:40,rate:4});
  const mv=carMove([[-3.0,0]],5.0);
  await mv;sfx('squeak');CAR.sq=.9;CAR.pitch=.1;await W(.3);CAR.sq=1;CAR.pitch=0;
  const p20=say(marcao,'L20');
  faceTo(marcao,CAR.x,CAR.z);setAct(marcao,'point');
  cut({at:marcao,h:.95,d:5.2,az:-45,el:5,fov:38,rate:-3});
  await W(4.0);
  go({at:[3.5,.6,0],d:9,az:25,el:14,fov:44,rate:-4});
  await W(3.2);
  cut({at:marcao,h:.95,d:4.6,az:-40,el:4,fov:36,rate:3});setMood(marcao,'happy');
  await p20;setMood(marcao,null);setAct(marcao,'idle');
  // terceira mentira
  setAct(tiao,'idle');setMood(tiao,'happy');
  cut({at:()=>[CAR.x,1.4,CAR.z],d:3.0,az:55,el:4,fov:34,rate:-3});
  const p21=say(tiao,'L21');
  await W(1.4);setAct(tiao,'sitpoint');
  await p21;sfx('tick');lieSet(3);onomato('MENTIRÃO GIGANTE!');
  await W(1.0);
  const p22=say(marcao,'L22');cheer(marcao);
  cut({at:marcao,h:.95,d:4.8,az:-40,el:4,fov:38,rate:3});
  await W(1.0);
  cut({at:[10,1.2,-.4],d:8.5,az:-20,el:6,fov:44,rate:-4});cheer(ze);cheer(lia);sfx('gasp');
  await p22;
  rl();
}
// ---- 6. O SALTO ----
async function s7(){
  mise('rua',[tiao,marcao,ze,lia]);look(tiao,'base');moneyShow(false);
  stageGap();
  carShow(true);carSet(-3.0,0,0);CAKEBOX.visible=true;
  place(tiao,CAR.x,CAR.z,0);const rl=driverCtl();setAct(tiao,'drivescared');
  place(marcao,-1.6,-1.9,2.2);cheer(marcao);place(ze,8.2,2.0,-1.57);cheer(ze);place(lia,12.4,1.9,-1.57);cheer(lia);
  lieShow(true);lieSet(3);
  clockShow(true);clockSet(30);clockRun(0);
  cut({at:()=>[CAR.x,1.45,CAR.z],d:2.5,az:60,el:3,fov:32,rate:-4});
  tiao.S.look='cam';setMood(tiao,'sad');
  const p23=say(tiao,'L23');clockRun(1);
  await W(3.4);
  go({at:()=>[CAR.x+1,1.2,CAR.z],d:11,az:20,el:6,fov:42,rate:-3});
  await W(3.0);
  cut({at:()=>[CAR.x,1.5,CAR.z],d:2.2,az:65,el:2,fov:30,rate:0});
  await p23;
  const p24=say(tiao,'L24');setMood(tiao,null);setAct(tiao,'drive');
  cut({at:()=>[CAR.x,.6,CAR.z],d:3.4,az:30,el:3,fov:36,rate:-3});
  await W(1.0);sfx('vroom');CAR.shake=2;window.shake=1.4;
  await p24;
  CAR.shake=1.2;
  cut({at:()=>[CAR.x+1.4,.6,CAR.z],d:6,az:-72,el:5,fov:40,rate:6});
  clockRun(0);
  const ramp=(x)=>x<-.8?0:x>2.0?1.0:(x+.8)/2.8;
  const up=anim(1.5,(e,u)=>{const x=-3.0+5.0*u*u;CAR.x=x;CAR.y=ramp(x);CAR.pitch=(x>-.8&&x<2.0)?.34:0;CAR.v=3+9*u;});
  sfx('vroom');
  await W(.8);cut({at:()=>[CAR.x+1.2,CAR.y+.8,CAR.z],d:5.2,az:-85,el:3,fov:38,rate:4});
  await up;
  sfx('whoosh');window.shake=2;
  const from=[2.0,1.0],to=[7.4,0];
  go({at:()=>[CAR.x,CAR.y+1.0,CAR.z],d:9,az:20,el:2,fov:44,rate:-6});
  const T=2.3;clockTo(1,T);
  const fl=anim(T,(e,u)=>{CAR.x=from[0]+(to[0]-from[0])*u;CAR.y=from[1]+(to[1]-from[1])*u+4*2.6*u*(1-u);CAR.pitch=.34*(1-u*2.2);CAR.v=9;});
  await W(.5);
  const p25=say(tiao,'L25');onomato('AAAAAAH!');setAct(tiao,'drivescared');setMood(tiao,'shock');
  wheelOff(0,2.5,-3);
  await W(.3);wheelOff(2,-1.5,3.5);
  await W(.2);wheelOff(1,3.5,3);wheelOff(3,-2,-3);
  lieBoom();flash(.5);
  cut({at:()=>[CAR.x,CAR.y+.9,CAR.z],d:3.8,az:50,el:4,fov:34,rate:3});
  await W(.5);
  CAKEBOX.visible=false;CAKE.visible=true;
  ze.hatG.parent.updateWorldMatrix(true,true);ze.hatG.getWorldPosition(TMP);
  const tgt=[TMP.x,TMP.y+.9,TMP.z];
  const cf=ballistic(CAKE,[CAR.x,CAR.y+1.3,CAR.z],tgt,1.45,4.0,(u,o)=>{o.rotation.z=u*5;o.rotation.x=u*2;});
  go({at:()=>[CAKE.position.x,CAKE.position.y,CAKE.position.z],d:5,az:30,el:6,fov:38,rate:-3});
  await fl;
  sfx('thud');window.shake=3;puff(CAR.x,.3,CAR.z,10,1.6,.8,0xe9e4da);
  CAR.pitch=.1;
  // derrapa até parar
  anim(1.2,(e,u)=>{CAR.x=7.4+2.0*(1-(1-u)*(1-u));CAR.v=8*(1-u);CAR.sq=1-.1*Math.sin(u*Math.PI*3)*(1-u);});
  await cf;
  CAKE.visible=false;sfx('splat');onomato('SPLAT!');window.shake=1.6;
  // bolo vira "chapéu" no Zé
  const cap=new THREE.Group();cap.scale.setScalar(.42);cap.position.set(0,.05,.02);
  const cr=toon(0xfff4e0),pk=toon(0xff8fb8);
  const blob=mesh(sph(.7,14,10),cr,false);blob.scale.set(1,.8,1);blob.position.set(0,.5,.05);cap.add(blob);
  const bl2=mesh(sph(.55,12,8),pk,false);bl2.position.set(0,.95,.05);cap.add(bl2);
  for(const [x,y] of[[.55,.1],[-.5,.15],[.2,-.1],[-.1,-.15]]){const d=mesh(sph(.2,8,6),cr,false);d.scale.set(1,1.7,1);d.position.set(x,y,.5);cap.add(d);}
  const ch2=mesh(sph(.14,8,6),toon(0xd6102c),false);ch2.position.set(0,1.45,.05);cap.add(ch2);
  ze.hatG.add(cap);
  setAct(ze,'hold',{hold:'shock'});setMood(ze,'shock');
  cut({at:ze,h:1.3,d:3.2,az:-80,el:4,fov:34,rate:-3});
  await W(1.4);
  rl();
}
// ---- 7. VERDADE E MORAL ----
async function s8(){
  mise('rua',[tiao,marcao,ze,lia,neide]);look(tiao,'base');moneyShow(false);
  stageGap();lieShow(false);
  carShow(true);carSet(12.2,-1.8,.55);CAR.pitch=-.1;CAR.roll=.1;CAKEBOX.visible=false;wheelsScatter();
  clockShow(true);clockSet(1);clockRun(0);
  place(ze,8.6,.6,-.35);ze.S.look='cam';setAct(ze,'hold',{hold:'shock'});
  place(tiao,6.9,1.2,.35);place(marcao,5.2,.6,.5);place(lia,9.9,1.8,-.4);place(neide,15.0,2.3,-1.57);
  neide.S.look='cam';tiao.S.look='cam';lia.S.look='cam';marcao.S.look='cam';
  setAct(tiao,'idle');setMood(tiao,'sad');setAct(lia,'idle');setAct(marcao,'idle');
  cut({at:ze,h:1.3,d:3.2,az:-12,el:4,fov:34,rate:-3});
  await W(.6);setMood(ze,null);
  const p26=say(ze,'L26');setAct(ze,'hold',{hold:'point'});
  cut({at:ze,h:1.4,d:2.8,az:-8,el:2,fov:32,rate:2});
  await p26;
  cut({at:marcao,h:.95,d:3.3,az:14,el:3,fov:36,rate:3});
  const p27=say(marcao,'L27');setMood(marcao,'shock');setAct(marcao,'shrug');
  await p27;setMood(marcao,null);
  cut({at:tiao,h:.85,d:3.2,az:-12,el:4,fov:36,rate:-3});
  const p28=say(tiao,'L28');setAct(tiao,'hold',{hold:'proud'});
  await p28;setAct(tiao,'shrug');
  // Neide chega correndo
  const p29=say(neide,'L29');
  setAct(neide,'walk',{to:[8.2,2.0],speed:4.2});
  cut({at:()=>[neide.S.x,.9,neide.S.z],d:5.5,az:-50,el:6,fov:40,rate:5});
  await W(1.6);
  go({at:neide,h:.9,d:3.4,az:-40,el:3,fov:36,rate:-4});
  await W(2.0);neide.hd.t=.2;setAct(neide,'point');
  await p29;setAct(neide,'idle');
  cut({at:tiao,h:.85,d:3.0,az:-12,el:4,fov:34,rate:-3});
  const p30=say(tiao,'L30');setMood(tiao,'sad');setAct(tiao,'idle');
  await p30;
  setMood(tiao,null);
  cut({at:neide,h:.95,d:3.4,az:8,el:3,fov:36,rate:3});
  const p31=say(neide,'L31');setAct(neide,'idle');
  await W(4.0);setAct(neide,'point');
  await p31;
  cut({at:tiao,h:.85,d:2.9,az:-10,el:3,fov:34,rate:-3});setAct(tiao,'idle');setMood(tiao,'happy');
  const p32=say(tiao,'L32');
  await p32;
  const p33=say(neide,'L33');setMood(neide,'happy');cheer(neide);
  cut({at:neide,h:.95,d:3.4,az:5,el:3,fov:36,rate:3});
  await p33;setMood(neide,null);setAct(neide,'idle');
  // conta final
  moneyShow(true);setMoney(0);clockShow(false);
  setMood(tiao,'shock');
  cut({at:tiao,h:.85,d:3.0,az:-8,el:3,fov:34,rate:-3});
  const p34=say(tiao,'L34');
  await W(1.0);HUDMONEY(200,'+R$ 200');sfx('cash');
  await W(1.8);HUDMONEY(3,'-R$ 197','#ff5a5a');sfx('thud');window.shake=1.2;setAct(tiao,'facepalm');
  await p34;
  setMood(tiao,null);
  cut({at:ze,h:1.4,d:3.4,az:-10,el:3,fov:36,rate:2});cheer(ze);setMood(ze,'happy');
  const p35=say(ze,'L35');
  await p35;setMood(ze,null);
}
async function s9(){
  clockShow(false);lieShow(false);
  setMood(tiao,null);tiao.hd.t=0;tiao.S.look='cam';setAct(tiao,'idle');
  cut({at:tiao,h:.85,d:2.9,az:-5,el:3,fov:34,rate:-3});
  const p36=say(tiao,'L36');
  await W(3.2);setAct(tiao,'point');
  await p36;
  const p37=say(tiao,'L37');setAct(tiao,'wave');
  go({at:()=>[7.6,1.2,1.0],d:9,az:-5,el:6,fov:44,rate:3});
  cheer(neide);cheer(marcao);cheer(lia);cheer(ze);
  await W(4.0);
  go({at:()=>[8.4,1.3,0],d:15,az:-5,el:10,fov:46,rate:-3});
  await p37;
  endCard(true);sfx('ding');
  await W(5.6);
}
