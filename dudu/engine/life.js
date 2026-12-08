/* ===== LIFE — camada de "vida" da animação (Ep.10+) =====
   Opcional: só existe se o episódio carregar life.js (Ep.8/9 continuam idênticos). Carregar DEPOIS de director.js/acts.js.
   Personagens: troca de peso (pés plantados), gestos de mão no ritmo da fala (por tipo de frase), reações de quem ouve,
   olhos que saltam (sacadas) + piscada junto, antecipação ao começar andar/apontar.
   Câmera: empurrão lento por plano, "punch" de zoom nas piadas, respiração de câmera na mão. Tudo determinístico (simT + Math.random semeado). */
const LIFE={on:true,shot0:0,push:.012,pushMax:.1,p:0,pa:.1,roll:0};
window.LIFE=LIFE;
window.CAMX={fov:1,roll:0,dist:1,dx:0,dy:0};
(function(){
 if(/[?&]old=1/.test(location.search)){LIFE.on=false;LIFE.gesture=LIFE.punch=function(){};return;}
 const R=()=>Math.random(),pick=a=>a[Math.floor(R()*a.length)];
 const G={
  palms:{uL:-54,fL:-102,uR:54,fR:102,htilt:5,by:-5,ba:-7},
  explain:{uR:46,fR:122,htilt:-3,lean:2,by:-2},
  point:{uR:82,fR:100,lean:4,by:-3,ba:6},
  chop:u=>u<.45?{uR:98,fR:124,lean:-2,by:-3}:{uR:30,fR:44,lean:5,by:-1,ba:8},
  shrug:{uL:-50,fL:-76,uR:50,fR:76,htilt:8,by:-6,ba:9},
  hands:{uL:-112,fL:-162,uR:112,fR:162,by:-9,ba:-10,eo:1.25},
  chest:{uR:22,fR:150,htilt:6,by:-3,lean:-2},
  nod:{sy:.974,htilt:-2,by:-3},
  tilt:{htilt:10,by:-7,ba:-9}};
 const POOL={q:['palms','tilt','shrug','explain','chest'],x:['chop','point','hands','explain'],e:['shrug','tilt','nod'],n:['explain','point','palms','nod','chest','tilt']};
 const modeOf=t=>{t=(t||'').trim();return/\?$/.test(t)?'q':/!$/.test(t)?'x':/(…|\.\.\.)$/.test(t)?'e':'n';};
 const mirror=P=>{const o={};for(const k in P){if(k==='uR'||k==='fR'){o[k==='uR'?'uL':'fL']=-P[k];}else if(k==='htilt')o[k]=-P[k];else o[k]=P[k];}return o;};
 const mk=C=>({wsp:R()*6.28,wsw:6.28/(5+R()*3.5),gCool:0,g:null,ePrev:0,env0:-1,gForce:-1,lastG:'',nextNod:1+R()*2,sacT:.3+R()*.8,tx:0,ty:0,sx:0,sy:0,big:false});
 function startG(C,L,name,dur){const S=C.S;let P=G[name];if(!P)return;
  if(typeof P!=='function'&&(P.uR!==undefined&&P.uL===undefined)&&R()<.3)P=mirror(P);
  L.g={name,t0:simT,dur:dur||(.62+R()*.4),P};L.lastG=name;}
 const ssm=x=>{x=clamp(x,0,1);return x*x*(3-2*x);};
 LIFE.pose=function(C,tg,dt,A,r){
  const S=C.S,L=S.L||(S.L=mk(C)),t=simT;
  const idle=S.act==='idle'&&!S.carry&&!S.frozen;
  const speaking=!!S.env;
  /* --- troca de peso com os pés plantados --- */
  if(!A.walk&&r.tL===undefined&&r.side===undefined&&!S.carry&&!S.frozen){
   L.wsp+=dt*L.wsw;const k=Math.sin(L.wsp)*.8+Math.sin(L.wsp*.37+1)*.2,a=3.2*k,ang=a*1.13;
   tg.hipx+=a;tg.tL-=ang;tg.sL-=ang;tg.tR-=ang;tg.sR-=ang;tg.lean-=.9*k;}
  /* --- gestos no ritmo da fala --- */
  let e=0;if(speaking){const idx=Math.floor((t-S.envT0)*30);e=idx>=0&&idx<S.env.length?Math.min(1,S.env[idx]/50):0;
   if(L.env0!==S.envT0){L.env0=S.envT0;L.mode=modeOf(S.lineText);L.gForce=t+.1+R()*.25;L.gCool=0;}}
  L.gCool-=dt;
  if(idle&&speaking&&L.gCool<=0&&!L.g&&((e-L.ePrev>.3)||(L.gForce>0&&t>=L.gForce))){
   L.gForce=-1;let n=pick(POOL[L.mode||'n']);if(n===L.lastG)n=pick(POOL[L.mode||'n']);startG(C,L,n);L.gCool=.7+R()*.5;}
  L.ePrev=e;
  /* --- quem ouve: acena/inclina a cabeça de vez em quando --- */
  if(idle&&!speaking&&t>=L.nextNod&&CHARS.some(c=>c!==C&&c.root.visible&&c.S.env)){startG(C,L,R()<.6?'nod':'tilt',.5+R()*.2);L.nextNod=t+1.7+R()*2.4;}
  if(L.g){const g=L.g,u=t-g.t0;
   if(u>=g.dur)L.g=null;
   else{const w=u<.16?easeOutBack(u/.16):(u>g.dur-.32?1-ssm((u-(g.dur-.32))/.32):1),P=typeof g.P==='function'?g.P(u/g.dur):g.P;
    for(const k in P)tg[k]=tg[k]+(P[k]-tg[k])*w;}}
  /* --- olhos: sacadas curtas + piscada junto das grandes --- */
  L.sacT-=dt;
  if(L.sacT<=0){const big=!L.big&&(S.act==='think'||R()<(speaking?.08:.18));
   if(big){L.tx=(R()<.5?-1:1)*(.35+R()*.3);L.ty=(R()*2-1)*.25;L.sacT=.45+R()*.5;L.big=true;if(R()<.7)S.nextBlink=Math.min(S.nextBlink,t+.03);}
   else{const amp=speaking?.14:.24;L.tx=(R()*2-1)*amp;L.ty=(R()*2-1)*amp*.5;L.sacT=.3+R()*1.1;L.big=false;}}
  const kk=1-Math.exp(-dt*30);L.sx+=(L.tx-L.sx)*kk;L.sy+=(L.ty-L.sy)*kk;tg.lookX+=L.sx;tg.lookY+=L.sy;};
 LIFE.onAct=function(C,name){const sp=C.SPR;
  if(name==='walk'||name==='run'){const k=name==='run'?1.6:1;sp.lean.vel-=90*k;sp.sy.vel-=.9*k;sp.by.vel+=50;}
  else if(name==='point'||name==='wave'||name==='shrug'||name==='hold'){sp.lean.vel-=50;sp.sy.vel-=.5;}};
 /* gesto manual: LIFE.gesture(DU,'palms') */
 LIFE.gesture=function(C,name,dur){const L=C.S.L||(C.S.L=mk(C));startG(C,L,name,dur);};
 /* ---------- câmera ---------- */
 LIFE.punch=function(a){LIFE.pa=a===undefined?.12:a;LIFE.p=1;};
 const _shot=window.shot;
 window.shot=function(o){o=o||{};const r=_shot(o);LIFE.shot0=simT;LIFE.push=o.push===undefined?.012:o.push;LIFE.pushMax=o.pushMax||.1;if(o.cut!==false)CAMX.dist=1;if(o.cut!==false)LIFE.p=0;return r;};
 LIFE.cam=function(dt,t){if(!LIFE.on)return;
  const el=Math.max(0,t-LIFE.shot0),tg=1-Math.min(LIFE.pushMax,LIFE.push*el);
  CAMX.dist+=(tg-CAMX.dist)*(1-Math.exp(-dt*3));
  LIFE.p*=Math.exp(-dt*5.2);CAMX.fov=1-LIFE.pa*LIFE.p;
  CAMX.dx=.010*Math.sin(t*.83+1)+.006*Math.sin(t*2.1);CAMX.dy=.008*Math.sin(t*.67)+.005*Math.sin(t*1.9+2);
  CAMX.roll=.0025*Math.sin(t*.5+2)+LIFE.roll;};
 everyFrame.push((dt,t)=>LIFE.cam(dt,t));
})();
