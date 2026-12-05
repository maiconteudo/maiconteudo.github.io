'use strict';
// DUDU PREGO · Ep. 4B "Os três desejos". Animação em canvas 2D, determinística: drawFrame(t).
const W=1280,H=720,G=560,FPS=24,DUR=103;
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),sm=x=>{x=clamp(x,0,1);return x*x*(3-2*x)},lerp=(a,b,u)=>a+(b-a)*u;
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function kf(arr,t){if(t<=arr[0][0])return arr[0][1];for(let i=1;i<arr.length;i++){if(t<=arr[i][0]){const a=arr[i-1],b=arr[i];return lerp(a[1],b[1],sm((t-a[0])/(b[0]-a[0])))}}return arr[arr.length-1][1]}
function stp(arr,t){let v=arr[0][1];for(const p of arr){if(t>=p[0])v=p[1];else break}return v}

// ---------- FALAS ----------
const L=[
 [0.8,5.0,'dudu','Antes que perguntem: sim, a caixa dourada tinha uma lâmpada.'],
 [7.4,9.6,'genio','Vocês têm direito a três desejos.'],
 [10.2,11.5,'marcao','Vamos dividir.'],
 [11.9,12.7,'dudu','É.'],
 [13.1,14.0,'leo','Bora.'],
 [15.0,16.9,'marcao','Eu quero ser rico!'],
 [17.4,18.3,'genio','Feito.'],
 [22.2,23.4,'esposa','Oi, amor.'],
 [23.6,25.4,'filho','Papai, eu te amo!'],
 [25.6,26.6,'dog','Au au!'],
 [27.2,29.0,'marcao','Que merda é essa?!'],
 [29.6,37.2,'genio','Você não foi específico sobre o tipo de riqueza que queria, então eu o deixei rico naquilo que lhe fará mais feliz.'],
 [39.0,40.6,'marcao','...Legal.'],
 [41.2,43.0,'dudu','Ha ha, otário!'],
 [43.4,45.4,'dudu','Eu vou ser mais esperto.'],
 [46.0,48.0,'dudu','Eu quero ter muito dinheiro!'],
 [48.6,49.5,'genio','Feito.'],
 [56.0,58.0,'dudu','Tá de sacanagem comigo?!'],
 [58.6,65.2,'genio','Você pediu muito dinheiro, mas não foi específico, então eu lhe dei 1 milhão de moedas de 1 centavo.'],
 [65.5,66.7,'dudu','Seu filho da—'],
 [67.1,68.5,'marcao','Calma, cara...'],
 [68.9,70.5,'dudu','Mas esse maldito...'],
 [74.4,76.0,'dudu','Ué, o gênio sumiu?'],
 [76.6,78.8,'marcao','Léo, você já fez o seu pedido?'],
 [79.4,80.3,'leo','Sim.'],
 [80.9,82.7,'dudu','E aí, o que você pediu?'],
 [89.4,93.2,'dudu','Antes que perguntem: não. Eu não vou explicar.'],
].map(a=>({t0:a[0],t1:a[1],who:a[2],text:a[3]}));

// ---------- SFX (usados pelo audio.py) ----------
const rs=rng(11);const SFX=[];
const sf=(t,type,vol,f)=>SFX.push({t,type,vol:vol==null?1:vol,f:f||0});
sf(5.2,'whoosh',.7);sf(7.3,'ding',.5,1200);sf(17.6,'clep',1);sf(48.8,'clep',1);sf(20.2,'door',.8);
sf(25.7,'bark',.8,260);sf(26.1,'bark',.8,300);sf(27.2,'boom',.6);sf(56.0,'boom',.4);
for(let i=0;i<70;i++){const u=i/70;sf(49.6+5.6*Math.pow(u,.8),'plim',.3+.2*rs(),1800+rs()*1600)}
for(let t=55.4;t<70.9;t+=.55+rs()*.6)sf(t,'plim',.25,2000+rs()*1500);
sf(71.0,'plim',1,1500);sf(71.6,'whoosh',.7);sf(72.9,'clep',1);sf(73.6,'ding',.35,1900);
[[73.8,.10],[77.8,.14],[81.8,.2]].forEach(a=>sf(a[0],'piu',a[1]));sf(86.2,'piu',.8);sf(86.2,'boom',.5);
sf(1.0,'ding',.0,500);

