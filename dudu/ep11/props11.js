/* ===== PROPS, TELA E ATOS DO EP.11 (escritório à noite) ===== */
const OG=SETS.escritorio.group;
const PROPS=[];   /* props soltos (não ligados ao cenário): ST() esconde todos ao trocar de cena */
const sm=x=>{x=clamp(x,0,1);return x*x*(3-2*x);};
const DECK=.768;  /* altura do tampo das mesas */
/* ---------- agenda no monitor do Dudu: o dia 24 (NATAL) em vermelho; o post-it cobre ---------- */
OFC.cal=function(hl){const c=OFC.sc.getContext('2d'),W=256,H=160;
  c.fillStyle='#0f1527';c.fillRect(0,0,W,H);c.fillStyle='#1c2748';c.fillRect(0,0,W,22);
  c.fillStyle='#d6e4ff';c.font='700 13px Fredoka,Arial,sans-serif';c.textAlign='left';c.fillText('Agenda · DEZEMBRO',8,15);
  c.fillStyle='#ff5a4a';c.beginPath();c.arc(W-14,11,4,0,TAU);c.fill();
  const wd='DSTQQSS';c.fillStyle='#7f92c8';c.font='600 10px Fredoka,Arial,sans-serif';c.textAlign='center';
  for(let i=0;i<7;i++)c.fillText(wd[i],14+i*32+16,34);
  for(let d=1;d<=31;d++){const p=d+1,row=Math.floor(p/7),col=p%7,x=14+col*32,y=38+row*23,big=(d===24&&hl);
    if(d===24){c.fillStyle=hl?'#e5533d':'#26325e';rrect(c,x+1,y+1,30,21,5);c.fill();}
    c.fillStyle=big?'#fff':'#aebbe6';c.font='700 '+(big?13:12)+'px Fredoka,Arial,sans-serif';c.textAlign='center';c.fillText(String(d),x+16,y+(big?12:15));
    if(big){c.font='700 7px Fredoka,Arial,sans-serif';c.fillText('NATAL',x+16,y+20);}}
  OFC.st.needsUpdate=true;};
