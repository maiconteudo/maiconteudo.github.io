/* ===== DIRETOR: câmera orbital, partículas contra-giro, HUD, legendas, loop ===== */
const $=id=>document.getElementById(id);
window.VERT=/[?&]v=1/.test(location.search);if(window.VERT)document.documentElement.classList.add('vert');
window.PANE=/[?&]pane=1/.test(location.search);if(window.PANE)document.documentElement.classList.add('pane');
window.PGE=((location.search.match(/[?&]p=(\w+)/)||[])[1])||'';if(window.PGE)document.documentElement.classList.add('p_'+window.PGE);
const VK=window.PANE?1.4:1.9;
/* ---------- câmera ---------- */
const CAMS={f:[new Sp(0,12,8),new Sp(1,12,8),new Sp(0,12,8)],az:new Sp(0,7,5.5),el:new Sp(.1,7,5.5),d:new Sp(4,7,5.5),fov:new Sp(40,12,8),dutch:new Sp(0,9,6)};
const CAMT={at:[0,1,0],h:1,sx:0,sy:0,rate:0,dRate:0,fRate:0,azT:0,dT:4,fovT:40};
window.shake=0;let azPrev=0,azRateS=0;
function focusPos(at,h){if(!at)return[0,1,0];if(typeof at==='function')return at();if(Array.isArray(at))return at;if(at.S)return[at.S.x,at.S.y+(h===undefined?1:h),at.S.z];return[0,1,0];}
function shot(o){o=o||{};
  if(o.set&&(!window.CURSET||window.CURSET.name!==o.set)){useSet(o.set);o.cut=true;}
  const f=focusPos(o.at,o.h===undefined?1:o.h);
  CAMT.at=o.at;CAMT.h=o.h===undefined?1:o.h;CAMT.sx=o.sx||0;CAMT.sy=o.sy||0;CAMT.rate=o.rate||0;CAMT.dRate=o.dRate||0;
  CAMT.azT=(o.az===undefined?0:o.az)*D;CAMT.dT=o.d||4;CAMT.fovT=o.fov||40;
  const k=o.k||[7,5.5],kf=o.kf||[12,8];
  CAMS.az.k=CAMS.el.k=CAMS.d.k=k[0];CAMS.az.c=CAMS.el.c=CAMS.d.c=k[1];CAMS.f.forEach(s=>{s.k=kf[0];s.c=kf[1];});
  CAMS.az.t=CAMT.azT;CAMS.el.t=(o.el===undefined?8:o.el)*D;CAMS.d.t=CAMT.dT;CAMS.fov.t=CAMT.fovT;CAMS.dutch.t=(o.dutch||0)*D;
  if(o.cut!==false){CAMS.f.forEach((s,i)=>s.snap(f[i]+(i===1?CAMT.sy:0)));CAMS.az.snap(CAMT.azT);CAMS.el.snap(CAMS.el.t);CAMS.d.snap(CAMT.dT);CAMS.fov.snap(CAMT.fovT);CAMS.dutch.snap(CAMS.dutch.t);azPrev=CAMT.azT;azRateS=0;}
  if(o.shake)window.shake=o.shake;
  if(o.flash)flash(o.flash);
}
const _fw=new THREE.Vector3(),_rt=new THREE.Vector3();
function stepCam(dt,t){
  CAMT.azT+=CAMT.rate*D*dt;CAMT.dT+=CAMT.dRate*dt;CAMS.az.t=CAMT.azT;CAMS.d.t=CAMT.dT;
  const f=focusPos(CAMT.at,CAMT.h);CAMS.f[0].t=f[0];CAMS.f[1].t=f[1]+CAMT.sy;CAMS.f[2].t=f[2];
  const fx=CAMS.f[0].step(dt),fy=CAMS.f[1].step(dt),fz=CAMS.f[2].step(dt),az=CAMS.az.step(dt),el=CAMS.el.step(dt),d=CAMS.d.step(dt);let fv=CAMS.fov.step(dt),du=CAMS.dutch.step(dt);const XX=window.CAMX;if(XX){fv*=XX.fov;du+=XX.roll;}const dX=XX?d*XX.dist:d;
  azRateS+=((az-azPrev)/Math.max(dt,1e-3)-azRateS)*(1-Math.exp(-dt*6));azPrev=az;
  window.shake*=Math.pow(.02,dt);
  const ce=Math.cos(el);
  camera.position.set(fx+Math.sin(az)*ce*dX+.05*Math.sin(t*.5)+window.shake*.07*Math.sin(t*70),fy+Math.sin(el)*dX+.03*Math.sin(t*.7)+window.shake*.07*Math.cos(t*83),fz+Math.cos(az)*ce*dX);
  let lx=fx,ly=fy,lz=fz;if(XX){lx+=XX.dx;ly+=XX.dy;camera.position.x+=XX.dx;camera.position.y+=XX.dy;}
  if(CAMT.sx){_rt.set(Math.cos(az),0,-Math.sin(az));lx+=_rt.x*CAMT.sx;lz+=_rt.z*CAMT.sx;camera.position.x+=_rt.x*CAMT.sx;camera.position.z+=_rt.z*CAMT.sx;}
  camera.up.set(Math.sin(du),Math.cos(du),0);camera.lookAt(lx,ly,lz);
  if(window.VERT)fv=2*Math.atan(Math.tan(fv*D/2)*VK)/D;
  if(Math.abs(camera.fov-fv)>.01){camera.fov=fv;camera.updateProjectionMatrix();}
  const S=window.CURSET;if(S&&S.sunOff){dl.target.position.set(fx,0,fz);dl.position.set(fx+S.sunOff[0],S.sunOff[1],fz+S.sunOff[2]);}
}
/* ---------- partículas que giram contra a câmera ---------- */
const PART={N:340,pts:null,seed:[],style:{c:0xfff0c0,s:.08,kind:'dust'},
 init(){const g=new THREE.BufferGeometry(),pos=new Float32Array(this.N*3),r=rnd(77);
  for(let i=0;i<this.N;i++)this.seed.push({r:1.6+Math.pow(r(),.7)*11,th:r()*TAU,y:r()*6.4,sp:.4+r()*1,ph:r()*6,big:r()<.12});
  g.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const m=new THREE.PointsMaterial({size:.09,map:glowTex([[0,'rgba(255,255,255,1)'],[.35,'rgba(255,255,255,.55)'],[1,'rgba(255,255,255,0)']]),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.95,fog:false,color:0xfff0c0});
  this.pts=new THREE.Points(g,m);this.pts.frustumCulled=false;this.pts.renderOrder=5;scene.add(this.pts);},
 setStyle(s){this.style=s||this.style;this.pts.material.color.set(this.style.c);this.pts.material.size=this.style.s*1.4;},
 update(dt,t,focus){const p=this.pts.geometry.attributes.position.array,st=this.style;
  // sentido contrário ao giro da câmera (e um giro base lento sempre oposto)
  const w=azRateS*1.7+(Math.abs(azRateS)<.1?.14:0);
  for(let i=0;i<this.N;i++){const s=this.seed[i];s.th+=w*dt*(.6+s.r*.07)+dt*.08*(i%2?1:-1)*0;
    s.y+=(st.kind==='dust'?.12:-.35)*s.sp*dt;if(s.y>6.6)s.y-=6.6;if(s.y<0)s.y+=6.6;
    const sw=st.kind==='leaf'?Math.sin(t*1.7+s.ph)*.35:Math.sin(t*.6+s.ph)*.12;
    p[i*3]=focus[0]+Math.cos(s.th)*s.r+sw;p[i*3+1]=s.y+.15;p[i*3+2]=focus[2]+Math.sin(s.th)*s.r;}
  this.pts.geometry.attributes.position.needsUpdate=true;}};
