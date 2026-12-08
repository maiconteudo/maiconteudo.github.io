/* ===== CIDADE ORGANIZADA — Ep.9 "O Portão Azul" =====
   Grade: Av. CENTRAL (leste-oeste, z=0, 16 m, canteiro central), Rua do SINAL (norte-sul, x=0, 10 m),
   R. das ACÁCIAS (z=-40, portões AZUIS) e R. dos IPÊS (z=-80, portões BRANCOS/paredes cinza), travessas x=±60.
   Faces: casas no lado norte olham p/ sul (+z, iluminadas pelo sol baixo do sudoeste). Tudo estático é fundido (bake) por material/região. */
const CM=new Map();const LMc=c=>{let m=CM.get(c);if(!m){m=new THREE.MeshLambertMaterial({color:c});CM.set(c,m);}return m;};
const CITY={sw:[],cars:[],lamps:[],glows:[],dusk:0,tl:{av:'g',rs:'r'},tlm:{},bumps:[]};window.CITY=CITY;
const rr=(c,x,y,w,h,r)=>{c.beginPath();if(c.roundRect)c.roundRect(x,y,w,h,r);else c.rect(x,y,w,h);};
/* --- primitivas --- */
function bx(w,h,d,col,x,y,z,ry,o){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),typeof col==='object'?col:LMc(col));m.position.set(x,y,z);if(ry)m.rotation.y=ry;m.castShadow=!(o&&o.nc);m.receiveShadow=true;G.add(m);return m;}
function cy(rt,rb,h,col,x,y,z,seg,o){const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg||10),typeof col==='object'?col:LMc(col));m.position.set(x,y,z);m.castShadow=!(o&&o.nc);m.receiveShadow=true;G.add(m);return m;}
function sp(r,col,x,y,z,sx,sy,sz,o){const m=new THREE.Mesh(new THREE.SphereGeometry(r,(o&&o.w)||10,(o&&o.h)||8),typeof col==='object'?col:LMc(col));m.position.set(x,y,z);m.scale.set(sx||1,sy||1,sz||1);m.castShadow=true;m.receiveShadow=true;G.add(m);if(o&&o.ink)ink(m,o.ink);return m;}
function pl(w,h,mat,x,y,z,rx,ry,rz,sg){const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h,sg||1,sg||1),typeof mat==='object'?mat:LMc(mat));m.position.set(x,y,z);m.rotation.set(rx||0,ry||0,rz||0);m.receiveShadow=true;G.add(m);return m;}
const flat=(w,d,mat,x,y,z,sg)=>pl(w,d,mat,x,y,z,-Math.PI/2,0,0,sg);                         // plano no chão (só recebe sombra)
/* --- fundir geometria estática por material + região (poucos draw calls, culling por região) --- */
let GRASSM=null;
function bakeInto(meshes,dst,tile){const bk=new Map();const v=new THREE.Vector3(),n=new THREE.Vector3(),nm=new THREE.Matrix3();
  for(const m of meshes){const mat=m.material;if(Array.isArray(mat))continue;m.updateWorldMatrix(true,false);const e=m.matrixWorld.elements;const tx=tile?Math.floor(e[12]/tile):0,tz=tile?Math.floor(e[14]/tile):0;
    const key=mat.uuid+'|'+(m.castShadow?1:0)+'|'+tx+','+tz;let b=bk.get(key);if(!b){b={mat,cast:m.castShadow,P:[],N:[],U:[]};bk.set(key,b);}
    const g=m.geometry,pos=g.attributes.position,nor=g.attributes.normal,uv=g.attributes.uv,ix=g.index;nm.getNormalMatrix(m.matrixWorld);
    const cnt=ix?ix.count:pos.count;for(let k=0;k<cnt;k++){const i=ix?ix.getX(k):k;v.fromBufferAttribute(pos,i).applyMatrix4(m.matrixWorld);b.P.push(v.x,v.y,v.z);
      if(nor){n.fromBufferAttribute(nor,i).applyMatrix3(nm).normalize();b.N.push(n.x,n.y,n.z);}else b.N.push(0,1,0);
      if(uv)b.U.push(uv.getX(i),uv.getY(i));else b.U.push(0,0);}}
  for(const b of bk.values()){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(b.P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(b.N,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(b.U,2));g.computeBoundingSphere();
    const M=new THREE.Mesh(g,b.mat);M.castShadow=b.cast;M.receiveShadow=true;dst.add(M);}}
function bakeGroup(root,tile){root.updateMatrixWorld(true);const list=[];root.traverse(o=>{if(o.isMesh&&!o.userData.keep)list.push(o);});
  const out=new THREE.Group();bakeInto(list,out,tile);list.forEach(m=>m.parent&&m.parent.remove(m));root.add(out);return out;}
/* --- texturas --- */
const asphTex=ctex(256,256,(c,W,H)=>{c.fillStyle='#4f525c';c.fillRect(0,0,W,H);const r=rnd(5);
  for(let i=0;i<2600;i++){const a=(.04+r()*.1).toFixed(3);c.fillStyle=r()<.5?`rgba(255,255,255,${a})`:`rgba(0,0,0,${a})`;const q=1+r()*3;c.fillRect(r()*W,r()*H,q,q);}
  for(let k=0;k<5;k++){c.strokeStyle='rgba(18,18,24,.55)';c.lineWidth=1+r()*1.4;c.beginPath();let x=r()*W,y=r()*H;c.moveTo(x,y);for(let j=0;j<7;j++){x+=(r()-.5)*46;y+=(r()-.5)*46;c.lineTo(x,y);}c.stroke();}
  for(let k=0;k<3;k++){c.fillStyle='rgba(20,20,26,.10)';c.fillRect(r()*W*.7,r()*H*.7,30+r()*60,20+r()*50);}
  for(let k=0;k<2;k++){const gx=r()*W,gy=r()*H,gr=c.createRadialGradient(gx,gy,2,gx,gy,26);gr.addColorStop(0,'rgba(10,10,14,.35)');gr.addColorStop(1,'rgba(10,10,14,0)');c.fillStyle=gr;c.fillRect(0,0,W,H);}});
const swTex=ctex(256,256,(c,W,H)=>{c.fillStyle='#e7dcc8';c.fillRect(0,0,W,H);const r=rnd(8);for(let i=0;i<900;i++){c.fillStyle=r()<.5?'rgba(255,255,255,.16)':'rgba(110,90,60,.10)';c.fillRect(r()*W,r()*H,1+r()*3,1+r()*3);}
  c.strokeStyle='rgba(120,100,76,.55)';c.lineWidth=3;c.strokeRect(0,0,W,H);c.beginPath();c.moveTo(W/2,0);c.lineTo(W/2,H);c.moveTo(0,H/2);c.lineTo(W,H/2);c.stroke();
  for(let k=0;k<3;k++){const x=r()*W,y=r()*H,g=c.createRadialGradient(x,y,2,x,y,30);g.addColorStop(0,'rgba(110,90,60,.16)');g.addColorStop(1,'rgba(110,90,60,0)');c.fillStyle=g;c.fillRect(0,0,W,H);}});
const ptTex=ctex(256,256,(c,W,H)=>{c.fillStyle='#efece3';c.fillRect(0,0,W,H);c.strokeStyle='#4d4d58';c.lineWidth=12;for(let k=-1;k<9;k++){c.beginPath();for(let x=0;x<=W;x+=4){const y=k*32+9*Math.sin(x/W*Math.PI*4);if(x===0)c.moveTo(x,y);else c.lineTo(x,y);}c.stroke();}
  c.strokeStyle='rgba(90,90,96,.35)';c.lineWidth=1;for(let i=0;i<=W;i+=16){c.beginPath();c.moveTo(i,0);c.lineTo(i,H);c.moveTo(0,i);c.lineTo(W,i);c.stroke();}});
const grassTex=ctex(256,256,(c,W,H)=>{c.fillStyle='#86c46b';c.fillRect(0,0,W,H);const r=rnd(11);for(let i=0;i<22;i++){const x=r()*W,y=r()*H,rad=20+r()*40,g=c.createRadialGradient(x,y,2,x,y,rad);g.addColorStop(0,r()<.5?'rgba(190,230,120,.28)':'rgba(40,110,50,.22)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,0,W,H);}
  for(let i=0;i<1400;i++){c.fillStyle=r()<.55?'rgba(255,255,255,.12)':'rgba(30,90,30,.16)';c.fillRect(r()*W,r()*H,2,3+r()*5);}
  for(let i=0;i<26;i++){c.fillStyle=['#fff6c8','#ffe14d','#ffffff','#ffb3c8'][i%4];c.beginPath();c.arc(r()*W,r()*H,1.6+r()*1.3,0,6.3);c.fill();}});
const stuccoTex=ctex(128,128,(c,W,H)=>{c.fillStyle='#fff';c.fillRect(0,0,W,H);const r=rnd(21);for(let i=0;i<900;i++){const a=(.03+r()*.07).toFixed(3);c.fillStyle=`rgba(${r()<.5?'0,0,0':'110,90,60'},${a})`;c.fillRect(r()*W,r()*H,1+r()*3,1+r()*3);}
  const g=c.createLinearGradient(0,H*.7,0,H);g.addColorStop(0,'rgba(80,60,40,0)');g.addColorStop(1,'rgba(80,60,40,.20)');c.fillStyle=g;c.fillRect(0,H*.7,W,H*.3);});
const tileTexR=ctex(128,128,(c,W,H)=>{c.fillStyle='#fff';c.fillRect(0,0,W,H);for(let y=0;y<H;y+=16){c.fillStyle='rgba(0,0,0,.20)';c.fillRect(0,y,W,3);for(let x=((y/16)%2)*16;x<W;x+=32){c.fillStyle='rgba(0,0,0,.12)';c.fillRect(x,y,2,16);}}
  const r=rnd(33);for(let i=0;i<200;i++){c.fillStyle='rgba(60,40,20,.10)';c.fillRect(r()*W,r()*H,2,2);}});
const rep=(t,a,b)=>{const q=t.clone();q.wrapS=q.wrapT=THREE.RepeatWrapping;q.repeat.set(a,b);q.needsUpdate=true;return q;};
const WMC=new Map();
const wallMat=c=>{let m=WMC.get('w'+c);if(!m){m=new THREE.MeshLambertMaterial({color:c,map:rep(stuccoTex,3,1.2)});WMC.set('w'+c,m);}return m;};
const roofMat=c=>{let m=WMC.get('r'+c);if(!m){m=new THREE.MeshLambertMaterial({color:c,map:rep(tileTexR,4,3)});WMC.set('r'+c,m);}return m;};
const mAsph=(a,b)=>new THREE.MeshLambertMaterial({map:rep(asphTex,a,b)}),mSw=(a,b)=>new THREE.MeshLambertMaterial({map:rep(swTex,a,b)});
const dashTex=(col)=>ctex(64,16,(c,W,H)=>{c.fillStyle=col;c.fillRect(6,4,34,8);});
function facadeTex(seed,wall,floors,cols,opt){opt=opt||{};return ctex(256,Math.max(128,floors*86),(c,W,H)=>{c.fillStyle=wall;c.fillRect(0,0,W,H);const r=rnd(seed),fh=H/floors;
  for(let f=0;f<floors;f++){c.fillStyle='rgba(0,0,0,.08)';c.fillRect(0,f*fh,W,4);for(let k=0;k<cols;k++){const ww=W/cols,wx=k*ww+ww*.2,wy=f*fh+fh*.2,w2=ww*.6,h2=fh*.55;
      if(f===floors-1&&opt.shop){continue;}
      c.fillStyle='#35495e';rr(c,wx,wy,w2,h2,5);c.fill();c.fillStyle=r()<.34?'#ffd88a':'#7fb4d8';rr(c,wx+3,wy+3,w2-6,h2-6,4);c.fill();c.fillStyle='rgba(255,255,255,.35)';c.fillRect(wx+6,wy+5,w2*.3,h2-12);
      c.fillStyle='#d8dde4';c.fillRect(wx-3,wy+h2,w2+6,5);}}
  if(opt.shop){const f=floors-1,y0=f*fh;c.fillStyle='rgba(0,0,0,.1)';c.fillRect(0,y0,W,fh);c.fillStyle=opt.awn||'#e5533d';for(let i=0;i<8;i++){c.fillStyle=i%2?'#ffffff':(opt.awn||'#e5533d');c.fillRect(i*W/8,y0+fh*.06,W/8,fh*.22);}
    c.fillStyle='#bfe6f5';rr(c,W*.08,y0+fh*.34,W*.5,fh*.56,6);c.fill();c.fillStyle='#8a5a30';rr(c,W*.66,y0+fh*.3,W*.2,fh*.7,5);c.fill();c.fillStyle='#ffe14d';c.beginPath();c.arc(W*.82,y0+fh*.66,4,0,6.3);c.fill();
    c.fillStyle='#14101a';c.font='700 24px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.fillText(opt.sign||'LOJA',W*.5,y0+fh*.30+2);}
  c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=6;c.strokeRect(0,0,W,H);});}
const faceMat=t=>new THREE.MeshLambertMaterial({map:t});
/* --- materiais compartilhados que mudam com o anoitecer --- */
const lampMat=new THREE.MeshBasicMaterial({color:0xcfd4dc}),winMat=new THREE.MeshLambertMaterial({color:0x7fb4d8,emissive:0x000000});
/* --- árvore / poste / carro / casa --- */
const GREENS=[0x3f9a4a,0x56b85a,0x2f8a4a,0x6cc06a];
function tree(x,z,sc,o){o=o||{};sc=sc||1;const h=2.3*sc;cy(.11*sc,.15*sc,h,0x7a5334,x,h/2,z,7);const fc=o.fc||GREENS;
  const a=sp(1.35*sc,fc[0],x,h+.9*sc,z,1,.95,1,{w:11,h:8,ink:.04}),b=sp(1.0*sc,fc[1],x+.55*sc,h+1.35*sc,z-.25*sc,1,.9,1,{w:10,h:7}),c=sp(.9*sc,fc[2],x-.55*sc,h+.75*sc,z+.4*sc,1,.9,1,{w:10,h:7});
  cy(.5*sc,.5*sc,.03,0x6a5a48,x,.02,z,10,{nc:true});return [a,b,c];}
function lampPost(x,z,dir,tz){cy(.07,.09,6.2,0x6b7280,x,3.1,z,8);
  if(tz){bx(.1,.08,.9,0x6b7280,x,6.18,z+tz*.42);const hd=new THREE.Mesh(new THREE.BoxGeometry(.28,.14,.55),lampMat);hd.position.set(x,6.1,z+tz*.85);G.add(hd);CITY.lamps.push([x,6.0,z+tz*.85]);return;}
  bx(.9,.08,.1,0x6b7280,x+dir*.42,6.18,z);const hd=new THREE.Mesh(new THREE.BoxGeometry(.55,.14,.28),lampMat);hd.position.set(x+dir*.85,6.1,z);hd.userData.keep=false;G.add(hd);
  CITY.lamps.push([x+dir*.85,6.0,z]);}
function bench(x,z,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;const m=LMc(0x8a5a30),k=LMc(0x3a3f4a);const a=(w,h,d,c,xx,yy,zz)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),c);q.position.set(xx,yy,zz);q.castShadow=true;g.add(q);};
  a(1.6,.06,.4,m,0,.45,0);a(1.6,.4,.05,m,0,.7,-.2);a(.06,.45,.4,k,-.7,.22,0);a(.06,.45,.4,k,.7,.22,0);G.add(g);}
function bin(x,z,col,ry){const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;const m=LMc(col||0x2f8f4a);const b=new THREE.Mesh(new THREE.BoxGeometry(.56,.95,.62),m);b.position.y=.5;b.castShadow=true;g.add(b);const l=new THREE.Mesh(new THREE.BoxGeometry(.6,.07,.66),LMc(0x1f6f38));l.position.set(0,1.0,0);g.add(l);
  for(const s of[-1,1]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.06,8),LMc(0x1a1a1a));w.rotation.z=Math.PI/2;w.position.set(s*.3,.09,-.2);g.add(w);}G.add(g);}
