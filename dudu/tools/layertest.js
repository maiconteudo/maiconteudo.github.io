// Cenário em CAMADAS: parede + piso procedurais (ou imagens) + objetos PNG recortados (cartazes em pé, em metros) + Dudu 3D, câmera orbitando com paralaxe real.
// uso (de dentro do workspace do ep, ex.: ws11):  SCENE=cena.json OUT=dir NF=150 [VERT=1] [AZ0=-4 AZ1=4] node layertest.js
// cena.json: {"objs":[{"f":"/caminho/obj.png","x":1.7,"z":-1.75,"w":2.0|"h":1.8,"y0":0,"flat":false,"rot":0,"shadow":1}],"wall":{"z":-2},"dudu":{"x":.2,"z":.4},"cam":{"x":.1,"z":5.8,"y":1.5},"vfov":33.3}
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const OUT=process.env.OUT;const NF=+(process.env.NF||150);const only=process.env.FRAMES?process.env.FRAMES.split(',').map(Number):null;
 const S=JSON.parse(fs.readFileSync(process.env.SCENE,'utf8'));
 for(const o of S.objs){o.url='data:image/png;base64,'+fs.readFileSync(o.f).toString('base64');}
 if(S.wallImg)S.wallImgUrl='data:image/jpeg;base64,'+fs.readFileSync(S.wallImg).toString('base64');
 if(S.floorImg)S.floorImgUrl='data:image/jpeg;base64,'+fs.readFileSync(S.floorImg).toString('base64');
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const V=!!process.env.VERT;const p=await b.newPage({viewport:V?{width:360,height:640}:{width:640,height:360},deviceScaleFactor:+(process.env.DSF||(V?3:2))});
 p.on('pageerror',e=>console.log('PE',e.message));p.on('console',m=>{if(m.type()==='error'||m.text().startsWith('LOG'))console.log(m.text().slice(0,300))});
 await p.addInitScript(()=>{Object.defineProperty(window,'__freeze',{get:()=>true,set:()=>{},configurable:true});window.__maxPR=3;let a=1234567;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};});
 await p.goto('file://'+process.cwd()+'/index.html?only=ZZ'+(V?'&v=1':''));await p.waitForFunction(()=>window.__ready,null,{timeout:60000});
 await p.waitForTimeout(600);await p.evaluate(()=>window.__vstep(30,false));
 await p.addStyleTag({content:'#stage>*:not(canvas){display:none!important} .hud9,#cap,#chap,#end{display:none!important}'});
 await p.evaluate(async(S)=>{
  hideAll();for(const k in SETS)SETS[k].group.visible=false;scene.fog=null;scene.background=null;renderer.setClearColor(0x2a1d16,1);
  CHARS.forEach(c=>c.root.visible=false);DU.root.visible=true;DU.hvInit=false;if(DU.blob)DU.blob.visible=false;
  {const chain=[];for(let q=DU.root;q&&q!==scene;q=q.parent)chain.push(q);let par=scene;for(let i=chain.length-1;i>=0;i--){par.children.forEach(o=>{if(o!==chain[i]&&!o.isLight)o.visible=false;});chain[i].visible=true;par=chain[i];}}
  const loadTex=u=>new Promise((res,rej)=>new THREE.TextureLoader().load(u,res,undefined,rej));
  const WZ=S.wall.z,WW=S.wall.w||14,WH=S.wall.h||4.4;
  /* --- parede --- */
  const mkCanvas=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
  let wallTex;
  if(S.wallImgUrl){wallTex=await loadTex(S.wallImgUrl);}
  else{
   const W=2048,H=Math.round(2048*WH/WW),c=mkCanvas(W,H),x=c.getContext('2d');const ppm=W/WW;
   let g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#b99a74');g.addColorStop(.45,'#d8bd96');g.addColorStop(1,'#cdb08a');x.fillStyle=g;x.fillRect(0,0,W,H);
   // textura de tinta: manchas suaves (ruído em baixa resolução ampliado) + granulado fino
   for(const [cw,ch,al] of [[24,8,.10],[64,22,.07],[160,55,.05]]){const nc=mkCanvas(cw,ch),nx=nc.getContext('2d');for(let yy=0;yy<ch;yy++)for(let xx=0;xx<cw;xx++){const v=Math.random();nx.fillStyle=v<.5?'rgba(255,238,210,'+(al*(1-v*2))+')':'rgba(90,60,35,'+(al*(v*2-1))+')';nx.fillRect(xx,yy,1,1);}x.imageSmoothingEnabled=true;x.drawImage(nc,0,0,W,H);}
   for(let i=0;i<14000;i++){x.fillStyle='rgba('+(Math.random()<.5?'255,245,225':'90,60,40')+','+(Math.random()*.05)+')';x.fillRect(Math.random()*W,Math.random()*H,1+Math.random()*2,1+Math.random()*2);}
   const wx=(wxm)=>W/2+wxm*ppm,hy=(ym)=>H-ym*ppm;   // metros → pixels (y=0 no chão)
   // luz da janela espalhando na parede
   const win=S.window||{x:.15,y0:.95,w:1.5,h:1.4};
   g=x.createRadialGradient(wx(win.x),hy(win.y0+win.h/2),20,wx(win.x),hy(win.y0+win.h/2),ppm*3.6);g.addColorStop(0,'rgba(255,214,150,.42)');g.addColorStop(1,'rgba(255,214,150,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
   // janela com fim de tarde
   const X0=wx(win.x-win.w/2),Y0=hy(win.y0+win.h),Ww=win.w*ppm,Hh=win.h*ppm;
   x.fillStyle='#f4ead8';x.fillRect(X0-14,Y0-14,Ww+28,Hh+28);
   g=x.createLinearGradient(0,Y0,0,Y0+Hh);g.addColorStop(0,'#6f7fa8');g.addColorStop(.45,'#f0a867');g.addColorStop(1,'#ffd9a0');x.fillStyle=g;x.fillRect(X0,Y0,Ww,Hh);
   x.fillStyle='rgba(60,45,40,.55)';for(let i=0;i<7;i++){const bw=20+Math.random()*40,bh=40+Math.random()*90;x.fillRect(X0+i*(Ww/7)+Math.random()*10,Y0+Hh-bh,bw,bh);}   // silhuetas de prédios
   x.fillStyle='#f4ead8';x.fillRect(X0+Ww/2-5,Y0,10,Hh);x.fillRect(X0,Y0+Hh*.5-5,Ww,10);
   // cortinas
   for(const sd of [-1,1]){const cx0=sd<0?X0-90:X0+Ww-30,cw=120;g=x.createLinearGradient(cx0,0,cx0+cw,0);g.addColorStop(0,'#efe3cc');g.addColorStop(.25,'#cdbd9f');g.addColorStop(.5,'#f3e8d2');g.addColorStop(.75,'#cdbd9f');g.addColorStop(1,'#efe3cc');x.fillStyle=g;x.fillRect(cx0,Y0-60,cw,Hh+170);}
   x.fillStyle='#7a5a3a';x.fillRect(X0-120,Y0-70,Ww+240,12);
   // rodapé
   x.fillStyle='#f0e6d3';x.fillRect(0,H-0.12*ppm,W,0.12*ppm);x.fillStyle='rgba(0,0,0,.18)';x.fillRect(0,H-0.12*ppm-3,W,3);
   wallTex=new THREE.CanvasTexture(c);
  }
  wallTex.minFilter=THREE.LinearMipMapLinearFilter;wallTex.anisotropy=4;
  const wall=new THREE.Mesh(new THREE.PlaneBufferGeometry(WW,WH),new THREE.MeshBasicMaterial({map:wallTex}));wall.position.set(0,WH/2,WZ);scene.add(wall);
  /* --- piso --- */
  let floorTex;
  if(S.floorImgUrl){floorTex=await loadTex(S.floorImgUrl);}
  else{
   const c=mkCanvas(1024,1024),x=c.getContext('2d');const N=10,ph=1024/N;
   for(let r=0;r<N;r++){const off=(r*211)%512;for(let k=-1;k<3;k++){const px=k*512+off;const hue=26+Math.random()*5,l=31+Math.random()*7;x.fillStyle='hsl('+hue+',34%,'+l+'%)';x.fillRect(px,r*ph,512,ph);
     for(let i=0;i<90;i++){x.strokeStyle='rgba(40,22,10,'+(Math.random()*.10)+')';x.lineWidth=1+Math.random()*1.5;const yy=r*ph+Math.random()*ph;x.beginPath();x.moveTo(px,yy);x.bezierCurveTo(px+150,yy+(Math.random()-.5)*6,px+350,yy+(Math.random()-.5)*6,px+512,yy+(Math.random()-.5)*4);x.stroke();}
     x.fillStyle='rgba(25,12,4,.45)';x.fillRect(px,r*ph,2,ph);}
    x.fillStyle='rgba(25,12,4,.5)';x.fillRect(0,r*ph,1024,2);}
   floorTex=new THREE.CanvasTexture(c);floorTex.wrapS=floorTex.wrapT=THREE.RepeatWrapping;
  }
  const FW=WW,FD=S.floorDepth||12;floorTex.repeat.set(FW/2.0,FD/2.0);floorTex.anisotropy=8;floorTex.minFilter=THREE.LinearMipMapLinearFilter;
  const floor=new THREE.Mesh(new THREE.PlaneBufferGeometry(FW,FD),new THREE.MeshBasicMaterial({map:floorTex,color:0xf0e2cf}));floor.rotation.x=-Math.PI/2;floor.position.set(0,0,WZ+FD/2);scene.add(floor);
  // luz da janela no piso + escurecimento nas laterais (vinheta de cenário)
  const gc=mkCanvas(256,256),gx=gc.getContext('2d'),gg=gx.createRadialGradient(128,128,10,128,128,128);gg.addColorStop(0,'rgba(255,205,140,.35)');gg.addColorStop(1,'rgba(255,205,140,0)');gx.fillStyle=gg;gx.fillRect(0,0,256,256);
  const pool=new THREE.Mesh(new THREE.PlaneBufferGeometry(5,3.2),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(gc),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));pool.rotation.x=-Math.PI/2;pool.position.set((S.window&&S.window.x||.15),.01,WZ+2.0);scene.add(pool);
  /* --- sombra de contato (reutilizável) --- */
  const sc=mkCanvas(128,128),sx=sc.getContext('2d'),sg=sx.createRadialGradient(64,64,4,64,64,62);sg.addColorStop(0,'rgba(20,10,0,.6)');sg.addColorStop(1,'rgba(20,10,0,0)');sx.fillStyle=sg;sx.fillRect(0,0,128,128);
  const shTex=new THREE.CanvasTexture(sc);
  const mkShadow=(w,d,x0,z0,op)=>{const m=new THREE.Mesh(new THREE.PlaneBufferGeometry(w,d),new THREE.MeshBasicMaterial({map:shTex,transparent:true,opacity:op,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));m.rotation.x=-Math.PI/2;m.position.set(x0,.012,z0);scene.add(m);return m;};
  /* --- objetos PNG --- */
  for(const o of S.objs){
   const t=await loadTex(o.url);t.minFilter=THREE.LinearMipMapLinearFilter;t.anisotropy=8;
   const ar=t.image.width/t.image.height;let w=o.w,h=o.h;if(!w)w=h*ar;if(!h)h=w/ar;
   const mat=new THREE.MeshBasicMaterial({map:t,transparent:true,alphaTest:.02,side:THREE.DoubleSide,color:o.tint||0xf4ece4});
   if(o.flat){const g=new THREE.Group();const m=new THREE.Mesh(new THREE.PlaneBufferGeometry(w,h),mat);m.rotation.z=(o.rot||0)*Math.PI/180;g.add(m);g.rotation.x=-Math.PI/2;g.position.set(o.x,.006,o.z);scene.add(g);continue;}
   const m=new THREE.Mesh(new THREE.PlaneBufferGeometry(w,h),mat);m.position.set(o.x,(o.y0||0)+h/2,o.z);m.rotation.y=(o.rot||0)*Math.PI/180;scene.add(m);
   if(o.shadow!==0&&!(o.y0>0))mkShadow(w*1.12,Math.min(.9,w*.35+.2),o.x+w*.04,o.z+.02,.62);
  }
  if(S.calib){const r=new THREE.Mesh(new THREE.PlaneBufferGeometry(.5,1.7),new THREE.MeshBasicMaterial({color:0xff0000}));r.position.set(S.dudu.x-1.0,.85,S.dudu.z);scene.add(r);const r2=new THREE.Mesh(new THREE.PlaneBufferGeometry(.5,1.7),new THREE.MeshBasicMaterial({color:0x0000ff}));r2.position.set(S.dudu.x+1.0,.85,S.dudu.z);scene.add(r2);}
  /* --- Dudu (1,70 m) --- */
  const D=S.dudu;DU.o.scale=S.dus||.875;  /* o motor reaplica C.o.scale a cada quadro: rig bruto ≈1,94 m com óculos → .875 = 1,70 m */place(DU,D.x,D.z,D.face||0);DU.S.look='cam';
  ACTS.pt={dur:Infinity,f:(t,Cc)=>{const k=t<1.0?0:Math.min(1,(t-1.0)/.25)*(t>3.2?Math.max(0,1-(t-3.2)/.3):1);
   return Object.assign({},idleF(0,Cc),{side:0,uR:30+90*k+6*Math.sin(t*6)*k,fR:10+150*k+22*Math.sin(t*9)*k,uL:-26,fL:-8,mouth:k>.2?'grin':'smile',by:-4*k,htilt:6*k,lean:-3*k});}};
  setAct(DU,'pt');
  mkShadow(1.5,1.5,D.x,D.z+.05,.8);const s2=mkShadow(1.2,1.2,D.x+.35,D.z-.18,.5);s2.scale.set(1.3,.7,1);s2.rotation.z=.5;
  const H=S.hemi||[0xfff0d8,0x6b4a35,.9],K=S.key||[0xffd9a8,.95];
  scene.traverse(o=>{if(o.isHemisphereLight){o.color.set(H[0]);o.groundColor.set(H[1]);o.intensity=H[2];}if(o.isDirectionalLight){o.color.set(K[0]);o.intensity=K[1];}});
  /* --- câmera orbitando em volta do Dudu (paralaxe real entre as camadas) --- */
  const C=S.cam,Q=new THREE.Vector3(D.x,S.qy||1.0,D.z);const R0=Math.hypot(C.x-Q.x,C.z-Q.z),az0=Math.atan2(C.x-Q.x,C.z-Q.z);
  const e=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
  window.CAMSET=(t)=>{const s=e(Math.min(1,t));const az=az0+(S.az0+(S.az1-S.az0)*s)*Math.PI/180,R=R0-(S.dolly||0)*s;
   camera.position.set(Q.x+Math.sin(az)*R,C.y+(S.rise||0)*s,Q.z+Math.cos(az)*R);camera.lookAt(S.look?S.look[0]:Q.x,S.look?S.look[1]:Q.y,S.look?S.look[2]:Q.z);
   camera.fov=S.vfov;camera.aspect=window.__V?9/16:16/9;camera.updateProjectionMatrix();};
  window.__V=!!S.vert;
 },Object.assign({az0:-4,az1:4,vert:V},S,{az0:+(process.env.AZ0||S.az0||-4),az1:+(process.env.AZ1||S.az1||4)}));
 const frames=only||Array.from({length:NF},(_,i)=>i);let last=-1;
 for(const i of frames){
  while(last<i){await p.evaluate(()=>window.__vstep(1,false));last++;}
  await p.evaluate((t)=>{CAMSET(t);renderer.render(scene,camera);},i/(NF-1));
  const el=await p.$('#stage');await el.screenshot({path:`${OUT}/f_${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:92});
  if((i+1)%30===0)console.log('LOG frame',i);
 }
 await b.close();})();
