/* ===== MOTO "FAN 160" REMASTERIZADA (inspirada, sem logotipos) — frente = +x, direita do piloto = +z ===== */
function roundBox(w,h,d,r,seg){seg=seg||8;const g=new THREE.BoxGeometry(w,h,d,seg,seg,seg),p=g.attributes.position,b=new THREE.Vector3(w/2-r,h/2-r,d/2-r),v=new THREE.Vector3(),q=new THREE.Vector3();
  for(let i=0;i<p.count;i++){v.set(p.getX(i),p.getY(i),p.getZ(i));q.set(clamp(v.x,-b.x,b.x),clamp(v.y,-b.y,b.y),clamp(v.z,-b.z,b.z));const dd=v.clone().sub(q);if(dd.lengthSq()>1e-9){dd.normalize().multiplyScalar(r);v.copy(q).add(dd);}p.setXYZ(i,v.x,v.y,v.z);}
  g.computeVertexNormals();return g;}
function plateTex(txt){return ctex(400,340,(c,W,H)=>{c.fillStyle='#f6f6f2';c.fillRect(0,0,W,H);c.fillStyle='#1f4fb0';c.fillRect(0,0,W,78);c.fillStyle='#fff';c.font='700 46px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('BRASIL',W/2,42);
  c.fillStyle='#14101a';c.font='700 128px Anton,Impact,Arial Black,sans-serif';c.fillText(txt[0],W/2,160);c.font='700 128px Anton,Impact,Arial Black,sans-serif';c.fillText(txt[1],W/2,272);
  c.strokeStyle='#14101a';c.lineWidth=10;c.strokeRect(5,5,W-10,H-10);});}
function panelTex(){return ctex(256,128,(c,W,H)=>{c.fillStyle='#071017';c.fillRect(0,0,W,H);c.fillStyle='#10202a';c.fillRect(8,8,W-16,H-16);
  c.fillStyle='#ffb02e';c.font='700 74px Anton,Impact,Arial Black,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('48',96,62);
  c.font='700 24px Fredoka,Arial,sans-serif';c.fillText('km/h',96,104);c.fillStyle='#46e08a';for(let i=0;i<8;i++)c.fillRect(150+i*11,26,7,14+i*3);
  c.fillStyle='#ffb02e';c.font='700 34px Fredoka,Arial,sans-serif';c.fillText('3',226,100);c.fillStyle='#ff4a3a';c.beginPath();c.arc(150,104,7,0,TAU);c.fill();});}
function phoneTex(){return ctex(128,200,(c,W,H)=>{c.fillStyle='#e9eef2';c.fillRect(0,0,W,H);c.fillStyle='#b8d8a8';c.fillRect(0,60,W,40);c.fillStyle='#ffffff';c.fillRect(0,100,50,100);c.fillStyle='#cfd8e0';c.fillRect(70,110,40,80);
  c.strokeStyle='#ffffff';c.lineWidth=12;c.beginPath();c.moveTo(0,150);c.lineTo(128,40);c.stroke();c.strokeStyle='#2f6fd6';c.lineWidth=8;c.beginPath();c.moveTo(10,190);c.lineTo(60,120);c.lineTo(100,50);c.stroke();
  c.fillStyle='#e5333d';c.beginPath();c.arc(100,48,12,0,TAU);c.fill();c.fillStyle='#14101a';c.fillRect(0,0,W,28);c.fillStyle='#ffe14d';c.fillRect(0,0,W*.8,28);});}
