/* ===== KIT E13 — Ep.13 "E se a vida durasse 1.000 anos?" (carregar DEPOIS de set_casa.js e phone_kit.js) =====
   HUD2: 2 medidores simultâneos (IDADE + PACIÊNCIA DA MÃE) · E13.age(C,idade): cabelo branco/barba/bengala · E13.baby(C)/E13.babyOff(C)/E13.pop(C): bebê de 30 anos
   E13.spoon: aviãozinho da colher (ACTS.plane) · E13.pages(n): folhas de calendário voando pela casa · E13.era(i): luz+janela de cada época · E13.cal(ano): calendário da parede
   E13.chinAt(x,z,ry): o chinelo da Neide (easter egg, em todas as épocas) */
const E13={};window.E13=E13;
(()=>{const st=document.createElement('style');st.textContent=`
#m2{position:absolute;left:2.4%;right:2.4%;top:3.2%;display:flex;gap:calc(var(--u)*1.6);opacity:0;transform:translateY(-30%) scale(.88);transition:opacity .3s,transform .3s;pointer-events:none}
.vert #m2{top:5.4%}
#m2.on{opacity:1;transform:none}
#m2 .p{flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(var(--u)*.4);background:rgba(36,26,46,.94);border:calc(var(--u)*.3) solid #ff9d2e;border-radius:calc(var(--u)*2.2);padding:calc(var(--u)*.8) calc(var(--u)*1.1)}
#m2 .p+.p{border-color:#4cd37a}
#m2 em{font-style:normal;font-weight:700;font-size:calc(var(--u)*1.55);letter-spacing:.13em;color:#c9d2e0;white-space:nowrap}
#m2 b{font-size:calc(var(--u)*5.4);line-height:1;font-weight:700;color:#ffd29a;font-variant-numeric:tabular-nums;white-space:nowrap}
#m2 b small{font-size:.4em;margin-left:.2em;opacity:.85}
#m2 i{font-style:normal;font-weight:700;font-size:calc(var(--u)*1.6);color:#ffb86b;letter-spacing:.12em}
#m2 .bar{width:100%;height:calc(var(--u)*2.3);background:#14101a;border-radius:calc(var(--u)*1.2);overflow:hidden;border:calc(var(--u)*.2) solid #0c0a10}
#m2 .bar u{display:block;height:100%;width:100%;background:linear-gradient(#8bf5b4,#2fb36a);border-radius:calc(var(--u)*1.2)}
#m2 .p+.p b{color:#a8ffc9}
#m2 .p.bump{animation:m2b .5s}
@keyframes m2b{0%{transform:scale(1)}30%{transform:scale(1.13)}100%{transform:scale(1)}}`;document.head.appendChild(st);
  const d=document.createElement('div');d.id='m2';
  d.innerHTML='<div class="p" id="m2p1"><em>IDADE</em><b><span id="m2a">30</span><small>anos</small></b><i id="m2y">ANO 2026</i></div><div class="p" id="m2p2"><em>PACIÊNCIA DA MÃE</em><div class="bar"><u id="m2pb"></u></div><b id="m2p">100<small>%</small></b></div>';
  $('stage').appendChild(d);})();
const HUD2={a:30,show(on){$('m2').classList.toggle('on',on!==false);},
  /* a idade conta até n (e o ano acompanha) */
  age(n,o){o=o||{};const from=HUD2.a;HUD2.a=n;const set=v=>{$('m2a').textContent=Math.round(v);$('m2y').textContent='ANO '+(2026+Math.round(v)-30);};
    if(o.snap||!(o.dur>0)&&o.dur!==undefined){set(n);}else anim(o.dur||.55,u=>set(from+(n-from)*u),EZ);
    if(o.bump!==false)bumpEl($('m2p1'));},
  pac(p,bump){$('m2pb').style.width=p+'%';$('m2p').innerHTML=p+'<small>%</small>';if(bump)bumpEl($('m2p2'));}};
