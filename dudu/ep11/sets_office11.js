/* ===== CENÁRIO: ESCRITÓRIO AURORA À NOITE (19:00, hora azul) — Ep.11 (derivado do Ep.6: mesma planta, luz e janela novas) ===== */
const OFC={};window.OFC=OFC;
const P1=(w,h,mat,x,y,z,rx,ry,rz)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);m.receiveShadow=true;G.add(m);return m};
const TXT=(w,h,fn)=>new THREE.MeshLambertMaterial({map:ctex(w,h,fn)});
const BAS=(w,h,fn)=>new THREE.MeshBasicMaterial({map:ctex(w,h,fn)});
function rrect(c,x,y,w,h,r){c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);}
/* tela dos monitores (compartilhada): ok / sem internet */
OFC.sc=document.createElement('canvas');OFC.sc.width=256;OFC.sc.height=160;OFC.st=new THREE.CanvasTexture(OFC.sc);
OFC.screen=function(state){const c=OFC.sc.getContext('2d'),W=256,H=160;
  if(state==='off'){c.fillStyle='#10131a';c.fillRect(0,0,W,H);c.strokeStyle='#ff5a4a';c.lineWidth=9;c.lineCap='round';
    for(let i=1;i<=3;i++){c.beginPath();c.arc(W/2,104,i*20,Math.PI*1.2,Math.PI*1.8);c.stroke();}
    c.fillStyle='#ff5a4a';c.beginPath();c.arc(W/2,104,7,0,TAU);c.fill();c.lineWidth=9;c.beginPath();c.moveTo(W/2-46,40);c.lineTo(W/2+46,128);c.stroke();
    c.fillStyle='#fff';c.font='700 24px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.fillText('SEM INTERNET',W/2,28);}
  else{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#eaf3ff');g.addColorStop(1,'#cfe2fb');c.fillStyle=g;c.fillRect(0,0,W,H);
    c.fillStyle='#4a6fa5';c.fillRect(0,0,W,18);c.fillStyle='#fff';c.font='700 12px Fredoka,Arial,sans-serif';c.textAlign='left';c.fillText('Aurora · Planilha',8,13);
    [[20,70,40],[70,50,60],[120,84,26],[170,40,70],[210,62,48]].forEach((b,i)=>{c.fillStyle=['#4a6fa5','#2f7d6a','#ffb02e','#e5533d','#7a5cd6'][i];c.fillRect(b[0],150-b[2]*1.2,28,b[2]*1.2);});
    c.fillStyle='#8aa';for(let i=0;i<6;i++)c.fillRect(14,34+i*5,100-(i%3)*18,2);}
  OFC.st.needsUpdate=true;};
OFC.screen('ok');
OFC.scrMat=new THREE.MeshBasicMaterial({map:OFC.st});OFC.scrOff=new THREE.MeshBasicMaterial({color:0x0a0d16});
/* organograma (parede + folhas impressas) */
OFC.orgTex=ctex(256,320,(c,W,H)=>{c.fillStyle='#fff';c.fillRect(0,0,W,H);c.fillStyle='#233044';c.font='700 22px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.fillText('ORGANOGRAMA',W/2,34);
  const box=(x,y,w,t,col)=>{c.fillStyle=col;rrect(c,x,y,w,34,6);c.fill();c.fillStyle='#fff';c.font='700 14px Fredoka,Arial,sans-serif';c.fillText(t,x+w/2,y+22);};
  c.strokeStyle='#233044';c.lineWidth=3;c.beginPath();c.moveTo(W/2,92);c.lineTo(W/2,118);c.moveTo(48,118);c.lineTo(208,118);c.moveTo(48,118);c.lineTo(48,138);c.moveTo(128,118);c.lineTo(128,138);c.moveTo(208,118);c.lineTo(208,138);c.moveTo(128,172);c.lineTo(128,200);c.moveTo(128,200);c.lineTo(128,228);c.stroke();
  box(78,58,100,'MARCÃO','#e5533d');box(8,138,80,'NEIDE','#2f7d6a');box(88,138,80,'VERA','#4a6fa5');box(168,138,80,'ZÉ','#7a5cd6');box(78,228,100,'DUDU (novato)','#ffb02e');
  c.fillStyle='#233044';c.font='600 13px Fredoka,Arial,sans-serif';c.fillText('responsável por tudo que der errado',W/2,290);});
OFC.sheets=[];OFC.sheetN=47;
OFC.door=function(o){o=clamp(o,0,1);const x=.46+o*.5;OFC.dl.position.x=-x;OFC.dr.position.x=x;OFC.dl.visible=OFC.dr.visible=o<.97;};
OFC.screen_set=OFC.screen;
mkSet('escritorio',{sky:false,bg:0x0b1226,fog:[0x101a36,12,42],hemi:[0x7f95d0,0x2a2540,.50],sunC:0xffd2a0,sunI:.20,rim:[0x7fa6ff,.62],fill:[0xffb877,.20],sunOff:[3,8,6],part:{c:0xaac4ff,s:.05,kind:'dust'},
 groundY:()=>0,
 build(g){
  const W2=6,ZB=-5,ZF=6.5,H=3.1;
  // piso (carpete) e teto
  const carp=ctex(256,256,(c,W,H)=>{c.fillStyle='#55688a';c.fillRect(0,0,W,H);for(let j=0;j<4;j++)for(let i=0;i<4;i++){c.fillStyle=(i+j)%2?'#4d6082':'#5c7092';c.fillRect(i*64,j*64,64,64);}c.fillStyle='rgba(255,255,255,.05)';for(let i=0;i<300;i++)c.fillRect(Math.random()*W,Math.random()*H,2,2);},[7,6]);
  P1(14,12,new THREE.MeshLambertMaterial({map:carp}),0,0,(ZB+ZF)/2,-Math.PI/2,0);
  P1(14,12,new THREE.MeshLambertMaterial({color:0xf7f6f2}),0,H,(ZB+ZF)/2,Math.PI/2,0);
  for(let i=0;i<4;i++)for(let j=0;j<3;j++){const l=new THREE.Mesh(new THREE.PlaneGeometry(1.7,.45),new THREE.MeshBasicMaterial({color:0x2a3248}));l.rotation.x=Math.PI/2;l.position.set(-4.2+i*2.8,H-.01,-3.4+j*3.6);g.add(l);}
  // paredes (um lado só)
  const wall=new THREE.MeshLambertMaterial({map:ctex(256,256,(c,W,H)=>{c.fillStyle='#f0ece2';c.fillRect(0,0,W,H);c.fillStyle='#d9d2c2';c.fillRect(0,H*.84,W,H*.16);},[4,1])});
  P1(14,H,wall,0,H/2,ZB,0,0);
  // parede da frente com abertura do elevador (|x|<.95, h<2.3)
  P1(6.05,H,wall,-3.975,H/2,ZF,0,Math.PI);P1(6.05,H,wall,3.975,H/2,ZF,0,Math.PI);P1(1.9,H-2.3,wall,0,2.3+(H-2.3)/2,ZF,0,Math.PI);
  // cabine do elevador (atrás da abertura)
  P1(1.9,2.3,new THREE.MeshBasicMaterial({color:0xf3f6f9}),0,1.15,ZF+1.6,0,Math.PI);P1(1.6,2.3,new THREE.MeshBasicMaterial({color:0xdfe5ea}),-.95,1.15,ZF+.8,0,Math.PI/2);P1(1.6,2.3,new THREE.MeshBasicMaterial({color:0xdfe5ea}),.95,1.15,ZF+.8,0,-Math.PI/2);
  P1(1.9,1.6,new THREE.MeshBasicMaterial({color:0xcfd5db}),0,2.3,ZF+.8,Math.PI/2,0);P1(1.9,1.6,new THREE.MeshLambertMaterial({color:0x777f89}),0,.001,ZF+.8,-Math.PI/2,0);
  P1(12,H,wall,-W2-1,H/2,(ZB+ZF)/2,0,Math.PI/2);P1(12,H,wall,W2+1,H/2,(ZB+ZF)/2,0,-Math.PI/2);
  // faixa de cor Aurora na parede do fundo + logo
  bxm(14,.5,.04,0x2f7d6a,0,1.0,ZB+.03);
  P1(4.0,.8,TXT(400,80,(c,W,H)=>{c.fillStyle='#2f7d6a';c.fillRect(0,0,W,H);c.fillStyle='#fff';c.font='700 46px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('AURORA',W/2,H/2+2);}),0,2.55,ZB+.03);
  // janela (cidade) — hora azul: céu azul-noite → laranja no horizonte, prédios escuros com janelinhas acesas
  P1(4.2,1.55,BAS(420,155,(c,W,H)=>{const g2=c.createLinearGradient(0,0,0,H);g2.addColorStop(0,'#0d1b45');g2.addColorStop(.55,'#2d3f86');g2.addColorStop(.82,'#e8794f');g2.addColorStop(1,'#ffb86b');c.fillStyle=g2;c.fillRect(0,0,W,H);
    const r2=rnd(11);c.fillStyle='#fff';for(let i=0;i<26;i++){c.globalAlpha=.35+r2()*.6;c.fillRect(r2()*W,r2()*H*.45,1.6,1.6);}c.globalAlpha=1;
    [[10,78,44],[58,52,38],[100,92,50],[158,62,42],[208,40,38],[258,84,46],[318,58,40],[366,76,46]].forEach(b=>{c.fillStyle='#10163a';c.fillRect(b[0],b[1],b[2],H-b[1]);c.fillStyle='#ffd27a';for(let y=b[1]+6;y<H-6;y+=11)for(let x=b[0]+5;x<b[0]+b[2]-6;x+=10)if(r2()<.38){c.globalAlpha=.55+r2()*.45;c.fillRect(x,y,4,5);}c.globalAlpha=1;});
    c.fillStyle='#0b1030';[[34,104,32],[134,84,36],[236,100,32],[298,76,44]].forEach(b=>c.fillRect(b[0],b[1],b[2],H-b[1]));
    c.strokeStyle='#8fa3d6';c.lineWidth=5;c.strokeRect(2,2,W-4,H-4);c.beginPath();c.moveTo(W/2,0);c.lineTo(W/2,H);c.stroke();}),-3.2,1.75,ZB+.025);
  // organograma na parede
  P1(1.15,1.44,new THREE.MeshLambertMaterial({map:OFC.orgTex}),3.9,1.75,ZB+.025);bxm(1.25,1.54,.03,0x3a3f4a,3.9,1.75,ZB+.01);
  // relógio
  OFC.clk=document.createElement('canvas');OFC.clk.width=OFC.clk.height=128;OFC.clt=new THREE.CanvasTexture(OFC.clk);
  OFC.clock=(h,m)=>{const c=OFC.clk.getContext('2d');c.fillStyle='#fff';c.beginPath();c.arc(64,64,60,0,TAU);c.fill();c.strokeStyle='#1a1d24';c.lineWidth=7;c.stroke();c.lineCap='round';c.lineWidth=7;const ah=((h%12)+m/60)/12*TAU,am=m/60*TAU;c.beginPath();c.moveTo(64,64);c.lineTo(64+Math.sin(ah)*28,64-Math.cos(ah)*28);c.stroke();c.lineWidth=4;c.beginPath();c.moveTo(64,64);c.lineTo(64+Math.sin(am)*46,64-Math.cos(am)*46);c.stroke();OFC.clt.needsUpdate=true;};OFC.clock(9,0);
  const cl=new THREE.Mesh(new THREE.CircleGeometry(.24,24),new THREE.MeshBasicMaterial({map:OFC.clt}));cl.position.set(.9,2.5,ZB+.03);g.add(cl);
  // ===== elevador (parede da frente) =====
  bxm(.1,2.4,.1,0x8a929c,-1.0,1.2,ZF-.05);bxm(.1,2.4,.1,0x8a929c,1.0,1.2,ZF-.05);bxm(2.1,.1,.1,0x8a929c,0,2.35,ZF-.05);
  OFC.dl=bxm(.92,2.3,.06,0xc7ced6,-.46,1.15,ZF-.1);OFC.dr=bxm(.92,2.3,.06,0xc7ced6,.46,1.15,ZF-.1);
  bxm(.06,2.0,.07,0x8a929c,-.46,1.15,ZF-.13);
  const ind=P1(.6,.24,TXT(160,64,(c,W,H)=>{c.fillStyle='#10131a';c.fillRect(0,0,W,H);c.fillStyle='#ff9d2e';c.font='700 46px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('12',W/2,H/2+2);}),0,2.62,ZF-.15,0,Math.PI);
  // ===== mesas =====
  OFC.chairs=[];
  const desk=(x,z,ry,o)=>{o=o||{};if(!o.lit)o.dark=true;const D=new THREE.Group();D.position.set(x,0,z);D.rotation.y=ry||0;g.add(D);const prev=G;G=D;
    bxm(1.5,.05,.75,o.col||0xe8e0d0,0,.74,0);bxm(.05,.72,.7,0xb9b2a4,-.7,.36,0);bxm(.05,.72,.7,0xb9b2a4,.7,.36,0);bxm(1.4,.4,.03,0xc9c2b4,0,.52,-.33);
    // monitor virado para +z local
    const stand=bxm(.1,.2,.06,0x2b303a,0,.86,-.1);const mon=bxm(.56,.34,.04,0x1d2129,0,1.1,-.12);
    const scr=new THREE.Mesh(new THREE.PlaneGeometry(.5,.29),o.dark?OFC.scrOff:OFC.scrMat);scr.position.set(0,1.1,-.098);D.add(scr);D.userData.mon=[stand,mon,scr];
    bxm(.4,.02,.14,0x3a3f4a,0,.77,.18);
    if(o.mug){cym(.04,.035,.09,0xffffff,.42,.82,.12,12);}
    G=prev;return D;};
  const chair=(x,z,ry,col)=>{const C=new THREE.Group();C.position.set(x,0,z);C.rotation.y=ry||0;g.add(C);const prev=G;G=C;
    bxm(.46,.07,.46,col||0x3a3f4a,0,.48,0);bxm(.44,.5,.06,col||0x3a3f4a,0,.78,-.21);cym(.03,.03,.34,0x8a929c,0,.28,0,8);
    for(let i=0;i<5;i++){const a=i/5*TAU;const arm=bxm(.3,.03,.04,0x2b303a,0,.1,0);arm.rotation.y=a;arm.position.set(Math.sin(a)*.15,.1,Math.cos(a)*.15);cym(.035,.035,.04,0x14171c,Math.sin(a)*.29,.04,Math.cos(a)*.29,8);}
    G=prev;OFC.chairs.push(C);return C;};
  OFC.deskD=desk(-.4,-2.0,0,{mug:true,lit:true});OFC.deskN=desk(-3.2,-3.4,0);OFC.deskM=desk(2.5,-4.15,0,{col:0xd9cdb4});
  desk(-3.2,-0.4,Math.PI/2*0,{});desk(3.4,-1.8,0,{});desk(0.9,-4.15,0,{});
  OFC.chairD=chair(-.4,-1.2,Math.PI,0x2f7d6a);OFC.chairN=chair(-3.2,-2.6,Math.PI,0x7a3a55);OFC.chairM=chair(2.5,-3.35,Math.PI,0x3d7fd6);
  OFC.chairM.userData.x0=2.5;
  // post-it do Wi-Fi na mesa do Dudu
  P1(.14,.14,TXT(100,100,(c,W,H)=>{c.fillStyle='#ffe96a';c.fillRect(0,0,W,H);c.fillStyle='#233044';c.font='700 15px Fredoka,Arial,sans-serif';c.textAlign='center';c.fillText('WI-FI:',W/2,32);c.fillText('aurora123',W/2,58);c.fillText(':)',W/2,86);}),-.1,.766,-1.78,-Math.PI/2,0);
  // placa na mesa do Marcão
  bxm(.5,.12,.03,0x233044,0,.81,-4.5);
  // ===== roteador + cabo + filtro de linha =====
  const R=new THREE.Group();R.position.set(3.9,0,-3.5);g.add(R);OFC.router=R;const pv=G;G=R;
  bxm(.34,.05,.2,0x1d2129,0,.03,0);for(const dx of[-.12,.12]){const a=cym(.008,.008,.2,0x1d2129,dx,.15,-.05,6);a.rotation.z=dx*.5;}
  OFC.led=new THREE.Mesh(new THREE.SphereGeometry(.018,8,6),new THREE.MeshBasicMaterial({color:0x42ff7a}));OFC.led.position.set(-.1,.062,.1);R.add(OFC.led);
  OFC.led2=OFC.led.clone();OFC.led2.material=OFC.led.material;OFC.led2.position.set(-.05,.062,.1);R.add(OFC.led2);G=pv;
  // filtro de linha (tomada) e cabo (segmentos)
  const strip=bxm(.3,.04,.08,0xefefef,1.6,.02,-3.5);OFC.strip=strip;
  OFC.plug=bxm(.06,.04,.05,0x1d2129,1.78,.03,-3.5);
  OFC.cable=cym(.008,.008,1,0x2b303a,2.8,.025,-3.5,6);OFC.cable.rotation.z=Math.PI/2;
  OFC.cableSet=function(px){const a=px,b=3.74;OFC.cable.scale.y=Math.max(.05,Math.abs(b-a));OFC.cable.position.x=(a+b)/2;OFC.plug.position.x=px;};OFC.cableSet(1.78);
  OFC.wifi=function(on){OFC.led.material.color.setHex(on?0x42ff7a:0xff3a2a);OFC.screen(on?'ok':'off');};
  // ===== copa (parede da esquerda) =====
  bxm(.7,.9,3.0,0xf2efe6,-5.6,.45,-2.0);bxm(.76,.05,3.06,0x6a5a48,-5.6,.92,-2.0);
  // cafeteira (virada para +x)
  const CF=new THREE.Group();CF.position.set(-5.45,.95,-2.0);g.add(CF);OFC.cafe=CF;G=CF;
  bxm(.34,.46,.38,0xcfd3d8,0,.23,0);bxm(.36,.08,.4,0x4a4f58,0,.5,0);bxm(.2,.12,.26,0x14171c,.0,.16,.1);cym(.05,.05,.03,0xffffff,.1,.04,.12,12);
  OFC.cfd=document.createElement('canvas');OFC.cfd.width=160;OFC.cfd.height=70;OFC.cft=new THREE.CanvasTexture(OFC.cfd);
  OFC.cafeDisp=(t,col)=>{const c=OFC.cfd.getContext('2d');c.fillStyle='#10131a';c.fillRect(0,0,160,70);c.fillStyle=col||'#7be36a';const L=t.split('\n');c.font='700 '+Math.round(Math.min(26,60/L.length))+'px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.textBaseline='middle';L.forEach((s,i)=>c.fillText(s,80,(70/(L.length+1))*(i+1)));OFC.cft.needsUpdate=true;};OFC.cafeDisp('PRONTO');
  const dsp=new THREE.Mesh(new THREE.PlaneGeometry(.2,.088),new THREE.MeshBasicMaterial({map:OFC.cft}));dsp.rotation.y=Math.PI/2;dsp.position.set(.192,.38,0);CF.add(dsp);
  const gar=new THREE.Mesh(new THREE.PlaneGeometry(.2,.1),new THREE.MeshLambertMaterial({map:ctex(200,100,(c,W,H)=>{c.fillStyle='#ffd24a';c.fillRect(0,0,W,H);c.strokeStyle='#233044';c.lineWidth=5;c.strokeRect(4,4,W-8,H-8);c.fillStyle='#233044';c.font='700 24px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.fillText('GARANTIA',W/2,40);c.fillText('10 ANOS',W/2,78);})}));gar.rotation.y=Math.PI/2;gar.position.set(.193,.2,-.1);CF.add(gar);
  OFC.smoke=[];for(let i=0;i<8;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(.12,10,8),new THREE.MeshBasicMaterial({color:0xcfd3d8,transparent:true,opacity:0}));s.visible=false;CF.add(s);OFC.smoke.push(s);}
  G=g;
  // micro-ondas + garrafa
  bxm(.4,.26,.34,0x2b303a,-5.6,1.08,-0.8);cym(.06,.06,.3,0x4aa5d6,-5.6,1.12,-3.0,12);
  // geladeira (porta virada para +x)
  bxm(.8,1.9,.9,0xeaeef2,-5.55,.95,.7);OFC.fdoor=new THREE.Group();OFC.fdoor.position.set(-5.14,.95,1.15);g.add(OFC.fdoor);
  { const prev=G;G=OFC.fdoor;const dm=bxm(.05,1.86,.9,0xf6f8fa,0,0,-.45);bxm(.04,.5,.05,0x8a929c,.05,.2,-.8);G=prev; }
  // interior da geladeira (aparece quando a porta abre)
  const fi=new THREE.Group();g.add(fi);{const prev=G;G=fi;bxm(.02,1.7,.82,0xffffff,-5.2,.95,.7);for(const y of[.45,.9,1.35])bxm(.5,.02,.8,0xdfe6ee,-5.35,y,.7);OFC.fi=fi;G=prev;}
  OFC.fdoorSet=function(o){OFC.fdoor.rotation.y=-o*Math.PI*.62;OFC.fdoor.position.set(-5.14,.95,1.15);fi.visible=true;};OFC.fdoorSet(0);
  // etiqueta de iogurte da Neide na prateleira
  P1(.18,.06,TXT(180,60,(c,W,H)=>{c.fillStyle='#fff7c2';c.fillRect(0,0,W,H);c.fillStyle='#c0392b';c.font='700 24px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.fillText('NEIDE',W/2,40);}),-5.2,.98,.7,0,Math.PI/2);
  // ===== impressora (direita) =====
  bxm(.9,.7,1.4,0xf2efe6,5.6,.35,-1.0);bxm(.96,.05,1.46,0x6a5a48,5.6,.72,-1.0);
  const PR=new THREE.Group();PR.position.set(5.5,.75,-1.0);g.add(PR);OFC.printer=PR;G=PR;
  bxm(.5,.3,.6,0xdfe3e8,0,.15,0);bxm(.46,.04,.5,0x2b303a,0,.32,0);bxm(.3,.02,.38,0xffffff,0,.34,0);bxm(.12,.05,.02,0x4a6fa5,-.1,.2,0);OFC.pled=new THREE.Mesh(new THREE.SphereGeometry(.016,8,6),new THREE.MeshBasicMaterial({color:0x42ff7a}));OFC.pled.position.set(-.26,.2,.05);PR.add(OFC.pled);G=g;
  // folhas (47) pré-criadas
  const sh=new THREE.Mesh(new THREE.PlaneGeometry(.21,.3),new THREE.MeshLambertMaterial({map:OFC.orgTex,side:THREE.DoubleSide}));
  for(let i=0;i<OFC.sheetN;i++){const m=sh.clone();m.visible=false;m.castShadow=false;g.add(m);OFC.sheets.push(m);}
  OFC.sheetsReset=()=>{OFC.sheets.forEach(m=>m.visible=false);};
  // ===== extras: planta, bebedouro, bandeira de aniversário =====
  cym(.28,.22,.5,0xb5603a,-5.2,.25,3.6,14);spm(.5,0x3f9a52,-5.2,.95,3.6,1,1.2,1);spm(.34,0x58b26a,-5.0,1.3,3.7);
  cym(.28,.22,.5,0xb5603a,5.2,.25,3.8,14);spm(.5,0x3f9a52,5.2,.95,3.8,1,1.2,1);
  bxm(.4,1.1,.4,0xdfe6ee,4.9,.55,2.2);cym(.14,.14,.4,0x9ad6ff,4.9,1.3,2.2,12);
  // troféu "novato do mês" (aparece no final)
  const TR=new THREE.Group();TR.position.set(.0,.8,-1.7);g.add(TR);OFC.trophy=TR;G=TR;cym(.05,.07,.04,0x8a6a1a,0,0,0,10);cym(.015,.015,.16,0xd6a820,0,.1,0,8);cym(.07,.04,.1,0xffd24a,0,.23,0,12);G=g;TR.visible=false;
  OFC.where=()=>{};
 },
 tick(t,dt){
  if(window.PART&&PART.pts)PART.pts.visible=false;
  // fumaça
  if(OFC.smokeOn){OFC.smoke.forEach((s,i)=>{const u=((t*.7+i/8)%1);s.visible=true;s.position.set(.05+Math.sin(t*2+i)*.06,.55+u*1.1,Math.cos(i*2.3)*.08);const k=.5+u*1.6;s.scale.set(k,k,k);s.material.opacity=.7*(1-u);});}
  else OFC.smoke.forEach(s=>s.visible=false);
 }
});
/* chuva de folhas da impressora */
OFC.printBurst=async function(n,gap){
  const P=OFC.printer;OFC.sheetsReset();n=Math.min(n||OFC.sheetN,OFC.sheetN);
  const r=rnd(31);
  for(let i=0;i<n;i++){const m=OFC.sheets[i];m.visible=true;const sx=5.5-.2,sy=1.12,sz=-1.0;
    const tx=3.4+r()*1.7,tz=-2.8+r()*3.2,ty=.012+i*.0009,spin=(r()-.5)*7,rz=(r()-.5)*3,t0=simT,dur=.62+r()*.25;
    m.position.set(sx,sy,sz);m.rotation.set(-Math.PI/2,0,0);
    TICKERS.push({t0,dur,fn:(e)=>{const u=e;m.position.set(sx+(tx-sx)*u,sy+Math.sin(u*Math.PI)*.9-(sy-ty)*u*u*u,sz+(tz-sz)*u);m.rotation.set(-Math.PI/2+Math.sin(u*9+i)*.6*(1-u),spin*u,rz*u*.2);},res:()=>{m.position.y=ty;m.rotation.set(-Math.PI/2,spin,rz*.2);},ease:x=>x});
    sfx('print',.6);await sleep(gap||.07);}
};
