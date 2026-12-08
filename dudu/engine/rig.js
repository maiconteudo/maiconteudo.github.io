/* ===== RIG: fábrica de personagens (boneco branco com contorno, cabeça grande) ===== */
const K=1/295;
const PV=(a,l,side)=>new THREE.Vector3(Math.sin(a*D)*(1-side)*l,-Math.cos(a*D)*l,Math.sin(a*D)*side*l);
const PU=(a,l,side)=>new THREE.Vector3(Math.sin(a*D)*(1-side)*l,Math.cos(a*D)*l,Math.sin(a*D)*side*l);
const UPV=new THREE.Vector3(0,1,0);
function placeLimb(m,a,b){const v=new THREE.Vector3().subVectors(b,a),len=Math.max(.0001,v.length());m.position.copy(a).addScaledVector(v,.5);m.scale.set(1,len,1);m.quaternion.setFromUnitVectors(UPV,v.normalize());}
const DEF={legW:0,lean:0,hipx:0,lift:0,sx:1,sy:1,rot:0,side:0,uL:-26,fL:-10,uR:26,fR:10,tL:-12,sL:-5,tR:12,sR:5,twist:0,fpL:0,fpR:0,htilt:0,lookX:0,lookY:0,eo:1,lid:.14,ba:4,by:-2,open:0,blush:.55,ps:1};
const KS={legW:[200,20],lean:[170,17],hipx:[220,22],lift:[300,24],sx:[320,21],sy:[320,21],rot:[140,15],side:[90,15],
  uL:[200,17],fL:[200,16],uR:[200,17],fR:[200,16],tL:[230,19],sL:[230,19],tR:[230,19],sR:[230,19],
  htilt:[170,14],twist:[200,18],fpL:[260,22],fpR:[260,22],lookX:[120,16],lookY:[120,16],eo:[280,22],lid:[220,21],ba:[240,19],by:[240,19],open:[420,29],blush:[60,12],ps:[200,20]};
const UP_VEC=new THREE.Vector3(0,1,0);
const _v1=new THREE.Vector3(),_q1=new THREE.Quaternion();
function wrapA(a){while(a>Math.PI)a-=TAU;while(a<-Math.PI)a+=TAU;return a}
const spiralTex=ctex(128,128,(c,W,H)=>{c.fillStyle='#fbf7ee';c.fillRect(0,0,W,H);c.strokeStyle='#17131c';c.lineWidth=7;c.lineCap='round';c.beginPath();for(let a=0;a<TAU*2.6;a+=.15){const r=3+a*3.9;c.lineTo(W/2+Math.cos(a)*r,H/2+Math.sin(a)*r);}c.stroke();});
const starTex=ctex(64,64,(c)=>{c.translate(32,32);c.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=i%2?11:27;c.lineTo(Math.cos(a)*r,Math.sin(a)*r);}c.closePath();c.fillStyle='#ffe14d';c.fill();c.lineWidth=4;c.strokeStyle='#e5a60f';c.stroke();});
const dropTex=ctex(64,64,(c)=>{c.fillStyle='#9fdcf5';c.beginPath();c.moveTo(32,6);c.quadraticCurveTo(54,34,44,48);c.quadraticCurveTo(32,60,20,48);c.quadraticCurveTo(10,34,32,6);c.fill();c.fillStyle='rgba(255,255,255,.8)';c.beginPath();c.ellipse(26,40,3,6,0,0,TAU);c.fill();});
const matSilver=new THREE.MeshStandardMaterial({color:0xb9c2d0,metalness:.85,roughness:.2,emissive:0x1d222c,envMap:envTex,envMapIntensity:1.1});
const matGold=new THREE.MeshStandardMaterial({color:0xe8b630,metalness:.8,roughness:.25,emissive:0x3a2a05,envMap:envTex,envMapIntensity:1.1});
const mDark=new THREE.MeshStandardMaterial({color:0x4a1520,roughness:.5}),mTongueM=new THREE.MeshStandardMaterial({color:0xe8626c,roughness:.5}),mTeethM=new THREE.MeshStandardMaterial({color:0xffffff,roughness:.25});
const matIrisG=new THREE.MeshBasicMaterial({color:0x2ec954});

