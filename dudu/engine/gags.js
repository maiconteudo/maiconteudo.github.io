/* ===== PROPS E GAGS: massa, moto, pizzas, sofá, moedas, cachorro, pombo, poeira ===== */
const GAG={};
const puffTex=glowTex([[0,'rgba(255,250,236,.95)'],[.55,'rgba(245,225,196,.6)'],[1,'rgba(240,215,180,0)']]);
const PUFFS=[];
function puff(x,y,z,n,spd,size,col){for(let i=0;i<(n||6);i++){const m=new THREE.SpriteMaterial({map:puffTex,transparent:true,depthWrite:false,opacity:.9,color:col||0xffffff});const s=new THREE.Sprite(m);
  s.position.set(x+(Math.random()-.5)*.3,y,z+(Math.random()-.5)*.3);const a=Math.random()*TAU,v=(spd||1.2)*(.4+Math.random());s.userData={vx:Math.cos(a)*v,vy:Math.random()*v*.6+.2,vz:Math.sin(a)*v,age:0,life:.55+Math.random()*.45,s0:(size||.5)*(.7+Math.random()*.7)};s.scale.setScalar(s.userData.s0);scene.add(s);PUFFS.push(s);}}
function stepPuffs(dt){for(let i=PUFFS.length-1;i>=0;i--){const s=PUFFS[i],u=s.userData;u.age+=dt;if(u.age>u.life){scene.remove(s);s.material.dispose();PUFFS.splice(i,1);continue;}const k=u.age/u.life;s.position.x+=u.vx*dt;s.position.y+=u.vy*dt;s.position.z+=u.vz*dt;u.vx*=.95;u.vy*=.95;u.vz*=.95;s.scale.setScalar(u.s0*(.6+k*1.6));s.material.opacity=(1-k)*.85;}}
/* massa gigante */
function makeDough(){const g=new THREE.Group(),m=toon(0xf6e2b8);
  const b=mesh(new THREE.SphereGeometry(1,40,28),m);ink(b,.03);g.add(b);
  const r=rnd(5);for(let i=0;i<12;i++){const th=Math.acos(r()*1.6-.8),ph=r()*TAU,bb=mesh(sph(.07+r()*.08,10,8),toon(0xe9c98a),false);bb.position.set(Math.sin(th)*Math.cos(ph)*1.0,Math.cos(th)*1.0,Math.sin(th)*Math.sin(ph)*1.0);bb.scale.set(1,1,.45);bb.lookAt(bb.position.clone().multiplyScalar(2));g.add(bb);}
  g.visible=false;scene.add(g);return g;}
/* moto de entrega (frente = +x) */
function makeScooter(){const g=new THREE.Group(),red=toon(0xd6402c),dk=toon(0x2a2530),wt=toon(0xffffff),wheels=[];
  for(const x of[-.55,.6]){const w=new THREE.Group();w.position.set(x,.23,0);const t=mesh(new THREE.TorusGeometry(.2,.07,12,24),dk);const h=mesh(new THREE.CylinderGeometry(.11,.11,.1,16),toon(0xd9d9d9));h.rotation.x=Math.PI/2;ink(t,.012);w.add(t,h);const sp=mesh(new THREE.BoxGeometry(.04,.34,.03),toon(0xbfbfbf),false);w.add(sp);g.add(w);wheels.push(w);}
  const body=mesh(new THREE.BoxGeometry(1.15,.22,.36),red);body.position.set(.02,.34,0);ink(body,.02);g.add(body);
  const shell=mesh(sph(1,20,14),red);shell.scale.set(.42,.24,.22);shell.position.set(-.38,.52,0);ink(shell,.02);g.add(shell);
  const seat=mesh(new THREE.BoxGeometry(.5,.07,.3),dk);seat.position.set(-.18,.66,0);ink(seat,.012);g.add(seat);
  const sh=mesh(new THREE.BoxGeometry(.07,.62,.36),red);sh.position.set(.52,.68,0);sh.rotation.z=-.15;ink(sh,.015);g.add(sh);
  const fk=mesh(new THREE.CylinderGeometry(.025,.025,.7,8),toon(0xd9d9d9));fk.position.set(.62,.5,0);fk.rotation.z=.22;g.add(fk);
  const hb=mesh(new THREE.CylinderGeometry(.02,.02,.62,8),toon(0xd9d9d9));hb.rotation.x=Math.PI/2;hb.position.set(.5,1.0,0);g.add(hb);
  for(const s of[-1,1]){const gr=mesh(new THREE.CylinderGeometry(.03,.03,.12,8),dk);gr.rotation.x=Math.PI/2;gr.position.set(.5,1.0,s*.3);g.add(gr);}
  const lamp=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),new THREE.MeshBasicMaterial({color:0xfff1a8}));lamp.position.set(.6,.92,0);g.add(lamp);
  const rack=mesh(new THREE.BoxGeometry(.5,.05,.5),dk);rack.position.set(-.72,.7,0);g.add(rack);
  g.userData.wheels=wheels;g.visible=false;scene.add(g);return g;}
