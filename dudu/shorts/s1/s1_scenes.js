/* ===== SHORT 1 — "TROCO EM BALA" (mercado do Ep.10 · caixa 3 · ~38 s) =====
   Marcão = caixa · Dudu paga com R$ 10 uma conta de R$ 9,90 · "sem troco, pode ser bala?" · HUD BALAS DE TROCO sobe 1→15 · o pote enche · ele tenta pagar com bala · loop. */
const BCOL=[0xe5533d,0xffcf2e,0x3d7fd6,0x2fa86a,0xff8a3d,0x9a5ad6,0xff6f91];
function mkBala(col,sc){sc=sc||1;const g=new THREE.Group();
  const b=new THREE.Mesh(new THREE.SphereGeometry(.05*sc,12,9),toon(col));b.scale.set(1.2,.82,.82);ink(b,.004);g.add(b);
  for(const s of[-1,1]){const c=new THREE.Mesh(new THREE.ConeGeometry(.034*sc,.055*sc,7),toon(col));c.rotation.z=-s*Math.PI/2;c.position.x=s*.074*sc;ink(c,.003);g.add(c);}
  return g;}
/* pote de vidro com balas: JAR.fill(n) mostra n balas (cresce de baixo para cima) */
const JAR=(()=>{const g=new THREE.Group();
  const glass=new THREE.Mesh(new THREE.CylinderGeometry(.16,.14,.34,18,1,true),new THREE.MeshBasicMaterial({color:0xcfefff,transparent:true,opacity:.34,side:THREE.DoubleSide,depthWrite:false}));glass.position.y=.17;g.add(glass);
  const bot=new THREE.Mesh(new THREE.CylinderGeometry(.14,.14,.02,18),toon(0xbfe3f4));bot.position.y=.01;ink(bot,.004);g.add(bot);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(.16,.012,6,22),toon(0xffffff));rim.rotation.x=Math.PI/2;rim.position.y=.34;g.add(rim);
  const lid=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,.03,14),toon(0xd6402c));lid.position.set(.34,.015,0);ink(lid,.003);g.add(lid);   /* tampa largada ao lado */
  const cs=[];const r=rnd(77);
  for(let i=0;i<48;i++){const l=Math.floor(i/7),k=i%7,a=k/6*Math.PI*2+l*.7,rad=k===6?0:.085+r()*.02;
    const c=mkBala(BCOL[(i*3+l)%7],1.05);c.position.set(Math.cos(a)*rad,.05+l*.058+r()*.01,Math.sin(a)*rad);c.rotation.set(r()*2,r()*6,r()*2);c.visible=false;g.add(c);cs.push(c);}
  g.userData.n=0;g.fill=function(n){n=Math.min(cs.length,n);cs.forEach((c,i)=>{c.visible=i<n;});g.userData.n=n;};
  g.visible=false;scene.add(g);PROPS.push(g);return g;})();
/* nota de R$ 10 e o prato de balas do caixa */
const NOTA=(()=>{const g=new THREE.Group();g.scale.setScalar(2.4);const b=new THREE.Mesh(new THREE.BoxGeometry(.17,.075,.004),toon(0xd9a441));ink(b,.003);g.add(b);
  const c=new THREE.Mesh(new THREE.CircleGeometry(.022,12),new THREE.MeshBasicMaterial({color:0x7a4a10}));c.position.set(0,0,.0025);g.add(c);g.visible=false;scene.add(g);PROPS.push(g);return g;})();
const BAL1=mkBala(0xe5533d,3.2);BAL1.visible=false;scene.add(BAL1);PROPS.push(BAL1);
const BAL2=mkBala(0x2fa86a,3.2);BAL2.visible=false;scene.add(BAL2);PROPS.push(BAL2);
const BAL3=mkBala(0xffcf2e,3.0);BAL3.visible=false;scene.add(BAL3);PROPS.push(BAL3);
const PAOS=mkPao(2.4);PAOS.visible=false;scene.add(PAOS);PROPS.push(PAOS);
/* HUD: BALAS DE TROCO */
(()=>{const st=document.createElement('style');st.textContent=`#balas{left:2.6%;top:4%;min-width:calc(var(--u)*21);border-color:#ff6f91}.vert #balas{top:6.5%}#balas b{color:#ff9fb8;font-size:calc(var(--u)*5.2);white-space:nowrap}#balas b small{font-size:.42em;margin-right:.25em;opacity:.9}#balas.bump{animation:bumpx .5s}`;document.head.appendChild(st);
  const d=document.createElement('div');d.id='balas';d.className='hud9';d.innerHTML='<em>BALAS DE TROCO</em><b id="balasV"><small>×</small>0</b>';$('stage').appendChild(d);})();