OFC.cal(false);
/* o monitor do Dudu some nos planos "do outro lado da mesa" (a câmera fica atrás do monitor) */
const MONV=v=>{OFC.deskD.userData.mon.forEach(m=>m.visible=v);};
G=OG;
/* post-it "relatório!!" colado no dia 24 */
const POSTIT=new THREE.Mesh(new THREE.PlaneGeometry(.095,.095),new THREE.MeshLambertMaterial({emissive:0x4a3c12,map:ctex(128,128,(c,W,H)=>{c.fillStyle='#ffe96a';c.fillRect(0,0,W,H);c.fillStyle='rgba(0,0,0,.09)';c.fillRect(0,H-12,W,12);c.fillStyle='#d6402c';c.font='700 25px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.fillText('relatório',W/2,54);c.font='700 40px Fredoka,Arial Black,sans-serif';c.fillText('!!',W/2,100);})}));
OG.add(POSTIT);
const POST0={x:-.343,y:1.025,z:-2.085};
/* desenho de criança colado ao lado do monitor (a "coisa que ele escreveu quando era criança") */
const DRAW=new THREE.Group();
{const pap=new THREE.Mesh(new THREE.PlaneGeometry(.15,.19),new THREE.MeshLambertMaterial({emissive:0x2a2418,map:ctex(150,190,(c,W,H)=>{
    c.fillStyle='#fffbea';c.fillRect(0,0,W,H);c.lineCap='round';c.lineJoin='round';
    const wob=(v,k)=>v+Math.sin(v*.9+k)*1.6;
    c.strokeStyle='#2fa45a';c.lineWidth=6;[[75,28,28,78],[75,28,122,78],[28,78,122,78],[75,56,16,112],[75,56,134,112],[16,112,134,112]].forEach(l=>{c.beginPath();c.moveTo(wob(l[0],1),wob(l[1],2));c.lineTo(wob(l[2],3),wob(l[3],4));c.stroke();});
    c.strokeStyle='#8a5a2a';c.lineWidth=7;c.beginPath();c.moveTo(75,112);c.lineTo(75,134);c.stroke();
    c.fillStyle='#ffd21e';c.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=i%2?5:12;c.lineTo(75+Math.cos(a)*r,18+Math.sin(a)*r);}c.closePath();c.fill();
    [[50,64,'#e5533d'],[96,70,'#3d7fd6'],[40,100,'#3d7fd6'],[88,98,'#e5533d'],[112,102,'#ffd21e']].forEach(o=>{c.fillStyle=o[2];c.beginPath();c.arc(o[0],o[1],5.5,0,TAU);c.fill();});
    c.strokeStyle='#e5533d';c.lineWidth=4;c.beginPath();c.arc(34,150,6,0,TAU);c.moveTo(34,156);c.lineTo(34,172);c.moveTo(34,162);c.lineTo(24,168);c.moveTo(34,162);c.lineTo(46,158);c.moveTo(34,172);c.lineTo(28,184);c.moveTo(34,172);c.lineTo(40,184);c.stroke();
    c.fillStyle='#3d7fd6';c.font='700 17px Fredoka,Arial Black,sans-serif';c.textAlign='left';c.save();c.translate(56,166);c.rotate(-.05);c.fillText('FELIS NATAL',0,0);c.restore();})}));
  DRAW.add(pap);
  for(const sx of[-1,1]){const t=new THREE.Mesh(new THREE.PlaneGeometry(.04,.018),new THREE.MeshLambertMaterial({color:0xe6d8b0,transparent:true,opacity:.85}));t.position.set(sx*.06,.092,.001);t.rotation.z=sx*.5;DRAW.add(t);}
  DRAW.position.set(-.02,DECK+.1,-2.06);DRAW.rotation.set(-.1,0,.04);OG.add(DRAW);}
/* luzes do escritório à noite: brilho frio do monitor + luminária quente na mesa do Dudu */
const MONL=new THREE.PointLight(0x9cc4ff,1.05,3.4,1.6);MONL.position.set(-.4,1.12,-1.72);OG.add(MONL);
const LAMPL=new THREE.PointLight(0xffb067,.85,3.2,1.8);LAMPL.position.set(-1.0,1.3,-2.12);OG.add(LAMPL);
{const lamp=new THREE.Group();lamp.position.set(-1.04,DECK,-2.27);OG.add(lamp);const pv=G;G=lamp;
  cym(.07,.08,.025,0x2b303a,0,.012,0,16);cym(.012,.012,.3,0x2b303a,0,.17,0,8);const arm=cym(.01,.01,.2,0x2b303a,-.05,.36,0,8);arm.rotation.z=.85;
  const sh=new THREE.Mesh(new THREE.ConeGeometry(.075,.09,16,1,true),new THREE.MeshBasicMaterial({color:0xffc07a,side:THREE.DoubleSide}));sh.position.set(-.1,.42,0);sh.rotation.z=.25;lamp.add(sh);
  const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex([[0,'rgba(255,200,130,.9)'],[.4,'rgba(255,170,90,.3)'],[1,'rgba(255,160,80,0)']]),transparent:true,depthWrite:false,fog:false}));gl.scale.set(.5,.5,1);gl.position.set(-.1,.38,.03);lamp.add(gl);G=pv;}
/* ---------- celular (tela: MÃE chamando) ---------- */
const PH=(()=>{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(.074,.148,.012),toon(0x14101a));ink(b,.004);g.add(b);
  const mk=st=>ctex(124,256,(c,W,H)=>{c.fillStyle='#10142a';c.fillRect(0,0,W,H);const gr=c.createRadialGradient(W/2,80,4,W/2,80,52);gr.addColorStop(0,'#ffd9ea');gr.addColorStop(1,'#ff8fc6');c.fillStyle=gr;c.beginPath();c.arc(W/2,84,42,0,TAU);c.fill();
    c.fillStyle='#a02d68';c.font='700 46px Fredoka,Arial,sans-serif';c.textAlign='center';c.fillText('♥',W/2,100);
    c.fillStyle='#fff';c.font='700 32px Fredoka,Arial,sans-serif';c.fillText('MÃE',W/2,166);c.fillStyle='#9fb0d8';c.font='600 15px Fredoka,Arial,sans-serif';c.fillText(st==='ring'?'chamando…':'em chamada · 00:07',W/2,192);
    if(st==='ring'){c.fillStyle='#3ddc84';c.beginPath();c.arc(32,230,13,0,TAU);c.fill();c.fillStyle='#ff4a3a';c.beginPath();c.arc(W-32,230,13,0,TAU);c.fill();}
    else{c.fillStyle='#ff4a3a';c.beginPath();c.arc(W/2,230,13,0,TAU);c.fill();c.fillStyle='#3ddc84';c.font='700 15px Fredoka,Arial,sans-serif';c.fillText('viva-voz',W/2,134);}});
  const texR=mk('ring'),texT=mk('talk'),texO=ctex(124,256,(c,W,H)=>{c.fillStyle='#0b0f22';c.fillRect(0,0,W,H);c.fillStyle='#e8eeff';c.font='700 54px Fredoka,Arial,sans-serif';c.textAlign='center';c.fillText('19:02',W/2,110);c.fillStyle='#8fa0d0';c.font='600 16px Fredoka,Arial,sans-serif';c.fillText('24 de dezembro',W/2,140);});
  const sc=new THREE.Mesh(new THREE.PlaneGeometry(.064,.132),new THREE.MeshBasicMaterial({map:texR}));sc.position.z=.0064;g.add(sc);
  const rg=new THREE.Mesh(new THREE.RingGeometry(.0235,.0275,40),new THREE.MeshBasicMaterial({color:0xff8fc6,transparent:true,opacity:0,depthWrite:false}));rg.position.set(0,.0227,.0068);g.add(rg);
  g.userData.ring=rg;g.userData.setScr=s=>{sc.material.map=s==='talk'?texT:s==='off'?texO:texR;sc.material.needsUpdate=true;};
  g.scale.setScalar(1.5);g.visible=false;scene.add(g);return g;})();