window.HUD2=HUD2;
/* ---------- helpers de cor/mesh ---------- */
const lerpHex=(a,b,t)=>new THREE.Color(a).lerp(new THREE.Color(b),t).getHex();
const e13m=(geo,col,x,y,z,sx,sy,sz,o)=>{const m=new THREE.Mesh(geo,toon(col));m.position.set(x||0,y||0,z||0);if(sx!==undefined)m.scale.set(sx,sy,sz);if(o!==false)ink(m,.01);return m;};
/* ---------- Dudu envelhece: cabelo branco, barba, bengala ---------- */
E13.cane=(()=>{const g=new THREE.Group(),wd=0x8a5a30;
  const sh=new THREE.Mesh(new THREE.CylinderGeometry(.017,.02,.74,8),toon(wd));sh.position.y=-.28;g.add(sh);
  const hd=new THREE.Mesh(new THREE.TorusGeometry(.065,.018,8,16,Math.PI*1.1),toon(wd));hd.position.set(.06,.09,0);hd.rotation.z=.2;g.add(hd);
  const tip=new THREE.Mesh(new THREE.CylinderGeometry(.021,.023,.04,8),toon(0x2a2530));tip.position.y=-.66;g.add(tip);
  g.visible=false;scene.add(g);return g;})();
E13.age=function(C,age){
  const t=clamp((age-30)/330,0,1);
  C.setLook({hair:{style:'short',color:lerpHex(0x1b1522,0x5e6584,t),shades:{}}});
  if(!C.beardG){const g=new THREE.Group();C.faceG.add(g);C.beardG=g;
    const wh=0x6a7192;C.beardB=e13m(new THREE.SphereGeometry(1,22,16),wh,0,-.2,.12,.19,.1,.14);g.add(C.beardB);ink(C.beardB,.022);
    C.beardS=[-1,1].map(s=>{const m=e13m(new THREE.SphereGeometry(1,14,10),wh,s*.2,-.1,.1,.07,.1,.09);ink(m,.02);g.add(m);return m;});
    C.beardM=[-1,1].map(s=>{const m=e13m(new THREE.SphereGeometry(1,14,10),wh,s*.06,-.062,.292,.085,.032,.03,false);m.rotation.z=-s*.35;g.add(m);return m;});}
  const L=clamp((age-60)/900,0,1),sy=.06+.05*L;
  C.beardG.visible=age>=80;C.beardB.scale.set(.19+.03*L,sy,.14+.02*L);C.beardB.position.set(0,-.125-sy,.12);
  C.beardM.forEach(m=>m.visible=age>=250);
  const cane=age>=300;E13.cane.visible=cane;if(cane)holdIn(E13.cane,C,0,{ox:0,oy:.02,oz:.04});else holdOut(E13.cane);
};
E13.ageOff=function(C){E13.age(C,30);C.beardG.visible=false;E13.cane.visible=false;holdOut(E13.cane);};
/* ---------- Dudu BEBÊ de 30 anos: babador + chupeta (que sai voando: POP) ---------- */
E13.baby=function(C){
  if(!C.babyG){const g=new THREE.Group(),bb=e13m(new THREE.SphereGeometry(1,22,14),0x1f9bff,0,-.4,.16,.19,.12,.045);bb.rotation.x=-.2;g.add(bb);
    g.add(e13m(new THREE.SphereGeometry(.045,12,10),0xffd23f,0,-.395,.2,1,1,.5));
    g.add(e13m(new THREE.SphereGeometry(.018,8,6),0xff7a2e,.035,-.385,.232,1,.6,1,false));
    for(const s of[-1,1]){const st=new THREE.Mesh(new THREE.CylinderGeometry(.011,.011,.2,6),toon(0xffffff));st.position.set(s*.2,-.27,.07);st.rotation.z=s*.6;g.add(st);}
    C.faceG.add(g);C.babyG=g;
    const p=new THREE.Group();const sc=0x57c7ff;
    const shield=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,.012,18),toon(sc));shield.rotation.x=Math.PI/2;ink(shield,.006);p.add(shield);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(.042,.011,8,16),toon(0xff8fc6));ring.position.z=.035;p.add(ring);
    const nip=new THREE.Mesh(new THREE.SphereGeometry(.034,12,10),toon(0xffc2d4));nip.position.z=-.03;p.add(nip);
    p.position.set(0,-.1,.31);C.faceG.add(p);C.pacG=p;}
  C.babyG.visible=true;C.faceG.add(C.pacG);C.pacG.position.set(0,-.1,.31);C.pacG.rotation.set(0,0,0);C.pacG.scale.set(1,1,1);C.pacG.visible=true;};
E13.babyOff=function(C){if(C.babyG)C.babyG.visible=false;if(C.pacG)C.pacG.visible=false;};
E13.pop=function(C){const p=C.pacG;if(!p||!p.visible)return Promise.resolve();
  const wp=new THREE.Vector3(),q=new THREE.Quaternion(),sc=new THREE.Vector3();p.updateWorldMatrix(true,false);p.matrixWorld.decompose(wp,q,sc);
  scene.add(p);p.position.copy(wp);p.quaternion.copy(q);p.scale.copy(sc);
  const h=C.hd.v||0,vx=Math.sin(h)*1.6+.7,vz=Math.cos(h)*1.6+.5;sfx('boing',.7);sfx('pop',.7);
  return anim(.9,(u,_,dt)=>{const t=u*.9,y=wp.y+2.6*t-4.9*t*t;p.position.set(wp.x+vx*t,Math.max(.05,y),wp.z+vz*t);p.rotation.x+=dt*14;p.rotation.z+=dt*9;if(u>=1||y<.05&&t>.3){}},x=>x).then(()=>{p.visible=false;});};
