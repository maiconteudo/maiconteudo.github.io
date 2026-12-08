/* ===== KIT E13 v2 (parte 1) — utilidades de animação + props dos Caps. 1–2 (carregar DEPOIS de e13_kit.js) =====
   E13.pin/out (pop com mola) · E13.wob (balanço) · E13.burst (poof de partículas) · E13.cnt (contador rolando) · E13.recoil (susto)
   mochila · lousa · carteira · teia/poeira · capelo · pilha de TCC · painel de recreio · BOLETO (fita que desenrola) · gravata/laço · barba que cresce
   planta "na planta" + chave · regador + água. Tudo nasce em E13.mount2() (depois de useSet('casa')) e some com E13.reset(). */
const E13P={};
function e13reg(name,o,parent){o.visible=false;o.userData.s0=o.scale.x||1;(parent||SETS.casa.group).add(o);E13P[name]=o;return o;}
const E13g=()=>new THREE.Group();
/* pop com overshoot / saída encolhendo */
E13.pin=(o,dur,snd)=>{const s0=o.userData.s0||1;o.visible=true;o.scale.setScalar(s0*.001);if(snd!==false)sfx(snd||'pop',.5);return anim(dur||.42,u=>o.scale.setScalar(s0*Math.max(.001,easeOutBack(u))),x=>x);};
E13.out=(o,dur)=>{const s0=o.userData.s0||1;return anim(dur||.25,u=>o.scale.setScalar(s0*Math.max(.001,1-u*u)),x=>x).then(()=>{o.visible=false;o.scale.setScalar(s0);});};
/* balanço de mola (rotação z amortecida) */
E13.wob=(o,amp,dur)=>{dur=dur||.9;const r0=o.rotation.z;return anim(dur,(u,_,dt)=>{o.rotation.z=r0+(amp||.2)*Math.exp(-u*4.5)*Math.sin(u*dur*17);},x=>x).then(()=>{o.rotation.z=r0;});};
/* susto/tranco do personagem (molas do rig) */
E13.recoil=(C,k)=>{k=k||1;const sp=C.SPR;sp.lean.vel-=90*k;sp.sy.vel-=.9*k;sp.by.vel+=50*k;};
E13.stretch=(C,k)=>{k=k||1;const sp=C.SPR;sp.sy.vel+=1.1*k;sp.lean.vel+=40*k;};
/* poof de partículas (esferas que voam e somem) */
E13.burst=(x,y,z,o)=>{o=o||{};const n=o.n||12,L=[],col=o.col||0xffffff;
  for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(1,8,6),new THREE.MeshBasicMaterial({color:Array.isArray(col)?col[i%col.length]:col,transparent:true,opacity:1,depthWrite:false}));
    const a=Math.PI*2*i/n+Math.random(),e=(Math.random()-.2)*1.4;m.userData={v:[Math.cos(a)*(o.r||1.3)*(.5+Math.random()),(o.up||1.1)*(.4+Math.random()),Math.sin(a)*(o.r||1.3)*(.5+Math.random())],s:(o.size||.07)*(.6+Math.random()*.8)};
    m.position.set(x,y,z);m.scale.setScalar(m.userData.s);scene.add(m);L.push(m);}
  return anim(o.dur||.7,(u,_,dt)=>{const t=u*(o.dur||.7);for(const m of L){const v=m.userData.v;m.position.set(x+v[0]*t,y+v[1]*t-(o.g===undefined?1.6:o.g)*t*t,z+v[2]*t);m.scale.setScalar(m.userData.s*(1+u*.6));m.material.opacity=1-u*u;}},x=>x).then(()=>L.forEach(m=>{scene.remove(m);m.geometry.dispose();m.material.dispose();}));};
