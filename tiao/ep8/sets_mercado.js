/* ===== CENÁRIOS: MERCADO (caixas) + CORREDOR (laticínios) — Ep.8 "Fila do mercado" ===== */
const MK={lane:{},beltRun:{},items:{}};window.MK=MK;
const COR={};window.COR=COR;
const LZ={4:-3.6,3:-.4,2:2.8};          // z de cada fila (caixas 4, 3 e 2)
const P1=(w,h,mat,x,y,z,rx,ry,rz)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);m.receiveShadow=true;G.add(m);return m};
const TXT=(w,h,fn)=>new THREE.MeshLambertMaterial({map:ctex(w,h,fn)});
const BAS=(w,h,fn)=>new THREE.MeshBasicMaterial({map:ctex(w,h,fn)});
function rrect(c,x,y,w,h,r){c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);}
const tileTex=(a,b)=>ctex(256,256,(c,W,H)=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){c.fillStyle=(i+j)%2?(a||'#d9d6cc'):(b||'#ece9e0');c.fillRect(i*64,j*64,64,64);}
  c.strokeStyle='rgba(0,0,0,.13)';c.lineWidth=2;for(let k=0;k<=4;k++){c.beginPath();c.moveTo(k*64,0);c.lineTo(k*64,H);c.moveTo(0,k*64);c.lineTo(W,k*64);c.stroke();}
  const r=rnd(3);for(let i=0;i<60;i++){c.fillStyle='rgba(255,255,255,.18)';c.fillRect(r()*W,r()*H,10+r()*26,3);}},[8,8]);
/* prateleira cheia de produtos coloridos */
function prodTex(seed,w,h,rows){return ctex(w,h,(c,W,H)=>{c.fillStyle='#f3efe6';c.fillRect(0,0,W,H);const r=rnd(seed);const rh=H/rows;
  const pal=['#e5533d','#ffcf2e','#3d7fd6','#2fa86a','#ff8a3d','#9a5ad6','#ffffff','#ff6f91','#2fa6a0'];
  for(let j=0;j<rows;j++){const by=(j+1)*rh-8;let x=5;while(x<W-12){const pw=20+r()*26,ph=rh*(.5+r()*.38),col=pal[Math.floor(r()*pal.length)],k=r();c.fillStyle=col;
    if(k<.34){rrect(c,x,by-ph,pw,ph,6);c.fill();}else if(k<.7){c.fillRect(x,by-ph,pw,ph);c.fillStyle='rgba(255,255,255,.6)';c.fillRect(x+3,by-ph+ph*.3,pw-6,ph*.26);}
    else{c.fillRect(x+pw*.2,by-ph,pw*.6,ph);c.fillRect(x+pw*.38,by-ph-9,pw*.24,10);}
    c.fillStyle='rgba(0,0,0,.12)';c.fillRect(x,by-4,pw,4);x+=pw+3;}
   c.fillStyle='#aeb4bf';c.fillRect(0,by,W,8);c.fillStyle='rgba(0,0,0,.18)';c.fillRect(0,by+8,W,2);}
  c.strokeStyle='#8f96a3';c.lineWidth=5;c.strokeRect(0,0,W,H);});}