/* ---------- aviãozinho: colher na mão da Neide (a mão desenha o círculo) ---------- */
if(!ACTS.plane)ACTS.plane={dur:Infinity,talkOK:1,f:(t,C)=>Object.assign({},idleF(t,C),{side:0,uR:92+14*Math.sin(t*5.4),fR:58+32*Math.cos(t*5.4),lean:5+2*Math.sin(t*2.7),htilt:4*Math.sin(t*2.7),mouth:'big',eyes:'open',hipx:1.2*Math.sin(t*2.7),by:-2})};
E13.spoon=(()=>{const g=new THREE.Group();
  const h=new THREE.Mesh(new THREE.CylinderGeometry(.011,.014,.3,8),toon(0xc9ced4));h.rotation.x=Math.PI/2;h.position.z=.12;ink(h,.006);g.add(h);
  const b=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),toon(0xc9ced4));b.scale.set(.05,.018,.07);b.position.z=.3;ink(b,.007);g.add(b);
  const pu=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),toon(0x7bd45a));pu.scale.set(.04,.022,.05);pu.position.set(0,.016,.3);g.add(pu);
  g.scale.setScalar(1.7);g.visible=false;scene.add(g);return g;})();
on(()=>{if(E13.spoon.visible&&E13.spoonC){const t=simT;E13.spoon.rotation.order='YXZ';E13.spoon.rotation.set(-.35+.4*Math.sin(t*5.4),E13.spoonC.hd.v+.3*Math.cos(t*5.4),.5*Math.sin(t*5.4));}});
E13.spoonOn=C=>{E13.spoonC=C;holdIn(E13.spoon,C,1,{oy:.03});};E13.spoonOff=()=>{holdOut(E13.spoon);E13.spoon.visible=false;};
/* ---------- folhas de calendário voando pela cozinha (primeiro plano: profundidade) ---------- */
const PT=[3,17,28,31].map(n=>ctex(64,80,(c,w,h)=>{c.fillStyle='#fffdf4';c.fillRect(0,0,w,h);c.fillStyle='#d6342c';c.fillRect(0,0,w,18);c.fillStyle='#14101a';c.font='700 38px Fredoka,Arial';c.textAlign='center';c.fillText(String(n),w/2,64);c.strokeStyle='#cfc6a8';c.lineWidth=3;c.strokeRect(1,1,w-2,h-2);}));
E13.pages=function(n,o){o=o||{};const dur=o.dur||1.3,L=[];
  for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(o.sz||.46,o.sz||.575),new THREE.MeshBasicMaterial({map:(o.tex||PT)[i%(o.tex||PT).length],transparent:!!o.tex,side:THREE.DoubleSide}));
    m.userData={a:[(o.x0===undefined?-2.6:o.x0)+Math.random()*(o.xw||6),.5+Math.random()*1.9,(o.z0===undefined?-3.1:o.z0)+Math.random()*1.7],v:[(Math.random()-.5)*2.4,.8+Math.random()*1.8,2.8+Math.random()*2.6],r:[(Math.random()-.5)*11,(Math.random()-.5)*11,(Math.random()-.5)*9],d:Math.random()*.4};
    m.visible=false;scene.add(m);L.push(m);}
  sfx('whoosh',.8);
  return anim(dur+.4,(u,_,dt)=>{const t=u*(dur+.4);for(const m of L){const D=m.userData,tt=t-D.d;if(tt<=0){m.visible=false;continue;}m.visible=true;
    const k=Math.min(1,tt/.14);m.scale.setScalar(k*(2-k));m.position.set(D.a[0]+D.v[0]*tt,D.a[1]+D.v[1]*tt-.9*tt*tt,D.a[2]+D.v[2]*tt);m.rotation.set(D.r[0]*tt,D.r[1]*tt,D.r[2]*tt);}},x=>x).then(()=>L.forEach(m=>{scene.remove(m);m.geometry.dispose();}));};
