const SHORT=new URLSearchParams(location.search).get('short')==='1';const TRIM=SHORT;
/* ===== EPISÓDIO 9 — "O Portão Azul" (Dudu entregador de moto) ===== */
const W=s=>sleep(s);
const DM=o=>{if(o.d)o=Object.assign({},o,{d:o.d*(o.d<6?1.32:1.12)});return o;};
const cut=o=>shot(Object.assign({},DM(o),{cut:true,set:'cidade'}));
const go=o=>shot(Object.assign({},DM(o),{cut:false}));
const EZ=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;

function on(f){everyFrame.push(f);return f;}
function off(f){const i=everyFrame.indexOf(f);if(i>=0)everyFrame.splice(i,1);}
/* sombras maiores na cidade */
{const s=dl.shadow.camera;s.left=-17;s.right=17;s.top=17;s.bottom=-17;s.near=1;s.far=90;s.updateProjectionMatrix();dl.shadow.mapSize.set(4096,4096);dl.shadow.bias=-.0005;}
/* ===== ELENCO ===== */
const SK=[0xf0c49c,0xe3a67a,0xc88a64,0xa56d48,0x8a5a3a,0xeab48a,0xd9a07a,0xd29a72];
function npc(name,o){return regChar(makeChar(Object.assign({name,label:'',skin:SK[1],top:0xffffff,torsoStyle:'shirt',pants:0x3a3f50,shoe:0x2a2530,sole:0x14101a,scale:1,hair:{style:'short',color:0x2a1a14},cheek:0xf08a7a,blush:.5},o)));}
const tales=npc('tales',{label:'TALES',skin:SK[0],top:0x2fa6a0,pants:0x3a3f50,shoe:0xf2f2f2,glasses:0x2a5fd6,hair:{style:'short',color:0x6b3b1e},scale:.99});
const vania=npc('vania',{label:'VÂNIA',skin:SK[3],top:0xc77ad6,hair:{style:'pigtails',color:0x14101a,tie:0xffe14d},scale:1.0,cheek:0xe86a5a,torsoStyle:'dress'});
const pizza=npc('pizza',{skin:SK[5],top:0xffffff,apron:0xd6402c,hat:{type:'chef',color:0xffffff},hair:{style:'bun',color:0x3a2418,tie:0xd6402c},scale:.97,cheek:0xe86a5a,blush:.7,torsoStyle:'dress'});
const DU=dudu,MA=marcao,TA=tales,VA=vania,PZ=pizza;
LOOKS.ent9={top:0xd44a10,apron:null,hair:{style:'short',color:0x1b1522},hat:{type:'helmet',color:0x1c1c24}};
LOOKS.ent9b={top:0xd44a10,apron:null,hair:{style:'short',color:0x1b1522},hat:null};
const think=id=>{window.__sfxlog.push(['voice',+simT.toFixed(3),id]);showCap(SCRIPT[id],VOICE.durs[id],'',true);return sleep(VOICE.durs[id]+.1);};
/* voz do app (GPS): pílula azul no topo + legenda, sem mexer a boca de ninguém */
function gps(id,label){window.__sfxlog.push(['chime',+simT.toFixed(3),1]);window.__sfxlog.push(['voice',+(simT+.35).toFixed(3),id]);const e=$('gps');e.textContent=label||'GPS';e.classList.add('on');
  const d=VOICE.durs[id];showCap(SCRIPT[id],d+.35,'',false);return sleep(d+.5).then(()=>e.classList.remove('on'));}
