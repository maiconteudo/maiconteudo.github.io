/* ===== CENÁRIO "CASA" — cozinha + copa da mãe, de dia (reutilizável pelos Shorts; precisa de engine/sets.js: bxm cym spm pln mkSet LM ctex) =====
   Fundo (z=-3.6): geladeira (porta ANIMADA com itens e ímãs) · pia com janela e cortina · fogão com coifa e panela · armários · despensa
   Esquerda: porta do quintal + sapateira + cabides · Direita: arco para o corredor + aparador com planta e porta-retratos
   Meio-direita: mesa de jantar com toalha, cadeiras, fruteira, cesta de pão, bule · luminária pendente · tapete · relógio · quadros
   API: CASA.fridge(o 0..1) · CASA.butter/CASA.slipper (grupos) · CASA.clock(h,m) · CASA.steam(on) · CASA.drip(on)  */
const CASA={};window.CASA=CASA;
{
const rr=rnd(57);
const mat=c=>new THREE.MeshLambertMaterial({color:c});
const OL=(m,a,b,c)=>{if(Math.min(a,b,c)>=.04)ink(m,.012);return m;};
const box=(g,w,h,d,c,x,y,z,ry)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),(typeof c==='object')?c:mat(c));m.position.set(x,y,z);if(ry)m.rotation.y=ry;m.castShadow=m.receiveShadow=true;g.add(m);return OL(m,w,h,d);};
const cyl=(g,rt,rb,h,c,x,y,z,seg)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg||18),(typeof c==='object')?c:mat(c));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;g.add(m);return m;};
const sph=(g,r,c,x,y,z,sx,sy,sz)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,16,12),(typeof c==='object')?c:mat(c));m.position.set(x,y,z);m.scale.set(sx||1,sy||1,sz||1);m.castShadow=true;g.add(m);return m;};
const pl=(g,w,h,mt,x,y,z,rx,ry)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mt);m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,0);m.receiveShadow=true;g.add(m);return m;};
const BAS=(w,h,fn)=>new THREE.MeshBasicMaterial({map:ctex(w,h,fn)});
const TXL=(w,h,fn,rep)=>new THREE.MeshLambertMaterial({map:ctex(w,h,fn,rep)});
mkSet('casa',{sky:false,bg:0xf3dfb8,fog:[0xf3dfb8,16,46],hemi:[0xfff3df,0xb8946c,.80],sunC:0xffe6bc,sunI:.5,rim:[0xffd9a0,.26],fill:[0xfff0d8,.25],sunOff:[-4,7,6],part:{c:0xfff0c0,s:.04,kind:'dust'},
 groundY:()=>0,
 build(g){
  const ZB=-3.6,H=2.62,XL=-4.6,XR=4.6;
  /* ---------- piso de tábua corrida + tapetes ---------- */
  pl(g,12,10,TXL(256,256,(c,W,Hh)=>{const cols=['#b8a07e','#ae9672','#c1a986','#b39b79'];for(let j=0;j<2;j++)for(let i=0;i<2;i++){c.fillStyle=cols[(i*3+j*5)%4];c.fillRect(i*128,j*128,128,128);
      const gr=c.createLinearGradient(i*128,j*128,i*128+128,j*128+128);gr.addColorStop(0,'rgba(255,255,255,.10)');gr.addColorStop(1,'rgba(0,0,0,.08)');c.fillStyle=gr;c.fillRect(i*128,j*128,128,128);}
    c.strokeStyle='rgba(78,58,36,.34)';c.lineWidth=3;c.strokeRect(0,0,W,Hh);c.beginPath();c.moveTo(128,0);c.lineTo(128,Hh);c.moveTo(0,128);c.lineTo(W,128);c.stroke();
    c.fillStyle='rgba(255,255,255,.07)';for(let k=0;k<70;k++)c.fillRect(Math.random()*W,Math.random()*Hh,3,3);},[3.4,2.8]),0,0,.4,-Math.PI/2,0);
  const rug=(x,z,r,c1,c2)=>{const m=cyl(g,r,r,.012,mat(c1),x,.008,z,40);cyl(g,r*.82,r*.82,.014,mat(c2),x,.009,z,40);cyl(g,r*.6,r*.6,.016,mat(c1),x,.010,z,40);m.receiveShadow=true;};
  rug(2.0,-1.35,1.35,0xc4452f,0xf4e2b8);
  box(g,1.15,.014,.62,0x3d7fd6,-3.35,.008,-2.35);box(g,1.0,.016,.5,0xf4e2b8,-3.35,.009,-2.35);   /* capacho da geladeira */
  box(g,1.5,.014,.6,0x2f7d6a,-1.0,.008,-2.35);box(g,1.34,.016,.44,0xf4e2b8,-1.0,.009,-2.35);       /* tapete da pia */
  /* ---------- paredes: amarelo-manteiga em cima, lambri verde-menta embaixo ---------- */
  const wallM=new THREE.MeshLambertMaterial({color:0xe0a548,emissive:0x3a2810}),lamb=TXL(128,128,(c,W,Hh)=>{c.fillStyle='#5fb3b6';c.fillRect(0,0,W,Hh);c.fillStyle='rgba(255,255,255,.22)';for(let x=0;x<W;x+=32)c.fillRect(x,0,3,Hh);c.fillStyle='rgba(0,0,0,.10)';for(let x=0;x<W;x+=32)c.fillRect(x+3,0,2,Hh);},[18,1]);
  pl(g,12,H,wallM,0,H/2,ZB,0,0);pl(g,12,H-1.0,wallM,XL,1.0+(H-1.0)/2,.4,0,Math.PI/2);pl(g,12,H-1.0,wallM,XR,1.0+(H-1.0)/2,.4,0,-Math.PI/2);
  pl(g,12,1.0,lamb,XL+.002,.5,.4,0,Math.PI/2);pl(g,12,1.0,lamb,XR-.002,.5,.4,0,-Math.PI/2);
  pl(g,12,10,new THREE.MeshBasicMaterial({map:ctex(256,256,(c,W,Hh)=>{c.fillStyle='#ecd8b4';c.fillRect(0,0,W,Hh);c.fillStyle='#d8c096';c.fillRect(0,0,W,10);c.fillRect(0,0,10,Hh);c.fillRect(W-10,0,10,Hh);c.fillRect(0,Hh-10,W,10);c.fillStyle='#f8ecd0';c.fillRect(96,96,64,64);c.strokeStyle='#cdb286';c.lineWidth=4;c.strokeRect(96,96,64,64);c.fillStyle='rgba(120,90,50,.06)';for(let i=0;i<50;i++)c.fillRect(Math.random()*W,Math.random()*Hh,6,2);},[6,5])}),0,H,.4,Math.PI/2,0);
  box(g,12,.1,.04,0xf6ead0,0,H-.05,ZB+.02);box(g,12,.12,.04,0xfdf6e2,0,.06,ZB+.02);        /* sanca e rodapé */
  /* ---------- JANELA sobre a pia (cena de fora: céu, casa vizinha, árvore) + cortina ---------- */
  const WX=-1.55,WY=1.72;
  box(g,1.46,1.06,.05,0xffffff,WX,WY,ZB+.03);
  CASA.win=pl(g,1.3,.9,BAS(260,180,(c,W,Hh)=>{const gr=c.createLinearGradient(0,0,0,Hh);gr.addColorStop(0,'#7cc6f2');gr.addColorStop(.7,'#cfeeff');gr.addColorStop(1,'#e9f8ff');c.fillStyle=gr;c.fillRect(0,0,W,Hh);
    c.fillStyle='#fff';c.globalAlpha=.9;[[50,36,20],[72,32,26],[190,52,18],[212,48,24]].forEach(([x,y,r])=>{c.beginPath();c.arc(x,y,r,0,7);c.fill();});c.globalAlpha=1;
    c.fillStyle='#e9a574';c.fillRect(150,92,70,60);c.fillStyle='#b5503a';c.beginPath();c.moveTo(142,94);c.lineTo(185,62);c.lineTo(228,94);c.fill();c.fillStyle='#8fd0f0';c.fillRect(165,110,16,18);c.fillRect(192,110,16,18);
    c.fillStyle='#7a4a2a';c.fillRect(54,100,10,70);c.fillStyle='#4cae5a';c.beginPath();c.arc(59,88,34,0,7);c.fill();c.fillStyle='#62c470';c.beginPath();c.arc(48,80,18,0,7);c.fill();
    c.fillStyle='#7ab05a';c.fillRect(0,150,W,30);}),WX,WY,ZB+.058);
  box(g,.04,.9,.03,0xffffff,WX,WY,ZB+.07);box(g,1.3,.04,.03,0xffffff,WX,WY,ZB+.07);box(g,1.6,.06,.14,0xffffff,WX,WY-.56,ZB+.1);
  CASA.curt=[];[-1,1].forEach(s=>{const cu=new THREE.Mesh(new THREE.PlaneGeometry(.36,1.0,6,1),new THREE.MeshLambertMaterial({side:THREE.DoubleSide,map:ctex(64,128,(c,W,Hh)=>{c.fillStyle='#fff';c.fillRect(0,0,W,Hh);c.fillStyle='#e5533d';for(let i=0;i<4;i++){c.fillRect(i*16+4,0,6,Hh);}for(let j=0;j<8;j++){c.fillRect(0,j*16+4,W,6);}})}));
    cu.position.set(WX+s*.62,WY+.02,ZB+.09);cu.userData.s=s;g.add(cu);CASA.curt.push(cu);});
  box(g,1.7,.035,.035,0x7a5a3a,WX,WY+.54,ZB+.1);
  /* vaso de manjericão no parapeito */
  cyl(g,.07,.055,.1,0xc86a3a,WX+.5,WY-.47,ZB+.12,14);sph(g,.09,0x3f9a52,WX+.5,WY-.36,ZB+.12,1,.8,1);sph(g,.06,0x58b26a,WX+.55,WY-.32,ZB+.14);
  /* ---------- AZULEJO atrás da bancada ---------- */
  const tile=TXL(128,128,(c,W,Hh)=>{c.fillStyle='#fffaf0';c.fillRect(0,0,W,Hh);c.strokeStyle='#9cc7e0';c.lineWidth=3;for(let i=0;i<=W;i+=32){c.beginPath();c.moveTo(i,0);c.lineTo(i,Hh);c.stroke();c.beginPath();c.moveTo(0,i);c.lineTo(W,i);c.stroke();}
    c.fillStyle='#e87a5a';[[48,48],[112,112]].forEach(([x,y])=>{c.beginPath();c.arc(x-16,y-16,5,0,7);c.fill();});},[10,1]);
  pl(g,6.2,.62,tile,-.7,1.25,ZB+.012,0,0);
  /* ---------- BANCADA com pia (lado esquerdo) e fogão (direita) ---------- */
  const cab=(x,w,c)=>{box(g,w-.02,.82,.62,c,x,.41,ZB+.33);box(g,w-.1,.7,.02,0x8fd0d8,x,.42,ZB+.645);box(g,.04,.14,.03,0x6a4a32,x+w/2-.18,.62,ZB+.66);};
  cab(-1.55,1.1,0x3f8fa3);cab(-.5,1.0,0x4a9bad);cab(.45,.9,0x3f8fa3);cab(1.35,.9,0x4a9bad);cab(2.25,.9,0x3f8fa3);
  box(g,5.0,.06,.7,0x7a5a3a,.6+0,.85,ZB+.35);                                   /* tampo de madeira */
  box(g,.6,.04,.4,0xb8c4cc,-1.55,.875,ZB+.36);box(g,.54,.05,.34,0x8e9ba4,-1.55,.87,ZB+.36);   /* cuba */
  cyl(g,.015,.015,.28,0xaab4bd,-1.55,1.0,ZB+.12,8);const fa=box(g,.03,.03,.14,0xaab4bd,-1.55,1.13,ZB+.19);                /* torneira */
  CASA.dripM=sph(g,.012,0x7fc8ff,-1.55,1.05,ZB+.255,.8,1.3,.8);CASA.dripM.visible=false;
  /* escorredor com pratos + detergente + esponja */
  box(g,.5,.03,.3,0x6a7a86,-1.15+.0,.895,ZB+.28);for(let i=0;i<4;i++){const p=cyl(g,.11,.11,.012,[0xffffff,0xffd24a,0x8ed0f5,0xff9a8a][i],-1.3+i*.09,.99,ZB+.28,18);p.rotation.z=Math.PI/2;p.rotation.y=0;p.rotation.x=0;p.rotation.z=Math.PI/2.2;}
  cyl(g,.035,.035,.18,0x4cd37a,-1.9,.98,ZB+.2,10);cyl(g,.012,.012,.05,0xd6342c,-1.9,1.1,ZB+.2,6);box(g,.07,.025,.05,0xffd24a,-1.8,.9,ZB+.3);
  /* fogão (x=.45) com forno, bocas, panela fumegando e chaleira */
  box(g,.9,.04,.66,0xeeeeee,.45,.89,ZB+.34);for(const [bx,bz] of [[.25,.28],[.65,.28],[.25,.44],[.65,.44]]){cyl(g,.07,.07,.012,0x2b2f3a,bx,.915,ZB+bz-.04,14);}
  box(g,.7,.5,.02,0x2b303a,.45,.45,ZB+.655);box(g,.6,.3,.01,0x6a7a86,.45,.47,ZB+.665);box(g,.5,.025,.03,0xaab4bd,.45,.66,ZB+.68);
  for(let i=0;i<4;i++)cyl(g,.022,.022,.02,0xd6342c,.22+i*.15,.76,ZB+.67,10).rotation.x=Math.PI/2;
  cyl(g,.13,.13,.15,0xc9ced4,.25,1.0,ZB+.3,18);cyl(g,.135,.135,.02,0x8e9ba4,.25,1.08,ZB+.3,18);box(g,.08,.02,.02,0x2b2f3a,.4,1.0,ZB+.3);   /* panela */
  cyl(g,.1,.12,.15,0xe5533d,.66,1.0,ZB+.3,18);sph(g,.04,0xe5533d,.66,1.1,ZB+.3);box(g,.18,.02,.02,0x2b2f3a,.78,1.02,ZB+.3);                       /* chaleira */
  CASA.steamP=[];for(let i=0;i<6;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(.07,10,8),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false}));s.visible=false;g.add(s);CASA.steamP.push(s);}
  /* coifa */
  const hood=new THREE.Mesh(new THREE.CylinderGeometry(.22,.46,.34,4,1,false),mat(0xb8c4cc));hood.position.set(.45,1.9,ZB+.3);hood.rotation.y=Math.PI/4;hood.scale.set(1,1,.72);g.add(hood);cyl(g,.07,.07,.5,0xaab4bd,.45,2.35,ZB+.3,10);
  /* utensílios pendurados */
  box(g,.7,.025,.025,0x7a5a3a,-.45,1.62,ZB+.06);[[-.7,0xe5533d],[-.58,0x3d7fd6],[-.46,0xffd24a],[-.34,0x4cd37a],[-.22,0xe5533d]].forEach(([x,c],i)=>{box(g,.015,.2+.04*(i%2),.015,0x6a4a32,x+.0,1.5-.02*(i%2),ZB+.07);cyl(g,.035,.03,.06,c,x+.0,1.36-.04*(i%2),ZB+.07,10);});
  /* armários de cima à direita + despensa alta */
  const up=(x,w,c)=>{box(g,w-.02,.7,.34,c,x,1.95,ZB+.2);box(g,w/2-.04,.6,.02,0xfffaf0,x-w/4,1.95,ZB+.375);box(g,w/2-.04,.6,.02,0xfffaf0,x+w/4,1.95,ZB+.375);box(g,.03,.12,.03,0x6a4a32,x-.04,1.9,ZB+.39);box(g,.03,.12,.03,0x6a4a32,x+.04,1.9,ZB+.39);};
  up(1.45,.96,0xf6e9c8);up(2.4,.96,0xefe0b8);
  box(g,.9,2.3,.6,0xd9825a,3.45,1.15,ZB+.31);for(const s of[-1,1])box(g,.42,2.1,.02,0xeba27c,3.45+s*.22,1.15,ZB+.61);box(g,.04,.2,.03,0x6a4a32,3.38,1.15,ZB+.64);box(g,.04,.2,.03,0x6a4a32,3.52,1.15,ZB+.64);
  CASA.pcl=BAS(160,160,(c,W,Hh)=>{});   /* (reservado) */
  /* relógio de parede (ponteiros animáveis) + quadro */
  CASA.clk=document.createElement('canvas');CASA.clk.width=CASA.clk.height=128;CASA.clt=new THREE.CanvasTexture(CASA.clk);
  CASA.clock=(h,m)=>{const c=CASA.clk.getContext('2d');c.clearRect(0,0,128,128);c.fillStyle='#fff';c.beginPath();c.arc(64,64,60,0,7);c.fill();c.strokeStyle='#5a3a26';c.lineWidth=8;c.stroke();c.fillStyle='#3a2a22';for(let i=0;i<12;i++){const a=i*Math.PI/6;c.beginPath();c.arc(64+Math.sin(a)*50,64-Math.cos(a)*50,i%3?2.4:4,0,7);c.fill();}
    const hd=(a,l,w)=>{c.strokeStyle='#2a1c16';c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(64,64);c.lineTo(64+Math.sin(a)*l,64-Math.cos(a)*l);c.stroke();};hd(((h%12)+m/60)*Math.PI/6,28,7);hd(m*Math.PI/30,42,5);c.fillStyle='#2a1c16';c.beginPath();c.arc(64,64,5,0,7);c.fill();CASA.clt.needsUpdate=true;};CASA.clock(10,10);
  pl(g,.46,.46,new THREE.MeshBasicMaterial({map:CASA.clt,transparent:true}),.25+0,2.25,ZB+.035,0,0);
  box(g,.74,.54,.03,0x7a4a2a,-3.1,2.2,ZB+.025);pl(g,.64,.44,BAS(160,110,(c,W,Hh)=>{const gr=c.createLinearGradient(0,0,0,Hh);gr.addColorStop(0,'#ffd9a0');gr.addColorStop(1,'#ff9a6a');c.fillStyle=gr;c.fillRect(0,0,W,Hh);c.fillStyle='#fff3b0';c.beginPath();c.arc(110,40,18,0,7);c.fill();c.fillStyle='#5a8a5a';c.beginPath();c.moveTo(0,110);c.lineTo(50,50);c.lineTo(100,110);c.fill();c.fillStyle='#3f6f4a';c.beginPath();c.moveTo(60,110);c.lineTo(120,60);c.lineTo(160,110);c.fill();}),-3.1,2.2,ZB+.045);
  /* ---------- GELADEIRA com porta que abre ---------- */
  const FX=-3.45,FZ=ZB+.46;
  /* casco OCO (para o interior aparecer): fundo, laterais, topo, base + porta do congelador fixa */
  box(g,.92,1.92,.04,0x6cc4b3,FX,.96,FZ-.38);box(g,.04,1.92,.8,0x6cc4b3,FX-.44,.96,FZ);box(g,.04,1.92,.8,0x6cc4b3,FX+.44,.96,FZ);box(g,.92,.06,.8,0x4fa898,FX,1.91,FZ);box(g,.92,.08,.8,0x4fa898,FX,.04,FZ);
  box(g,.92,.58,.05,0x86d6c4,FX,1.62,FZ+.4);box(g,.94,.025,.06,0xaab4bd,FX,1.33,FZ+.4);box(g,.04,.3,.04,0x9aa4ad,FX+.36,1.55,FZ+.45);
  /* interior (visível quando a porta abre) */
  const fi=new THREE.Group();g.add(fi);CASA.fi=fi;
  box(fi,.84,1.8,.02,0xc9e6ee,FX,.96,FZ-.38);for(const s of[-1,1])box(fi,.02,1.8,.76,0xdcf0f3,FX+s*.43,.96,FZ);box(fi,.84,.02,.76,0xdcf0f3,FX,1.85,FZ);
  [.52,.88,1.24,1.58].forEach(y=>box(fi,.82,.02,.74,0xdfe6ee,FX,y,FZ+.0));
  const FL=new THREE.PointLight(0xdff2ff,0,2.4,1.6);FL.position.set(FX+.1,1.3,FZ+.2);g.add(FL);CASA.fl=FL;const fg=new THREE.Mesh(new THREE.PlaneGeometry(1.6,2.0),new THREE.MeshBasicMaterial({color:0xdff4ff,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));fg.rotation.set(-Math.PI/2,0,0);fg.position.set(FX+.1,.02,FZ+1.15);g.add(fg);CASA.fg=fg;
  /* itens: leite, ovos, queijo, geleia, alface, iogurtes, sobras, refri — e A MANTEIGA (amarelo vivo, na prateleira do meio) */
  const bt=new THREE.Group();bt.position.set(FX-.12,1.255,FZ+.22);bt.scale.setScalar(1.9);fi.add(bt);CASA.butter=bt;
  box(bt,.17,.07,.1,0xffe27a,0,.035,0);box(bt,.172,.02,.102,0xffffff,0,.005,0);box(bt,.173,.03,.104,0xd6342c,0,.06,0);
  pl(bt,.12,.045,BAS(96,36,(c,W,Hh)=>{c.fillStyle='#d6342c';c.fillRect(0,0,W,Hh);c.fillStyle='#fff';c.font='700 24px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.fillText('MANTEIGA',W/2,27);}),0,.05,.0525,0,0);
  box(fi,.1,.23,.08,0xffffff,FX+.3,1.0,FZ+.1);box(fi,.1,.06,.082,0x3d7fd6,FX+.3,.94,FZ+.1);box(fi,.1,.23,.08,0xffffff,FX+.18,1.0,FZ-.1);                                    /* leite */
  [[-.3,.92,.1],[-.16,.92,.0],[-.3,.92,-.1]].forEach(([x,y,z],i)=>{const e=sph(fi,.04,0xfff3d6,FX+x,.54+.035,FZ+z+.12,1,1.25,1);});
  box(fi,.18,.1,.12,0xffd24a,FX+.18,1.30,FZ+.2);cyl(fi,.05,.05,.12,0xc0392b,FX-.25,1.30,FZ-.1,12);cyl(fi,.052,.052,.025,0xffffff,FX-.25,1.37,FZ-.1,12);          /* queijo, geleia */
  sph(fi,.12,0x62c470,FX+.12,1.68,FZ+.0,1,.9,1);sph(fi,.09,0x3f9a52,FX+.2,1.66,FZ+.18);                                                                                /* alface */
  for(let i=0;i<4;i++)cyl(fi,.04,.035,.09,[0xff7aa8,0xffffff,0xff7aa8,0xffffff][i],FX-.28+i*.1,.58+.0,FZ-.18,10);box(fi,.3,.12,.2,0xffffff,FX+.0,1.64,FZ+.2);                    /* iogurtes, pote */
  cyl(fi,.055,.055,.28,0xd6342c,FX+.34,.66,FZ+.18,12);cyl(fi,.057,.057,.04,0xfff3d6,FX+.34,.82,FZ+.18,12);                                                                 /* garrafa de refri */
  const sl=new THREE.Group();sl.position.set(FX-.0,1.605,FZ+.05);fi.add(sl);CASA.slipper=sl;sl.visible=false;                                                              /* chinelo (gag) */
  {const sole=box(sl,.12,.025,.3,0x2f7d6a,0,0,0);box(sl,.12,.03,.1,0xffd24a,0,.03,.04);box(sl,.12,.02,.05,0xffd24a,0,.06,-.02);}
  /* porta (pivô na dobradiça esquerda; abre para a câmera) */
  const dr=new THREE.Group();dr.position.set(FX-.46,.96,FZ+.4);g.add(dr);CASA.door=dr;CASA.doorM=[];
  box(dr,.92,1.92,.07,0x86d6c4,.46,0,0);box(dr,.93,.02,.075,0xaab4bd,.465,.36,0);box(dr,.04,.5,.05,0x9aa4ad,.86,.55,.07);box(dr,.04,.6,.05,0x9aa4ad,.86,-.2,.07);
  /* ímãs e papéis na porta (acompanham a porta) */
  const magn=(x,y,c)=>{cyl(dr,.03,.03,.02,c,x,y,.045,10).rotation.x=Math.PI/2;};
  pl(dr,.34,.42,BAS(136,168,(c,W,Hh)=>{c.fillStyle='#fffdf2';c.fillRect(0,0,W,Hh);c.fillStyle='#d6342c';c.fillRect(0,0,W,30);c.fillStyle='#fff';c.font='700 22px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.fillText('COMPRAS',W/2,23);
    c.fillStyle='#233044';c.font='600 17px Fredoka,Arial,sans-serif';c.textAlign='left';['leite','ovos','manteiga','pão','café'].forEach((t,i)=>{c.strokeStyle='#233044';c.lineWidth=2;c.strokeRect(12,44+i*24,13,13);if(i<2||i===3){c.strokeStyle='#2f9a5a';c.lineWidth=3;c.beginPath();c.moveTo(14,50+i*24);c.lineTo(19,56+i*24);c.lineTo(28,40+i*24);c.stroke();}c.fillText(t,34,56+i*24);});}),.24,.55,.047,0,0);
  pl(dr,.3,.24,BAS(120,96,(c,W,Hh)=>{c.fillStyle='#fffbe0';c.fillRect(0,0,W,Hh);c.fillStyle='#ffd21e';c.beginPath();c.arc(28,26,14,0,7);c.fill();c.fillStyle='#3a8a4a';c.fillRect(54,40,50,34);c.fillStyle='#e5533d';c.fillRect(8,60,40,28);c.strokeStyle='#3d7fd6';c.lineWidth=4;c.beginPath();c.moveTo(60,24);c.lineTo(100,18);c.stroke();}),.64,.2,.047,0,.05);
  magn(.24,.78,0xd6342c);magn(.64,.38,0x3d7fd6);magn(.15,.18,0xffd24a);magn(.76,.74,0x4cd37a);cyl(dr,.03,.03,.02,0xff7aa8,.5,-.2,.045,10).rotation.x=Math.PI/2;
  /* lado de dentro da porta: prateleiras com garrafas e potes (aparece quando a porta abre) */
  [-.55,-.12,.32,.72].forEach((y,i)=>{box(dr,.8,.03,.13,0xdfe6ee,.47,y,-.1);box(dr,.8,.07,.012,0xc8d2da,.47,y+.045,-.16);
    [[.14,.21,0xd6342c],[.3,.17,0xffffff],[.46,.22,0x3d7fd6],[.62,.16,0xffd24a]].forEach(([x,h,c],k)=>{if((i+k)%3!==2)cyl(dr,.032,.032,h,c,x,y+.02+h/2,-.1,10);});});
  CASA.fridge=function(o){o=clamp(o,0,1);dr.rotation.y=-o*Math.PI*.58;const nt=CASA.mode==='night';FL.intensity=o>.02?(nt?1.9:.7)*Math.min(1,o*2):0;FL.distance=nt?5.5:2.4;CASA.fg.material.opacity=o*(nt?.34:.07);};CASA.fridge(0);
  /* ---------- MESA DE JANTAR (toalha xadrez, fruteira, pão, bule) + cadeiras + luminária ---------- */
  const TX=2.0,TZ=-1.35;
  box(g,1.5,.05,.88,0xfff6e2,TX,.76,TZ);pl(g,1.52,.9,TXL(128,64,(c,W,Hh)=>{c.fillStyle='#fff';c.fillRect(0,0,W,Hh);c.fillStyle='rgba(214,52,44,.8)';for(let i=0;i<8;i++){c.fillRect(i*16+4,0,8,Hh);}for(let j=0;j<4;j++){c.fillRect(0,j*16+4,W,8);}},[2,1]),TX,.786,TZ,-Math.PI/2,0);
  for(const [lx,lz] of [[-.66,-.38],[.66,-.38],[-.66,.38],[.66,.38]])cyl(g,.035,.03,.74,0x6a4a32,TX+lx,.37,TZ+lz,8);
  const chair=(x,z,ry,c)=>{const C=new THREE.Group();C.position.set(x,0,z);C.rotation.y=ry;g.add(C);box(C,.44,.05,.44,c,0,.46,0);box(C,.44,.5,.05,c,0,.76,-.2);for(const [a,b] of[[-.18,-.18],[.18,-.18],[-.18,.18],[.18,.18]])box(C,.04,.46,.04,0x6a4a32,a,.23,b);box(C,.38,.06,.03,0x6a4a32,0,.96,-.2);};
  chair(TX-1.0,TZ,Math.PI/2,0xe5533d);chair(TX+1.0,TZ,-Math.PI/2,0xe5533d);chair(TX,TZ+.78,Math.PI,0x3d7fd6);chair(TX,TZ-.78,0,0x3d7fd6);
  /* fruteira, cesta de pão, bule, copos */
  cyl(g,.16,.1,.07,0xc86a3a,TX-.2,.82,TZ+.05,18);[[0xff9a2e,0,.0],[0xff9a2e,.08,.06],[0xffd24a,-.07,.05],[0xe5533d,.02,-.07]].forEach(([c,dx,dz],i)=>sph(g,.055,c,TX-.2+dx,.9+.01*i,TZ+.05+dz,1,.95,1));
  const bn=box(g,.22,.04,.05,0xffd24a,TX-.2+.06,.96,TZ+.05);bn.rotation.z=.4;
  cyl(g,.14,.11,.08,0xb07a44,TX+.38,.82,TZ-.1,16);[[0,0],[.07,.03],[-.06,.04]].forEach(([dx,dz],i)=>{const p=sph(g,.07,0xe6b36a,TX+.38+dx,.9,TZ-.1+dz,1.3,.8,.8);p.rotation.y=i;});
  cyl(g,.07,.075,.12,0xffffff,TX+.05,.85,TZ-.28,14);cyl(g,.03,.03,.08,0xffffff,TX+.05,.94,TZ-.28,10);box(g,.1,.015,.015,0xffffff,TX+.14,.88,TZ-.28);
  cyl(g,.035,.03,.08,0xffe9a8,TX-.5,.84,TZ+.2,10);cyl(g,.035,.03,.08,0xffe9a8,TX-.35,.84,TZ+.28,10);
  /* luminária pendente */
  cyl(g,.006,.006,.7,0x2b2f3a,TX,2.3,TZ,6);const sh=new THREE.Mesh(new THREE.ConeGeometry(.3,.22,18,1,true),new THREE.MeshLambertMaterial({color:0xe5533d,side:THREE.DoubleSide,emissive:0x501810}));sh.position.set(TX,2.02,TZ);g.add(sh);sph(g,.07,0xfff4c0,TX,1.95,TZ).material=new THREE.MeshBasicMaterial({color:0xfff4c0});
  CASA.lamp=sh;const LP=new THREE.PointLight(0xffe0a8,.6,5.5,1.8);LP.position.set(TX,1.8,TZ);g.add(LP);CASA.LP=LP;
  /* ---------- PAREDE ESQUERDA: porta do quintal, sapateira e cabides ---------- */
  box(g,.06,2.1,1.05,0xb07a44,XL+.04,1.05,-1.35);box(g,.07,.9,.55,mat(0x9ad6ff),XL+.05,1.45,-1.35);box(g,.05,.04,.6,0xffffff,XL+.08,1.0,-1.35);cyl(g,.03,.03,.06,0xd6a820,XL+.1,1.0,-.9,10).rotation.z=Math.PI/2;
  box(g,.4,.44,.9,0x8a6a4a,XL+.25,.22,2.05);for(let i=0;i<3;i++){box(g,.38,.015,.88,0xb08a62,XL+.25,.14+i*.14,2.05);}
  [[-.1,0x2f7d6a],[.0,0xffd24a],[.12,0xe5533d]].forEach(([dz,c],i)=>{box(g,.1,.04,.26,c,XL+.28,.2+i*.14,2.05+dz*3);});
  box(g,.04,.12,.7,0x6a4a32,XL+.05,1.8,2.1);[0,.22,.44].forEach((dz,i)=>{cyl(g,.015,.015,.07,0x8a929c,XL+.1,1.8,1.9+dz,6).rotation.z=Math.PI/2;});
  box(g,.12,.46,.3,0xe5533d,XL+.17,1.5,1.9);box(g,.1,.4,.26,0x3d7fd6,XL+.16,1.5,2.12);
  /* ---------- PAREDE DIREITA: arco + aparador + porta-retratos ---------- */
  box(g,.08,2.2,.1,0xf6ead0,XR-.04,1.1,-.35);box(g,.08,2.2,.1,0xf6ead0,XR-.04,1.1,.75);box(g,.08,.14,1.2,0xf6ead0,XR-.04,2.24,.2);
  pl(g,1.1,2.1,BAS(110,210,(c,W,Hh)=>{const gr=c.createLinearGradient(0,0,0,Hh);gr.addColorStop(0,'#f0e2c8');gr.addColorStop(1,'#d8c19a');c.fillStyle=gr;c.fillRect(0,0,W,Hh);c.fillStyle='#e8d3a8';c.fillRect(W*.5,Hh*.3,W*.3,Hh*.7);c.fillStyle='#fff';c.globalAlpha=.55;c.fillRect(8,40,50,90);c.globalAlpha=1;}),XR-.06,1.05,.2,0,-Math.PI/2);
  box(g,.4,.78,1.6,0x8a5a3a,XR-.3,.39,2.0);box(g,.44,.04,1.66,0xb88a5a,XR-.3,.8,2.0);
  cyl(g,.09,.07,.14,0xffffff,XR-.3,.9,1.5,14);sph(g,.11,0x3f9a52,XR-.3,1.05,1.5,1,1.2,1);sph(g,.08,0x62c470,XR-.28,1.15,1.52);
  [[1.9,0xe5533d],[2.25,0x3d7fd6]].forEach(([z,c])=>{box(g,.03,.26,.2,c,XR-.34,.95,z);pl(g,.2,.16,BAS(60,48,(cc,W,Hh)=>{cc.fillStyle='#ffe2b8';cc.fillRect(0,0,W,Hh);cc.fillStyle='#e8a574';cc.beginPath();cc.arc(30,22,10,0,7);cc.fill();cc.fillStyle=c===0xe5533d?'#e5533d':'#3d7fd6';cc.fillRect(14,32,32,16);}),XR-.352,.96,z,0,-Math.PI/2);});
  box(g,.04,.5,1.3,0x7a4a2a,XR-.06,1.75,2.0);[1.55,2.0,2.45].forEach((z,i)=>{pl(g,.32,.38,BAS(80,96,(c,W,Hh)=>{c.fillStyle=['#9fd6c0','#ffd9a0','#cfe6ff'][i];c.fillRect(0,0,W,Hh);c.fillStyle='#fff';c.beginPath();c.arc(40,36,18,0,7);c.fill();c.fillStyle=['#e5533d','#3d7fd6','#2f7d6a'][i];c.fillRect(20,56,40,40);}),XR-.09,1.75,z,0,-Math.PI/2);});
  /* ---------- poeira/luz ---------- */
  const KL=new THREE.PointLight(0xffe0b0,.55,7,1.7);KL.position.set(-1.0,2.2,-.5);g.add(KL);CASA.KL=KL;
  const pool=new THREE.Mesh(new THREE.PlaneGeometry(1.5,2.4),new THREE.MeshBasicMaterial({color:0xfff2c8,transparent:true,opacity:.16,depthWrite:false,blending:THREE.AdditiveBlending}));pool.rotation.set(-Math.PI/2,0,.22);pool.position.set(WX+.35,.014,-2.15);g.add(pool);CASA.pool=pool;
 },
 tick(t,dt){
  CASA.curt.forEach(c=>{const p=c.geometry.attributes.position;if(!c.userData.p0)c.userData.p0=Float32Array.from(p.array);const s=c.userData.s;for(let i=0;i<p.count;i++){const x0=c.userData.p0[i*3],y0=c.userData.p0[i*3+1];p.array[i*3]=x0+Math.sin(t*1.3+y0*2.4+s)*.012*(.5-y0);}p.needsUpdate=true;});
  if(CASA.lamp)CASA.lamp.rotation.z=Math.sin(t*.8)*.012;
  if(CASA.steamOn)CASA.steamP.forEach((s,i)=>{const u=((t*.5+i/6)%1);s.visible=true;s.position.set(.25+Math.sin(t*2+i*1.7)*.03,1.12+u*.55,-3.3);const k=.5+u*1.1;s.scale.set(k,k,k);s.material.opacity=(1-u)*.5;});else CASA.steamP.forEach(s=>s.visible=false);
  if(CASA.dripOn){const u=(t*1.4)%1;CASA.dripM.visible=true;CASA.dripM.position.y=1.05-u*u*.16;CASA.dripM.material.opacity=1;}else CASA.dripM.visible=false;
 }
});
CASA.steam=on=>{CASA.steamOn=!!on;};CASA.drip=on=>{CASA.dripOn=!!on;};
}
if(!ACTS.rummage)ACTS.rummage={dur:Infinity,talkOK:1,f:(t,C)=>Object.assign({},idleF(t,C),{side:0,lean:12+5*Math.sin(t*2.6),htilt:7*Math.sin(t*1.9),uR:78+16*Math.sin(t*3.1),fR:92+22*Math.sin(t*3.1+.8),uL:-50-12*Math.sin(t*2.4+1),fL:-60-14*Math.sin(t*2.4),mouth:'smile',eyes:'open',lid:.15,hipx:1.4*Math.sin(t*2.2),by:-1})};
CASA.mode='day';
CASA.setMode=function(m){const S=SETS.casa;CASA.mode=m;
  if(!CASA.winDay)CASA.winDay=CASA.win.material.map;
  if(m==='night'&&!CASA.winNight)CASA.winNight=ctex(260,180,(c,W,Hh)=>{const gr=c.createLinearGradient(0,0,0,Hh);gr.addColorStop(0,'#070d24');gr.addColorStop(1,'#1b2a5a');c.fillStyle=gr;c.fillRect(0,0,W,Hh);c.fillStyle='#fff';for(let i=0;i<40;i++){c.globalAlpha=.4+Math.random()*.6;c.fillRect(Math.random()*W,Math.random()*Hh*.6,1.6,1.6);}c.globalAlpha=1;
    c.fillStyle='#e9e3b0';c.beginPath();c.arc(210,34,15,0,7);c.fill();c.fillStyle='#0d1430';c.fillRect(150,92,70,60);c.beginPath();c.moveTo(142,94);c.lineTo(185,62);c.lineTo(228,94);c.fill();c.fillStyle='#ffd27a';c.fillRect(165,110,16,18);
    c.fillStyle='#0a1228';c.fillRect(54,100,10,70);c.beginPath();c.arc(59,88,34,0,7);c.fill();c.fillStyle='#0b1a1c';c.fillRect(0,150,W,30);});
  if(m==='night'){S.bg=0x0a1020;S.fog=[0x0a1020,9,32];S.hemi=[0x5a6aa8,0x1c2036,.38];S.sunC=0x9fbaff;S.sunI=.14;S.rim=[0x7a96ee,.62];S.fill=[0x2a3a60,.16];
    CASA.win.material.map=CASA.winNight;CASA.LP.intensity=0;CASA.KL.intensity=.06;CASA.pool.material.color.setHex(0x6a86ff);CASA.pool.material.opacity=.07;CASA.lamp.material.emissive.setHex(0x000000);}
  else{S.bg=0xf3dfb8;S.fog=[0xf3dfb8,16,46];S.hemi=[0xfff3df,0xb8946c,.80];S.sunC=0xffe6bc;S.sunI=.5;S.rim=[0xffd9a0,.26];S.fill=[0xfff0d8,.25];
    CASA.win.material.map=CASA.winDay;CASA.LP.intensity=.6;CASA.KL.intensity=.55;CASA.pool.material.color.setHex(0xfff2c8);CASA.pool.material.opacity=.16;CASA.lamp.material.emissive.setHex(0x501810);}
  CASA.win.material.needsUpdate=true;};