function makePizzaBox(i){const g=new THREE.Group(),b=mesh(new THREE.BoxGeometry(.46,.06,.46),toon(i%2?0xffffff:0xfff0d0));ink(b,.012);g.add(b);
  const st=mesh(new THREE.BoxGeometry(.3,.062,.1),toon(0xd6402c),false);st.position.y=.002;g.add(st);return g;}
/* sofá */
function makeSofa(){const g=new THREE.Group(),m=LM(0x9b2f46),m2=LM(0xb8445d),dk=LM(0x6a1e30);
  const add2=(w,h,d,mat,x,y,z)=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);b.position.set(x,y,z);b.castShadow=true;g.add(b);return b;};
  add2(2.2,.38,.95,dk,0,.3,0);add2(2.2,.75,.28,m,0,.78,-.34);add2(.28,.62,.95,m,-1.0,.6,0);add2(.28,.62,.95,m,1.0,.6,0);add2(.92,.2,.68,m2,-.45,.58,.1);add2(.92,.2,.68,m2,.45,.58,.1);
  for(const x of[-.9,.9])add2(.1,.1,.1,0x3a2418,x,.08,.3);
  g.visible=false;scene.add(g);return g;}
/* moedas */
const COINS=[];function makeCoins(n){const gm=new THREE.CylinderGeometry(.075,.075,.016,14),mt=new THREE.MeshStandardMaterial({color:0xf5c63a,metalness:.7,roughness:.3,emissive:0x3a2a05,envMap:envTex,envMapIntensity:1});
  for(let i=0;i<n;i++){const c=new THREE.Mesh(gm,mt);c.visible=false;c.userData={v:new THREE.Vector3(),av:new THREE.Vector3(),on:false,rest:false};scene.add(c);COINS.push(c);}}
function coinBurst(x,y,z,n,power,spread){let k=0;for(const c of COINS){if(k>=n)break;if(c.userData.on)continue;const u=c.userData;u.on=true;u.rest=false;c.visible=true;c.position.set(x+(Math.random()-.5)*.2,y,z+(Math.random()-.5)*.2);
  const a=Math.random()*TAU,s=(spread||1.6)*Math.random();u.v.set(Math.cos(a)*s,power*(.7+Math.random()*.6),Math.sin(a)*s);u.av.set((Math.random()-.5)*20,0,(Math.random()-.5)*20);k++;}}
function coinsClear(){COINS.forEach(c=>{c.visible=false;c.userData.on=false;});}
function stepCoins(dt){for(const c of COINS){const u=c.userData;if(!u.on||u.rest)continue;u.v.y-=9.5*dt;c.position.addScaledVector(u.v,dt);c.rotation.x+=u.av.x*dt;c.rotation.z+=u.av.z*dt;
  if(c.position.y<.04){c.position.y=.04;if(Math.abs(u.v.y)>1){u.v.y*=-.45;u.v.x*=.6;u.v.z*=.6;}else{u.rest=true;c.rotation.set(0,0,0);}}}}
