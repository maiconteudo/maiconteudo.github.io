/* ===== CENÁRIO: GARAGEM DO MARCÃO — Ep.7 ===== */
const GAR={};window.GAR=GAR;
const P1=(w,h,mat,x,y,z,rx,ry,rz)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);m.receiveShadow=true;G.add(m);return m};
const TXT=(w,h,fn)=>new THREE.MeshLambertMaterial({map:ctex(w,h,fn)});
const BAS=(w,h,fn)=>new THREE.MeshBasicMaterial({map:ctex(w,h,fn)});
function rrect(c,x,y,w,h,r){c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);}
/* holerite (texto grande e legível) */
GAR.holTex=ctex(512,700,(c,W,H)=>{c.fillStyle='#fffdf4';c.fillRect(0,0,W,H);c.fillStyle='#1b3a6b';c.fillRect(0,0,W,86);c.fillStyle='#fff';c.font='700 56px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('HOLERITE',W/2,46);
  c.textAlign='left';c.fillStyle='#233044';c.font='600 34px Fredoka,Arial,sans-serif';
  const rows=[['SALÁRIO BRUTO','2.500,00'],['INSS','- 187,50'],['IRRF','- 0,00'],['OUTROS','- ???'],['VALE-TRANSP.','- 150,00'],['LÍQUIDO','2.162,50']];
  rows.forEach((r,i)=>{const y=150+i*84;if(r[0]==='OUTROS'){c.fillStyle='#ffe3df';c.fillRect(14,y-36,W-28,64);c.fillStyle='#c0392b';}else if(r[0]==='LÍQUIDO'){c.fillStyle='#dff5df';c.fillRect(14,y-36,W-28,64);c.fillStyle='#1f6b34';}else c.fillStyle='#233044';
    c.font='700 34px Fredoka,Arial,sans-serif';c.textAlign='left';c.fillText(r[0],30,y);c.textAlign='right';c.fillText(r[1],W-30,y);});
  c.strokeStyle='#9aa7bd';c.lineWidth=3;c.strokeRect(6,6,W-12,H-12);c.fillStyle='#8a94a8';c.font='600 22px Fredoka,Arial,sans-serif';c.textAlign='center';c.fillText('letra miúda: consulte o RH',W/2,H-34);});
