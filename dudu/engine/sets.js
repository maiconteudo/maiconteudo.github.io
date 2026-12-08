/* ===== CENÁRIOS ===== */
const SETS={};window.CURSET=null;
const LM=c=>new THREE.MeshLambertMaterial({color:c});
function bxm(w,h,d,c,x,y,z,ry){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),(typeof c==='object')?c:LM(c));m.position.set(x,y,z);if(ry)m.rotation.y=ry;m.castShadow=m.receiveShadow=true;G.add(m);return m}
function cym(rt,rb,h,c,x,y,z,seg){const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg||16),(typeof c==='object')?c:LM(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;G.add(m);return m}
function spm(r,c,x,y,z,sx,sy,sz){const m=new THREE.Mesh(new THREE.SphereGeometry(r,16,12),(typeof c==='object')?c:LM(c));m.position.set(x,y,z);m.scale.set(sx||1,sy||1,sz||1);m.castShadow=true;G.add(m);return m}
function pln(w,h,mat,x,y,z,rx,ry,rz){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);m.receiveShadow=true;G.add(m);return m}
function limb3(a,b,r,mat){const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,1,8),mat);placeLimb(m,a,b);m.castShadow=true;return m}
function instLoaves(n,fn,cols){const g=new THREE.SphereGeometry(1,12,8),im=new THREE.InstancedMesh(g,new THREE.MeshLambertMaterial({color:0xffffff}),n),mt=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),c=new THREE.Color();
  for(let i=0;i<n;i++){const o=fn(i);e.set(0,o.ry||0,o.rz||0);q.setFromEuler(e);mt.compose(new THREE.Vector3(o.x,o.y,o.z),q,new THREE.Vector3(o.sx,o.sy,o.sz));im.setMatrixAt(i,mt);c.set(cols[i%cols.length]);im.setColorAt(i,c);}
  im.castShadow=true;G.add(im);return im;}
function labelTex(w,h,fn){return ctex(w,h,fn)}
function mkSet(name,cfg){const g=new THREE.Group();g.visible=false;scene.add(g);G=g;cfg.build(g);cfg.group=g;cfg.name=name;SETS[name]=cfg;return cfg;}
function useSet(name){const S=SETS[name];for(const k in SETS)SETS[k].group.visible=(k===name);window.CURSET=S;
  sky.visible=sun.visible=!!S.sky;clouds.forEach(c=>c.visible=!!S.sky);scene.background=S.bg!==undefined?new THREE.Color(S.bg):null;
  scene.fog.color.set(S.fog[0]);scene.fog.near=S.fog[1];scene.fog.far=S.fog[2];
  hemi.color.set(S.hemi[0]);hemi.groundColor.set(S.hemi[1]);hemi.intensity=S.hemi[2];dl.color.set(S.sunC);dl.intensity=S.sunI;rimL.color.set(S.rim[0]);rimL.intensity=S.rim[1];fillL.color.set(S.fill[0]);fillL.intensity=S.fill[1];
  if(S.skyc){sky.material.uniforms.top.value.set(S.skyc[0]);sky.material.uniforms.mid.value.set(S.skyc[1]);sky.material.uniforms.hor.value.set(S.skyc[2]);}
  if(window.PART)PART.setStyle(S.part);}
