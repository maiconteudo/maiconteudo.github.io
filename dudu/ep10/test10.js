/* ===== TESTE DE ESTILO (abertura do Ep.10, ~22 s) — mostra o kit de narração + animação mais viva =====
   Linha do tempo só para aprovar o estilo; o episódio completo fica em scenes10.js/tl10.js.
   ?old=1 desliga o kit (NARR/LIFE) → mostra como ficava nos Eps.8/9 ("antes"). */
async function S1(){
  hideAll();useSet('rua');CARTS.forEach(c=>{cartFree(c);c.visible=false;});HP.length=0;
  show(NE);show(DU);place(NE,-.9,0,.95);place(DU,.9,.2,-.95);
  setAct(NE,'idle');setAct(DU,'idle');NE.S.look=DU;DU.S.look=NE;
  cut({at:[0,1.0,0],d:3.9,az:0,el:5,fov:38,push:.02});
  NARR.head('O PEDIDO.',{sub:'SÓ UMA COISA',dur:2.9});
  const r=nar('R01');
  await W(2.15);LIFE.gesture(NE,'point',.9);LIFE.punch(.07);
  await r;
  go({at:NE,h:1.3,d:2.7,az:16,el:4,fov:34,k:[12,7.5]});
  const n=say(NE,'N01');await W(1.5);LIFE.gesture(NE,'explain',.8);await n;
  cut({at:DU,h:1.35,d:2.2,az:-12,el:3,fov:32,push:.03});DU.S.look='cam';
  LIFE.punch(.1);const d=say(DU,'D01');await W(.2);LIFE.gesture(DU,'chest',.8);await d;
  go({at:[0,1.0,0],d:3.9,az:0,el:5,fov:38,k:[12,7.5]});
  const r2=nar('R02');await W(1.45);NARR.tag('R$ 5,00',{C:DU,head:true,dur:2.0});await r2;
}
ACTS.recibo={dur:Infinity,lifeOK:1,f:(t,C)=>Object.assign({},idleF(t,C),{side:0,uR:62+2*Math.sin(t*1.7),fR:112+3*Math.sin(t*2.1),uL:-124,fL:-158+5*Math.sin(t*3.1),lean:-2,htilt:-7,mouth:'worried',sweat:true,eo:1.3,lid:0,ba:-10,by:-10,ps:.62,lookY:.25})};
async function S2(){
  NARR.clear();NARR.ghost(.7);
  hideAll();useSet('mercado');HP.length=0;
  show(DU);place(DU,1.0,-1.6,-.5);DU.S.look='cam';
  const CT=mkCart({items:14,sc:1.12,col:0xe5533d,seed:5});cartAt(CT,-.35,-1.0,.5);
  const REC=mkRecibo({H:1.5,L:7,w:.22,A:.7,f:1.7,fwd:.95});REC.setLen(.3);scene.add(REC);holdIn(REC,DU,1,{oy:.06});
  setAct(DU,'recibo');
  cut({at:DU,h:1.1,d:3.4,az:8,el:6,fov:38,push:.02});
  NARR.head('20 MINUTOS DEPOIS…',{sub:'SÓ O PÃO, LEMBRA?',col:'cream',dur:3,y:'11%'});
  const r3=nar('R03');anim(2.6,u=>REC.setLen(.3+6.6*EZ(u)));await r3;
  go({at:DU,h:1.45,d:1.9,az:6,el:3,fov:32,k:[24,9]});LIFE.punch(.12);
  await say(DU,'D02');
  const r4=nar('R04');NARR.sign({title:'O PEDIDO',label:'SÓ O PÃO',ok:false,note:'(O CARRINHO VENCEU)',y:'9%',dur:2.6});
  await W(.55);NARR.stamp('ANULADO',{x:56,y:21.4,size:.6,rot:-9});await r4;
  await W(1.0);
}
(async()=>{
  const S=async(n,f)=>{(window.__marks=window.__marks||[]).push([n,+simT.toFixed(2)]);await f();};
  await W(.4);
  await S('S1',S1);await S('S2',S2);
  window.__done=true;window.__total=simT;
})().catch(e=>{console.error('EPISODE ERR',e&&e.stack||e);window.__err=String(e&&e.stack||e);});
window.__ready=true;requestAnimationFrame(tick);