const signTex=(txt,bg,fg,w,h,fs)=>ctex(w,h,(c,W,H)=>{c.fillStyle=bg;rrect(c,0,0,W,H,Math.min(W,H)*.14);c.fill();c.strokeStyle='#14101a';c.lineWidth=7;rrect(c,3,3,W-6,H-6,Math.min(W,H)*.14);c.stroke();c.fillStyle=fg;c.font=`700 ${fs||Math.round(H*.5)}px Fredoka,Arial Black,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(txt,W/2,H/2+3);});
function lightBars(H,zs,xs){for(const z of zs)for(const x of xs){const m=new THREE.Mesh(new THREE.BoxGeometry(2.4,.05,.28),new THREE.MeshBasicMaterial({color:0xfffdf0}));m.position.set(x,H-.04,z);G.add(m);}}
/* ---------- uma fila (caixa) ---------- */
function mkLane(g,Z,num,open){
  const L=new THREE.Group();g.add(L);const prev=G;G=L;
  bxm(1.5,.95,1.1,0xf4f4f2,-4.35,.475,Z);bxm(1.56,.06,1.16,0x2a2f3a,-4.35,.98,Z);bxm(1.5,.2,.04,0xd6402c,-4.35,.5,Z+.56);    // balcão
  bxm(.42,.32,.06,0x1a1f2a,-4.05,1.22,Z+.2).rotation.x=-.25;                                                                   // tela
  bxm(.34,.02,.22,0xff3a3a,-3.85,1.02,Z-.05);                                                                                 // leitor
  bxm(.28,.12,.2,0x3a3f4a,-4.7,1.07,Z+.1);                                                                                    // maquininha
  // esteira
  bxm(2.7,.74,.5,0xcfd4da,-2.3,.37,Z-.46);bxm(2.7,.04,.06,0xd6402c,-2.3,.78,Z-.2);
  const beltMat=new THREE.MeshLambertMaterial({map:ctex(256,32,(c,W,H)=>{c.fillStyle='#2b2630';c.fillRect(0,0,W,H);c.fillStyle='#3a343f';for(let i=0;i<16;i++)c.fillRect(i*16,0,8,H);},[3,1])});
  const belt=P1(2.6,.46,beltMat,-2.3,.806,Z-.46,-Math.PI/2,0);belt.receiveShadow=true;L.belt=belt;
  bxm(.06,.18,.06,0xff9d2e,-1.2,.88,Z-.46);                                                                                    // separador
  // plaquinha pendurada
  cym(.012,.012,.8,0x444,-4.35,3.35,Z,6);
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(.78,.78),new THREE.MeshBasicMaterial({map:signTex(String(num),open?'#d6402c':'#6a6f78','#fff',128,128,92),side:THREE.DoubleSide}));sg.position.set(-4.35,2.82,Z);L.add(sg);
  const sg2=new THREE.Mesh(new THREE.PlaneGeometry(1.4,.34),new THREE.MeshBasicMaterial({map:signTex(open?'CAIXA ABERTO':'FECHADO',open?'#2f8f5b':'#d6402c','#fff',256,64,36),side:THREE.DoubleSide}));sg2.position.set(-4.35,2.38,Z);L.add(sg2);
  // itens na esteira
  const it=new THREE.Group();const cols=[0xe5533d,0xffcf2e,0x3d7fd6,0x2fa86a,0xff8a3d,0x9a5ad6,0xff6f91];
  for(let i=0;i<7;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.16+(i%3)*.05,.16+(i%2)*.1,.14),toon(cols[i]));ink(m,.008);m.position.set(-1.5-i*.33,.92,Z-.46);m.castShadow=true;it.add(m);}
  it.visible=false;L.add(it);MK.items[num]=it;MK.lane[num]=L;
  if(!open){// corrente + postes
    for(const x of[-.4,.7])cym(.03,.03,.9,0xd6402c,x,.45,Z+.9,8);
    const ch=new THREE.Mesh(new THREE.BoxGeometry(1.1,.02,.02),toon(0xdddddd));ch.position.set(.15,.82,Z+.9);L.add(ch);}
  G=prev;return L;}
mkSet('mercado',{sky:false,bg:0xdfe6ee,fog:[0xe9eef3,34,90],hemi:[0xffffff,0xbfc3cb,.74],sunC:0xfff4e0,sunI:.5,rim:[0xd8e6ff,.16],fill:[0xfff2e0,.3],sunOff:[3,9,6],part:{c:0xffffff,s:.035,kind:'dust'},
 groundY:()=>0,
 build(g){
  const XL=-7.5,XR=7.5,ZB=-6.4,ZF=7.2,H=3.9;
  P1(15,13.6,new THREE.MeshLambertMaterial({map:tileTex('#f2c79a','#fde9c4')}),0,0,(ZB+ZF)/2,-Math.PI/2,0);
  P1(15,13.6,new THREE.MeshLambertMaterial({color:0xcfe3f5}),0,H,(ZB+ZF)/2,Math.PI/2,0);
  lightBars(H,[-4.5,-1.5,1.5,4.5],[-5,-1.7,1.7,5]);
  const wall=new THREE.MeshLambertMaterial({color:0x8fd8cc});const wallB=new THREE.MeshLambertMaterial({color:0xffd978});
  P1(15,H,wall,0,H/2,ZB,0,0);P1(15,H,wall,0,H/2,ZF,0,Math.PI);P1(13.6,H,wallB,XL,H/2,(ZB+ZF)/2,0,Math.PI/2);P1(13.6,H,wallB,XR,H/2,(ZB+ZF)/2,0,-Math.PI/2);
  // faixa vermelha + letreiro
  P1(15,.5,new THREE.MeshLambertMaterial({color:0xd6402c}),0,3.35,ZB+.02,0,0);
  P1(5.2,.9,TXT(520,90,(c,W,H2)=>{c.fillStyle='#ffe14d';rrect(c,0,0,W,H2,18);c.fill();c.strokeStyle='#14101a';c.lineWidth=7;rrect(c,3,3,W-6,H2-6,18);c.stroke();c.fillStyle='#d6402c';c.font='700 56px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('HIPER ECONOMIZA',W/2,H2/2+3);}),0,2.7,ZB+.04,0,0);
  // gôndolas no fundo
  for(let i=0;i<4;i++){const x=-5.6+i*3.7;bxm(3.3,2.05,.6,0xe8e4dc,x,1.025,ZB+.55);P1(3.1,1.85,new THREE.MeshLambertMaterial({map:prodTex(11+i,310,185,5)}),x,1.02,ZB+.86,0,0);}
  // geladeiras no lado esquerdo
  bxm(.7,2.0,5,0xcfe6f2,XL+.4,1.0,-1.5);P1(4.8,1.8,TXT(240,90,(c,W,H2)=>{c.fillStyle='#bfe9ff';c.fillRect(0,0,W,H2);const r=rnd(8);for(let i=0;i<14;i++){c.fillStyle=['#fff','#ffcf2e','#e5533d','#3d7fd6'][i%4];c.fillRect(6+i*16,10+r()*30,12,30+r()*20);}}),XL+.76,1.0,-1.5,0,Math.PI/2);
  // balcão de doces perto das filas (direita)
  bxm(.5,1.3,1.8,0xd6402c,XR-.8,.65,1.2);P1(1.7,1.0,TXT(170,100,(c,W,H2)=>{c.fillStyle='#fff3c8';c.fillRect(0,0,W,H2);const r=rnd(4);for(let i=0;i<40;i++){c.fillStyle=['#ff6f91','#ffcf2e','#3d7fd6','#2fa86a'][i%4];c.fillRect((i%10)*17+3,Math.floor(i/10)*24+8,13,18);}}),XR-.54,.75,1.2,0,-Math.PI/2);
  // cestinhas empilhadas
  for(let i=0;i<4;i++)bxm(.5,.12,.4,0x2f8f5b,XR-1.1,.1+i*.1,3.5);
  // faixa de piso e setas
  P1(.18,12,new THREE.MeshBasicMaterial({color:0xffc928}),-6.4,.012,0,-Math.PI/2,0);
  // ----- cor e detalhes: cartazes, bandeirolas, plantas, cestas -----
  const posterTex=(seed)=>ctex(160,220,(c,W,H)=>{const r=rnd(seed),pal=['#e5533d','#ffcf2e','#3d7fd6','#2fa86a','#ff8a3d','#9a5ad6','#ff6f91'];
    c.fillStyle=pal[Math.floor(r()*pal.length)];rrect(c,0,0,W,H,14);c.fill();c.fillStyle='#fff7e0';rrect(c,10,10,W-20,H-20,10);c.fill();
    c.fillStyle=pal[Math.floor(r()*pal.length)];c.beginPath();c.arc(W/2,H*.4,46+r()*12,0,6.3);c.fill();c.fillStyle=pal[Math.floor(r()*pal.length)];c.beginPath();c.arc(W/2+18,H*.4-12,16,0,6.3);c.fill();
    c.fillStyle='#14101a';c.fillRect(24,H*.72,W-48,10);c.fillRect(24,H*.82,(W-48)*.6,10);c.strokeStyle='#14101a';c.lineWidth=5;rrect(c,3,3,W-6,H-6,14);c.stroke();});
  const poster=(x,y,z,ry,w,h,seed)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:posterTex(seed)}));m.position.set(x,y,z);m.rotation.y=ry;g.add(m);};
  [-6.3,-4.1,4.1,6.3].forEach((x,i)=>poster(x,2.9,ZB+.04,0,.9,1.2,40+i));
  [-5,-2.6,0,2.6,5].forEach((z,i)=>{poster(XL+.04,2.55,z,Math.PI/2,.8,1.05,50+i);poster(XR-.04,2.55,z,-Math.PI/2,.8,1.05,60+i);});
  const pcols=[0xe5533d,0xffcf2e,0x3d7fd6,0x2fa86a,0xff8a3d,0x9a5ad6,0xff6f91];
  for(let i=0;i<26;i++){const x=-6.6+i*.52,tri=new THREE.Mesh(new THREE.CircleGeometry(.17,3),new THREE.MeshBasicMaterial({color:pcols[i%7],side:THREE.DoubleSide}));tri.position.set(x,3.52-.06*Math.sin(i*.5),-1.95);tri.rotation.z=Math.PI/2*3;g.add(tri);}
  bxm(13.4,.012,.012,0x444444,0,3.7,-1.95);
  const plant=(x,z,sc)=>{const p=cym(.2*sc,.15*sc,.34*sc,0xd6402c,x,.17*sc,z,14);const f1=new THREE.Mesh(new THREE.SphereGeometry(.34*sc,14,10),toon(0x2fa86a));f1.position.set(x,.62*sc,z);ink(f1,.012);g.add(f1);const f2=new THREE.Mesh(new THREE.SphereGeometry(.24*sc,12,9),toon(0x56c97a));f2.position.set(x+.14*sc,.92*sc,z-.05);g.add(f2);};
  plant(XR-.7,-4.6,1.2);plant(XL+.7,5.6,1.2);plant(XR-.7,6.3,1);plant(XL+.7,-5.7,1);
  bxm(.5,.05,.5,0xffcf2e,XR-1.1,.03,3.5);
  // filas
  mkLane(g,LZ[4],4,true);mkLane(g,LZ[3],3,true);mkLane(g,LZ[2],2,false);
  // caixa de som (aviso)
  MK.pa=new THREE.Group();MK.pa.position.set(-1.2,3.7,-1.9);g.add(MK.pa);{const b=new THREE.Mesh(new THREE.BoxGeometry(.4,.28,.3),toon(0xe8e8ee));ink(b,.012);MK.pa.add(b);const co=new THREE.Mesh(new THREE.CircleGeometry(.1,16),new THREE.MeshBasicMaterial({color:0x222}));co.position.set(0,0,.155);MK.pa.add(co);
   MK.paGlow=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex([[0,'rgba(255,230,120,1)'],[.4,'rgba(255,200,80,.5)'],[1,'rgba(255,200,80,0)']]),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));MK.paGlow.scale.set(1.2,1.2,1);MK.paGlow.position.z=.2;MK.paGlow.visible=false;MK.pa.add(MK.paGlow);}
  MK.paT=-9;
 },
 tick(t,dt){if(window.PART&&PART.pts)PART.pts.visible=false;
  for(const n in MK.lane){const L=MK.lane[n];if(MK.beltRun[n]){L.belt.material.map.offset.x-=dt*.9;}}
  for(const n in MK.items){const it=MK.items[n];if(it.visible&&MK.beltRun[n]){it.children.forEach((m,i)=>{m.position.x+=dt*.7;if(m.position.x>-1.15)m.position.x=-3.45;});}}
  if(MK.paGlow){const k=Math.max(0,1-(t-MK.paT)/1.4);MK.paGlow.visible=k>0&&MK.paT>0;MK.paGlow.material.opacity=k*(.6+.4*Math.sin(t*16));}}
});
/* ---------- CORREDOR 4 · LATICÍNIOS ---------- */
mkSet('corredor',{sky:false,bg:0xdfe6ee,fog:[0xe9eef3,30,80],hemi:[0xffffff,0xbfc3cb,.74],sunC:0xfff4e0,sunI:.5,rim:[0xd8e6ff,.16],fill:[0xfff2e0,.3],sunOff:[3,9,6],part:{c:0xffffff,s:.035,kind:'dust'},
 groundY:()=>0,
 build(g){
  const XL=-9,XR=9,ZB=-5.2,ZF=7.2,H=3.9;
  P1(18,12.4,new THREE.MeshLambertMaterial({map:tileTex('#6fb5e0','#bfe1f5')}),0,0,(ZB+ZF)/2,-Math.PI/2,0);
  P1(18,12.4,new THREE.MeshLambertMaterial({color:0xd9ddf7}),0,H,(ZB+ZF)/2,Math.PI/2,0);
  lightBars(H,[-3,0,3],[-6,-2,2,6]);
  const wall=new THREE.MeshLambertMaterial({color:0xb9b5f2});
  P1(18,H,wall,0,H/2,ZB,0,0);P1(18,H,wall,0,H/2,ZF,0,Math.PI);P1(12.4,H,wall,XL,H/2,(ZB+ZF)/2,0,Math.PI/2);P1(12.4,H,wall,XR,H/2,(ZB+ZF)/2,0,-Math.PI/2);
  // parede de geladeiras (laticínios) no fundo, com prateleiras de potes
  bxm(17,2.5,.9,0xcfe6f2,0,1.25,ZB+.5);
  P1(16.6,2.2,TXT(1000,140,(c,W,H2)=>{c.fillStyle='#8fcdf0';c.fillRect(0,0,W,H2);const r=rnd(21);
    for(let j=0;j<3;j++){const by=(j+1)*H2/3-5;for(let x=8;x<W-30;x+=26){const hgt=26+r()*10,col=['#ffffff','#ffd24a','#ff7a8a','#ffffff','#7be3a0'][Math.floor(r()*5)];
      if(j===1&&x>470&&x<530)continue;                    // buraco da prateleira do requeijão (o último pote está no pedestal)
      c.fillStyle=col;rrect(c,x,by-hgt,20,hgt,5);c.fill();c.fillStyle=['#3d7fd6','#e5533d','#2fa86a'][Math.floor(r()*3)];c.fillRect(x,by-hgt,20,7);}
      c.fillStyle='#9aa7bd';c.fillRect(0,by,W,5);}
    c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.moveTo(0,0);c.lineTo(160,0);c.lineTo(0,140);c.fill();}),0,1.25,ZB+.97,0,0);
  P1(3.4,.5,TXT(340,50,(c,W,H2)=>{c.fillStyle='#3d7fd6';rrect(c,0,0,W,H2,12);c.fill();c.fillStyle='#fff';c.font='700 30px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('LATICÍNIOS · CORREDOR 4',W/2,H2/2+2);}),0,3.1,ZB+.97,0,0);
  // gôndolas laterais baixas (esquerda / direita) para dar profundidade
  for(const s of[-1,1]){bxm(.7,1.15,6,0xe8e4dc,s*7.6,.575,1.5);P1(5.8,1.0,new THREE.MeshLambertMaterial({map:prodTex(31+s,300,100,3)}),s*7.23,.62,1.5,0,-s*Math.PI/2);}
  // faixa "oferta relâmpago" no teto
  const bn=new THREE.Mesh(new THREE.PlaneGeometry(6,1.0),new THREE.MeshBasicMaterial({map:ctex(600,100,(c,W,H2)=>{c.fillStyle='#ffe14d';rrect(c,0,0,W,H2,18);c.fill();for(let i=0;i<12;i++){c.fillStyle='#d6402c';c.fillRect(i*52,0,26,10);c.fillRect(i*52+26,H2-10,26,10);}c.strokeStyle='#14101a';c.lineWidth=7;rrect(c,3,3,W-6,H2-6,18);c.stroke();c.fillStyle='#d6402c';c.font='700 58px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('OFERTA RELÂMPAGO!',W/2,H2/2+3);}),side:THREE.DoubleSide}));bn.position.set(0,3.25,-1.6);g.add(bn);COR.banner=bn;
  // pedestal com o ÚLTIMO requeijão
  const ped=new THREE.Group();ped.position.set(0,0,0);g.add(ped);{const b=new THREE.Mesh(new THREE.CylinderGeometry(.34,.4,.9,24),toon(0xe5533d));ink(b,.014);b.position.y=.45;ped.add(b);const t=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.05,24),toon(0xffe14d));t.position.y=.92;ink(t,.012);ped.add(t);
   const st=P1(.6,.3,TXT(160,80,(c,W,H2)=>{c.fillStyle='#fff';rrect(c,0,0,W,H2,12);c.fill();c.fillStyle='#d6402c';c.font='700 46px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('R$3,99',W/2,H2/2+3);}),0,.5,.36,0,0);st.parent.remove(st);ped.add(st);}
  COR.spot=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex([[0,'rgba(255,245,200,.95)'],[.5,'rgba(255,230,150,.35)'],[1,'rgba(255,230,150,0)']]),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));COR.spot.scale.set(1.8,1.8,1);COR.spot.position.set(0,1.25,0);g.add(COR.spot);
  // rolo de papel (bola de feno do duelo)
  COR.roll=new THREE.Group();{const r=new THREE.Mesh(new THREE.CylinderGeometry(.12,.12,.2,16),toon(0xffffff));r.rotation.x=Math.PI/2;ink(r,.01);COR.roll.add(r);}COR.roll.position.set(-7,.14,2.6);g.add(COR.roll);COR.rollOn=false;
 },
 tick(t,dt){if(window.PART&&PART.pts)PART.pts.visible=false;
  if(COR.rollOn){COR.roll.position.x+=dt*1.7;COR.roll.rotation.z-=dt*13;if(COR.roll.position.x>8)COR.roll.position.x=-7;}
  if(COR.spot)COR.spot.material.opacity=.75+.25*Math.sin(t*3);}
});