const faceCam=(...Cs)=>Cs.forEach(c=>faceTo(c,c.S.x,c.S.z+10));
const closeOn=(C,o)=>{o=Object.assign({at:C,h:1.2,d:2.5,az:0,el:3,fov:34,rate:0},o||{});if(o.rel){o.az+=C.hd.t*180/Math.PI;delete o.rel;}
  const dd=o.d*(o.d<6?1.32:1.12),ce=Math.cos(o.el*Math.PI/180),others=CHARS.filter(c=>c!==C&&c.root.visible);
  const ok=a=>{const r=a*Math.PI/180,cx=C.S.x+Math.sin(r)*ce*dd,cz=C.S.z+Math.cos(r)*ce*dd;
    for(const X of others){if(X===C)continue;const dx=X.S.x-C.S.x,dz=X.S.z-C.S.z,vx=cx-C.S.x,vz=cz-C.S.z,L2=vx*vx+vz*vz;
      let t=Math.max(0,Math.min(1,(dx*vx+dz*vz)/L2));const px=C.S.x+vx*t-X.S.x,pz=C.S.z+vz*t-X.S.z;
      if(Math.hypot(px,pz)<1.05)return false;if(Math.hypot(cx-X.S.x,cz-X.S.z)<1.35)return false;}
    return true;};
  let best=o.az;if(!ok(o.az)){let f=false;for(let k=1;k<=18&&!f;k++)for(const sg of [1,-1]){const a=o.az+sg*k*10;if(ok(a)){best=a;f=true;break;}}}
  o.az=best;return cut(o);};
function route(C,pts,speed){let i=0;const pr=setAct(C,'walk',{to:pts[0],speed:speed||1});
  if(pts.length>1){const f=on(()=>{const S=C.S;if(S.act!=='walk'){off(f);return;}if(i<pts.length-1&&Math.hypot(pts[i][0]-S.x,pts[i][1]-S.z)<.32){i++;S.walkTarget=pts[i];}if(i>=pts.length-1)off(f);});}
  return pr;}