function makeChar(o0){
  const o=Object.assign({name:'x',skin:0xffffff,top:0xffffff,pants:null,shoe:0xffffff,sole:0x2a2530,scale:1,build:1,torsoX:.58,shoulder:.112,limb:1,
    torsoStyle:'shirt',hair:null,hat:null,glasses:null,must:null,chain:false,apron:null,blush:.55,cheek:0xff7f9a,sleeves:null,pupil:1},o0);
  const C={name:o.name,o,hairS:[],lumps:[],dyn:[]};
  const mSkin=toon(o.skin),mTop=toon(o.top),mPants=toon(o.pants!==null?o.pants:o.skin),mShoe=toon(o.shoe),mSole=toon(o.sole),mSleeve=toon(o.sleeves!==null?o.sleeves:o.skin);
  C.mats={skin:mSkin,top:mTop,pants:mPants,shoe:mShoe,sleeve:mSleeve};
  const root=new THREE.Group(),yawG=new THREE.Group(),pel=new THREE.Group();root.add(yawG);yawG.add(pel);
  C.root=root;C.yawG=yawG;C.pel=pel;
  const lr=o.limb;
  const cyl=(r,m,k)=>{const q=mesh(new THREE.CylinderGeometry(r*lr,r*lr,1,14),m);ink(q,.026,true);pel.add(q);return q};
  const ball=(r,m)=>{const q=mesh(sph(r*lr,18,12),m);ink(q,.026);pel.add(q);return q};
  C.LEG=[];C.ARM=[];
  for(let i=0;i<2;i++){
    const L={thigh:cyl(.054,mPants),shin:cyl(.05,mPants),knee:ball(.053,mPants),hip:ball(.054,mPants),shoe:new THREE.Group()};
    const sb=mesh(sph(1,20,14),mShoe);sb.scale.set(.1,.068,.18);sb.position.set(0,0,.06);
    const so=mesh(sph(1,20,8),mSole);so.scale.set(.104,.03,.19);so.position.set(0,-.055,.062);
    const tc=mesh(sph(1,14,10),mShoe);tc.scale.set(.09,.05,.09);tc.position.set(0,-.004,.13);
    ink(sb,.014);ink(tc,.014);L.shoe.add(sb,so,tc);pel.add(L.shoe);C.LEG.push(L);
    const A={up:cyl(.05,mSleeve),fo:cyl(.046,mSkin),elb:ball(.049,mSkin),sh:ball(.056,mSleeve),hand:new THREE.Group()};
    const h1=mesh(sph(.066,20,14),mSkin),h2=mesh(sph(.032,12,8),mSkin);ink(h1,.018);ink(h2,.015);h2.position.set(i?-.06:.06,-.005,.035);A.hand.add(h1,h2);pel.add(A.hand);C.ARM.push(A);
  }
  // tronco
  const prof=(o.torsoStyle==='dress'
    ?[[0,0],[.21,.004],[.2,.06],[.16,.2],[.17,.38],[.15,.46],[.09,.505],[0,.51]]
    :o.torsoStyle==='belly'
    ?[[0,0],[.15,.004],[.19,.06],[.2,.2],[.19,.36],[.15,.46],[.09,.505],[0,.51]]
    :[[0,0],[.135,.004],[.155,.05],[.158,.2],[.172,.38],[.15,.46],[.09,.505],[0,.51]]).map(p=>new THREE.Vector2(p[0],p[1]));
  const profPts=new THREE.SplineCurve(prof).getPoints(36);
  const torso=mesh(new THREE.LatheGeometry(profPts,32),mTop);torso.scale.set(o.torsoX,1,o.torsoX*.9);ink(torso,.02);pel.add(torso);C.torso=torso;
  const neck=cyl(.05,mSkin);C.neck=neck;
  // avental
  if(o.apron){const ap=mesh(new THREE.BoxGeometry(.2,.3,.03),toon(o.apron));ap.position.set(0,.2,.158);ink(ap,.012);torso.add(ap);const pk=mesh(new THREE.BoxGeometry(.11,.07,.032),toon(shade('#'+('000000'+new THREE.Color(o.apron).getHexString()).slice(-6),-.15)));pk.position.set(0,.16,.17);torso.add(pk);C.apronM=ap;}
  // cabeça
  const head=new THREE.Group();pel.add(head);head.rotation.order='YXZ';C.headK=o.headK||1;head.scale.setScalar(1.42*C.headK);C.head=head;
  const skull=mesh(sph(1,40,28),mSkin);skull.scale.set(.30,.28,.29);ink(skull,.02);head.add(skull);
  C.eyes=[];
  for(const sx of[-1,1]){
    const eg=new THREE.Group();eg.position.set(sx*.122,-.005,.237);head.add(eg);
    const sc=mesh(sph(1,28,20),matWhite,false);sc.scale.set(.098,.12,.062);ink(sc,.011);eg.add(sc);
    const ig=new THREE.Group();ig.position.z=.05;eg.add(ig);
    const pu=mesh(sph(1,18,12),matBlack,false);pu.scale.set(.047,.06,.016);pu.position.z=.012;ig.add(pu);
    const hi=mesh(sph(.013,8,6),matHi,false);hi.position.set(-.018,.024,.03);ig.add(hi);
    const hi2=mesh(sph(.007,8,6),matHi,false);hi2.position.set(.022,-.026,.024);ig.add(hi2);
    const sp=new THREE.Mesh(new THREE.CircleGeometry(.085,28),new THREE.MeshBasicMaterial({map:spiralTex}));sp.scale.set(1,1.1,1);sp.position.z=.063;sp.visible=false;eg.add(sp);
    const arc=mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-.075,-.03,0),new THREE.Vector3(0,.07,0),new THREE.Vector3(.075,-.03,0)]),16,.014,8),matLine,false);arc.position.z=.052;arc.visible=false;eg.add(arc);
    const brow=mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-.075,-.006,0),new THREE.Vector3(0,.014,0),new THREE.Vector3(.075,-.006,0)]),12,.0125,6),o.browMat||matLine,false);head.add(brow);
    C.eyes.push({eg,ig,pu,sp,arc,sx,sc,brow});
  }
  C.cheeks=[];for(const sx of[-1,1]){const ck=mesh(sph(1,12,8),new THREE.MeshBasicMaterial({color:o.cheek,transparent:true,opacity:.3,depthWrite:false}),false);ck.scale.set(.05,.032,.012);ck.position.set(sx*.2,-.1,.205);ck.rotation.y=sx*.7;head.add(ck);C.cheeks.push(ck);}
  const mouthG=new THREE.Group();mouthG.position.set(0,-.125,.258);head.add(mouthG);C.mouthG=mouthG;
  const mFull=mesh(sph(1,22,14),mDark,false),mHalf=mesh(new THREE.SphereGeometry(1,22,10,0,TAU,Math.PI/2,Math.PI/2),mDark,false),mTongue=mesh(sph(1,12,8),mTongueM,false),mTeeth=mesh(sph(1,22,8),mTeethM,false);
  mouthG.add(mFull,mHalf,mTongue,mTeeth);
  function lineTube(f){const pts=[];for(let i=0;i<=16;i++){const x=-.085+.17*i/16;pts.push(new THREE.Vector3(x,f(x),-x*x*3));}return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),24,.012,6),matLine,false);}
  const mSmile=lineTube(x=>.05*Math.pow(x/.085,2)-.02),mSmirk=lineTube(x=>-.012+.055*(x+.085)/.17-.012*Math.pow(x/.085,2)),mWorry=lineTube(x=>-.05*Math.pow(x/.085,2)+.02);
  mouthG.add(mSmile,mSmirk,mWorry);
  C.vv={o:0,w:.5,te:0};
  C.setMouth=function(type,open,vv){
    mFull.visible=mHalf.visible=mTongue.visible=mTeeth.visible=false;mSmile.visible=mSmirk.visible=mWorry.visible=false;
    if(type==='talk'&&vv){const q=vv.o,w=vv.w;
      const hw=.024+.050*w+.014*q;                      // meia-largura: redondo(u/o) estreito, i/e largo
      const hh=.006+.100*q*(1-.30*(w-.5));             // altura: a bem aberto, i/e mais achatado
      mFull.visible=true;mFull.scale.set(hw,hh,.03);mFull.position.y=-.004-.012*q;
      if(vv.te>.3&&q>.05){mTeeth.visible=true;mTeeth.scale.set(hw*.82,.011+.006*q,.03);mTeeth.position.set(0,-.004-.012*q+hh*.72,.004);}
      if(q>.5){mTongue.visible=true;mTongue.scale.set(hw*.6,.014,.02);mTongue.position.set(0,-.012*q-hh*.55,.012);}}
    else if(type==='open'){const q=Math.max(open,.85);mFull.visible=true;mFull.scale.set(.036+.026*q,.012+.07*q,.03);mFull.position.y=-.01*q;
      if(q>.4){mTongue.visible=true;mTongue.scale.set(.026,.016,.02);mTongue.position.set(0,-.045*q-.005,.012);}}
    else if(type==='grin'||type==='big'){const b=type==='big';mHalf.visible=true;mHalf.scale.set(b?.1:.088,b?.1:.07,.038);mHalf.position.y=.03;mTeeth.visible=true;mTeeth.scale.set(b?.092:.08,.021,.03);mTeeth.position.set(0,.026,.004);mTongue.visible=true;mTongue.scale.set(.032,.018,.02);mTongue.position.set(0,-(b?.058:.04),.01);}
    else if(type==='grit'){mTeeth.visible=true;mTeeth.scale.set(.088,.034,.032);mTeeth.position.set(0,0,.004);mHalf.visible=true;mHalf.scale.set(.09,.014,.03);mHalf.position.y=-.026;}
    else if(type==='smirk')mSmirk.visible=true;else if(type==='worried')mWorry.visible=true;else mSmile.visible=true;};
  C.sweatS=new THREE.Sprite(new THREE.SpriteMaterial({map:dropTex,transparent:true,depthWrite:false}));C.sweatS.scale.set(.12,.12,1);C.sweatS.visible=false;head.add(C.sweatS);
  C.starS=[];for(let i=0;i<3;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:starTex,transparent:true,depthWrite:false}));s.scale.set(.14,.14,1);s.visible=false;head.add(s);C.starS.push(s);}
  // colar de prata
  if(o.chain){const chainG=new THREE.Group();pel.add(chainG);C.chainG=chainG;
    const N=22,R=.118,linkG=new THREE.TorusGeometry(.034,.0135,10,18);
    for(let i=0;i<N;i++){const th=(i/N)*TAU,a=((th+Math.PI)%TAU)-Math.PI,dip=.19*Math.exp(-Math.pow(a/.95,2));
      const l=new THREE.Mesh(linkG,matSilver);l.castShadow=false;l.position.set(Math.sin(a)*R,-dip,Math.cos(a)*R+.03*Math.exp(-Math.pow(a/.9,2)));l.scale.set(1,1.45,1);ink(l,.0075);l.rotation.set(0,a+(i%2?Math.PI/2:0),0);chainG.add(l);}
    const pen=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.016,28),matSilver);pen.rotation.x=Math.PI/2;pen.position.set(0,-.25,.135);ink(pen,.01);chainG.add(pen);
    const penR=new THREE.Mesh(new THREE.TorusGeometry(.06,.01,8,28),matSilver);penR.position.set(0,-.25,.135);chainG.add(penR);}
  // blob de sombra
  C.blob=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.6),new THREE.MeshBasicMaterial({map:glowTex([[0,'rgba(40,16,40,.6)'],[.6,'rgba(40,16,40,.28)'],[1,'rgba(40,16,40,0)']]),transparent:true,depthWrite:false,fog:false}));C.blob.rotation.x=-Math.PI/2;C.blob.renderOrder=3;root.add(C.blob);C.blob.position.y=.03;
  // acessórios do rosto
  C.faceG=new THREE.Group();head.add(C.faceG);
  if(o.glasses){const gm=toon(o.glasses===true?0x2a2530:o.glasses);for(const sx of[-1,1]){const r=mesh(new THREE.TorusGeometry(.098,.016,10,28),gm,false);r.position.set(sx*.122,.0,.292);r.scale.set(1,1.18,1);C.faceG.add(r);}
    const br=mesh(new THREE.CylinderGeometry(.01,.01,.05,6),gm,false);br.rotation.z=Math.PI/2;br.position.set(0,.01,.3);C.faceG.add(br);}
  if(o.must){const mm=toon(o.must);C.mustG=new THREE.Group();C.mustG.position.set(0,-.068,.282);for(const sx of[-1,1]){const m=mesh(sph(1,16,10),mm,false);m.scale.set(.075,.03,.03);m.position.set(sx*.058,0,0);m.rotation.z=-sx*.35;ink(m,.01);C.mustG.add(m);}C.faceG.add(C.mustG);}
  // cabelo/chapéu
  C.hairG=new THREE.Group();head.add(C.hairG);C.hatG=new THREE.Group();head.add(C.hatG);
  C.setLook=function(spec){spec=spec||{};
    if(spec.top!==undefined)mTop.color.set(spec.top);if(spec.pants!==undefined)mPants.color.set(spec.pants);if(spec.shoe!==undefined)mShoe.color.set(spec.shoe);if(spec.sleeves!==undefined)mSleeve.color.set(spec.sleeves);
    if(spec.apron!==undefined&&C.apronM){C.apronM.visible=!!spec.apron;C.apronM.children.forEach(c=>{});if(spec.apron)C.apronM.material.color.set(spec.apron);}
    if(spec.hair!==undefined||spec.hat!==undefined){
      while(C.hairG.children.length)C.hairG.remove(C.hairG.children[0]);while(C.hatG.children.length)C.hatG.remove(C.hatG.children[0]);
      C.hairS.length=0;C.lumps.length=0;C.toupee=null;
      if(spec.hair!==undefined)C.hairSpec=spec.hair;if(spec.hat!==undefined)C.hatSpec=spec.hat;
      if(C.hairSpec)buildHair(C,C.hairSpec);if(C.hatSpec)buildHat(C,C.hatSpec);}
  };
  // estado
  C.P={};C.SPR={};for(const k in DEF){C.SPR[k]=new Sp(DEF[k],...(KS[k]||[160,16]));C.P[k]=DEF[k];}
  C.hd=new Sp(0,60,11);C.gz=[new Sp(0,9,6),new Sp(0,9,6)];
  C.S={act:'idle',tau:0,phase:0,x:0,z:0,y:0,vx:0,vz:0,mouth:'smile',sweat:false,stars:false,eyeMode:'open',happy:false,blink:0,nextBlink:1.5+Math.random(),blinkT:-1,
    talk:false,env:null,envT0:0,envV:0,envPrev:0,walkTarget:null,onDone:null,speed:1,mood:'ok',f1:false,f2:false,f3:false,look:'cam',lookW:1,carry:null,hold:null,gy:0,frozen:false};
  C.prevHead=new THREE.Vector3();C.hv=new THREE.Vector3();C.hvInit=false;
  C.setLook({hair:o.hair,hat:o.hat});
  root.scale.setScalar(o.scale);root.visible=false;scene.add(root);
  C.ink=true;
  root.traverse(q=>{if(q.isMesh)q.castShadow=q.material!==matBlack&&q.material!==matInk;});
  return C;
}
/* ---------- cabelos com física de seguimento ---------- */
function lockChain(C,parent,s){ // s:{pos,rot,segs,len,r0,r1,mat,ball,k,c,gx,gz}
  const g0=new THREE.Group();g0.position.set(...s.pos);g0.rotation.set(...s.rot);parent.add(g0);
  let par=g0;const segs=[];const h=s.len/s.segs;
  for(let i=0;i<s.segs;i++){
    const g=new THREE.Group();g.position.y=i?h:0;par.add(g);
    const r=lerp(s.r0,s.r1,i/Math.max(1,s.segs-1));
    const cy=mesh(new THREE.CylinderGeometry(r*.92,r,h*1.04,10),s.mat);cy.position.y=h/2;ink(cy,.011,true);g.add(cy);
    const bl=mesh(sph(r*1.02,12,8),s.mat);bl.position.y=h;ink(bl,.011);g.add(bl);
    segs.push({g,sx:new Sp(0,s.k||55,s.c||3.6),sz:new Sp(0,s.k||55,s.c||3.6),w:1+i*(s.fall||.5)});
    par=g;}
  if(s.ball){const b=mesh(sph(s.ball,14,10),s.mat);b.position.y=h;ink(b,.012);par.add(b);}
  C.hairS.push({segs,gx:s.gx||.1,gz:s.gz||.1,off:s.off||0});
  return g0;}