/* ---------- calendário da parede (ao lado da geladeira) ---------- */
E13.calC=document.createElement('canvas');E13.calC.width=128;E13.calC.height=160;E13.calT=new THREE.CanvasTexture(E13.calC);
E13.cal=function(ano){const c=E13.calC.getContext('2d'),w=128,h=160;c.fillStyle='#fffdf4';c.fillRect(0,0,w,h);c.fillStyle='#d6342c';c.fillRect(0,0,w,44);c.fillStyle='#fff';c.font='700 34px Fredoka,Arial';c.textAlign='center';c.fillText(String(ano),w/2,34);
  c.fillStyle='#14101a';c.font='600 11px Fredoka,Arial';for(let r=0;r<5;r++)for(let k=0;k<7;k++)c.fillText(String(r*7+k+1<=31?r*7+k+1:''),12+k*17,66+r*17);
  c.strokeStyle='#d6342c';c.lineWidth=3;c.beginPath();c.arc(12+3*17,66+2*17-4,9,0,7);c.stroke();E13.calT.needsUpdate=true;};
E13.cal(2026);
/* ---------- chinelo da Neide (easter egg: aparece em TODAS as épocas) ---------- */
E13.chin=(()=>{const sl=new THREE.Group();const so=new THREE.Mesh(new THREE.BoxGeometry(.12,.025,.3),toon(0x2f7d6a));ink(so,.006);sl.add(so);
  const a=new THREE.Mesh(new THREE.BoxGeometry(.12,.03,.1),toon(0xffd24a));a.position.set(0,.03,.04);sl.add(a);const b=new THREE.Mesh(new THREE.BoxGeometry(.12,.02,.05),toon(0xffd24a));b.position.set(0,.06,-.02);sl.add(b);
  sl.scale.setScalar(1.25);sl.visible=false;return sl;})();
E13.chinAt=function(x,z,ry){SETS.casa.group.add(E13.chin);E13.chin.position.set(x,.02,z);E13.chin.rotation.y=ry||0;E13.chin.visible=true;};
/* ---------- ÉPOCAS: luz + janela (a árvore cresce, a cidade muda) ---------- */
E13.winTex=[];
function mkWin(k){return ctex(260,180,(c,W,Hh)=>{
  const sk=[null,['#ff7a4a','#ffd9a0'],['#070d24','#1b2a5a'],['#bfe6ff','#fff4e0'],['#ffb86b','#ffe9b8']][k];
  const gr=c.createLinearGradient(0,0,0,Hh);gr.addColorStop(0,sk[0]);gr.addColorStop(1,sk[1]);c.fillStyle=gr;c.fillRect(0,0,W,Hh);
  const night=k===2;
  if(night){c.fillStyle='#fff';for(let i=0;i<40;i++){c.globalAlpha=.4+Math.random()*.6;c.fillRect(Math.random()*W,Math.random()*Hh*.5,1.6,1.6);}c.globalAlpha=1;c.fillStyle='#e9e3b0';c.beginPath();c.arc(214,32,14,0,7);c.fill();}
  if(k===1){c.fillStyle='#fff2a8';c.beginPath();c.arc(70,112,30,0,7);c.fill();}
  if(k===4){c.fillStyle='#e07aa0';c.beginPath();c.arc(70,56,40,0,7);c.fill();c.strokeStyle='#ffd9a0';c.lineWidth=5;c.beginPath();c.ellipse(70,56,62,10,-.35,0,7);c.stroke();c.fillStyle='#8a5acb';c.beginPath();c.arc(214,28,12,0,7);c.fill();}
  /* cidade: cresce com as épocas (casinha → prédios → torres) */
  const bl=k===1?[[150,92,70,60,'#e9a574']]:k===2?[[10,90,40,70,'#101a3a'],[56,70,34,90,'#0d1634'],[96,96,40,64,'#14204a'],[140,60,38,100,'#0d1634'],[184,84,36,76,'#101a3a'],[224,100,34,60,'#14204a']]:k===3?[[8,70,34,90,'#c8d8ee'],[50,40,26,120,'#dbe6f6'],[84,80,36,80,'#b8cde8'],[126,30,24,130,'#e6eefa'],[160,64,34,96,'#c0d2ec'],[200,50,28,110,'#dbe6f6'],[232,84,30,76,'#b8cde8']]:[[6,50,30,110,'#7a5acb'],[44,70,34,90,'#a56ad0'],[84,36,24,124,'#8a5acb'],[120,76,36,84,'#c07ad0'],[160,44,28,116,'#7a5acb'],[196,70,34,90,'#a56ad0'],[232,52,26,108,'#8a5acb']];
  bl.forEach(([x,y,w,h,col])=>{c.fillStyle=col;c.fillRect(x,y,w,h);if(k>=2){c.fillStyle=night?'#ffd27a':'#ffffff';for(let j=0;j<h-14;j+=14)for(let i=0;i<w-8;i+=12)if((i*7+j*3+x)%5!==0)c.fillRect(x+4+i,y+8+j,6,7);}});
  if(k===1){c.fillStyle='#b5503a';c.beginPath();c.moveTo(142,94);c.lineTo(185,62);c.lineTo(228,94);c.fill();c.fillStyle='#8fd0f0';c.fillRect(165,110,16,18);c.fillRect(192,110,16,18);}
  if(k>=3){c.fillStyle='#fff';for(const [x,y] of [[40,34],[150,20],[200,58]]){c.beginPath();c.ellipse(x,y,16,5,0,0,7);c.fill();c.fillStyle='#ff5a4a';c.fillRect(x-6,y-1,12,3);c.fillStyle='#fff';}}
  /* a árvore da janela: cresce a cada época */
  const tr=[.34,.55,.7,.95,1.2][k===undefined?0:k];c.fillStyle=night?'#0a1228':'#7a4a2a';c.fillRect(48,Hh-80*tr-20,12,80*tr+20);c.fillStyle=night?'#0b1a1c':'#4cae5a';c.beginPath();c.arc(54,Hh-70*tr-20,36*tr+12,0,7);c.fill();c.fillStyle=night?'#102a24':'#62c470';c.beginPath();c.arc(42,Hh-80*tr-20,20*tr+8,0,7);c.fill();
  c.fillStyle=night?'#0b1a1c':(k>=3?'#9a9ab0':'#7ab05a');c.fillRect(0,150,W,30);});}
