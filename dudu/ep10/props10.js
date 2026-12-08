/* ===== PROPS DO EP.10 — pãozinho, recibo gigante, produtos e carrinho lotado ===== */
const PAL10=[0xe5533d,0xffcf2e,0x3d7fd6,0x2fa86a,0xff8a3d,0x9a5ad6,0xff6f91,0x2fa6a0];
const LBL10=[];
function labelTexN(i){if(LBL10[i])return LBL10[i];
  const pal=['#e5533d','#ffcf2e','#3d7fd6','#2fa86a','#ff8a3d','#9a5ad6','#ff6f91','#2fa6a0'],r=rnd(100+i);
  LBL10[i]=ctex(96,128,(c,W,H)=>{c.fillStyle=pal[i%8];c.fillRect(0,0,W,H);c.fillStyle='#fff7e0';c.beginPath();c.arc(W/2,H*.42,28+r()*8,0,6.3);c.fill();
    c.fillStyle=pal[(i+3)%8];c.beginPath();c.arc(W/2+8,H*.4-6,12,0,6.3);c.fill();c.fillStyle='#14101a';c.fillRect(14,H*.78,W-28,7);c.fillRect(14,H*.88,(W-28)*.6,7);});
  return LBL10[i];}
const tm=(c)=>new THREE.MeshToonMaterial({color:c,gradientMap:toonGrad});
/* ---------- pãozinho francês (a estrela do episódio) ---------- */
function mkPao(sc){sc=sc||1;const g=new THREE.Group();
  const b=new THREE.Mesh(new THREE.SphereGeometry(1,22,14),toon(0xc2782a));b.scale.set(.09,.042,.042);ink(b,.0045);b.castShadow=true;g.add(b);
  for(let k=-1;k<=1;k++){const x=k*.04,c=new THREE.Mesh(new THREE.BoxGeometry(.034,.006,.012),toon(0xf6d28a));
    c.position.set(x,.042*Math.sqrt(Math.max(0,1-Math.pow(x/.09,2)))-.001,0);c.rotation.y=.55;c.rotation.z=-x*2.4;g.add(c);}
  g.scale.setScalar(sc);return g;}
/* ---------- recibo gigante: fita que sai da mão/impressora, cai e se espalha pelo chão ---------- */
let RECTEX=null;
function reciboTex(){if(RECTEX)return RECTEX;
  RECTEX=ctex(128,640,(c,W,H)=>{c.fillStyle='#fffdf2';c.fillRect(0,0,W,H);c.fillStyle='#14101a';c.fillRect(0,0,6,H);c.fillRect(W-6,0,6,H);
    const names=['ARROZ','SABÃO','PICANHA','PIZZA','CHOCOL.','VELA','BOMBOM','PILHA','QUEIJO','CHICLE','VINHO','SORVETE','ISCA','BOLACHA'];
    c.font='700 13px Fredoka,Arial Black,sans-serif';c.textBaseline='middle';
    for(let i=0;i<14;i++){const y=26+i*44;c.fillStyle='#3a3340';c.textAlign='left';c.fillText(names[i%names.length],14,y);c.textAlign='right';c.fillText((10+((i*37)%90))+','+String((i*13)%100).padStart(2,'0'),W-14,y);
      c.fillStyle='rgba(20,16,26,.35)';c.fillRect(14,y+17,W-28,2);}
    c.fillStyle='#d6402c';c.fillRect(0,H-10,W,10);},[1,1]);
  return RECTEX;}