// ---------- ESTADO DOS PERSONAGENS ----------
const C={
 dudu:{kind:'dudu',skin:'#ffffff',pants:'#ffffff',shoe:'#ffffff',s:1,ph:0,pitch:260},
 marcao:{kind:'marcao',skin:'#f0b27a',shirt:'#e03a2f',pants:'#2d4a8a',shoe:'#6b3a1e',s:1,ph:1,pitch:150},
 leo:{kind:'leo',skin:'#c98b5a',shirt:'#3a7bd5',pants:'#222a35',shoe:'#ff7a2a',s:1,ph:2,pitch:330},
 esposa:{kind:'esposa',skin:'#f3c9a0',shirt:'#f2c94c',pants:'#8a4fbf',shoe:'#6b3a1e',s:.95,ph:3,pitch:300},
 filho:{kind:'filho',skin:'#e0a878',shirt:'#37b36f',pants:'#2d4a8a',shoe:'#ffffff',s:.55,ph:4,pitch:430}
};
const MX=[[0,520],[66.4,520],[67.7,420],[71,420],[72.6,560]];
const MXf=t=>kf(MX,t);
const TR={
 dudu:{x:[[0,300]],armL:[[0,12],[.8,40],[4.8,40],[5.4,14],[7.2,26],[9.8,12],[40.8,12],[41.4,20],[43.2,12],[43.4,165],[45.2,165],[45.8,12],[46,80],[48,60],[49.8,12],[54.8,12],[55.3,55],[58,85],[65,85],[66,70],[70,12]],
  armR:[[0,12],[.8,30],[4.8,30],[5.4,14],[7.2,26],[9.8,12],[40.8,12],[41.4,98],[43.1,98],[43.5,12],[46,100],[48,70],[49.8,12],[54.8,12],[55.3,75],[58,85],[65,85],[66,70],[70,12],[89,12]],
  lookX:[[0,0],[7,0],[7.4,.7],[9.8,.7],[10.2,.7],[11.5,0],[40.6,0],[41.2,.8],[43,0],[48.6,.7],[49.8,-.5],[55,0],[58.4,.7],[65.2,0],[71.4,.2],[74,0],[80.8,.5],[83,.9],[88.6,0]],
  lookY:[[0,0],[7,0],[7.4,-.8],[9.8,-.8],[10.4,-.2],[48.6,-.6],[49.8,-.7],[51,-.7],[55,.5],[58.4,-.6],[65.2,0],[74,0],[83,-.9],[88.6,0]],
  glasses:[[0,0],[44,0],[45.6,.8],[47.9,.8],[48.4,0],[88.4,0],[88.9,1]],
  mood:[[0,'n'],[7.4,'o'],[10.2,'n'],[41.2,'h'],[43.2,'h'],[46,'n'],[49.8,'o'],[55.3,'a'],[70.5,'n'],[74.4,'o'],[80.9,'n'],[83,'o'],[88.9,'d']],
  hop:[[0,0],[41.2,0],[41.6,14],[42,0],[42.4,12],[42.8,0],[89,0]],sc:[[0,1]],vis:[[0,1]]},
 marcao:{x:MX,armL:[[0,10],[10.2,10],[10.6,150],[11.5,10],[14.4,10],[14.8,70],[16.9,70],[18,12],[22.0,55],[26.8,55],[27.2,125],[29,125],[29.6,14],[37.5,14],[38.5,45],[41,25],[66.6,14],[67.7,14]],
  armR:[[0,10],[14.4,10],[14.8,70],[16.9,70],[18,12],[22,55],[26.8,55],[27.2,125],[29,125],[29.6,14],[37.5,14],[38.5,45],[41,25],[66.6,14],[67.4,100],[70.5,100],[71.5,12]],
  lookX:[[0,0],[7.4,.6],[9.8,.6],[10.2,0],[17,.6],[18.4,0],[20,.8],[21.9,0],[41,-.7],[43,-.7],[67,-.6],[71,0],[76.6,.9],[79.4,.9],[83,.9]],
  lookY:[[0,0],[7.4,-.8],[9.8,-.8],[10.2,0],[17,-.6],[18.4,0],[19.5,-.5],[21,0],[83,-.9]],
  mood:[[0,'n'],[7.4,'o'],[10.2,'h'],[15,'h'],[18.3,'n'],[22,'o'],[22.2,'b'],[27.2,'a'],[29.6,'n'],[38.8,'b'],[41,'b'],[67,'n'],[83,'o']],
  hop:[[0,0],[14.4,0],[14.7,10],[15,0],[27.1,0],[27.4,16],[27.8,0]],sc:[[0,1],[14.4,1],[14.8,1.07],[18,1.07],[19,1]],vis:[[0,1]]},
 leo:{x:[[0,980],[81.8,980],[84.2,800]],armL:[[0,10],[13,10],[13.4,60],[14,10]],armR:[[0,10]],
  lookX:[[0,0],[7.4,-.6],[9.8,-.6],[10.2,0],[17,-.5],[18.4,0],[19.5,.7],[21.9,.4],[24,0],[49.8,-.7],[58,-.3],[71,0],[79.4,0],[83,-.2]],
  lookY:[[0,0],[7.4,-.8],[9.8,-.8],[10.2,0],[83,-.1]],
  mood:[[0,'n'],[7.4,'o'],[10.2,'n'],[13.1,'h'],[14,'n'],[22,'o'],[24.5,'n'],[49.8,'o'],[56,'n'],[79.4,'n'],[84,'h']],
  hop:[[0,0]],sc:[[0,1]],vis:[[0,1]]},
 esposa:{armL:[[0,30],[22,60]],armR:[[0,30],[22,60]],lookX:[[0,0]],lookY:[[0,0]],mood:[[0,'k']],hop:[[0,0]],sc:[[0,1]]},
 filho:{armL:[[0,40],[22.4,80]],armR:[[0,40],[22.4,80]],lookX:[[0,0]],lookY:[[0,0]],mood:[[0,'h']],hop:[[0,0]],sc:[[0,1]]}
};
function P(id,k,t,def){const a=TR[id][k];if(!a)return def;return typeof a[0][1]==='string'?stp(a,t):kf(a,t)}
function charX(id,t){
 const mx=MXf(t);
 if(id==='esposa'){const tx=mx+120;return t<20.4?1500:t<22?lerp(1500,tx,sm((t-20.4)/1.6)):tx}
 if(id==='filho'){const tx=mx-95;return t<20.5?1560:t<22.1?lerp(1560,tx,sm((t-20.5)/1.6)):tx}
 return P(id,'x',t,0)}
