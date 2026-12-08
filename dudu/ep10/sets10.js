/* ===== MERCADO10 — "Hiper Economiza" do Ep.10: corredor central LONGO, padaria lá no fundo, portas de vidro na entrada =====
   Eixo z: entrada em z=+11, padaria em z=-13 (24 m). Corredor central entre x=-2.9 e x=+2.9. Depende de sets_mercado.js (P1, signTex, tileTex, prodTex, lightBars, rrect, TXT)
   e de props10.js (PAL10). Os "pontos de gag" estão em M10.pt (coordenadas usadas pelas cenas). */
const M10={doorK:0,music:false,notes:[],nt:0,pt:{}};window.M10=M10;
(function(){
 const XL=-8,XR=8,ZB=-13,ZF=11,H=4.4,CZ=(ZB+ZF)/2,DD=ZF-ZB;
 const LB=c=>new THREE.MeshLambertMaterial({color:c});
 const sgn=(txt,bg,fg,w,h,fs)=>new THREE.MeshBasicMaterial({map:signTex(txt,bg,fg,w,h,fs)});
 const plane=(w,h,mat,x,y,z,ry)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);m.position.set(x,y,z);if(ry)m.rotation.y=ry;G.add(m);return m;};
 /* placa com duas faces (texto certo dos dois lados) */
 const sign2=(txt,bg,fg,w,h,x,y,z,pw,ph,fs)=>{const a=plane(pw,ph,sgn(txt,bg,fg,w,h,fs),x,y,z+.012,0),b=plane(pw,ph,sgn(txt,bg,fg,w,h,fs),x,y,z-.012,Math.PI);(M10.occ=M10.occ||[]).push(a,b);};   /* placas soltas somem quando a câmera passa colada nelas (M10.occ) */
 const floorTex=(a,b,w,d)=>{const t=tileTex(a,b);t.repeat.set(w/2,d/2);return t;};
 /* prateleira cheia de pães (fundo da padaria) */
 const breadShelfTex=()=>ctex(900,190,(c,W,H2)=>{c.fillStyle='#8a5a3a';c.fillRect(0,0,W,H2);c.fillStyle='#a8703f';for(let i=0;i<W;i+=60)c.fillRect(i,0,4,H2);
  const r=rnd(77);for(let j=0;j<3;j++){const by=(j+1)*H2/3-6;c.fillStyle='#5a3a20';c.fillRect(0,by,W,8);
   for(let x=10;x<W-40;x+=34+r()*30){const k=r(),ww=26+r()*24,hh=16+r()*16;c.fillStyle=['#e0a050','#d8923a','#f0c070','#c47c2c'][Math.floor(r()*4)];
    if(k<.4){c.beginPath();c.ellipse(x+ww/2,by-hh/2,ww/2,hh/2,0,0,6.3);c.fill();}else if(k<.75){rrect(c,x,by-hh*.7,ww*1.5,hh*.7,hh*.3);c.fill();c.fillStyle='rgba(255,230,180,.55)';for(let q=0;q<3;q++)c.fillRect(x+6+q*ww*.4,by-hh*.55,4,hh*.4);}
    else{c.fillRect(x,by-hh*.5,ww*2,hh*.5);}}}});
 const noteTex=()=>ctex(96,96,(c,W,H2)=>{c.fillStyle='#fff';c.strokeStyle='#1a0f1f';c.lineWidth=6;c.beginPath();c.ellipse(34,70,18,13,-.45,0,6.3);c.fill();c.stroke();
  c.beginPath();c.moveTo(48,64);c.lineTo(48,16);c.quadraticCurveTo(70,22,74,44);c.lineTo(62,38);c.lineTo(62,18);c.stroke();c.fillStyle='#fff';c.fill();c.fillRect(46,16,6,50);c.strokeRect(46,16,6,50);});
 mkSet('mercado10',{sky:false,bg:0xdfe6ee,fog:[0xe9eef3,40,110],hemi:[0xffffff,0xbfc3cb,.74],sunC:0xfff4e0,sunI:.5,rim:[0xd8e6ff,.16],fill:[0xfff2e0,.3],sunOff:[3,9,6],part:{c:0xffffff,s:.035,kind:'dust'},
 groundY:()=>0,
 build(g){
  /* ---------- casca: piso xadrez rosado, teto lilás, paredes coloridas ---------- */
  P1(XR-XL,DD,new THREE.MeshLambertMaterial({map:floorTex('#f4c4ad','#fdeed8',XR-XL,DD)}),0,0,CZ,-Math.PI/2,0);
  P1(XR-XL,DD,LB(0xd9ddf7),0,H,CZ,Math.PI/2,0);
  const wL=LB(0x8fd8cc),wR=LB(0xffd978),wB=LB(0xffb98a);
  P1(DD,H,wL,XL,H/2,CZ,0,Math.PI/2);P1(DD,H,wR,XR,H/2,CZ,0,-Math.PI/2);P1(XR-XL,H,wB,0,H/2,ZB,0,0);
  /* parede da frente com vão para as portas */
  const wF=LB(0xbfe3ff);P1(6.1,H,wF,-4.95,H/2,ZF,0,Math.PI);P1(6.1,H,wF,4.95,H/2,ZF,0,Math.PI);P1(3.8,H-2.6,wF,0,2.6+(H-2.6)/2,ZF,0,Math.PI);
  P1(8,4,new THREE.MeshBasicMaterial({map:ctex(256,128,(c,W,H2)=>{const gr=c.createLinearGradient(0,0,0,H2);gr.addColorStop(0,'#8fd0ff');gr.addColorStop(.6,'#d8f0ff');gr.addColorStop(1,'#9ad37a');c.fillStyle=gr;c.fillRect(0,0,W,H2);
    c.fillStyle='#e7a24c';c.fillRect(20,50,40,50);c.fillStyle='#d6402c';c.fillRect(70,40,50,60);c.fillStyle='#4aa8a0';c.fillRect(130,55,36,45);c.fillStyle='#ffd978';c.fillRect(176,45,60,55);})}),0,2.1,ZF+.9,0,Math.PI);
  /* faixa vermelha nas paredes laterais + cartazes */
  P1(DD,.45,LB(0xd6402c),XL+.02,3.35,CZ,0,Math.PI/2);P1(DD,.45,LB(0xd6402c),XR-.02,3.35,CZ,0,-Math.PI/2);
  const posterTex=seed=>ctex(160,220,(c,W,H2)=>{const r=rnd(seed),pal=['#e5533d','#ffcf2e','#3d7fd6','#2fa86a','#ff8a3d','#9a5ad6','#ff6f91'];
   c.fillStyle=pal[Math.floor(r()*pal.length)];rrect(c,0,0,W,H2,14);c.fill();c.fillStyle='#fff7e0';rrect(c,10,10,W-20,H2-20,10);c.fill();
   c.fillStyle=pal[Math.floor(r()*pal.length)];c.beginPath();c.arc(W/2,H2*.4,46+r()*12,0,6.3);c.fill();c.fillStyle=pal[Math.floor(r()*pal.length)];c.beginPath();c.arc(W/2+18,H2*.4-12,16,0,6.3);c.fill();
   c.fillStyle='#14101a';c.fillRect(24,H2*.72,W-48,10);c.fillRect(24,H2*.82,(W-48)*.6,10);c.strokeStyle='#14101a';c.lineWidth=5;rrect(c,3,3,W-6,H2-6,14);c.stroke();});
  const poster=(x,y,z,ry,w,h,seed)=>plane(w,h,new THREE.MeshBasicMaterial({map:posterTex(seed)}),x,y,z,ry);
  [-9,-5,-1,3,7].forEach((z,i)=>{poster(XL+.05,2.75,z,Math.PI/2,.9,1.2,50+i);poster(XR-.05,2.75,z,-Math.PI/2,.9,1.2,60+i);});
  /* prateleiras nas paredes laterais (geladeiras/produtos) */
  plane(DD-6,1.7,new THREE.MeshLambertMaterial({map:prodTex(5,700,150,5)}),XL+.1,1.0,CZ+1,Math.PI/2);
  plane(DD-6,1.7,new THREE.MeshLambertMaterial({map:prodTex(6,700,150,5)}),XR-.1,1.0,CZ+1,-Math.PI/2);
  bxm(.5,1.9,DD-6,0xcfd4da,XL+.25,.95,CZ+1);bxm(.5,1.9,DD-6,0xcfd4da,XR-.25,.95,CZ+1);
  /* luzes */
  lightBars(H,[-11,-6,-1,4,9],[-5,0,5]);
  /* bandeirolas: uma malha só, com cor por vértice */
  {const P=[],C=[],cols=[[.9,.33,.24],[1,.81,.18],[.24,.5,.84],[.18,.66,.42],[1,.54,.24],[.6,.35,.84],[1,.44,.57]];let n=0;
   for(const z of[7,1,-5,-10]){for(let i=0;i<30;i++){const x=XL+.5+i*.52,y=H-.6-.07*Math.sin(i*.45);const c=cols[(i+Math.round(z))%7<0?0:(i+Math.abs(Math.round(z)))%7];
     P.push(x-.17,y,z,x+.17,y,z,x,y-.3,z);for(let k=0;k<3;k++)C.push(c[0],c[1],c[2]);n++;}
    const l=new THREE.Mesh(new THREE.BoxGeometry(XR-XL-.6,.012,.012),new THREE.MeshBasicMaterial({color:0x444444}));l.position.set(0,H-.58,z);G.add(l);}
   const gm=new THREE.BufferGeometry();gm.setAttribute('position',new THREE.Float32BufferAttribute(P,3));gm.setAttribute('color',new THREE.Float32BufferAttribute(C,3));
   G.add(new THREE.Mesh(gm,new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide})));}
  /* ---------- gôndolas (dois bancos de prateleiras) ---------- */
  const gond=(x,z0,z1,top,seed)=>{const len=z0-z1,zc=(z0+z1)/2;
   bxm(.9,1.9,len,0xe8e4dc,x,.95,zc);bxm(.97,.24,len+.04,top,x,2.04,zc);bxm(.97,.1,len+.04,0x6a6f78,x,.05,zc);
   for(const s of[-1,1])plane(len-.12,1.62,new THREE.MeshLambertMaterial({map:prodTex(seed+(s>0?0:9),Math.round(len*92),150,5)}),x+s*.455,.98,zc,s>0?Math.PI/2:-Math.PI/2);};
  gond(-3.4,8.2,2.6,0xe5533d,101);gond(-3.4,1.6,-4.4,0x3d7fd6,111);gond(-3.4,-5.4,-9.2,0x2fa86a,121);
  gond(3.4,8.2,3,0xffcf2e,131);gond(3.4,2,-3.4,0x9a5ad6,141);gond(3.4,-4.4,-9.2,0xff8a3d,151);
  /* placas de corredor penduradas */
  [[-3.4,6,'1 · HORTIFRÚTI','#e5533d'],[3.4,6,'2 · BEBIDAS','#d9a010'],[-3.4,-.6,'3 · ARROZ E FEIJÃO','#3d7fd6'],[3.4,-.6,'4 · BISCOITOS','#7a45c8'],[-3.4,-7.2,'5 · CEREAIS','#2f8f5b'],[3.4,-7,'6 · ENLATADOS','#e07a2c']].forEach(a=>{
   sign2(a[2],a[3],'#fff',320,64,a[0],H-1.0,a[1],2.3,.46,30);for(const dx of[-.9,.9])cym(.012,.012,.7,0x444444,a[0]+dx,H-.5,a[1],6);});
  /* ---------- entrada: portas de vidro deslizantes ---------- */
  bxm(3.9,.16,.16,0x3a3f4a,0,2.62,ZF-.06);bxm(.16,2.62,.16,0x3a3f4a,-1.95,1.31,ZF-.06);bxm(.16,2.62,.16,0x3a3f4a,1.95,1.31,ZF-.06);
  const glass=()=>new THREE.MeshBasicMaterial({map:ctex(128,256,(c,W,H2)=>{c.fillStyle='rgba(190,230,255,.28)';c.fillRect(0,0,W,H2);c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.moveTo(18,0);c.lineTo(54,0);c.lineTo(10,H2);c.lineTo(-26,H2);c.fill();
   c.strokeStyle='#3a3f4a';c.lineWidth=10;c.strokeRect(0,0,W,H2);}),transparent:true,depthWrite:false});
  M10.doorL=plane(.97,2.5,glass(),-.5,1.3,ZF-.1,Math.PI);M10.doorR=plane(.97,2.5,glass(),.5,1.3,ZF-.1,Math.PI);
  sign2('OBRIGADO, VOLTE SEMPRE!','#ffe14d','#d6402c',640,90,0,3.3,ZF-.05,3.9,.55,38);
  /* ---------- padaria ao fundo ---------- */
  const BX=-2.2,BZ=ZB+2.1;M10.BK={x:BX,z:BZ};
  plane(9.4,1.95,new THREE.MeshLambertMaterial({map:breadShelfTex()}),BX,1.75,ZB+.07,0);
  plane(7.6,1.35,sgn('PADARIA','#ffe14d','#c8352d',760,135,96),BX,3.5,ZB+.09,0);
  for(const dx of[-4.1,4.1]){const o=new THREE.Mesh(new THREE.SphereGeometry(.34,14,10),toon(0xe0a050));o.scale.set(1.4,1,1);o.position.set(BX+dx,3.5,ZB+.3);G.add(o);}
  bxm(9.4,1.0,1.1,0xf4ecdc,BX,.5,BZ);bxm(9.5,.07,1.2,0x8a5a3a,BX,1.035,BZ);bxm(9.4,.2,.04,0xd6402c,BX,.55,BZ+.56);
  {const vit=new THREE.Mesh(new THREE.BoxGeometry(5.4,.72,.95),new THREE.MeshPhongMaterial({color:0xcfe9ff,transparent:true,opacity:.2,depthWrite:false}));vit.position.set(BX-1.8,1.43,BZ);G.add(vit);
   const r=rnd(9);for(let i=0;i<22;i++){const k=i%3,m=new THREE.Mesh(k===0?new THREE.SphereGeometry(.13,10,8):k===1?new THREE.CylinderGeometry(.05,.05,.5,8):new THREE.SphereGeometry(.11,10,8),toon([0xe0a050,0xd8923a,0xf0c070][k]));
    m.position.set(BX-4.2+(i%11)*.5,1.2+(k===1?.06:.09)+(Math.floor(i/11))*.0,BZ+(Math.floor(i/11)-.5)*.35);if(k===0)m.scale.set(1.3,.8,1);if(k===1){m.rotation.z=Math.PI/2;m.rotation.y=r()*.5;}G.add(m);}}
  /* balança + ponto do pão esquecido */
  {const sx=BX+2.9,sy=1.07;bxm(.5,.12,.38,0x9aa3b0,sx,sy+.06,BZ);bxm(.34,.2,.06,0x2a2f3a,sx,sy+.2,BZ-.18).rotation.x=-.4;
   const pl=new THREE.Mesh(new THREE.CylinderGeometry(.2,.2,.03,20),toon(0xdfe3ea));pl.position.set(sx,sy+.14,BZ+.04);G.add(pl);
   M10.pt.balanca=[sx,sy+.16,BZ+.04];}
  /* luz quente da padaria */
  {const gs=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex([[0,'rgba(255,214,140,.9)'],[.5,'rgba(255,190,110,.35)'],[1,'rgba(255,190,110,0)']]),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));
   gs.scale.set(7,3.2,1);gs.position.set(BX,2.9,ZB+1.2);G.add(gs);M10.bkGlow=gs;}
  /* setas no chão: o caminho até a padaria */
  {const at=ctex(128,96,(c,W,H2)=>{c.fillStyle='#ffc928';c.strokeStyle='#14101a';c.lineWidth=5;c.beginPath();c.moveTo(14,H2-14);c.lineTo(W/2,14);c.lineTo(W-14,H2-14);c.lineTo(W-14,H2-38);c.lineTo(W/2,38+0);c.lineTo(14,H2-38);c.closePath();c.fill();c.stroke();});
   for(let z=8;z>-9;z-=2.2){const m=new THREE.Mesh(new THREE.PlaneGeometry(.9,.68),new THREE.MeshBasicMaterial({map:at,transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(0,.014,z);G.add(m);}}
  plane(2.6,.5,sgn('PADARIA ↑','#2f8f5b','#fff',260,50,28),0,H-1.15,-9.5,0);
  /* ---------- no corredor: frutas, chocolate, arroz, provinha, oferta, limite ---------- */
  const stand=(x,z,w,d,col)=>{bxm(w,.75,d,0x9a6a3a,x,.375,z);bxm(w+.08,.06,d+.08,col,x,.78,z);};
  /* FRUTAS */
  {const fx=-1.7,fz=5.4;stand(fx,fz,2.2,1.0,0xe5533d);const r=rnd(5),fc=[0xe5533d,0xff9d2e,0xffd84a,0x7cc25a,0xd6402c];
   for(let i=0;i<30;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.085,10,8),toon(fc[i%5]));m.position.set(fx-.95+(i%10)*.21,.9+(Math.floor(i/10))*.11,fz-.3+Math.floor(i/10)*.3+r()*.1);G.add(m);}
   cym(.025,.025,2.0,0x444444,fx-1.0,1.4,fz-.45,6);sign2('FRUTAS','#7cc25a','#fff',256,64,fx-.3,2.35,fz-.45,1.3,.34,34);M10.pt.frutas=[fx,fz];}
  /* CHOCOLATE: torre de caixas */
  {const cx=1.9,cz=1.4;bxm(1.7,.3,1.0,0x7a3b1e,cx,.15,cz);const r=rnd(8),cc=[0x7a3b1e,0xff6f91,0xffcf2e,0x9a5ad6,0x3d7fd6];
   for(let L=0;L<4;L++)for(let k=0;k<4-L;k++){const m=new THREE.Mesh(new THREE.BoxGeometry(.34,.2,.22),toon(cc[(k+L)%5]));m.position.set(cx-.5+L*.17+k*.34,.4+L*.2,cz);G.add(m);}
   cym(.025,.025,2.0,0x444444,cx+.85,1.1,cz-.45,6);sign2('CHOCOLATE','#7a3b1e','#fff',300,64,cx+.1,2.05,cz-.45,1.5,.34,34);M10.pt.choco=[cx,cz];}
  /* ARROZ: sacos empilhados + placa */
  {const ax=-2.05,az=-1.2;const r=rnd(3);for(let i=0;i<10;i++){const m=new THREE.Mesh(new THREE.BoxGeometry(.5,.14,.32),toon(i%2?0xfff1c9:0xf6e3b0));m.position.set(ax+(i%2)*.04,.1+Math.floor(i/2)*.15,az+(r()-.5)*.1);m.rotation.y=(r()-.5)*.2;G.add(m);
    const lb=new THREE.Mesh(new THREE.PlaneGeometry(.3,.09),new THREE.MeshBasicMaterial({color:i%2?0xd6402c:0x2f8f5b}));lb.position.set(ax+.0,.1+Math.floor(i/2)*.15,az+.162);G.add(lb);}
   M10.pt.arroz=[ax,az];}
  /* PROVINHA: mesa + bandeja + placa */
  {const px=-1.3,pz=-4.0;cym(.55,.55,.86,0xfff4de,px,.43,pz,24);cym(.6,.6,.05,0xd6402c,px,.88,pz,24);cym(.28,.28,.03,0xdfe3ea,px,.915,pz,20);
   const r=rnd(11);for(let i=0;i<12;i++){const a=i*.52,rr=.07+(i%4)*.05,m=new THREE.Mesh(new THREE.CylinderGeometry(.03,.03,.04,8),toon(0xd9843a));m.position.set(px+Math.cos(a)*rr+.03,.945,pz+Math.sin(a)*rr);G.add(m);}
   for(const dx of[-.6,.6])cym(.012,.012,.9,0x444444,px+dx,H-.45,pz,6);sign2('PROVE GRÁTIS!','#ffe14d','#d6402c',340,70,px,H-1.0,pz,1.9,.4,36);M10.pt.provinha=[px,pz];}
  /* OFERTA: pirâmide de latas de ervilha + placa */
  {const ox=1.9,oz=-5.6;bxm(1.5,.12,1.1,0xb8864a,ox,.06,oz);const cn=toon(0x3ea85a),lb=toon(0xffffff);
   for(let L=0;L<4;L++)for(let k=0;k<4-L;k++)for(let d=0;d<3;d++){const m=new THREE.Mesh(new THREE.CylinderGeometry(.075,.075,.2,12),cn);m.position.set(ox-.5+L*.1+k*.2,.22+L*.2,oz-.3+d*.3);G.add(m);
    const b=new THREE.Mesh(new THREE.CylinderGeometry(.0765,.0765,.07,12),lb);b.position.copy(m.position);G.add(b);}
   cym(.025,.025,2.0,0x444444,ox+.8,1.1,oz-.5,6);sign2('OFERTA!','#ffe14d','#d6402c',300,72,ox+.05,2.1,oz-.5,1.5,.38,44);M10.pt.oferta=[ox,oz];}
  /* ALTURA DOS OLHOS: estante com 4 níveis (caixas 3D de cereal + etiqueta de preço; o barato fica lá embaixo) */
  {const sx=-2.84,sz=-7.4,lv=[1.78,1.42,.82,.2],prices=['R$ 18,90','R$ 16,90','R$ 9,90','R$ 6,90'];
   bxm(.08,2.0,2.3,0xe8e4dc,sx-.12,1.0,sz);for(const y of lv)bxm(.5,.04,2.3,0xaeb4bf,sx+.13,y,sz);
   const tagTex=(t,hot)=>ctex(160,64,(c,W,H2)=>{c.fillStyle=hot?'#ffe14d':'#ffffff';rrect(c,0,0,W,H2,10);c.fill();c.strokeStyle='#14101a';c.lineWidth=5;rrect(c,2,2,W-4,H2-4,10);c.stroke();c.fillStyle=hot?'#d6402c':'#14101a';c.font='700 34px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(t,W/2,H2/2+2);});
   lv.forEach((y,li)=>{const n=8;for(let k=0;k<n;k++){const it=gBox(li*8+k+3);it.scale.setScalar(1.3);it.rotation.y=Math.PI/2;it.position.set(sx+.2,y+.02,sz-1.0+k*(2.0/(n-1)));G.add(it);}
    for(const dz of[-.8,0,.8]){const tg=new THREE.Mesh(new THREE.PlaneGeometry(.36,.145),new THREE.MeshBasicMaterial({map:tagTex(prices[li],li<2)}));tg.rotation.y=Math.PI/2;tg.position.set(sx+.385,y-.095,sz+dz);G.add(tg);}});
   M10.pt.estante={x:sx+.12,z:sz,lv};}
  /* LIMITE: pilha de pacotes de biscoito + placa */
  {const lx=-1.7,lz=-8.4;bxm(1.6,.12,1.0,0xb8864a,lx,.06,lz);const cc=[0xe5533d,0x3d7fd6,0xffcf2e,0x9a5ad6];
   for(let L=0;L<3;L++)for(let k=0;k<6;k++)for(let d=0;d<2;d++){const m=new THREE.Mesh(new THREE.BoxGeometry(.24,.06,.2),toon(cc[(k+L+d)%4]));m.position.set(lx-.65+k*.26,.17+L*.07,lz-.2+d*.4);G.add(m);}
   cym(.025,.025,2.0,0x444444,lx+.8,1.1,lz-.5,6);sign2('LIMITE 3 POR CLIENTE','#d6402c','#fff',420,80,lx+.8,2.15,lz-.5,2.0,.4,34);M10.pt.limite=[lx,lz];}
  /* caixa de som (música) */
  {const sp=new THREE.Group();sp.position.set(0,H-.35,-1.2);G.add(sp);const b=new THREE.Mesh(new THREE.BoxGeometry(.5,.34,.3),toon(0xe8e8ee));ink(b,.012);sp.add(b);
   const co=new THREE.Mesh(new THREE.CircleGeometry(.11,16),new THREE.MeshBasicMaterial({color:0x2a2f3a}));co.position.set(0,0,.151);sp.add(co);M10.spk=sp;
   cym(.012,.012,.4,0x444444,0,H-.1,-1.2,6);
   M10.noteMat=new THREE.SpriteMaterial({map:noteTex(),transparent:true,depthWrite:false,fog:false});
   for(let i=0;i<10;i++){const s=new THREE.Sprite(M10.noteMat.clone());s.scale.set(.42,.42,1);s.visible=false;G.add(s);M10.notes.push({s,age:99,x0:0,vx:0,ph:0});}}
  /* plantas nos cantos */
  const plant=(x,z,sc)=>{cym(.2*sc,.15*sc,.34*sc,0xd6402c,x,.17*sc,z,14);const f=new THREE.Mesh(new THREE.SphereGeometry(.34*sc,14,10),toon(0x2fa86a));f.position.set(x,.62*sc,z);ink(f,.012);G.add(f);};
  plant(XR-.7,9.8,1.3);plant(XL+.7,9.8,1.3);plant(XR-.7,-12,1.2);plant(XL+.7,-12,1.2);
 },
 tick(t,dt){if(window.PART&&PART.pts)PART.pts.visible=false;
  const k=M10.doorK;if(M10.doorL){M10.doorL.position.x=-.5-.95*k;M10.doorR.position.x=.5+.95*k;}
  if(M10.bkGlow)M10.bkGlow.material.opacity=.8+.2*Math.sin(t*2.1);
  /* notas musicais saindo da caixa de som */
  if(M10.music){M10.nt-=dt;if(M10.nt<=0){M10.nt=.42;const n=M10.notes.find(q=>q.age>3);if(n){n.age=0;n.x0=(Math.random()-.5)*.5;n.vx=(Math.random()-.5)*.5;n.ph=Math.random()*6;n.s.material.color.setHSL(Math.random(),.7,.6);}}}
  for(const n of M10.notes){if(n.age>3){n.s.visible=false;continue;}n.age+=dt;const a=n.age;n.s.visible=true;
   n.s.position.set(n.x0+n.vx*a+Math.sin(a*2.4+n.ph)*.25,H-.7-a*.0+Math.min(0,-a*.35),-1.2+a*.5);n.s.material.opacity=Math.max(0,1-a/3);n.s.scale.setScalar(.34+.1*Math.sin(a*5+n.ph));}}
 });
})();