PROPS.push(PH);
/* toque na tela: disco branco de "dedo" que pousa no botão verde + ondinha */
{const tm=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false});
  const dsc=new THREE.Mesh(new THREE.CircleGeometry(.0125,24),tm);dsc.position.set(-.0245,-.0526,.0078);PH.add(dsc);
  const rgT=new THREE.Mesh(new THREE.RingGeometry(.012,.016,28),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false}));rgT.position.set(-.0245,-.0526,.0076);PH.add(rgT);
  PH.userData.tap=async()=>{await anim(.2,u=>{dsc.scale.setScalar(2.2-1.2*u);tm.opacity=.9*u;});await anim(.3,u=>{rgT.scale.setScalar(1+u*2.4);rgT.material.opacity=(1-u)*.9;tm.opacity=.9*(1-u);});rgT.material.opacity=0;tm.opacity=0;};}
const PHR={x:.15,y:DECK+.012,z:-1.82};   /* onde o celular fica na mesa */
PH.userData.vib=0;
on((dt,t)=>{if(PH.userData.vib>0&&!HP.some(h=>h.obj===PH)){const a=PH.userData.vib;PH.position.set(PHR.x+Math.sin(t*95)*.004*a,PHR.y,PHR.z+Math.cos(t*83)*.004*a);PH.rotation.set(-Math.PI/2,0,.25+Math.sin(t*61)*.03*a);}});
PH.userData.talk=0;
on((dt,t)=>{const r=PH.userData.ring;if(PH.userData.talk>0){const k=(t*2.4)%1;r.scale.setScalar(1+k*.9);r.material.opacity=(1-k)*.85;}else r.material.opacity=0;});
function phoneRest(){holdOut(PH);PH.visible=true;PH.userData.vib=0;PH.position.set(PHR.x,PHR.y,PHR.z);PH.rotation.set(-Math.PI/2,0,.25);PH.userData.talk=0;PH.userData.setScr('ring');}
/* ---------- mão grande (clone da mão do Dudu) para os closes: tocar no celular, cobrir o desenho ---------- */
const HANDC=(()=>{const g=DU.ARM[0].hand.clone(true);g.visible=false;g.scale.setScalar(1.9);scene.add(g);return g;})();
PROPS.push(HANDC);
/* ---------- mini árvore de Natal de mesa (pisca-pisca) ---------- */
const TREE=(()=>{const g=new THREE.Group();
  const pot=new THREE.Mesh(new THREE.CylinderGeometry(.046,.038,.06,12),toon(0xc0452d));pot.position.y=.03;ink(pot,.004);g.add(pot);
  const gm=toon(0x2f9a5a);g.userData.L=[];const cols=[0xff4a3a,0xffd24a,0x4aa5ff,0xff8fc6];
  [[.15,.16,.06],[.115,.15,.16],[.08,.14,.26]].forEach(([r,h,b],ci)=>{const c=new THREE.Mesh(new THREE.ConeGeometry(r,h,14),gm);c.position.y=b+h/2;ink(c,.004);g.add(c);
    for(let k=0;k<4;k++){const th=k/4*TAU+ci*.9,f=.28+((k+ci)%2)*.22,rr=r*(1-f)*1.04;
      const m=new THREE.Mesh(new THREE.SphereGeometry(.014,8,6),new THREE.MeshBasicMaterial({color:cols[(k+ci)%4]}));m.position.set(Math.cos(th)*rr,b+h*f,Math.sin(th)*rr);g.add(m);g.userData.L.push({m,c:cols[(k+ci)%4],ph:k+ci*2});}});
  const star=new THREE.Mesh(new THREE.OctahedronGeometry(.034),new THREE.MeshBasicMaterial({color:0xffe14d}));star.position.y=.425;star.scale.set(1,1,.35);g.add(star);
  const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex([[0,'rgba(255,230,160,.75)'],[.5,'rgba(255,200,120,.22)'],[1,'rgba(255,200,120,0)']]),transparent:true,depthWrite:false,fog:false}));gl.scale.set(.62,.62,1);gl.position.y=.22;g.add(gl);
  g.scale.setScalar(.8);g.visible=false;scene.add(g);return g;})();
