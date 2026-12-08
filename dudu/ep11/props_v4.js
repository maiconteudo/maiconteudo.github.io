/* ===== Ep.11 v4 — tela dividida: Dudu criança DEFINITIVO, Neide jovem, cozinha da mãe, calendário/relógio de parede, painel do HUD ===== */
/* Dudu aos 6 anos: o mesmo Dudu (pele branca, óculos escuros na testa — mas de plástico e grandes demais), cabeça maior (headK), camiseta amarela, bermuda azul */
const KID4=regChar(makeChar({name:'kid4',label:'',skin:0xffffff,top:0xffd24a,torsoStyle:'shirt',pants:0x3a5fa0,shoe:0xffffff,sole:0x2a2530,scale:.64,headK:1.3,limb:1.0,
  hair:{style:'short',color:0x1b1522,shades:{}},cheek:0xff7f9a,blush:.95}));
/* Neide aos 36: mesma Neide, cabelo escuro preso, sem óculos, vestido rosa e avental */
const NEY=regChar(makeChar({name:'ney',label:'',skin:0xeab48a,top:0xff6f91,torsoStyle:'dress',apron:0xffffff,shoe:0x8a4a3a,sole:0x3a2418,scale:.97,
  hair:{style:'bun',color:0x2e1c16,tie:0xff6f91},cheek:0xff6f6f,blush:.85,limb:1.05}));
/* ---------- calendário de parede + relógio de parede (a cozinha) ---------- */
const KCAL={};
KCAL.cv=document.createElement('canvas');KCAL.cv.width=256;KCAL.cv.height=320;
KCAL.tex=new THREE.CanvasTexture(KCAL.cv);KCAL.tex.anisotropy=8;
KCAL.draw=function(today,circle){
  const c=KCAL.cv.getContext('2d'),W=256,H=320;
  c.fillStyle='#fff8e8';c.fillRect(0,0,W,H);
  c.fillStyle='#c8352d';c.fillRect(0,0,W,58);
  c.fillStyle='#fff';c.font='700 34px Fredoka,Arial,sans-serif';c.textAlign='center';c.fillText('DEZEMBRO',W/2,42);
  c.fillStyle='#8a6a4a';c.font='600 15px Fredoka,Arial,sans-serif';
  const wd='DSTQQSS';for(let i=0;i<7;i++)c.fillText(wd[i],20+i*36,80);
  const x0=3,cw=36,ch=36,y0=100;
  for(let d=1;d<=31;d++){const k=d+x0-1,col=k%7,row=Math.floor(k/7);const cx=20+col*cw,cy=y0+row*ch+14;
    c.fillStyle=(col===0)?'#c8352d':'#3a2a22';c.font='700 20px Fredoka,Arial,sans-serif';c.fillText(String(d),cx,cy);
    if(d<today){c.strokeStyle='#d63a2a';c.lineWidth=3.5;c.beginPath();c.moveTo(cx-11,cy-17);c.lineTo(cx+11,cy+4);c.moveTo(cx+11,cy-17);c.lineTo(cx-11,cy+4);c.stroke();}
    if(d===24&&circle){c.strokeStyle='#1f9a4a';c.lineWidth=5;c.beginPath();c.ellipse(cx,cy-7,19,17,0,0,TAU);c.stroke();
      c.fillStyle='#1f9a4a';c.beginPath();c.moveTo(cx,cy-36);c.lineTo(cx-8,cy-23);c.lineTo(cx+8,cy-23);c.closePath();c.fill();}
  }
  c.fillStyle='#8a6a4a';c.font='600 13px Fredoka,Arial,sans-serif';c.fillText('natal é dia 24',W/2,H-10);
  KCAL.tex.needsUpdate=true;
};
KCAL.draw(5,true);
const KCLK={};
KCLK.cv=document.createElement('canvas');KCLK.cv.width=KCLK.cv.height=128;KCLK.tex=new THREE.CanvasTexture(KCLK.cv);
KCLK.set=function(h,m,sec){const c=KCLK.cv.getContext('2d');c.clearRect(0,0,128,128);
  c.fillStyle='#fff';c.beginPath();c.arc(64,64,60,0,TAU);c.fill();c.strokeStyle='#5a3a26';c.lineWidth=7;c.stroke();
  c.fillStyle='#3a2a22';for(let i=0;i<12;i++){const a=i*Math.PI/6;c.beginPath();c.arc(64+Math.sin(a)*50,64-Math.cos(a)*50,i%3?2.4:4,0,TAU);c.fill();}
  const hand=(a,l,w,col)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(64,64);c.lineTo(64+Math.sin(a)*l,64-Math.cos(a)*l);c.stroke();};
  hand(((h%12)+m/60)*Math.PI/6,28,7,'#2a1c16');hand((m+(sec||0)/60)*Math.PI/30,42,5,'#2a1c16');hand(((sec||0))*Math.PI/30,46,2.4,'#d63a2a');
  c.fillStyle='#2a1c16';c.beginPath();c.arc(64,64,5,0,TAU);c.fill();KCLK.tex.needsUpdate=true;};