/* corações subindo da cabeça de alguém */
E13.heartTex=ctex(64,64,(c,w,h)=>{c.fillStyle='#ff3d6e';c.beginPath();c.moveTo(32,56);c.bezierCurveTo(2,34,6,8,22,8);c.bezierCurveTo(28,8,32,13,32,18);c.bezierCurveTo(32,13,36,8,42,8);c.bezierCurveTo(58,8,62,34,32,56);c.fill();c.strokeStyle='#8a1038';c.lineWidth=3;c.stroke();c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.ellipse(20,18,5,3,-.6,0,7);c.fill();});
E13.hearts=(C,n,o)=>{o=o||{};n=n||7;const L=[],p=new THREE.Vector3();C.head.getWorldPosition(p);
  for(let i=0;i<n;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(.22,.22),new THREE.MeshBasicMaterial({map:E13.heartTex,transparent:true,depthWrite:false,side:THREE.DoubleSide}));m.userData={x:p.x+(Math.random()-.5)*.8,y:p.y+.2,z:p.z+(Math.random()-.2)*.6,d:i*.12,ph:Math.random()*6,sz:.8+Math.random()*.9};m.visible=false;scene.add(m);L.push(m);}
  sfx('chime',.35);const dur=o.dur||1.9;
  return anim(dur+.8,(u,_,dt)=>{const t=u*(dur+.8);for(const m of L){const D=m.userData,tt=t-D.d;if(tt<=0)continue;m.visible=true;const k=Math.min(1,tt/.25);
    m.scale.setScalar(D.sz*k*(2-k));m.position.set(D.x+Math.sin(tt*3+D.ph)*.12,D.y+tt*.7,D.z);m.rotation.z=Math.sin(tt*2.4+D.ph)*.25;m.material.opacity=Math.min(1,Math.max(0,(dur+.8-t-.2)*2));}},x=>x).then(()=>L.forEach(m=>{scene.remove(m);m.geometry.dispose();m.material.dispose();}));};
/* contador grande rolando (domingos, ligações, parcelas…) */
(()=>{const st=document.createElement('style');st.textContent=`
#e13c{position:absolute;left:50%;top:var(--cy,34%);transform:translate(-50%,-50%) scale(.7);opacity:0;pointer-events:none;text-align:center;white-space:nowrap;transition:opacity .2s,transform .28s cubic-bezier(.2,1.5,.4,1)}
#e13c.on{opacity:1;transform:translate(-50%,-50%) scale(1)}
#e13c b{display:block;font-size:calc(var(--u)*9);line-height:1;font-weight:700;color:var(--cc,#fff);-webkit-text-stroke:calc(var(--u)*.55) #1a1020;paint-order:stroke fill;text-shadow:0 calc(var(--u)*.7) 0 #1a1020;font-variant-numeric:tabular-nums}
#e13c i{display:block;font-style:normal;font-size:calc(var(--u)*3);font-weight:700;letter-spacing:.1em;color:#fff;-webkit-text-stroke:calc(var(--u)*.35) #1a1020;paint-order:stroke fill;margin-top:calc(var(--u)*.4)}`;document.head.appendChild(st);
  const d=document.createElement('div');d.id='e13c';d.innerHTML='<b></b><i></i>';$('stage').appendChild(d);
  const stg=$('stage');if(stg.clientWidth>stg.clientHeight){const s2=document.createElement('style');s2.textContent=`#m2{left:27%;right:27%;top:2.6%;--u:${(stg.clientWidth*.0036).toFixed(3)}px}#e13c{--u:${(stg.clientWidth*.0052).toFixed(3)}px}`;document.head.appendChild(s2);}})();
E13.cnt=(from,to,o)=>{o=o||{};const el=$('e13c'),b=el.children[0],i=el.children[1],fmt=o.fmt||(v=>Math.round(v).toLocaleString('pt-BR'));
  el.style.setProperty('--cy',o.y||'34%');el.style.setProperty('--cc',o.col||'#ffe14d');i.textContent=o.label||'';b.textContent=(o.pre||'')+fmt(from)+(o.suf||'');el.classList.add('on');sfx('tick',.5);
  const p=anim(o.dur||1.2,u=>{b.textContent=(o.pre||'')+fmt(from+(to-from)*u)+(o.suf||'');},o.ease||(x=>1-Math.pow(1-x,3)));
  p.then(()=>{if(o.hold!==false)setTimeout(()=>{},0);});E13.cntEnd=simT+(o.dur||1.2)+(o.hold===undefined?.9:o.hold);return p;};
