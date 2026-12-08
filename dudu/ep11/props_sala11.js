/* ===== PROPS DA PONTE (sala às 23:41): Dudu criança, pijama de rena, prato de rabanada, atos no sofá ===== */
/* Dudu criança (teste): mesmo boneco do Dudu em escala .62, camiseta vermelha, sem óculos escuros */
const KID=regChar(makeChar({name:'kid',label:'',skin:0xffffff,top:0xe5533d,torsoStyle:'shirt',pants:0x3a5fa0,shoe:0xffffff,sole:0x2a2530,scale:.62,hair:{style:'short',color:0x1b1522},cheek:0xff7f9a,blush:.85}));
/* pijama de rena: camisa marrom + calça, tiara com chifres e nariz vermelho brilhante (some ao sair da ponte) */
const PJA=(()=>{const g=new THREE.Group(),bm=toon(0x6a4a32),nm=new THREE.MeshBasicMaterial({color:0xff2a2a});
  const band=new THREE.Mesh(new THREE.TorusGeometry(.31,.016,8,28,Math.PI),bm);band.scale.set(1,.93,1);band.rotation.z=0;g.add(band);
  for(const sx of[-1,1]){
    const seg=(a,b,r)=>{const m=limb3(new THREE.Vector3(...a),new THREE.Vector3(...b),r,bm);g.add(m);return m;};
    seg([sx*.2,.22,0],[sx*.27,.46,0],.021);seg([sx*.235,.34,0],[sx*.13,.45,0],.016);seg([sx*.265,.45,0],[sx*.36,.55,0],.016);
    const k=new THREE.Mesh(new THREE.SphereGeometry(.026,10,8),new THREE.MeshBasicMaterial({color:0xe5533d}));k.position.set(sx*.285,.5,0);g.add(k);}
  const nose=new THREE.Mesh(new THREE.SphereGeometry(.052,16,12),nm);nose.position.set(0,-.045,.31);g.add(nose);
  const hi=new THREE.Mesh(new THREE.SphereGeometry(.014,8,6),new THREE.MeshBasicMaterial({color:0xffffff}));hi.position.set(-.018,-.028,.352);g.add(hi);
  const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex([[0,'rgba(255,60,60,.85)'],[.5,'rgba(255,60,60,.25)'],[1,'rgba(255,60,60,0)']]),transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));gl.scale.set(.5,.5,1);gl.position.set(0,-.045,.33);g.add(gl);
  g.userData.glow=gl;g.visible=false;return g;})();
DU.head.add(PJA);
function PJ(on){PJA.visible=!!on;
  DU.setLook(on?{top:0x6a4a32,pants:0x6a4a32,sleeves:0x6a4a32}:{top:0xffffff,pants:0xffffff,sleeves:0xffffff});}
on((dt,t)=>{if(PJA.visible)PJA.userData.glow.material.opacity=.7+.3*Math.sin(simT*5.5);});
/* prato de rabanada (a mãe passa ao fundo carregando) */
const PLATE=(()=>{const g=new THREE.Group();
  const p=new THREE.Mesh(new THREE.CylinderGeometry(.13,.1,.02,18),toon(0xffffff));ink(p,.004);g.add(p);
  [[-.05,.0],[.05,.02],[0,-.05],[.0,.05],[.08,-.03]].forEach((q,i)=>{const r=new THREE.Mesh(new THREE.BoxGeometry(.075,.03,.065),toon(i%2?0xc98a3c:0xd9a04e));r.position.set(q[0],.025+(i>2?.028:0),q[1]);r.rotation.y=i*.7;ink(r,.004);g.add(r);
    const s=new THREE.Mesh(new THREE.BoxGeometry(.05,.004,.045),new THREE.MeshBasicMaterial({color:0xfff4e0}));s.position.set(q[0],.042+(i>2?.028:0),q[1]);s.rotation.y=i*.7;g.add(s);});
  g.visible=false;scene.add(g);return g;})();
PROPS.push(PLATE);
/* atos no sofá (o assento do cenário está a .46 m, como a cadeira do escritório) */
ACTS.sitChat={dur:Infinity,f:(t,C)=>Object.assign({},idleF(t,C),SIT,{uL:-28,fL:-60,uR:28+12*Math.sin(t*2.1),fR:60-18*Math.max(0,Math.sin(t*2.1)),lean:2,htilt:7+3*Math.sin(t*1.3),lid:.1,eo:1.1,mouth:'open',open:.3+.3*Math.max(0,Math.sin(t*9.5)),blush:.7,by:-4,lookX:.5})};
ACTS.sitChatLaugh={dur:Infinity,f:(t,C)=>Object.assign({},idleF(t,C),SIT,{uL:-30,fL:-64,uR:30,fR:64,lean:4+3*Math.sin(t*14),htilt:8,lid:.3,eyes:'happy',mouth:'big',blush:.9,by:-5,lookX:.5})};
ACTS.sitKid={dur:Infinity,f:(t,C)=>Object.assign({},idleF(t,C),SIT,{tL:84+8*Math.sin(t*3.1),sL:6+22*Math.max(0,Math.sin(t*3.1)),tR:84-8*Math.sin(t*3.1),sR:6+22*Math.max(0,-Math.sin(t*3.1)),uL:-20,fL:-30,uR:20,fR:30,lean:-2,htilt:-6,lid:.05,eo:1.15,mouth:'smile',blush:1,lookX:-.4})};
ACTS.sitKidPoint={dur:Infinity,f:(t,C)=>Object.assign({},idleF(t,C),SIT,{tL:84,sL:6,tR:84,sR:6,uL:-20,fL:-30,uR:84,fR:6,lean:-2,htilt:-4,lid:0,eo:1.3,mouth:'big',eyes:'happy',blush:1,lookX:.4})};