KCLK.set(10,10,0);
/* ---------- CENÁRIO: cozinha da mãe, dia claro (19 dias antes do Natal) ---------- */
const KIT={};window.KIT=KIT;
{
const rr=rnd(41);
mkSet('cozinha11',{sky:false,bg:0xf2dcb0,fog:[0xf2dcb0,14,40],hemi:[0xfff2dc,0xa88a64,.66],sunC:0xffe2b0,sunI:.6,rim:[0xffd9a0,.3],fill:[0xfff0d8,.3],sunOff:[-3,7,6],part:{c:0xfff0c0,s:.04,kind:'dust'},
 groundY:()=>0,
 build(g){
  const H=2.7,ZB=-3.1;
  /* piso de ladrilho xadrez */
  pln(12,9,new THREE.MeshLambertMaterial({map:ctex(128,128,(c,W,H2)=>{for(let i=0;i<2;i++)for(let j=0;j<2;j++){c.fillStyle=(i+j)%2?'#f4ead2':'#d9b38a';c.fillRect(i*64,j*64,64,64);}c.strokeStyle='rgba(0,0,0,.12)';c.strokeRect(0,0,W,H2);},[7,5])}),0,0,.4,-Math.PI/2,0);
  /* paredes: amarelo-manteiga + azulejo até a metade no fundo */
  const wall=new THREE.MeshLambertMaterial({color:0xf5d98a});
  pln(12,H,wall,0,H/2,ZB,0,0);pln(9,H,wall,-6,H/2,.4,0,Math.PI/2);pln(9,H,wall,6,H/2,.4,0,-Math.PI/2);
  pln(12,9,new THREE.MeshLambertMaterial({color:0xe8d6b0}),0,H,.4,Math.PI/2,0);
  pln(12,1.05,new THREE.MeshLambertMaterial({map:ctex(128,64,(c,W,H2)=>{c.fillStyle='#fff';c.fillRect(0,0,W,H2);c.strokeStyle='#8fb7d8';c.lineWidth=2;for(let x=0;x<=W;x+=16){c.beginPath();c.moveTo(x,0);c.lineTo(x,H2);c.stroke();}for(let y=0;y<=H2;y+=16){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke();}},[10,1])}),0,.55,ZB+.01,0,0);
  bxm(12,.06,.05,0x8a6a4a,0,1.08,ZB+.03);
  /* janela à direita com luz do dia e pisca-pisca */
  pln(1.7,1.25,new THREE.MeshBasicMaterial({map:ctex(256,184,(c,W,H2)=>{const gr=c.createLinearGradient(0,0,0,H2);gr.addColorStop(0,'#8ed0f5');gr.addColorStop(1,'#d8f1ff');c.fillStyle=gr;c.fillRect(0,0,W,H2);
    c.fillStyle='#fff';c.globalAlpha=.9;for(const [x,y,r] of [[60,50,24],[90,44,30],[170,70,22]]){c.beginPath();c.arc(x,y,r,0,TAU);c.fill();}c.globalAlpha=1;
    c.fillStyle='#7ab05a';c.fillRect(0,140,W,44);c.strokeStyle='#fff';c.lineWidth=9;c.strokeRect(3,3,W-6,H2-6);c.beginPath();c.moveTo(W/2,0);c.lineTo(W/2,H2);c.stroke();})}),2.35,1.65,ZB+.03);
  bxm(1.9,.07,.12,0xffffff,2.35,.99,ZB+.07);
  const cols=[0xff4a3a,0xffd24a,0x4aa5ff,0x4cd37a];KIT.lights=[];
  for(let i=0;i<14;i++){const x=1.55+i*.12,y=2.32-.07*Math.abs(Math.sin(i*.9));const b=new THREE.Mesh(new THREE.SphereGeometry(.03,8,6),new THREE.MeshBasicMaterial({color:cols[i%4]}));b.position.set(x,y,ZB+.05);g.add(b);KIT.lights.push(b);}
  /* calendário de parede — o astro da cena */
  bxm(.86,1.08,.03,0x4a2c1c,-.9,1.62,ZB+.03);
  KIT.cal=pln(.8,1.0,new THREE.MeshBasicMaterial({map:KCAL.tex}),-.9,1.62,ZB+.052);
  /* relógio de parede */
  KIT.clk=pln(.5,.5,new THREE.MeshBasicMaterial({map:KCLK.tex,transparent:true}),-1.95,2.05,ZB+.05);
  /* geladeira à esquerda, com ímãs e um desenho de criança */
  bxm(.9,1.9,.75,0xe9eef2,-3.0,.95,ZB+.45);bxm(.9,.02,.76,0xaab4bd,-3.0,1.28,ZB+.45);bxm(.04,.5,.04,0x9aa4ad,-2.58,1.6,ZB+.84);
  const dsn=pln(.34,.26,new THREE.MeshBasicMaterial({map:ctex(128,96,(c,W,H2)=>{c.fillStyle='#fff';c.fillRect(0,0,W,H2);c.fillStyle='#ffd24a';c.beginPath();c.arc(30,28,14,0,TAU);c.fill();c.fillStyle='#3a8a4a';c.fillRect(60,34,50,40);c.fillStyle='#d63a2a';c.beginPath();c.moveTo(56,34);c.lineTo(85,12);c.lineTo(114,34);c.fill();c.fillStyle='#7a5a3a';c.fillRect(78,52,14,22);})}),-3.0,1.55,ZB+.84);
  /* balcão com a mini árvore de Natal + mesa com 1 cadeira e banquinho */
  bxm(2.2,.9,.62,0xd9b88a,2.35,.45,ZB+.32);bxm(2.3,.06,.68,0x7a5a3a,2.35,.93,ZB+.32);
  const mt=new THREE.Group();mt.position.set(1.7,.96,ZB+.4);g.add(mt);KIT.mini=mt;
  [[.2,.22,.04],[.15,.2,.18],[.1,.18,.31]].forEach(([r,h,b],i)=>{const cn=new THREE.Mesh(new THREE.ConeGeometry(r,h,12),LM(i%2?0x2a9456:0x1f7a46));cn.position.set(0,b+h/2,0);mt.add(cn);});
  const stt=new THREE.Mesh(new THREE.SphereGeometry(.03,8,6),new THREE.MeshBasicMaterial({color:0xffe27a}));stt.position.set(0,.5,0);mt.add(stt);
  for(let i=0;i<10;i++){const q=new THREE.Mesh(new THREE.SphereGeometry(.014,6,5),new THREE.MeshBasicMaterial({color:cols[i%4]}));const a=i*2.3,l=(i%5)/5;q.position.set(Math.cos(a)*(.17-l*.1),.08+l*.34,Math.sin(a)*(.17-l*.1));mt.add(q);KIT.lights.push(q);}
  /* mesa de cozinha + banquinho de degrau (a criança sobe pra alcançar o calendário) */
  cym(.55,.55,.05,0xc86a3a,-2.5,.72,-.9,24);cym(.06,.06,.7,0x6a4a32,-2.5,.36,-.9,10);
  KIT.stool=new THREE.Group();KIT.stool.position.set(-.1,0,-2.5);g.add(KIT.stool);const pgg=G;G=KIT.stool;bxm(.36,.05,.3,0x3d7fd6,0,.22,0);for(const x of[-1,1])for(const z of[-1,1])bxm(.04,.22,.04,0x2a5ea6,x*.14,.11,z*.11);G=pgg;
  /* abajur teto não: luz do dia + ponto quente na parede do calendário */
  const KL=new THREE.PointLight(0xffe0b0,.7,6,1.8);KL.position.set(-.4,2.0,-1.0);g.add(KL);
 },
 tick(t,dt){if(KIT.lights)KIT.lights.forEach((b,i)=>{b.material.color.setHSL(((i*.17+Math.floor(t*1.4+i)*.11)%1),.85,.58+.12*Math.sin(t*3+i));});}
});
}
/* ---------- painel do HUD de cada tela: "6 ANOS · FALTAM 19 DIAS" ---------- */
const PNL={el:null,
  set(a,v,warm,mid){if(!PNL.el){PNL.el=document.createElement('div');PNL.el.id='pnl';PNL.el.innerHTML='<b id="pnlA"></b><em id="pnlM"></em><b id="pnlV"></b>';$('stage').appendChild(PNL.el);}
    $('pnlA').textContent=a;$('pnlV').textContent=v;$('pnlM').textContent=(mid===undefined?'FALTAM':mid);$('pnlM').style.display=(mid==='')?'none':'';
    PNL.el.classList.toggle('cold',!warm);PNL.el.classList.add('on');PNL.el.classList.remove('pop');void PNL.el.offsetWidth;PNL.el.classList.add('pop');},
  hide(){if(PNL.el)PNL.el.classList.remove('on');}};