/* ===== MOTO: controlador (Fan 160) ===== */
const MT={bs:[],m:null,x:0,z:0,yaw:0,v:0,rate:0,roll:0,pitch:0,steer:0,base:0,rb:0,rbv:0,b1:0,b2:0,wA:0,blink:0,brake:false,rider:false,route:null,lastF:0,lastR:0,hipOff:0,pf:0,pr:0,puffT:0,acc:0,eng:true,logT:0,lidK:0,lidT:0};
const ML=.78,MR_=-.62;                       // rodas (frente / trás), locais
MT.m=makeMoto();MT.m.rotation.order='YXZ';
function motoAt(x,z,yaw,vis){MT.x=x;MT.z=z;MT.yaw=yaw;MT.v=0;MT.rate=0;MT.roll=MT.pitch=0;MT.route=null;MT.m.visible=vis!==false;MT.bs=[];MT.blink=0;MT.brake=false;motoApply(0);}
function motoApply(dt){const g=MT.m,u=g.userData,gy=CITY.gy;
  const fx=MT.x+Math.cos(MT.yaw)*ML,fz=MT.z-Math.sin(MT.yaw)*ML,rx=MT.x+Math.cos(MT.yaw)*MR_,rz=MT.z-Math.sin(MT.yaw)*MR_;
  const hf=gy(fx,fz),hr=gy(rx,rz);MT.base=(hf+hr)/2;const pg=Math.atan2(hf-hr,ML-MR_);
  // detecta passagem das rodas pelo meio de cada lombada (batida) — volume depende da velocidade
  CITY.bumps.forEach((b,i)=>{const st=MT.bs[i]||(MT.bs[i]={f:null,r:null});const lat=b.ax==='z'?Math.abs(MT.x-b.mid):Math.abs(MT.z-b.mid);if(lat>b.hw){st.f=st.r=null;return;}
    const a=(b.ax==='z'?fz:fx)-b.c,bb=(b.ax==='z'?rz:rx)-b.c;
    if(st.f!==null){const vol=clamp(MT.v/9,.28,1);if(Math.sign(a)!==Math.sign(st.f)){window.__sfxlog.push(['thud',+simT.toFixed(3),vol]);MT.hit=simT;}if(Math.sign(bb)!==Math.sign(st.r)){window.__sfxlog.push(['thud',+simT.toFixed(3),vol*.8]);MT.hit=simT;}}
    st.f=a;st.r=bb;});
  g.position.set(MT.x,MT.base,MT.z);g.rotation.set(MT.roll,MT.yaw,MT.pitch+pg);
  u.steer.rotation.y=MT.steer;u.wr.sp.rotation.z=u.wf.sp.rotation.z=-MT.wA;
  const bl=(MT.blink&&Math.floor(simT*2.6)%2===0);const L=MT.blink<0,Rr=MT.blink>0;
  u.blkR[1].material.color.setHex(L&&bl?0xffa500:0x6a3a08);u.blkF[0].material.color.setHex(L&&bl?0xffa500:0x6a3a08);
  u.blkR[0].material.color.setHex(Rr&&bl?0xffa500:0x6a3a08);u.blkF[1].material.color.setHex(Rr&&bl?0xffa500:0x6a3a08);
  u.brakeL.material.color.setHex(MT.brake?0xff2a2a:0x8f1a1a);
  const k=(CITY.dusk||0)>.4?1:0;u.glow.visible=!!k;u.beam.material.opacity=k*.07;
  u.lid.rotation.z=MT.lidK;u.bagItems.visible=MT.lidK>.15;
  if(MT.rider){const C=DU;g.updateMatrixWorld(true);const p=g.localToWorld(new THREE.Vector3(-.14,.755,0));C.S.x=p.x;C.S.z=p.z;C.S.y=p.y-.42+MT.rb;C.root.position.set(p.x,p.y-.42+MT.rb,p.z);C.hd.t=MT.yaw+Math.PI/2;C.hd.v=C.hd.t;}
}
function rideRoute(pts,o){o=o||{};return new Promise(res=>{MT.route={pts,i:0,v:o.v||9,res,stop:o.stop!==false,yawEnd:o.yawEnd,fast:!!o.fast};});}
on((dt)=>{if(!MT.m.visible)return;const R=MT.route;let vt=0,yawCmd=0,hasRoute=false;
  if(R){hasRoute=true;const p=R.pts[R.i],last=R.i===R.pts.length-1;let dx=p[0]-MT.x,dz=p[1]-MT.z,d=Math.hypot(dx,dz);
    const hT=Math.atan2(-dz,dx),dy=wrapA(hT-MT.yaw);
    const vmax=(p[2]||R.v);const corner=Math.max(0,Math.abs(dy)-.25);vt=Math.min(vmax,Math.max(2.4,vmax-corner*7));
    if(last&&R.stop)vt=Math.min(vt,Math.sqrt(2*5.4*Math.max(0,d-.12))+.0);
    if(!R.fast){const db=CITY.bumpAhead(MT.x,MT.z,MT.yaw,20);if(db<20){const fd=db-ML;vt=Math.min(vt,fd>1.0?Math.sqrt(3.0*3.0+2*3.6*(fd-1.0)):3.0);}}
    yawCmd=clamp(dy*4.2,-2.8,2.8);
    const reach=last?.22:Math.max(.9,MT.v*.22);
    if(d<reach){if(last){if(R.stop?MT.v<.35:true){const res=R.res;MT.route=null;if(R.stop)MT.v=0;res();}}else R.i++;}
    if(last&&R.stop&&d<.5&&MT.v<.6){vt=0;}
    if(R.yawEnd!==undefined&&last&&d<1.2){yawCmd=clamp(wrapA(R.yawEnd-MT.yaw)*3,-1.4,1.4);}
  }
  const acc=3.4,brk=7.2;const v0=MT.v;MT.v+=clamp(vt-MT.v,-brk*dt,acc*dt);if(MT.v<0)MT.v=0;MT.acc+=((MT.v-v0)/dt-MT.acc)*Math.min(1,dt*8);
  const yr=yawCmd*Math.min(1,MT.v/1.2);MT.rate+=(yr-MT.rate)*Math.min(1,dt*9);
  MT.yaw+=MT.rate*dt;MT.x+=Math.cos(MT.yaw)*MT.v*dt;MT.z-=Math.sin(MT.yaw)*MT.v*dt;
  MT.wA+=MT.v*dt/.3;
  const rT=clamp(-MT.rate*MT.v*.032,-.5,.5);MT.roll+=(rT-MT.roll)*Math.min(1,dt*6);
  const pT=clamp(-MT.acc*.012,-.1,.07);MT.pitch+=(pT-MT.pitch)*Math.min(1,dt*7);
  MT.steer+=(clamp(MT.rate*.18,-.5,.5)-MT.steer)*Math.min(1,dt*9);
  MT.brake=hasRoute?(vt<MT.v-.2):MT.v<.2&&MT.brakeHold;
  // saltinho do piloto na lombada/meio-fio (mola)
  const b0=MT.base;motoApply(dt);const ddb=(MT.base-2*MT.b1+MT.b2)/Math.max(dt*dt,1e-4);MT.b2=MT.b1;MT.b1=MT.base;
  MT.rbv+=(-110*MT.rb-9*MT.rbv-clamp(ddb,-70,70)*.55)*dt;MT.rb+=MT.rbv*dt;MT.rb=clamp(MT.rb,-.1,.1);
  // fumaça + sons
  const u=MT.m.userData;MT.puffT+=dt;if(MT.eng&&MT.puffT>.11-Math.min(.06,MT.v*.005)){MT.puffT=0;const pf=u.puffs.find(p=>p.t<0);if(pf){const q=new THREE.Vector3();u.ex.getWorldPosition(q);pf.s.position.copy(q);pf.t=0;pf.vx=-Math.cos(MT.yaw)*(.3+MT.v*.05);pf.vz=Math.sin(MT.yaw)*(.3+MT.v*.05);pf.s.visible=true;}}
  for(const pf of u.puffs){if(pf.t<0)continue;pf.t+=dt;if(pf.t>.9){pf.t=-1;pf.s.visible=false;continue;}pf.s.position.x+=pf.vx*dt;pf.s.position.z+=pf.vz*dt;pf.s.position.y+=.45*dt;const k=pf.t/.9;pf.s.scale.setScalar(.1+.38*k);pf.s.material.opacity=.7*(1-k);}
  MT.logT+=dt;if(MT.logT>=.1){MT.logT=0;if(MT.eng)window.__sfxlog.push(['mspd',+simT.toFixed(2),+MT.v.toFixed(2)]);}
  if(MT.blink&&Math.floor(simT*2.6)!==MT.lastBl){MT.lastBl=Math.floor(simT*2.6);if(MT.lastBl%2===0)window.__sfxlog.push(['blink',+simT.toFixed(2),.6]);}
  MT.lidK+=(MT.lidT-MT.lidK)*Math.min(1,dt*8);
});
/* ===== QA extra (só quando qaOn): moto na calçada / moto, gente e câmera contra carros ===== */
on((dt)=>{if(!window.__qaOn||!SETS.cidade.group.visible)return;const t=+simT.toFixed(2),L=window.__qalog;
  const hitCar=(x,z,r)=>{for(const c of CITY.cars){const ln=c.ln;if(ln.off)continue;const al=ln.ax==='x'?x:z,la=ln.ax==='x'?z:x;if(Math.abs(al-c.s)<c.len/2+r&&Math.abs(la-ln.c)<.9+r)return c;}return null;};
  const hitPk=(x,z,r)=>{for(const p of(CITY.parked||[]))if(Math.abs(x-p.x)<p.len/2+r&&Math.abs(z-p.z)<.9+r)return p;return null;};
  const f2=v=>+v.toFixed(2);
  if(MT.m.visible){for(const r of CITY.sw){const d=Math.min(MT.x-r[0],r[1]-MT.x,MT.z-r[2],r[3]-MT.z);if(d>.1){L.push([t,'moto-calcada','sw',f2(d),[f2(MT.x),f2(MT.z)]]);break;}}
    const cx=Math.cos(MT.yaw),cz=-Math.sin(MT.yaw);for(const k of[-.7,0,.8]){const x=MT.x+cx*k,z=MT.z+cz*k;if(hitCar(x,z,.3)){L.push([t,'moto-carro','car',0,[f2(x),f2(z)]]);break;}if(hitPk(x,z,.3)){L.push([t,'moto-estacionado','par',0,[f2(x),f2(z)]]);break;}}}
  CHARS.forEach(c=>{if(!c.root.visible||(MT.rider&&c===DU))return;const x=c.S.x,z=c.S.z;if(hitCar(x,z,.25))L.push([t,'pessoa-carro',(c.o&&c.o.name)||'?',0,[f2(x),f2(z)]]);if(hitPk(x,z,.1))L.push([t,'pessoa-estacionado',(c.o&&c.o.name)||'?',0,[f2(x),f2(z)]]);});
  const cp=camera.position;for(const q of(CITY.solids||[]))if(cp.x>q[0]&&cp.x<q[1]&&cp.z>q[2]&&cp.z<q[3]&&cp.y<5){L.push([t,'cam-predio','solid',0,[f2(cp.x),f2(cp.z)]]);break;}
  if(cp.y<2.6){if(hitCar(cp.x,cp.z,.4))L.push([t,'cam-carro','car',0,[f2(cp.x),f2(cp.z)]]);if(hitPk(cp.x,cp.z,.4))L.push([t,'cam-estacionado','par',0,[f2(cp.x),f2(cp.z)]]);}
});
const horn=(n)=>{for(let i=0;i<(n||1);i++){window.__sfxlog.push(['horn',+(simT+i*.28).toFixed(3),1]);}};
function mount(){const C=DU;MT.rider=true;MT.eng=true;C.S.frozen=true;setAct(C,'ride9');C.S.look=null;C.S.noSep=true;look(C,'ent9');}
async function dismount(tx,tz,face){const C=DU;MT.rider=false;MT.eng=false;const x0=C.root.position.x,y0=C.root.position.y,z0=C.root.position.z;C.S.frozen=true;setAct(C,'idle');
  await anim(.38,e=>{const u=EZ(e);C.root.position.set(x0+(tx-x0)*u,y0+(CITY.gy(tx,tz)-y0)*u+Math.sin(u*Math.PI)*.25,z0+(tz-z0)*u);},x=>x);
  C.S.frozen=false;place(C,tx,tz,face);C.S.noSep=false;setAct(C,'idle');}