/* ---------- RUA / PRAÇA ---------- */
const drawBikeWin=(x,sx,sy,sw,sh,PX)=>{const g=x.createLinearGradient(0,sy,0,sy+sh);g.addColorStop(0,'#eef7ff');g.addColorStop(1,'#bfe0f5');x.fillStyle=g;x.fillRect(sx,sy,sw,sh);
  x.fillStyle='#d8c19a';x.fillRect(sx,sy+sh*.86,sw,sh*.14);
  [['#e5533d',.17],['#2f8f5b',.43],['#3d7fd6',.69]].forEach(b=>{const cx=sx+sw*b[1],cy=sy+sh*.68,R=.26*PX;x.strokeStyle=b[0];x.lineWidth=5;x.beginPath();x.arc(cx-R*1.2,cy,R,0,TAU);x.stroke();x.beginPath();x.arc(cx+R*1.2,cy,R,0,TAU);x.stroke();
    x.beginPath();x.moveTo(cx-R*1.2,cy);x.lineTo(cx-R*.2,cy-R*1.05);x.lineTo(cx+R*.8,cy-R*1.05);x.lineTo(cx+R*1.2,cy);x.moveTo(cx-R*.2,cy-R*1.05);x.lineTo(cx+R*.1,cy);x.lineTo(cx-R*1.2,cy);x.moveTo(cx+R*.8,cy-R*1.05);x.lineTo(cx+R*.7,cy-R*1.5);x.stroke();});
  x.save();x.translate(sx+sw*.5,sy+sh*.2);x.fillStyle='#e5533d';x.strokeStyle='#1a0f1f';x.lineWidth=5;x.beginPath();x.roundRect?x.roundRect(-sw*.28,-sh*.12,sw*.56,sh*.24,12):x.rect(-sw*.28,-sh*.12,sw*.56,sh*.24);x.fill();x.stroke();x.fillStyle='#fff';x.font=`700 ${Math.round(.42*PX)}px Fredoka,Arial Black,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText('BIKES DE VERDADE',0,2);x.restore();};
const drawPizzaWin=(x,sx,sy,sw,sh,PX)=>{const g=x.createLinearGradient(0,sy,0,sy+sh);g.addColorStop(0,'#fff0c0');g.addColorStop(1,'#ff9a52');x.fillStyle=g;x.fillRect(sx,sy,sw,sh);
  const cx=sx+sw*.5,cy=sy+sh*.52,R=Math.min(sw,sh)*.36;x.fillStyle='#f0b45a';x.beginPath();x.arc(cx,cy,R,0,TAU);x.fill();x.fillStyle='#d6402c';x.beginPath();x.arc(cx,cy,R*.86,0,TAU);x.fill();x.fillStyle='#ffd45c';x.beginPath();x.arc(cx,cy,R*.78,0,TAU);x.fill();
  x.fillStyle='#b8281e';for(let i=0;i<9;i++){const a=i*2.4,rr=R*(.2+.45*((i*37)%10)/10);x.beginPath();x.arc(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr,R*.11,0,TAU);x.fill();}
  x.fillStyle='#1a0f1f';x.font=`700 ${Math.round(.4*PX)}px Fredoka,Arial Black,sans-serif`;x.textAlign='center';x.fillText('ENTREGA EM 10 MIN',sx+sw*.5,sy+sh*.13);};
const drawFruitWin=(x,sx,sy,sw,sh,PX)=>{const g=x.createLinearGradient(0,sy,0,sy+sh);g.addColorStop(0,'#f6ffe0');g.addColorStop(1,'#bfe27a');x.fillStyle=g;x.fillRect(sx,sy,sw,sh);
  const cols=['#e5533d','#f2b92b','#7cc25a','#ff9d4d'];for(let j=0;j<3;j++)for(let i=0;i<9;i++){x.fillStyle=cols[(i+j)%4];x.beginPath();x.arc(sx+30+i*(sw-60)/8,sy+sh*(.3+j*.25),15,0,TAU);x.fill();x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=2;x.stroke();}};
function buildGoldBike(){const g=new THREE.Group(),m=matGold,dk=new THREE.MeshStandardMaterial({color:0x2a2530,roughness:.5}),wh=[];
  const tire=new THREE.TorusGeometry(.34,.035,10,32),rim=new THREE.TorusGeometry(.3,.014,6,32);
  for(const x of[-.48,.48]){const w=new THREE.Group();w.position.set(x,.38,0);const t=new THREE.Mesh(tire,dk);const r=new THREE.Mesh(rim,m);w.add(t,r);
    for(let i=0;i<8;i++){const sp=new THREE.Mesh(new THREE.CylinderGeometry(.004,.004,.6,4),m);sp.rotation.z=i*Math.PI/8;w.add(sp);}
    const hub=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.1,10),m);hub.rotation.x=Math.PI/2;w.add(hub);g.add(w);wh.push(w);}
  const P=(x,y)=>new THREE.Vector3(0,y,x);
  const pts={rear:new THREE.Vector3(-.48,.38,0),front:new THREE.Vector3(.48,.38,0),bb:new THREE.Vector3(-.05,.34,0),seat:new THREE.Vector3(-.3,.82,0),head:new THREE.Vector3(.36,.82,0),top1:new THREE.Vector3(-.3,.78,0),top2:new THREE.Vector3(.34,.78,0)};
  [[pts.rear,pts.bb],[pts.bb,pts.seat],[pts.rear,pts.seat],[pts.seat,pts.head],[pts.bb,pts.head],[pts.head,pts.front]].forEach(a=>g.add(limb3(a[0],a[1],.02,m)));
  g.add(limb3(new THREE.Vector3(-.3,.82,0),new THREE.Vector3(-.32,.92,0),.014,m));
  const sd=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),dk);sd.scale.set(1.8,.5,1);sd.position.set(-.33,.95,0);g.add(sd);
  g.add(limb3(new THREE.Vector3(.36,.82,0),new THREE.Vector3(.4,.98,0),.015,m));
  const hb=new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,.5,8),m);hb.rotation.x=Math.PI/2;hb.position.set(.4,.99,0);g.add(hb);
  for(const s of[-1,1]){const gr=new THREE.Mesh(new THREE.CylinderGeometry(.022,.022,.12,8),dk);gr.rotation.x=Math.PI/2;gr.position.set(.4,.99,s*.27);g.add(gr);}
  const ch=new THREE.Mesh(new THREE.TorusGeometry(.09,.012,6,18),m);ch.position.set(-.05,.34,.03);g.add(ch);
  g.userData.wheels=wh;g.traverse(o=>{if(o.isMesh)o.castShadow=true;});return g;}
function boardTex(l1,l2){return ctex(256,320,(c,W,H)=>{c.fillStyle='#2b2f3a';c.fillRect(0,0,W,H);c.strokeStyle='#a4673a';c.lineWidth=16;c.strokeRect(8,8,W-16,H-16);c.textAlign='center';c.fillStyle='#fff4e0';c.font='700 34px Fredoka,Arial Black,sans-serif';c.fillText(l1,W/2,84);c.fillStyle='#ffe14d';c.font='700 74px Fredoka,Arial Black,sans-serif';c.fillText(l2,W/2,190);c.fillStyle='#e5533d';c.font='700 30px Fredoka,Arial Black,sans-serif';c.fillText('★ OFERTA ★',W/2,262);});}
mkSet('rua',{sky:true,bg:undefined,fog:[0xffd7b0,22,95],hemi:[0xcfe6ff,0xf2b27c,.62],sunC:0xffd7a0,sunI:.95,rim:[0xbfdcff,.3],fill:[0xffe6c8,.4],sunOff:[10,9,6],part:{c:0xfff0c0,s:.08,kind:'dust'},
 groundY:()=>0,
 build(g){
  cobbleTex.repeat.set(20,18);
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(110,100),new THREE.MeshLambertMaterial({map:cobbleTex}));ground.rotation.x=-Math.PI/2;ground.position.set(0,0,-12);ground.receiveShadow=true;ground.renderOrder=-10;g.add(ground);
  const bz=-14.5;
  building({x:-16.6,z:bz,bw:5,d:5,h:7,color:'#a9d4f2',trim:'#fff4e0',cols:2,rows:2,ground:'shop',shut:'#3d7fd6',sign:{text:'BIKE SHOP',bg:'#3d7fd6',fg:'#fff0b0'},seed:24,doorX:.3,draw:drawBikeWin});
  building({x:-11.4,z:bz,bw:5.6,d:5,h:8.8,color:'#c9a0dc',trim:'#fff4e0',cols:2,rows:3,ground:'door',shut:'#6fb7e8',seed:21});
  building({x:-5.3,z:bz,bw:7.4,d:5,h:6.6,color:'#f6d56f',trim:'#c8553a',cols:3,rows:1,ground:'shop',shut:'#2e6fb7',sign:{text:'PADARIA',bg:'#2f8f5b',fg:'#fff0b0'},seed:3,doorX:.5,chim:2.2});
  building({x:.9,z:bz,bw:5,d:5,h:8.6,color:'#8fc9c0',trim:'#f4efe6',cols:3,rows:3,ground:'door',shut:'#e5533d',seed:8});
  building({x:6.5,z:bz,bw:6.4,d:5,h:7.4,color:'#e9a08c',trim:'#fff4e0',cols:3,rows:2,ground:'shop',shut:'#2f8f5b',sign:{text:'FRUTAS',bg:'#e5533d',fg:'#fff0b0'},seed:12,doorX:.3,draw:drawFruitWin});
  building({x:12.6,z:bz,bw:5.6,d:5,h:7.8,color:'#f2c9a0',trim:'#fff4e0',cols:2,rows:2,ground:'shop',shut:'#c8352d',sign:{text:'PIZZARIA DO ZÉ',bg:'#c8352d',fg:'#ffe14d'},seed:15,doorX:.7,draw:drawPizzaWin});
  building({x:17.6,z:bz,bw:5,d:5,h:7.4,color:'#e8c3c0',trim:'#fff4e0',cols:2,rows:2,ground:'door',shut:'#2f8f5b',seed:27});
  [['#d8b8dc',-24],['#bcd0ec',-14],['#f2c9a0',-4],['#c7e0d4',6],['#e8b7b0',16],['#c4c2ee',26]].forEach((f,i)=>building({x:f[1],z:-34,bw:9,d:6,h:12+(i%3)*4,color:f[0],trim:'#fff4e0',cols:3,rows:4+(i%2),ground:'door',shut:null,seed:40+i,roof:'#b5654a'}));
  building({x:-18,z:-3,bw:3,d:12,h:8.2,color:'#f6d9a0',trim:'#c8553a',cols:3,rows:3,ground:'door',shut:'#2f8f5b',seed:31,face:'x'});
  building({x:18,z:-3,bw:3,d:12,h:8.6,color:'#b6d8ee',trim:'#e5533d',cols:3,rows:3,ground:'door',shut:'#f2b92b',seed:33,face:'-x'});
  const walk=new THREE.Mesh(new THREE.BoxGeometry(70,.18,2.4),new THREE.MeshLambertMaterial({map:walkTex}));walk.position.set(0,.09,-10.7+0);walk.receiveShadow=true;g.add(walk);walkTex.repeat.set(12,1);
  awning(-5.3,3.5,-12.05,6.3,['#e5533d','#fff4e0']);awning(6.5,3.5,-12.05,5.3,['#2f8f5b','#fff4e0']);awning(-16.6,3.5,-12.05,4.4,['#3d7fd6','#fff4e0']);awning(12.6,3.5,-12.05,4.6,['#c8352d','#fff4e0']);
  [[6.6,-7.2,1.05],[-9.6,-7.0,1.0],[16.4,-8.4,1.2],[-14.6,-8.6,1.1],[2.4,-8.6,1.0],[-20,-5,1.1],[20,-5,1.1]].forEach(t=>tree(t[0],t[1],t[2]));
  lamp(-1.6,-5.4);lamp(5.6,-5.6);lamp(-7.6,-5.2);lamp(12,-5.4);
  bench(4.4,-3.0,-.15);bench(-5.6,-3.2,.2);bench(-2.0,-8.5,0);
  barrel(-9,-8);barrel(-8.2,-7.6);crate(7.2,-8.4,'#e5533d',.1);crate(8.0,-8.3,'#f2b92b',-.1);
  pot(-7.6,-10.2,1.3);pot(-3.0,-10.2,1.3);pot(2.2,-10.2,1.2);pot(8.9,-10.2,1.2);
  bunting(-4,7.2,7.4,1.1,-16,16);bunting(-8,8.4,8.0,1.2,-18,18);bunting(1.5,6.8,6.8,.9,-14,14);
  bush(-6.8,3.2,1.5);bush(6.6,3.2,1.4);bush(15,3,1.3);bush(-15,3,1.3);
  // vitrine: bike dourada no pódio
  const pod=new THREE.Group();pod.position.set(-13.4,0,-8.2);g.add(pod);SETS_RUA_POD=pod;
  const pb=new THREE.Mesh(new THREE.CylinderGeometry(1.05,1.15,.28,36),new THREE.MeshLambertMaterial({color:0xf4efe6}));pb.position.y=.14;pb.receiveShadow=pb.castShadow=true;pod.add(pb);
  const pt=new THREE.Mesh(new THREE.CylinderGeometry(.95,1.05,.07,36),new THREE.MeshLambertMaterial({color:0xd6334a}));pt.position.y=.31;pod.add(pt);
  const bike=buildGoldBike();bike.position.y=.34;bike.scale.setScalar(1.15);pod.add(bike);window.GOLDBIKE=bike;window.BIKEPOD=pod;
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(1.0,1.25),new THREE.MeshLambertMaterial({map:boardTex('BIKE DOURADA','R$ 500'),side:THREE.DoubleSide}));sg.position.set(-11.9,.9,-7.4);sg.rotation.y=-.5;sg.castShadow=true;g.add(sg);
  for(const s of[-1,1]){const lg=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.7,6),LM(0x5a3a2a));lg.position.set(-11.9+s*.35*Math.cos(-.5),.35,-7.4-s*.35*Math.sin(-.5));g.add(lg);}
  // rampa
  const rp=new THREE.Mesh(new THREE.BoxGeometry(2.8,.12,1.9),LM(0xb5803f));rp.position.set(10.1,.5,-1.0);rp.rotation.z=.42;rp.castShadow=rp.receiveShadow=true;g.add(rp);
  const rs=new THREE.Mesh(new THREE.BoxGeometry(.12,1.0,1.9),LM(0x8a5a2a));rs.position.set(11.35,.5,-1.0);g.add(rs);
  const rb=new THREE.Mesh(new THREE.BoxGeometry(2.6,.06,.2),LM(0xffd24d));rb.position.set(10.1,.58,-.15);rb.rotation.z=.42;g.add(rb);
  // pedestal (estátua viva)
  const ped=new THREE.Group();ped.position.set(0,0,-3.4);g.add(ped);window.PED=ped;ped.visible=false;
  const p1=new THREE.Mesh(new THREE.CylinderGeometry(1.0,1.15,.22,32),LM(0xe9e4da));p1.position.y=.11;p1.castShadow=p1.receiveShadow=true;ped.add(p1);
  const p2=new THREE.Mesh(new THREE.CylinderGeometry(.82,.9,.5,32),LM(0xf7f3ea));p2.position.y=.47;p2.castShadow=p2.receiveShadow=true;ped.add(p2);
  const p3=new THREE.Mesh(new THREE.CylinderGeometry(.9,.9,.08,32),LM(0xd9b13a));p3.position.y=.76;ped.add(p3);
  const hat=new THREE.Group();hat.position.set(0,0,-1.9);hat.visible=false;g.add(hat);window.TIPHAT=hat;hat.position.set(0,0,-1.7);
  const hb=new THREE.Mesh(new THREE.CylinderGeometry(.34,.28,.2,22,1,true),new THREE.MeshLambertMaterial({color:0x2a2530,side:THREE.DoubleSide}));hb.position.y=.1;hb.castShadow=true;hat.add(hb);
  const hr=new THREE.Mesh(new THREE.CylinderGeometry(.28,.28,.02,22),LM(0x14101a));hr.position.y=.02;hat.add(hr);
  const sgn=new THREE.Mesh(new THREE.PlaneGeometry(.8,.45),new THREE.MeshLambertMaterial({map:ctex(256,144,(c,W,H)=>{c.fillStyle='#fff4e0';c.fillRect(0,0,W,H);c.strokeStyle='#14101a';c.lineWidth=8;c.strokeRect(4,4,W-8,H-8);c.fillStyle='#14101a';c.font='700 46px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.fillText('ESTÁTUA',W/2,62);c.fillText('VIVA!',W/2,112);}),side:THREE.DoubleSide}));sgn.position.set(0,.3,-.45);sgn.rotation.x=-.18;hat.add(sgn);
 },
 tick(t,dt){TREES.forEach((tr,i)=>{tr.rotation.z=.012*Math.sin(t*1.2+i);tr.rotation.x=.008*Math.sin(t*.9+i*2);});BUNTS.forEach((b,bi)=>b.children.forEach(m=>{if(m.userData.ph!==undefined)m.rotation.z=.18*Math.sin(t*2+m.userData.ph+bi);}));
  LAMPG.forEach((l,i)=>{const s=2.6*(1+.04*Math.sin(t*3+i));l.scale.set(s,s,1);});
  if(window.BIKEPOD&&!window.BIKEPOD.userData.free)window.BIKEPOD.children[2].rotation.y=t*.5;}
});
var SETS_RUA_POD=null;
/* ---------- PADARIA (interior) ---------- */
mkSet('padaria',{sky:false,bg:0x3a2418,fog:[0x3a2418,30,70],hemi:[0xfff0d8,0x8a5a3a,.85],sunC:0xffe2b0,sunI:.95,rim:[0xffb870,.35],fill:[0xffe6c8,.35],sunOff:[6,9,8],part:{c:0xffffff,s:.075,kind:'flour'},
 groundY:()=>0,
 build(g){
  const chk=ctex(256,256,(c,W,H)=>{for(let j=0;j<8;j++)for(let i=0;i<8;i++){c.fillStyle=(i+j)%2?'#f5e8cf':'#c8553a';c.fillRect(i*32,j*32,32,32);}c.fillStyle='rgba(0,0,0,.05)';for(let i=0;i<120;i++)c.fillRect(Math.random()*W,Math.random()*H,10,2);},[8,5]);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(16,10),new THREE.MeshLambertMaterial({map:chk}));fl.rotation.x=-Math.PI/2;fl.position.set(0,0,-.5);fl.receiveShadow=true;g.add(fl);
  const wall=ctex(256,256,(c,W,H)=>{c.fillStyle='#fbe9c0';c.fillRect(0,0,W,H);c.fillStyle='#f3d99a';for(let i=0;i<8;i++)c.fillRect(i*32,0,16,H);c.fillStyle='rgba(120,70,20,.05)';for(let i=0;i<150;i++)c.fillRect(Math.random()*W,Math.random()*H,12,3);},[5,2]);
  bxm(8.6,4.6,.3,new THREE.MeshLambertMaterial({map:wall}),-2.7,2.3,-4.05);bxm(2.6,4.6,.3,new THREE.MeshLambertMaterial({map:wall}),5.7,2.3,-4.05);
  bxm(1.6,2.3,.3,new THREE.MeshLambertMaterial({map:wall}),3.5,3.45,-4.05);
  bxm(.3,4.6,9,new THREE.MeshLambertMaterial({map:wall}),-7.4,2.3,.4);bxm(.3,4.6,9,new THREE.MeshLambertMaterial({map:wall}),7.2,2.3,.4);
  bxm(14.6,1.15,.34,0xc8553a,0,.58,-4.03);bxm(14.6,.1,.36,0xf4e0b0,0,1.17,-4.02);
  // porta ao fundo (aberta para a rua clara)
  const out=new THREE.Mesh(new THREE.PlaneGeometry(1.7,2.3),new THREE.MeshBasicMaterial({color:0xfff3c8}));out.position.set(3.5,1.15,-4.5);g.add(out);
  const door=new THREE.Group();door.position.set(2.65,0,-3.98);g.add(door);window.PADDOOR=door;
  const dp=new THREE.Mesh(new THREE.BoxGeometry(1.7,2.3,.1),LM(0x2f8f5b));dp.position.set(.85,1.15,0);dp.castShadow=true;door.add(dp);
  const dw=new THREE.Mesh(new THREE.BoxGeometry(.9,.8,.12),new THREE.MeshLambertMaterial({color:0xcfeaff}));dw.position.set(.85,1.5,.01);door.add(dw);
  bxm(.12,2.4,.4,0x6a3a1c,2.64,1.2,-4.0);bxm(.12,2.4,.4,0x6a3a1c,4.36,1.2,-4.0);bxm(1.8,.12,.4,0x6a3a1c,3.5,2.35,-4.0);
  // prateleiras e pães
  for(const y of[1.55,2.45,3.35]){bxm(7.6,.1,.55,0x8a4d22,-2.7,y,-3.7);bxm(7.6,.2,.04,0x6a3a1c,-2.7,y-.12,-3.45);}
  const cols=['#d38a40','#b9692c','#e0a35a','#c47a35'];
  instLoaves(60,i=>({x:-6.2+(i%20)*.38,y:[1.7,2.6,3.5][Math.floor(i/20)],z:-3.7,sx:.15,sy:.09,sz:.11,ry:0,rz:(i%3-1)*.05}),cols);
  // balcão com vitrine
  bxm(3.6,1.1,1.1,0xc8553a,-4.3,.55,-1.4);bxm(3.8,.1,1.3,0xf4e0b0,-4.3,1.15,-1.4);
  const glass=new THREE.Mesh(new THREE.BoxGeometry(3.0,.55,.9),new THREE.MeshLambertMaterial({color:0xcfeaff,transparent:true,opacity:.28}));glass.position.set(-4.3,1.5,-1.4);g.add(glass);
  instLoaves(24,i=>({x:-5.4+(i%12)*.2,y:1.3+(i>11?.25:0),z:-1.4,sx:.1,sy:.07,sz:.1}),cols);
  bxm(.5,.4,.4,0x2a2530,-5.4,1.4,-1.7);bxm(.4,.3,.05,0x7be36a,-5.4,1.5,-1.5);
  // forno
  bxm(2.0,2.4,1.3,0x9a4a32,-6.1,1.2,-3.1);bxm(1.2,1.0,.3,0x14101a,-6.1,.95,-2.48);
  const fire=new THREE.Mesh(new THREE.PlaneGeometry(1.0,.8),new THREE.MeshBasicMaterial({color:0xff8a2a}));fire.position.set(-6.1,.95,-2.31);g.add(fire);window.FIRE=fire;
  const fg=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex([[0,'rgba(255,170,70,.9)'],[.4,'rgba(255,120,30,.4)'],[1,'rgba(255,80,10,0)']]),transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));fg.scale.set(3.6,3.0,1);fg.position.set(-6.1,1.0,-2.1);g.add(fg);window.FIREG=fg;
  cym(.2,.24,1.6,0x555060,-6.1,3.2,-3.1,10);
  // mesa de trabalho
  bxm(3.4,.12,1.6,0xb5803f,.2,.95,-1.6);for(const sx of[-1,1])for(const sz of[-1,1])bxm(.14,.95,.14,0x8a5a2a,.2+sx*1.55,.47,-1.6+sz*.65);
  const fly=new THREE.Mesh(new THREE.CircleGeometry(.5,24),new THREE.MeshLambertMaterial({color:0xffffff}));fly.rotation.x=-Math.PI/2;fly.position.set(.2,1.015,-1.6);g.add(fly);
  cym(.28,.22,.3,0xe9d6b0,-.9,1.17,-1.9,18);
  const jar=new THREE.Mesh(new THREE.CylinderGeometry(.22,.22,.5,18),[new THREE.MeshLambertMaterial({map:ctex(256,128,(c,W,H)=>{c.fillStyle='#fff7e0';c.fillRect(0,0,W,H);c.fillStyle='#e5533d';c.fillRect(0,0,W,22);c.fillRect(0,H-22,W,22);c.fillStyle='#14101a';c.font='700 44px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.fillText('FERMENTO',W/2,76);})}),LM(0xfff7e0),LM(0xfff7e0)]);jar.position.set(1.4,1.26,-1.9);jar.castShadow=true;g.add(jar);window.JAR=jar;
  const lid=new THREE.Mesh(new THREE.CylinderGeometry(.24,.24,.06,18),LM(0xe5533d));lid.position.set(1.4,1.54,-1.9);g.add(lid);
  // sacos de farinha
  for(let i=0;i<4;i++){const sk=new THREE.Mesh(new THREE.BoxGeometry(.7,.5,.4),new THREE.MeshLambertMaterial({map:ctex(128,96,(c,W,H)=>{c.fillStyle='#f4ead2';c.fillRect(0,0,W,H);c.fillStyle='#3d7fd6';c.fillRect(0,28,W,30);c.fillStyle='#fff';c.font='700 24px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.fillText('FARINHA',W/2,52);})}));sk.position.set(5.2+(i%2)*.1,.25+Math.floor(i/2)*.5,-3.3+(i%2)*.1);sk.rotation.y=(i%2)*.15;sk.castShadow=true;g.add(sk);}
  // lustres e relógio
  for(const x of[-3,0,3]){cym(.012,.012,1.2,0x2a2530,x,4.0,-1.2,4);const ls=new THREE.Mesh(new THREE.SphereGeometry(.26,16,10,0,TAU,0,Math.PI*.6),new THREE.MeshBasicMaterial({color:0xffd27a,side:THREE.DoubleSide}));ls.position.set(x,3.4,-1.2);g.add(ls);
    const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex([[0,'rgba(255,225,150,.8)'],[.4,'rgba(255,200,110,.3)'],[1,'rgba(255,190,100,0)']]),transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));gl.scale.set(3,3,1);gl.position.set(x,3.3,-1.0);g.add(gl);}
  const ck=new THREE.Mesh(new THREE.CircleGeometry(.4,28),new THREE.MeshLambertMaterial({map:ctex(128,128,(c,W,H)=>{c.fillStyle='#fff';c.fillRect(0,0,W,H);c.strokeStyle='#14101a';c.lineWidth=7;c.beginPath();c.arc(64,64,58,0,TAU);c.stroke();c.lineWidth=6;c.beginPath();c.moveTo(64,64);c.lineTo(64,24);c.moveTo(64,64);c.lineTo(94,74);c.stroke();})}));ck.position.set(.8,4.0,-3.88);g.add(ck);
  const bd=new THREE.Mesh(new THREE.PlaneGeometry(1.8,1.1),new THREE.MeshLambertMaterial({map:ctex(360,220,(c,W,H)=>{c.fillStyle='#2b3a2f';c.fillRect(0,0,W,H);c.strokeStyle='#a4673a';c.lineWidth=14;c.strokeRect(7,7,W-14,H-14);c.fillStyle='#fff4e0';c.font='700 46px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.fillText('PÃO QUENTE',W/2,92);c.fillStyle='#ffe14d';c.font='700 36px Fredoka,Arial Black,sans-serif';c.fillText('TODO DIA ★',W/2,150);})}));bd.position.set(-3.8,3.95,-3.88);bd.visible=false;g.add(bd);
 },
 tick(t,dt){if(window.FIREG){const s=3.4+.25*Math.sin(t*9)+.15*Math.sin(t*14);window.FIREG.scale.set(s,s*.85,1);}}
});
/* ---------- PARQUE ---------- */
mkSet('parque',{sky:true,fog:[0xcfe9ff,28,120],hemi:[0xdff0ff,0x7ab05a,.78],sunC:0xfff1d0,sunI:1.05,rim:[0xcfe6ff,.28],fill:[0xfff0d8,.35],sunOff:[9,10,6],part:{c:0xc8ff9a,s:.09,kind:'leaf'},
 groundY:()=>0,
 build(g){
  const gt=ctex(512,512,(c,W,H)=>{c.fillStyle='#69bd57';c.fillRect(0,0,W,H);const r=rnd(3);for(let i=0;i<900;i++){c.fillStyle=r()<.5?'rgba(255,255,255,.06)':'rgba(30,90,30,.08)';c.beginPath();c.ellipse(r()*W,r()*H,6+r()*18,3+r()*8,r()*3,0,TAU);c.fill();}},[14,12]);
  const gr=new THREE.Mesh(new THREE.PlaneGeometry(160,140),new THREE.MeshLambertMaterial({map:gt}));gr.rotation.x=-Math.PI/2;gr.position.set(0,0,-20);gr.receiveShadow=true;g.add(gr);
  const sand=new THREE.MeshLambertMaterial({color:0xefd9a8});
  const p1=new THREE.Mesh(new THREE.PlaneGeometry(3.2,60),sand);p1.rotation.x=-Math.PI/2;p1.position.set(0,.02,-14);g.add(p1);
  const p2=new THREE.Mesh(new THREE.PlaneGeometry(60,2.8),sand);p2.rotation.x=-Math.PI/2;p2.position.set(0,.021,-1.5);g.add(p2);
  const pond=new THREE.Mesh(new THREE.CircleGeometry(3.6,44),new THREE.MeshLambertMaterial({color:0x5fb7e8}));pond.rotation.x=-Math.PI/2;pond.position.set(-7.5,.03,-8);g.add(pond);
  const pr=new THREE.Mesh(new THREE.RingGeometry(3.5,3.9,44),LM(0xb6a98a));pr.rotation.x=-Math.PI/2;pr.position.set(-7.5,.035,-8);g.add(pr);
  [[-8.6,-7.3],[-6.4,-8.7]].forEach((d,i)=>{const dk=new THREE.Group();dk.position.set(d[0],.1,d[1]);const b=new THREE.Mesh(new THREE.SphereGeometry(.2,12,8),LM(0xffffff));b.scale.set(1,.7,1.3);dk.add(b);const hd=new THREE.Mesh(new THREE.SphereGeometry(.1,10,8),LM(0xffffff));hd.position.set(0,.18,.2);dk.add(hd);const bk=new THREE.Mesh(new THREE.ConeGeometry(.04,.1,6),LM(0xff9a2a));bk.rotation.x=Math.PI/2;bk.position.set(0,.17,.32);dk.add(bk);g.add(dk);});
  [[-14,-4,1.2],[-12,-14,1.4],[-3,-16,1.3],[8,-15,1.5],[14,-9,1.2],[16,-3,1.1],[-17,-9,1.3],[3,-22,1.6],[-9,-22,1.5],[12,-21,1.4],[-20,-16,1.4],[19,-14,1.3]].forEach(t=>tree(t[0],t[1],t[2]));
  const big=tree(5.5,-6.5,1.9);
  const br=new THREE.Mesh(new THREE.CylinderGeometry(.09,.13,2.6,8),LM(0x7a4a2a));br.rotation.z=Math.PI/2+.12;br.position.set(4.2,4.3,-6.5);br.castShadow=true;g.add(br);window.BRANCH=br;
  bush(-2.6,-4.4,1.2);bush(2.8,-3.6,1.0);bush(-10,-3.5,1.3);bush(10.5,-3,1.2);bush(0,-12,1.5);
  // cerca
  const fm=instLoaves(1,i=>({x:0,y:-9,z:0,sx:.01,sy:.01,sz:.01}),['#ffffff']);
  const post=new THREE.BoxGeometry(.12,.9,.06),fim=new THREE.InstancedMesh(post,LM(0xfff4e0),70),mt=new THREE.Matrix4();for(let i=0;i<70;i++){mt.makeTranslation(-24+i*.7,.45,-13);fim.setMatrixAt(i,mt);}fim.castShadow=true;g.add(fim);
  bxm(50,.08,.06,0xfff4e0,0,.7,-13.02);bxm(50,.08,.06,0xfff4e0,0,.3,-13.02);
  // flores
  const fg=new THREE.SphereGeometry(.07,6,5),fl=new THREE.InstancedMesh(fg,new THREE.MeshLambertMaterial({color:0xffffff}),90),cc=new THREE.Color(),rr=rnd(9);
  for(let i=0;i<90;i++){const cx=[-5,9,-12][i%3],cz=[-1.4,-8,-10][i%3];mt.makeTranslation(cx+(rr()-.5)*4,.09,cz+(rr()-.5)*3);fl.setMatrixAt(i,mt);cc.set(['#ff7aa0','#ffe14d','#fff','#c58bff'][i%4]);fl.setColorAt(i,cc);}g.add(fl);
  // piquenique
  const bl=new THREE.Mesh(new THREE.PlaneGeometry(2.6,1.8),new THREE.MeshLambertMaterial({map:ctex(128,128,(c,W,H)=>{for(let j=0;j<8;j++)for(let i=0;i<8;i++){c.fillStyle=(i+j)%2?'#fff':'#e5533d';c.fillRect(i*16,j*16,16,16);}},[1,1])}));bl.rotation.x=-Math.PI/2;bl.position.set(8.2,.03,3.0);bl.rotation.z=.2;g.add(bl);
  const bk=new THREE.Mesh(new THREE.CylinderGeometry(.32,.26,.3,14),LM(0xb5803f));bk.position.set(8.2,.18,3.0);g.add(bk);
  bench(-3.4,-3.4,.1);lamp(3.4,-3.8);lamp(-6,-1.1);
  // esquilo
  const sq=new THREE.Group();sq.position.set(6.4,0,-5.4);sq.visible=false;g.add(sq);window.SQUIRREL=sq;
  const sb=new THREE.Mesh(new THREE.SphereGeometry(.17,12,10),LM(0xb5703a));sb.scale.set(1,.9,1.3);sb.position.y=.2;sq.add(sb);
  const sh=new THREE.Mesh(new THREE.SphereGeometry(.12,12,10),LM(0xb5703a));sh.position.set(0,.34,.17);sq.add(sh);
  for(const s of[-1,1]){const e=new THREE.Mesh(new THREE.SphereGeometry(.03,6,6),LM(0x14101a));e.position.set(s*.06,.37,.27);sq.add(e);const ea=new THREE.Mesh(new THREE.ConeGeometry(.035,.07,6),LM(0xb5703a));ea.position.set(s*.07,.46,.15);sq.add(ea);}
  const tl=new THREE.Mesh(new THREE.SphereGeometry(.17,12,10),LM(0x9a5a2c));tl.scale.set(.6,1.5,.6);tl.position.set(0,.4,-.22);tl.rotation.x=-.5;sq.add(tl);window.SQTAIL=tl;
 },
 tick(t,dt){TREES.forEach((tr,i)=>{tr.rotation.z=.014*Math.sin(t*1.3+i);tr.rotation.x=.01*Math.sin(t*1+i*2);});if(window.SQTAIL)window.SQTAIL.rotation.z=.4*Math.sin(t*6);}
});
/* ---------- ESCADARIA ---------- */
const STAIR={x0:-3.3,run:.55,rise:.3,n:12};
function stairY(x){if(x<=STAIR.x0)return STAIR.n*STAIR.rise;if(x>=STAIR.x0+STAIR.n*STAIR.run)return 0;const i=Math.floor((x-STAIR.x0)/STAIR.run);return STAIR.n*STAIR.rise-(i+1)*STAIR.rise;}
mkSet('escada',{sky:false,bg:0x2b2036,fog:[0x2b2036,26,60],hemi:[0xfff0e0,0x6a5a7a,.9],sunC:0xffe6c0,sunI:.95,rim:[0xaad0ff,.35],fill:[0xffe6d0,.4],sunOff:[4,9,9],part:{c:0xfff3c8,s:.07,kind:'dust'},
 groundY:stairY,
 build(g){
  const wp=ctex(256,256,(c,W,H)=>{c.fillStyle='#3b8f96';c.fillRect(0,0,W,H);c.fillStyle='#4fa6ac';for(let i=0;i<8;i++)c.fillRect(i*32,0,16,H);c.fillStyle='rgba(255,255,255,.08)';for(let j=0;j<8;j++)for(let i=0;i<8;i++){c.beginPath();c.arc(i*32+16,j*32+16,4,0,TAU);c.fill();}},[6,3]);
  const wm=new THREE.MeshLambertMaterial({map:wp});
  bxm(24,8.4,.4,wm,0,4.2,-1.6);bxm(.4,8.4,5,wm,-11.6,4.2,.7);
  bxm(24,1.3,.44,0x6a3a1c,0,.65,-1.55);bxm(24,.1,.46,0xe9d6b0,0,1.3,-1.5);
  // piso do patamar (alto) e térreo
  const flm=LM(0xd8c4a0);bxm(8.8,3.6,5,flm,-7.7,1.8,.7);bxm(10,.2,5,flm,8.3,-.1,.7);
  // degraus
  for(let i=0;i<STAIR.n;i++){const top=STAIR.n*STAIR.rise-(i+1)*STAIR.rise;bxm(STAIR.run,Math.max(.06,top),5,i%2?0xe9d6b0:0xdcc8a2,STAIR.x0+STAIR.run*(i+.5),top/2,.7);bxm(STAIR.run*.98,.03,5,0x9b2a2a,STAIR.x0+STAIR.run*(i+.5),top+.012,.7).scale.z=.5;}
  // corrimão
  const rm=LM(0x5a3a2a),ra=new THREE.Vector3(STAIR.x0,STAIR.n*STAIR.rise+.9,3.1),rb=new THREE.Vector3(STAIR.x0+STAIR.run*STAIR.n,.9,3.1);g.add(limb3(ra,rb,.045,rm));
  for(let i=0;i<=STAIR.n;i+=2){const x=STAIR.x0+STAIR.run*i,y=STAIR.n*STAIR.rise-i*STAIR.rise;g.add(limb3(new THREE.Vector3(x,y,3.1),new THREE.Vector3(x,y+.9,3.1),.025,rm));}
  for(const x of[-9.6,-3.3]){g.add(limb3(new THREE.Vector3(x,3.6,3.1),new THREE.Vector3(x,4.5,3.1),.03,rm));}
  g.add(limb3(new THREE.Vector3(-9.6,4.5,3.1),new THREE.Vector3(STAIR.x0,4.5,3.1),.045,rm));
  g.add(limb3(new THREE.Vector3(STAIR.x0+STAIR.run*STAIR.n,.9,3.1),new THREE.Vector3(9.5,.9,3.1),.045,rm));g.add(limb3(new THREE.Vector3(9.5,0,3.1),new THREE.Vector3(9.5,.9,3.1),.03,rm));
  // quadros, placa, planta, luz
  [[-7.8,5.4,'#e5533d'],[-5.4,5.5,'#f2b92b'],[1.6,3.7,'#2f8f5b'],[4.4,3.9,'#6fb7e8'],[-.6,4.8,'#c58bff']].forEach((q,i)=>{bxm(1.1,.8,.06,0x5a3a2a,q[0],q[1],-1.37);bxm(.95,.65,.07,q[2],q[0],q[1],-1.34);});
  bxm(1.4,.5,.05,0xffffff,-9.8,6.0,-1.36);
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(1.2,.4),new THREE.MeshBasicMaterial({map:ctex(256,86,(c,W,H)=>{c.fillStyle='#14101a';c.fillRect(0,0,W,H);c.fillStyle='#ffe14d';c.font='700 46px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.fillText('3º ANDAR',W/2,58);})}));sg.position.set(-9.8,6.0,-1.32);g.add(sg);
  bxm(.6,.5,.6,0xc8553a,-10.6,3.85,-.6);spm(.5,0x4fae62,-10.6,4.5,-.6,1,1.2,1);
  // saída para a rua (arco luminoso)
  bxm(.5,5.2,.6,0x6a3a1c,9.9,2.6,-1.55);bxm(.5,5.2,.6,0x6a3a1c,13.2,2.6,-1.55);bxm(3.8,.5,.6,0x6a3a1c,11.55,5.2,-1.55);
  const outp=new THREE.Mesh(new THREE.PlaneGeometry(3,5),new THREE.MeshBasicMaterial({color:0xfff8dc}));outp.position.set(11.55,2.5,-1.78);g.add(outp);
  const og=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex([[0,'rgba(255,248,210,.9)'],[.5,'rgba(255,230,160,.35)'],[1,'rgba(255,220,140,0)']]),transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));og.scale.set(8,9,1);og.position.set(11.55,2.5,-1.2);g.add(og);
  bxm(14,.2,5,flm,12,-.1,.7);
  for(const x of[-9,0,9]){const l=new THREE.Mesh(new THREE.SphereGeometry(.28,14,10),new THREE.MeshBasicMaterial({color:0xffe7a8}));l.position.set(x,6.9,-1.2);g.add(l);const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex([[0,'rgba(255,225,150,.8)'],[.4,'rgba(255,200,110,.3)'],[1,'rgba(255,190,100,0)']]),transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));gl.scale.set(4,4,1);gl.position.set(x,6.8,-1.0);g.add(gl);}
 },
 tick(t,dt){}
});