function mkRecibo(o){o=Object.assign({H:1.3,L:5,w:.2,R:.32,A:.5,f:2.1,fwd:.8,sway:.02},o||{});
  const step=.035,N=Math.ceil(o.L/step)+1,H=o.H,R=Math.min(o.R,H*.45),arc=Math.PI*R/2,s1=H-R,s2=s1+arc,P=[];
  for(let i=0;i<N;i++){const s=i*step;let p;
    if(s<=s1)p=[o.sway*Math.sin(s*5),-s,0];
    else if(s<=s2){const a=(s-s1)/R;p=[0,-s1-R*Math.sin(a),R-R*Math.cos(a)];}
    else{const u=s-s2;p=[o.A*Math.sin(u*o.f)*Math.min(1,u*.7),-H+.012,R+u*o.fwd];}
    P.push(p);}
  const pos=new Float32Array(N*6),uv=new Float32Array(N*4),idx=[];let len=0;
  for(let i=0;i<N;i++){const a=P[Math.max(0,i-1)],b=P[Math.min(N-1,i+1)];let tx=b[0]-a[0],ty=b[1]-a[1],tz=b[2]-a[2];const tl=Math.hypot(tx,ty,tz)||1;tx/=tl;ty/=tl;tz/=tl;
    const s=i*step,kf=s<=s1?0:s>=s2?1:(()=>{const k=(s-s1)/arc;return k*k*(3-2*k);})();
    let fx=tz,fz=-tx;const fl=Math.hypot(fx,fz)||1;fx/=fl;fz/=fl;
    let sx=(1-kf)+kf*fx,sz=kf*fz;const sl=Math.hypot(sx,sz)||1;sx/=sl;sz/=sl;
    const p=P[i];pos.set([p[0]-sx*o.w/2,p[1],p[2]-sz*o.w/2,p[0]+sx*o.w/2,p[1],p[2]+sz*o.w/2],i*6);
    if(i>0)len+=Math.hypot(p[0]-P[i-1][0],p[1]-P[i-1][1],p[2]-P[i-1][2]);
    const v=1-len/(o.w*5);uv.set([0,v,1,v],i*4);
    if(i<N-1){const a0=i*2;idx.push(a0,a0+1,a0+2,a0+1,a0+3,a0+2);}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('uv',new THREE.BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();
  const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({map:reciboTex(),side:THREE.DoubleSide}));m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;
  const grp=new THREE.Group();grp.add(m);
  grp.setLen=L=>{const segs=clamp(Math.floor(L/step),0,N-1);g.setDrawRange(0,segs*6);};grp.setLen(o.L);
  grp.userData.o=o;return grp;}
/* ---------- produtos de mercado (primitivas toon com contorno) ---------- */
function gBox(i){const w=.15+(i%3)*.04,h=.2+(i%4)*.05,d=.08+(i%2)*.04,sd=tm(PAL10[i%8]),fr=new THREE.MeshToonMaterial({map:labelTexN(i%8),gradientMap:toonGrad});
  const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),[sd,sd,sd,sd,fr,fr]);ink(m,.006);m.castShadow=true;m.position.y=h/2;const g=new THREE.Group();g.add(m);return g;}
function gBottle(i){const g=new THREE.Group(),col=PAL10[i%8];
  const b=new THREE.Mesh(new THREE.CylinderGeometry(.048,.052,.24,14),toon(col));b.position.y=.12;ink(b,.006);b.castShadow=true;g.add(b);
  const n=new THREE.Mesh(new THREE.CylinderGeometry(.022,.04,.07,12),toon(col));n.position.y=.275;g.add(n);
  const c=new THREE.Mesh(new THREE.CylinderGeometry(.026,.026,.035,10),toon(0xffffff));c.position.y=.325;g.add(c);
  const l=new THREE.Mesh(new THREE.CylinderGeometry(.0535,.0535,.09,14,1,true),new THREE.MeshToonMaterial({color:0xffffff,gradientMap:toonGrad,side:THREE.DoubleSide}));l.position.y=.12;g.add(l);return g;}
function gCan(i){const g=new THREE.Group(),b=new THREE.Mesh(new THREE.CylinderGeometry(.042,.042,.115,14),toon(PAL10[(i+2)%8]));b.position.y=.058;ink(b,.005);b.castShadow=true;g.add(b);
  for(const y of[.002,.114]){const d=new THREE.Mesh(new THREE.CylinderGeometry(.043,.043,.008,14),toon(0xcfd3da));d.position.y=y;g.add(d);}return g;}
function gBag(i){const g=new THREE.Group(),col=[0xffffff,0xfff0c8,0xcfe8ff,0xffd6e0][i%4];
  const b=new THREE.Mesh(new THREE.SphereGeometry(1,14,10),toon(col));b.scale.set(.13,.15,.1);b.position.y=.15;ink(b,.007);b.castShadow=true;g.add(b);
  for(const x of[-1,1]){const h=new THREE.Mesh(new THREE.TorusGeometry(.045,.008,6,12,Math.PI),toon(col));h.position.set(x*.055,.3,0);g.add(h);}
  const k=new THREE.Mesh(new THREE.SphereGeometry(.05,8,6),toon(PAL10[i%8]));k.position.set(.04,.2,.08);g.add(k);return g;}