PROPS.push(TREE);
on((dt,t)=>{if(!TREE.visible)return;TREE.userData.L.forEach(l=>{l.m.material.color.setHex(Math.floor(t*2.6+l.ph)%2===0?l.c:0x303030);});});
const TREE0={x:-.92,y:DECK,z:-1.84};
async function treeFall(){sfx('jingle',1);const p0=TREE.position.clone(),p1=new THREE.Vector3(.78,.03,-1.25);
  await anim(.8,u=>{TREE.position.set(p0.x+(p1.x-p0.x)*u,p0.y+(p1.y-p0.y)*u*u+Math.sin(u*Math.PI)*.2,p0.z+(p1.z-p0.z)*u);TREE.rotation.set(0,.7*u,-1.5*EZ(u));});
  sfx('thud',.7);sfx('jingle',.55);
  await anim(.22,u=>{TREE.position.y=p1.y+Math.sin(u*Math.PI)*.05;});}
/* ---------- atos sentados do Dudu (o tampo da mesa fica na altura do teclado) ---------- */
const SIT={side:0,tL:84,sL:6,tR:84,sR:6,lift:-24};
ACTS.sitSleep={dur:Infinity,f:(t,C)=>Object.assign({},idleF(t,C),SIT,{uL:-34,fL:-96,uR:34,fR:96,lean:34+1.5*Math.sin(t*1.3),htilt:-20,lid:1,eo:1,mouth:'open',open:.25,by:2,ba:4,sx:1,sy:1})};
ACTS.sitWake={dur:Infinity,talkOK:1,f:(t,C)=>{const k=sm((t-.15)/.95),j=sm((t-1.05)/.6);
  return Object.assign({},idleF(t,C),SIT,{uL:-34+8*k,fL:-96+30*k,uR:34-8*k,fR:96-30*k,lean:34*(1-k)+8*k,htilt:-20*(1-k)-5*k,lid:1-.55*k,eo:1,mouth:k<.5?'open':'worried',open:.25*(1-k),by:2,ba:4+2*k,lookY:-.3*k});}};
