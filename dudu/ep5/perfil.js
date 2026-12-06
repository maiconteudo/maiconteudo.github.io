const {chromium}=require('playwright');
(async()=>{const frames=process.argv[2].split(',').map(Number);
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:400,height:400},deviceScaleFactor:3});
 await p.route('**/three.min.js',r=>r.fulfill({path:__dirname+'/three.min.js',contentType:'application/javascript'}));
 await p.addInitScript(()=>{window.__freeze=true;window.__maxPR=3;let a=1234567;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};});
 await p.goto('file://'+__dirname+'/index.html');await p.waitForFunction(()=>window.__ready);await p.waitForTimeout(1500);
 await p.addStyleTag({content:'.stage{width:400px!important;aspect-ratio:1/1!important}#cap,#clock,#sfxT,#fl,#clima,#end,#th{display:none!important}'});
 await p.waitForTimeout(300);
 const el=await p.$('#stage');let cur=0;
 for(const F of frames){let n=F-cur-1;while(n>0){const k=Math.min(n,150);await p.evaluate(k=>window.__vstep(k,false),k);n-=k;}
  await p.evaluate(()=>window.__vstep(1,true));cur=F;
  await p.evaluate(()=>{
   const keep=new Set();dudu.root.traverse(o=>keep.add(o));let q=dudu.root;while(q){keep.add(q);q=q.parent;}
   scene.traverse(o=>{if(o.isLight)keep.add(o);});
   const hide=o=>{if(o.isLight||keep.has(o)&&!(o.children&&o.children.length&&o!==dudu.root&&!isAnc(o)))return;};
   const isAnc=o=>{let f=false;o.traverse(x=>{if(x===dudu.root)f=true});return f};
   for(const o of scene.children){if(o.isLight)continue;if(o===dudu.root||isAnc(o))continue;o.visible=false;}
   // chars of others
   for(const c of CHARS)if(c!==dudu)c.root.visible=false;
   scene.fog=null;
   const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');const g=x.createRadialGradient(256,230,20,256,256,380);g.addColorStop(0,'#ffe27a');g.addColorStop(.55,'#ffb42e');g.addColorStop(1,'#ff7a1a');x.fillStyle=g;x.fillRect(0,0,512,512);
   scene.background=new THREE.CanvasTexture(c);
   const hp=new THREE.Vector3();dudu.head.getWorldPosition(hp);
   const qq=new THREE.Quaternion();dudu.root.getWorldQuaternion(qq);const f=new THREE.Vector3(0,0,1).applyQuaternion(qq);f.y=0;f.normalize();
   camera.fov=26;camera.aspect=1;camera.updateProjectionMatrix();
   camera.position.copy(hp).addScaledVector(f,3.15);camera.position.y=hp.y+.02;camera.lookAt(hp.x,hp.y-.02,hp.z);
   renderer.render(scene,camera);
  });
  await el.screenshot({path:'../out5/perfil_f'+F+'.jpg',type:'jpeg',quality:95});}
 await b.close();})();