/* pombo */
function makePigeon(){const g=new THREE.Group(),gr=toon(0x9aa3b5),dg=toon(0x6d7488);
  const b=mesh(sph(.16,14,10),gr);b.scale.set(1,.85,1.3);b.position.y=.22;ink(b,.01);g.add(b);
  const h=mesh(sph(.09,12,8),dg);h.position.set(0,.36,.16);ink(h,.008);g.add(h);
  const bk=mesh(new THREE.ConeGeometry(.025,.07,6),toon(0xffb347),false);bk.rotation.x=Math.PI/2;bk.position.set(0,.35,.27);g.add(bk);
  for(const s of[-1,1]){const e=mesh(sph(.016,6,6),matBlack,false);e.position.set(s*.045,.385,.22);g.add(e);const w=new THREE.Group();w.position.set(s*.14,.27,0);const wm=mesh(sph(.14,10,8),dg);wm.scale.set(.25,.7,1);wm.position.set(s*.04,0,-.05);w.add(wm);g.add(w);g.userData['w'+(s>0?'R':'L')]=w;}
  const tl=mesh(sph(.1,8,6),dg);tl.scale.set(1,.3,1.3);tl.position.set(0,.2,-.24);g.add(tl);
  for(const s of[-1,1]){const lg=mesh(new THREE.CylinderGeometry(.008,.008,.12,4),toon(0xff8a5c),false);lg.position.set(s*.05,.06,0);g.add(lg);}
  g.visible=false;scene.add(g);return g;}
/* Pipoca (cachorro) */
function makeDog(){const g=new THREE.Group(),fur=toon(0xfffaf0),spot=toon(0x8a5a3a);const d={root:g,S:{x:0,z:0,y:0,hd:0,ph:0,spd:0,pose:'idle',tail:0,ear:0,t0:0}};
  const body=mesh(sph(1,22,16),fur);body.scale.set(.2,.19,.32);body.position.set(0,.33,0);ink(body,.016);g.add(body);
  const chest=mesh(sph(.19,16,12),fur);chest.position.set(0,.36,.2);ink(chest,.014);g.add(chest);
  const sp1=mesh(sph(1,12,8),spot,false);sp1.scale.set(.1,.04,.14);sp1.position.set(.1,.5,-.04);sp1.rotation.z=-.5;g.add(sp1);
  const head=new THREE.Group();head.position.set(0,.5,.32);g.add(head);d.head=head;
  const sk=mesh(sph(.16,18,14),fur);ink(sk,.014);head.add(sk);
  const sn=mesh(sph(.085,12,10),fur);sn.scale.set(1,.8,1.2);sn.position.set(0,-.045,.14);ink(sn,.01);head.add(sn);
  const ns=mesh(sph(.038,10,8),matBlack,false);ns.position.set(0,-.01,.25);head.add(ns);
  for(const s of[-1,1]){const sc=mesh(sph(1,14,10),matWhite,false);sc.scale.set(.05,.058,.03);sc.position.set(s*.075,.04,.135);ink(sc,.006);head.add(sc);const pu=mesh(sph(1,10,8),matBlack,false);pu.scale.set(.03,.036,.012);pu.position.set(s*.075,.04,.158);head.add(pu);const hi=mesh(sph(.007,6,5),matHi,false);hi.position.set(s*.07+.01,.055,.168);head.add(hi);
    const ep=new THREE.Group();ep.position.set(s*.12,.1,-.02);head.add(ep);const em=mesh(sph(1,12,10),s>0?spot:fur);em.scale.set(.06,.15,.045);em.position.set(s*.02,-.1,0);ink(em,.01);ep.add(em);d['ear'+(s>0?'R':'L')]=ep;}
  d.tongue=mesh(sph(.03,8,6),toon(0xff7c8a),false);d.tongue.scale.set(1,.5,1.6);d.tongue.position.set(0,-.1,.23);d.tongue.visible=false;head.add(d.tongue);
  const col=mesh(new THREE.TorusGeometry(.12,.016,8,18),toon(0xd6402c),false);col.position.set(0,.44,.26);col.rotation.x=1.2;g.add(col);
  const tail=new THREE.Group();tail.position.set(0,.42,-.3);g.add(tail);const tm=mesh(sph(1,12,10),fur);tm.scale.set(.05,.05,.16);tm.position.set(0,.06,-.08);tm.rotation.x=.5;ink(tm,.01);tail.add(tm);d.tail=tail;
  d.legs=[];for(const [x,z] of [[-.1,.2],[.1,.2],[-.1,-.2],[.1,-.2]]){const up=mesh(new THREE.CylinderGeometry(.04,.034,1,8),fur);ink(up,.012,true);const lo=mesh(new THREE.CylinderGeometry(.032,.03,1,8),fur);ink(lo,.012,true);const pw=mesh(sph(.05,10,8),fur);pw.scale.set(1,.6,1.4);ink(pw,.008);g.add(up,lo,pw);d.legs.push({up,lo,pw,x,z});}
  g.visible=false;scene.add(g);d.sx=new Sp(0,50,4);d.sz=new Sp(0,50,4);return d;}
