// uso: [VERT=1] K=A node thumb10.js out.jpg   (Ep.10 — thumbs SEM texto; configs em thumbs10.json: conceitos A recibo · B carrinho · C mãe)
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const V=process.env.VERT?1:0;const DSF=+(process.env.DSF||3);
 const ALL=JSON.parse(fs.readFileSync(process.env.CFG||(__dirname+'/thumbs10.json'),'utf8'));const C=Object.assign({k:process.env.K||'A'},ALL[process.env.K||'A']);
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:V?{width:360,height:640}:{width:640,height:360},deviceScaleFactor:DSF});
 p.on('pageerror',e=>console.log('PE',e.message));p.on('console',m=>{if(m.type()==='error')console.log('CE',m.text())});
 await p.route('**/three.min.js',r=>r.fulfill({path:__dirname+'/three.min.js',contentType:'application/javascript'}));
 await p.addInitScript(()=>{Object.defineProperty(window,'__freeze',{get:()=>true,set:()=>{},configurable:true});window.__maxPR=3;let a=1234567;Math.random=function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};});
 await p.goto('file://'+__dirname+'/index.html?only=sZ'+(V?'&v=1':''));await p.waitForFunction(()=>window.__ready);
 await p.evaluate(()=>Promise.all([document.fonts.load('700 20px Fredoka'),document.fonts.load('500 20px Fredoka'),document.fonts.load('20px Anton')]).then(()=>document.fonts.ready)).catch(()=>{});await p.waitForTimeout(1200);
 await p.addStyleTag({content:'.hud9,#conta,#pao,#cafe,#truque,#fato,#cap,#sfxT,#chap,#end,#rew,#stamp,#pop,#money{display:none!important}'});
 await p.evaluate(()=>window.__vstep(20,false));
 await p.evaluate(([V,C])=>stageThumb(V,C),[V,C]);
 await p.evaluate(()=>window.__vstep(14,false));
 await p.evaluate(()=>window.__vstep(1,true));
 const el=await p.$('#stage');const out=process.argv[2],png=/\.png$/i.test(out);
 await el.screenshot(png?{path:out,type:'png'}:{path:out,type:'jpeg',quality:94});
 /* MASKOUT=arquivo.png → 2ª passada: personagens (+ recibo/pão) em BRANCO e todo o resto em PRETO (máscara p/ desfocar o fundo e gerar o recorte) */
 if(process.env.MASKOUT){
  await p.evaluate(()=>{
   const keep=[DU.root,typeof NE!=='undefined'?NE.root:null,window.REC,window.PAO].filter(Boolean);
   const inKeep=o=>{if(o===DU.blob||(typeof NE!=='undefined'&&o===NE.blob))return false;for(let q=o;q;q=q.parent)if(keep.includes(q))return true;return false;};
   scene.background=new THREE.Color(0x000000);scene.fog=null;renderer.setClearColor(0x000000,1);
   scene.traverse(o=>{if(!o.material)return;const c=inKeep(o)?0xffffff:0x000000;
    const mk=m=>{const side=m.side===undefined?THREE.FrontSide:m.side;
     if(o.isSprite)return c===0xffffff?new THREE.SpriteMaterial({color:0xffffff,map:m.map,transparent:true,depthWrite:false}):new THREE.SpriteMaterial({color:0x000000,map:m.map,transparent:true,depthWrite:false});
     if(o.isLine||o.isLineSegments)return new THREE.LineBasicMaterial({color:c});
     if(o.isPoints)return new THREE.PointsMaterial({color:c,size:m.size||1});
     return new THREE.MeshBasicMaterial({color:c,side,skinning:!!o.isSkinnedMesh});};
    o.material=Array.isArray(o.material)?o.material.map(mk):mk(o.material);});
   renderer.render(scene,camera);});
  await el.screenshot({path:process.env.MASKOUT,type:'png'});
 }
 await b.close();})();