PART.init();
/* ---------- HUD ---------- */
let MONEY=0,MONEYT=0;
function setMoney(v,on){MONEYT=v;if(on!==undefined)$('money').classList.toggle('on',on);}
function moneyShow(on){$('money').classList.toggle('on',on);}
function moneyPop(txt,col){const p=$('pop');p.textContent=txt;p.style.color=col||'#7be36a';p.classList.remove('go');void p.offsetWidth;p.classList.add('go');
  if(col&&col!=='#7be36a'){const m=$('money');m.classList.remove('hit');void m.offsetWidth;m.classList.add('hit');}}
function stepMoney(dt){if(MONEY!==MONEYT){const d=MONEYT-MONEY;MONEY+=Math.sign(d)*Math.max(1,Math.abs(d)*Math.min(1,dt*5));if(Math.abs(MONEYT-MONEY)<1.5)MONEY=MONEYT;MONEY=Math.round(MONEY);}
  $('mv').innerHTML=MONEY+'<i>/ 500</i>';$('mb').style.width=clamp(MONEY/500*100,0,100)+'%';}
function bicoBadge(n,label){const b=$('bico');if(!n){b.classList.remove('on');return;}$('bn').textContent='BICO '+n+'/5';$('bt').textContent=label;b.classList.add('on');}
function chapter(n,label,sec){$('cn').textContent=n;$('ct').textContent=label;$('ct').style.fontSize='calc(var(--u)*'+Math.min(17,150/label.length).toFixed(1)+')';const c=$('chap');c.classList.remove('on');void c.offsetWidth;c.style.animationDuration=(sec||2.4)+'s';c.classList.add('on');sfx('whoosh',.8);}
function onomato(text){const e=$('sfxT');e.textContent=text;e.classList.remove('go');void e.offsetWidth;e.classList.add('go');}
function flash(a){const f=$('flash');f.style.transition='none';f.style.opacity=a||.9;void f.offsetWidth;f.style.transition='opacity .25s';f.style.opacity=0;}
let CAP=null;
function showCap(text,dur,label,th){$('cap').classList.toggle('th',!!th);const words=text.split(' '),wt=words.map(w=>w.length+2),sum=wt.reduce((a,b)=>a+b,0);let acc=0;const starts=wt.map(x=>{const s=acc/sum*(dur*.94);acc+=x;return s});
  // legenda em blocos curtos (até ~34 caracteres, quebra em pontuação): 1 linha por vez
  const chunk=[];let c=0,len=0;words.forEach((w,i)=>{if(i>0&&(len+w.length+1>34||(/[.!?,;:…]$/.test(words[i-1])&&len>12))){c++;len=0;}chunk.push(c);len+=w.length+1;});
  $('cap').innerHTML=words.map(w=>`<span>${w}</span>`).join(' ');CAP={t0:simT,dur,starts,chunk,spans:[...$('cap').children],idx:-2};}