function lump(C,parent,pos,k,c,gain){const g=new THREE.Group();g.position.set(...pos);parent.add(g);const L={g,sx:new Sp(0,k||70,c||4.5),sz:new Sp(0,k||70,c||4.5),sy:new Sp(1,k*1.4||90,c||4),gain:gain||1};C.lumps.push(L);return g;}
function hairCap(C,mat,th,back){const g=C.hairG;
  const cap=mesh(new THREE.SphereGeometry(1,36,18,0,TAU,0,th),mat,false);cap.scale.set(.312,.294,.307);ink(cap,.012);g.add(cap);
  if(back){const bk=mesh(new THREE.SphereGeometry(1,36,16,Math.PI*.9,Math.PI*1.2,0,back),mat,false);bk.scale.set(.316,.298,.311);ink(bk,.012);g.add(bk);}
  return cap;}
function buildHair(C,sp){const g=C.hairG,col=sp.color!==undefined?sp.color:0x1b1522,mat=toon(col);const st=sp.style;
  if(st==='tuft'){hairCap(C,mat,.82,1.2);
    [[-.07,.285,.07,-.4],[0,.3,.04,0],[.075,.285,.07,.45],[-.03,.29,-.05,-.15]].forEach((p,i)=>lockChain(C,g,{pos:[p[0],p[1],p[2]],rot:[.25,0,p[3]],segs:3,len:.17+(i%2)*.05,r0:.036,r1:.014,mat,k:60,c:3.6,gx:.09,gz:.09}));}
  else if(st==='pompadour'){hairCap(C,mat,.85,1.25);const l=lump(C,g,[0,.27,.2],62,4.2,1.4);
    const a=mesh(sph(1,20,14),mat);a.scale.set(.2,.1,.17);a.position.set(0,.06,.03);a.rotation.x=-.5;ink(a,.012);l.add(a);const b=mesh(sph(1,20,14),mat);b.scale.set(.14,.09,.14);b.position.set(.02,.12,-.05);ink(b,.012);l.add(b);}
  else if(st==='mohawk'){hairCap(C,mat,.35,0);
    for(let i=0;i<7;i++){const z=.19-i*.065,y=.26-Math.abs(i-1.2)*.012;lockChain(C,g,{pos:[0,y,z],rot:[-.12*(i-2),0,0],segs:2,len:.2-i*.008,r0:.05,r1:.022,mat,k:75+i*5,c:4,gx:.12,gz:.1,fall:.7});}}
  else if(st==='afro'){const l=lump(C,g,[0,.12,-.03],55,3.8,1.2);const r=rnd(11);
    for(let i=0;i<16;i++){const th=.15+r()*1.6,ph=r()*TAU,R=.31+r()*.04;const b=mesh(sph(.12+r()*.05,14,10),mat);b.position.set(Math.sin(th)*Math.cos(ph)*R,Math.cos(th)*R*.95,Math.sin(th)*Math.sin(ph)*R-.02);if(b.position.z>.12&&b.position.y<.15){b.position.z=.12;}ink(b,.012);l.add(b);}
    const core=mesh(sph(.34,16,12),mat);core.position.set(0,.02,-.04);ink(core,.012);l.add(core);}
  else if(st==='bun'){hairCap(C,mat,.85,1.25);const l=lump(C,g,[0,.33,-.08],70,4.6,1.2);const b=mesh(sph(.14,16,12),mat);b.position.y=.06;ink(b,.012);l.add(b);const t=mesh(new THREE.TorusGeometry(.12,.02,8,18),toon(sp.tie||0xff5d7a),false);t.rotation.x=Math.PI/2;t.position.y=-.02;l.add(t);}
  else if(st==='pigtails'){hairCap(C,mat,.85,1.1);for(const s of[-1,1]){lockChain(C,g,{pos:[s*.27,.1,-.02],rot:[0,0,s*-1.15],segs:4,len:.4,r0:.05,r1:.034,mat,ball:.052,k:42,c:2.8,gx:.16,gz:.16,fall:.55});const t=mesh(sph(.04,10,8),toon(sp.tie||0xff5d7a),false);t.position.set(s*.28,.1,-.02);g.add(t);}}
  else if(st==='ponytail'){hairCap(C,mat,.85,1.3);lockChain(C,g,{pos:[0,.17,-.26],rot:[-2.3,0,0],segs:4,len:.46,r0:.058,r1:.03,mat,ball:.04,k:40,c:2.6,gx:.2,gz:.2,fall:.6});}
  else if(st==='short'){hairCap(C,mat,.80,1.12);
    const q=mesh(sph(1,22,14),mat);q.scale.set(.15,.06,.11);q.position.set(.02,.262,.13);q.rotation.x=-.45;q.rotation.z=-.15;ink(q,.011);g.add(q);}
  else if(st==='flat'){hairCap(C,mat,.85,1.25);const b=mesh(new THREE.BoxGeometry(.4,.1,.38),mat);b.position.set(0,.285,-.01);ink(b,.012);g.add(b);}
  else if(st==='sides'){const bk=mesh(new THREE.SphereGeometry(1,36,16,Math.PI*.95,Math.PI*1.1,.5,.9),mat,false);bk.scale.set(.316,.298,.311);ink(bk,.012);g.add(bk);
    for(const s of[-1,1]){const m=mesh(sph(.06,10,8),mat);m.scale.set(1,1.4,1);m.position.set(s*.285,.02,-.02);ink(m,.01);g.add(m);}}
  if(sp.shades){// óculos chique (Juliet) empurrado na testa, sobre o cabelo
    const fr=toon(sp.shades.frame!==undefined?sp.shades.frame:0x9c6f1c),ln=toon(sp.shades.lens!==undefined?sp.shades.lens:0x241410);
    const sg=new THREE.Group();sg.position.set(0,.205,.246);sg.rotation.x=-.58;g.add(sg);C.shadesG=sg;
    for(const s of[-1,1]){
      const lens=mesh(sph(1,22,12),ln,false);lens.scale.set(.112,.082,.016);lens.position.set(s*.125,0,0);ink(lens,.008);sg.add(lens);
      const rim=mesh(new THREE.TorusGeometry(1,.13,8,28),fr,false);rim.scale.set(.112,.082,.05);rim.position.set(s*.125,0,.006);sg.add(rim);
      const gl=mesh(sph(1,10,6),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.55}),false);gl.scale.set(.028,.011,.004);gl.position.set(s*.125-.035,.035,.02);gl.rotation.z=.5;sg.add(gl);
      const tp=mesh(new THREE.CylinderGeometry(.007,.007,.14,6),fr,false);tp.rotation.x=Math.PI/2;tp.position.set(s*.24,0,-.07);sg.add(tp);}
    const br=mesh(new THREE.CylinderGeometry(.009,.009,.05,6),fr,false);br.rotation.z=Math.PI/2;br.position.set(0,.012,0);sg.add(br);}
  if(sp.toupee){const tg=new THREE.Group();tg.position.set(0,.2,.03);C.hairG.add(tg);C.toupee=tg;const tm=toon(sp.toupee);
    const cap=mesh(new THREE.SphereGeometry(1,28,12,0,TAU,0,.7),tm,false);cap.scale.set(.31,.27,.3);cap.position.y=.0;ink(cap,.012);tg.add(cap);
    const cu=lump(C,tg,[0,.12,.1],80,5,1.1);const bb=mesh(sph(.1,12,8),tm);bb.scale.set(1.4,.7,1);bb.position.set(.04,.06,.02);ink(bb,.011);cu.add(bb);}
}
function buildHat(C,sp){const g=C.hatG,col=sp.color!==undefined?sp.color:0xffffff,mat=toon(col);const t=sp.type;
  if(t==='chef'){const b=mesh(new THREE.CylinderGeometry(.27,.29,.14,24),mat);b.position.y=.23;ink(b,.014);g.add(b);
    const l=lump(C,g,[0,.3,0],50,3.4,.9);for(let i=0;i<7;i++){const a=i/7*TAU,p=mesh(sph(.12,12,10),mat);p.position.set(Math.cos(a)*.15,.14+(i%2)*.03,Math.sin(a)*.15);ink(p,.012);l.add(p);}const c=mesh(sph(.16,14,10),mat);c.position.y=.2;ink(c,.012);l.add(c);}
  else if(t==='helmet'){const d=mesh(new THREE.SphereGeometry(1,32,16,0,TAU,0,Math.PI*.46),mat);d.scale.set(.335,.31,.33);d.position.y=.05;ink(d,.016);g.add(d);
    const st2=mesh(new THREE.BoxGeometry(.06,.02,.62),toon(0xffffff),false);st2.position.set(0,.355,0);g.add(st2);
    const vz=mesh(new THREE.CylinderGeometry(.2,.2,.025,20,1,false,0,Math.PI),toon(0x2a3550));vz.scale.set(1,1,1.05);vz.position.set(0,.1,.28);ink(vz,.01);g.add(vz);}
  else if(t==='cap'){const d=mesh(new THREE.SphereGeometry(1,28,14,0,TAU,0,Math.PI*.5),mat);d.scale.set(.325,.3,.32);d.position.y=.03;ink(d,.014);g.add(d);
    const br=mesh(new THREE.CylinderGeometry(.2,.2,.03,24,1,false,0,Math.PI),mat);br.scale.set(1,1,1.1);br.position.set(0,.09,sp.back?-.3:.28);br.rotation.y=sp.back?Math.PI:0;ink(br,.012);g.add(br);}
  else if(t==='band'){const r=mesh(new THREE.TorusGeometry(.305,.03,10,32),mat);r.rotation.x=Math.PI/2;r.position.y=.11;r.scale.set(1,.98,1.03);ink(r,.01);g.add(r);
    for(const s of[-1,1])lockChain(C,g,{pos:[s*.1,.12,-.31],rot:[-2.6,0,s*.35],segs:2,len:.26,r0:.04,r1:.025,mat,k:45,c:3,gx:.2,gz:.2});}
  else if(t==='cowboy'){const br=mesh(new THREE.CylinderGeometry(.43,.43,.03,30),mat);br.position.y=.1;br.scale.set(1,1,.92);ink(br,.014);g.add(br);
    for(const s of[-1,1]){const up=mesh(sph(.1,10,8),mat);up.scale.set(1.2,.5,.9);up.position.set(s*.4,.15,0);ink(up,.01);g.add(up);}
    const cr=mesh(new THREE.CylinderGeometry(.2,.27,.26,24),mat);cr.position.y=.24;ink(cr,.014);g.add(cr);
    const tp=mesh(new THREE.SphereGeometry(1,22,8,0,TAU,0,Math.PI*.5),mat);tp.scale.set(.2,.07,.2);tp.position.y=.37;ink(tp,.01);g.add(tp);
    const dn=mesh(sph(.08,10,8),mat);dn.scale.set(1.5,.5,.7);dn.position.set(0,.37,0);g.add(dn);
    const bd=mesh(new THREE.CylinderGeometry(.272,.282,.07,24),toon(0xd6334a),false);bd.position.y=.16;g.add(bd);}
  else if(t==='fez'){const b=mesh(new THREE.CylinderGeometry(.17,.23,.26,22),mat);b.position.y=.4;ink(b,.014);g.add(b);const tp=mesh(new THREE.CylinderGeometry(.17,.17,.02,22),toon(0xf2c14e));tp.position.y=.535;g.add(tp);
    const bd=mesh(new THREE.CylinderGeometry(.231,.236,.05,22),toon(0xf2c14e),false);bd.position.y=.3;g.add(bd);
    const ts=mesh(sph(.035,8,6),toon(0xf2c14e));ts.position.set(.13,.52,0);ink(ts,.008);g.add(ts);const tc=mesh(new THREE.CylinderGeometry(.006,.006,.2,6),toon(0xf2c14e),false);tc.position.set(.13,.42,0);g.add(tc);}
  else if(t==='top'){const b=mesh(new THREE.CylinderGeometry(.19,.2,.3,22),mat);b.position.y=.43;ink(b,.014);g.add(b);const r=mesh(new THREE.CylinderGeometry(.36,.36,.03,26),mat);r.position.y=.28;ink(r,.014);g.add(r);
    const bd=mesh(new THREE.CylinderGeometry(.205,.205,.06,22),toon(0xd6334a),false);bd.position.y=.33;g.add(bd);}
}
/* aplica física dos cabelos (chamado todo quadro) */
function stepHair(C,dt){
  C.root.updateMatrixWorld(true);
  const hw=_v1.setFromMatrixPosition(C.head.matrixWorld);
  if(!C.hvInit){C.prevHead.copy(hw);C.hvInit=true;}
  C.hv.subVectors(hw,C.prevHead).divideScalar(Math.max(dt,1e-3));C.prevHead.copy(hw);
  if(C.hv.length()>14||dt>.2)C.hv.set(0,0,0);
  C.head.getWorldQuaternion(_q1);const lv=C.hv.clone().applyQuaternion(_q1.invert());
  const sc=1/(C.o.scale||1);
  for(const H of C.hairS){let i=0;for(const s of H.segs){const k=(1+i*.55);
    s.sz.t=clamp(-lv.x*H.gz*k*sc,-1.1,1.1)+(H.off||0)*0;s.sx.t=clamp(lv.z*H.gx*k*sc-lv.y*H.gx*.35*k*sc,-1.1,1.1);
    s.g.rotation.z=s.sz.step(dt);s.g.rotation.x=s.sx.step(dt);i++;}}
  for(const L of C.lumps){L.sz.t=clamp(-lv.x*.07*L.gain*sc,-.5,.5);L.sx.t=clamp(lv.z*.07*L.gain*sc,-.5,.5);L.sy.t=clamp(1-lv.y*.05*L.gain*sc,.7,1.35);
    L.g.rotation.z=L.sz.step(dt);L.g.rotation.x=L.sx.step(dt);L.g.scale.y=L.sy.step(dt);L.g.scale.x=L.g.scale.z=1/Math.sqrt(L.g.scale.y);}
}
