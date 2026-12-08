/* ===== KIT E13 v2 (parte 2) — Vovó + props dos Caps. 3–4 (carregar DEPOIS de e13_kit2.js) =====
   Vovó (nova personagem) · Natal (luzes, árvore, gorro) · café que congela · torre de louça com FÓSSIL · pavê VIVO · véu/buquê
   emaranhado de cabos + faíscas · óculos-celular · janela do futuro (carros voadores) · bolo de 1.000 velas · detector de fumaça com OPINIÃO · chuva do sprinkler
   guarda-chuva · mala · marmita · prato que fica na mesa */
const VE=vera;
const VO=regChar(makeChar({name:'vovo',label:'VOVÓ',skin:0xe9b890,top:0x8a4acb,torsoStyle:'dress',apron:0xffd24a,shoe:0x5a3a6a,sole:0x2a1a30,scale:.86,glasses:0x4a2a6a,hair:{style:'bun',color:0xf2f2f6,tie:0xb58cff},cheek:0xff8f8f,blush:.85,limb:1.0}));
NARR.col.vovo='#d9b8ff';NARR.bubCol.vovo='#d9b8ff';NARR.col.vera='#8fe6cd';NARR.bubCol.vera='#8fe6cd';NARR.col.rafael='#9ae7ff';
E13.mount3=function(){if(E13.m3)return;E13.m3=1;const TX=2.0,TZ=-1.35,TY=.785;
  /* ---- gorro de Natal ---- */
  {const g=E13g();const c=e13m(new THREE.ConeGeometry(.2,.36,16),0xd6342c,0,.42,0);c.rotation.z=.35;c.position.x=-.07;g.add(c);g.add(e13m(new THREE.TorusGeometry(.2,.05,8,18),0xffffff,0,.29,0,1,1,.8));g.children[1].rotation.x=Math.PI/2;g.add(e13m(new THREE.SphereGeometry(.07,10,8),0xffffff,-.22,.6,0));E13P.hat=g;g.visible=false;}
  E13.hatOn=C=>{if(!C.hatG){const g=E13P.hat.clone(true);g.visible=true;C.head.add(g);C.hatG=g;}C.hatG.visible=true;};E13.hatOff=C=>{if(C.hatG)C.hatG.visible=false;};
  /* ---- pisca-pisca (3 fios no teto) + árvore ---- */
  {const g=E13g();const cols=[0xff3d4a,0xffd23f,0x3dd6ff,0x6aff7a,0xff7ad9];E13.bulbs=[];
    const strands=[[[-4.4,2.42,-3.5],[-2.4,2.24,-3.5],[-.4,2.42,-3.5],[1.6,2.26,-3.5],[3.6,2.42,-3.5],[4.5,2.3,-3.5]],[[-4.5,2.5,-.2],[-2,2.3,-.1],[0,2.52,0],[2.2,2.3,-.1],[4.5,2.5,-.2]],[[-4.5,2.42,1.6],[-1.5,2.2,1.7],[1.5,2.42,1.6],[4.5,2.22,1.7]]];
    strands.forEach(st=>{const cv=new THREE.CatmullRomCurve3(st.map(p=>new THREE.Vector3(...p)));g.add(new THREE.Mesh(new THREE.TubeGeometry(cv,40,.008,4),toon(0x2a6a3a)));
      for(let i=0;i<22;i++){const p=cv.getPoint(i/21),m=new THREE.Mesh(new THREE.SphereGeometry(.045,8,6),new THREE.MeshBasicMaterial({color:cols[i%5]}));m.position.copy(p);m.position.y-=.045;m.userData.i=i;g.add(m);E13.bulbs.push(m);}});
    e13reg('xl',g,scene);}
  on(()=>{if(E13P.xl&&E13P.xl.visible)E13.bulbs.forEach((m,i)=>{const k=.82+.18*Math.sin(simT*5+i*1.7);m.scale.setScalar(k);});});
  {const g=E13g();for(let i=0;i<3;i++)g.add(e13m(new THREE.ConeGeometry(.6-i*.14,.62,16),[0x2f9a4a,0x3aa352,0x46b25a][i],0,.45+i*.42,0));g.add(e13m(new THREE.CylinderGeometry(.08,.08,.18,8),0x6a4a2a,0,.1,0));
    [[.3,.5,.4,0xd6342c],[-.32,.62,.3,0xffd23f],[.12,.98,.34,0x3dd6ff],[-.2,1.0,.3,0xff7ad9],[.0,1.38,.2,0xd6342c],[.22,.78,.4,0xffd23f],[-.1,.4,.5,0x3dd6ff]].forEach(([x,y,z,c])=>{g.add(e13m(new THREE.SphereGeometry(.055,8,6),c,x,y,z));});
    const st=e13m(new THREE.OctahedronGeometry(.1),0xffd23f,0,1.78,0);st.scale.set(1,1,.4);g.add(st);E13.treeStar=st;g.position.set(3.85,0,-2.7);e13reg('tree',g);}
  on(()=>{if(E13.treeStar&&E13P.tree&&E13P.tree.visible)E13.treeStar.rotation.y=simT*2;});
  /* ---- café que esfria (congela) ---- */
  {const g=E13g();g.add(e13m(new THREE.CylinderGeometry(.09,.065,.11,16),0xffffff,0,.055,0));g.add(e13m(new THREE.CylinderGeometry(.12,.12,.012,18),0xffffff,0,0,0));
    const cf=new THREE.Mesh(new THREE.CylinderGeometry(.08,.08,.008,16),new THREE.MeshBasicMaterial({color:0x4a2a14}));cf.position.y=.1;g.add(cf);E13.cupCof=cf;
    const hd=e13m(new THREE.TorusGeometry(.04,.011,6,12),0xffffff,.1,.06,0);g.add(hd);
    E13.ice=[];for(let i=0;i<5;i++){const a=e13m(new THREE.ConeGeometry(.018,.08,5),0xbfeaff,Math.cos(i*1.3)*.07,.065,Math.sin(i*1.3)*.07+.0);a.rotation.x=Math.PI;g.add(a);E13.ice.push(a);}
    const w=E13.webMk(.26);w.position.set(.05,.2,.06);w.rotation.x=-.8;g.add(w);E13.cupWeb=w;
    g.position.set(TX+.15,TY,TZ+.2);g.scale.setScalar(1.7);e13reg('cup',g);}
  E13.cupSet=k=>{const c=new THREE.Color(0x4a2a14).lerp(new THREE.Color(0xbfeaff),k);E13.cupCof.material.color.copy(c);E13.ice.forEach((m,i)=>{m.visible=k>.35;m.scale.setScalar(Math.max(.01,(k-.35)*1.6));});E13.cupWeb.visible=k>.8;};
  /* ---- torre de louça (cresce até o lustre) + peixe FÓSSIL no topo ---- */
  {const g=E13g();E13.dpl=[];const cols=[0xffffff,0x9ad6ff,0xffb3d1,0xfff0a0,0xffffff,0xbfe8c8];
    for(let i=0;i<56;i++){const p=e13m(new THREE.CylinderGeometry(.27,.2,.042,18),cols[i%6],0,.05+i*.044,0);p.visible=false;g.add(p);E13.dpl.push(p);}
    const f=E13g();f.add(e13m(new THREE.CylinderGeometry(.32,.24,.04,18),0x2a2f4a,0,0,0));
    const sp=e13m(new THREE.BoxGeometry(.46,.025,.04),0xf2ecd2,0,.05,0);f.add(sp);for(let i=0;i<6;i++)for(const s of[-1,1]){const r=e13m(new THREE.BoxGeometry(.02,.02,.15),0xf2ecd2,-.18+i*.065,.05,s*.08);r.rotation.y=s*.5;f.add(r);}
    f.add(e13m(new THREE.SphereGeometry(.08,12,8),0xf2ecd2,.3,.07,0,1,.8,1));f.add(e13m(new THREE.ConeGeometry(.07,.13,4),0xf2ecd2,-.3,.05,0));const ey=e13m(new THREE.SphereGeometry(.018,6,5),0x14101a,.33,.1,.05,1,1,1,false);f.add(ey);
    f.visible=false;g.add(f);E13.fossil=f;g.position.set(-2.45,0,-3.05);e13reg('dishes',g);}
  E13.dishSet=n=>{E13.dpl.forEach((p,i)=>p.visible=i<n);E13.fossil.visible=n>=48;E13.fossil.position.y=.05+n*.044+.03;E13.dishN=n;};
  on(()=>{if(E13P.dishes&&E13P.dishes.visible){const n=E13.dishN||0;E13.dpl.forEach((p,i)=>{if(!p.visible)return;const a=i/56;p.position.x=Math.sin(simT*2.1+i*.15)*.12*a*a*(n/56)+.1*a*a;p.position.z=Math.cos(simT*1.7+i*.2)*.06*a;});E13.fossil.position.x=Math.sin(simT*2.1+n*.15)*.12*(n/56)**3+.1*(n/56)**2;}});
  /* ---- PAVÊ VIVO (olhos que piscam e olham a câmera) ---- */
  {const g=E13g();g.add(e13m(new THREE.BoxGeometry(.56,.13,.34),0xbfe3ff,0,.065,0));g.add(e13m(new THREE.BoxGeometry(.5,.035,.28),0xfff0c0,0,.045,0,1,1,1,false));g.add(e13m(new THREE.BoxGeometry(.5,.035,.28),0x6a3a22,0,.08,0,1,1,1,false));g.add(e13m(new THREE.BoxGeometry(.5,.04,.28),0xfff0c0,0,.115,0,1,1,1,false));
    for(let i=0;i<9;i++)g.add(e13m(new THREE.SphereGeometry(.018,6,5),0x6a3a22,(Math.random()-.5)*.4,.14,(Math.random()-.5)*.2,1,.6,1,false));
    const eg=E13g();eg.position.set(0,.075,.172);g.add(eg);E13.paveE=[];E13.paveP=[];
    for(const s of[-1,1]){const w=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),new THREE.MeshBasicMaterial({color:0xffffff}));w.scale.set(.06,.07,.02);w.position.x=s*.1;ink(w,.01);eg.add(w);E13.paveE.push(w);
      const pu=new THREE.Mesh(new THREE.SphereGeometry(1,8,6),new THREE.MeshBasicMaterial({color:0x14101a}));pu.scale.set(.026,.03,.01);pu.position.set(s*.1,0,.022);eg.add(pu);E13.paveP.push(pu);
      const br=e13m(new THREE.BoxGeometry(.09,.016,.01),0x3a2418,s*.1,.085,.015,1,1,1,false);br.rotation.z=-s*.35;eg.add(br);}
    const sm=e13m(new THREE.BoxGeometry(.1,.012,.01),0x3a2418,0,-.06,.014,1,1,1,false);eg.add(sm);
    const w=E13.webMk(.3);w.position.set(-.18,.2,.1);w.rotation.x=-1.1;w.rotation.z=.4;g.add(w);E13.paveWeb=w;
    const tg=new THREE.Mesh(new THREE.PlaneGeometry(.17,.1),new THREE.MeshBasicMaterial({map:ctex(128,76,(c,W,Hh)=>{c.fillStyle='#fff6c8';c.fillRect(0,0,W,Hh);c.strokeStyle='#8a6a2a';c.lineWidth=5;c.strokeRect(2,2,W-4,Hh-4);c.fillStyle='#14101a';c.font='700 24px Fredoka,Arial';c.textAlign='center';c.fillText('PAVÊ',W/2,32);c.fillStyle='#d6342c';c.font='700 34px Fredoka,Arial';c.fillText('2026',W/2,66);})}));tg.position.set(.34,.08,.18);tg.rotation.y=-.2;g.add(tg);
    g.position.set(TX-.1,TY,TZ+.05);g.scale.setScalar(1.7);e13reg('pave',g);}
  on(()=>{if(E13P.pave&&E13P.pave.visible&&E13.paveLive){const t=simT,bl=((t%3.1)<.12)?.15:1;E13.paveE.forEach(e=>e.scale.y=.07*bl);const dx=clamp((camera.position.x-E13P.pave.position.x)*.012,-.03,.03);E13.paveP.forEach((p,i)=>p.position.x=(i?1:-1)*.1+dx);E13P.pave.scale.y=1.7*(1+.025*Math.sin(t*4.2));}});
  /* ---- véu + buquê (casamento) ---- */
  {const g=E13g();const v=new THREE.Mesh(new THREE.SphereGeometry(1,22,12,0,Math.PI*2,0,Math.PI*.62),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.62,side:THREE.DoubleSide}));v.scale.set(.37,.34,.36);v.position.y=.02;g.add(v);
    const t=new THREE.Mesh(new THREE.PlaneGeometry(.55,.9),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,side:THREE.DoubleSide}));t.position.set(0,-.4,-.36);t.rotation.x=.12;g.add(t);E13.veilT=t;
    g.add(e13m(new THREE.TorusGeometry(.26,.025,6,20),0xffd23f,0,.3,.04,1,1,1,false)).rotation.x=Math.PI/2;
    E13P.veil=g;g.visible=false;}
  on(()=>{if(E13.veilT&&E13P.veil.visible)E13.veilT.rotation.x=.12+.08*Math.sin(simT*2.2);});
  E13.veilOn=C=>{C.head.add(E13P.veil);E13P.veil.visible=true;};E13.veilOff=C=>{E13P.veil.visible=false;};
  {const g=E13g();g.add(e13m(new THREE.CylinderGeometry(.018,.014,.3,6),0x2f9a4a,0,-.12,0));[[0,.08,0,0xff6fa0],[.07,.05,.03,0xffffff],[-.07,.05,.02,0xffd23f],[.03,.04,.08,0xff6fa0],[-.03,.03,-.07,0xffffff],[.08,.02,-.04,0xffd23f]].forEach(([x,y,z,c])=>g.add(e13m(new THREE.SphereGeometry(.058,10,8),c,x,y,z)));
    g.add(e13m(new THREE.TorusGeometry(.03,.012,6,10),0xe5533d,0,-.04,0));E13P.bq=g;g.visible=false;scene.add(g);}
  E13.bqOn=C=>holdIn(E13P.bq,C,1,{oy:.12,oz:.1});E13.bqOff=()=>{holdOut(E13P.bq);E13P.bq.visible=false;};
  /* ---- emaranhado de cabos (carregadores que não servem) ---- */
  {const g=E13g();const cs=[0x14101a,0xffffff,0xe5533d,0x3d7fd6,0x2a2530,0xffd23f];
    for(let i=0;i<9;i++){const m=new THREE.Mesh(new THREE.TorusKnotGeometry(.2+.05*(i%3),.016,70,6,2+i%3,3),toon(cs[i%6]));m.position.set((Math.random()-.5)*.5,.12+.05*i,(Math.random()-.5)*.35);m.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3);g.add(m);}
    for(let i=0;i<5;i++)g.add(e13m(new THREE.BoxGeometry(.05,.03,.1),cs[i%6],(Math.random()-.5)*.8,.04,(Math.random()-.5)*.6));
    g.position.set(-.35,0,-.45);e13reg('cab',g);}
  /* ---- OLHO-CELULAR: visor que tapa os olhos, com feed rolando ---- */
  {const g=E13g();g.add(e13m(new THREE.BoxGeometry(.5,.17,.08),0x20243a,0,-.005,.285));const cv=document.createElement('canvas');cv.width=160;cv.height=48;E13.vsC=cv;E13.vsT=new THREE.CanvasTexture(cv);
    const pn=new THREE.Mesh(new THREE.PlaneGeometry(.46,.13),new THREE.MeshBasicMaterial({map:E13.vsT}));pn.position.set(0,-.005,.328);g.add(pn);E13P.visor=g;g.visible=false;}
  on(()=>{if(E13P.visor&&E13P.visor.visible){const c=E13.vsC.getContext('2d'),t=simT;const gr=c.createLinearGradient(0,0,160,0);gr.addColorStop(0,'#16c7ff');gr.addColorStop(1,'#a855ff');c.fillStyle=gr;c.fillRect(0,0,160,48);
    for(let i=0;i<5;i++){const x=((i*38-t*60)%190+190)%190-20;c.fillStyle=['#fff','#ffd23f','#ff3d6e','#6aff7a','#fff'][i];c.fillRect(x,8+(i%2)*18,26,14);c.fillStyle='rgba(0,0,0,.35)';c.fillRect(x,30+(i%2)*(-14),26,4);}E13.vsT.needsUpdate=true;}});
  E13.visorOn=C=>{C.faceG.add(E13P.visor);E13P.visor.visible=true;};E13.visorOff=C=>{E13P.visor.visible=false;};
  /* ---- JANELA DO FUTURO: skyline neon + carros voadores (textura animada) ---- */
  E13.futC=document.createElement('canvas');E13.futC.width=260;E13.futC.height=180;E13.futT=new THREE.CanvasTexture(E13.futC);E13.futOn=false;
  on(()=>{if(!E13.futOn)return;const c=E13.futC.getContext('2d'),W=260,H=180,t=simT;const gr=c.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#2a1060');gr.addColorStop(.55,'#c0409a');gr.addColorStop(1,'#ffb86b');c.fillStyle=gr;c.fillRect(0,0,W,H);
    c.fillStyle='#ffd2f0';c.beginPath();c.arc(200,40,22,0,7);c.fill();c.fillStyle='rgba(255,255,255,.7)';for(let i=0;i<24;i++)c.fillRect((i*53)%W,(i*29)%70,1.4,1.4);
    const tw=[[0,70,34,110,'#2a2060'],[32,40,26,140,'#3a2a80'],[56,90,36,90,'#2a2060'],[92,30,24,150,'#4a3a9a'],[118,76,34,104,'#2a2060'],[150,48,28,132,'#3a2a80'],[176,84,36,96,'#2a2060'],[210,36,30,144,'#4a3a9a'],[238,80,28,100,'#3a2a80']];
    tw.forEach(([x,y,w,h,col],k)=>{c.fillStyle=col;c.fillRect(x,y,w,h);c.fillStyle=k%2?'#6affea':'#ff7ad9';for(let j=0;j<h-12;j+=12)for(let i=0;i<w-6;i+=9)if((i*5+j*3+k)%4!==0)c.fillRect(x+3+i,y+6+j,4,5);});
    c.fillStyle='#ff3d6e';c.fillRect(100,18,2,14);c.fillRect(214,12,2,14);
    for(let i=0;i<5;i++){const sp=[26,40,18,34,22][i],x=((t*sp+i*61)%(W+60))-30,y=[40,66,92,54,108][i],sc=[1,.8,1.2,.7,1][i];c.fillStyle=['#fff','#ffe14d','#6affea','#ff7ad9','#fff'][i];c.beginPath();c.ellipse(x,y,9*sc,3.6*sc,0,0,7);c.fill();c.fillStyle='rgba(20,16,26,.8)';c.fillRect(x-4*sc,y-4*sc,6*sc,3*sc);c.fillStyle='#ff3d3d';c.fillRect(x-11*sc,y-1,3,2);}
    const bx=((t*9)%(W+120))-60;c.fillStyle='#e8e8ff';c.beginPath();c.ellipse(bx,22,26,9,0,0,7);c.fill();c.fillStyle='#14101a';c.font='700 8px Fredoka,Arial';c.textAlign='center';c.fillText('ENTREGA 3s',bx,25);
    E13.futT.needsUpdate=true;});
  E13.fut=on_=>{E13.futOn=!!on_;if(on_){CASA.win.material.map=E13.futT;CASA.win.material.needsUpdate=true;}};
  /* ---- BOLO DE MIL VELAS + detector de fumaça com OPINIÃO + chuva do sprinkler ---- */
  {const g=E13g();g.add(e13m(new THREE.CylinderGeometry(.46,.46,.14,26),0xff8fc6,0,.07,0));g.add(e13m(new THREE.CylinderGeometry(.34,.34,.12,26),0xfff0c0,0,.2,0));g.add(e13m(new THREE.CylinderGeometry(.47,.47,.03,26),0xffffff,0,.15,0,1,1,1,false));
    const N=420,sm=[],fl=[];const cg=new THREE.CylinderGeometry(.012,.012,.1,5),fg=new THREE.ConeGeometry(.018,.05,5);
    E13.candles=[new THREE.InstancedMesh(cg,toon(0xffd23f),N),new THREE.InstancedMesh(cg,toon(0x3dd6ff),N)];E13.flames=new THREE.InstancedMesh(fg,new THREE.MeshBasicMaterial({color:0xff9a2e}),N*2);
    E13.candPos=[];const ph=2.39996;for(let i=0;i<N*2;i++){const top=i%2?.26:.14,R=i%2?.3:.43,k=Math.floor(i/2)/N;const rad=Math.sqrt(k)*R,a=Math.floor(i/2)*ph+(i%2)*1.1;E13.candPos.push([Math.cos(a)*rad,i%2?.265:.145,Math.sin(a)*rad,i%2]);}
    const d=new THREE.Object3D();E13.candPos.forEach((p,i)=>{d.position.set(p[0],p[1]+.05,p[2]);d.updateMatrix();E13.candles[p[3]].setMatrixAt(Math.floor(i/2),d.matrix);});
    E13.candles.forEach(m=>{m.instanceMatrix.needsUpdate=true;g.add(m);});g.add(E13.flames);E13.flameK=1;
    g.position.set(TX,TY,TZ);e13reg('cake',g);}
  on(()=>{if(E13P.cake&&E13P.cake.visible){const d=new THREE.Object3D(),k=E13.flameK;E13.candPos.forEach((p,i)=>{const f=(.8+.35*Math.sin(simT*14+i*1.9))*k;d.position.set(p[0],p[1]+.125,p[2]);d.scale.set(f*(k>0?1:.001),Math.max(.001,f*(.9+.3*Math.sin(simT*11+i))),f*(k>0?1:.001));d.updateMatrix();E13.flames.setMatrixAt(i,d.matrix);});E13.flames.instanceMatrix.needsUpdate=true;}});
  {const g=E13g();g.add(e13m(new THREE.CylinderGeometry(.2,.2,.05,22),0x3f9fe6,0,0,.03));g.children[0].rotation.x=Math.PI/2;
    const led=new THREE.Mesh(new THREE.SphereGeometry(.025,8,6),new THREE.MeshBasicMaterial({color:0xff2a2a}));led.position.set(.13,.13,.07);g.add(led);E13.detLed=led;
    E13.detEyes=[];for(const s of[-1,1]){const w=new THREE.Mesh(new THREE.SphereGeometry(1,12,8),new THREE.MeshBasicMaterial({color:0xffffff}));w.scale.set(.064,.07,.02);w.position.set(s*.07,.03,.065);g.add(w);const p=new THREE.Mesh(new THREE.SphereGeometry(1,8,6),new THREE.MeshBasicMaterial({color:0x14101a}));p.scale.set(.03,.034,.01);p.position.set(s*.07,.03,.08);g.add(p);
      const b=e13m(new THREE.BoxGeometry(.08,.014,.01),0x14101a,s*.07,.095,.075,1,1,1,false);b.rotation.z=s*.4;g.add(b);E13.detEyes.push(b);}
    g.add(e13m(new THREE.BoxGeometry(.09,.012,.01),0x14101a,0,-.06,.07,1,1,1,false));g.add(e13m(new THREE.CylinderGeometry(.012,.012,.7,6),0x14101a,0,.55,0,1,1,1,false));g.position.set(1.7,2.08,-3.0);g.scale.setScalar(1.35);e13reg('det',g);}
  E13.detAlarm=on_=>{E13.detOn2=on_;};
  on(()=>{if(E13P.det&&E13P.det.visible){const a=E13.detOn2;E13.detLed.material.color.setHex(a&&(Math.floor(simT*8)%2)?0xffffff:0xff2a2a);E13.detLed.scale.setScalar(a?2:1);if(a)E13P.det.rotation.z=.05*Math.sin(simT*40);else E13P.det.rotation.z=0;}});
  {const g=E13g();E13.drops=[];for(let i=0;i<150;i++){const m=new THREE.Mesh(new THREE.CylinderGeometry(.006,.006,.3,4),new THREE.MeshBasicMaterial({color:0x6ec8ff,transparent:true,opacity:.8}));m.userData={x:-1.2+Math.random()*5.6,z:-3.2+Math.random()*4.4,o:Math.random(),sp:2.6+Math.random()*1.4};g.add(m);E13.drops.push(m);}e13reg('rain',g,scene);}
  on(()=>{if(E13P.rain&&E13P.rain.visible){E13.drops.forEach(m=>{const u=m.userData,y=2.6-((simT*u.sp+u.o*2.6)%2.6);m.position.set(u.x,y,u.z);});}});
  {const g=E13g();const cn=new THREE.Mesh(new THREE.SphereGeometry(1,22,10,0,Math.PI*2,0,Math.PI/2),toon(0xffd23f));cn.scale.set(.55,.3,.55);cn.position.y=.52;ink(cn,.012);g.add(cn);
    for(let i=0;i<6;i++){const a=i/6*6.283;g.add(e13m(new THREE.BoxGeometry(.01,.01,.5),0xe5533d,Math.cos(a)*.0,.56,0)).rotation.y=-a;}
    g.add(e13m(new THREE.CylinderGeometry(.012,.012,.55,6),0x2a2530,0,.25,0));const hk=e13m(new THREE.TorusGeometry(.04,.011,6,10,Math.PI),0x2a2530,.04,-.02,0);hk.rotation.z=Math.PI;g.add(hk);E13P.umb=g;g.visible=false;scene.add(g);}
  E13.umbOn=C=>holdIn(E13P.umb,C,1,{oy:.02});E13.umbOff=()=>{holdOut(E13P.umb);E13P.umb.visible=false;};
  /* ---- mala + marmita + prato ---- */
  {const g=E13g();g.add(e13m(new THREE.BoxGeometry(.46,.34,.18),0x1f9a8a,0,-.2,0));g.add(e13m(new THREE.BoxGeometry(.2,.04,.04),0x14101a,0,-.01,0));[[-.1,-.2,0xffd23f],[.08,-.14,0xff6fa0],[.12,-.26,0xffffff]].forEach(([x,y,c])=>g.add(e13m(new THREE.BoxGeometry(.07,.07,.01),c,x,y,.095,1,1,1,false)));E13P.bag=g;g.visible=false;scene.add(g);}
  E13.bagOn=C=>holdIn(E13P.bag,C,1,{oy:0,ox:.0,oz:.0});E13.bagOff=()=>{holdOut(E13P.bag);E13P.bag.visible=false;};
  {const g=E13g();g.add(e13m(new THREE.BoxGeometry(.3,.1,.2),0x3d7fd6,0,0,0));g.add(e13m(new THREE.BoxGeometry(.32,.04,.22),0xffffff,0,.07,0));g.add(e13m(new THREE.SphereGeometry(.025,8,6),0xe5533d,0,.1,0));E13P.lunch=g;g.visible=false;scene.add(g);}
  E13.lunchOn=(C,i)=>holdIn(E13P.lunch,C,i===undefined?1:i,{oy:.05,oz:.08});E13.lunchOff=()=>{holdOut(E13P.lunch);E13P.lunch.visible=false;};
  {const g=E13g();g.add(e13m(new THREE.CylinderGeometry(.21,.17,.025,20),0xffffff,0,.0125,0));g.add(e13m(new THREE.SphereGeometry(.09,12,8),0xfff3b0,-.06,.04,.02,1,.5,1,false));g.add(e13m(new THREE.SphereGeometry(.07,12,8),0x6a3a22,.07,.035,.04,1,.5,1,false));g.add(e13m(new THREE.SphereGeometry(.075,12,8),0xc0603a,.0,.035,-.08,1.1,.45,.9,false));g.add(e13m(new THREE.SphereGeometry(.04,8,6),0x4cae5a,.11,.04,-.05,1,.5,1,false));
    E13.plSt=[];for(let i=0;i<3;i++){const s=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,depthWrite:false}));g.add(s);E13.plSt.push(s);}
    g.scale.setScalar(1.3);e13reg('plate',g);}
  on(()=>{if(E13P.plate&&E13P.plate.visible)E13.plSt.forEach((s,i)=>{const u=((simT*.6+i/3)%1);s.position.set(Math.sin(simT*2+i*2)*.03,.08+u*.32,0);s.scale.setScalar(.6+u*1.1);s.material.opacity=(1-u)*.5;});});
  E13.plateAt=(x,z,y)=>{E13P.plate.position.set(x,y===undefined?TY:y,z);E13P.plate.visible=true;};
};
const _rs=E13.reset;E13.reset=function(){_rs();E13.futOn=false;E13.flameK=1;E13.detOn2=false;[DU,NE,ZE,MA,VE,VO].forEach(C=>{E13.hatOff(C);E13.veilOff&&E13.veilOff(C);E13.visorOff&&E13.visorOff(C);E13.capOff&&E13.capOff(C);E13.packOff&&E13.packOff(C);});E13.bqOff();E13.umbOff();E13.bagOff();E13.lunchOff();E13.canOff();if(E13P.pave)E13.paveLive=false;if(E13P.pave)E13P.pave.scale.setScalar(1.7);};