function stepCap(){if(!CAP)return;const t=simT-CAP.t0;let idx=-1;for(let i=0;i<CAP.starts.length;i++)if(t>=CAP.starts[i])idx=i;
  if(idx!==CAP.idx){CAP.idx=idx;const ck=idx>=0?CAP.chunk[idx]:-1;CAP.spans.forEach((s,i)=>s.classList.toggle('show',CAP.chunk[i]===ck));}
  if(t>CAP.dur+.25){$('cap').innerHTML='';CAP=null;}}
function endCard(on){$('end').classList.toggle('on',on);}
/* ---------- animações por tempo ---------- */
const TICKERS=[];
function anim(dur,fn,ease){const t0=simT;return new Promise(res=>{TICKERS.push({t0,dur,fn,res,ease:ease||(x=>x)});});}
function stepTickers(dt){for(let i=TICKERS.length-1;i>=0;i--){const k=TICKERS[i],u=clamp((simT-k.t0)/k.dur,0,1);k.fn(k.ease(u),u,dt);if(u>=1){TICKERS.splice(i,1);k.res();}}}
const everyFrame=[];

/* ---------- anti-colisão: personagens nunca atravessam um ao outro ---------- */
window.SEP={on:true,R:.5};
function separate(dt){
  if(!SEP.on)return;
  const L=CHARS.filter(c=>c.root.visible&&!c.S.noSep&&!c.S.frozen);
  for(let it=0;it<3;it++)for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){
    const a=L[i].S,b=L[j].S;if(Math.abs((a.y||0)-(b.y||0))>.8)continue;
    let dx=b.x-a.x,dz=b.z-a.z,d=Math.hypot(dx,dz);
    if(d<SEP.R){if(d<1e-3){dx=1;dz=0;d=1;}const k=(SEP.R-d)*.5*.6/d;
      a.x-=dx*k;a.z-=dz*k;b.x+=dx*k;b.z+=dz*k;if(a.px!==undefined){a.px-=dx*k;a.pz-=dz*k;}if(b.px!==undefined){b.px+=dx*k;b.pz+=dz*k;}
      L[i].root.position.x=a.x;L[i].root.position.z=a.z;L[j].root.position.x=b.x;L[j].root.position.z=b.z;}}
}
window.__qalog=window.__qalog||[];
function qaCheck(t){
  const L=CHARS.filter(c=>c.root.visible);const cp=camera.position;
  for(let i=0;i<L.length;i++){const a=L[i].S;
    const dc=Math.hypot(a.x-cp.x,a.z-cp.z);
    if(dc<.55&&cp.y>.1&&cp.y<2.2)window.__qalog.push([+t.toFixed(2),'cam-dentro',(L[i].o&&(L[i].o.name||L[i].o.label))||i,+dc.toFixed(2),[+cp.x.toFixed(2),+cp.z.toFixed(2)],[+a.x.toFixed(2),+a.z.toFixed(2)]]);
    for(let j=i+1;j<L.length;j++){const b=L[j].S;if(Math.abs((a.y||0)-(b.y||0))>.8)continue;const d=Math.hypot(a.x-b.x,a.z-b.z);
      if(d<.42)window.__qalog.push([+t.toFixed(2),'personagens',((L[i].o&&(L[i].o.name||L[i].o.label))||i)+'+'+((L[j].o&&(L[j].o.name||L[j].o.label))||j),+d.toFixed(2)]);}}
}
/* ---------- loop ---------- */
const CHARS=[];function regChar(C){CHARS.push(C);return C;}
function frame(dt){
  simT+=dt;tickWaiters();
  const t=simT;
  for(const C of CHARS)if(C.root.visible)stepChar(C,dt);
  stepTickers(dt);for(const f of everyFrame)f(dt,t);
  separate(dt);
  stepCam(dt,t);
  if(window.__qaOn)qaCheck(t);
  const f0=[CAMS.f[0].v,CAMS.f[1].v,CAMS.f[2].v];
  for(const C of CHARS)if(C.root.visible)updateRig(C,t,dt);
  if(window.CURSET&&window.CURSET.tick)window.CURSET.tick(t,dt);
  if(window.gagTick)window.gagTick(t,dt);
  clouds.forEach((c,i)=>{c.position.x+=dt*(1.2+(i%3)*.5);if(c.position.x>150)c.position.x=-150;});
  PART.update(dt,t,f0);stepCap();stepMoney(dt);if(window.NARR_TICK)NARR_TICK(dt,t);
  if(!window.__nr)renderer.render(scene,camera);
}
let lastN=performance.now();window.__freeze=false;
function tick(n){const dt=Math.min(.05,(n-lastN)/1000);lastN=n;if(!window.__freeze)frame(dt);requestAnimationFrame(tick);}
window.__vstep=async function(n,render){window.__freeze=true;const AM=window.__am=window.__am||new Map();
  for(let i=0;i<n;i++){window.__nr=!(render&&i===n-1);frame(window.__dt||1/30);await new Promise(r=>setTimeout(r,0));
    for(const a of document.getAnimations()){if(!AM.has(a))AM.set(a,simT);a.pause();a.currentTime=(simT-AM.get(a))*1000;}}
  window.__nr=false;};
function resize(){const w=stage.clientWidth,h=stage.clientHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();stage.style.setProperty('--u',(w/100)+'px');}
new ResizeObserver(resize).observe(stage);resize();