async function remount(){const C=DU;C.S.frozen=true;const x0=C.S.x,z0=C.S.z,y0=C.S.y;MT.m.updateMatrixWorld(true);const p=MT.m.localToWorld(new THREE.Vector3(-.14,.755,0));
  faceTo(C,p.x,p.z);await anim(.4,e=>{const u=EZ(e);C.root.position.set(x0+(p.x-x0)*u,y0+(p.y-.42-y0)*u+Math.sin(u*Math.PI)*.22,z0+(p.z-z0)*u);},x=>x);mount();}
const motoSeat=()=>{MT.m.updateMatrixWorld(true);return MT.m.localToWorld(new THREE.Vector3(-.14,.755,0));};
/* ===== helpers de cena: trânsito, céu, nuvem de destino ===== */
const traffic=o=>CITY.traffic(o);
function skyShot(cam,tgt,fov,hold){const v=[cam[0]-tgt[0],cam[1]-tgt[1],cam[2]-tgt[2]],d=Math.hypot(v[0],v[1],v[2]);return shot({at:tgt,az:Math.atan2(v[0],v[2])*180/Math.PI,el:Math.asin(v[1]/d)*180/Math.PI,d,fov:fov||46,cut:true,set:'cidade'});}
/* a nuvem escura se desloca até o novo destino */
async function stormTo(x,z,sec,alt){const S0=CITY.storm,x0=S0.x,z0=S0.z,a0=S0.alt;S0.show(true);if(!S0.on||(x0===0&&z0===0)){S0.place(x,z,alt||a0);return;}
  await anim(sec||1.2,e=>{S0.place(x0+(x-x0)*e,z0+(z-z0)*e,a0+((alt||a0)-a0)*e);},x=>x*x*(3-2*x));}