function stepDog(d,dt){const S=d.S,sp=S.spd;S.ph+=dt*(2+sp*2.6)*(sp>.05?1:0);
  const run=clamp(sp/4,0,1),A=lerp(.3,.9,run);
  d.root.position.set(S.x,S.y,S.z);d.root.rotation.y=S.hd;
  const bob=Math.abs(Math.sin(S.ph))*.06*run;
  const sit=S.pose==='sit';
  d.root.children[0].position.y=.33+bob;
  d.head.position.set(0,sit?.62:.5+bob,.32);d.head.rotation.x=(S.pose==='alert'?-.2:sit?-.35:0)+(S.pose==='lick'?.25*Math.sin(simT*5):0)-run*.08;
  d.tongue.visible=run>.3||S.pose==='lick'||S.pose==='pant';d.tongue.position.y=-.1-.03*Math.sin(simT*14);
  const tw=(S.tail||(S.pose==='idle'||S.pose==='sit'?.9:0)+run*.6)*Math.sin(simT*(14+run*8));d.tail.rotation.z=tw*.7;d.tail.rotation.x=sit?.5:-.2*run;
  const ea=run*.9+.15*Math.sin(simT*9)*(1-run);d.earL.rotation.z=.25+ea*.5;d.earR.rotation.z=-.25-ea*.5;d.earL.rotation.x=-ea*.3;d.earR.rotation.x=-ea*.3;
  d.legs.forEach((l,i)=>{const front=i<2,ph=S.ph+(front?0:Math.PI)+(i%2?.4:0);let ang=Math.sin(ph)*A;
    let hip=new THREE.Vector3(l.x,.28+bob,l.z),knee,foot;
    if(sit&&!front){hip.y=.2;knee=hip.clone().add(new THREE.Vector3(0,-.02,.2));foot=knee.clone().add(new THREE.Vector3(0,-.18,.02));}
    else{knee=hip.clone().add(new THREE.Vector3(0,-.15*Math.cos(ang*.8),.15*Math.sin(ang)+(front?.0:-.0)));foot=knee.clone().add(new THREE.Vector3(0,-.14,.12*Math.sin(ang+.4)*(run>.1?1:0)));if(foot.y<0)foot.y=0;}
    placeLimb(l.up,hip,knee);placeLimb(l.lo,knee,foot);l.pw.position.copy(foot).add(new THREE.Vector3(0,.0,.03));});
}
/* cinto de tempo: tick dos gags */
window.gagTick=function(t,dt){stepPuffs(dt);stepCoins(dt);if(GAG.dog&&GAG.dog.root.visible)stepDog(GAG.dog,dt);
  if(GAG.pigeon&&GAG.pigeon.visible){const u=GAG.pigeon.userData;const f=u.flap||0;const a=f?Math.sin(t*38)*.9:.1*Math.sin(t*3);u.wL.rotation.z=a;u.wR.rotation.z=-a;}
  for(const sc of[GAG.scooter])if(sc&&sc.userData.spin)sc.userData.wheels.forEach(w=>w.rotation.z-=sc.userData.spin*dt);
  if(GAG.leash){const L=GAG.leash;if(L.visible&&L.userData.a&&L.userData.b){const a=L.userData.a(),b=L.userData.b();placeLimb(L,a,b);L.scale.x=L.scale.z=1;}}
};