function gMelon(){const g=new THREE.Group(),m=new THREE.Mesh(new THREE.SphereGeometry(.13,16,12),new THREE.MeshToonMaterial({gradientMap:toonGrad,map:ctex(128,64,(c,W,H)=>{c.fillStyle='#2fa86a';c.fillRect(0,0,W,H);c.fillStyle='#1f7a48';for(let i=0;i<8;i++){c.beginPath();c.moveTo(i*16,0);c.quadraticCurveTo(i*16+8,H/2,i*16,H);c.lineTo(i*16+7,H);c.quadraticCurveTo(i*16+15,H/2,i*16+7,0);c.fill();}})}));
  m.scale.set(1.25,1,1);m.position.y=.13;ink(m,.007);m.castShadow=true;g.add(m);return g;}
function gTP(){const g=new THREE.Group(),m=new THREE.Mesh(new THREE.BoxGeometry(.3,.19,.2),toon(0xaed8ff));m.position.y=.095;ink(m,.006);m.castShadow=true;g.add(m);
  const s=new THREE.Mesh(new THREE.BoxGeometry(.302,.06,.202),toon(0xff6f91));s.position.y=.1;g.add(s);return g;}
function gPizza(){const g=new THREE.Group(),m=new THREE.Mesh(new THREE.BoxGeometry(.32,.04,.32),toon(0xffb15c));m.position.y=.02;ink(m,.005);m.castShadow=true;g.add(m);
  const c=new THREE.Mesh(new THREE.CircleGeometry(.1,16),new THREE.MeshBasicMaterial({color:0xd6402c}));c.rotation.x=-Math.PI/2;c.position.y=.042;g.add(c);return g;}
function gMilk(){const g=new THREE.Group(),m=new THREE.Mesh(new THREE.BoxGeometry(.09,.2,.09),toon(0xffe68a));m.position.y=.1;ink(m,.005);m.castShadow=true;g.add(m);
  const t=new THREE.Mesh(new THREE.BoxGeometry(.092,.06,.092),toon(0x3d7fd6));t.position.y=.17;g.add(t);return g;}
function gChips(i){const g=new THREE.Group(),m=new THREE.Mesh(new THREE.BoxGeometry(.2,.27,.06),toon(PAL10[(i+1)%8]));m.position.y=.135;ink(m,.006);m.castShadow=true;g.add(m);
  for(const y of[.0,.27]){const e=new THREE.Mesh(new THREE.BoxGeometry(.21,.025,.075),toon(0xffffff));e.position.y=y+.01;g.add(e);}return g;}
function grocery(kind,i){switch(kind){case'bottle':return gBottle(i);case'can':return gCan(i);case'bag':return gBag(i);case'melon':return gMelon();case'tp':return gTP();case'pizza':return gPizza();case'milk':return gMilk();case'chips':return gChips(i);default:return gBox(i);}}
/* ---------- monte de compras (cabe no cesto do carrinho e sobe) ---------- */
function mkPile(seed,o){o=Object.assign({layers:5,per:[14,12,10,7,4],y0:.5,tilt:.5,hx:.3,hz:.55,shrink:.12,isc:1.25},o||{});const g=new THREE.Group(),r=rnd(seed);
  const kinds=['box','box','box','bottle','bottle','can','melon','pizza','milk','chips','chips','box','can','bottle'];let n=0;
  for(let L=0;L<o.layers;L++){const cnt=o.per[L]===undefined?2:o.per[L],hx=o.hx*(1-L*o.shrink),hz=o.hz*(1-L*o.shrink);
    for(let k=0;k<cnt;k++){const kind=kinds[Math.floor(r()*kinds.length)],it=grocery(kind,n++);
      it.scale.setScalar(o.isc);it.position.set((r()*2-1)*hx,o.y0+L*.22,(r()*2-1)*hz);it.rotation.set((r()-.5)*o.tilt,r()*6.28,(r()-.5)*o.tilt);g.add(it);}}
  return g;}

/* ---------- sacola de plástico colorida (pendura na mão) ---------- */
function gSacola(col,s){const g=new THREE.Group(),m=toon(col);
  const b=new THREE.Mesh(new THREE.SphereGeometry(1,16,12),m);b.scale.set(.13*s,.15*s,.1*s);b.position.y=-.15*s;ink(b,.007*s);b.castShadow=true;g.add(b);
  const hd=new THREE.Mesh(new THREE.TorusGeometry(.05*s,.009*s,6,14,Math.PI),m);hd.position.set(0,.0,0);g.add(hd);
  const n=new THREE.Mesh(new THREE.CylinderGeometry(.02*s,.032*s,.07*s,10),toon(0xffffff));n.position.set(.03*s,-.02*s,.02*s);g.add(n);
  const cp=new THREE.Mesh(new THREE.CylinderGeometry(.022*s,.022*s,.03*s,10),toon(0xe5533d));cp.position.set(.03*s,.03*s,.02*s);g.add(cp);return g;}