ACTS.sitType={dur:Infinity,talkOK:1,f:(t,C)=>Object.assign({},idleF(t,C),SIT,{uL:-40+5*Math.sin(t*13),fL:-72,uR:40+5*Math.sin(t*11+1),fR:72,lean:8,htilt:-4,lid:.5,mouth:'worried',lookY:-.35})};
ACTS.sitReach={dur:Infinity,f:(t,C)=>Object.assign({},idleF(t,C),SIT,{uL:-110,fL:-70,uR:30,fR:66,lean:-4,htilt:4,lid:.4,mouth:'worried',lookY:-.3})};
ACTS.sitPhone={dur:Infinity,talkOK:1,f:(t,C)=>Object.assign({},idleF(t,C),SIT,{uL:-28,fL:-60,uR:28,fR:60,lean:2,htilt:3,lid:.38,mouth:'worried',lookY:.15})};
ACTS.sitPhoneEyes={dur:Infinity,talkOK:1,f:(t,C)=>Object.assign({},idleF(t,C),SIT,{uL:-28,fL:-60,uR:28,fR:60,lean:2,htilt:3,lid:0,eo:1.35,ba:-6,by:-6,mouth:'open',open:.5,sweat:true})};
ACTS.sitShock={dur:Infinity,talkOK:1,f:(t,C)=>Object.assign({},idleF(t,C),SIT,{uL:-100,fL:-112,uR:100,fR:112,lean:-6,htilt:6,lid:0,eo:1.5,ba:-8,by:-10,ps:.55,mouth:'open',open:1,sweat:true,blush:.1})};
ACTS.sitGlad={dur:Infinity,talkOK:1,f:(t,C)=>Object.assign({},idleF(t,C),SIT,{uL:-28,fL:-60,uR:28,fR:60,lean:2,htilt:3,lid:.1,eo:1.1,mouth:'big',eyes:'happy',blush:.8,by:-6})};
ACTS.sitFreeze={dur:Infinity,talkOK:1,f:(t,C)=>Object.assign({},idleF(t,C),SIT,{uL:-28,fL:-60,uR:28,fR:60,lean:2,htilt:0,lid:.05,eo:1.15,mouth:'smile',blush:.4,hipx:0})};
ACTS.sitDread={dur:Infinity,talkOK:1,f:(t,C)=>Object.assign({},idleF(t,C),SIT,{uL:-28,fL:-60,uR:28,fR:60,lean:-2,htilt:-4,lid:0,eo:1.4,ba:-10,by:-8,ps:.6,mouth:'worried',sweat:true,hipx:.4*Math.sin(t*37)})};
ACTS.sitCover={dur:Infinity,talkOK:1,f:(t,C)=>Object.assign({},idleF(t,C),SIT,{uR:28,fR:60,uL:-28,fL:-60,lean:-4,htilt:5,lid:.2,eo:1.1,mouth:'smirk',blush:.8,lookX:.3,lookY:.1})};
ACTS.runUp={dur:Infinity,f:(t,C)=>Object.assign({},idleF(t,C),{side:0,lean:18,uL:-80,fL:-100,uR:80,fR:100,mouth:'open',open:.6,eo:1.25,lid:0,sweat:true})};
