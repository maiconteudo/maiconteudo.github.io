/* ===== CENÁRIO: SALA (casa da mãe) À NOITE DE NATAL — Ep.11 · só o pisca-pisca, a árvore e a luz do abajur =====
   Sofá voltado para +z (a câmera fica em +z), encosto em z≈-2.05; parede do fundo em z=-3.4; a mãe passa ATRÁS do sofá (z≈-2.9). */
const SALA={};window.SALA=SALA;
{
const rr=rnd(23);
mkSet('sala11',{sky:false,bg:0x1a1022,fog:[0x241830,9,30],hemi:[0xb496b8,0x3a2430,.62],sunC:0xffc890,sunI:.28,rim:[0xffb27a,.55],fill:[0xffd2a0,.26],sunOff:[2,6,7],part:{c:0xffd9a0,s:.045,kind:'dust'},
 groundY:()=>0,
 build(g){
  const H=2.8,ZB=-3.4;
  /* piso de tábuas */
  const wood=ctex(256,256,(c,W,H2)=>{c.fillStyle='#7a5238';c.fillRect(0,0,W,H2);for(let i=0;i<8;i++){c.fillStyle=i%2?'#845a3f':'#6f4a32';c.fillRect(0,i*32,W,31);c.fillStyle='rgba(0,0,0,.18)';c.fillRect(0,i*32+31,W,1);
    for(let k=0;k<5;k++){c.fillStyle='rgba(255,255,255,.04)';c.fillRect(rr()*W,i*32+4+rr()*22,30+rr()*50,1.5);}}},[5,4]);
  pln(14,10,new THREE.MeshLambertMaterial({map:wood}),0,0,.6,-Math.PI/2,0);
  /* paredes e teto */
  const wall=new THREE.MeshLambertMaterial({map:ctex(256,256,(c,W,H2)=>{c.fillStyle='#d6b392';c.fillRect(0,0,W,H2);for(let i=0;i<16;i++){c.fillStyle=i%2?'rgba(255,255,255,.05)':'rgba(0,0,0,.04)';c.fillRect(i*16,0,8,H2);}c.fillStyle='#b88f6e';c.fillRect(0,H2*.9,W,H2*.1);},[6,1])});
  pln(14,H,wall,0,H/2,ZB,0,0);pln(10,H,wall,-7,H/2,.6,0,Math.PI/2);pln(10,H,wall,7,H/2,.6,0,-Math.PI/2);
  pln(14,10,new THREE.MeshLambertMaterial({color:0x2a2030}),0,H,.6,Math.PI/2,0);
  bxm(14,.12,.05,0x6a4a3a,0,.06,ZB+.03);
  /* janela com a noite e a guirlanda */
  pln(1.9,1.35,new THREE.MeshBasicMaterial({map:ctex(256,184,(c,W,H2)=>{const gr=c.createLinearGradient(0,0,0,H2);gr.addColorStop(0,'#0c1233');gr.addColorStop(1,'#25356b');c.fillStyle=gr;c.fillRect(0,0,W,H2);
    c.fillStyle='#fff';for(let i=0;i<40;i++){c.globalAlpha=.3+rr()*.7;c.fillRect(rr()*W,rr()*H2*.7,1.5,1.5);}c.globalAlpha=1;
    c.fillStyle='#0a0f26';[[0,120,50],[50,100,40],[110,126,60],[180,110,76]].forEach(b=>c.fillRect(b[0],b[1],b[2],H2));c.fillStyle='#ffd27a';for(let i=0;i<14;i++)c.fillRect(rr()*W,112+rr()*60,5,6);
    c.strokeStyle='#e8e0d0';c.lineWidth=8;c.strokeRect(3,3,W-6,H2-6);c.beginPath();c.moveTo(W/2,0);c.lineTo(W/2,H2);c.moveTo(0,H2/2);c.lineTo(W,H2/2);c.stroke();})}),-2.7,1.55,ZB+.03);
  bxm(.34,1.5,.06,0xa8322e,-3.78,1.5,ZB+.06);bxm(.34,1.5,.06,0xa8322e,-1.62,1.5,ZB+.06);
  /* quadros de família na parede da direita */
  [[1.0,1.7,.42,.52,'#e8b24a'],[1.62,1.45,.5,.38,'#6fb7e8'],[2.2,1.78,.36,.46,'#d65a7a'],[1.45,1.05,.4,.3,'#7fc48a']].forEach(q=>{bxm(q[2]+.05,q[3]+.05,.04,0x4a2c1c,q[0],q[1],ZB+.03);bxm(q[2],q[3],.045,q[4],q[0],q[1],ZB+.035);
    const hd=spm(.05,0xf4e4cf,q[0],q[1]+.03,ZB+.06,1,1,.3);const bd=spm(.075,0xf4e4cf,q[0],q[1]-.09,ZB+.06,1,.8,.3);});
  /* sofá (assento a .46 m: casa com as poses sentadas do motor) */
  const SF=new THREE.Group();SF.position.set(0,0,-1.6);g.add(SF);SALA.sofa=SF;const pg=G;G=SF;
  const sm1=LM(0x9b2f46),sm2=LM(0xb8445d),sdk=LM(0x6a1e30);
  bxm(2.3,.32,.92,sdk,0,.16,0);bxm(2.3,.66,.22,sm1,0,.65,-.36);bxm(.24,.52,.92,sm1,-1.04,.58,0);bxm(.24,.52,.92,sm1,1.04,.58,0);
  bxm(.9,.14,.72,sm2,-.45,.39,.07);bxm(.9,.14,.72,sm2,.45,.39,.07);
  [[-.5,.74,-.2],[.62,.72,-.2]].forEach((p,i)=>{const c=bxm(.42,.38,.12,i?0xffd24a:0x2f9a5a,p[0],p[1],p[2]);c.rotation.z=i?-.2:.15;c.rotation.x=-.2;});
  for(const x of[-1,1])for(const z of[-.35,.35])bxm(.08,.1,.08,0x3a2418,x*1.05,.05,z);
  G=pg;
  /* tapete e mesinha */
  pln(3.4,2.2,new THREE.MeshLambertMaterial({map:ctex(256,160,(c,W,H2)=>{c.fillStyle='#8a2a36';c.fillRect(0,0,W,H2);c.strokeStyle='#e8c46a';c.lineWidth=5;c.strokeRect(8,8,W-16,H2-16);c.strokeStyle='#2f7d5a';c.lineWidth=4;c.strokeRect(20,20,W-40,H2-40);
    c.fillStyle='#e8c46a';for(let i=0;i<9;i++){c.beginPath();c.arc(40+i*22,H2/2,6,0,TAU);c.fill();}})}),0,.012,-.55,-Math.PI/2,0);
  cym(.34,.34,.05,0x5a3a26,0,.36,-.35,20);for(const [x,z] of[[-.24,-.2],[.24,-.2],[-.24,-.5],[.24,-.5]])cym(.025,.025,.34,0x3a2418,x,.17,z,8);
  /* abajur de pé (luz quente) */
  cym(.1,.12,.03,0x2b2024,-2.15,.015,-2.55,16);cym(.012,.012,1.35,0x2b2024,-2.15,.7,-2.55,8);
  const sh=new THREE.Mesh(new THREE.CylinderGeometry(.17,.26,.3,18,1,true),new THREE.MeshBasicMaterial({color:0xffcf90,side:THREE.DoubleSide}));sh.position.set(-2.15,1.5,-2.55);g.add(sh);
  const lg=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex([[0,'rgba(255,214,150,.95)'],[.4,'rgba(255,190,110,.3)'],[1,'rgba(255,170,90,0)']]),transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));lg.scale.set(1.5,1.5,1);lg.position.set(-2.15,1.48,-2.48);g.add(lg);
  const LAMP=new THREE.PointLight(0xffc27a,1.15,6.5,1.7);LAMP.position.set(-2.05,1.5,-2.2);g.add(LAMP);
  /* árvore de chão com luzinhas, bolas, estrela de palito e presentes */
  const TR=new THREE.Group();TR.position.set(2.75,0,-2.45);g.add(TR);SALA.tree=TR;SALA.treeL=[];
  cym(.1,.12,.35,0x6a3a1c,0,.18,0,10);
  const gm=LM(0x1f7a46),gm2=LM(0x2a9456);
  [[.78,.68,.3,gm],[.62,.62,.78,gm2],[.46,.58,1.22,gm],[.3,.5,1.62,gm2]].forEach(([r,h,b,m])=>{const c=new THREE.Mesh(new THREE.ConeGeometry(r,h,16),m);c.position.set(0,b+h/2,0);c.castShadow=true;TR.add(c);});
  const oc=[0xff4a3a,0xffd24a,0x4aa5ff,0xff8fc6,0xf5f5f5];
  for(let i=0;i<34;i++){const lvl=rr(),yy=.5+lvl*1.35,rad=(.72-lvl*.55)*.95,th=rr()*TAU;
    const o=new THREE.Mesh(new THREE.SphereGeometry(.045,10,8),new THREE.MeshBasicMaterial({color:oc[i%5]}));o.position.set(Math.cos(th)*rad,yy,Math.sin(th)*rad);TR.add(o);}
  for(let i=0;i<40;i++){const lvl=rr(),yy=.45+lvl*1.4,rad=(.7-lvl*.52)*1.0,th=rr()*TAU;
    const m=new THREE.Mesh(new THREE.SphereGeometry(.026,8,6),new THREE.MeshBasicMaterial({color:[0xfff0b0,0xff6a5a,0x7ad0ff,0xffd24a][i%4]}));m.position.set(Math.cos(th)*rad,yy,Math.sin(th)*rad);TR.add(m);SALA.treeL.push({m,c:m.material.color.getHex(),ph:rr()*6});}
  /* estrela feita de palitos de sorvete (um pouco torta, de propósito) */
  {const st=new THREE.Group();st.position.set(0,2.0,0);st.rotation.z=.12;TR.add(st);
   for(let k=0;k<5;k++){const s=bxm(.34,.045,.02,[0xe8c27a,0xd6a45a,0xf2d49a,0xcf9a50,0xe8c27a][k],0,0,0);G.remove(s);s.position.set(0,0,0);s.rotation.z=k*Math.PI*2/5;st.add(s);}
   const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex([[0,'rgba(255,230,160,.8)'],[.5,'rgba(255,200,120,.22)'],[1,'rgba(255,200,120,0)']]),transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));gl.scale.set(1.2,1.2,1);st.add(gl);}
  [[-.55,.18,.4,.3,.2,0xe5533d],[.5,.14,.5,.26,.22,0x3d7fd6],[-.1,.1,.62,.22,.18,0xffd24a],[.72,.2,.1,.26,.24,0x7a5cd6]].forEach(p=>{bxm(p[3],p[5]===0?.2:.22,p[4],p[5],TR.position.x+p[0],p[1],TR.position.z+p[2]);});
  const TLIGHT=new THREE.PointLight(0xffe0a8,.9,5,1.8);TLIGHT.position.set(2.2,1.4,-1.7);g.add(TLIGHT);
  /* pisca-pisca: fio em catenária no alto da parede do fundo + em volta da janela */
  SALA.fio=[];
  const fio=(x0,x1,y,sag,n,z)=>{for(let i=0;i<=n;i++){const u=i/n,x=x0+(x1-x0)*u,yy=y-sag*Math.sin(u*Math.PI);
    const b=new THREE.Mesh(new THREE.SphereGeometry(.035,10,8),new THREE.MeshBasicMaterial({color:[0xff4a3a,0xffd24a,0x4aa5ff,0xff8fc6,0x62e08a][i%5]}));b.position.set(x,yy,z);g.add(b);
    const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex([[0,'rgba(255,255,255,.7)'],[.4,'rgba(255,230,180,.25)'],[1,'rgba(255,220,160,0)']]),transparent:true,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));gl.scale.set(.32,.32,1);gl.position.copy(b.position);gl.position.z+=.02;g.add(gl);
    SALA.fio.push({b,gl,c:b.material.color.getHex(),ph:i*1.7});}};
  fio(-5.6,-.4,2.58,.3,13,ZB+.08);fio(-.4,5.6,2.58,.3,13,ZB+.08);fio(-3.7,-1.7,2.32,.12,5,ZB+.08);
  /* pontos de luz coloridos no chão perto da árvore */
  const GL=new THREE.PointLight(0xff6a5a,.28,3.5,2);GL.position.set(1.6,.6,-2.2);g.add(GL);SALA.gl=GL;
  SALA.lamp=LAMP;SALA.tl=TLIGHT;
 },
 tick(t,dt){
  /* as luzinhas piscam (fase por bulbo); o abajur "respira" de leve */
  const f=SALA.fio||[];for(let i=0;i<f.length;i++){const e=f[i],on=(Math.floor(t*1.8+e.ph)%3)!==0;e.b.material.color.setHex(on?e.c:0x2a2024);e.gl.material.opacity=on?1:.12;}
  const L=SALA.treeL||[];for(let i=0;i<L.length;i++){const e=L[i],on=(Math.floor(t*2.2+e.ph)%2)===0;e.m.material.color.setHex(on?e.c:0x302824);}
  if(SALA.lamp)SALA.lamp.intensity=1.1+.05*Math.sin(t*1.7);
 }
});
}