function stormPing(){window.__sfxlog.push(['rumble',+simT.toFixed(3),.8]);}
/* ===== HUD ===== */
let BAGV=70;
function hudOn(id,v){$(id).classList.toggle('on',v!==false);}
function bagSet(t,bump){BAGV=t;$('bagT').innerHTML=Math.round(t)+'<small>°C</small>';$('bagB').style.width=clamp((t-20)/55*100,6,100)+'%';$('bag').classList.toggle('cold',t<56);if(bump){const e=$('bag');e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump');}}
async function bagTo(t2,sec){const t1=BAGV;await anim(sec,e=>bagSet(t1+(t2-t1)*e),x=>x);}
let ENTN=0;
function entSet(n,bump){ENTN=n;$('entN').innerHTML=n+'<small>/3</small>';if(bump){const e=$('ent');e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump');}}
function entStars(k){[...$('entS').children].forEach((u,i)=>u.classList.toggle('f',i<k));}
function voltSet(n,bump){$('voltN').textContent=n;const e=$('volt');if(bump){e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump');}}
async function rate(k,sec){const r=$('rate');r.classList.add('on');sfx('chime',1);const us=[...r.children];for(let i=0;i<k;i++){await W(.2);us[i].classList.add('p');sfx('pop',1);}await W(sec||.8);r.classList.remove('on');us.forEach(u=>u.classList.remove('p'));}
function paperShow(on_,o){const p=$('paper');o=o||{};p.classList.toggle('on',on_);p.classList.toggle('zoom',!!o.zoom);$('pp1').style.opacity=o.l1===undefined?1:o.l1;$('pp2').style.opacity=o.l2===undefined?1:o.l2;
  $('ppt').classList.toggle('on',!!o.tiny);$('ppt').classList.toggle('big',!!o.big);$('ppa').classList.toggle('on',!!o.arrow);if(o.hlColon){$('pp2').querySelector('.pts').style.cssText='font-size:1.9em;display:inline-block;background:#ffe14d;border-radius:6px;padding:0 .15em;color:#d6402c';}else{$('pp2').querySelector('.pts').style.cssText='';}}
function night(on_){$('night').classList.toggle('on',on_);}
/* ===== embalagens (pizza / salada / sorvete) + etiquetas ===== */
const PK={};
function stickerMat(nm,col){return new THREE.MeshBasicMaterial({map:ctex(128,72,(c,Wd,Hd)=>{c.fillStyle=col;c.beginPath();if(c.roundRect)c.roundRect(2,2,Wd-4,Hd-4,14);else c.rect(2,2,Wd-4,Hd-4);c.fill();c.strokeStyle='#14101a';c.lineWidth=5;c.stroke();c.fillStyle='#fff';c.font='700 34px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineWidth=5;c.strokeStyle='#14101a';c.strokeText(nm,Wd/2,Hd/2+3);c.fillText(nm,Wd/2,Hd/2+3);}),side:THREE.DoubleSide});}
function mkSticker(nm,col){const m=new THREE.Mesh(new THREE.PlaneGeometry(.17,.095),stickerMat(nm,col));m.userData.nm=nm;scene.add(m);m.visible=false;return m;}
function mkPizzaPkg(){const g=new THREE.Group();const box=new THREE.Mesh(new THREE.BoxGeometry(.38,.05,.38),toon(0xf6e3b4));ink(box,.008);box.position.y=.025;g.add(box);
  const lid=new THREE.Group();lid.position.set(0,.05,-.19);g.add(lid);const lm=new THREE.Mesh(new THREE.BoxGeometry(.38,.025,.38),toon(0xd6402c));lm.position.set(0,.0125,.19);ink(lm,.008);lid.add(lm);
  const pz=new THREE.Group();pz.position.y=.052;const base=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,.014,24),toon(0xf0b45a));pz.add(base);const ch=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,.018,24),toon(0xffd45c));ch.position.y=.004;pz.add(ch);
  for(let i=0;i<7;i++){const a=i*2.3,rr=.03+.07*((i*37)%10)/10+.02;const pp=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,.02,10),toon(0xb8281e));pp.position.set(Math.cos(a)*rr,.012,Math.sin(a)*rr);pz.add(pp);}
  g.add(pz);g.userData.lid=lid;g.userData.food=pz;g.userData.kind='pizza';lid.rotation.x=0;g.userData.open=k=>{lid.rotation.x=-k*1.9;};g.userData.stk=new THREE.Vector3(0,.078,.0);g.scale.setScalar(1);g.visible=false;scene.add(g);return g;}
function mkSaladPkg(){const g=new THREE.Group();const bowl=new THREE.Mesh(new THREE.CylinderGeometry(.14,.1,.1,20,1,true),toon(0x2fa86a));ink(bowl,.008);bowl.position.y=.05;g.add(bowl);const bt=new THREE.Mesh(new THREE.CircleGeometry(.1,20),toon(0x2fa86a));bt.rotation.x=-Math.PI/2;bt.position.y=.003;g.add(bt);
  const lf=[0x4fc25a,0x2f9a4a,0x8fdc5a,0x38b04a];for(let i=0;i<14;i++){const a=i*2.4,rr=.02+.09*((i*53)%10)/10;const l=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),toon(lf[i%4]));l.scale.set(1.3,.5,1);l.position.set(Math.cos(a)*rr,.1+.02*((i*7)%3),Math.sin(a)*rr);l.rotation.y=a;g.add(l);}
  for(let i=0;i<3;i++){const tm=new THREE.Mesh(new THREE.SphereGeometry(.03,8,6),toon(0xe5333d));tm.position.set(-.05+i*.05,.135,.03*(i-1));g.add(tm);}
  g.userData.kind='salad';g.userData.open=k=>{};g.userData.stk=new THREE.Vector3(0,.07,.135);g.visible=false;scene.add(g);return g;}
function mkSorvetePkg(){const g=new THREE.Group();const cup=new THREE.Mesh(new THREE.CylinderGeometry(.075,.055,.1,16),toon(0x6aa8ff));ink(cup,.008);cup.position.y=.05;g.add(cup);const rim=new THREE.Mesh(new THREE.TorusGeometry(.076,.01,6,16),toon(0xffffff));rim.rotation.x=Math.PI/2;rim.position.y=.1;g.add(rim);
  const sc=[[0xff8fb3,.075,.15],[0x8a5a3a,.06,.21],[0xfff0b8,.055,.255]];sc.forEach(([c,r,y],i)=>{const s=new THREE.Mesh(new THREE.SphereGeometry(r,12,10),toon(c));s.position.set(i===1?.015:0,y-.04,i===1?-.01:0);ink(s,.007);g.add(s);});
  const sp=new THREE.Mesh(new THREE.BoxGeometry(.012,.14,.006),toon(0xffe14d));sp.position.set(.05,.19,0);sp.rotation.z=-.25;g.add(sp);
  g.userData.kind='sorvete';g.userData.open=k=>{};g.userData.stk=new THREE.Vector3(0,.05,.077);g.visible=false;scene.add(g);return g;}
PK.pizza=mkPizzaPkg();PK.salad=mkSaladPkg();PK.sorv=mkSorvetePkg();
PK.sV=mkSticker('VÂNIA','#d6402c');PK.sM=mkSticker('MARCÃO','#2f8f4a');PK.sT=mkSticker('TALES','#2f6fd6');
PK.hold=[];                                  // [{obj,C,i,o}] itens na mão
const _hp2=new THREE.Vector3();
on(()=>{for(const h of PK.hold){h.C.ARM[h.i].hand.getWorldPosition(_hp2);h.obj.position.set(_hp2.x+(h.o.ox||0),_hp2.y+(h.o.oy||0),_hp2.z+(h.o.oz||0));if(h.o.ry!==undefined)h.obj.rotation.y=h.o.ry;}});
function hold(obj,C,i,o){holdOff(obj);PK.hold.push({obj,C,i,o:o||{}});obj.visible=true;}
function holdOff(obj){const k=PK.hold.findIndex(h=>h.obj===obj);if(k>=0)PK.hold.splice(k,1);}
/* etiqueta colada num pacote (segue o pacote) */
PK.stuck=new Map();                               // sticker -> pacote
const _q=new THREE.Quaternion(),_qx=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),-Math.PI/2),_v3=new THREE.Vector3();
const visChain=o=>{for(;o;o=o.parent)if(!o.visible)return false;return true;};
on(()=>{for(const [s,p] of PK.stuck){if(!visChain(p)){s.visible=false;continue;}s.visible=true;_v3.copy(p.userData.stk);p.localToWorld(_v3);s.position.copy(_v3);p.getWorldQuaternion(_q);if(p.userData.kind==='pizza')_q.multiply(_qx);s.quaternion.copy(_q);}});
function stick(s,p){if(p)PK.stuck.set(s,p);else{PK.stuck.delete(s);}}
/* cena base: esconde tudo, zera estados */
function stageBase(o){o=o||{};hideAll();useSet('cidade');
  [DU,MA,TA,VA,PZ].forEach(c=>{c.S.frozen=false;c.S.look=null;c.S.mood=null;c.S.noSep=false;c.S.carry=null;c.S.speed=1;setAct(c,'idle');c.root.visible=false;});
  PK.hold.length=0;[PK.pizza,PK.salad,PK.sorv].forEach(p=>p.visible=false);PK.stuck.clear();[PK.sV,PK.sM,PK.sT].forEach(s=>s.visible=false);
  MT.route=null;MT.rider=false;MT.m.visible=false;MT.lidT=0;MT.lidK=0;MT.blink=0;MT.eng=true;
  CITY.storm.show(false);CITY.honk=false;
  look(DU,'ent9');paperShow(false);$('rate').classList.remove('on');[ 'bag','ent','volt'].forEach(i=>hudOn(i,false));$('rew').classList.remove('on');$('gps').classList.remove('on');endCard(false);
}
async function rewind(n,label,sec){const r=$('rew');r.classList.add('on');sfx('rewind',1);chapter(n,label,sec);await W(sec);r.classList.remove('on');}
/* geometria da cidade (referências) */
const R1=-40,R2=-80;

/* embalagens: do baú para a mão, de mão em mão */
function pkgIn(){const bi=MT.m.userData.bagItems;[[PK.pizza,-.02,.0,0,.85],[PK.salad,.17,.0,-.1,.8],[PK.sorv,.15,.0,.12,.85]].forEach(([p,x,y,z,sc])=>{holdOff(p);if(p.parent)p.parent.remove(p);bi.add(p);p.position.set(x,y,z);p.scale.setScalar(sc);p.rotation.set(0,0,0);p.visible=true;});}
async function takeOut(p,C,i,sec){const wp=new THREE.Vector3();p.getWorldPosition(wp);if(p.parent)p.parent.remove(p);scene.add(p);p.scale.setScalar(1);p.position.copy(wp);p.rotation.set(0,0,0);p.visible=true;const hp=new THREE.Vector3();
  sfx('pop',.7);await anim(sec||.4,e=>{C.ARM[i].hand.getWorldPosition(hp);p.position.set(wp.x+(hp.x-wp.x)*e,wp.y+(hp.y-wp.y)*e+Math.sin(e*Math.PI)*.25,wp.z+(hp.z-wp.z)*e);},x=>x);hold(p,C,i,{oy:.02});}
async function giveTo(p,from,to,sec){holdOff(p);const a=new THREE.Vector3(),b=new THREE.Vector3();p.getWorldPosition(a);sfx('pop',.6);
  await anim(sec||.5,e=>{to.ARM[1].hand.getWorldPosition(b);p.position.set(a.x+(b.x-a.x)*e,a.y+(b.y-a.y)*e+Math.sin(e*Math.PI)*.18,a.z+(b.z-a.z)*e);},x=>x);hold(p,to,1,{oy:.02});}
const T=(a,b)=>TRIM?b:a;