mkSet('garagem',{sky:false,bg:0x2c2218,fog:[0x3a2c20,28,70],hemi:[0xfff0d8,0x8a6a48,.9],sunC:0xffe6b8,sunI:.7,rim:[0xbfd8ff,.2],fill:[0xffe9cc,.3],sunOff:[3,8,6],part:{c:0xffe9b0,s:.05,kind:'dust'},
 groundY:()=>0,
 build(g){
  const XL=-6.2,XR=6.2,ZB=-5.2,ZF=6.6,H=3.2;
  // piso de concreto com manchas e faixa amarela
  const conc=ctex(256,256,(c,W,H2)=>{c.fillStyle='#8f8a82';c.fillRect(0,0,W,H2);const r=rnd(9);for(let i=0;i<500;i++){c.fillStyle=r()<.5?'rgba(0,0,0,.07)':'rgba(255,255,255,.06)';c.fillRect(r()*W,r()*H2,2+r()*9,2+r()*6);}
    c.fillStyle='rgba(30,24,20,.35)';c.beginPath();c.ellipse(70,150,36,22,.4,0,TAU);c.fill();c.beginPath();c.ellipse(190,70,22,14,.1,0,TAU);c.fill();
    c.strokeStyle='rgba(0,0,0,.28)';c.lineWidth=2;c.strokeRect(0,0,W,H2);},[6,6]);
  P1(14,12.5,new THREE.MeshLambertMaterial({map:conc}),0,0,(ZB+ZF)/2,-Math.PI/2,0);
  bxm(.2,.01,10,0xffc928,-1.9,.006,0.4);bxm(.2,.01,10,0xffc928,1.9,.006,0.4);
  P1(14,12.5,new THREE.MeshLambertMaterial({color:0xcfc7b8}),0,H,(ZB+ZF)/2,Math.PI/2,0);
  // vigas do teto
  for(let i=0;i<5;i++)bxm(.16,.2,12.5,0x7a634a,-5+i*2.5,H-.1,(ZB+ZF)/2);
  // paredes: tijolo/reboco quente
  const wall=new THREE.MeshLambertMaterial({map:ctex(256,256,(c,W,H2)=>{c.fillStyle='#d9b98a';c.fillRect(0,0,W,H2);const r=rnd(5);for(let i=0;i<260;i++){c.fillStyle=r()<.5?'rgba(120,80,40,.08)':'rgba(255,255,255,.07)';c.fillRect(r()*W,r()*H2,6+r()*30,3+r()*8);}
    c.fillStyle='#b58f5e';c.fillRect(0,H2*.86,W,H2*.14);c.strokeStyle='rgba(90,60,30,.18)';c.lineWidth=2;for(let y=0;y<H2*.86;y+=32){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke();}},[5,1])});
  P1(14,H,wall,0,H/2,ZB,0,0);P1(14,H,wall,0,H/2,ZF,0,Math.PI);P1(12.5,H,wall,XL,H/2,(ZB+ZF)/2,0,Math.PI/2);P1(12.5,H,wall,XR,H/2,(ZB+ZF)/2,0,-Math.PI/2);
  // ===== portão de enrolar (parede esquerda) =====
  const door=ctex(256,256,(c,W,H2)=>{c.fillStyle='#2f9a9a';c.fillRect(0,0,W,H2);for(let y=0;y<H2;y+=16){c.fillStyle=(y/16)%2?'#2a8c8c':'#36a8a8';c.fillRect(0,y,W,14);c.fillStyle='rgba(0,0,0,.22)';c.fillRect(0,y+14,W,2);}},[1,1]);
  P1(5.6,2.7,new THREE.MeshLambertMaterial({map:door}),XL+.04,1.35,0.2,0,Math.PI/2);
  bxm(.1,2.8,.2,0x5a4a3a,XL+.06,1.4,-2.7);bxm(.1,2.8,.2,0x5a4a3a,XL+.06,1.4,3.1);bxm(.1,.2,5.8,0x5a4a3a,XL+.06,2.8,.2);
  // frestas de luz do portão
  P1(5.4,.16,new THREE.MeshBasicMaterial({color:0xfff2c0}),XL+.07,.1,.2,0,Math.PI/2);
  // ===== parede do fundo: pegboard de ferramentas + prateleira + bancada =====
  P1(3.6,1.7,TXT(360,170,(c,W,H2)=>{c.fillStyle='#c79a5a';c.fillRect(0,0,W,H2);c.fillStyle='rgba(60,35,10,.35)';for(let x=10;x<W;x+=22)for(let y=10;y<H2;y+=22){c.beginPath();c.arc(x,y,2.2,0,TAU);c.fill();}
    const tool=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h);};tool(30,26,10,92,'#444');tool(26,18,18,18,'#d6402c');tool(66,36,70,10,'#555');tool(66,32,16,18,'#d6402c');tool(160,24,12,100,'#777');tool(150,24,32,12,'#aaa');
    tool(210,40,60,12,'#333');tool(210,26,14,40,'#e5b33d');tool(296,24,12,96,'#555');tool(288,20,28,14,'#2a8c8c');tool(60,92,80,8,'#aaa');tool(60,98,12,26,'#d6402c');
    c.strokeStyle='#e8d6b0';c.lineWidth=3;c.strokeRect(2,2,W-4,H2-4);}),-.6,1.95,ZB+.025);
  // placa "Garagem do Marcão"
  P1(2.2,.46,TXT(300,64,(c,W,H2)=>{c.fillStyle='#2a8c8c';rrect(c,0,0,W,H2,10);c.fill();c.fillStyle='#fff7e0';c.font='700 36px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('GARAGEM DO MARCÃO',W/2,H2/2+2);}),-.6,2.95,ZB+.03);
  // prateleira de ferro com caixas (esquerda do fundo)
  const shelf=(x)=>{for(const dx of[-.6,.6])bxm(.06,2.3,.5,0x6a7480,x+dx,1.15,ZB+.4);for(const y of[.3,.95,1.6,2.25])bxm(1.3,.05,.5,0x8a929c,x,y,ZB+.4);};
  shelf(-4.3);
  const boxes=[[-4.7,.52,0xc9964e,.45,.4],[-4.2,.5,0xb8843c,.5,.36],[-3.8,.52,0xd8a860,.34,.4],[-4.55,1.18,0xb8843c,.5,.4],[-4.0,1.2,0xc9964e,.4,.34],[-4.5,1.83,0xd8a860,.4,.4],[-4.0,1.85,0xb8843c,.5,.38]];
  boxes.forEach(b=>bxm(b[3],b[4],.38,b[2],b[0],b[1],ZB+.42));
  cym(.09,.09,.2,0xe5533d,-3.75,1.1,ZB+.38,10);cym(.09,.09,.2,0x3d7fd6,-3.55,1.1,ZB+.38,10);cym(.09,.09,.2,0xffe14d,-3.35,2.4,ZB+.38,10);
  // bancada de trabalho (centro-direita) — onde fica a lâmpada
  bxm(2.4,.12,.9,0xa87c4a,1.2,.92,ZB+.62);for(const dx of[-1.1,1.1])bxm(.12,.9,.8,0x6a4a2a,1.2+dx,.45,ZB+.62);bxm(2.3,.06,.8,0x8a6238,1.2,.4,ZB+.62);
  bxm(.5,.3,.4,0x3a3f4a,.4,1.13,ZB+.5);// caixa de ferramentas
  bxm(.46,.05,.34,0xd6402c,.4,1.3,ZB+.5);
  cym(.11,.11,.03,0x222,2.0,.99,ZB+.5,14);cym(.05,.05,.3,0x888,2.0,1.15,ZB+.5,8);// morsa/alicate simplificado
  // pendrive (marca do gênio anterior)
  const PD=new THREE.Group();PD.position.set(1.9,.985,ZB+.95);g.add(PD);GAR.pen=PD;PD.scale.setScalar(2.4);const prevG=G;G=PD;
  bxm(.1,.025,.045,0x2a3550,0,.013,0);bxm(.04,.02,.03,0xc9d2de,-.07,.013,0);const pled=new THREE.Mesh(new THREE.SphereGeometry(.008,8,6),new THREE.MeshBasicMaterial({color:0x6af0ff}));pled.position.set(.03,.03,0);PD.add(pled);GAR.penLed=pled;G=prevG;
  // lâmpada mágica (sobre a bancada)
  const LP=new THREE.Group();LP.position.set(1.2,.98,ZB+.7);g.add(LP);GAR.lamp=LP;const mg=matGold;
  const body=new THREE.Mesh(new THREE.SphereGeometry(.13,22,14),mg);body.scale.set(1.35,.62,.9);body.position.y=.09;body.castShadow=true;LP.add(body);
  const base=new THREE.Mesh(new THREE.CylinderGeometry(.06,.085,.04,16),mg);base.position.y=.02;LP.add(base);
  const lid=new THREE.Mesh(new THREE.SphereGeometry(.07,14,10),mg);lid.scale.set(1,.55,1);lid.position.y=.17;LP.add(lid);const kn=new THREE.Mesh(new THREE.SphereGeometry(.025,10,8),mg);kn.position.y=.22;LP.add(kn);
  const sp=new THREE.Mesh(new THREE.CylinderGeometry(.015,.04,.2,10),mg);sp.rotation.z=-1.05;sp.position.set(.2,.14,0);LP.add(sp);
  const hd=new THREE.Mesh(new THREE.TorusGeometry(.07,.014,8,16,Math.PI*1.4),mg);hd.position.set(-.18,.1,0);hd.rotation.z=-.5;LP.add(hd);
  GAR.glow=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex([[0,'rgba(120,230,255,1)'],[.3,'rgba(120,200,255,.55)'],[1,'rgba(120,200,255,0)']]),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));GAR.glow.scale.set(.1,.1,1);GAR.glow.position.set(.2,.2,0);GAR.glow.visible=false;LP.add(GAR.glow);
  GAR.lampXYZ=()=>[LP.position.x,LP.position.y,LP.position.z];
  // ===== lado direito: geladeira velha, bicicleta, pneus, caixas =====
  bxm(.8,1.7,.8,0xe8e4dc,XR-.8,.85,-2.9);bxm(.04,.9,.05,0x8a929c,XR-1.21,1.2,-2.55);bxm(.04,.5,.05,0x8a929c,XR-1.21,.45,-2.55);bxm(.8,.02,.8,0xaaa,XR-.8,1.3,-2.9);
  P1(.5,.2,TXT(120,50,(c,W,H2)=>{c.fillStyle='#d6402c';c.fillRect(0,0,W,H2);c.fillStyle='#fff';c.font='700 24px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('GELADA',W/2,H2/2+2);}),XR-1.205,1.55,-2.9,0,-Math.PI/2);
  for(let i=0;i<4;i++)cym(.32,.32,.2,0x2b2530,XR-.7,.12+i*.2,0.8,18);
  GAR.bike=buildGoldBike();GAR.bike.scale.setScalar(.95);GAR.bike.position.set(XR-.5,0,2.5);GAR.bike.rotation.y=-Math.PI/2+.3;g.add(GAR.bike);
  bxm(.8,.6,.7,0xc9964e,XR-.7,.3,-4.4);bxm(.7,.5,.6,0xb8843c,XR-.7,.85,-4.4);bxm(.6,.45,.6,0xd8a860,XR-1.4,.22,-4.5);
  // ===== itens soltos =====
  cym(.16,.14,.3,0x3d7fd6,-5.3,.15,-1.0,16);cym(.01,.01,1.4,0x9a7a4a,-5.3,.9,-1.0,6);// balde + vassoura
  bxm(.5,.35,.4,0xc9964e,-5.2,.18,1.6);bxm(.44,.3,.4,0xb8843c,-5.1,.5,1.6);
  cym(.13,.13,.2,0xffe14d,-5.4,.1,-2.0,12);cym(.13,.13,.2,0xe5533d,-5.2,.1,-2.2,12);
  // lâmpada de teto + cone de luz
  cym(.005,.005,.5,0x222,0,H-.25,-.5,4);const bulb=new THREE.Mesh(new THREE.SphereGeometry(.09,12,10),new THREE.MeshBasicMaterial({color:0xfff3c0}));bulb.position.set(0,H-.55,-.5);g.add(bulb);GAR.bulb=bulb;
  const bg=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex([[0,'rgba(255,240,180,.9)'],[.4,'rgba(255,220,140,.3)'],[1,'rgba(255,220,140,0)']]),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));bg.scale.set(1.4,1.4,1);bg.position.copy(bulb.position);g.add(bg);GAR.bulbGlow=bg;
  // bagunça (caos do gancho): caixas caídas, aparece só quando GAR.chaos(true)
  GAR.chaosG=new THREE.Group();g.add(GAR.chaosG);{const prev=G;G=GAR.chaosG;
    bxm(.5,.4,.4,0xc9964e,-3.0,.2,-.3,.6);bxm(.4,.3,.4,0xb8843c,-2.7,.15,-.9,-.4);bxm(.4,.3,.35,0xd8a860,2.6,.15,-.8,.9);cym(.12,.12,.2,0xe5533d,-2.2,.1,.4,12).rotation.z=1.4;cym(.12,.12,.2,0x3d7fd6,3.2,.1,.2,12).rotation.z=1.2;
    for(let i=0;i<6;i++)P1(.2,.28,new THREE.MeshLambertMaterial({color:0xfffdf4,side:THREE.DoubleSide}),-3.4+i*1.35,.012+i*.001,-.2+((i*7)%5)*.3,-Math.PI/2,0,i);G=prev;}
  GAR.chaosG.visible=false;
  GAR.chaos=v=>{GAR.chaosG.visible=!!v;};
  GAR.bulbOn=v=>{GAR.bulb.material.color.setHex(v?0xfff3c0:0x6a5a40);GAR.bulbGlow.visible=!!v;};
 },
 tick(t,dt){if(window.PART&&PART.pts)PART.pts.visible=false;
  if(GAR.flick){const k=(Math.sin(t*61)>.2?1:.35);GAR.bulb.material.color.setRGB(1*k,.95*k,.75*k);GAR.bulbGlow.material.opacity=k;}else{GAR.bulbGlow.material.opacity=1;}
  if(GAR.penLed)GAR.penLed.material.color.setHex(Math.sin(t*5)>0?0x6af0ff:0x1a4a55);}
});