const runAmt=(id,t)=>(id==='esposa'&&t>=20.4&&t<22)||(id==='filho'&&t>=20.5&&t<22.1)?1:0;

// ---------- DESENHO ----------
const K='#111';
function ell(x,y,rx,ry,fill,stroke,lw,rot){ctx.beginPath();ctx.ellipse(x,y,Math.max(.01,rx),Math.max(.01,ry),rot||0,0,7);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.lineWidth=lw||5;ctx.strokeStyle=stroke;ctx.stroke()}}
function rr(x,y,w,h,r,fill,stroke,lw){ctx.beginPath();ctx.roundRect(x,y,w,h,r);if(fill){ctx.fillStyle=fill;ctx.fill()}if(stroke){ctx.lineWidth=lw||5;ctx.strokeStyle=stroke;ctx.stroke()}}
function ln(x1,y1,x2,y2,w,col){ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()}
function limb(x1,y1,x2,y2,w,col){ln(x1,y1,x2,y2,w+8,K);ln(x1,y1,x2,y2,w,col)}
function arc(x,y,r,a0,a1,w,col){ctx.lineCap='round';ctx.strokeStyle=col;ctx.lineWidth=w;ctx.beginPath();ctx.arc(x,y,r,a0,a1);ctx.stroke()}
const talking={};
function eye(ex,ey,mood,lx,ly,blink,big){
 if(mood==='k'){arc(ex,ey+4,16,Math.PI*1.1,Math.PI*1.9,5,K);return}
 const rw=19*(big?1.12:1),rh=(mood==='d'?15:25)*(big?1.15:1)*(blink?.12:1);
 ell(ex,ey,rw,rh,'#fff',K,4);
 if(!blink){const pr=mood==='o'?7:9;ell(ex+lx*8,ey+ly*9,pr,pr*1.15,K);ell(ex+lx*8+3,ey+ly*9-4,2.8,2.8,'#fff')}
}
function brows(mood,col){
 const y=-300;ctx.lineCap='round';ctx.strokeStyle=col;ctx.lineWidth=6;
 const b=(x1,y1,x2,y2)=>{ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke()};
 if(mood==='a'){b(-48,y-4,-14,y+10);b(48,y-4,14,y+10)}
 else if(mood==='o'){b(-46,y-12,-14,y-14);b(46,y-12,14,y-14)}
 else if(mood==='s'){b(-48,y+8,-14,y-4);b(48,y+8,14,y-4)}
 else if(mood==='h'||mood==='b'){b(-46,y-2,-14,y-8);b(46,y-2,14,y-8)}
}
function mouth(mood,tk,t){
 const my=-222,a=tk?.25+.75*Math.abs(Math.sin(t*13)):0;
 if(mood==='o'){ell(0,my+2,9+a*3,13+a*5,'#5a1a1a',K,4);return}
 if(mood==='a'){ell(0,my,16,6+a*12,'#5a1a1a',K,4);return}
 if(mood==='h'){if(tk||1){ctx.beginPath();ctx.moveTo(-18,my-4);ctx.quadraticCurveTo(0,my+10+a*18,18,my-4);ctx.closePath();ctx.fillStyle='#5a1a1a';ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=K;ctx.stroke()}return}
 if(mood==='k'){arc(0,my-6,14,.15*Math.PI,.85*Math.PI,5,K);return}
 if(mood==='s'){arc(0,my+10,14,1.15*Math.PI,1.85*Math.PI,5,K);return}
 if(mood==='b'){if(tk)ell(0,my,8,3+a*6,'#5a1a1a',K,3);else ln(-8,my,8,my,4,K);return}
 if(tk)ell(0,my,10,3+a*8,'#5a1a1a',K,3);else ln(-10,my,10,my,5,K);
}
function drawChar(id,t){
 const c=C[id],x=charX(id,t),run=runAmt(id,t);
 let hop=P(id,'hop',t,0);if(run)hop+=Math.abs(Math.sin(t*15))*16;
 const sc=P(id,'sc',t,1)*c.s,mood=P(id,'mood',t,'n'),tk=talking[id]?1:0;
 const lx=P(id,'lookX',t,0),ly=P(id,'lookY',t,0),aL=P(id,'armL',t,12),aR=P(id,'armR',t,12);
 const blink=((t*0.9+c.ph*.37)%3.4)<.13,bob=Math.sin(t*2.4+c.ph)*2.5;
 // sombra
 ctx.save();ctx.translate(x,G+6);ctx.scale(sc,sc);ell(0,0,48-hop*.4,10,'rgba(0,0,0,.2)');ctx.restore();
 ctx.save();ctx.translate(x,G-hop+bob*.4);ctx.scale(sc,sc);
 const dudu=c.kind==='dudu';
 const sw=run?Math.sin(t*20)*18:0;
 limb(-15,-100,-18+sw,-8,dudu?11:15,c.pants);limb(15,-100,18-sw,-8,dudu?11:15,c.pants);
 ell(-20+sw,-3,dudu?16:19,9,c.shoe,K,5);ell(20-sw,-3,dudu?16:19,9,c.shoe,K,5);
 if(dudu)rr(-17,-205,34,112,15,'#fff',K,6);else rr(-37,-206,74,118,22,c.shirt,K,6);
 const sx=dudu?20:34,sy=-190,AL=dudu?94:88;
 const arm=(sgn,a)=>{const r=a*Math.PI/180,ex=sgn*(sx+Math.sin(r)*AL),ey=sy+Math.cos(r)*AL;limb(sgn*sx,sy,ex,ey,dudu?11:14,dudu?'#fff':c.skin);ell(ex,ey,dudu?13:12,dudu?13:12,dudu?'#fff':c.skin,K,5)};
 arm(-1,aL);arm(1,aR);
 if(dudu){ // corrente
  for(let i=0;i<6;i++){const u=i/5,ang=lerp(.15,.85,u)*Math.PI;const px=-Math.cos(ang)*30,py=-188+Math.sin(ang)*26;ell(px,py,9,11,'#cfd5dc','#6b7480',3,ang-1.57)}
  ell(0,-160,13,16,'#e4e8ee','#6b7480',3);
 }
 // cabeça
 ctx.save();ctx.translate(0,bob*.6);
 if(c.kind==='esposa'){ell(60,-300,22,30,'#8a5a2e',K,5);ell(62,-262,12,32,'#8a5a2e',K,4,.3)}
 ell(0,-258,72,68,c.skin,K,6);
 if(dudu){ // topete
  ctx.fillStyle=K;ctx.beginPath();ctx.moveTo(-14,-322);ctx.quadraticCurveTo(-6,-346,2,-326);ctx.quadraticCurveTo(10,-344,18,-320);ctx.closePath();ctx.fill();
 }
 if(c.kind==='marcao'){ctx.fillStyle=K;ctx.beginPath();ctx.ellipse(0,-298,68,34,0,Math.PI,0);ctx.fill();ell(-70,-262,9,20,K);ell(70,-262,9,20,K)}
 if(c.kind==='leo'){ctx.fillStyle=K;ctx.beginPath();ctx.ellipse(0,-296,70,40,0,Math.PI,0);ctx.fill();ell(-30,-338,22,20,K);ell(10,-342,26,22,K)}
 if(c.kind==='esposa'){ctx.fillStyle='#8a5a2e';ctx.beginPath();ctx.ellipse(0,-298,70,36,0,Math.PI,0);ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=K;ctx.stroke()}
 if(c.kind==='filho'){ctx.fillStyle='#d9362b';ctx.beginPath();ctx.ellipse(0,-300,70,40,0,Math.PI,0);ctx.fill();ctx.lineWidth=5;ctx.strokeStyle=K;ctx.stroke();ln(-10,-298,70,-292,12,'#d9362b')}
 // rosto
 if(mood==='b'||dudu){ell(-46,-236,15,9,'rgba(255,120,150,.55)');ell(46,-236,15,9,'rgba(255,120,150,.55)')}
 eye(-32,-262,mood,lx,ly,blink,mood==='o');eye(32,-262,mood,lx,ly,blink,mood==='o');
 brows(mood,K);
 if(c.kind==='marcao'){ctx.fillStyle=K;ctx.beginPath();ctx.moveTo(0,-238);ctx.bezierCurveTo(-18,-252,-44,-236,-52,-224);ctx.bezierCurveTo(-34,-228,-16,-226,0,-232);ctx.bezierCurveTo(16,-226,34,-228,52,-224);ctx.bezierCurveTo(44,-236,18,-252,0,-238);ctx.fill()}
 mouth(mood,tk,t);
 if(dudu){ // óculos dourados
  const g=P('dudu','glasses',t,0),gy=lerp(-322,-262,g),gx=lerp(0,0,g),rot=lerp(-.08,0,g);
  ctx.save();ctx.translate(gx,gy);ctx.rotate(rot);
  ell(-34,0,31,24,'#4a2a18','#d4a017',6);ell(34,0,31,24,'#4a2a18','#d4a017',6);ln(-5,-4,5,-4,5,'#d4a017');
  ell(-42,-8,8,5,'rgba(255,255,255,.55)');ell(26,-8,8,5,'rgba(255,255,255,.55)');ctx.restore();
 }
 ctx.restore();ctx.restore();
}
function drawDog(t){
 const mx=MXf(t);let x=t<20.4?1450:t<22.2?lerp(1450,mx+215,sm((t-20.4)/1.8)):mx+215;
 let hop=t>=20.4&&t<22.2?Math.abs(Math.sin(t*16))*20:Math.abs(Math.sin(t*5))*(t>22.2?8:0);
 const bark=t>=25.5&&t<26.5;
 ctx.save();ctx.translate(x,G-hop);ctx.save();ctx.translate(0,hop);ell(0,6,46,8,'rgba(0,0,0,.2)');ctx.restore();
 const wag=Math.sin(t*22)*.4;
 ctx.save();ctx.translate(-42,-46);ctx.rotate(-.9+wag);limb(0,0,-8,-28,10,'#b07a3c');ctx.restore();
 ell(0,-42,44,26,'#b07a3c',K,5);
 limb(-24,-24,-26,-2,11,'#b07a3c');limb(24,-24,26,-2,11,'#b07a3c');
 ell(46,-70,28,26,'#b07a3c',K,5);ell(40,-92,10,16,'#7a4a1c',K,4,.5);ell(62,-64,16,12,'#d9a566',K,4);ell(66,-70,5,4,K);
 ell(52,-76,5,6,K);ell(52,-77,1.6,1.6,'#fff');
 if(bark){ell(64,-56,10,6+Math.abs(Math.sin(t*30))*6,'#5a1a1a',K,3)}
 ctx.restore();
}
function drawBox(t){
 const bx=740,by=G+36;
 ctx.save();ctx.translate(bx,by);
 ell(0,24,86,14,'rgba(0,0,0,.22)');
 rr(-78,-52,156,70,6,'#d4a017',K,6);rr(-78,-52,156,16,6,'#e8bd3a',K,5);
 ctx.save();ctx.translate(-78,-52);ctx.rotate(-1.1);rr(0,-14,156,14,4,'#e8bd3a',K,5);ctx.restore();
 ctx.fillStyle='#3a2a05';ctx.font='700 13px sans-serif';ctx.textAlign='center';ctx.fillText('MANUTENÇÃO',0,-8);
 // lâmpada
 const la=t<72.9?1:clamp(1-(t-72.9)/.5,0,1);
 if(la>0){ctx.globalAlpha=la;ctx.save();ctx.translate(14,-54);ctx.scale(1+(1-la)*.5,1+(1-la)*.5);
  ell(0,-8,30,14,'#f0c43a',K,5);rr(-6,-26,12,8,3,'#f0c43a',K,4);ctx.beginPath();ctx.moveTo(28,-10);ctx.quadraticCurveTo(52,-20,54,-34);ctx.strokeStyle=K;ctx.lineWidth=10;ctx.stroke();ctx.strokeStyle='#f0c43a';ctx.lineWidth=5;ctx.stroke();
  ctx.restore();ctx.globalAlpha=1}
 ctx.restore();
}
function smoke(t,t0,dur,rev){
 const u=(t-t0)/dur;if(u<0||u>1)return;
 const r=rng(5);
 for(let i=0;i<18;i++){const ph=(u*1.2+r()*.6)%1,x=754+(r()-.5)*60+Math.sin(ph*6+i)*26,y=G-30-ph*(rev?200:300);
  const a=(1-ph)*.55*Math.sin(Math.min(1,u*3)*1.57);ell(x,y,18+ph*34,16+ph*28,'rgba(130,190,255,'+a+')')}
}
function drawGenie(t){
 let g=t<5.4?0:t<7.2?sm((t-5.4)/1.8)*1.0:t<71.5?1:1-sm((t-71.5)/1.5);
 if(g<=0)return;const bounce=t<7.2?1+Math.sin(sm((t-5.4)/1.8)*3.14)*.08:1;
 const bob=Math.sin(t*1.8)*8,tk=talking.genio?1:0,sway=Math.sin(t*1.4)*14;
 ctx.save();ctx.translate(740,G-26);ctx.scale(g*bounce,g*bounce);ctx.translate(0,-bob);
 // cauda de fumaça
 ctx.beginPath();ctx.moveTo(-70,-190);ctx.bezierCurveTo(-60+sway,-110,-20,-70,14,-10);ctx.lineTo(24,-10);ctx.bezierCurveTo(20,-80,50+sway,-120,70,-190);ctx.closePath();
 ctx.fillStyle='#7fc4f0';ctx.fill();ctx.lineWidth=6;ctx.strokeStyle=K;ctx.stroke();
 // tronco
 ell(0,-250,100,110,'#7fc4f0',K,6);
 ctx.fillStyle='#fff';ctx.beginPath();ctx.moveTo(-22,-322);ctx.lineTo(22,-322);ctx.lineTo(0,-286);ctx.closePath();ctx.fill();ctx.lineWidth=4;ctx.strokeStyle=K;ctx.stroke();
 ctx.fillStyle='#c0392b';ctx.beginPath();ctx.moveTo(-9,-290);ctx.lineTo(9,-290);ctx.lineTo(13,-210);ctx.lineTo(0,-196);ctx.lineTo(-13,-210);ctx.closePath();ctx.fill();ctx.stroke();
 rr(36,-262,30,22,3,'#fff',K,3);ctx.fillStyle=K;ctx.font='700 9px sans-serif';ctx.textAlign='center';ctx.fillText('GÊNIO',51,-247);
 // braços cruzados
 limb(-82,-250,40,-214,40,'#7fc4f0');limb(82,-250,-40,-218,40,'#7fc4f0');
 ell(-4,-214,12,16,'#9bd3f5',K,4);rr(-60,-236,18,34,6,'#d4a017',K,4);
 // cabeça
 ell(0,-370,64,66,'#8fd0f7',K,6);ell(-65,-368,10,18,'#8fd0f7',K,5);ell(65,-368,10,18,'#8fd0f7',K,5);
 ctx.fillStyle=K;ctx.beginPath();ctx.ellipse(0,-420,18,12,0,Math.PI,0);ctx.fill();
 const open=g>.95&&((t>17.0&&t<17.6)||(t>48.4&&t<49));
 if(open){ell(-24,-378,13,5,'#fff',K,3);ell(24,-378,13,5,'#fff',K,3)}else{arc(-24,-376,13,.15*Math.PI,.85*Math.PI,5,K);arc(24,-376,13,.15*Math.PI,.85*Math.PI,5,K)}
 ln(-10,-352,0,-348,4,K);
 ctx.fillStyle=K;ctx.beginPath();ctx.moveTo(0,-346);ctx.bezierCurveTo(-18,-358,-40,-346,-46,-336);ctx.bezierCurveTo(-28,-338,-14,-338,0,-342);ctx.bezierCurveTo(14,-338,28,-338,46,-336);ctx.bezierCurveTo(40,-346,18,-358,0,-346);ctx.fill();
 const a=tk?.2+.8*Math.abs(Math.sin(t*12)):0;if(tk)ell(0,-326,9,3+a*8,'#3a0f0f',K,3);else ln(-8,-326,8,-326,4,K);
 // headset
 arc(0,-384,66,Math.PI*1.05,Math.PI*1.95,6,'#333');ell(-66,-370,12,16,'#333',K,3);ln(-62,-360,-40,-336,5,'#333');ell(-38,-334,6,6,'#333');
 ctx.restore();
}
function drawChick(t){
 const u=sm((t-83.4)/2.1);if(u<=0)return;
 const off=(1-u)*620,blink=((t*.9)%3)<.12,beak=t>=86.2&&t<86.9,bob=Math.sin(t*3)*4;
 ctx.save();ctx.translate(1140,G+off);ctx.scale(.8,.8);
 limb(-70,-130,-80,-14,18,'#e8a23a');limb(70,-130,80,-14,18,'#e8a23a');
 ell(-84,-8,52,13,'#e8a23a',K,6);ell(84,-8,52,13,'#e8a23a',K,6);
 ell(0,-300,215,190,'#ffe55c',K,8);
 ctx.beginPath();ctx.ellipse(120,-290,70,110,.4,0,7);ctx.fillStyle='#ffd83a';ctx.fill();ctx.lineWidth=7;ctx.strokeStyle=K;ctx.stroke();
 ctx.translate(0,bob);
 ell(20,-530,125,118,'#ffe55c',K,8);
 ctx.fillStyle='#ff9f1c';ctx.beginPath();ctx.moveTo(-92,-540);ctx.lineTo(-168,-516);ctx.lineTo(-92,-492);ctx.closePath();ctx.fill();ctx.lineWidth=7;ctx.strokeStyle=K;ctx.stroke();
 if(beak){ctx.fillStyle='#5a1a1a';ctx.beginPath();ctx.moveTo(-96,-518);ctx.lineTo(-150,-516);ctx.lineTo(-96,-500);ctx.fill()}
 if(blink)ln(-30,-552,10,-552,8,K);else{ell(-12,-554,14,16,K);ell(-8,-560,4.5,4.5,'#fff')}
 ell(-44,-498,18,10,'rgba(255,140,120,.5)');
 ctx.restore();
}
// pilha de moedas
const COINS=[];{const r=rng(3);for(let i=0;i<220;i++)COINS.push({x:r(),y:r(),r:6+r()*5,ts:49.6+r()*5.4})}
const pileP=t=>sm((t-49.8)/5.6);
function drawPile(t){
 const p=pileP(t);if(p<=0)return;const cx=250,w=330*p,h=360*p;
 ctx.beginPath();ctx.moveTo(cx-w-60*p,G+20);ctx.bezierCurveTo(cx-w*.6,G-h*.2,cx-w*.3,G-h,cx,G-h);ctx.bezierCurveTo(cx+w*.3,G-h,cx+w*.6,G-h*.2,cx+w+60*p,G+20);ctx.closePath();
 ctx.fillStyle='#a9803a';ctx.fill();ctx.lineWidth=7;ctx.strokeStyle=K;ctx.stroke();
 const r=rng(9);
 for(const c of COINS){const u=sm(clamp((t-c.ts)/.5,0,1));if(u<=0)continue;
  const px=cx+(c.x-.5)*2*w*.95,hh=h*(1-Math.pow((px-cx)/(w*1.05),2));if(hh<=4)continue;
  const py=G+10-c.y*hh*.92;ell(px,py,c.r,c.r*.8,'#e9c24f','#6b4a10',2)}
 // moedas caindo
 for(let i=0;i<40;i++){const ts=49.7+r()*5.2,u=(t-ts)/.55;if(u<0||u>1)continue;ell(cx+(r()-.5)*w*1.6,lerp(-60,G-h*.5,u*u),9,7,'#f2cf5a',K,3)}
}
// ---------- CENÁRIO ----------
function drawBG(){
 const g=ctx.createLinearGradient(0,0,0,G);g.addColorStop(0,'#59687a');g.addColorStop(1,'#7e8d9d');ctx.fillStyle=g;ctx.fillRect(-900,-600,3800,G+600);
 ctx.fillStyle='#46556a';ctx.fillRect(-900,G-170,3800,170);ctx.fillStyle='#3a475a';ctx.fillRect(-900,G-174,3800,8);
 // piso
 for(let r=0;r<8;r++){const y0=G+r*r*5+r*6,y1=G+(r+1)*(r+1)*5+(r+1)*6;for(let c=-30;c<60;c++){ctx.fillStyle=(c+r)%2?'#cdd0d4':'#b7bbc1';const x0=c*90-((c*90)-640)*r*.06;ctx.fillRect(x0,y0,92+r*5,y1-y0+1)}}
 ctx.fillStyle='#2f3a4a';ctx.fillRect(-900,G-4,3800,8);
 // bancada com cafeteira e micro-ondas
 rr(-420,G-250,760,24,6,'#8a8f96',K,5);rr(-420,G-228,760,230,0,'#e8e8ea',K,5);
 for(let i=0;i<5;i++)rr(-400+i*150,G-210,136,196,6,'#d4d6da',K,4);
 rr(-320,G-340,150,90,8,'#2b2f36',K,5);rr(-300,G-326,100,58,4,'#6b8296',K,4);ell(-176,G-296,7,7,'#f33');
 rr(40,G-330,70,80,8,'#222',K,5);ell(75,G-270,26,10,'#c0392b',K,4);rr(48,G-322,54,40,6,'#8fb7d6',K,3);
 // janela
 rr(880,110,260,210,10,'#8fd3f4',K,8);ln(1010,110,1010,320,8,K);ln(880,215,1140,215,8,K);
 ell(960,180,34,18,'#fff');ell(1080,260,40,18,'#fff');
 rr(868,100,12,230,4,'#e07a5f',K,4);rr(1140,100,12,230,4,'#e07a5f',K,4);
 // porta
 rr(1330,70,170,490,6,'#8a6a45',K,8);rr(1350,100,130,200,4,'#9b7a52',K,5);ell(1360,330,9,9,'#d4a017',K,3);
 const open=sm((t0=>0)(0));
}
let CUR=0;
function doorOpen(t){return clamp((t-20.2)/.5,0,1)*(t<24?1:clamp(1-(t-24)/.5,0,1))}
// ---------- CÂMERA ----------
const CAM=[[0,480,400,1.25],[4.4,480,400,1.25],[5.4,640,430,1.3],[7.0,740,300,1.25],[9.2,640,360,1.0],[14.2,600,330,1.1],[14.9,520,290,1.7],[17.0,740,260,1.4],[18.6,520,290,1.6],[19.8,780,340,1.1],[21.4,1000,340,1.1],[22.6,560,320,1.45],[26.8,540,300,1.7],[27.3,520,250,2.1],[29.3,520,260,1.6],[29.8,740,260,1.45],[37.4,740,260,1.45],[37.9,560,290,1.8],[40.6,430,300,1.4],[41.2,300,280,1.75],[45.8,300,300,1.5],[48.4,740,260,1.35],[49.6,420,360,1.0],[54.6,300,330,1.6],[55.8,300,300,2.1],[58.2,740,260,1.4],[65.3,300,300,1.6],[66.9,400,330,1.4],[70.8,420,330,1.1],[71.4,740,430,1.5],[73.5,640,360,1.0],[78.6,780,320,1.3],[79.4,900,300,1.9],[82.8,880,300,1.5],[85.6,860,300,0.95],[88.6,760,330,0.95],[89.2,330,300,1.9],[93.4,640,360,1.0]];
function shake(t){
 const w=(a,b,amp)=>t>=a&&t<=b?amp*(1-(t-a)/(b-a)):0;
 let s=w(27.2,28.4,12)+w(41.3,43,3)+w(56,57,7)+w(86.2,87.2,10)+(t>49.6&&t<55.4?2.5:0)+w(71,71.5,6);
 return[Math.sin(t*91)*s,Math.cos(t*77)*s]
}
// ---------- HUD ----------
function fmt(sec){sec=Math.max(0,Math.round(sec));return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')}
function drawHUD(t){
 const a=sm((t-.4)/.5);if(a<=0)return;ctx.globalAlpha=a;
 const rem=t<5.2?360:clamp(360-(t-5.2)/(73-5.2)*360,0,360);
 rr(24,24,300,52,26,'#1c1830',null);rr(24,24,300,52,26,null,'#e8b930',3);
 ell(54,50,12,12,'#fff');ctx.strokeStyle='#1c1830';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(54,50);ctx.lineTo(54,42);ctx.moveTo(54,50);ctx.lineTo(60,54);ctx.stroke();
 ctx.textAlign='left';ctx.fillStyle='#d8d0ee';ctx.font='700 13px sans-serif';ctx.fillText('LÂMPADA FECHA EM',76,44);
 ctx.fillStyle=rem<60?'#ff6b5b':'#fff';ctx.font='800 30px sans-serif';ctx.fillText(fmt(rem),76,68);
 // placar
 let label,val,sub,col='#fff';
 const wishes=t<17.6?3:t<48.8?2:t<73.6?1:0;
 if(t>=50.2&&t<73.4){label='CARGA';const v=Math.round(pileP(t)*2430);val=v.toLocaleString('pt-BR');sub=' / 350 kg';col=v>350?'#ff6b5b':'#fff'}
 else{label='DESEJOS';val=String(wishes);sub=' / 3';col=wishes===0?'#ff6b5b':'#fff'}
 const flash=[17.6,48.8,73.6].some(f=>t>=f&&t<f+.5)?1+.25*Math.sin((t%1)*6):1;
 rr(W-364,24,340,52,14,'#1c1830',null);rr(W-364,24,340,52,14,null,'#e0584a',2.5);
 ctx.fillStyle='#d8d0ee';ctx.font='700 14px sans-serif';ctx.fillText(label,W-348,56);
 ctx.save();ctx.translate(W-348+ctx.measureText(label).width+14,58);ctx.scale(flash,flash);ctx.fillStyle=col;ctx.font='800 34px sans-serif';ctx.fillText(val,0,0);const vw=ctx.measureText(val).width;ctx.fillStyle='#bdb4d8';ctx.font='600 16px sans-serif';ctx.fillText(sub,vw,0);ctx.restore();
 ctx.globalAlpha=1;
}
function wrap(text,max){const words=text.split(' '),lines=[];let cur='';for(const w of words){const test=cur?cur+' '+w:w;if(ctx.measureText(test).width>max&&cur){lines.push(cur);cur=w}else cur=test}lines.push(cur);return lines}
function drawSub(t){
 const l=L.find(l=>t>=l.t0&&t<=l.t1);if(!l)return;
 ctx.font='800 36px sans-serif';ctx.textAlign='center';ctx.lineJoin='round';
 const lines=wrap(l.text,1000),y0=H-56-(lines.length-1)*44;
 lines.forEach((s,i)=>{const y=y0+i*44;ctx.lineWidth=9;ctx.strokeStyle='rgba(0,0,0,.85)';ctx.strokeText(s,W/2,y);ctx.fillStyle='#fff';ctx.fillText(s,W/2,y)})
}
function drawEnd(t){
 if(t>=93.6){const a=sm((t-93.6)/.6);ctx.globalAlpha=a*.85;ctx.fillStyle='#000';ctx.fillRect(0,0,W,H);ctx.globalAlpha=a;ctx.textAlign='center';ctx.fillStyle='#fff';ctx.font='800 50px sans-serif';
  if(t<97.6){ctx.fillText('Em que segundo você ouviu o piu?',W/2,H/2-10);ctx.fillStyle='#ffd23f';ctx.font='900 64px sans-serif';ctx.fillText('COMENTA!',W/2,H/2+70)}
 }
 if(t>=97.8){const a=sm((t-97.8)/.6);ctx.globalAlpha=a;ctx.fillStyle='#14102a';ctx.fillRect(0,0,W,H);ctx.textAlign='center';
  ctx.fillStyle='#ffd23f';ctx.font='900 78px sans-serif';ctx.fillText('PRÓXIMO EPISÓDIO',W/2,230);
  ctx.fillStyle='#fff';ctx.font='700 38px sans-serif';ctx.fillText('Dudu Prego e 2.430 kg de moedas',W/2,300);
  rr(W/2-150,340,300,66,33,'#e8452f',null);ctx.fillStyle='#fff';ctx.font='900 34px sans-serif';ctx.fillText('SE INSCREVE!',W/2,385);
  ctx.fillStyle='#b9b2d6';ctx.font='500 22px sans-serif';ctx.fillText('Inspirado em quadrinho de Rafael Fritzen · Ângulo de Vista',W/2,520);
 }
 ctx.globalAlpha=1;
}
// ---------- FRAME ----------
function drawFrame(t){
 for(const k of Object.keys(talking))delete talking[k];
 for(const l of L)if(t>=l.t0&&t<=l.t1)talking[l.who]=1;
 ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,W,H);
 const cx=kf(CAM.map(a=>[a[0],a[1]]),t),cy=kf(CAM.map(a=>[a[0],a[2]]),t),z=kf(CAM.map(a=>[a[0],a[3]]),t),[sx,sy]=shake(t);
 ctx.save();ctx.translate(W/2+sx,H/2+sy);ctx.scale(z,z);ctx.translate(-cx,-cy);
 drawBG();
 // porta aberta com luz
 const d=doorOpen(t);if(d>0){ctx.globalAlpha=d;rr(1340,80,150,470,4,'#e9f3ff',null);ctx.globalAlpha=1}
 drawPile(t);drawBox(t);smoke(t,5.2,2.6,false);smoke(t,71.2,2.2,true);drawGenie(t);
 drawChick(t);
 for(const id of ['marcao','esposa','filho'])if(id==='marcao'||t>=20.3)drawChar(id,t);
 if(t>=20.3)drawDog(t);
 drawChar('leo',t);drawChar('dudu',t);
 if(t>=55.3&&t<58.6){const dx=300+113,dy=G-182,r=24;ctx.save();ctx.translate(dx,dy);ell(0,0,r,r,'#c98a2b',K,5);ell(0,0,r-6,r-6,'#e9c24f','#8a5a14',2);ctx.fillStyle='#5a3a08';ctx.font='900 17px sans-serif';ctx.textAlign='center';ctx.fillText('1¢',0,6);ctx.restore()}
 ctx.restore();
 drawHUD(t);drawSub(t);drawEnd(t);
 const f=t<.6?1-sm(t/.6):t>DUR-.7?sm((t-(DUR-.7))/.7):0;if(f>0){ctx.fillStyle='rgba(0,0,0,'+f+')';ctx.fillRect(0,0,W,H)}
}
window.drawFrame=drawFrame;window.TL={fps:FPS,dur:DUR,lines:L,sfx:SFX,pitch:Object.fromEntries(Object.entries(C).map(([k,v])=>[k,v.pitch])),};
window.TL.pitch.genio=110;window.TL.pitch.dog=0;
drawFrame(0);
