/* ===== CENÁRIO: ELEVADOR + SAGUÃO (térreo) + 12º ANDAR ===== */
const PLN1=(w,h,mat,x,y,z,rx,ry)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),mat);m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,0);m.receiveShadow=true;G.add(m);return m};
const STEEL=(rep)=>new THREE.MeshLambertMaterial({map:ctex(256,256,(c,W,H)=>{const g=c.createLinearGradient(0,0,W,0);g.addColorStop(0,'#b9c0c8');g.addColorStop(.5,'#dfe5ea');g.addColorStop(1,'#aab2bb');c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='rgba(60,70,85,.16)';for(let i=0;i<4;i++)c.fillRect(i*64,0,3,H);c.fillStyle='rgba(255,255,255,.18)';for(let i=0;i<4;i++)c.fillRect(i*64+4,0,5,H);},rep||[2,1])});
const ELV={};window.ELV=ELV;
mkSet('elevador',{sky:false,bg:0x2a2f3a,fog:[0x2a2f3a,22,60],hemi:[0xe6ecf6,0x80858f,.5],sunC:0xfff4e0,sunI:.42,rim:[0xcfe0ff,.14],fill:[0xfff2e0,.16],sunOff:[3,8,6],part:{c:0xffffff,s:.05,kind:'dust'},
 groundY:()=>0,
 build(g){
  const IX=1.6,IZ=1.2,IH=2.9,OP=.9; // meia-largura, meia-profundidade, altura, meia-abertura
  // ---------- interior (planos de um lado só: câmera pode ficar fora das paredes) ----------
  const flr=ctex(256,256,(c,W,H)=>{for(let j=0;j<4;j++)for(let i=0;i<4;i++){c.fillStyle=(i+j)%2?'#6b7078':'#7d838c';c.fillRect(i*64,j*64,64,64);}c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=2;for(let i=0;i<=4;i++){c.beginPath();c.moveTo(i*64,0);c.lineTo(i*64,H);c.moveTo(0,i*64);c.lineTo(W,i*64);c.stroke();}},[3,2.4]);
  PLN1(IX*2,IZ*2,new THREE.MeshLambertMaterial({map:flr}),0,.002,0,-Math.PI/2,0);
  PLN1(IX*2,IH,STEEL([3,1]),0,IH/2,-IZ,0,0);                       // fundo
  PLN1(IZ*2,IH,STEEL([2,1]),-IX,IH/2,0,0,Math.PI/2);               // esquerda
  PLN1(IZ*2,IH,STEEL([2,1]),IX,IH/2,0,0,-Math.PI/2);               // direita
  PLN1(IX*2,IZ*2,new THREE.MeshLambertMaterial({color:0xdfe3e8}),0,IH,0,Math.PI/2,0); // teto
  // luminária do teto
  const lp=new THREE.Mesh(new THREE.PlaneGeometry(2.0,.7),new THREE.MeshBasicMaterial({color:0xfffbe8}));lp.rotation.x=Math.PI/2;lp.position.set(0,IH-.01,0);g.add(lp);
  // corrimões
  for(const [x,y,z,len,ry] of [[0,1.0,-IZ+.06,IX*2-.2,0],[-IX+.06,1.0,0,IZ*2-.2,Math.PI/2],[IX-.06,1.0,0,IZ*2-.2,Math.PI/2]]){const r=cym(.025,.025,len,0xc9ced6,x,y,z,10);r.rotation.z=Math.PI/2;r.rotation.y=ry;
    for(const o of[-1,1]){const b=cym(.015,.015,.1,0xaab0b8,0,0,0,8);b.rotation.x=Math.PI/2;b.position.set(x+(ry?(x<0?.05:-.05):0)+(ry?0:o*len*.38),y,z+(ry?o*len*.38:.05));}}
  // placa de capacidade (fundo)
  PLN1(1.1,.42,new THREE.MeshLambertMaterial({map:ctex(440,168,(c,W,H)=>{c.fillStyle='#f3f1e6';c.fillRect(0,0,W,H);c.strokeStyle='#3a4150';c.lineWidth=6;c.strokeRect(5,5,W-10,H-10);c.fillStyle='#c0392b';c.font='700 34px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.fillText('CAPACIDADE',W/2,52);c.fillStyle='#1c2230';c.font='700 56px Fredoka,Arial Black,sans-serif';c.fillText('350 kg',W/2,112);c.font='600 26px Fredoka,Arial,sans-serif';c.fillText('4 PESSOAS',W/2,148);})}),0,1.95,-IZ+.01,0,0);
  // câmera de segurança (pista do final) + LED
  const dm=new THREE.Mesh(new THREE.SphereGeometry(.12,16,10,0,TAU,0,Math.PI/2),new THREE.MeshLambertMaterial({color:0x1a1d24}));dm.position.set(IX-.3,IH-.01,-IZ+.3);dm.rotation.x=Math.PI;g.add(dm);
  const led=new THREE.Mesh(new THREE.SphereGeometry(.018,8,6),new THREE.MeshBasicMaterial({color:0xff2a2a}));led.position.set(IX-.3,IH-.12,-IZ+.34);g.add(led);ELV.led=led;
  // botoeira (parede direita)
  PLN1(.5,1.1,new THREE.MeshLambertMaterial({map:ctex(200,440,(c,W,H)=>{c.fillStyle='#8a929c';c.fillRect(0,0,W,H);c.fillStyle='#2b303a';c.fillRect(10,10,W-20,H-20);let n=12;for(let r=0;r<4;r++)for(let q=0;q<3;q++){const x=34+q*66,y=40+r*92;c.fillStyle=n===12?'#ffd24a':'#dfe5ea';c.beginPath();c.arc(x,y,24,0,TAU);c.fill();c.fillStyle='#1c2230';c.font='700 26px Fredoka,Arial,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(String(n),x,y+1);n--;}})}),IX-.01,1.2,.55,0,-Math.PI/2);
  // ---------- frente: abertura + portas ----------
  const fm=STEEL([1,1]);fm.side=THREE.FrontSide;
  ELV.fw=[];ELV.fw.push(bxm(IX-OP+.7,IH,.18,0x9aa2ac,-(OP+(IX-OP+.7)/2),IH/2,IZ+.09),bxm(IX-OP+.7,IH,.18,0x9aa2ac,(OP+(IX-OP+.7)/2),IH/2,IZ+.09),
  bxm(OP*2,IH-2.3,.18,0x8a929c,0,2.3+(IH-2.3)/2,IZ+.09));
  // painel de andar (acima da porta, voltado para dentro e para fora)
  ELV.fc=document.createElement('canvas');ELV.fc.width=256;ELV.fc.height=110;ELV.ft=new THREE.CanvasTexture(ELV.fc);
  ELV.floor=(txt,col)=>{const c=ELV.fc.getContext('2d');c.fillStyle='#10131a';c.fillRect(0,0,256,110);c.fillStyle=col||'#ff9d2e';c.font='700 78px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,128,58);ELV.ft.needsUpdate=true;};
  ELV.floor('T');
  const fp=new THREE.Mesh(new THREE.PlaneGeometry(.62,.27),new THREE.MeshBasicMaterial({map:ELV.ft}));fp.position.set(0,2.6,IZ-.005);g.add(fp);
  const fp2=fp.clone();fp2.position.set(0,2.6,IZ+.19);g.add(fp2);ELV.fp2=fp2;
  const fp3=fp.clone();fp3.position.set(0,2.6,IZ-.012);fp3.rotation.y=Math.PI;g.add(fp3);
  // portas deslizantes
  ELV.dl=new THREE.Mesh(new THREE.BoxGeometry(OP,2.3,.07),new THREE.MeshLambertMaterial({color:0xc7ced6}));ELV.dr=ELV.dl.clone();ELV.dl.castShadow=ELV.dr.castShadow=true;g.add(ELV.dl);g.add(ELV.dr);
  for(const d of[ELV.dl,ELV.dr]){const s=new THREE.Mesh(new THREE.PlaneGeometry(.04,2.0),new THREE.MeshBasicMaterial({color:0x8a929c}));s.position.set(0,0,.036);d.add(s);}
  ELV.door=function(o){o=clamp(o,0,1);ELV.dl.visible=ELV.dr.visible=o<.97;const x=OP/2+o*OP*.93;ELV.dl.position.set(-x,1.15,IZ-.02);ELV.dr.position.set(x,1.15,IZ-.02);ELV.doorO=o;};ELV.door(1);
  // ---------- caixa de ferramentas (a pista!) ----------
  const TB=new THREE.Group();TB.position.set(-1.12,0,-.78);g.add(TB);ELV.tb=TB;
  const tbb=bxm(.62,.34,.34,0xf2b01e,0,.17,0);G.remove(tbb);TB.add(tbb);
  const tbl=bxm(.64,.05,.36,0xd89a10,0,.36,0);G.remove(tbl);TB.add(tbl);
  const th=new THREE.Mesh(new THREE.TorusGeometry(.11,.017,8,16,Math.PI),new THREE.MeshLambertMaterial({color:0x3a3f4a}));th.position.set(0,.385,0);TB.add(th);
  const tt=new THREE.Mesh(new THREE.PlaneGeometry(.4,.14),new THREE.MeshLambertMaterial({map:ctex(256,90,(c,W,H)=>{c.fillStyle='#1a1d24';c.fillRect(0,0,W,H);c.fillStyle='#ffd24a';c.font='700 34px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.fillText('MANUTENÇÃO',W/2,40);c.font='600 22px Fredoka,Arial,sans-serif';c.fillText('25 kg',W/2,74);})}));tt.position.set(0,.18,.171);TB.add(tt);
  // ---------- bolsa de academia (Marcão) ----------
  const GB=new THREE.Group();GB.position.set(1.15,0,-.6);g.add(GB);ELV.gb=GB;
  const gbb=cym(.17,.17,.62,0x2f3a52,0,.17,0,16);G.remove(gbb);gbb.rotation.z=Math.PI/2;GB.add(gbb);
  const gbs=bxm(.3,.04,.1,0xe5533d,0,.34,0);G.remove(gbs);GB.add(gbs);
  const gbt=new THREE.Mesh(new THREE.PlaneGeometry(.26,.1),new THREE.MeshLambertMaterial({map:ctex(128,48,(c,W,H)=>{c.fillStyle='#e5533d';c.fillRect(0,0,W,H);c.fillStyle='#fff';c.font='700 26px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.fillText('20 kg',W/2,34);})}));gbt.position.set(0,.18,.171);GB.add(gbt);
  // ---------- sacola do pão de queijo (Neide) ----------
  const BG=new THREE.Group();BG.position.set(-.3,0,.7);g.add(BG);ELV.bg=BG;
  const bgb=bxm(.3,.4,.2,0xc99a5b,0,.2,0);G.remove(bgb);BG.add(bgb);
  const bgt=new THREE.Mesh(new THREE.PlaneGeometry(.24,.2),new THREE.MeshLambertMaterial({map:ctex(128,110,(c,W,H)=>{c.fillStyle='#c99a5b';c.fillRect(0,0,W,H);c.fillStyle='#7a4a1c';c.font='700 24px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.fillText('PÃO DE',W/2,44);c.fillText('QUEIJO',W/2,76);})}));bgt.position.set(0,.22,.101);BG.add(bgt);
  // ---------- sapatos + peruca (Zé) ----------
  ELV.shoes=[];for(const s of[-1,1]){const sh=new THREE.Group();const b=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),LM(0x3a2418));b.scale.set(.1,.07,.18);b.position.y=.06;sh.add(b);sh.visible=false;sh.position.set(0,0,0);g.add(sh);ELV.shoes.push(sh);}
  const wg=new THREE.Mesh(new THREE.SphereGeometry(1,16,10),LM(0x5a3a24));wg.scale.set(.22,.09,.2);wg.position.y=.09;wg.visible=false;g.add(wg);ELV.wigP=wg;
  // ---------- relógio na parede de fora e demais ----------
  ELV.L=new THREE.Group();ELV.F=new THREE.Group();g.add(ELV.L);g.add(ELV.F);
  // ===== SAGUÃO (TÉRREO) =====
  {G=ELV.L;
   const mf=ctex(256,256,(c,W,H)=>{for(let j=0;j<4;j++)for(let i=0;i<4;i++){c.fillStyle=(i+j)%2?'#e6dfd0':'#c9c1b0';c.fillRect(i*64,j*64,64,64);}c.strokeStyle='rgba(120,110,90,.35)';c.lineWidth=3;for(let i=0;i<=4;i++){c.beginPath();c.moveTo(i*64,0);c.lineTo(i*64,H);c.moveTo(0,i*64);c.lineTo(W,i*64);c.stroke();}c.strokeStyle='rgba(150,140,120,.18)';c.lineWidth=2;for(let i=0;i<10;i++){c.beginPath();c.moveTo(Math.random()*W,0);c.quadraticCurveTo(Math.random()*W,H/2,Math.random()*W,H);c.stroke();}},[7,8]);
   PLN1(14,16,new THREE.MeshLambertMaterial({map:mf}),0,0,IZ+8,-Math.PI/2,0);
   const wallT=new THREE.MeshLambertMaterial({map:ctex(256,256,(c,W,H)=>{c.fillStyle='#e8dcc2';c.fillRect(0,0,W,H);c.fillStyle='#d9c9a6';c.fillRect(0,H*.68,W,H*.32);c.fillStyle='rgba(120,90,50,.25)';c.fillRect(0,H*.68,W,4);},[4,1])});
   PLN1(14,4,wallT,0,2,IZ+16,0,Math.PI);                                // fundo (voltado p/ elevador)
   PLN1(16,4,wallT,-7,2,IZ+8,0,Math.PI/2);PLN1(16,4,wallT,7,2,IZ+8,0,-Math.PI/2);
   PLN1(14,16,new THREE.MeshLambertMaterial({color:0xf4efe3}),0,3.9,IZ+8,Math.PI/2,0);
   // parede do elevador (face do saguão) com outros elevadores
   ELV.lw=[bxm(6.1,4,.16,0xcfc5ae,-3.95,2,IZ+.3),bxm(6.1,4,.16,0xcfc5ae,3.95,2,IZ+.3),bxm(1.8,1.7,.16,0xcfc5ae,0,3.15,IZ+.3)];
   for(const x of[-3.4,3.4]){bxm(1.8,2.4,.1,0x9aa2ac,x,1.2,IZ+.2);bxm(.04,2.2,.12,0x6a727c,x,1.2,IZ+.205);
     const ind=new THREE.Mesh(new THREE.PlaneGeometry(.5,.2),new THREE.MeshBasicMaterial({color:0x10131a}));ind.position.set(x,2.65,IZ+.26);G.add(ind);}
   // botão de chamada (ao lado do elevador)
   ELV.lw.push(PLN1(.22,.5,new THREE.MeshLambertMaterial({color:0x8a929c}),-1.45,1.15,IZ+.395,0,0));ELV.cb=[];for(const yy of[1.27,1.03]){const b=new THREE.Mesh(new THREE.CircleGeometry(.06,16),new THREE.MeshBasicMaterial({color:0xffe9a8}));b.position.set(-1.45,yy,IZ+.4);G.add(b);ELV.cb.push(b);ELV.lw.push(b);}
   // placa TÉRREO
   PLN1(2.0,.55,new THREE.MeshLambertMaterial({map:ctex(400,110,(c,W,H)=>{c.fillStyle='#233044';c.fillRect(0,0,W,H);c.fillStyle='#ffd24a';c.font='700 66px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('TÉRREO',W/2,58);})}),0,3.35,IZ+.395,0,0);
   // colunas e luminárias
   for(const z of[4,8,12])for(const x of[-5.2,5.2]){bxm(.7,4,.7,0xd8ccb2,x,2,IZ+z);}
   for(let i=0;i<5;i++){const l=new THREE.Mesh(new THREE.PlaneGeometry(1.6,.5),new THREE.MeshBasicMaterial({color:0xfffbe8}));l.rotation.x=Math.PI/2;l.position.set(0,3.88,IZ+2.2+i*3);G.add(l);}
   // portaria
   bxm(2.8,1.15,.9,0x6a4a30,3.8,.58,IZ+7.4);bxm(3.0,.08,1.05,0xe8dcc2,3.8,1.17,IZ+7.4);
   PLN1(1.6,.4,new THREE.MeshLambertMaterial({map:ctex(320,80,(c,W,H)=>{c.fillStyle='#233044';c.fillRect(0,0,W,H);c.fillStyle='#fff';c.font='700 48px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('PORTARIA',W/2,42);})}),3.8,1.65,IZ+6.94,0,Math.PI);
   // diretório do prédio
   PLN1(2.4,1.7,new THREE.MeshLambertMaterial({map:ctex(480,340,(c,W,H)=>{c.fillStyle='#1d2736';c.fillRect(0,0,W,H);c.fillStyle='#ffd24a';c.font='700 40px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.fillText('EDIFÍCIO CENTRAL',W/2,56);c.fillStyle='#fff';c.font='600 28px Fredoka,Arial,sans-serif';c.textAlign='left';[['12º','AURORA · RH'],['12º','CLÍNICA SORRISO'],['12º','CORPO FORTE ACADEMIA'],['4º','CONTABILIDADE'],['1º','CARTÓRIO']].forEach((r,i)=>{c.fillStyle='#ffd24a';c.fillText(r[0],26,112+i*44);c.fillStyle='#fff';c.fillText(r[1],90,112+i*44);});})}),-6.93,1.9,IZ+5,0,Math.PI/2);
   // vasos
   for(const [x,z] of [[-5.9,IZ+2],[5.9,IZ+2],[-5.9,IZ+13],[5.9,IZ+13],[-1.6,IZ+9.5]]){cym(.3,.24,.5,0xb5603a,x,.25,z,14);spm(.55,0x3f9a52,x,.95,z,1,1.15,1);spm(.38,0x58b26a,x+.18,1.3,z+.05);}
   // saída ao fundo (luz do dia)
   const dd=new THREE.Mesh(new THREE.PlaneGeometry(3.2,2.8),new THREE.MeshBasicMaterial({color:0xfff6d8}));dd.position.set(0,1.4,IZ+15.9);dd.rotation.y=Math.PI;G.add(dd);
   bxm(.12,2.9,.12,0x6a727c,-1.6,1.45,IZ+15.85);bxm(.12,2.9,.12,0x6a727c,1.6,1.45,IZ+15.85);bxm(3.4,.12,.12,0x6a727c,0,2.85,IZ+15.85);bxm(.06,2.8,.1,0x6a727c,0,1.4,IZ+15.84);
   // tapete
   PLN1(2.4,9,new THREE.MeshLambertMaterial({color:0x7a2a34}),0,.01,IZ+5.2,-Math.PI/2,0);
  }
  // ===== 12º ANDAR (escritório) =====
  {G=ELV.F;
   const cp=ctex(128,128,(c,W,H)=>{c.fillStyle='#3a4a6a';c.fillRect(0,0,W,H);c.fillStyle='rgba(255,255,255,.07)';for(let i=0;i<200;i++)c.fillRect(Math.random()*W,Math.random()*H,3,3);c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=2;c.strokeRect(0,0,W,H);},[14,16]);
   PLN1(14,16,new THREE.MeshLambertMaterial({map:cp}),0,0,IZ+8,-Math.PI/2,0);
   const wl=new THREE.MeshLambertMaterial({color:0xf6f3ee});
   PLN1(14,4,wl,0,2,IZ+16,0,Math.PI);PLN1(16,4,wl,-7,2,IZ+8,0,Math.PI/2);PLN1(16,4,wl,7,2,IZ+8,0,-Math.PI/2);
   PLN1(14,16,new THREE.MeshLambertMaterial({color:0xffffff}),0,3.9,IZ+8,Math.PI/2,0);
   ELV.fw2=[bxm(6.1,4,.16,0xe8e4dc,-3.95,2,IZ+.3),bxm(6.1,4,.16,0xe8e4dc,3.95,2,IZ+.3),bxm(1.8,1.7,.16,0xe8e4dc,0,3.15,IZ+.3)];
   ELV.fw2.push(bxm(6.1,.6,.05,0x4a6fa5,-3.95,1.2,IZ+.39),bxm(6.1,.6,.05,0x4a6fa5,3.95,1.2,IZ+.39));
   ELV.sc=document.createElement('canvas');ELV.sc.width=400;ELV.sc.height=110;ELV.st=new THREE.CanvasTexture(ELV.sc);ELV.setSign=(t)=>{const c=ELV.sc.getContext('2d'),W=400,H=110;c.fillStyle='#233044';c.fillRect(0,0,W,H);c.fillStyle='#ffd24a';c.font='700 62px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(t,W/2,58);ELV.st.needsUpdate=true;};ELV.setSign('12º ANDAR');PLN1(2.0,.55,new THREE.MeshLambertMaterial({map:ELV.st}),0,3.35,IZ+.395,0,0);
   for(let i=0;i<5;i++){const l=new THREE.Mesh(new THREE.PlaneGeometry(1.6,.5),new THREE.MeshBasicMaterial({color:0xfffdf5}));l.rotation.x=Math.PI/2;l.position.set(0,3.88,IZ+2.2+i*3);G.add(l);}
   // recepção + parede AURORA
   bxm(4.2,1.1,.9,0xf2f2f2,0,.55,IZ+9);bxm(4.4,.08,1.05,0x4a6fa5,0,1.12,IZ+9);
   PLN1(4.6,1.1,new THREE.MeshLambertMaterial({map:ctex(460,110,(c,W,H)=>{c.fillStyle='#2f7d6a';c.fillRect(0,0,W,H);c.fillStyle='#fff';c.font='700 50px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('AURORA · RH',W/2,40);c.font='600 28px Fredoka,Arial,sans-serif';c.fillText('Recursos Humanos',W/2,84);})}),0,2.4,IZ+15.95,0,Math.PI);
   // portas laterais
   const door=(x,rot,col,txt)=>{bxm(.1,2.3,1.3,col,x,1.15,IZ+6);PLN1(1.2,.34,new THREE.MeshLambertMaterial({map:ctex(360,100,(c,W,H)=>{c.fillStyle='#233044';c.fillRect(0,0,W,H);c.fillStyle='#fff';c.font='700 34px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,W/2,52);})}),x+(x<0?.08:-.08),2.6,IZ+6,0,rot);};
   door(-6.9,Math.PI/2,0xe5533d,'ACADEMIA CORPO FORTE');door(6.9,-Math.PI/2,0x3d9ad6,'CLÍNICA SORRISO');
   // plantas e banco
   for(const [x,z] of [[-5.9,IZ+2],[5.9,IZ+2],[-5.9,IZ+14],[5.9,IZ+14]]){cym(.3,.24,.5,0x6a727c,x,.25,z,14);spm(.55,0x3f9a52,x,.95,z,1,1.15,1);}
   bxm(2.2,.1,.6,0x8a5a2a,-3.4,.5,IZ+3.2);bxm(.1,.5,.5,0x3a3f4a,-4.4,.25,IZ+3.2);bxm(.1,.5,.5,0x3a3f4a,-2.4,.25,IZ+3.2);
   // quadro
   PLN1(1.6,1.0,new THREE.MeshLambertMaterial({map:ctex(320,200,(c,W,H)=>{c.fillStyle='#f6f3ee';c.fillRect(0,0,W,H);c.fillStyle='#4a6fa5';c.fillRect(20,120,280,60);c.fillStyle='#ffd24a';c.beginPath();c.arc(240,60,30,0,TAU);c.fill();c.fillStyle='#2f7d6a';c.beginPath();c.moveTo(20,120);c.lineTo(110,40);c.lineTo(190,120);c.fill();})}),-6.93,2.1,IZ+10,0,Math.PI/2);
  }
  G=g;
  ELV.where=function(w){ELV.L.visible=w==='lobby';ELV.F.visible=w==='f12';};ELV.where('lobby');
 },
 tick(t,dt){if(window.PART&&PART.pts)PART.pts.visible=false;if(ELV.fw){const hide=ELV.cutOK&&camera.position.z>1.9;const lob=ELV.L.visible;ELV.fw.forEach(m=>m.visible=!hide);ELV.lw.forEach(m=>m.visible=!hide);ELV.fw2.forEach(m=>m.visible=!hide);if(ELV.fp2)ELV.fp2.visible=!hide;ELV.dl.visible=ELV.dr.visible=(ELV.doorO<.97)&&!hide;}if(ELV.led)ELV.led.material.color.setHex((Math.floor(t*1.6)%2)?0xff2a2a:0x5a1010);}
});