function mkCarMesh(col,o){o=o||{};const ty=o.type||'sedan',g=new THREE.Group(),m=LMc(col),dk=LMc(0x20242c),gl=new THREE.MeshLambertMaterial({color:0x6fa9d6,emissive:0x10202c});
  const D={sedan:[4.3,.62,.5,.52],hatch:[3.8,.64,.52,.62],suv:[4.6,.8,.55,.62],van:[4.9,1.3,0,0],bus:[10.6,2.55,0,0]}[ty];
  const L=D[0],Wd=ty==='bus'?2.5:1.78,bh=D[1],by=.32+bh/2;
  const add=(geo,mat,x,y,z)=>{const q=new THREE.Mesh(geo,mat);q.position.set(x,y,z);q.castShadow=true;g.add(q);return q;};
  const body=add(roundBox(L,bh,Wd,ty==='bus'?.12:.2,6),m,0,by,0);ink(body,.022);
  if(ty==='sedan'||ty==='hatch'||ty==='suv'){const cx=ty==='hatch'?-.25:-.1,cy0=.32+bh+D[2]/2-.06;const cab=add(roundBox(L*D[3],D[2],Wd*.9,.16,6),m,cx,cy0,0);ink(cab,.02);
    add(roundBox(L*D[3]*.94,D[2]*.8,Wd*.93,.12,4),gl,cx,cy0+.02,0);add(new THREE.BoxGeometry(.06,D[2]*.9,Wd*.94),m,cx,cy0+.02,0);}
  else if(ty==='van'){add(roundBox(L*.9,.5,Wd*1.01,.08,4),gl,0,.32+bh*.74,0);add(new THREE.BoxGeometry(.06,.52,Wd*1.02),m,-.2,.32+bh*.74,0);}
  else{add(new THREE.BoxGeometry(L*.94,.82,Wd*1.01),gl,0,.32+bh*.62,0);for(let k=-4;k<=4;k++)add(new THREE.BoxGeometry(.08,.84,Wd*1.02),m,k*1.15,.32+bh*.62,0);add(new THREE.BoxGeometry(.06,.95,Wd*.92),gl,L/2+.01,.32+bh*.62,0);add(new THREE.BoxGeometry(L*.995,.22,Wd*1.02),LMc(0xffffff),0,.32+bh*.3,0);add(new THREE.BoxGeometry(.05,.24,1.4),new THREE.MeshBasicMaterial({color:0xffb020}),L/2+.03,.32+bh*.92,0);}
  const wx=ty==='bus'?[L*.33,-L*.3]:[L*.32,-L*.32];
  for(const x of wx)for(const sz of[-1,1]){const w=add(new THREE.CylinderGeometry(.33,.33,.26,12),dk,x,.33,sz*(Wd/2-.06));w.rotation.x=Math.PI/2;add(new THREE.CylinderGeometry(.16,.16,.28,8),LMc(0xb8bdc6),x,.33,sz*(Wd/2-.06)).rotation.x=Math.PI/2;}
  const hh=ty==='bus'?.9:.55;add(new THREE.BoxGeometry(.08,.14,Wd*.8),new THREE.MeshBasicMaterial({color:0xfff2c0}),L/2,hh*.62+.14,0);add(new THREE.BoxGeometry(.08,.12,Wd*.8),new THREE.MeshBasicMaterial({color:0xc42222}),-L/2,hh*.62+.14,0);
  add(new THREE.BoxGeometry(.12,.1,Wd*.9),dk,L/2+.02,.26,0);add(new THREE.BoxGeometry(.12,.1,Wd*.9),dk,-L/2-.02,.26,0);g.userData.len=L;return g;}