const ERAS=[
 {mode:'day',win:0,cal:2026,clock:[19,2]},
 {mode:'day',win:1,cal:2146,clock:[18,10],tint:{bg:0xffd9b0,fog:[0xffd9b0,16,46],hemi:[0xffe6c8,0xa8885c,.8],sunC:0xffb070,sunI:.5,rim:[0xff9a50,.36],fill:[0xffd8a8,.25]}},
 {mode:'night',win:2,cal:2426,clock:[23,40],soft:1},
 {mode:'day',win:3,cal:2726,clock:[7,30],tint:{bg:0xdfeeff,fog:[0xdfeeff,16,46],hemi:[0xdfeaf8,0x8e7b60,.74],sunC:0xe8f2ff,sunI:.5,rim:[0xbfe0ff,.34],fill:[0xe0eeff,.26]}},
 {mode:'day',win:4,cal:3026,clock:[17,45],tint:{bg:0xffe2a8,fog:[0xffe2a8,16,46],hemi:[0xfff0c0,0xc09050,.84],sunC:0xffd27a,sunI:.55,rim:[0xffb050,.4],fill:[0xffe0a0,.26]}}];
E13.nightSoft=function(){Object.assign(SETS.casa,{bg:0x1a2036,fog:[0x1a2036,10,34],hemi:[0xb4c0f0,0x6a5c70,.86],sunC:0xc4d2ff,sunI:.34,rim:[0xa4bcff,.55],fill:[0xffd9a8,.36]});CASA.LP.intensity=.7;CASA.KL.intensity=.6;CASA.lamp.material.emissive.setHex(0x50300c);CASA.pool.material.opacity=.14;CASA.pool.material.color.setHex(0xffd890);useSet('casa');};
E13.era=function(i,age){const e=ERAS[i];CASA.setMode(e.mode);if(e.tint)Object.assign(SETS.casa,e.tint);if(e.soft)E13.nightSoft();useSet('casa');
  if(e.win>0){if(!E13.winTex[e.win])E13.winTex[e.win]=mkWin(e.win);CASA.win.material.map=E13.winTex[e.win];CASA.win.material.needsUpdate=true;}
  CASA.clock(e.clock[0],e.clock[1]);E13.cal(age?2026+age-30:e.cal);};
/* calendário na parede: entre a geladeira e a janela (montado quando o cenário existir) */
E13.mount=function(){if(E13.cm)return;const m=new THREE.Mesh(new THREE.PlaneGeometry(.4,.5),new THREE.MeshBasicMaterial({map:E13.calT}));m.position.set(-2.62,1.5,-3.545);SETS.casa.group.add(m);E13.cm=m;
  const fr=new THREE.Mesh(new THREE.BoxGeometry(.43,.53,.02),toon(0x7a4a2a));fr.position.set(-2.62,1.5,-3.56);SETS.casa.group.add(fr);};
