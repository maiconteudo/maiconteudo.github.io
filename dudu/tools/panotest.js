// Panorama (girar de verdade) + Dudu 3D. uso: PANO=/caminho/pano_X.js OUT=dir NF=120 [PAN=50] [FOV0=60] [FOV1=54] node panotest.js  (dentro de ws/, ?only=ZZ)
const {chromium}=require('playwright');
(async()=>{const OUT=process.env.OUT;const NF=+(process.env.NF||120);const only=process.env.FRAMES?process.env.FRAMES.split(',').map(Number):null;
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const V=!!process.env.VERT;const p=await b.newPage({viewport:V?{width:360,height:640}:{width:640,height:360},deviceScaleFactor:+(process.env.DSF||(V?3:2))});
 p.on('pageerror',e=>console.log('PE',e.message));p.on('console',m=>{if(m.type()==='error'||m.text().startsWith('LOG'))console.log(m.text().slice(0,300))});
 await p.addInitScript(()=>{Object.defineProperty(window,'__freeze',{get:()=>true,set:()=>{},configurable:true});window.__maxPR=3;let a=1234567;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};});
 await p.goto('file://'+process.cwd()+'/index.html?only=ZZ'+(V?'&v=1':''));await p.waitForFunction(()=>window.__ready,null,{timeout:60000});
 await p.waitForTimeout(600);await p.evaluate(()=>window.__vstep(30,false));
 await p.addStyleTag({content:'#stage>*:not(canvas){display:none!important} .hud9,#cap,#chap,#end{display:none!important}'});
 await p.addScriptTag({path:process.env.PANO});
 await p.evaluate(async(opt)=>{
  const P=window.PANO,D=Math.PI/180,HC=1.55;
  hideAll();for(const k in SETS)SETS[k].group.visible=false;scene.fog=null;scene.background=null;renderer.setClearColor(0x000000,1);
  CHARS.forEach(c=>c.root.visible=false);DU.root.visible=true;DU.hvInit=false;if(DU.blob)DU.blob.visible=false;
  {const chain=[];for(let q=DU.root;q&&q!==scene;q=q.parent)chain.push(q);let par=scene;for(let i=chain.length-1;i>=0;i--){par.children.forEach(o=>{if(o!==chain[i]&&!o.isLight)o.visible=false;});chain[i].visible=true;par=chain[i];}}
  const tex=await new Promise((res,rej)=>new THREE.TextureLoader().load(P.img,res,undefined,rej));tex.minFilter=THREE.LinearFilter;tex.magFilter=THREE.LinearFilter;tex.generateMipmaps=false;
  /* malha: remendo de esfera cobrindo hspan × vspan, com a câmera no centro (rotação pura = sem paralaxe, geometria exata) */
  const NX=180,NY=80,R=60,pos=[],uv=[],idx=[];
  for(let j=0;j<=NY;j++)for(let i=0;i<=NX;i++){const u=i/NX,v=j/NY,lon=(u-.5)*P.hspan*D,lat=(.5-v)*P.vspan*D;
   pos.push(R*Math.sin(lon)*Math.cos(lat),HC+R*Math.sin(lat),-R*Math.cos(lon)*Math.cos(lat));uv.push(u,1-v);}
  for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const a=j*(NX+1)+i,c=a+NX+1;idx.push(a,c,a+1,a+1,c,c+1);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);
  const sph=new THREE.Mesh(g,new THREE.MeshBasicMaterial({map:tex,side:THREE.DoubleSide,depthWrite:false}));sph.frustumCulled=false;sph.renderOrder=-10;scene.add(sph);
  /* Dudu no chão: elevação do pixel do chão → distância */
  const d=HC/Math.tan(-P.elev0*D),y0=P.yaw0*D,x=d*Math.sin(y0),z=-d*Math.cos(y0);
  DU.root.scale.setScalar(opt.dus);place(DU,x,z,Math.atan2(-x,-z));DU.S.look='cam';
  ACTS.pt={dur:Infinity,f:(t,Cc)=>{const k=t<1.0?0:Math.min(1,(t-1.0)/.25)*(t>3.2?Math.max(0,1-(t-3.2)/.3):1);
   return Object.assign({},idleF(0,Cc),{side:0,uR:30+90*k+6*Math.sin(t*6)*k,fR:10+150*k+22*Math.sin(t*9)*k,uL:-26,fL:-8,mouth:k>.2?'grin':'smile',by:-4*k,htilt:6*k,lean:-3*k});}};
  setAct(DU,'pt');
  const cv=document.createElement('canvas');cv.width=cv.height=128;const cx=cv.getContext('2d');const gr=cx.createRadialGradient(64,64,4,64,64,62);gr.addColorStop(0,'rgba(0,0,0,.6)');gr.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=gr;cx.fillRect(0,0,128,128);
  const mk=(sz,op)=>{const m=new THREE.Mesh(new THREE.PlaneBufferGeometry(sz,sz),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv),transparent:true,opacity:op,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));m.rotation.x=-Math.PI/2;return m;};
  const sh=mk(1.5,1);sh.position.set(x,.03,z+.05);scene.add(sh);
  if(P.shadow){const [sx,sz,sl]=P.shadow;const s2=mk(1.2,.62);s2.rotation.z=-Math.atan2(sz,sx);s2.scale.set(sl,.7,1);s2.position.set(x+sx*sl*.28,.025,z+sz*sl*.28);scene.add(s2);}
  scene.traverse(o=>{if(o.isHemisphereLight){o.color.set(P.hemi);o.groundColor.set(0x3a2420);o.intensity=opt.hemi;}if(o.isDirectionalLight){o.color.set(P.key);o.intensity=opt.key;}});
  console.log('LOG Dudu a '+d.toFixed(2)+' m (yaw '+P.yaw0.toFixed(1)+'°)');
  /* câmera: gira em torno de si mesma (yaw), com leve zoom */
  const ez=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
  window.CAMSET=(t)=>{const s=ez(Math.min(1,t));const yaw=(P.yaw0-opt.pan/2+opt.pan*s)*D;const fovH=(opt.fov0+(opt.fov1-opt.fov0)*s)*D;
   const asp=opt.vert?9/16:16/9;const fovV=opt.vert?fovH:2*Math.atan(Math.tan(fovH/2)/asp);
   camera.position.set(0,HC,0);camera.rotation.order='YXZ';camera.rotation.y=-yaw;camera.rotation.x=opt.pitch*D;camera.rotation.z=0;
   camera.fov=fovV/D;camera.aspect=asp;camera.updateProjectionMatrix();};
 },{dus:+(process.env.DUS||.87),pan:+(process.env.PAN||50),fov0:+(process.env.FOV0||60),fov1:+(process.env.FOV1||54),pitch:+(process.env.PITCH||-8),hemi:+(process.env.HEMI||.55),key:+(process.env.KEY||.7),vert:V});
 const frames=only||Array.from({length:NF},(_,i)=>i);let last=-1;
 for(const i of frames){while(last<i){await p.evaluate(()=>window.__vstep(1,false));last++;}
  await p.evaluate((t)=>{CAMSET(t);renderer.render(scene,camera);},i/(NF-1));
  const el=await p.$('#stage');await el.screenshot({path:`${OUT}/f_${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:92});}
 await b.close();})();