E13.cntOff=()=>$('e13c').classList.remove('on');
on(()=>{if(E13.cntEnd>0&&simT>E13.cntEnd){E13.cntEnd=-1;E13.cntOff();}});
/* ---------- montagem dos props (1× por página) ---------- */
E13.mount2=function(){if(E13.m2)return;E13.m2=1;const G=SETS.casa.group;
  const wood=0x8a5a30,wood2=0xb07a44;
  /* MOCHILA gigante (presa na pélvis; maior que o dono) */
  {const g=E13g();g.add(e13m(new THREE.BoxGeometry(.62,.9,.3),0x5a4acb,0,.28,-.26));g.add(e13m(new THREE.BoxGeometry(.5,.3,.12),0xff9d2e,0,.05,-.45));g.add(e13m(new THREE.BoxGeometry(.5,.12,.1),0xffd23f,0,.72,-.27));
    for(const s of[-1,1]){g.add(e13m(new THREE.BoxGeometry(.06,.55,.05),0x2a2530,s*.12,.3,.0));}
    g.add(e13m(new THREE.TorusGeometry(.05,.012,6,10),0xffd23f,.2,.0,-.5));g.add(e13m(new THREE.SphereGeometry(.07,10,8),0xe5533d,.2,-.15,-.5));
    E13P.pack=g;g.visible=false;E13.packG=g;}
  /* LOUSA num cavalete */
  {const g=E13g();g.add(e13m(new THREE.BoxGeometry(1.5,1.0,.06),0x2f6f55,0,1.35,0));g.add(e13m(new THREE.BoxGeometry(1.62,.07,.09),wood,0,1.88,0));g.add(e13m(new THREE.BoxGeometry(1.62,.07,.09),wood,0,.82,0));
    for(const s of[-1,1]){g.add(e13m(new THREE.BoxGeometry(.07,1.12,.09),wood,s*.78,1.35,0));const lg=e13m(new THREE.BoxGeometry(.06,1.4,.06),wood,s*.7,.7,-.3);lg.rotation.x=.3;g.add(lg);}
    g.add(e13m(new THREE.BoxGeometry(1.4,.05,.12),wood,0,.78,.06));
    const cv=document.createElement('canvas');cv.width=256;cv.height=170;const tx=new THREE.CanvasTexture(cv);E13.boardC=cv;E13.boardT=tx;
    const pn=new THREE.Mesh(new THREE.PlaneGeometry(1.46,.96),new THREE.MeshBasicMaterial({map:tx,transparent:true}));pn.position.set(0,1.35,.034);g.add(pn);
    g.position.set(-2.0,0,-2.75);g.rotation.y=.28;e13reg('board',g);}
  E13.boardTxt=(lines,col)=>{const c=E13.boardC.getContext('2d'),w=256,h=170;c.clearRect(0,0,w,h);c.fillStyle='#2f6f55';c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.07)';for(let i=0;i<18;i++){c.fillRect(Math.random()*w,Math.random()*h,26,3);}
    c.fillStyle=col||'#f4f1e6';c.textAlign='center';lines.forEach((l,i)=>{c.font=(i?'600 22px':'700 40px')+' Fredoka,Arial';c.fillText(l,w/2,(lines.length===1?100:60+i*44));});E13.boardT.needsUpdate=true;};
  /* CARTEIRA escolar */
  {const g=E13g();g.add(e13m(new THREE.BoxGeometry(.8,.05,.56),0xd9a05a,0,.7,0));g.add(e13m(new THREE.BoxGeometry(.82,.04,.58),0xb07a44,0,.67,0));
    for(const [x,z] of[[-.34,-.22],[.34,-.22],[-.34,.22],[.34,.22]])g.add(e13m(new THREE.CylinderGeometry(.025,.02,.66,8),0x3a4a5a,x,.33,z));
    g.add(e13m(new THREE.BoxGeometry(.2,.012,.28),0xffffff,-.18,.73,.02));g.add(e13m(new THREE.CylinderGeometry(.012,.012,.18,6),0xe5533d,.2,.74,0));
    e13reg('desk',g);}
  /* TEIA + POEIRA */
  E13.webTex=ctex(128,128,(c,w,h)=>{c.strokeStyle='rgba(255,255,255,.95)';c.lineWidth=2;c.beginPath();for(let a=0;a<8;a++){const t=a/8*6.283;c.moveTo(64,64);c.lineTo(64+Math.cos(t)*62,64+Math.sin(t)*62);}
    for(let r=14;r<=62;r+=12){c.beginPath();for(let a=0;a<=8;a++){const t=a/8*6.283,rr=r*(.85+.15*Math.sin(a*2.3+r));c[a?'lineTo':'moveTo'](64+Math.cos(t)*rr,64+Math.sin(t)*rr);}c.stroke();}});
  E13.webMk=(s)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(s,s),new THREE.MeshBasicMaterial({map:E13.webTex,transparent:true,depthWrite:false,side:THREE.DoubleSide}));m.visible=false;return m;};
  {const g=E13g();for(let i=0;i<7;i++){const m=e13m(new THREE.SphereGeometry(1,10,8),[0xb9b0a0,0xa89f90,0xc9c0b0][i%3],(Math.random()-.5)*.5,.03,(Math.random()-.5)*.3,.16+Math.random()*.1,.07,.1+Math.random()*.06,false);g.add(m);}
    g.position.set(0,0,0);e13reg('dust',g);}
  /* CAPELO de formatura (cabeça do Dudu) */
  {const g=E13g();g.add(e13m(new THREE.CylinderGeometry(.19,.22,.14,16),0x7a1fa2,0,.31,0));g.add(e13m(new THREE.BoxGeometry(.62,.035,.62),0x7a1fa2,0,.4,0));g.add(e13m(new THREE.SphereGeometry(.03,8,6),0xffd23f,0,.425,0,1,1,1,false));
    const cd=new THREE.Mesh(new THREE.CylinderGeometry(.007,.007,.3,5),toon(0xffd23f));cd.position.set(.2,.4,.2);cd.rotation.z=.15;g.add(cd);g.add(e13m(new THREE.SphereGeometry(.035,8,6),0xffd23f,.28,.26,.2,1,1.6,1,false));
    E13P.cap=g;g.visible=false;}
  /* PILHA DE TCC (cresce até o teto) */
  {const g=E13g();const tx=ctex(64,256,(c,w,h)=>{c.fillStyle='#fffdf4';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=8){c.fillStyle=y%16?'#e9e2cc':'#d7cfb4';c.fillRect(0,y,w,4);}c.fillStyle='#d6342c';for(let y=40;y<h;y+=88)c.fillRect(0,y,w,6);},[1,6]);
    const m=new THREE.Mesh(new THREE.BoxGeometry(.46,1,.36),new THREE.MeshLambertMaterial({map:tx}));m.position.y=.5;ink(m,.012);g.add(m);E13.tccM=m;
    const top=e13m(new THREE.BoxGeometry(.5,.05,.4),0xd6342c,0,1.02,0);E13.tccTop=top;g.add(top);
    g.position.set(-2.1,0,-.2);e13reg('tcc',g);}
  E13.tccSet=h=>{E13.tccM.scale.y=Math.max(.02,h);E13.tccM.position.y=h/2;E13.tccTop.position.y=h+.02;E13.tccM.material.map.repeat.set(1,Math.max(1,h*3));E13.tccM.rotation.z=Math.sin(simT*3)*.006*h;E13.tccM.parent.rotation.z=Math.sin(simT*2.3)*.012*h;};
  /* PAINEL DO RECREIO (contagem regressiva 15:00) */
  {const g=E13g();const cv=document.createElement('canvas');cv.width=256;cv.height=128;E13.cdC=cv;E13.cdT=new THREE.CanvasTexture(cv);
    g.add(e13m(new THREE.BoxGeometry(1.2,.64,.08),0x1a1d24,0,0,0));const pn=new THREE.Mesh(new THREE.PlaneGeometry(1.1,.54),new THREE.MeshBasicMaterial({map:E13.cdT}));pn.position.z=.045;g.add(pn);
    g.add(e13m(new THREE.CylinderGeometry(.01,.01,.5,5),0x2a2530,-.4,.55,0));g.add(e13m(new THREE.CylinderGeometry(.01,.01,.5,5),0x2a2530,.4,.55,0));
    g.position.set(.9,1.95,-1.6);e13reg('cd',g);}
  E13.cdTxt=(top,big,col)=>{const c=E13.cdC.getContext('2d'),w=256,h=128;c.fillStyle='#0d1016';c.fillRect(0,0,w,h);c.fillStyle='#9fe8ff';c.font='700 26px Fredoka,Arial';c.textAlign='center';c.fillText(top,w/2,34);
    c.fillStyle=col||'#ffe14d';c.font='700 74px Fredoka,Arial';c.fillText(big,w/2,108);E13.cdT.needsUpdate=true;};
  /* BOLETO: fita de papel que desenrola (curva animada) */
  {const N=96,geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(new Float32Array((N+1)*2*3),3));geo.setAttribute('uv',new THREE.BufferAttribute(new Float32Array((N+1)*2*2),2));
    const idx=[];for(let i=0;i<N;i++){const a=i*2;idx.push(a,a+1,a+2,a+1,a+3,a+2);}geo.setIndex(idx);
    const tx=ctex(64,256,(c,w,h)=>{c.fillStyle='#fffdf4';c.fillRect(0,0,w,h);c.fillStyle='#d6342c';c.fillRect(0,0,w,34);c.fillStyle='#fff';c.font='700 24px Fredoka,Arial';c.textAlign='center';c.fillText('BOLETO',w/2,26);
      c.fillStyle='#14101a';for(let x=6;x<w-6;){const k=1+Math.floor(Math.random()*3);c.fillRect(x,50,k,64);x+=k+1+Math.floor(Math.random()*3);}
      c.font='600 13px Fredoka,Arial';c.fillText('VENCIMENTO',w/2,138);c.font='700 24px Fredoka,Arial';c.fillText('2026 + ?',w/2,166);c.font='600 12px Fredoka,Arial';c.fillText('R$ 2.000,00',w/2,190);c.fillStyle='#cfc6a8';c.fillRect(0,h-8,w,8);},[1,1]);tx.wrapT=THREE.RepeatWrapping;
    const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({map:tx,side:THREE.DoubleSide}));m.frustumCulled=false;m.visible=false;scene.add(m);E13.ribM=m;E13.ribN=N;}
  E13.rib=function(fn,frac,hw,rep){const N=E13.ribN,g=E13.ribM.geometry,p=g.attributes.position,uv=g.attributes.uv,a=new THREE.Vector3(),b=new THREE.Vector3(),t=new THREE.Vector3(),w=new THREE.Vector3(),up=new THREE.Vector3(0,1,0);
    const n=Math.max(2,Math.round(frac*N));let len=0,prev=null;
    for(let i=0;i<=N;i++){const s=Math.min(frac,i/N*frac);const q=fn(s),q2=fn(Math.min(frac,s+.004));a.set(q[0],q[1],q[2]);b.set(q2[0],q2[1],q2[2]);t.subVectors(b,a);if(t.lengthSq()<1e-9)t.set(1,0,0);t.normalize();
      w.crossVectors(up,t);if(w.length()<.25)w.set(1,0,0);w.normalize();
      p.setXYZ(i*2,a.x-w.x*hw,a.y-w.y*hw,a.z-w.z*hw);p.setXYZ(i*2+1,a.x+w.x*hw,a.y+w.y*hw,a.z+w.z*hw);
      if(prev)len+=a.distanceTo(prev);prev=prev||new THREE.Vector3();prev.copy(a);uv.setXY(i*2,0,len/(rep||1.5));uv.setXY(i*2+1,1,len/(rep||1.5));}
    p.needsUpdate=true;uv.needsUpdate=true;g.computeVertexNormals();E13.ribM.visible=true;};
  E13.ribOff=()=>{E13.ribM.visible=false;};
  /* caminhos do boleto: cai da mão e serpenteia pelo chão / voa pela cozinha */
  E13.ribFall=(x0,y0,z0)=>s=>{const L=14,d=s*L;if(d<y0*.9)return[x0+.04*Math.sin(d*3),y0-d,z0+.02*Math.sin(d*5)];const e=d-y0*.9;return[x0+e*.95+.05*Math.sin(simT*6+e),.025+.015*Math.sin(e*3),z0+.5*Math.sin(e*.9)+.12*Math.sin(simT*5+e*2)];};
  E13.ribFly=()=>s=>{const t=s*16;return[-4.2+t*.55+.2*Math.sin(simT*3+t),1.3+.55*Math.sin(t*.9+simT*2)+.1*Math.sin(t*3),-.4+1.5*Math.sin(t*.55+1)+.2*Math.cos(simT*2.4+t)];};
  /* GRAVATA / LAÇO + BARBA longa (qualquer personagem) */
  E13.zf=C=>(C.o.torsoX||.58)*.9*.17+.012;
  E13.tie=(C,col)=>{if(!C.tieG){const g=E13g(),z=E13.zf(C);g.add(e13m(new THREE.BoxGeometry(.05,.06,.03),col||0xe5533d,0,.46,z));const t2=e13m(new THREE.ConeGeometry(.05,.24,4),col||0xe5533d,0,.33,z+.005);t2.rotation.x=Math.PI;t2.scale.set(1,1,.4);g.add(t2);C.pel.add(g);C.tieG=g;}C.tieG.visible=true;};
  E13.tieOff=C=>{if(C.tieG)C.tieG.visible=false;};
  E13.bow=(C,col)=>{if(!C.bowG){const g=E13g(),z=E13.zf(C);for(const s of[-1,1]){const k=e13m(new THREE.ConeGeometry(.045,.1,4),col||0xe5533d,s*.06,.47,z);k.rotation.z=-s*Math.PI/2;g.add(k);}g.add(e13m(new THREE.SphereGeometry(.025,8,6),col||0xe5533d,0,.47,z+.004,1,1,1,false));C.pel.add(g);C.bowG=g;}C.bowG.visible=true;};
  E13.bowOff=C=>{if(C.bowG)C.bowG.visible=false;};
  E13.beard=(C,L,col)=>{if(!C.bdG){const g=E13g();C.faceG.add(g);C.bdG=g;const m=e13m(new THREE.SphereGeometry(1,20,14),col||0x241a14,0,-.2,.12,.2,.1,.14);ink(m,.022);g.add(m);C.bdM=m;}
    C.bdG.visible=L>0;const sy=.05+.28*L;C.bdM.scale.set(.2+.02*L,sy,.13+.03*L);C.bdM.position.set(0,-.12-sy,.12);};
  /* PLANTA "na planta" com chave pendurada */
  {const g=E13g();g.add(e13m(new THREE.CylinderGeometry(.2,.14,.26,16),0xc2603a,0,.13,0));g.add(e13m(new THREE.CylinderGeometry(.215,.215,.045,16),0xd8744a,0,.27,0));
    const lv=E13g();for(let i=0;i<7;i++){const a=i/7*6.283,m=e13m(new THREE.SphereGeometry(1,12,8),[0x2f9a4a,0x46b25a,0x3aa352][i%3],Math.cos(a)*.12,.38+.04*(i%3),Math.sin(a)*.12,.07,.22,.04);m.rotation.set(Math.sin(a)*.5,-a,Math.cos(a)*.5);lv.add(m);}lv.position.y=.1;g.add(lv);E13.plantL=lv;
    const key=E13g();key.add(e13m(new THREE.TorusGeometry(.035,.011,6,12),0xffd23f,0,0,0));key.add(e13m(new THREE.BoxGeometry(.014,.1,.012),0xffd23f,0,-.07,0));key.add(e13m(new THREE.BoxGeometry(.04,.016,.012),0xffd23f,.022,-.1,0));key.position.set(.16,.34,.14);g.add(key);E13.keyG=key;
    g.userData.base=1;e13reg('plant',g);}
  E13.plantAt=(x,z,s)=>{E13P.plant.position.set(x,0,z);E13P.plant.userData.s0=s||1;E13P.plant.scale.setScalar(s||1);E13.plantL.scale.setScalar(1);};
  E13.plantGrow=k=>{E13.plantL.scale.set(1+k*.8,1+k*6,1+k*.8);E13.plantL.position.y=.1;E13.keyG.position.y=.34+k*.9;};
  /* REGADOR + jato d'água */
  {const g=E13g();g.add(e13m(new THREE.CylinderGeometry(.11,.13,.2,14),0x2f9ad6,0,0,0));const sp=e13m(new THREE.CylinderGeometry(.015,.03,.3,8),0x2f9ad6,.2,.08,0);sp.rotation.z=-1.0;g.add(sp);
    const hd=e13m(new THREE.TorusGeometry(.08,.014,6,12,Math.PI),0x1f7ab0,-.1,.08,0);hd.rotation.z=-.4;g.add(hd);g.scale.setScalar(1.5);E13P.can=g;g.visible=false;scene.add(g);}
  E13.canOn=C=>{E13.canC=C;holdIn(E13P.can,C,1,{ox:.02,oy:.06,oz:.12});};E13.canOff=()=>{holdOut(E13P.can);E13P.can.visible=false;};
  E13.pour=(from,to,dur)=>{const L=[];for(let i=0;i<22;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.028,6,5),new THREE.MeshBasicMaterial({color:0x6ec8ff,transparent:true,opacity:.95}));m.visible=false;scene.add(m);L.push(m);}
    sfx('splash',.4);return anim(dur||1.2,(u,_,dt)=>{const t=u*(dur||1.2);L.forEach((m,i)=>{const tt=((t*2.2+i/22)%1);m.visible=u<.97;const f=from(),x=f[0]+(to[0]-f[0])*tt,z=f[2]+(to[2]-f[2])*tt,y=f[1]+(to[1]-f[1])*tt*tt-.2*tt*(1-tt);m.position.set(x,y,z);});},x=>x).then(()=>L.forEach(m=>{scene.remove(m);m.geometry.dispose();m.material.dispose();}));};
};
/* esconde tudo (chamar no começo de cada cena/capítulo) */
E13.reset=function(){for(const k in E13P)E13P[k].visible=false;if(E13.ribM)E13.ribM.visible=false;E13.cntOff&&E13.cntOff();
  [DU,NE,ZE,MA].concat(window.VE?[VE]:[],window.VO?[VO]:[]).forEach(C=>{if(C.pacG&&C.pacG.parent===C.faceG)C.pacG.visible=false;E13.tieOff&&E13.tieOff(C);E13.bowOff&&E13.bowOff(C);if(C.bdG)C.bdG.visible=false;});
  holdOut(E13P.can||{});};
/* acessórios presos ao corpo */
E13.packOn=C=>{C.pel.add(E13P.pack);E13P.pack.scale.setScalar(1.3);E13P.pack.visible=true;};E13.packOff=C=>{E13P.pack.visible=false;};
E13.capOn=C=>{C.head.add(E13P.cap);E13P.cap.visible=true;};E13.capOff=C=>{E13P.cap.visible=false;};