function makeMoto(o){
  o=Object.assign({body:0xd8262d,trim:0x1a1d26,bag:0xf2650f},o);
  const g=new THREE.Group(),body=new THREE.Group();g.add(body);
  const T=(c)=>toon(c),mBody=T(o.body),mBlk=T(o.trim),mDk=T(0x2a2f3a),mGray=T(0x8f97a3),mSil=T(0xd5dae0),mRub=T(0x16161c),mSeat=T(0x23242b);
  const add=(par,geo,mat,x,y,z,ik)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=true;if(ik)ink(m,ik);par.add(m);return m;};
  const limb=(par,a,b,r,mat)=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,1,10),mat);placeLimb(m,new THREE.Vector3(...a),new THREE.Vector3(...b));m.castShadow=true;par.add(m);return m;};
  const ell=(par,sx,sy,sz,mat,x,y,z,ik,rx,ry,rz)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(1,22,14),mat);m.scale.set(sx,sy,sz);m.position.set(x,y,z);if(rx||ry||rz)m.rotation.set(rx||0,ry||0,rz||0);m.castShadow=true;if(ik)ink(m,ik);par.add(m);return m;};
  const R=.30,RW=-.62,FW=.78;
  /* ---- roda (liga leve 5 raios) ---- */
  const wheel=()=>{const w=new THREE.Group(),sp=new THREE.Group();w.add(sp);
    const tire=new THREE.Mesh(new THREE.TorusGeometry(R-.07,.075,14,34),mRub);tire.castShadow=true;ink(tire,.012);w.add(tire);
    const rim=new THREE.Mesh(new THREE.TorusGeometry(R-.1,.022,8,30),mSil);w.add(rim);
    const hub=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,.12,16),mSil);hub.rotation.x=Math.PI/2;sp.add(hub);
    for(let i=0;i<5;i++){const s=new THREE.Mesh(new THREE.BoxGeometry(.034,R-.12,.04),mGray);s.position.y=(R-.12)/2+.02;const pv=new THREE.Group();pv.rotation.z=i*TAU/5;pv.add(s);sp.add(pv);}
    const disc=new THREE.Mesh(new THREE.CylinderGeometry(R-.11,R-.11,.012,28),mDk);disc.rotation.x=Math.PI/2;disc.position.z=.0;sp.add(disc);
    return {w,sp};};
  const wr=wheel();wr.w.position.set(RW,R,0);body.add(wr.w);
  /* disco/tambor traseiro + corrente */
  const drum=new THREE.Mesh(new THREE.CylinderGeometry(.095,.095,.05,18),mSil);drum.rotation.x=Math.PI/2;drum.position.set(RW,R,.115);body.add(drum);
  const spr=new THREE.Mesh(new THREE.CylinderGeometry(.1,.1,.016,20),mDk);spr.rotation.x=Math.PI/2;spr.position.set(RW,R,-.11);body.add(spr);
  const spf=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,.016,14),mDk);spf.rotation.x=Math.PI/2;spf.position.set(-.18,.33,-.11);body.add(spf);
  limb(body,[-.18,.375,-.12],[RW,.40,-.12],.006,mRub);limb(body,[-.18,.285,-.12],[RW,.20,-.12],.006,mRub);
  limb(body,[-.16,.41,-.145],[-.52,.50,-.145],.016,mBlk);                                  // guarda-corrente
  /* ---- quadro / balança / amortecedores ---- */
  limb(body,[.50,.84,0],[.12,.40,0],.026,mBlk);limb(body,[.12,.40,0],[-.12,.30,0],.026,mBlk);limb(body,[.48,.86,0],[-.46,.64,.0],.024,mBlk);
  for(const s of[-1,1]){limb(body,[-.24,.36,s*.115],[RW,R,s*.115],.022,mBlk);limb(body,[-.56,.64,s*.12],[-.14,.68,s*.12],.018,mBlk);
    // amortecedor com mola vermelha
    limb(body,[-.66,.40,s*.17],[-.46,.68,s*.17],.017,mDk);for(let k=0;k<6;k++){const f=.14+k*.12,p=new THREE.Mesh(new THREE.TorusGeometry(.027,.0085,6,14),T(0xe8352e));p.position.set(-.66+.20*f,.40+.28*f,s*.17);p.rotation.y=Math.PI/2;p.rotation.x=.45;body.add(p);}
    // pedaleira
    const pg=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.13,8),mSil);pg.rotation.x=Math.PI/2;pg.position.set(.14,.40,s*.20);body.add(pg);}
  /* ---- motor (aletas) + cilindro + cabeçote ---- */
  ell(body,.20,.16,.15,mGray,.00,.34,0,.012);
  const cyl=new THREE.Group();cyl.position.set(.10,.50,0);cyl.rotation.z=-.42;body.add(cyl);
  add(cyl,new THREE.CylinderGeometry(.075,.08,.26,16),T(0xaeb4be),0,0,0,.008);for(let i=0;i<6;i++)add(cyl,new THREE.CylinderGeometry(.105,.105,.014,18),mSil,0,-.10+i*.04,0);
  add(cyl,new THREE.BoxGeometry(.2,.12,.19),mBlk,0,.17,0,.01);
  limb(body,[.0,.30,.13],[.18,.30,.17],.04,mGray);                                          // tampa do motor (dir.)
  /* ---- escapamento: curvo preto + ponteira curta cromada ---- */
  limb(body,[.20,.60,.12],[.26,.44,.17],.021,mBlk);limb(body,[.26,.44,.17],[.14,.27,.20],.021,mBlk);limb(body,[.14,.27,.20],[-.02,.27,.205],.025,mBlk);
  const mf=new THREE.Mesh(new THREE.CylinderGeometry(.062,.07,.60,16),mBlk);mf.rotation.z=Math.PI/2+.07;mf.position.set(-.36,.31,.215);mf.castShadow=true;ink(mf,.01);body.add(mf);
  const tip=new THREE.Mesh(new THREE.CylinderGeometry(.04,.046,.07,14),mSil);tip.rotation.z=Math.PI/2+.07;tip.position.set(-.68,.325,.215);body.add(tip);
  const hs=new THREE.Mesh(new THREE.CylinderGeometry(.078,.078,.44,14,1,true,-.2,1.9),T(0xb9bfc8));hs.rotation.z=Math.PI/2+.07;hs.position.set(-.34,.315,.222);hs.rotation.x=-.3;hs.material.side=THREE.DoubleSide;body.add(hs);
  const ex=new THREE.Object3D();ex.position.set(-.72,.33,.215);body.add(ex);
  /* ---- tanque "gordinho" + joelheiras + faixa ---- */
  const tank=ell(body,.30,.225,.118,mBody,.27,.83,0,.016);
  ell(body,.22,.04,.05,mBlk,.27,1.045,0,0);                                                       // faixa central preta
  for(const s of[-1,1])ell(body,.15,.10,.035,mDk,.20,.77,s*.255,.01);
  add(body,new THREE.CylinderGeometry(.045,.045,.025,14),mDk,.30,1.062,0);
  /* ---- tampas laterais + banco ---- */
  for(const s of[-1,1]){add(body,roundBox(.46,.17,.05,.022,6),mBody,-.28,.52,s*.145,.01);add(body,new THREE.BoxGeometry(.26,.035,.052),mBlk,-.28,.50,s*.147);}
  add(body,roundBox(.62,.10,.30,.045,8),mSeat,-.20,.70,0,.012);add(body,roundBox(.34,.09,.26,.04,8),mSeat,-.55,.705,0,.01);
  add(body,roundBox(.16,.05,.22,.02,4),mDk,.05,.68,0);
  /* ---- garupa + rack ---- */
  for(const s of[-1,1]){limb(body,[-.52,.76,s*.13],[-.82,.82,s*.13],.014,mSil);}limb(body,[-.82,.82,-.13],[-.82,.82,.13],.014,mSil);
  add(body,new THREE.BoxGeometry(.46,.03,.36),mDk,-.76,.83,0,.008);
  /* ---- paralama traseiro + lanterna + placa + piscas ---- */
  const fr=new THREE.Mesh(new THREE.TorusGeometry(R+.0,.028,8,22,1.9),mBlk);fr.scale.z=4.2;fr.rotation.z=.95;fr.position.set(RW,R,0);fr.castShadow=true;body.add(fr);
  const tail=add(body,roundBox(.17,.10,.24,.035,6),mBody,-.95,.70,0,.012);
  const lens=new THREE.Mesh(new THREE.BoxGeometry(.05,.065,.2),new THREE.MeshBasicMaterial({color:0x8f1a1a}));lens.position.set(-1.04,.70,0);body.add(lens);
  const pl=new THREE.Mesh(new THREE.PlaneGeometry(.215,.185),new THREE.MeshBasicMaterial({map:plateTex(['DUD','9A26']),side:THREE.DoubleSide}));pl.rotation.y=-Math.PI/2;pl.position.set(-1.00,.52,0);pl.rotation.z=.12;body.add(pl);
  limb(body,[-.95,.64,0],[-.97,.56,0],.012,mBlk);add(body,new THREE.BoxGeometry(.03,.012,.2),mBlk,-.99,.43,0);
  const blkR=[],mkBlink=(x,y,z,r)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(r,10,8),new THREE.MeshBasicMaterial({color:0x6a3a08}));m.position.set(x,y,z);m.scale.set(.8,.7,1.25);body.add(m);blkR.push(m);return m;};
  mkBlink(-.98,.74,.17,.036);mkBlink(-.98,.74,-.17,.036);
  /* ---- bag térmica (laranja) na garupa ---- */
  const bag=new THREE.Group();bag.position.set(-.78,.845,0);body.add(bag);
  add(bag,roundBox(.50,.26,.40,.055,8),T(o.bag),0,.13,0,.014);
  const lid=new THREE.Group();lid.position.set(-.25,.27,0);bag.add(lid);add(lid,roundBox(.50,.09,.42,.04,6),T(0xe88512),.25,.045,0,.012);
  add(lid,new THREE.BoxGeometry(.06,.012,.43),T(0xdde3ea),.25,.095,0);
  for(const s of[-1,1])add(bag,new THREE.BoxGeometry(.52,.04,.016),T(0xe9eef2),0,.14,s*.205);               // faixa refletiva
  add(bag,new THREE.BoxGeometry(.03,.14,.42),T(0x2a2f3a),-.17,.14,0);
  const bagItems=new THREE.Group();bagItems.position.set(0,.26,0);bag.add(bagItems);
  /* ---- DIREÇÃO: coluna inclinada, garfo, roda dianteira, guidão, farol, painel ---- */
  const sp0=new THREE.Group();sp0.position.set(.52,.90,0);sp0.rotation.z=.415;body.add(sp0);
  const steer=new THREE.Group();sp0.add(steer);
  for(const s of[-1,1]){add(steer,new THREE.CylinderGeometry(.034,.034,.30,12),mDk,0,-.18,s*.10,.008);add(steer,new THREE.CylinderGeometry(.024,.024,.36,10),mSil,0,-.47,s*.10);
    add(steer,new THREE.CylinderGeometry(.04,.04,.07,10),mRub,0,-.33,s*.10);}
  limb(steer,[0,-.06,-.10],[0,-.06,.10],.032,mBlk);
  const wf=wheel();wf.w.position.set(0,-.656,0);steer.add(wf.w);
  const disc=new THREE.Mesh(new THREE.CylinderGeometry(.15,.15,.008,24),mSil);disc.rotation.x=Math.PI/2;disc.position.set(0,-.656,-.075);steer.add(disc);
  add(steer,new THREE.BoxGeometry(.06,.07,.035),T(0xe8352e),.10,-.62,-.09,.006);
  const ff=new THREE.Mesh(new THREE.TorusGeometry(R+.01,.03,8,22,1.6),mBody);ff.scale.z=3.6;ff.rotation.z=.75;ff.position.set(0,-.656,0);ff.castShadow=true;steer.add(ff);
  // guidão (sai levemente p/ trás), manoplas, manete
  const bar=new THREE.Group();bar.position.set(-.05,.194,0);bar.rotation.z=-.42;steer.add(bar);
  add(bar,new THREE.CylinderGeometry(.016,.016,.30,10),mBlk,0,0,0).rotation.x=Math.PI/2;
  for(const s of[-1,1]){const gr=add(bar,new THREE.CylinderGeometry(.026,.026,.11,10),mRub,0,0,s*.12,.006);gr.rotation.x=Math.PI/2;
    limb(bar,[.0,.02,s*.07],[.06,.04,s*.13],.007,mSil);
    limb(bar,[.0,.02,s*.14],[.0,.17,s*.20],.01,mDk);const mir=ell(bar,.02,.065,.05,T(0xcfe6f6),.0,.22,s*.21,.008);mir.material=new THREE.MeshToonMaterial({color:0xcfe6f6,gradientMap:toonGrad,emissive:0x203a50});}
  // farol LED fino com sobrancelha + máscara
  const mask=ell(steer,.12,.16,.18,mBody,.10,.06,0,.014);
  add(steer,roundBox(.12,.17,.30,.04,6),mBlk,.20,.03,0,.01);
  const lensM=new THREE.MeshBasicMaterial({color:0xfff6d6});const hl=new THREE.Mesh(new THREE.CircleGeometry(.5,24),lensM);hl.scale.set(.255,.115,1);hl.rotation.y=Math.PI/2;hl.position.set(.2625,.01,0);steer.add(hl);
  const brow=new THREE.Mesh(new THREE.CylinderGeometry(.011,.011,.26,8),new THREE.MeshBasicMaterial({color:0xffffff}));brow.rotation.x=Math.PI/2;brow.position.set(.265,.108,0);steer.add(brow);
  const bsA=new THREE.Mesh(new THREE.CylinderGeometry(.01,.01,.07,6),new THREE.MeshBasicMaterial({color:0xffffff}));bsA.position.set(.265,.096,.125);bsA.rotation.x=.9;steer.add(bsA);const bsB=bsA.clone();bsB.position.z=-.125;bsB.rotation.x=-.9;steer.add(bsB);
  const glow=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex([[0,'rgba(255,248,214,.95)'],[.35,'rgba(255,240,190,.4)'],[1,'rgba(255,230,160,0)']]),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));glow.scale.set(.75,.75,1);glow.position.set(.32,.0,0);steer.add(glow);glow.visible=false;
  const beam=new THREE.Mesh(new THREE.ConeGeometry(.45,2.4,20,1,true),new THREE.MeshBasicMaterial({color:0xfff3c4,transparent:true,opacity:.0,depthWrite:false,blending:THREE.AdditiveBlending,fog:false,side:THREE.DoubleSide}));beam.rotation.z=-Math.PI/2;beam.position.set(1.5,-.08,0);steer.add(beam);
  const blkF=[];for(const s of[-1,1]){const m=new THREE.Mesh(new THREE.SphereGeometry(.036,10,8),new THREE.MeshBasicMaterial({color:0x6a3a08}));m.scale.set(.8,.8,1.2);m.position.set(.12,.07,s*.205);steer.add(m);blkF.push(m);}
  // painel digital + suporte de celular
  const pn=new THREE.Mesh(new THREE.PlaneGeometry(.16,.085),new THREE.MeshBasicMaterial({map:panelTex()}));pn.position.set(-.04,.26,0);pn.rotation.set(0,-Math.PI/2,0);pn.rotation.x=-.5;steer.add(pn);
  add(steer,roundBox(.05,.10,.18,.02,4),mBlk,-.01,.24,0).rotation.z=-.55;
  const ph=add(steer,roundBox(.015,.17,.095,.006,3),mBlk,-.15,.44,.0);ph.rotation.z=-.62;
  const ps=new THREE.Mesh(new THREE.PlaneGeometry(.085,.15),new THREE.MeshBasicMaterial({map:phoneTex()}));ps.rotation.set(0,-Math.PI/2,0);
  const pg2=new THREE.Group();pg2.position.set(-.1585,.4415,0);pg2.rotation.z=-.62;pg2.add(ps);ps.position.set(0,0,0);ps.rotation.y=-Math.PI/2;steer.add(pg2);
  /* ---- fumaça do escapamento ---- */
  const puffs=[];for(let i=0;i<10;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex([[0,'rgba(230,230,235,.55)'],[.6,'rgba(200,200,210,.25)'],[1,'rgba(200,200,210,0)']]),transparent:true,depthWrite:false,fog:false}));s.scale.set(.1,.1,1);s.visible=false;scene.add(s);puffs.push({s,t:-1,vx:0,vz:0});}
  g.userData={body,steer,sp0,wr,wf,tank,bag,lid,bagItems,blkR,blkF,brakeL:lens,glow,beam,lensM,ex,puffs,mBody,mapPh:ps};
  g.scale.setScalar(1.0);g.visible=false;scene.add(g);return g;}

ACTS.ride9={dur:Infinity,f:(t,C)=>Object.assign({},ACTS.ride.f(t,C),{uL:62,fL:115,uR:62,fR:115,legW:.115,lean:12+1.5*Math.sin(t*9)})};