function parkedCar(x,z,face,col,ty){const g=mkCarMesh(col,{type:ty||'sedan'});g.position.set(x,0,z);g.rotation.y=face==='W'?Math.PI:0;G.add(g);(CITY.parked=CITY.parked||[]).push({x,z,len:g.userData.len});}
/* --- casa --- */
function house(x0,z0,s,o){o=Object.assign({w:9,wall:0xf4e2b8,body:0xfff1d6,gate:0x2f6fd6,roof:0xc7623a,num:100,bin:false,tree:false,gateKind:'slat',hasPeel:false,pillar:null,flowers:false},o);
  const P=(dx,dz)=>[x0+dx,z0-s*dz];const Wd=o.w,wallM=wallMat(o.wall),pil=LMc(o.pillar||shadeHex(o.wall,-.12)),cap=LMc(0xe9e2d4);
  const wall=(a,b,h)=>{const [px,pz]=P((a+b)/2,.11);bx(b-a,h,.22,wallM,px,h/2,pz);const [qx,qz]=P((a+b)/2,.11);bx(b-a,.12,.3,cap,qx,h+.06,qz);bx(b-a,.14,.23,pil,qx,.6,qz+0.001);};
  wall(-Wd/2,-1.55,1.9);wall(1.55,Wd/2,1.9);
  for(const sx of[-1,1]){const [px,pz]=P(sx*1.5,.11);bx(.34,2.2,.34,pil,px,1.1,pz);bx(.42,.1,.42,cap,px,2.25,pz);}
  // portão
  const gm=LMc(o.gate);const [gx,gz]=P(0,.12);bx(3.05,.1,.12,gm,gx,1.82,gz);bx(3.05,.1,.12,gm,gx,.18,gz);bx(.1,1.7,.12,gm,gx-1.5,1,gz);bx(.1,1.7,.12,gm,gx+1.5,1,gz);bx(2.95,.08,.1,gm,gx,1.0,gz);
  for(let i=0;i<9;i++)bx(.07,1.55,.07,gm,gx-1.28+i*.32,1.0,gz+(s>0?.02:-.02));
  bx(.12,.3,.08,0x1a1a22,gx+1.12,1.0,gz+(s>0?.06:-.06));
  if(o.hasPeel){const wm=LMc(0xf6f3ec),bl=LMc(0x2f6fd6);const f=s>0?.07:-.07;
    bx(2.72,1.58,.04,wm,gx,1.0,gz+f);                                                                  // tinta branca por cima
    for(const [dx,dy,w,h] of [[-1.3,.28,.2,.34],[-.9,1.78,.5,.12],[1.25,.4,.3,.5],[.2,.24,.5,.14],[1.3,1.62,.22,.3],[-1.0,1.0,.08,.6]])bx(w,h,.045,bl,gx+dx,dy,gz+f+(s>0?.003:-.003));  // lascas: azul aparece por baixo
    const bm=LMc(0xf6f3ec);for(let i=0;i<9;i++)bx(.07,1.5,.05,bm,gx-1.28+i*.32,1.0,gz+f*1.6);}
  // número + caixa de correio + interfone
  const [nx,nz]=P(-1.5,-.08);const nt=new THREE.MeshLambertMaterial({map:ctex(64,48,(c,W,H)=>{c.fillStyle='#fff';c.fillRect(0,0,W,H);c.fillStyle='#14101a';c.font='700 34px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(String(o.num),W/2,H/2+2);c.strokeStyle='#14101a';c.lineWidth=3;c.strokeRect(1,1,W-2,H-2);})});
  pl(.3,.22,nt,nx,1.55,nz+(s>0?.04:-.04),0,s>0?0:Math.PI,0);bx(.22,.2,.12,0xd6402c,P(-1.5,-.1)[0],1.2,nz+(s>0?.05:-.05));
  // corpo da casa + telhado + janelas
  const [cx,cz]=P(0,4.2);bx(Wd-1.4,3.4,5.0,wallMat(o.body),cx,1.7,cz);(CITY.solids=CITY.solids||[]).push([x0-Wd/2+.7,x0+Wd/2-.7,Math.min(z0-s*1.7,z0-s*6.7),Math.max(z0-s*1.7,z0-s*6.7)]);
  const roof=new THREE.Mesh(new THREE.ConeGeometry((Wd-1.4)*.78,1.5,4),roofMat(o.roof));roof.rotation.y=Math.PI/4;roof.scale.set(1,1,.78);roof.position.set(cx,4.15,cz);roof.castShadow=true;G.add(roof);
  const wz=P(0,1.68)[1];for(const sx of[-1,1]){const [wx2]=P(sx*2.3,0);const w=new THREE.Mesh(new THREE.PlaneGeometry(1.1,1.0),winMat);w.position.set(wx2,2.2,wz+(s>0?.02:-.02));if(s<0)w.rotation.y=Math.PI;G.add(w);bx(1.3,.12,.18,0xffffff,wx2,1.6,wz+(s>0?.06:-.06));bx(.14,1.1,.1,shadeHex(o.body,-.3),wx2-.62,2.2,wz+(s>0?.05:-.05));bx(.14,1.1,.1,shadeHex(o.body,-.3),wx2+.62,2.2,wz+(s>0?.05:-.05));}
  const [dx3,dz3]=P(0,1.7);bx(1.0,2.0,.1,0x7a4a2a,dx3,1.0,dz3+(s>0?.04:-.04));
  if(o.bin)bin(P(2.3,-.5)[0],P(2.3,-.5)[1],o.binCol||0x2f8f4a,s>0?0:Math.PI);
  if(o.tree)tree(P(-2.9,-1.1)[0],P(-2.9,-1.1)[1],o.treeSc||1.15,{fc:o.fc});
  if(o.flowers){for(let i=0;i<5;i++)sp(.18,[0xff6f91,0xffd23f,0xffffff][i%3],P(-3.5+i*.35,.7)[0],.45,P(0,.7)[1],1,1,1);}
}
function shadeHex(c,f){const r=(c>>16)&255,g=(c>>8)&255,b=c&255,t=f<0?0:255,p=Math.abs(f);return (Math.round((t-r)*p+r)<<16)|(Math.round((t-g)*p+g)<<8)|Math.round((t-b)*p+b);}
/* --- paleta das casas --- */
const WALLS=[0xf4e2b8,0xf7c9c0,0xcdeccf,0xfbe9a0,0xd9ccf2,0xbfe3f2,0xffd6a8,0xe8e0d0];
const ROOFS=[0xc7623a,0xb5503a,0x9a4a3a,0xd9743c];
/* ===================== O CENÁRIO ===================== */
mkSet('cidade',{sky:true,skyc:[0x4f8fe0,0x9ccbf2,0xffd2a0],bg:undefined,fog:[0xf6d9b8,70,210],hemi:[0xdcecff,0xe4b98a,.62],sunC:0xffd69a,sunI:1.0,rim:[0xbfdcff,.25],fill:[0xffe6c8,.28],sunOff:[-15,8.5,12],part:{c:0xfff0c0,s:.06,kind:'dust'},groundY:(x,z)=>CITY.gy(x,z),
 build(g){
  G=g;
  const AV=0,R1=-40,R2=-80,XS=[-60,0,60],XW=[8,10,8],ZR=[R2,R1,AV],ZW=[8,8,16];
  // ---- chão (gramado) e quarteirões ----
  GRASSM=new THREE.MeshLambertMaterial({map:rep(grassTex,140,140)});flat(700,700,GRASSM,0,-.05,0,70);
  // ---- asfalto: segmentos entre cruzamentos (sem sobreposição) ----
  const asph=(x0,x1,z0,z1)=>{if(x1-x0<.1||z1-z0<.1)return;flat(x1-x0,z1-z0,mAsph((x1-x0)/4,(z1-z0)/4),(x0+x1)/2,.004,(z0+z1)/2);};
  const XE=[-150,150],ZE=[-130,130];
  // faixas E-W (entre as ruas transversais)
  const xb=[XE[0]];XS.forEach((x,i)=>{xb.push(x-XW[i]/2,x+XW[i]/2);});xb.push(XE[1]);
  const zb=[ZE[0]];ZR.forEach((z,i)=>{zb.push(z-ZW[i]/2,z+ZW[i]/2);});zb.push(ZE[1]);
  for(let i=0;i<ZR.length;i++){const z0=ZR[i]-ZW[i]/2,z1=ZR[i]+ZW[i]/2;for(let k=0;k<=XS.length;k++)asph(xb[2*k],xb[2*k+1],z0,z1);}
  for(let k=0;k<XS.length;k++){const x0=XS[k]-XW[k]/2,x1=XS[k]+XW[k]/2;for(let i=0;i<=ZR.length;i++)asph(x0,x1,zb[2*i],zb[2*i+1]);}
  for(let k=0;k<XS.length;k++)for(let i=0;i<ZR.length;i++)asph(XS[k]-XW[k]/2,XS[k]+XW[k]/2,ZR[i]-ZW[i]/2,ZR[i]+ZW[i]/2);   // cruzamentos
  // ---- calçadas (topo .12) com vãos nas transversais; baia de moto na pizzaria ----
  const sw=(x0,x1,z0,z1,pt)=>{if(x1-x0<.1||z1-z0<.1)return;CITY.sw.push([x0,x1,z0,z1]);const m=new THREE.Mesh(new THREE.BoxGeometry(x1-x0,.12,z1-z0),new THREE.MeshLambertMaterial({map:rep(pt?ptTex:swTex,(x1-x0)/(pt?2.4:1.6),(z1-z0)/(pt?2.4:1.6))}));m.position.set((x0+x1)/2,.06,(z0+z1)/2);m.castShadow=false;m.receiveShadow=true;G.add(m);};
  const gaps=XS.map((x,i)=>[x-XW[i]/2,x+XW[i]/2]);
  const segsX=[];let cur=XE[0];gaps.forEach(gp=>{segsX.push([cur,gp[0]]);cur=gp[1];});segsX.push([cur,XE[1]]);
  const swW={0:3.5,[-40]:2.5,[-80]:2.5};
  const BAYX=10.6;
  for(let i=0;i<ZR.length;i++){const hw=ZW[i]/2,w=swW[ZR[i]],av=ZR[i]===0;for(const [a,b] of segsX){
    const an=(av&&a===5)?BAYX:a;                                  // a calçada norte da avenida começa depois da baia
    sw(an,b,ZR[i]-hw-w,ZR[i]-hw,av);sw(a,b,ZR[i]+hw,ZR[i]+hw+w,av);}}
  asph(5,BAYX,-11.5,-8);                                           // baia (asfalto) em frente à pizzaria
  // calçadas ao longo das ruas N-S
  {const bands=ZR.map((z,i)=>[z-ZW[i]/2-swW[z],z+ZW[i]/2+swW[z]]);const zs=[];let cz=ZE[0];bands.forEach(bd=>{zs.push([cz,bd[0]]);cz=bd[1];});zs.push([cz,ZE[1]]);
   for(let k=0;k<XS.length;k++){const h2=XW[k]/2;for(const [a,b] of zs){if(b-a<3)continue;sw(XS[k]-h2-1.5,XS[k]-h2,a,b);sw(XS[k]+h2,XS[k]+h2+1.5,a,b);}}}
  // ---- canteiro central da avenida ----
  const med=[];let c2=XE[0];gaps.forEach(gp=>{med.push([c2,gp[0]]);c2=gp[1];});med.push([c2,XE[1]]);
  for(const [a,b] of med){bx(b-a,.16,1.7,0xcfc8b8,(a+b)/2,.08,0,0,{nc:true});bx(b-a,.04,1.3,0x6fb85a,(a+b)/2,.17,0,0,{nc:true});
    for(let x=a+3;x<b-2;x+=7)sp(.38,GREENS[Math.floor(Math.abs(x))%4],x,.52,0,1.2,.9,1,{w:9,h:6});for(let x=a+9;x<b-4;x+=28)tree(x,0,.78);}
  // ---- marcações ----
  const dashMat=new THREE.MeshBasicMaterial({map:dashTex('#ffffff'),transparent:true,alphaTest:.5}),dashY=new THREE.MeshBasicMaterial({map:dashTex('#ffd23f'),transparent:true,alphaTest:.5});
  const lineE=(x0,x1,z,mat,k)=>{if(x1-x0<1)return;const mm=mat.clone();mm.map=rep(mat.map,(x1-x0)/4,1);mm.map.needsUpdate=true;const q=flat(x1-x0,.16,mm,(x0+x1)/2,.009,z);};
  for(const [a,b] of med){lineE(a,b,4.45,dashMat);lineE(a,b,-4.45,dashMat);}
  const rsegs=[];c2=XE[0];gaps.forEach(gp=>{rsegs.push([c2,gp[0]]);c2=gp[1];});rsegs.push([c2,XE[1]]);
  for(const z of[R1,R2])for(const [a,b] of rsegs)lineE(a,b,z,dashY);
  // faixas de pedestre + linhas de retenção
  const zeb=(cx,cz,alongZ,len,span)=>{for(let k=-span;k<=span;k+=.95){if(alongZ)bx(.46,.02,len,0xf4f4f0,cx+k,.013,cz,0,{nc:true});else bx(len,.02,.46,0xf4f4f0,cx,.013,cz+k,0,{nc:true});}};
  for(let k=0;k<XS.length;k++){const x=XS[k],hw=XW[k]/2;
    zeb(x,-9.6,true,2.2,hw-.6);zeb(x,9.6,true,2.2,hw-.6);zeb(x-hw-1.6,0,false,2.2,6.9);zeb(x+hw+1.6,0,false,2.2,6.9);
    bx(hw-.3,.02,.4,0xf4f4f0,x-hw/2,.013,-11.6,0,{nc:true});bx(hw-.3,.02,.4,0xf4f4f0,x+hw/2,.013,11.6,0,{nc:true});
    bx(.4,.02,7.2,0xf4f4f0,x-hw-3.6,.013,3.8,0,{nc:true});bx(.4,.02,7.2,0xf4f4f0,x+hw+3.6,.013,-3.8,0,{nc:true});}
  // ---- lombadas: faixa amarela/preta que cruza a rua; CITY.bumps alimenta a física da moto (CITY.gy) ----
  const bt=new THREE.MeshLambertMaterial({map:ctex(256,64,(c,W,H)=>{c.fillStyle='#ffd23f';c.fillRect(0,0,W,H);c.fillStyle='#1a1a1a';for(let i=-2;i<10;i++){c.beginPath();c.moveTo(i*40,0);c.lineTo(i*40+22,0);c.lineTo(i*40-8+22,H);c.lineTo(i*40-8,H);c.fill();}},[1,1])});
  bt.map.wrapS=bt.map.wrapT=THREE.RepeatWrapping;
  const LOMB=new THREE.MeshBasicMaterial({map:ctex(128,128,(c,W,H)=>{c.fillStyle='#ffd23f';c.beginPath();c.moveTo(64,3);c.lineTo(125,64);c.lineTo(64,125);c.lineTo(3,64);c.closePath();c.fill();c.lineWidth=7;c.strokeStyle='#14101a';c.stroke();
    c.fillStyle='#14101a';c.beginPath();c.moveTo(24,78);c.quadraticCurveTo(64,26,104,78);c.closePath();c.fill();c.fillRect(20,78,88,7);}),transparent:true,alphaTest:.4}),LOMBB=new THREE.MeshLambertMaterial({color:0x8a8f99,side:THREE.FrontSide});
  // ax:'x' = rua leste-oeste (a lombada cruza em z, posição em x=c); ax:'z' = rua norte-sul (cruza em x, posição em z=c)
  const mkBump=(ax,c,mid,hw)=>{const nx=22,nz=14,P=[],U=[],I=[];
    for(let j=0;j<=nz;j++){const u=-.55+1.1*j/nz,h=.16*(.5+.5*Math.cos(Math.PI*u/.55));for(let i=0;i<=nx;i++){const v=-hw+2*hw*i/nx;
      if(ax==='z')P.push(v,h+.002,u);else P.push(u,h+.002,v);U.push(i/nx*(hw/1.2),j/nz);}}
    for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+1,cc=a+nx+1,d=cc+1;I.push(a,cc,b,b,cc,d);}
    const gg=new THREE.BufferGeometry();gg.setAttribute('position',new THREE.Float32BufferAttribute(P,3));gg.setAttribute('uv',new THREE.Float32BufferAttribute(U,2));gg.setIndex(I);gg.computeVertexNormals();
    const hump=new THREE.Mesh(gg,bt);if(ax==='z')hump.position.set(mid,0,c);else hump.position.set(c,0,mid);hump.castShadow=true;hump.receiveShadow=true;G.add(hump);
    CITY.bumps.push({ax,c,mid,hw,h:.16,hd:.55});
    // placas de "lombada" (losango amarelo), uma por sentido, no lado direito de cada mão
    const sgn=(px,pz,ry)=>{cy(.04,.04,2.3,0x6b7280,px,1.15,pz,6);const q=new THREE.Mesh(new THREE.PlaneGeometry(.95,.95),LOMB);q.position.set(px,2.5,pz);q.rotation.y=ry;G.add(q);
      const q2=new THREE.Mesh(new THREE.PlaneGeometry(.95,.95),LOMBB);q2.position.set(px-Math.sin(ry)*.03,2.5,pz-Math.cos(ry)*.03);q2.rotation.y=ry+Math.PI;G.add(q2);};
    if(ax==='z'){sgn(mid+hw+.5,c+3.2,0);sgn(mid-hw-.5,c-3.2,Math.PI);}else{sgn(c-3.2,mid+hw+.5,-Math.PI/2);sgn(c+3.2,mid-hw-.5,Math.PI/2);}};
  mkBump('z',-22,0,4.6);mkBump('z',-62,0,4.6);               // Rua do Sinal (entre as ruas)
  mkBump('x',-30,R1,3.7);mkBump('x',18,R1,3.7);              // R1 (Acácias)
  mkBump('x',12,R2,3.7);mkBump('x',46,R2,3.7);               // R2 (Ipês)
  mkBump('z',-60,60,3.7);                                    // travessa x=60
  // ---- semáforos (cruzamento Av × Rua do Sinal) ----
  const lampM=(col)=>new THREE.MeshBasicMaterial({color:col});
  function signal(x,z,fx,fz,tag,armDir){cy(.07,.09,3.3,0x4a4f5a,x,1.65,z,8);const hx=x+armDir*1.4;bx(1.5,.07,.07,0x4a4f5a,x+armDir*.75,3.25,z);bx(.38,1.0,.28,0x15171c,hx,3.0,z);
    const off=[0x4a1010,0x4a3d08,0x0c3a1a],on=[0xff2a2a,0xffd22a,0x2aff6a];const ms=[];for(let i=0;i<3;i++){const m=new THREE.Mesh(new THREE.SphereGeometry(.11,10,8),lampM(off[i]));m.position.set(hx+fx*.15,3.3-i*.3,z+fz*.15);m.userData.keep=true;G.add(m);ms.push({m,on:on[i],off:off[i]});}
    CITY.tlm[tag]=(CITY.tlm[tag]||[]).concat([ms]);}
  signal(-5.7,-9.3,0,-1,'rs',1);signal(5.7,9.3,0,1,'rs',-1);signal(-9.3,5.4,-1,0,'av',1);signal(9.3,-5.4,1,0,'av',-1);
  // ---- postes + árvores nas calçadas + lixeiras ----
  for(const [a,b] of segsX){for(let x=Math.ceil((a+6)/18)*18+3;x<b-4;x+=18){lampPost(x,8.9,0,-1);lampPost(x+9,-8.9,0,1);}
    for(let x=Math.ceil((a+8)/14)*14+1;x<b-5;x+=14){tree(x,10.1,.95);tree(x+7,-10.1,.95);}}
  for(const [a,b] of segsX){for(let x=Math.ceil((a+7)/20)*20+5;x<b-6;x+=20){lampPost(x,R1+4.5,0,-1);lampPost(x+10,R2+4.5,0,-1);}}
  // placas de rua
  const sign=(txt,x,z,ry)=>{cy(.04,.04,2.5,0x6b7280,x,1.25,z,6);const m=new THREE.Mesh(new THREE.PlaneGeometry(1.5,.34),new THREE.MeshBasicMaterial({map:ctex(256,58,(c,W,H)=>{c.fillStyle='#1f7a4a';rr(c,0,0,W,H,10);c.fill();c.strokeStyle='#fff';c.lineWidth=4;rr(c,4,4,W-8,H-8,8);c.stroke();c.fillStyle='#fff';c.font='700 30px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(txt,W/2,H/2+2);}),side:THREE.DoubleSide}));m.position.set(x,2.45,z);m.rotation.y=ry||0;G.add(m);const m2=m.clone();m2.position.set(x-Math.sin(ry||0)*.01,2.45,z-Math.cos(ry||0)*.01);m2.rotation.y=(ry||0)+Math.PI;G.add(m2);m.material=m.material.clone();m.material.side=THREE.FrontSide;m2.material=m.material;};
  sign('AV. CENTRAL',-6.4,-10.9,0);sign('R. DO SINAL',6.4,-10.9,Math.PI/2);sign('R. DAS ACÁCIAS',-6.4,R1+4.7,0);sign('R. DOS IPÊS',-6.4,R2+4.7,0);sign('R. DAS ACÁCIAS',6.4,R1-4.7,0);
  // ---- fileira de lojas/prédios na Av. (norte e sul) ----
  const BLD=[[0xf7c9c0,'PADARIA','#e5533d'],[0xcdeccf,'FARMÁCIA','#2f8f5b'],[0xfbe9a0,'MERCADO','#3d7fd6'],[0xd9ccf2,'LANCHES','#e5533d'],[0xbfe3f2,'LAVANDERIA','#2fa6a0'],[0xffd6a8,'AÇOUGUE','#d6402c']];
  let seed=3;const rb=rnd(seed);
  const row=(a,b,zf,dir,skipA,skipB)=>{let x=a+1.8;b-=1.8;let i=0;while(x<b-9){const w=9+Math.floor(rb()*4),fl=2+Math.floor(rb()*4);if(skipA!==undefined&&x+w>skipA&&x<skipB){x=skipB+1;continue;}
      const B=BLD[(i++)%BLD.length],h=fl*3.1+(fl>3?0:.4),dep=11,hex='#'+B[0].toString(16).padStart(6,'0');
      bx(w-.4,h,dep,wallMat(B[0]),x+w/2,h/2,zf+dir*dep/2);(CITY.solids=CITY.solids||[]).push([x+.2,x+w-.2,Math.min(zf,zf+dir*dep),Math.max(zf,zf+dir*dep)]);
      const m=new THREE.Mesh(new THREE.PlaneGeometry(w-.4,h),faceMat(facadeTex(Math.floor(rb()*1e4),hex,fl,Math.max(2,Math.round(w/3.4)),{shop:true,awn:B[2],sign:B[1]})));m.position.set(x+w/2,h/2,zf+dir*.02);m.rotation.y=dir<0?0:Math.PI;m.receiveShadow=true;G.add(m);
      const sm=faceMat(facadeTex(Math.floor(rb()*1e4),hex,fl,3,{}));
      for(const sx of[-1,1]){const q=new THREE.Mesh(new THREE.PlaneGeometry(dep,h),sm);q.position.set(x+w/2+sx*((w-.4)/2+.02),h/2,zf+dir*dep/2);q.rotation.y=sx>0?Math.PI/2:-Math.PI/2;q.receiveShadow=true;G.add(q);}
      bx(w-.2,.35,.5,shadeHex(B[0],-.25),x+w/2,h+.18,zf+dir*.25);x+=w;}};
  for(const [a,b] of segsX){row(a,b,-11.5,-1,6,22);row(a,b,11.5,1);}
  // ---- PIZZARIA (norte da Av., x 8..22) ----
  {const px=14.25,pz=-11.5,w=15.5,h=4.6,dep=11;bx(w,h,dep,0xffd9a0,px,h/2,pz-dep/2);(CITY.solids=CITY.solids||[]).push([px-w/2,px+w/2,pz-dep,pz]);
   pl(w,h,faceMat(ctex(512,170,(c,W,H)=>{c.fillStyle='#ffe3b0';c.fillRect(0,0,W,H);c.fillStyle='#c0392b';c.fillRect(0,0,W,22);for(let i=0;i<16;i++){c.fillStyle=i%2?'#fff':'#c0392b';c.fillRect(i*W/16,22,W/16,34);}
     c.fillStyle='#fff6dc';rr(c,24,70,230,90,8);c.fill();drawPizzaWin(c,24,70,230,90,60);c.fillStyle='#8a5a30';rr(c,420,66,72,104,6);c.fill();c.fillStyle='#bfe6f5';rr(c,300,84,96,60,6);c.fill();c.fillStyle='#ffd23f';c.beginPath();c.arc(476,120,5,0,6.3);c.fill();
     c.fillStyle='#8a5a30';c.fillRect(296,142,104,10);})),px,h/2,pz+.03,0,0,0);
   bx(w+.4,.5,.9,0xc0392b,px,h+.25,pz+.1);
   {const q=new THREE.Mesh(new THREE.PlaneGeometry(dep,h),faceMat(facadeTex(41,'#ffd9a0',1,3,{})));q.position.set(px-w/2-.02,h/2,pz-dep/2);q.rotation.y=-Math.PI/2;q.receiveShadow=true;G.add(q);}
   const sg=new THREE.Mesh(new THREE.PlaneGeometry(8,1.2),new THREE.MeshBasicMaterial({map:ctex(512,77,(c,W,H)=>{c.fillStyle='#fff3c8';rr(c,0,0,W,H,16);c.fill();c.strokeStyle='#14101a';c.lineWidth=6;rr(c,3,3,W-6,H-6,14);c.stroke();c.fillStyle='#c0392b';c.font='700 36px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('PIZZARIA FORNO DA VILA',W/2,H/2+3);}),side:THREE.DoubleSide}));sg.position.set(px,h+1.25,pz+.3);G.add(sg);
   // balcão de retirada
   bx(3.4,1.0,.8,0x8a5a30,12.2,.5,pz+.45);bx(3.6,.08,1.0,0xe9d6b0,12.2,1.04,pz+.5);bx(3.4,.4,.06,0xc0392b,12.2,1.2,pz+.0);
   // mesas na calçada
   for(const tx of[17.4,20.2]){cy(.5,.5,.05,0xf4f4f0,tx,.85,-9.4,14);cy(.05,.05,.85,0x4a4f5a,tx,.42,-9.4,6);for(const sx of[-1,1])cy(.22,.22,.04,0xc0392b,tx+sx*.75,.5,-9.4,10);}
   // vasos e luzinhas
   for(let i=0;i<12;i++){const q=new THREE.Mesh(new THREE.SphereGeometry(.07,6,5),new THREE.MeshBasicMaterial({color:[0xffe14d,0xff6f91,0x6af0ff][i%3]}));q.position.set(8.8+i*1.15,4.0,pz+.5);G.add(q);}
  }
  // ---- casas: R1 norte (face sul) ----
  const mk=(x,z,s,o)=>house(x,z,s,o);
  const gateX=[];                                                                                // eixo das casas (cada 10 m)
  const Z1N=R1-6.5,Z1S=R1+6.5,Z2N=R2-6.5,Z2S=R2+6.5;                                              // linhas de portão
  const W1=(i)=>WALLS[i%WALLS.length];
  // R1 norte, lado leste (x=10..50) — TODOS portões azuis
  [10,20,30,40,50].forEach((x,i)=>mk(x,Z1N,1,{wall:W1(i+1),body:W1(i+3),gate:0x2f6fd6,roof:ROOFS[i%4],num:110+i*10,bin:i%2===0,binCol:i%2?0x2f8f4a:0x3d6fd6}));
  // R1 norte, lado oeste: Marcão (x=-20, portão verde), Tales (x=-40, portão laranja), vizinhos variados
  [[-10,0xb35fd6,'p'],[-20,0x2fa86a,'m'],[-30,0xd6402c,'v'],[-40,0xff9d2e,'t'],[-50,0x2f6fd6,'n']].forEach(([x,gc,k],i)=>mk(x,Z1N,1,{wall:W1(i+2),body:W1(i),gate:gc,roof:ROOFS[(i+1)%4],num:20+(-x)/10*10,bin:k==='m',tree:k==='v',binCol:0x2f8f4a}));
  // R1 sul (face norte): variadas
  [10,20,30,40,50,-10,-20,-30,-40,-50].forEach((x,i)=>mk(x,Z1S,-1,{wall:W1(i+4),body:W1(i),gate:[0xd6402c,0x2fa86a,0x7a5cd6,0x2f6fd6,0xff9d2e][i%5],roof:ROOFS[i%4],num:200+i*10,bin:i%3===0}));
  // R2 norte (face sul): BRANCOS com parede cinza; a casa da Vânia (x=30) tem árvore na porta + tinta por cima do azul
  [10,20,30,40,50].forEach((x,i)=>{const v=x===30;mk(x,Z2N,1,{wall:i===1?0xe8e0d0:0x9aa0a8,body:W1(i+5),gate:v?0x2f6fd6:0xf6f3ec,hasPeel:v,roof:ROOFS[(i+2)%4],num:v?30:(i%3)*1+10+i*10,pillar:0x7e848c,bin:!v&&i%2===0,tree:v,treeSc:1.5,fc:v?[0x2f9a4a,0x4fb85a,0x2f8a4a,0x6cc06a]:undefined});});
  // R2 norte oeste (x=-10..-50): cinza/branco também (mais "outras casas")
  [-10,-20,-30,-40].forEach((x,i)=>mk(x,Z2N,1,{wall:0x9aa0a8,body:W1(i+2),gate:0xf6f3ec,roof:ROOFS[i%4],num:50+i*10,pillar:0x7e848c,bin:i%2===1}));
  // R2 sul
  [10,20,30,40,50,-10,-20,-30,-40].forEach((x,i)=>mk(x,Z2S,-1,{wall:W1(i+6),body:W1(i+1),gate:[0x7a5cd6,0xd6402c,0x2fa86a][i%3],roof:ROOFS[i%4],num:300+i*10,bin:i%3===1}));
  // oeste/leste distantes (blocos de casas simples)
  for(let x=70;x<=130;x+=10){mk(x,Z1N,1,{wall:W1(x/10),body:W1(x/10+2),gate:0x2f6fd6,roof:ROOFS[(x/10)%4],num:x});mk(x,Z1S,-1,{wall:W1(x/10+3),body:W1(x/10),gate:0xd6402c,roof:ROOFS[(x/10+1)%4],num:x+1});mk(x,Z2N,1,{wall:0x9aa0a8,body:W1(x/10+1),gate:0xf6f3ec,pillar:0x7e848c,roof:ROOFS[(x/10)%4],num:x+2});mk(x,Z2S,-1,{wall:W1(x/10),body:W1(x/10+4),gate:0x2fa86a,roof:ROOFS[(x/10+3)%4],num:x+3});}
  for(let x=-70;x>=-130;x-=10){mk(x,Z1N,1,{wall:W1(-x/10),body:W1(-x/10+2),gate:0x2f6fd6,roof:ROOFS[(-x/10)%4],num:-x});mk(x,Z1S,-1,{wall:W1(-x/10+3),body:W1(-x/10),gate:0xd6402c,roof:ROOFS[(-x/10+1)%4],num:-x+1});mk(x,Z2N,1,{wall:0x9aa0a8,body:W1(-x/10+1),gate:0xf6f3ec,pillar:0x7e848c,roof:ROOFS[(-x/10)%4],num:-x+2});mk(x,Z2S,-1,{wall:W1(-x/10),body:W1(-x/10+4),gate:0x2fa86a,roof:ROOFS[(-x/10+3)%4],num:-x+3});}
  // ---- carros estacionados: encostados no meio-fio, mão certa (norte -> voltados p/ oeste, sul -> p/ leste) ----
  const CC=[0xd6402c,0x3d7fd6,0xf2f2ee,0x2a2f3a,0xffcf2e,0x2fa86a,0x9a5ad6,0xe8e8ec,0xff8a3d,0x2fa6a0];const TYS=['sedan','hatch','suv','sedan','van','hatch'];let pci=0;
  const PC=[[R1-3.1,'W',[-130,-110,-92,-76,-52,-30,-8,14,47,75,96,118]],[R1+3.1,'E',[-124,-100,-80,-48,-34,-14,10,46,56,72,92,112]],[R2-3.1,'W',[-126,-104,-82,-48,-24,-6,12,46,78,100,124]],[R2+3.1,'E',[-120,-96,-74,-50,-36,-12,8,20,36,50,70,94,116]]];
  const keepFree=(x,zz)=>{for(const b of CITY.bumps)if(b.ax==='x'&&Math.abs(zz-b.mid)<5&&Math.abs(x-b.c)<3.4)return false;     // sobre lombada
    if(Math.abs(x)<9.5)return false;if(Math.abs(Math.abs(x)-60)<9.5)return false;return true;};                                  // cruzamentos
  PC.forEach(([zz,fc,xs])=>xs.forEach(x=>{if(keepFree(x,zz))parkedCar(x,zz,fc,CC[pci%CC.length],TYS[(pci*7)%TYS.length]);pci++;}));
  // ponto de ônibus + banco (Av. sul)
  {const bxp=-24,bz=9.6;for(const dx of[-1.5,1.5])cy(.05,.05,2.5,0x4a4f5a,bxp+dx,1.25,bz,6);bx(3.4,.1,1.5,0xe8eef5,bxp,2.55,bz);bx(3.4,1.6,.05,0xbfe6f5,bxp,1.5,bz+.72);bench(bxp,bz+.2,0);
   const bs=new THREE.Mesh(new THREE.PlaneGeometry(.9,.5),new THREE.MeshBasicMaterial({map:ctex(128,72,(c,W,H)=>{c.fillStyle='#2f6fd6';rr(c,0,0,W,H,10);c.fill();c.fillStyle='#fff';c.font='700 40px Fredoka,Arial Black,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('ÔNIBUS',W/2,H/2+2);}),side:THREE.DoubleSide}));bs.position.set(bxp+2.4,2.2,bz);G.add(bs);cy(.04,.04,2.3,0x6b7280,bxp+2.4,1.1,bz,6);}
  // lixeiras coletivas nas esquinas
  [[-6.2,-9.9,0xffd23f],[6.2,9.9,0x3d7fd6],[-6.2,9.9,0x2f8f4a]].forEach(p=>bin(p[0],p[1],p[2],0));
  // ---- detalhes de rua: postes de concreto + fios, bueiros, tampas, remendos, hidrantes ----
  {const WM=LMc(0x15171c),PM=LMc(0xa9a9a2),IM=LMc(0xe8eef5);
   const polesX=[-105,-75,-45,-15,15,45,75,105];
   for(const R of[R1,R2]){const pz=R+6.0,pts=[];
     polesX.forEach((x,i)=>{if(Math.abs(Math.abs(x)-60)<9.5)return;pts.push(x);cy(.12,.15,8.4,PM,x,4.2,pz,8);bx(.12,.12,1.7,0x6b4a2e,x,7.7,pz);bx(.12,.12,1.5,0x6b4a2e,x,7.0,pz);
       for(const dz of[-.75,0,.75])cy(.035,.035,.14,IM,x,7.83,pz+dz,6);for(const dz of[-.65,.65])cy(.035,.035,.14,IM,x,7.13,pz+dz,6);
       if(i%3===1){cy(.24,.24,.62,0x8d949c,x+.38,6.2,pz,10);cy(.05,.05,.08,0x2a2f3a,x+.38,6.56,pz,6);}});
     for(let k=0;k<pts.length-1;k++){const a=pts[k],b=pts[k+1];for(const [dz,yy,sag] of[[-.75,7.78,.55],[0,7.78,.5],[.75,7.78,.55],[-.65,7.08,.75],[.65,7.08,.7]]){
       const cv=new THREE.QuadraticBezierCurve3(new THREE.Vector3(a,yy,pz+dz),new THREE.Vector3((a+b)/2,yy-sag*2,pz+dz),new THREE.Vector3(b,yy,pz+dz));
       const tb=new THREE.Mesh(new THREE.TubeGeometry(cv,Math.max(8,Math.round((b-a)/4)),.014,3,false),WM);tb.castShadow=false;G.add(tb);}}}
   // tampas de bueiro (no meio das faixas) e grades de boca-de-lobo (junto ao meio-fio)
   const mh=(x,z)=>{cy(.52,.52,.012,0x2a2d34,x,.009,z,18,{nc:true});cy(.43,.43,.014,0x4b4f59,x,.011,z,18,{nc:true});bx(.78,.016,.05,0x2a2d34,x,.0135,z,.8,{nc:true});bx(.78,.016,.05,0x2a2d34,x,.0135,z,-.8,{nc:true});};
   [[-42,6.2],[27,-2.7],[-88,-6.2],[64,2.7],[-14,-6.2],[2.7,-30],[-2.7,-58],[2.7,-100],[-12,R1-1.2],[33,R1+1.2],[-28,R2+1.2],[61,R2-1.2],[-70,R1+1.2],[88,R2+1.2]].forEach(q=>mh(q[0],q[1]));
   const grT=ctex(64,32,(c,W,H)=>{c.fillStyle='#262930';c.fillRect(0,0,W,H);c.fillStyle='#4a4e59';for(let i=0;i<9;i++)c.fillRect(4+i*6.6,3,3.2,H-6);c.strokeStyle='#14161a';c.lineWidth=2;c.strokeRect(1,1,W-2,H-2);});
   const grM=new THREE.MeshLambertMaterial({map:grT});
   const gr=(x,z)=>pl(.95,.42,grM,x,.013,z,-Math.PI/2,0,0);
   for(const x of[-92,-66,-38,-12,22,50,76,104]){gr(x,7.62);gr(x+20,-7.62);}
   for(const x of[-96,-52,-18,28,60,100]){gr(x,R1+3.62);gr(x+12,R1-3.62);gr(x-10,R2+3.62);gr(x+16,R2-3.62);}
   // remendos de asfalto
   const pm=LMc(0x3f424b);[[-60,2.7,3.4,1.5],[22,-6.2,2.8,1.3],[-34,6.0,2.2,1.2],[88,-2.7,3.0,1.4],[-100,-6.2,2.6,1.2],[48,6.2,3.2,1.4],[-12,R1+1.2,2.4,1.1],[30,R2-1.2,2.8,1.2],[2.7,-48,1.4,2.8],[-2.7,-96,1.4,3.0]].forEach(q=>flat(q[2],q[3],pm,q[0],.0065,q[1]));
   // hidrantes
   const hyd=(x,z)=>{cy(.15,.17,.62,0xd6402c,x,.31,z,10);sp(.15,0xd6402c,x,.64,z,1,.8,1,{w:10,h:6});cy(.07,.07,.5,0xd6402c,x,.4,z,8).rotation.z=Math.PI/2;cy(.1,.1,.06,0xf2c14e,x,.7,z,8);};
   [[-29,9.4],[31,-9.7],[-48,R1+4.5],[40,R2+4.5],[-36,R2-4.6]].forEach(q=>hyd(q[0],q[1]));
  }
  // ---- pano de fundo: skyline distante + colinas ----
  const sk=rnd(77);for(let i=0;i<46;i++){const a=i/46*Math.PI*2,r=240+sk()*120,w=14+sk()*20,h=26+sk()*70,col=[0xb8c7e0,0xc9b8d8,0xe0c9b8,0xb8d8d0][i%4];bx(w,h,w,col,Math.cos(a)*r,h/2,Math.sin(a)*r,sk()*3,{nc:true});}
  for(let i=0;i<12;i++){const a=(i/12)*Math.PI*2,r=330;const m=new THREE.Mesh(new THREE.SphereGeometry(70,12,8),LMc(0x9fc6a0));m.scale.set(2,.7,1.4);m.position.set(Math.cos(a)*r,-8,Math.sin(a)*r-60);G.add(m);}
  // ---- fundir tudo (estático) ----
  bakeGroup(g,48);
  // ---- céu vivo: anel de nuvens brancas + nuvem de tempestade (destino) com chuva e relâmpago ----
  {CITY.sky=new THREE.Group();g.add(CITY.sky);
   const cw=new THREE.MeshBasicMaterial({color:0xffffff,fog:false}),cs=new THREE.MeshBasicMaterial({color:0xd5e1f2,fog:false});CITY.cmat={w:cw,s:cs};
   const puff=(seed,sc,mw,ms)=>{const r=rnd(seed),gp=new THREE.Group(),n=6+Math.floor(r()*3);
     for(let i=0;i<n;i++){const t=(i/(n-1))-.5,rad=(2.1+r()*1.5)*sc*(1-Math.abs(t)*.85),x=t*n*1.45*sc,y=rad*.5+(r()-.5)*.45*sc;
       const b=new THREE.Mesh(new THREE.SphereGeometry(rad*.92,10,6),ms);b.position.set(x,y-rad*.38,(r()-.5)*sc*.8);b.scale.set(1,.5,1);gp.add(b);
       const a=new THREE.Mesh(new THREE.SphereGeometry(rad,12,8),mw);a.position.set(x,y,(r()-.5)*sc*.8);a.scale.set(1,.8,1);gp.add(a);}
     return gp;};
   const rg=rnd(311);for(let i=0;i<15;i++){const a=i/15*Math.PI*2+rg()*.35,R=165+rg()*80,c=puff(500+i*13,4.2+rg()*3.2,cw,cs);c.position.set(Math.cos(a)*R,26+rg()*34,Math.sin(a)*R-20);c.rotation.y=rg()*6.28;CITY.sky.add(c);}
   // nuvem de tempestade
   const sw=new THREE.MeshBasicMaterial({color:0x5a5f82,fog:false}),ss=new THREE.MeshBasicMaterial({color:0x2a2c40,fog:false});CITY.smat={w:sw,s:ss};
   const st=new THREE.Group();st.visible=false;g.add(st);const body=puff(777,3.4,sw,ss);st.add(body);
   const low=puff(778,2.2,sw,ss);low.position.set(.5,-2.8,1.2);st.add(low);
   const N=240,rp=new Float32Array(N*6),rr2=rnd(909),rx=[],rz=[],ry=[];for(let i=0;i<N;i++){const a=rr2()*6.28,q=Math.sqrt(rr2())*9;rx.push(Math.cos(a)*q);rz.push(Math.sin(a)*q*.8);ry.push(rr2()*20.8);}
   const rgeo=new THREE.BufferGeometry();rgeo.setAttribute('position',new THREE.BufferAttribute(rp,3));
   const rain=new THREE.LineSegments(rgeo,new THREE.LineBasicMaterial({color:0xa9bde0,transparent:true,opacity:.62,fog:false}));rain.frustumCulled=false;st.add(rain);
   const bolt=new THREE.Line(new THREE.BufferGeometry().setFromPoints([0,1,2,3,4,5].map(i=>new THREE.Vector3((i%2?.9:-.7)*(i/5)*1.6,-i*4.0,(i%2?.3:-.4)*(i/5)))),new THREE.LineBasicMaterial({color:0xfff6c0,fog:false}));bolt.visible=false;bolt.position.set(2.5,-3,1);st.add(bolt);
   CITY.storm={g:st,alt:23,on:false,x:0,z:0,fl:0,
     place(x,z,alt){this.x=x;this.z=z;if(alt)this.alt=alt;st.position.set(x,this.alt,z);},
     show(v){this.on=v!==false;st.visible=this.on;}};
   everyFrame.push((dt)=>{if(!SETS.cidade.group.visible)return;CITY.sky.rotation.y+=dt*.0035;
     if(!CITY.storm.on)return;const A=rgeo.attributes.position.array;
     for(let i=0;i<N;i++){ry[i]+=dt*(17+(i%5)*1.6);const H=CITY.storm.alt-2.2;if(ry[i]>H)ry[i]-=H;const y=-2-ry[i];A[i*6]=rx[i];A[i*6+1]=y;A[i*6+2]=rz[i];A[i*6+3]=rx[i]-.12;A[i*6+4]=y-1.35;A[i*6+5]=rz[i];}
     rgeo.attributes.position.needsUpdate=true;
     const ph=(simT*.31)%1,f=(ph<.035||(ph>.075&&ph<.095))?1:0;CITY.storm.fl=f;bolt.visible=f>0&&ph<.035;sw.color.setHex(f?0xc9d0ff:0x5a5f82);
     const bob=Math.sin(simT*.8)*.5;st.position.y=CITY.storm.alt+bob;});
  }
  // ---- glows dos postes (só aparecem à noite) ----
  CITY.lamps.forEach(p=>{if(Math.abs(p[0])>95||p[2]<-95)return;const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex([[0,'rgba(255,236,170,.95)'],[.3,'rgba(255,214,120,.45)'],[1,'rgba(255,200,100,0)']]),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));s.scale.set(3,3,1);s.position.set(p[0],p[1],p[2]);s.visible=false;g.add(s);CITY.glows.push(s);});
 },
 tick(t,dt){if(window.PART&&PART.pts)PART.pts.visible=false;}});
CITY.gy=(x,z)=>{let h=0;for(const r of CITY.sw){const d=Math.min(x-r[0],r[1]-x,z-r[2],r[3]-z);if(d>0)h=Math.max(h,.12*Math.min(1,d/.25));}
  for(const b of CITY.bumps){let u,v;if(b.ax==='z'){u=(z-b.c)/b.hd;v=x-b.mid;}else{u=(x-b.c)/b.hd;v=z-b.mid;}if(u>-1&&u<1&&Math.abs(v)<b.hw)h=Math.max(h,b.h*(.5+.5*Math.cos(Math.PI*u)));}
  return h;};
/* a lombada mais próxima à frente (para a moto frear antes) */
CITY.bumpAhead=(x,z,yaw,maxD)=>{const fx=Math.cos(yaw),fz=-Math.sin(yaw);let best=1e9;for(const b of CITY.bumps){const ccx=b.ax==='z'?b.mid:b.c,ccz=b.ax==='z'?b.c:b.mid;const dx=ccx-x,dz=ccz-z;const along=dx*fx+dz*fz;if(along<-.3||along>maxD)continue;
    const lat=Math.abs(dx*(-fz)+dz*fx);const cross=b.ax==='z'?Math.abs(fz):Math.abs(fx);if(cross<.6)continue;if(lat>b.hw+.5)continue;if(along<best)best=along;}return best;};
/* ====================== ANOITECER ====================== */
function setDusk(k){CITY.dusk=k;const S=SETS.cidade;const L=(a,b)=>{const A=new THREE.Color(a),B=new THREE.Color(b);return A.lerp(B,k);};
  sky.material.uniforms.top.value.copy(L(0x4f8fe0,0x1d2a5a));sky.material.uniforms.mid.value.copy(L(0x9ccbf2,0xc9788a));sky.material.uniforms.hor.value.copy(L(0xffd2a0,0xff9a4a));
  scene.fog.color.copy(L(0xf6d9b8,0xd89a8a));hemi.color.copy(L(0xdcecff,0x9fb4e8));hemi.groundColor.copy(L(0xe4b98a,0x8a5a6a));hemi.intensity=.62-.2*k;
  dl.color.copy(L(0xffd69a,0xff9a5a));dl.intensity=1.0-.28*k;fillL.intensity=.28-.05*k;
  winMat.color.copy(L(0x7fb4d8,0xffd88a));winMat.emissive.copy(L(0x000000,0xb07a28));
  lampMat.color.copy(L(0xcfd4dc,0xfff0b8));CITY.glows.forEach(s=>{s.visible=k>.5;});
  if(CITY.cmat){CITY.cmat.w.color.copy(L(0xffffff,0xffc7a6));CITY.cmat.s.color.copy(L(0xd5e1f2,0xb06f92));CITY.smat.s.color.copy(L(0x2a2c40,0x1c1a30));}
  sun.position.set(-60-k*10,34-k*22,170);}
/* ====================== SEMÁFOROS ====================== */
function tlSet(tag,st){const arr=CITY.tlm[tag]||[];arr.forEach(ms=>ms.forEach((l,i)=>{const on=(st==='r'&&i===0)||(st==='y'&&i===1)||(st==='g'&&i===2);l.m.material.color.setHex(on?l.on:l.off);}));CITY.tl[tag]=st;}
tlSet('av','g');tlSet('rs','r');
async function lightsGo(toRS){ // avenida -> amarelo -> vermelho ; RS -> verde
  tlSet(toRS?'av':'rs','y');await W(.9);tlSet(toRS?'av':'rs','r');await W(.5);tlSet(toRS?'rs':'av','g');}
/* ====================== TRÁFEGO (mão direita, lombadas, semáforo, obstáculos) ====================== */
const TCOL=[0xd6402c,0x3d7fd6,0xf2f2ee,0x2a2f3a,0xffcf2e,0x2fa86a,0x9a5ad6,0xff9d4d,0x2fa6a0,0xe8e8ec];
const TTY=['sedan','hatch','suv','sedan','van','hatch','sedan','suv'];
CITY.honk=false;CITY.lastHorn=-9;CITY.cars=[];
CITY.boxes=[{x0:-5,x1:5,z0:-8,z1:8,sig:true},{x0:-5,x1:5,z0:-44,z1:-36},{x0:-5,x1:5,z0:-84,z1:-76}];
{const LN=(ax,c,d,n,stop,tag)=>({ax,c,d,n,stop,tag,lo:-118,hi:118,cars:[],bp:[]});
 CITY.lanes=[LN('x',2.7,1,7,-8.95,'av'),LN('x',6.2,1,6,-8.95,'av'),LN('x',-2.7,-1,7,8.95,'av'),LN('x',-6.2,-1,6,8.95,'av'),
   LN('z',2.7,-1,3,12.2,'rs'),LN('z',-2.7,1,3,-12.2,'rs'),
   LN('x',-40-1.2,-1,3),LN('x',-40+1.2,1,3),LN('x',-80-1.2,-1,3),LN('x',-80+1.2,1,3)];
 const r=rnd(41);
 CITY.lanes.forEach((ln,li)=>{const span=ln.hi-ln.lo;
   for(const b of CITY.bumps){if(ln.ax==='z'&&b.ax==='z'&&Math.abs(ln.c-b.mid)<b.hw)ln.bp.push(b.c);if(ln.ax==='x'&&b.ax==='x'&&Math.abs(ln.c-b.mid)<b.hw)ln.bp.push(b.c);}
   for(let i=0;i<ln.n;i++){const ty=(li===1&&i===3)?'bus':TTY[(li*3+i)%TTY.length];const g0=mkCarMesh(TCOL[(li*3+i*2)%TCOL.length],{type:ty});const len=g0.userData.len;
     const g=new THREE.Group();g.add(g0);bakeGroup(g,0);g.rotation.order='YXZ';g.rotation.y=ln.ax==='x'?(ln.d>0?0:Math.PI):(ln.d<0?Math.PI/2:-Math.PI/2);
     const s0=ln.lo+(i+.5)*span/ln.n+(r()-.5)*Math.max(0,span/ln.n-len-14)*.6;
     if(ln.ax==='x')g.position.set(s0,0,ln.c);else g.position.set(ln.c,0,s0);SETS.cidade.group.add(g);
     const c={g,s:s0,v:0,v0:(ln.ax==='x'&&ln.tag?6.2:4.6)+r()*2.4,len,ln,bt:0};ln.cars.push(c);CITY.cars.push(c);}});}
(function(){const bk=3.4;
 const inBox=(c,B,m)=>{const ln=c.ln;const a0=c.s-c.len/2,a1=c.s+c.len/2;
   if(ln.ax==='x')return a1>B.x0-m&&a0<B.x1+m&&ln.c+.9>B.z0-m&&ln.c-.9<B.z1+m;return a1>B.z0-m&&a0<B.z1+m&&ln.c+.9>B.x0-m&&ln.c-.9<B.x1+m;};
 const obInBox=(o,B,m)=>o.x>B.x0-m&&o.x<B.x1+m&&o.z>B.z0-m&&o.z<B.z1+m;
 everyFrame.push((dt)=>{if(!SETS.cidade.group.visible)return;dt=Math.min(dt,.05);
  const obs=[];if(MT.m.visible){const cx=Math.cos(MT.yaw),cz=-Math.sin(MT.yaw);obs.push({x:MT.x+cx*.55,z:MT.z+cz*.55,r:.42});obs.push({x:MT.x-cx*.45,z:MT.z-cz*.45,r:.42});}
  CHARS.forEach(c=>{if(!c.root.visible)return;if(MT.rider&&c===DU)return;obs.push({x:c.S.x,z:c.S.z,r:.45});});
  for(const ln of CITY.lanes){if(ln.off)continue;const d=ln.d,ax=ln.ax,span=ln.hi-ln.lo;
   for(const c of ln.cars){const front=c.s+d*c.len/2,rear=c.s-d*c.len/2;let vt=c.v0,blk=false;
    // 1) líder na faixa
    let gap=1e9,lead=null;for(const o of ln.cars){if(o===c)continue;let dx=(o.s-c.s)*d;if(dx<0)dx+=span;if(dx<gap){gap=dx;lead=o;}}
    if(lead){const g1=gap-(c.len+lead.len)/2;if(g1<26)vt=Math.min(vt,Math.sqrt(Math.max(0,2*bk*1.25*Math.max(0,g1-1.3))));}
    // 2) obstáculos (moto, pessoas) no corredor da faixa
    for(const ob of obs){const lat=Math.abs((ax==='x'?ob.z:ob.x)-ln.c);if(lat>.9+ob.r+.2)continue;const al=((ax==='x'?ob.x:ob.z)-front)*d-ob.r;if(al<-.3||al>28)continue;vt=Math.min(vt,Math.sqrt(2*bk*Math.max(0,al-1.1)));blk=true;}
    // 3) semáforo (Av x R. do Sinal)
    if(ln.tag){const st=CITY.tl[ln.tag],dl=(ln.stop-front)*d;if(st!=='g'&&dl>-.4&&dl<45){const canGo=st==='y'&&dl<Math.max(1,c.v*c.v/(2*6));if(!canGo)vt=Math.min(vt,Math.sqrt(2*bk*Math.max(0,dl-.12)));}}
    // 4) cruzamentos: quem está dentro tem prioridade; no sem semáforo o eixo z cede ao x
    for(const B of CITY.boxes){const inLane=ax==='x'?(ln.c>B.z0&&ln.c<B.z1):(ln.c>B.x0&&ln.c<B.x1);if(!inLane)continue;const e=ax==='x'?(d>0?B.x0:B.x1):(d>0?B.z0:B.z1),dist=(e-front)*d;if(dist<-.1||dist>12)continue;
      let cf=false;for(const o of CITY.cars){if(o.ln.off||o.ln.ax===ax)continue;if(inBox(o,B,.5)){cf=true;break;}if(!B.sig&&ax==='z'&&o.ln.ax==='x'&&o.v>.4){const od=((o.ln.d>0?B.x0:B.x1)-(o.s+o.ln.d*o.len/2))*o.ln.d;if(od>-.1&&od<9&&(o.ln.c>B.z0&&o.ln.c<B.z1)){cf=true;break;}}}
      if(!cf)for(const ob of obs)if(obInBox(ob,B,.5)){cf=true;break;}
      if(cf)vt=Math.min(vt,Math.sqrt(2*bk*Math.max(0,dist-.9)));}
    // 5) lombadas: 3 m/s ao passar
    for(const b of ln.bp){const fd=(b-front)*d,rd=(b-rear)*d;if(rd>-.9&&fd<18){vt=Math.min(vt,fd>1.4?Math.sqrt(9+2*bk*(fd-1.4)):3.0);}}
    c.v+=clamp(vt-c.v,-bk*1.7*dt,2.3*dt);if(c.v<.02&&vt<.05)c.v=0;
    // buzina: bloqueado por gente/moto
    if(blk&&c.v<.1){c.bt+=dt;if(CITY.honk&&c.bt>1.5&&simT-CITY.lastHorn>2.4){CITY.lastHorn=simT;window.__sfxlog.push(['horn',+simT.toFixed(3),.8]);c.bt=.2;}}else c.bt=Math.max(0,c.bt-dt);
    c.s+=d*c.v*dt;if(d>0&&c.s>ln.hi)c.s-=span;if(d<0&&c.s<ln.lo)c.s+=span;
    const px=ax==='x'?c.s:ln.c,pz=ax==='x'?ln.c:c.s,fx=px+(ax==='x'?d:0)*c.len*.32,fz=pz+(ax==='z'?d:0)*c.len*.32,bx_=px-(ax==='x'?d:0)*c.len*.32,bz_=pz-(ax==='z'?d:0)*c.len*.32;
    const hf=CITY.gy(fx,fz),hb=CITY.gy(bx_,bz_);c.g.position.set(px,(hf+hb)/2,pz);c.g.rotation.z=Math.atan2(hf-hb,c.len*.64);}}});})();

/* liga/desliga faixas por cena (av = avenida; rn = R. do Sinal sentido norte; rs = sentido sul; r = R1/R2) */
CITY.traffic=function(o){o=Object.assign({av:true,rn:false,rs:false,r:false},o||{});
  CITY.lanes.forEach(ln=>{const on=ln.tag==='av'?o.av:ln.tag==='rs'?(ln.d<0?o.rn:o.rs):o.r;if(ln.off&&on){const span=ln.hi-ln.lo;ln.cars.forEach((c,i)=>{c.s=ln.lo+(i+.5)*span/ln.n;c.v=0;});}ln.off=!on;ln.cars.forEach(c=>{c.g.visible=on;});});};
CITY.traffic({});
