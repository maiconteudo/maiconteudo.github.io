/* ===== NARR — kit de narração do Dudu v2 (Ep.10+) =====
   Carregar DEPOIS de director.js. Sobrescreve showCap/stepCap/say (legenda karaokê + balão preso à cabeça)
   e acrescenta: nar() narrador, head() manchete serifada, tag(), stamp(), sign(), spot(), ghost() (dissolve), clear().
   Marcação no texto do roteiro: *palavra* = destaque dourado (números/R$ são dourados sozinhos). */
const NARR={on:true,nextWho:undefined,thinker:null,bub:true,
 col:{tiao:'#d6eeff',neide:'#ff8fc6',ze:'#ffd27a',marcao:'#a8d0ff',lia:'#ffe36b',vera:'#8fe6cd'},
 bubCol:{tiao:'#ffffff',neide:'#ff9fcf',ze:'#ffd27a',marcao:'#a8d0ff',lia:'#ffe680',vera:'#8fe6cd'}};
(function(){
 /* ?old=1 → comportamento antigo (Ep.8/9): legenda simples, sem balões/manchetes/gestos — usado nos testes "antes/depois" */
 if(/[?&]old=1/.test(location.search)){NARR.on=false;
  ['caption','bubble','head','headOff','tag','stamp','sign','signOff','spot','ghost','clear','price','priceEm','priceOff','notif','notifOff','list','listOff'].forEach(k=>NARR[k]=function(){});
  for(const k in SCRIPT)SCRIPT[k]=SCRIPT[k].replace(/\*/g,'');
  window.nar=function(id,o){o=o||{};const dur=VOICE.durs[id];window.__sfxlog.push(['voice',+simT.toFixed(3),id]);showCap(SCRIPT[id],dur,'');return sleep(dur+(o.pad===undefined?.1:o.pad));};
  return;}
 const st=document.getElementById('stage');
 document.documentElement.classList.add('nr-on');if(!window.VERT)document.documentElement.classList.add('horiz');
 const root=document.createElement('div');root.id='nr';
 root.innerHTML='<div id="nspot"></div><div id="nhead"><b></b><i></i></div><div id="nsign"><u></u><b><s></s><span></span></b><i></i></div><div id="nprice"><u>R$</u><b></b><s></s></div><div id="nnotif"><i></i><div><u></u><b></b></div></div><div id="nlist"><div class="in"></div></div><div id="nstamp"></div><div id="ncap"></div>';
 st.insertBefore(root,document.getElementById('end')||null);
 const ghost=document.createElement('canvas');ghost.id='ghost';st.insertBefore(ghost,renderer.domElement.nextSibling);
 const cap=root.querySelector('#ncap'),hd=root.querySelector('#nhead'),sg=root.querySelector('#nsign'),sp=root.querySelector('#nstamp'),spot=root.querySelector('#nspot'),pr=root.querySelector('#nprice'),nt=root.querySelector('#nnotif'),ls=root.querySelector('#nlist');
 /* ---------- legenda karaokê ---------- */
 let CP=null;
 function parse(text){const out=[];let inK=false;
  for(const raw of text.split(/\s+/).filter(Boolean)){let w=raw,k=inK;
   if(w[0]==='*'){inK=true;k=true;w=w.slice(1);}
   const mm=w.match(/^(.*?)\*([.,!?…;:]*)$/);if(mm){w=mm[1]+mm[2];inK=false;k=true;}
   if(/\d/.test(w)||/^R\$/.test(w))k=true;
   out.push({w,k});}
  return out;}
 function chunkify(ws,max){
  const n=ws.length,ch=new Array(n).fill(0),cl=(a,b)=>{let l=0;for(let i=a;i<=b;i++)l+=ws[i].w.length+1;return l;};let s=0,c=0;
  while(s<n){
   if(cl(s,n-1)<=max){for(let i=s;i<n;i++)ch[i]=c;break;}
   let e=s;while(e+1<n&&cl(s,e+1)<=max)e++;
   let b=e;for(let i=e;i>=s;i--){if(/[.!?…;:,]$/.test(ws[i].w)&&cl(s,i)>=max*.4){b=i;break;}}
   if(b===e){while(b>s&&ws[b].w.replace(/[^a-záàâãéêíóôõúüç]/gi,'').length<=2)b--;}
   for(let i=s;i<=b;i++)ch[i]=c;s=b+1;c++;}
  return ch;}
 /* números escritos em algarismos são FALADOS por extenso: o peso é o nº de sílabas da fala (senão a legenda adianta/atrasa o resto da frase) */
 const NUMW={'1937':11,'1982':11,'9,99':9};
 function weights(ws){return ws.map(o=>{const raw=o.w.replace(/[.,;:!?…]+$/,''),s=o.w.toLowerCase().replace(/[^a-záàâãéêíóôõúüç]/g,'');let v;
   if(NUMW[raw]!==undefined)v=NUMW[raw]+.9;else if(/^R\$$/.test(raw))v=.25;else if(/\d/.test(raw))v=raw.replace(/\D/g,'').length*2+.4;
   else{const m=s.match(/[aeiouáàâãéêíóôõúü]+/g);v=(m?m.length:1)+.4+Math.min(s.length,12)*.04;}
   if(/[.!?…]$/.test(o.w))v+=.9;else if(/[,;:]$/.test(o.w))v+=.45;return v;});}
 /* início de cada palavra: proporcional às sílabas, "grudado" nos vales do envelope real da voz */
 function align(ws,id,dur){
  const wt=weights(ws),tot=wt.reduce((a,b)=>a+b,0);let t0=0,t1=dur,sm=null;
  const env=window.VOICE&&VOICE.env&&id!==undefined?VOICE.env[id]:null;
  if(env&&env.length>6){sm=env.map((v,i)=>(env[Math.max(0,i-1)]+2*v+env[Math.min(env.length-1,i+1)])/4);
   const mx=Math.max.apply(null,sm),th=mx*.1;let a=0;while(a<sm.length-1&&sm[a]<th)a++;let b=sm.length-1;while(b>a&&sm[b]<th)b--;
   t0=a/30;t1=Math.min(dur,(b+1)/30);if(t1-t0<.2){t0=0;t1=dur;}}
  const s=[];let acc=0;
  for(let i=0;i<ws.length;i++){let t=t0+(t1-t0)*acc/tot;acc+=wt[i];
   if(sm&&i>0){const c=Math.round(t*30);let best=c,bv=sm[clamp(c,0,sm.length-1)];
    for(let j=c-3;j<=c+3;j++){if(j<0||j>=sm.length)continue;if(sm[j]<bv*.85){bv=sm[j];best=j;}}t=best/30;}
   if(i>0&&t<s[i-1]+.07)t=s[i-1]+.07;s.push(t);}
  return s.map(t=>Math.max(0,t-.04));}
 NARR.caption=function(text,dur,o){o=o||{};
  const ws=parse(text),chunk=chunkify(ws,window.VERT?50:66),nCh=chunk[chunk.length-1]+1;
  cap.className=(o.th?'th ':'')+(o.who?'who':'');cap.style.setProperty('--cc',o.col||'#fff');
  let html='';for(let c=0;c<nCh;c++)html+='<div class="ch">'+ws.map((x,i)=>chunk[i]===c?'<span class="w p'+(x.k?' k':'')+'">'+x.w+'</span> ':'').join('')+'</div>';
  cap.innerHTML=html;
  CP={t0:simT,dur,starts:align(ws,o.id,dur),chunk,chEls:[...cap.children],spans:[...cap.querySelectorAll('.w')],cur:-2};};
 function tickCap(){if(!CP)return;const t=simT-CP.t0;let idx=-1;for(let i=0;i<CP.starts.length;i++)if(t>=CP.starts[i])idx=i;
  if(idx!==CP.cur){CP.cur=idx;const ck=idx>=0?CP.chunk[idx]:(t>=CP.starts[0]-.15?0:-1);
   CP.chEls.forEach((e,i)=>e.classList.toggle('on',i===ck));CP.spans.forEach((s,i)=>{s.classList.toggle('p',i>idx);s.classList.toggle('c',i===idx);});}
  if(t>CP.dur+.3){cap.innerHTML='';CP=null;}}
 /* ---------- balões presos à cabeça ---------- */
 const BUB=[],V=new THREE.Vector3(),V2=new THREE.Vector3();
 NARR.bubble=function(C,text,o){o=o||{};if(!o.keep)BUB.forEach(b=>{if(!b.out)b.until=simT;});const el=document.createElement('div');el.className='bub'+(o.th?' th':'');
  const nm=C.o&&C.o.name;el.style.setProperty('--bc',o.col||NARR.bubCol[nm]||'#fff');
  el.innerHTML='<div class="bin">'+text.replace(/\*/g,'')+'</div>'+(o.th?'<div class="dots"><i></i><i></i></div>':'');
  root.appendChild(el);const b={el,bin:el.firstChild,C,until:simT+(o.dur||2),x:null,y:null,dx:o.dx||0,out:false,rm:0};BUB.push(b);sfx('pop',.5);return b;};
 function tickBub(dt){if(!BUB.length)return;const W=st.clientWidth,H=st.clientHeight;camera.updateMatrixWorld();
  for(let i=BUB.length-1;i>=0;i--){const b=BUB[i];
   if(!b.out&&simT>=b.until){b.out=true;b.el.classList.add('out');b.rm=simT+.24;}
   if(b.out&&simT>=b.rm){b.el.remove();BUB.splice(i,1);continue;}
   const C=b.C;if(!C.root.visible){b.el.style.display='none';continue;}
   C.head.getWorldPosition(V);V2.copy(V);V2.y+=.30*(C.o.scale||1);V.project(camera);V2.project(camera);
   if(V.z>1){b.el.style.display='none';continue;}b.el.style.display='';
   const px=(V.x*.5+.5)*W,py=(-V.y*.5+.5)*H,rad=Math.abs(py-(-V2.y*.5+.5)*H);
   if(px<-W*.04||px>W*1.04||py<-H*.08||py>H*1.25){b.el.style.display='none';continue;}b.el.style.display='';
   const bw=b.bin.offsetWidth,bh=b.bin.offsetHeight,m=W*.035,gap=rad*(b.el.classList.contains('th')?2.1:1.75);
   let cx=clamp(px+b.dx*W,bw/2+m,W-bw/2-m),by=Math.max(py-gap,bh+H*.035);
   if(b.x===null){b.x=cx;b.y=by;}else{const k=1-Math.exp(-dt*16);b.x+=(cx-b.x)*k;b.y+=(by-b.y)*k;}
   b.el.style.transform='translate('+b.x.toFixed(1)+'px,'+b.y.toFixed(1)+'px)';
   const tx=clamp(px-(b.x-bw/2),bw*.16,bw*.84);b.el.style.setProperty('--tx',tx.toFixed(1)+'px');b.el.style.setProperty('--ox',(tx/bw*100).toFixed(1)+'%');
   b.el.style.setProperty('--sk',clamp((px-b.x)/Math.max(1,bw)*-28,-18,18).toFixed(1)+'deg');}}
 /* ---------- manchete serifada + etiqueta ---------- */
 let hdEnd=-1;
 NARR.head=function(text,o){o=o||{};hd.className='';void hd.offsetWidth;
  hd.children[0].textContent=text;hd.children[1].textContent=o.sub||'';hd.classList.toggle('sub0',!o.sub);
  hd.style.setProperty('--hc',{red:'#a3261a',ink:'#2a1d24',gold:'#8f6410',blue:'#1f4f8a',green:'#1f6b3a',cream:'#fff4df'}[o.col||'red']);
  if(o.col==='cream'){hd.style.setProperty('--hs','#2a1d24');hd.style.setProperty('--hw','.9');}else{hd.style.removeProperty('--hs');hd.style.removeProperty('--hw');}
  hd.style.top=o.y||'';hd.style.left=o.x||'';void hd.offsetWidth;hd.classList.add('on');hdEnd=simT+(o.dur||2.4);sfx('whoosh',.55);};
 NARR.headOff=function(){if(hdEnd>0){hd.classList.remove('on');hd.classList.add('out');hdEnd=-1;}};
 /* ---------- tags ---------- */
 const TAGS=[];
 NARR.tag=function(text,o){o=o||{};const el=document.createElement('div');el.className='ntag';el.textContent=text;root.appendChild(el);void el.offsetWidth;el.classList.add('on');
  if(o.head)el.classList.add('up');sfx('pop',.4);TAGS.push({el,C:o.C||null,P:o.P||null,head:!!o.head,x:o.x,y:o.y,dy:o.dy||0,until:simT+(o.dur||2.2),out:false,rm:0});};
 function tickTags(){if(!TAGS.length)return;const W=st.clientWidth,H=st.clientHeight;
  for(let i=TAGS.length-1;i>=0;i--){const t=TAGS[i];
   if(!t.out&&simT>=t.until){t.out=true;t.el.classList.remove('on');t.el.classList.add('out');t.rm=simT+.24;}
   if(t.out&&simT>=t.rm){t.el.remove();TAGS.splice(i,1);continue;}
   let x=(t.x||50)/100*W,y=(t.y||50)/100*H;
   if(t.C){if(!t.C.root.visible){t.el.style.display='none';continue;}t.el.style.display='';camera.updateMatrixWorld();if(t.head){t.C.head.getWorldPosition(V);V2.copy(V);V2.y+=.30*(t.C.o.scale||1);V.project(camera);V2.project(camera);x=(V.x*.5+.5)*W;y=(-V.y*.5+.5)*H-Math.abs((V.y-V2.y)*.5*H)*1.9+t.dy*H;}else{V.set(t.C.S.x,t.C.S.y,t.C.S.z).project(camera);x=(V.x*.5+.5)*W;y=(-V.y*.5+.5)*H+t.dy*H;}}
   else if(t.P){const p=typeof t.P==='function'?t.P():t.P;camera.updateMatrixWorld();V.set(p[0],p[1],p[2]).project(camera);x=(V.x*.5+.5)*W;y=(-V.y*.5+.5)*H+t.dy*H;}
   t.el.style.left=x.toFixed(1)+'px';t.el.style.top=y.toFixed(1)+'px';}}
 /* ---------- carimbo ---------- */
 let hitT=0;
 NARR.stamp=function(text,o){o=o||{};sp.textContent=text;sp.style.setProperty('--sc',o.col||'#d6342c');sp.style.setProperty('--sr',(o.rot===undefined?-11:o.rot)+'deg');sp.style.setProperty('--ss',o.size||1);
  sp.style.left=(o.x||50)+'%';sp.style.top=(o.y||44)+'%';
  if(o.onSign){const r=sg.getBoundingClientRect(),q=st.getBoundingClientRect();sp.style.left=((r.left-q.left+r.width*(o.ax===undefined?.6:o.ax))/q.width*100).toFixed(2)+'%';sp.style.top=((r.top-q.top+r.height*(o.ay===undefined?1:o.ay))/q.height*100).toFixed(2)+'%';}
  sp.classList.remove('on');void sp.offsetWidth;sp.classList.add('on');hitT=simT+.14;};
 /* ---------- placa com caixa de seleção ---------- */
 let sgEnd=-1;
 NARR.sign=function(o){o=o||{};sg.children[0].textContent=o.title||'';sg.children[1].children[1].textContent=o.label||'';sg.children[2].textContent=o.note||'';sg.children[2].style.display=o.note?'':'none';
  sg.classList.toggle('no',o.ok===false);sg.style.setProperty('--sy',o.y||'15%');sg.classList.remove('on','out');void sg.offsetWidth;sg.classList.add('on');sgEnd=simT+(o.dur||2.6);sfx('pop',.7);};
 NARR.signOff=function(){if(sgEnd>0){sg.classList.remove('on');sg.classList.add('out');sgEnd=-1;}};
 /* ---------- etiqueta de preço (o primeiro número vence) ---------- */
 let prEnd=-1;
 NARR.price=function(o){o=o||{};pr.children[1].textContent=o.int===undefined?'9':o.int;pr.children[2].textContent=o.cents===undefined?',99':o.cents;
  pr.style.setProperty('--px',(o.x===undefined?50:o.x)+'%');pr.style.setProperty('--py',(o.y===undefined?30:o.y)+'%');
  pr.classList.remove('on','out','em');void pr.offsetWidth;pr.classList.add('on');prEnd=o.dur?simT+o.dur:-1;sfx('pop',.6);};
 NARR.priceEm=function(on){pr.classList.toggle('em',on!==false);if(on!==false)sfx('pop',.35);};
 NARR.priceOff=function(){pr.classList.remove('on','em');pr.classList.add('out');prEnd=-1;};
 /* ---------- notificação de celular (banner que desce do topo) ---------- */
 let ntEnd=-1;
 NARR.notif=function(o){o=o||{};nt.children[1].children[0].textContent=o.app||'';nt.children[1].children[1].textContent=o.body||'';nt.style.setProperty('--ny',o.y||'3%');
  nt.classList.remove('on','out');void nt.offsetWidth;nt.classList.add('on');ntEnd=simT+(o.dur||3);sfx('chime',.8);};
 NARR.notifOff=function(){nt.classList.remove('on');nt.classList.add('out');ntEnd=-1;};
 /* recibo rolante: NARR.list({rows:[[nome,preço],...],dur,y,h,hot:[índices]}) — lista que sobe, legível mesmo no celular */
 let lsEnd=-1;
 NARR.list=function(o){o=o||{};const rows=o.rows||[],hot=o.hot||[],inn=ls.firstChild,rowU=window.VERT?3.4:2.6,lhU=o.h||(window.VERT?44:30);
  inn.innerHTML=rows.map((r,i)=>'<div'+(hot.indexOf(i)>=0?' class="hot"':'')+'><span>'+r[0]+'</span><i>'+r[1]+'</i></div>').join('');
  ls.style.setProperty('--lx',o.x||(window.VERT?'50%':'27%'));ls.style.setProperty('--ly',o.y||(window.VERT?'13%':'9%'));ls.style.setProperty('--lh',lhU);ls.style.setProperty('--ld',(o.dur||2.4)+'s');
  ls.style.setProperty('--lt',-Math.max(0,rows.length*rowU+1.2-lhU+(o.pad===undefined?1.5:o.pad)).toFixed(1));
  ls.className='';void ls.offsetWidth;ls.classList.add('on');lsEnd=o.keep?-1:simT+(o.dur||2.4)+(o.hold===undefined?.5:o.hold);sfx('whoosh',.4);};
 NARR.listOff=function(){if(ls.classList.contains('on')){ls.classList.remove('on');ls.classList.add('out');}lsEnd=-1;};
 /* ---------- holofote ---------- */
 let spEnd=-1,spP=null;
 NARR.spot=function(o){if(o===false||o===undefined&&false){spot.classList.remove('on');spot.classList.add('out');spEnd=-1;spP=null;return;}o=o||{};spP=o.P||null;
  spot.style.setProperty('--spx',(o.x===undefined?50:o.x)+'%');spot.style.setProperty('--spy',(o.y===undefined?50:o.y)+'%');spot.style.setProperty('--spr',(o.r===undefined?20:o.r)+'%');
  spot.classList.remove('out','on');void spot.offsetWidth;spot.classList.add('on');spEnd=o.dur?simT+o.dur:-1;};
 /* ---------- dissolve (fantasma): foto do último quadro some devagar sobre a cena nova ---------- */
 NARR.ghost=function(dur){renderer.render(scene,camera);const c=renderer.domElement;ghost.width=c.width;ghost.height=c.height;ghost.getContext('2d').drawImage(c,0,0);
  ghost.style.setProperty('--gd',(dur||.6)+'s');ghost.classList.remove('go');void ghost.offsetWidth;ghost.classList.add('go');sfx('whoosh',.5);};
 /* ---------- limpar tudo (troca de cena) ---------- */
 NARR.clear=function(){CP=null;cap.innerHTML='';BUB.splice(0).forEach(b=>b.el.remove());TAGS.splice(0).forEach(t=>t.el.remove());hd.className='';hdEnd=-1;sg.className='';sgEnd=-1;sp.className='';spot.className='';spEnd=-1;spP=null;pr.className='';prEnd=-1;nt.className='';ntEnd=-1;ls.className='';lsEnd=-1;ghost.classList.remove('go');};
 /* ---------- laço por quadro (chamado no fim do frame() do director) ---------- */
 window.NARR_TICK=function(dt,t){
  tickCap();tickBub(dt);tickTags();
  if(spP){const p=typeof spP==='function'?spP():spP;camera.updateMatrixWorld();V.set(p[0],p[1],p[2]).project(camera);spot.style.setProperty('--spx',((V.x*.5+.5)*100).toFixed(2)+'%');spot.style.setProperty('--spy',((-V.y*.5+.5)*100).toFixed(2)+'%');}
  if(hdEnd>0&&simT>=hdEnd)NARR.headOff();
  if(sgEnd>0&&simT>=sgEnd)NARR.signOff();
  if(spEnd>0&&simT>=spEnd)NARR.spot(false);
  if(prEnd>0&&simT>=prEnd)NARR.priceOff();
  if(ntEnd>0&&simT>=ntEnd)NARR.notifOff();
  if(lsEnd>0&&simT>=lsEnd)NARR.listOff();
  if(hitT&&simT>=hitT){hitT=0;window.shake=Math.max(window.shake||0,2);sfx('stamp',1);}};
 /* ---------- ganchos de fala ---------- */
 window.stepCap=function(){};
 window.showCap=function(text,dur,label,th){
  const L=window.__sfxlog[window.__sfxlog.length-1],id=L&&L[0]==='voice'?L[2]:undefined;
  const who=NARR.nextWho!==undefined?NARR.nextWho:(th?NARR.thinker:null),nm=who&&who.o&&who.o.name;
  NARR.caption(text,dur,{id,th:!!th,who:!!who&&!th,col:th?'#fff1b8':(who?(NARR.col[nm]||'#fff'):'#fff')});
  if(who&&NARR.bub)NARR.bubble(who,text,{dur:dur+.12,th:!!th});};
 const _say=window.say;
 window.say=function(C,id,opts){NARR.nextWho=C;if(C.S)C.S.lineText=window.SCRIPT&&SCRIPT[id];const r=_say(C,id,opts);NARR.nextWho=undefined;return r;};
 /* narrador: voz sem personagem (legenda branca com palavras douradas) */
 window.nar=function(id,o){o=o||{};const dur=VOICE.durs[id];window.__sfxlog.push(['voice',+simT.toFixed(3),id]);
  NARR.nextWho=null;if(!o.nocap)showCap(SCRIPT[id],dur,'');NARR.nextWho=undefined;
  return sleep(dur+(o.pad===undefined?.1:o.pad));};
})();
