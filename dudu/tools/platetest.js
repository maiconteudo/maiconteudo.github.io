// MODO NODAL (recomendado p/ imagens únicas): NODAL=1 AZ1=3 ZOOM=1.04 ZOOM1=1.16 → a câmera só gira e dá zoom (sem paralaxe, sem buracos). Sem NODAL há órbita com paralaxe (gera rasgos em bordas de grande salto de profundidade).
// uso: PLATE=/caminho/plate_stage.js FRAMES=0,60,120 OUT=dir node platetest.js
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const OUT=process.env.OUT;const NF=+(process.env.NF||165);const only=process.env.FRAMES?process.env.FRAMES.split(',').map(Number):null;
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const V=!!process.env.VERT;const p=await b.newPage({viewport:V?{width:360,height:640}:{width:640,height:360},deviceScaleFactor:+(process.env.DSF||(V?3:2))});
 p.on('pageerror',e=>console.log('PE',e.message));p.on('console',m=>{if(m.type()==='error'||m.text().startsWith('LOG'))console.log(m.text().slice(0,300))});
 await p.addInitScript(()=>{Object.defineProperty(window,'__freeze',{get:()=>true,set:()=>{},configurable:true});window.__maxPR=3;let a=1234567;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};});
 await p.goto('file://'+process.cwd()+'/index.html?only=ZZ'+(V?'&v=1':''));await p.waitForFunction(()=>window.__ready,null,{timeout:60000});
 await p.waitForTimeout(600);await p.evaluate(()=>window.__vstep(30,false));
 await p.addStyleTag({content:'#stage>*:not(canvas){display:none!important} .hud9,#cap,#chap,#end{display:none!important}'});
 await p.addScriptTag({path:process.env.PLATE});
 await p.evaluate(async(opt)=>{
  const P=window.PLATE;
  if(P.foot){opt.fx=P.foot.fx;opt.fy=P.foot.fy;opt.dFoot=P.foot.dFoot;opt.zFoot=P.foot.zFoot;if(P.foot.far)opt.far=P.foot.far;opt.pad=P.foot.pad||0;if(P.foot.hemi)opt.hemi[0]=P.foot.hemi[0];if(P.foot.key)opt.key[0]=P.foot.key[0];}  // plate_prep.py grava o ponto do chão e as cores de luz
  hideAll();for(const k in SETS)SETS[k].group.visible=false;scene.fog=null;scene.background=null;renderer.setClearColor(0x000000,1);
  CHARS.forEach(c=>c.root.visible=false);DU.root.visible=true;DU.hvInit=false;if(DU.blob)DU.blob.visible=false;
  {const chain=[];for(let q=DU.root;q&&q!==scene;q=q.parent)chain.push(q);let par=scene;for(let i=chain.length-1;i>=0;i--){par.children.forEach(o=>{if(o!==chain[i]&&!o.isLight)o.visible=false;});chain[i].visible=true;par=chain[i];}}
  const loadTex=u=>new Promise((res,rej)=>new THREE.TextureLoader().load(u,res,undefined,rej));
  const [tc,td,tb]=await Promise.all([loadTex(P.img),loadTex(P.depth),loadTex(P.bg)]);
  [tc,td,tb].forEach(t=>{t.minFilter=THREE.LinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=false;});
  const asp=P.w/P.h,th0=Math.tan(opt.hfov*Math.PI/180/2),th=th0*(1+2*opt.pad),far=opt.far;  // th0 = campo da imagem original; th = com a margem
  DU.o.scale=opt.dus;  // padrão: Dudu com 1,70 m (rig bruto ≈ 1,95 m). ATENÇÃO: o motor reaplica C.o.scale a cada quadro; mexer em root.scale não tem efeito
  const ZM=opt.zoom;
  const dF=opt.dFoot,near=1/(1/far+(1/opt.zFoot-1/far)/dF);
  const zOf=d=>1/(1/far+d*(1/near-1/far));
  const unp=(px,py,d)=>{const z=zOf(d),nx=2*px/P.w-1,ny=1-2*py/P.h;return new THREE.Vector3(nx*th*z,ny*th/asp*z,-z);};
  const F=unp(opt.fx,opt.fy,dF);
  const U={tD:{value:td},tC:{value:tc},near:{value:near},far:{value:far},th:{value:th},asp:{value:asp},tx:{value:new THREE.Vector2(1/P.w,1/P.h)},thr:{value:opt.thr}};
  const vs=`uniform sampler2D tD;uniform float near,far,th,asp;uniform vec2 tx;varying vec2 vUv;varying float vJ;
   float Z(vec2 uv){float d=texture2D(tD,uv).r;return 1./(1./far+d*(1./near-1./far));}
   void main(){vUv=uv;float z=Z(uv);float zl=Z(uv-vec2(tx.x*2.,0.)),zr=Z(uv+vec2(tx.x*2.,0.)),zu=Z(uv+vec2(0.,tx.y*2.)),zd=Z(uv-vec2(0.,tx.y*2.));
    vJ=max(max(abs(zl-z),abs(zr-z)),max(abs(zu-z),abs(zd-z)))/z;vec2 n=uv*2.-1.;vec3 p=vec3(n.x*th*z,n.y*th/asp*z,-z);
    gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`;
  const fs=`uniform sampler2D tC;uniform float thr;varying vec2 vUv;varying float vJ;void main(){if(vJ>thr)discard;gl_FragColor=vec4(texture2D(tC,vUv).rgb,1.);}`;
  const g=new THREE.PlaneBufferGeometry(1,1,opt.cols,opt.rows);
  const plate=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:U,vertexShader:vs,fragmentShader:fs,side:THREE.DoubleSide}));plate.frustumCulled=false;
  const vs2=`uniform float far,th,asp;varying vec2 vUv;void main(){vUv=uv;float z=far*1.12;vec2 n=uv*2.-1.;n*=1.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(n.x*th*z,n.y*th/asp*z,-z,1.);}`;
  const fs2=`uniform sampler2D tB;varying vec2 vUv;void main(){gl_FragColor=vec4(texture2D(tB,(vUv-.5)/1.5+.5).rgb*.9,1.);}`;
  const back=new THREE.Mesh(new THREE.PlaneBufferGeometry(1,1,1,1),new THREE.ShaderMaterial({uniforms:{far:{value:far},th:{value:th},asp:{value:asp},tB:{value:tb}},vertexShader:vs2,fragmentShader:fs2}));back.frustumCulled=false;
  const grp=new THREE.Group();grp.add(back);grp.add(plate);grp.position.set(-F.x,-F.y,-F.z);scene.add(grp);window.PGRP=grp;
  /* Dudu no ponto do chão */
  place(DU,0,0,opt.face);DU.S.look='cam';
  ACTS.pt={dur:Infinity,f:(t,Cc)=>{const k=t<1.0?0:Math.min(1,(t-1.0)/.25)*(t>3.2?Math.max(0,1-(t-3.2)/.3):1);
   return Object.assign({},idleF(0,Cc),{side:0,uR:30+90*k+6*Math.sin(t*6)*k,fR:10+150*k+22*Math.sin(t*9)*k,uL:-26,fL:-8,mouth:k>.2?'grin':'smile',by:-4*k,htilt:6*k,lean:-3*k});}};
  setAct(DU,'pt');
  /* sombra de contato */
  const cv=document.createElement('canvas');cv.width=cv.height=128;const cx=cv.getContext('2d');const gr=cx.createRadialGradient(64,64,4,64,64,62);gr.addColorStop(0,'rgba(0,0,0,.55)');gr.addColorStop(1,'rgba(0,0,0,0)');cx.fillStyle=gr;cx.fillRect(0,0,128,128);
  const sh=new THREE.Mesh(new THREE.PlaneBufferGeometry(1.5,1.5),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));
  sh.rotation.x=-Math.PI/2;sh.position.set(0,.03,.05);scene.add(sh);
  if(P.foot&&P.foot.shadow){const [sx,sz,sl]=P.foot.shadow;const s2=new THREE.Mesh(new THREE.PlaneBufferGeometry(1.2,1.2),new THREE.MeshBasicMaterial({map:sh.material.map,transparent:true,opacity:.62,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));
   s2.rotation.x=-Math.PI/2;s2.rotation.z=-Math.atan2(sz,sx);s2.scale.set(sl,.7,1);s2.position.set(sx*sl*.28,.025,sz*sl*.28);scene.add(s2);}  // sombra projetada alongada na direção da luz do cenário
  /* luz quente de palco no Dudu */
  scene.traverse(o=>{if(o.isHemisphereLight){o.color.set(opt.hemi[0]);o.groundColor.set(opt.hemi[1]);o.intensity=opt.hemi[2];}if(o.isDirectionalLight){o.color.set(opt.key[0]);o.intensity=opt.key[1];}});
  console.log('LOG near='+near.toFixed(2)+' F='+F.toArray().map(v=>v.toFixed(2))+' lights='+[...(()=>{const a=[];scene.traverse(o=>{if(o.isLight)a.push(o.type+':'+o.intensity)});return a})()]);
  /* câmera */
  const C0=new THREE.Vector3(-F.x,-F.y,-F.z*-1);C0.set(-F.x,-F.y,-F.z);
  window.CAMSET=(t)=>{
   const e=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;const s=e(Math.min(1,t));
   const Q=new THREE.Vector3(0,opt.qy,0);const R0=Math.hypot(C0.x-Q.x,C0.z-Q.z);const Ql=new THREE.Vector3(Q.x,C0.y+(Q.y-C0.y)*opt.pk,Q.z);
   const az0=Math.atan2(C0.x-Q.x,C0.z-Q.z);const az=az0+(opt.az0+(opt.az1-opt.az0)*s)*Math.PI/180;const R=R0-opt.dolly*s;
   const pos=new THREE.Vector3(Q.x+Math.sin(az)*R,C0.y+opt.rise*s,Q.z+Math.cos(az)*R);
   const qId=new THREE.Quaternion();const q=qId.clone().setFromAxisAngle(new THREE.Vector3(0,1,0),(opt.az0+(opt.az1-opt.az0)*s)*Math.PI/180);  // órbita pura: a câmera gira o mesmo ângulo em que se desloca (não re-centraliza no Dudu, o que expunha a borda quando ele está fora do centro)
   if(opt.nodal)camera.position.copy(C0);else camera.position.copy(pos);
   const zm=opt.nodal?opt.zoom+(opt.zoom1-opt.zoom)*s:ZM;camera.quaternion.copy(q);camera.fov=2*Math.atan(th0/asp/zm)*180/Math.PI;camera.aspect=opt.vert?9/16:asp;camera.updateProjectionMatrix();};
 },{hfov:62,far:16,zFoot:6.6,dFoot:.2275,fx:600,fy:505,thr:+(process.env.THR||(process.env.NODAL?100:.14)),cols:240,rows:135,face:0,qy:1.0,az0:0,az1:+(process.env.AZ1||3.5),dolly:+(process.env.DOLLY||.8),rise:.04,pk:+(process.env.PK||0),vert:V,dus:+(process.env.DUS||.87),zoom:+(process.env.ZOOM||1.04),zoom1:+(process.env.ZOOM1||1.04),nodal:+(process.env.NODAL||0),hemi:[0xffcf9e,0x3a2420,+(process.env.HEMI||.62)],key:[0xffc58a,+(process.env.KEY||.8)]});
 const frames=only||Array.from({length:NF},(_,i)=>i);
 let done=0,last=-1;
 for(const i of frames){
  while(last<i){await p.evaluate(()=>window.__vstep(1,false));last++;}
  await p.evaluate((t)=>{CAMSET(t);renderer.render(scene,camera);},i/(NF-1));
  const el=await p.$('#stage');await el.screenshot({path:`${OUT}/f_${String(i).padStart(4,'0')}.jpg`,type:'jpeg',quality:92});
  if(++done%30===0)console.log('LOG frame',i);
 }
 await b.close();})();