const BALAS={n:0,set(n,bump){BALAS.n=n;$('balasV').innerHTML='<small>×</small>'+n;if(bump)bumpEl($('balas'));},show(on){$('balas').classList.toggle('on',on!==false);},
  to(n,dur){const a=BALAS.n;return anim(dur||.4,u=>BALAS.set(Math.round(a+(n-a)*u)),EZ);}};
const P3={MA:[-3.9,-.5],DU:[-2.5,.1],JAR:[-3.75,1.04,-.1]};
const hideSigns=(ns)=>{for(const n of ns){const L=MK.lane[n];if(L)L.children.forEach(o=>{if(o.position&&o.position.y>2.2)o.visible=false;});}};
function stageS1(){
  NARR.clear();NARR.ghost(.5);ST('mercado');HUD.off();NARR.bub=false;
  /* placas dos caixas vizinhos (FECHADO / 4) tampavam o quadro: somem; fica só a do caixa 3 */
  hideSigns([2,4]);for(const n of[3]){const L=MK.lane[n];if(L)L.children.forEach(o=>{if(o.position&&o.position.y>2.2)o.visible=true;});}
  show(MA);place(MA,P3.MA[0],P3.MA[1],Math.PI/2);setAct(MA,'idle');MA.setLook({apron:0xd6402c});MA.S.look=null;
  show(DU);place(DU,P3.DU[0],P3.DU[1],-1.15);setAct(DU,'idle');DU.S.look=MA;
  JAR.position.set(P3.JAR[0],P3.JAR[1],P3.JAR[2]);JAR.scale.setScalar(1.25);JAR.rotation.y=0;JAR.fill(0);JAR.visible=true;
  BALAS.set(0);BALAS.show(false);
}
const two=(o)=>cut(Object.assign({at:[-3.2,1.15,-.15],d:5.0,az:6,el:9,fov:36,dv:5.0},o||{}));   /* plano aberto dos dois no caixa */
const facing=()=>{faceTo(DU,MA.S.x,MA.S.z);faceTo(MA,DU.S.x,DU.S.z);};
async function T1(){
  stageS1();
  /* A · "Deu nove e noventa." */
  facing();two({d:4.6,dv:4.6,az:4});DU.S.look=MA;
  const m1=say(MA,'s1_01');setAct(MA,'press');await W(.25);NARR.price({int:9,cents:',90',x:PRX,y:PRY,dur:2.0});sfx('bip',.8);await m1;setAct(MA,'idle');
  /* B · "Toma. Dez reais." */
  hideSigns([3]);setAct(DU,'offer');holdIn(NOTA,DU,0,{oy:.0});NOTA.rotation.set(0,0,0);
  closeOn(DU,{h:1.3,d:2.3,az:22,el:12,fov:32,dv:3.0,free:true});DU.S.look='cam';
  const d2=say(DU,'s1_02');await W(.5);NARR.tag('R$ 10,00',{C:DU,head:true,dur:1.3});await d2;
  /* C · "Sem troco. Pode ser bala?" */
  holdOut(NOTA);NOTA.visible=false;setAct(DU,'idle');
  setAct(MA,'shrug');
  closeOn(MA,{h:1.5,d:2.5,az:-20,el:12,fov:32,dv:3.2,free:true});MA.S.look='cam';
  const m3=say(MA,'s1_03');await m3;
  /* D · "Dez centavos. Pagos em açúcar." */
  BALAS.show(true);BALAS.set(1,true);JAR.fill(1);sfx('ding',.6);sfx('pop',.7);
  const r4=nar('s1_04');
  setAct(DU,'offer');holdIn(BAL1,DU,0,{oy:.03});DU.hd.t=-1.0;
  closeOn(DU,{h:1.2,d:2.3,az:16,el:12,fov:32,dv:2.9,free:true});DU.S.look='cam';
  await W(.5);NARR.stamp('PAGO EM AÇÚCAR',{col:'#d6342c',rot:-8,y:70,size:.72});await r4;
  setAct(MA,'idle');facing();
  /* E · montagem: cinco compras, cinco trocos */
  const r5=nar('s1_05');
  const step=(n,fill,lab,cam)=>{NARR.head(lab,Object.assign({col:'cream',dur:1.0},HDP));BALAS.to(n,.35);JAR.fill(fill);sfx('pop',.6);cam();};
  step(4,4,'COMPRA 2',()=>cut({at:[-3.3,1.15,-.1],d:3.4,az:12,el:14,fov:34,dv:3.6}));await W(1.0);
  step(7,7,'COMPRA 3',()=>two({d:4.4,dv:4.4,az:-10}));await W(1.0);
  step(11,11,'COMPRA 4',()=>cut({at:[-3.3,1.1,-.1],d:3.3,az:-14,el:16,fov:34,dv:3.5}));await W(1.0);
  step(15,15,'COMPRA 5',()=>two({d:3.8,dv:3.8,az:8}));await r5;
  /* F · "Tenho de menta, de café e aquela de fruta que ninguém quer." */
  holdOut(BAL1);BAL1.visible=false;setAct(MA,'shrug');
  closeOn(MA,{h:1.5,d:2.5,az:-18,el:12,fov:32,dv:3.2,free:true});MA.S.look='cam';
  const m6=say(MA,'s1_06');await W(.5);NARR.tag('MENTA',{C:MA,head:true,dur:1.0});await W(1.2);NARR.tag('CAFÉ',{C:MA,head:true,dur:1.0});await W(1.1);NARR.tag('FRUTA (NINGUÉM QUER)',{C:MA,head:true,dur:1.4});await m6;
  setAct(MA,'idle');
  /* G · "Quinze balas. Isso já é poupança." */
  const r7=nar('s1_07');
  cut({at:[P3.JAR[0],1.2,P3.JAR[2]],d:2.0,az:10,el:12,fov:32,dv:2.4});
  await W(.9);NARR.stamp('POUPANÇA',{col:'#1f9d4d',rot:-7,y:70,size:.8});sfx('cash',.7);await r7;
  /* H · "Aceita bala?" — o Dudu empurra o pote */
  facing();two({d:4.2,dv:4.2,az:4});setAct(DU,'offer');
  const d8=say(DU,'s1_08');const j0=JAR.position.x;anim(.7,u=>{JAR.position.x=j0+(-3.6-j0)*0;JAR.position.z=P3.JAR[2]+u*0;},EZ);await d8;
  /* I · "Isso não é dinheiro." */
  setAct(DU,'idle');setAct(MA,'shrug');
  closeOn(MA,{h:1.5,d:2.4,az:-16,el:12,fov:32,dv:3.0,free:true});MA.S.look='cam';
  const m9=say(MA,'s1_09');await W(.4);NARR.stamp('RECUSADO',{col:'#d6342c',rot:-9,y:70,size:.8});sfx('buzz',.5);await m9;
  /* J · "Moeda forte: só vale pra quem recebe." — o caixa come uma bala do pote */
  setAct(MA,'idle');
  const r10=nar('s1_10');
  two({d:3.9,dv:3.9,az:-6});await W(1.2);sfx('pop',.6);JAR.fill(14);BALAS.to(14,.2);setAct(DU,'shrug');await r10;
  /* K · "Quatro e noventa. Tem troco… de bala." */
  PAOS.position.set(-3.5,1.07,-.3);PAOS.rotation.y=.4;PAOS.visible=true;JAR.visible=true;
  setAct(DU,'idle');facing();two({d:4.6,dv:4.6,az:6});
  const m11=say(MA,'s1_11');await W(.2);NARR.price({int:4,cents:',90',x:PRX,y:PRY,dur:1.6});sfx('bip',.8);
  await W(1.5);closeOn(DU,{h:1.25,d:2.3,az:16,el:12,fov:32,dv:2.9,free:true});DU.S.look='cam';setAct(DU,'mad');sfx('pop',.5);await m11;
  /* L · "Fica com o pão!" — o Dudu foge */
  const d12=say(DU,'s1_12');setAct(DU,'walk',{to:[-1.0,3.4],speed:3.2});faceTo(DU,-1.0,3.4);
  two({d:5.0,dv:5.0,az:10});await d12;
  /* M · CTA */
  setAct(MA,'shrug');MA.S.look='cam';
  const r13=nar('s1_13');
  closeOn(MA,{h:1.4,d:3.2,az:-10,el:14,fov:34,dv:4.0,free:true});
  NARR.sign({title:'COMENTA AÍ',label:'QUAL FOI O TROCO MAIS ESTRANHO?',y:'12%',dur:3.4});
  await r13;await W(.6);
}
