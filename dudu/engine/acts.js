/* ===== AÇÕES, FALA E ATUALIZAÇÃO DO RIG ===== */
const legsF=(p,A,B)=>{const th=A*Math.sin(p),fx=B*Math.max(0,Math.cos(p));return[th,th-fx]};
function idleF(t,C){const s=Math.sin(t*2.2+C.o.scale*3),m=C.S.mood,ph=C.o.scale*5;
  const o={sy:1+.012*s,lean:1.2*Math.sin(t*.7+ph),htilt:3*Math.sin(t*1.1+ph),
   uL:-26+3*Math.sin(t*1.7),fL:-8+4*Math.sin(t*2.1+1),uR:26-3*Math.sin(t*1.7+1),fR:8-4*Math.sin(t*2.1),
   lookX:.7*Math.sin(t*.55+ph),lookY:.3*Math.sin(t*.8+1),mouth:'smile'};
  if(m==='sad')Object.assign(o,{lean:6,htilt:-9,sy:.985,lid:.38,ba:-14,by:-3,lookY:.8,uL:-12,fL:-6,uR:12,fR:6,mouth:'worried',blush:.2});
  if(m==='angry')Object.assign(o,{ba:24,by:3,lid:.3,mouth:'grit',blush:.05,uL:-22,fL:-12,uR:22,fR:12});
  if(m==='happy')Object.assign(o,{mouth:'grin',by:-5,blush:.9,eyes:'happy'});
  if(m==='shock')Object.assign(o,{eo:1.4,lid:0,ba:-8,by:-8,ps:.55,mouth:'open',open:.8,sweat:true,uL:-60,fL:-50,uR:60,fR:50});
  return o;}

/* ===== MARCHA v2: pernas por cinemática inversa (pé plantado), braços em contrafase, torção do tronco ===== */
function ik2(fx,fd){const L1=.264,L2=.261;let Dm=Math.hypot(fx,fd);const mx=(L1+L2)*.997;if(Dm>mx){fx*=mx/Dm;fd*=mx/Dm;Dm=mx;}
  const phi=Math.atan2(fx,fd),al=Math.acos(clamp((L1*L1+Dm*Dm-L2*L2)/(2*L1*Dm),-1,1)),th=phi+al;
  const sh=Math.atan2(fx-L1*Math.sin(th),fd-L1*Math.cos(th));return[th/D,sh/D];}
const ssm=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
function footPath(u,G,h){let x,c,fp;
  if(u<G.duty){const k=u/G.duty,to=Math.max(0,(k-.7)/.3);x=h-2*h*k;c=G.to*Math.pow(to,1.4);fp=-G.hs*Math.max(0,1-k/.2)+G.tp*to;}
  else{const w=(u-G.duty)/(1-G.duty);x=-h+2*h*(.72*(.5-.5*Math.cos(Math.PI*w))+.28*w);
    c=G.hl*Math.sin(Math.PI*Math.pow(w,G.sk))+G.to*Math.max(0,1-w*4);fp=G.tp*Math.max(0,1-w/.35)-G.hs*ssm((w-.55)/.45);}
  return[x,c,fp];}
function gait(C,G){const S=C.S,sc=C.o.scale||1,sp=G.spd*S.speed,fr=G.fr*S.speed,h=(sp/sc)*G.duty/fr/2;
  const p=S.phase,P=((p/TAU)%1+1)%1,uL=P,uR=(P+.5)%1,cs=Math.cos;
  const Hd=G.H0+G.b*cs(2*TAU*(P-G.duty/2));
  const[xL,cL,pL]=footPath(uL,G,h),[xR,cR,pR]=footPath(uR,G,h);
  const[tL,sL]=ik2(xL,Hd-cL),[tR,sR]=ik2(xR,Hd-cR);
  const v=clamp(S.mspd/sp,0,1.3),ac=S.acc||0;
  // braços: oposto à perna do mesmo lado; cotovelo dobra mais quando o braço vai à frente
  const aL=Math.sin(p+Math.PI-.18),aR=Math.sin(p-.18);
  const A=G.armA*Math.min(1,.35+v*.65),eb=G.elb,sw=.5+.5*Math.sin;
  const uLv=-G.arm0+A*aL,uRv=G.arm0+A*aR;
  return{side:1,tL,sL,tR,sR,fpL:pL-clamp(sL*.3,-28,28),fpR:pR-clamp(sR*.3,-28,28),
    lift:Math.min(cL,cR)/K,
    uL:uLv,fL:uLv+eb+G.elbA*(.5+.5*aL),uR:uRv,fR:uRv+eb+G.elbA*(.5+.5*aR),
    hipx:G.sway*(-cs(TAU*(P-G.duty/2))),twist:-G.twist*Math.sin(p)*Math.min(1,v+.2),
    lean:G.lean*v+clamp(ac*.9,-3,5),htilt:G.nod*Math.sin(2*p+.6),lookX:.4,mouth:G.mouth||'smile',by:G.by||-2,ba:G.ba||4,sy:1};}
const GW={spd:1.3,fr:1.9,duty:.6,H0:.49,b:.014,hl:.075,sk:.85,to:.045,tp:28,hs:14,armA:26,arm0:5,elb:14,elbA:16,sway:1.6,twist:6.5,lean:4.5,nod:1.2};
const GR={spd:3.3,fr:2.5,duty:.32,H0:.462,b:-.028,hl:.15,sk:.7,to:.06,tp:38,hs:6,armA:52,arm0:8,elb:78,elbA:22,sway:.8,twist:11,lean:13,nod:1.8,mouth:'big',by:-6,ba:-4};
const ACTS={
 idle:{dur:Infinity,talkOK:1,f:idleF},
 wave:{dur:2.4,talkOK:1,f:(t,C)=>Object.assign(idleF(t,C),{uR:116+4*Math.sin(t*2),fR:152+24*Math.sin(t*9),lean:-3,htilt:6,mouth:'grin',by:-5,lid:.1})},
 walk:{dur:Infinity,walk:true,G:GW,direct:1,f:(t,C)=>gait(C,GW)},
 run:{dur:Infinity,walk:true,G:GR,direct:1,f:(t,C)=>gait(C,GR)},
 jump:{dur:1.35,f:(t,C)=>{const T0=.3,v0=1150,gr=3400,air=2*v0/gr;
   if(t<T0){const e=Math.pow(t/T0,1.6);return{sy:1-.17*e,sx:1+.1*e,tL:-36*e,sL:10*e,tR:36*e,sR:-10*e,uL:-26-30*e,fL:-14-30*e,uR:26+30*e,fR:14+30*e,lean:5*e,mouth:'grin',lid:.05,ba:8*e,by:-6}}
   if(t<T0+air){const u=t-T0,k=u/air;return{lift:v0*u-.5*gr*u*u,sy:1+.15*(1-Math.abs(2*k-1)*.6),sx:.94,uL:-150,fL:-168,uR:150,fR:168,tL:-26,sL:-30,tR:26,sR:30,mouth:'big',eyes:'happy',htilt:5*Math.sin(u*8),blush:.9}}
   const w=t-T0-air;return{sy:1-.22*Math.max(0,1-w/.22),sx:1+.12*Math.max(0,1-w/.22),tL:-30*Math.max(0,1-w/.3),sL:8,tR:30*Math.max(0,1-w/.3),sR:-8,uL:-34,fL:-20,uR:34,fR:20,mouth:'grin'}}},
 hop:{dur:.7,f:(t,C)=>{const k=clamp(t/.6,0,1);return{lift:60*Math.sin(k*Math.PI),sy:1+.08*Math.sin(k*Math.PI),uL:-60-30*Math.sin(k*Math.PI),uR:60+30*Math.sin(k*Math.PI),fL:-60,fR:60,mouth:'grin',eyes:'happy'}}},
 scare:{dur:2.0,f:(t,C)=>{if(t<.09)return{sy:.86,sx:1.08,tL:-30,sL:8,tR:30,sR:-8,eo:.7,mouth:'worried'};
   const sh=t<1.5?3.4*Math.sin(t*58)*Math.max(0,1-t/1.6):0;
   return{sy:1.1,sx:.95,lift:t<.45?46*Math.sin(clamp((t-.09)/.36,0,1)*Math.PI):0,hipx:sh,lean:-9,uL:-150,fL:-170,uR:150,fR:170,tL:-24,sL:-26,tR:24,sR:26,eo:1.42,lid:0,ba:-16,by:-17,ps:.62,open:1,mouth:'open',sweat:t>.4,htilt:-4+2*Math.sin(t*40)*(t<1.2?1:0),lookX:-.2}}},
 dance:{dur:7.5,f:(t,C)=>{const ph=t/.968*TAU,b=t/.484*Math.PI;
   return{lift:10*Math.abs(Math.sin(b)),hipx:7*Math.sin(ph/2),sy:1+.04*Math.cos(b*2),uR:90+62*Math.sin(ph),fR:90+62*Math.sin(ph)+34*Math.sin(ph+1),uL:-(90-62*Math.sin(ph)),fL:-(90-62*Math.sin(ph))-34*Math.sin(ph+1),
    tL:-12+14*Math.sin(ph),sL:-12+14*Math.sin(ph)-14*Math.max(0,Math.sin(ph)),tR:12+14*Math.sin(ph),sR:12+14*Math.sin(ph)-14*Math.max(0,-Math.sin(ph)),htilt:11*Math.sin(ph),lean:4*Math.sin(ph*2),mouth:'big',eyes:'happy',blush:.9,by:-8,ba:-3}}},
 fall:{dur:3.6,f:(t,C)=>fallF(t,C)},
 laugh:{dur:2.4,talkOK:0,f:(t,C)=>({lift:5*Math.abs(Math.sin(t*13)),sy:1+.03*Math.sin(t*26),lean:-8,htilt:-8+3*Math.sin(t*13),uL:-40,fL:-118,uR:40,fR:118,mouth:'big',eyes:'happy',blush:.95,by:-8})},
 cry:{dur:3,f:(t,C)=>({lean:6,htilt:-6+3*Math.sin(t*9),sy:1+.02*Math.sin(t*18),uL:-140,fL:-168,uR:140,fR:168,mouth:'open',open:.9,sweat:true,eo:1.1,lid:.3,ba:-16,by:-4,blush:.7,hipx:1.2*Math.sin(t*22)})},
 shrug:{dur:1.6,f:(t,C)=>{const k=Math.min(1,t/.25)*(t>1.2?Math.max(0,1-(t-1.2)/.4):1);return Object.assign(idleF(t,C),{uL:-26-54*k,fL:-8-34*k,uR:26+54*k,fR:8+34*k,htilt:9*k,by:-6*k,ba:10*k,mouth:'smirk',sy:1-.02*k})}},
 facepalm:{dur:2.0,f:(t,C)=>{const k=Math.min(1,t/.3);return Object.assign(idleF(t,C),{uR:26+120*k,fR:8+158*k,lean:-3*k,htilt:10*k,mouth:'worried',lid:.38,ba:-10,by:-3,sweat:t>.5})}},
 think:{dur:2.4,f:(t,C)=>{const k=Math.min(1,t/.3);return Object.assign(idleF(t,C),{uR:26+95*k,fR:8+150*k,htilt:9*k,lookY:.6,lookX:.3,mouth:'smirk',lid:.25,ba:6,by:-1})}},
 point:{dur:1.6,talkOK:1,f:(t,C)=>{const k=Math.min(1,t/.2);return Object.assign(idleF(t,C),{uR:26+78*k,fR:8+92*k,lean:5*k,mouth:'grin',by:-4})}},
 knead:{dur:Infinity,f:(t,C)=>{const p=t*7.5;return{side:.9,lean:20,lift:3*Math.abs(Math.sin(p)),tL:-16,sL:-8,tR:16,sR:8,uL:38+30*Math.sin(p),fL:70+22*Math.sin(p),uR:38-30*Math.sin(p),fR:70-22*Math.sin(p),htilt:3*Math.sin(p),mouth:'grin',eo:1,by:-4,blush:.9,sy:1-.015*Math.sin(p*2)}}},
 ride:{dur:Infinity,f:(t,C)=>({side:1,lean:16+2*Math.sin(t*9),lift:0,tL:74,sL:6,tR:74,sR:6,uL:58,fL:84,uR:58,fR:84,htilt:-3,mouth:'big',eo:1.1,lid:0,by:-6,ba:-4,sy:1})},
 drag:{dur:Infinity,f:(t,C)=>{const p=t*12;const [tL,sL]=legsF(p,50,50),[tR,sR]=legsF(p+Math.PI,50,50);return{side:1,lean:-22,tL:tL+25,sL:sL+35,tR:tR+25,sR:sR+35,uL:108+8*Math.sin(p),fL:112,uR:108-8*Math.sin(p),fR:112,htilt:-6+4*Math.sin(p),mouth:'open',open:.9,eo:1.35,lid:0,ba:-14,by:-14,ps:.6,sweat:true,lift:6*Math.abs(Math.sin(p))}}},
 tumble:{dur:Infinity,f:(t,C)=>({side:0,uL:-140+30*Math.sin(t*11),fL:-150,uR:140-30*Math.sin(t*11),fR:150,tL:-34+14*Math.sin(t*9),sL:-30,tR:34-14*Math.sin(t*9),sR:30,mouth:'open',open:1,eo:1.4,lid:0,ba:-14,by:-12,ps:.6,sweat:true})},
 victory:{dur:Infinity,f:(t,C)=>({side:0,lift:6+8*Math.abs(Math.sin(t*9)),uL:-150,fL:-168,uR:150,fR:168,tL:-14,sL:-8,tR:14,sR:8,mouth:'big',eyes:'happy',blush:.95,by:-8,htilt:5*Math.sin(t*5)})},
 sit:{dur:Infinity,f:(t,C)=>({side:1,lean:2,tL:84,sL:6,tR:84,sR:6,uL:20,fL:30,uR:20,fR:30,mouth:'smile',lift:0})},
 statue:{dur:Infinity,f:(t,C)=>{const k=C.S.trem||0;return{side:0,lean:-1,uL:-26,fL:-12,uR:128,fR:158,tL:-8,sL:-4,tR:8,sR:4,mouth:'smirk',eo:1,lid:.05,hipx:k*1.2*Math.sin(t*61),htilt:k*3*Math.sin(t*47),by:-2,lookX:0,lookY:0,ba:2,blush:.5,eyes:'open'}}},
 sneeze:{dur:3.2,f:(t,C)=>{
   if(t<1.3){const k=Math.min(1,t/1.2);return{side:0,lean:-12*k,htilt:-14*k,uR:128,fR:158,uL:-26,fL:-12,eo:.8-.1*k,lid:.35+.4*k,ba:-10,by:-4,mouth:'open',open:.4+.35*k+.1*Math.sin(t*18)*k,hipx:(1+3*k)*Math.sin(t*50),sy:1+.04*k,blush:.9,sweat:t>.9}}
   if(t<1.5){return{side:0,lean:-16,htilt:-16,uR:128,fR:158,eo:.7,lid:.8,mouth:'open',open:1,sy:1.06,uL:-26,fL:-12}}
   if(t<2.2){const k=(t-1.5)/.7;return{side:0,lean:26*(1-k*.4),htilt:14,sy:.9,sx:1.08,uL:-100,fL:-80,uR:100,fR:80,tL:-30,sL:-10,tR:30,sR:10,eo:.55,lid:.9,mouth:'open',open:1,hipx:6*Math.exp(-k*3)*Math.sin(t*45),sweat:true}}
   return{side:0,lean:4,uL:-60,fL:-30,uR:60,fR:30,mouth:'grin',eyes:'open',lid:.1,blush:.9,by:-4}}},
 press:{dur:Infinity,f:(t,C)=>{const k=.5+.5*Math.sin(t*15);return Object.assign(idleF(t,C),{uR:62+34*k,fR:62+48*k,lean:3+4*k,mouth:'worried',lid:.2,by:-2,ba:6,lookX:.4})}},
 fan:{dur:Infinity,f:(t,C)=>{const k=Math.sin(t*13);return Object.assign(idleF(t,C),{uR:70+8*k,fR:128+34*k,lean:-2,htilt:-4,mouth:'worried',lid:.3,ba:-8,by:-3,sweat:true,lookX:-.4,lookY:.2})}},
 cough:{dur:1.4,f:(t,C)=>{const k=clamp(t/.15,0,1)*(t>1.1?Math.max(0,1-(t-1.1)/.3):1),s=Math.max(0,Math.sin(t*26))*(t<.9?1:0);return Object.assign(idleF(t,C),{uR:26+95*k,fR:8+148*k,lean:6*k+4*s,hipx:2*s,htilt:5*s,mouth:'worried',lid:.45,ba:-6,sweat:true})}},
 hum:{dur:Infinity,f:(t,C)=>{const s=Math.sin(t*3.1);return Object.assign(idleF(t,C),{lean:3*s,htilt:8*s,hipx:1.6*s,uL:-18+10*s,fL:-14,uR:22-8*s,fR:12,mouth:'smile',eyes:'happy',blush:.7,by:-4})}},
 tense:{dur:Infinity,f:(t,C)=>Object.assign(idleF(t,C),{uL:-12,fL:-4,uR:12,fR:4,lean:1,mouth:'worried',lid:.12,eo:1.1,sweat:true,lookX:-.3,hipx:.3*Math.sin(t*37)})},
 zen:{dur:Infinity,talkOK:1,f:(t,C)=>({side:.85,lift:78+9*Math.sin(t*1.7),lean:-2,htilt:2*Math.sin(t*.8),uL:30,fL:128,uR:30,fR:128,mouth:'smirk',eyes:'happy',lid:.1,blush:.4,by:-3,ba:3,hipx:.6*Math.sin(t*1.1)})},
 gtalk:{dur:Infinity,talkOK:1,f:(t,C)=>({side:.3,lift:78+9*Math.sin(t*1.7),lean:1,htilt:3*Math.sin(t*1.2),uL:-38+8*Math.sin(t*2.1),fL:-52+10*Math.sin(t*2.6),uR:38-8*Math.sin(t*2.3),fR:52-10*Math.sin(t*2.9),mouth:'smile',eyes:'happy',lid:.12,eo:1.05,by:-3,ba:4,lookX:.5*Math.sin(t*.6)})},
 gopen:{dur:Infinity,talkOK:1,f:(t,C)=>({side:.3,lift:78+9*Math.sin(t*1.7),lean:-3,htilt:3*Math.sin(t*1.2),uL:-60,fL:-70,uR:60,fR:70,mouth:'open',open:.5,eo:1.5,lid:0,ba:-10,by:-10,ps:.7,blush:.2})},
 gsnap:{dur:1.1,f:(t,C)=>{const k=Math.min(1,t/.25),sn=t>.45?Math.min(1,(t-.45)/.08):0;return{side:.3,lift:78+9*Math.sin(t*1.7)+ (sn>0?10:0),uL:-38,fL:-52,uR:26+88*k,fR:8+112*k+(sn>0?-22:0),lean:-3*k,mouth:'smirk',eyes:'happy',lid:.1,blush:.4,by:-4,ba:4}}},
 gpoint:{dur:Infinity,talkOK:1,f:(t,C)=>({side:.3,lift:78+9*Math.sin(t*1.7),uL:-38,fL:-52,uR:26+88,fR:8+104,lean:3,mouth:'smile',eyes:'happy',lid:.1,eo:1.05,ba:6,by:-2})},
 hold:{dur:Infinity,f:(t,C)=>{const h=HOLDS[C.S.hold||'cheer'];return typeof h==='function'?h(t,C):Object.assign(idleF(t,C),h)}}
};
const HOLDS={
 angry:{lean:7,uL:-22,fL:-12,uR:98,fR:170,tL:-16,sL:-5,tR:16,sR:5,ba:24,by:3,lid:.3,eo:.92,mouth:'grit',blush:.05,htilt:-4,lookX:.2,lookY:.1},
 cheer:(t,C)=>Object.assign({},ACTS.jump.f(.62,C),{lift:18,mouth:'big',eyes:'open',eo:1.05,lid:0,blush:.9}),
 point:{lean:6,uL:-20,fL:-8,uR:112,fR:132,tL:-14,sL:-4,tR:14,sR:4,ba:38,by:3,lid:.52,eo:1.05,mouth:'grit',blush:0,htilt:-5,lookX:.35,lookY:.05},
 shock:{lean:-6,uL:-70,fL:-64,uR:70,fR:64,eo:1.45,lid:0,ba:-6,by:-8,ps:.55,mouth:'open',open:1,sweat:true,blush:0},
 dizzy:{side:0,rot:0,lean:-4,htilt:12,uL:-62,fL:-58,uR:62,fR:58,tL:-8,tR:8,eyes:'dizzy',stars:true,mouth:'worried',sweat:true,lid:.1,ba:-12,by:-2,blush:.4},
 proud:{lean:-6,uL:-30,fL:-60,uR:30,fR:60,mouth:'grin',lid:.12,by:-4,ba:6,htilt:5,blush:.8,eyes:'open',eo:1.05}
};
function fallF(t,C){const eb=easeOutBack;
  if(t<.2){const p=C.S.phase;const[tL,sL]=legsF(p,24,32),[tR,sR]=legsF(p+Math.PI,24,32);return{side:1,tL,sL,tR,sR,lean:5,mouth:'smile',uR:6+30*Math.sin(p),fR:30,uL:-6+30*Math.sin(p+Math.PI),fL:20}}
  if(t<.62){const k=(t-.2)/.42,e=k*k;return{side:1,lean:-6-34*e,rot:-30*e,lift:110*Math.sin(Math.min(1,k)*1.2),tR:30+50*e,sR:25+70*e,tL:-22,sL:-30,uL:-150+60*Math.sin(t*34),fL:-170+60*Math.sin(t*34),uR:150-60*Math.sin(t*34),fR:170-60*Math.sin(t*34),eo:1.4,lid:0,ba:-14,by:-14,ps:.7,open:1,mouth:'open',sweat:true,lookY:-.4,sy:1.05}}
  if(t<.95){const k=(t-.62)/.33;return{side:1,rot:-30-62*k*k,lean:-8,lift:110*(1-k)-80*k*k,tR:80,sR:70,tL:30,sL:40,uL:-100,fL:-120,uR:100,fR:120,eo:1.3,lid:0,ba:-14,by:-14,open:1,mouth:'open',sweat:true}}
  if(t<2.2){const k=t-.95;return{side:1,rot:-92+(k<.4?6*Math.sin(k/.4*Math.PI):0),lift:-80,tR:62+10*Math.sin(k*6),sR:30+22*Math.sin(k*6+1),tL:38+10*Math.sin(k*6+2),sL:14+20*Math.sin(k*6),uL:-70+10*Math.sin(k*5),fL:-60,uR:70+10*Math.sin(k*5+1),fR:60,eo:1,lid:.12,ba:-12,by:-2,mouth:'worried',eyes:'dizzy',stars:true,sy:1+(k<.25?-.16*(1-k/.25):0),sx:1+(k<.25?.1*(1-k/.25):0)}}
  if(t<3.0){const k=(t-2.2)/.8,e=1-eb(k);return{side:.5,rot:-92*Math.max(0,e),lift:-80*Math.max(0,e),lean:6*Math.sin(k*3),tR:20*Math.max(0,e),tL:20*Math.max(0,e),uL:-50*(1-k)-30,fL:-60*(1-k),uR:50*(1-k)+30,fR:60*(1-k),mouth:'worried',eyes:k<.5?'dizzy':'open',stars:k<.5,lid:.3,lookY:.3}}
  const k=t-3.0;return{side:0,uL:-30+20*Math.sin(k*16),fL:-40+50*Math.sin(k*16+1),uR:30,fR:50*Math.sin(k*16),lean:2,htilt:7*Math.sin(k*10),mouth:'smirk',lid:.34,ba:12,by:-2}
}
/* ---------- comandos ---------- */
const SPEAKS=[];
function setAct(C,name,opts){opts=opts||{};const S=C.S;S.act=name;S.tau=0;S.f1=S.f2=S.f3=false;S.onDone=null;S.walkTarget=opts.to||null;S.speed=opts.speed||1;if(opts.hold)S.hold=opts.hold;if(opts.carry!==undefined)S.carry=opts.carry;
  if(opts.face!==undefined)C.hd.t=opts.face;
  if(window.LIFE&&LIFE.on&&LIFE.onAct)LIFE.onAct(C,name,opts);
  return new Promise(res=>{S.onDone=res;});}
function actNow(C,name,opts){setAct(C,name,opts);}
function place(C,x,z,face,y){C.S.x=x;C.S.z=z;if(y!==undefined)C.S.y=y;C.S.vx=C.S.vz=0;C.S.px=x;C.S.pz=z;C.S.mspd=0;if(face!==undefined){C.hd.t=face;C.hd.v=face;C.hd.vel=0;}C.root.position.set(C.S.x,C.S.y,C.S.z);C.hvInit=false;}
function faceTo(C,x,z,w){C.hd.t=Math.atan2(x-C.S.x,z-C.S.z)*(w||1);}
function lookAt(C,what){C.S.look=what;}
function gaze(C,x,y){C.gz[0].t=x||0;C.gz[1].t=y||0;}
function show(C,v){C.root.visible=v!==false;if(v!==false)C.hvInit=false;}
const DIRK=new Set(['tL','sL','tR','sR','fpL','fpR','lift','uL','fL','uR','fR','hipx','twist','lean','htilt','sy']);
function stepChar(C,dt){
  const S=C.S,P=C.P;S.tau+=dt;
  const A=ACTS[S.act];
  const SET=window.CURSET;
  const dxm=S.x-(S.px===undefined?S.x:S.px),dzm=S.z-(S.pz===undefined?S.z:S.pz);
  S.mspd=(S.mspd||0)*.55+Math.min(Math.hypot(dxm,dzm)/Math.max(dt,1e-4),9)*.45;
  S.acc=(S.acc||0)+((S.mspd-(S.mpv||0))/Math.max(dt,1e-4)-(S.acc||0))*(1-Math.exp(-dt*7));S.mpv=S.mspd;
  if(A.walk){
    const G=A.G,run=S.act==='run',sp=G.spd*S.speed,fr=G.fr*S.speed;
    if(!S.frozen){
      if(S.walkTarget){const dx=S.walkTarget[0]-S.x,dz=S.walkTarget[1]-S.z,d=Math.hypot(dx,dz);
        if(d<.07){const cb=S.onDone;S.walkTarget=null;S.onDone=null;S.act='idle';S.tau=0;S.vx=S.vz=0;S.spd=0;cb&&cb();}
        else{const ts=sp*clamp(d/(run?.9:.55),.3,1);S.spd=(S.spd||0)+(ts-(S.spd||0))*(1-Math.exp(-dt*(run?5:7)));
          S.vx=dx/d*S.spd;S.vz=dz/d*S.spd;C.hd.t=Math.atan2(dx,dz);S.x+=S.vx*dt;S.z+=S.vz*dt;}}
    }
    if(S.act!=='idle'&&(S.walkTarget||S.frozen||S.mspd>.08))S.phase+=dt*TAU*fr*clamp(S.mspd/sp,S.walkTarget?.5:0,1.5);
    if(run&&S.walkTarget){const s=Math.sin(S.phase);if(s*(S.lastS||0)<0&&Math.abs(Math.cos(S.phase))>.5)sfx('step',.5);S.lastS=s;}
  }else if(!S.frozen){S.vx*=Math.pow(.001,dt);S.vz*=Math.pow(.001,dt);S.spd=0;}
  if(SET&&SET.groundY&&!S.frozen)S.y=SET.groundY(S.x,S.z);
  const r=ACTS[S.act].f(S.tau,C);const tg=Object.assign({},DEF,r);
  S.mouth=r.mouth||'smile';S.sweat=!!r.sweat;S.stars=!!r.stars;S.eyeMode=r.eyes||'open';
  if(S.carry&&!r.nocarry){const bob=Math.sin(S.phase*2)*(S.act==='walk'||S.act==='run'?4:0.8);const c=S.carry==='box'?[84,104]:S.carry==='sofa'?[34,62]:S.carry==='leash'?[96,100]:[56,92];tg.uL=c[0]+bob;tg.uR=c[0]+bob;tg.fL=c[1]+bob;tg.fR=c[1]+bob;if(S.act==='idle')tg.side=.85;}
  if(S.trem)tg.hipx+=S.trem*.9*Math.sin(simT*70);
  if(window.LIFE&&LIFE.on)LIFE.pose(C,tg,dt,A,r);
  // fala (envelope do áudio real)
  let e=0;
  if(S.env){const idx=Math.floor((simT-S.envT0)*30);e=idx>=0&&idx<S.env.length?Math.min(1,S.env[idx]/50):0;
    if(!A.walk||true){S.mouth=r.mouth&&r.mouth!=='smile'&&r.mouth!=='grin'&&r.mouth!=='big'?r.mouth:'talk';tg.open=clamp(Math.pow(e,.75)*1.1,0,1);if(S.mouth==='talk'&&e<.08)tg.open=0;}
    if(S.vis){const k=clamp(idx,0,S.vis.length-1),v=S.vis[k];const q=idx>=S.vis.length?0:v[0]/100;const vv=C.vv;const up=q>vv.o;vv.o+=(q-vv.o)*(1-Math.exp(-dt*(up?70:48)));vv.w+=(v[1]/100-vv.w)*(1-Math.exp(-dt*45));vv.te+=((v[2]?1:0)-vv.te)*(1-Math.exp(-dt*60));}
    if(e-S.envPrev>.3&&A.talkOK&&S.envCool<=0){S.envCool=.18;const sg=Math.random()<.5?-1:1;
      if(!S.carry&&!(window.LIFE&&LIFE.on)){C.SPR.uR.vel+=300+Math.random()*220;C.SPR.fR.vel+=420;C.SPR.uL.vel-=240*Math.random();C.SPR.fL.vel-=260*Math.random();}
      C.SPR.htilt.vel+=sg*70;C.SPR.by.vel-=90;C.SPR.lean.vel+=40;C.SPR.sy.vel+=-1.2;S.emph=1;}
    S.envPrev=e;}
  S.envCool=Math.max(0,(S.envCool||0)-dt);S.emph=Math.max(0,(S.emph||0)-dt*3);
  if(S.env&&S.emph>0){tg.by-=7*S.emph;tg.eo*=1+.1*S.emph;}
  if(!S.env||!S.vis){const vv=C.vv;vv.o*=Math.exp(-dt*40);vv.w+=(.5-vv.w)*(1-Math.exp(-dt*20));vv.te*=Math.exp(-dt*40);}
  // piscar
  if(simT>S.nextBlink){S.blinkT=0;S.nextBlink=simT+1.8+Math.random()*2.6;}
  if(S.blinkT>=0){S.blinkT+=dt;const q=S.blinkT/.14;S.blink=q<.5?q*2:Math.max(0,2-q*2);if(q>=1){S.blinkT=-1;S.blink=0;}}
  if(S.eyeMode==='happy')S.blink=0;
  // eventos de queda
  if(S.act==='fall'){if(!S.f1&&S.tau>.2){S.f1=true;sfx('slip');}if(!S.f2&&S.tau>.95){S.f2=true;sfx('thud');window.shake=2.2;if(window.onFallHit)window.onFallHit(C);}}
  if(S.act==='jump'&&!S.f1&&S.tau>.3+2*1150/3400){S.f1=true;sfx('thud',.6);}
  if(S.act==='jump'&&!S.f2&&S.tau>.3){S.f2=true;sfx('boing',.8);}
  if(S.act==='hop'&&!S.f2&&S.tau>.05){S.f2=true;sfx('boing',.6);}
  if(S.act==='sneeze'&&!S.f1&&S.tau>1.5){S.f1=true;sfx('sneeze');window.shake=2.6;if(window.onSneeze)window.onSneeze(C);}
  S.wb=clamp((S.wb||0)+(A.direct&&S.act!=='idle'&&(S.walkTarget||S.frozen||S.mspd>.08)?dt/.14:-dt/.22),0,1);const wbe=ssm(S.wb);
  for(const k in C.SPR){const sp_=C.SPR[k];sp_.t=tg[k];let v=sp_.step(dt);if(wbe>0&&DIRK.has(k)){v+=(tg[k]-v)*wbe;sp_.v=v;sp_.vel*=1-wbe;}P[k]=v;}
  S.px=S.x;S.pz=S.z;
  C.hd.step(dt);
  if(A.dur<Infinity&&S.tau>=A.dur){const cb=S.onDone;S.onDone=null;S.act='idle';S.tau=0;cb&&cb();}
}
/* ---------- rig por quadro ---------- */
const _cp=new THREE.Vector3(),_qT=new THREE.Quaternion();
function updateRig(C,t,dt){
  const S=C.S,P=C.P,side=clamp(P.side,0,1);
  const L1=.264,L2=.261;
  const drop=Math.max(L1*Math.cos(P.tL*D)+L2*Math.cos(P.sL*D),L1*Math.cos(P.tR*D)+L2*Math.cos(P.sR*D));
  const H=drop+.088+P.lift*K;
  if(!S.frozen)C.root.position.set(S.x,S.y,S.z);
  C.root.scale.set(C.o.scale*P.sx,C.o.scale*P.sy,C.o.scale*P.sx);
  C.pel.position.set(P.hipx*K*3,H,0);C.pel.rotation.x=P.rot*D;
  C.yawG.rotation.y=C.hd.v;
  const Sd=PU(P.lean,1,side).normalize(),T=.495;
  C.torso.quaternion.setFromUnitVectors(UPV,Sd);if(P.twist)C.torso.quaternion.premultiply(_qT.setFromAxisAngle(UPV,P.twist*D));
  const neckP=Sd.clone().multiplyScalar(T);
  if(C.chainG){C.chainG.position.copy(neckP).addScaledVector(Sd,-.075);C.chainG.quaternion.copy(C.torso.quaternion);}
  placeLimb(C.neck,neckP.clone().multiplyScalar(.86),neckP.clone().addScaledVector(Sd,.1));
  const shoulderBase=Sd.clone().multiplyScalar(T*.63),shw=C.o.shoulder;
  [[-1,P.tL,P.sL],[1,P.tR,P.sR]].forEach((a,i)=>{const Lg=C.LEG[i],hp=new THREE.Vector3(a[0]*(.06*C.o.build+(P.legW||0)),0,0),kn=hp.clone().add(PV(a[1],L1,side)),an=kn.clone().add(PV(a[2],L2,side));
    placeLimb(Lg.thigh,hp,kn);placeLimb(Lg.shin,kn,an);Lg.knee.position.copy(kn);Lg.hip.position.copy(hp);
    Lg.shoe.position.copy(an).add(new THREE.Vector3(0,-.04,0));Lg.shoe.rotation.set((clamp(a[2]*.3,-28,28)+(i?P.fpR:P.fpL))*D,0,0);Lg.shoe.rotation.y=(1-side)*a[0]*.2;});
  [[-1,P.uL,P.fL],[1,P.uR,P.fR]].forEach((a,i)=>{const Ar=C.ARM[i],sp=shoulderBase.clone().add(new THREE.Vector3(a[0]*shw*Math.cos(P.twist*D),0,-a[0]*shw*Math.sin(P.twist*D))),el=sp.clone().add(PV(a[1],.25,side)),wr=el.clone().add(PV(a[2],.244,side));
    placeLimb(Ar.up,sp,el);placeLimb(Ar.fo,el,wr);Ar.elb.position.copy(el);Ar.sh.position.copy(sp);
    Ar.hand.position.copy(wr).addScaledVector(wr.clone().sub(el).normalize(),.03);Ar.hand.quaternion.setFromUnitVectors(UPV,wr.clone().sub(el).normalize());});
  // props presos às mãos
  if(C.props)for(const pr of C.props){const hl=C.ARM[0].hand.position,hr=C.ARM[1].hand.position;pr.obj.position.set((hl.x+hr.x)/2+pr.off[0],(hl.y+hr.y)/2+pr.off[1],(hl.z+hr.z)/2+pr.off[2]);if(pr.rot)pr.obj.rotation.set(...pr.rot);}
  if(C.propR){const hr=C.ARM[1].hand;C.propR.obj.position.set(hr.position.x+C.propR.off[0],hr.position.y+C.propR.off[1],hr.position.z+C.propR.off[2]);}
  // cabeça
  const ha=P.lean*.5+P.htilt;C.head.position.copy(neckP).add(PU(ha,.41+((C.headK||1)-1)*.11,side));
  // olhar: câmera, ponto ou nada
  let want=0;
  if(S.look==='cam'){const ang=Math.atan2(camera.position.x-S.x,camera.position.z-S.z);want=wrapA(ang-C.hd.v);}
  else if(S.look&&S.look.root){const o2=S.look,ang=Math.atan2(o2.S.x-S.x,o2.S.z-S.z);want=wrapA(ang-C.hd.v);}
  else if(Array.isArray(S.look)){want=wrapA(Math.atan2(S.look[0]-S.x,S.look[1]-S.z)-C.hd.v);}
  S.headYaw=S.headYaw===undefined?0:S.headYaw;S.headYaw+=(clamp(want,-1.0,1.0)*.7-S.headYaw)*(1-Math.exp(-dt*9));
  C.head.rotation.set(side*ha*D,S.headYaw+P.lookX*.1,-(1-side)*ha*D);C.head.rotation.y+=C.gz[0].v*.32-P.twist*D*.8;C.head.rotation.x+=-C.gz[1].v*.16;
  // olhos
  const happy=S.eyeMode==='happy',dizzy=S.eyeMode==='dizzy',open=clamp(P.eo,.5,1.5);
  C.gz[0].step(dt);C.gz[1].step(dt);
  const eyeYaw=clamp(wrapA(S.headYaw*0),-1,1);
  for(const e of C.eyes){
    let cover=clamp(P.lid+(P.by+2)*.01,0,1);cover=cover+(1-cover)*S.blink*.97;if(happy)cover=0;
    e.eg.scale.set(1.14,Math.max(.07,open*(1-cover*.8))*1.14,1.14);
    const toward=S.look==='cam'?clamp((S.headYaw*.5)/.9,-.5,.5):0;
    e.ig.position.set((P.lookX+C.gz[0].v+toward*.6)*.034,(-P.lookY-C.gz[1].v)*.042,.05);
    e.pu.scale.set(.047*P.ps*C.o.pupil,.06*P.ps*C.o.pupil,.016);
    e.sp.visible=dizzy;e.ig.visible=!dizzy&&!happy;e.sc.visible=!happy;e.sp.rotation.z=t*(e.sx<0?7:-7);e.arc.visible=happy;
    const by=clamp(P.by,-16,6);
    e.brow.position.set(e.sx*.125,.168+(open-1)*.1+by*.0035+(happy?.035:0)-cover*.03,.2);
    e.brow.rotation.z=e.sx*P.ba*D*1.05;e.brow.rotation.y=-e.sx*.35;}
  C.cheeks.forEach(c=>c.material.opacity=P.blush*.5);
  C.setMouth(S.mouth,P.open,C.vv);
  {const mo=S.mouth==='talk'?C.vv.o:P.open;if(C.mustG){C.mustG.position.y=-.068+mo*.01;C.mustG.scale.y=1+mo*.2;}}
  C.sweatS.visible=S.sweat;if(S.sweat)C.sweatS.position.set(.27,.14+Math.sin(t*9)*.012,.12);
  C.starS.forEach((s,i)=>{s.visible=S.stars;if(S.stars){const a=t*4+i*TAU/3;s.position.set(Math.cos(a)*.42,.4+Math.sin(a)*.08,Math.sin(a)*.3);s.material.rotation=t*3+i;}});
  const lh=Math.max(0,P.lift),bs=1/(1+lh/110);C.blob.position.set(0,.03-0*0,0);C.blob.scale.set(bs*(Math.abs(P.rot)>40?1.9:1)*(C.o.scale),bs*(Math.abs(P.rot)>40?.8:1)*(C.o.scale),1);C.blob.material.opacity=.9*bs;
  stepHair(C,dt);
}
/* ---------- fala ---------- */
function say(C,id,opts){opts=opts||{};const dur=VOICE.durs[id];C.S.env=VOICE.env[id];C.S.vis=(typeof VOICE!=='undefined'&&VOICE.vis&&VOICE.vis[id])||null;C.S.envT0=simT;C.S.envPrev=0;C.S.talk=true;
  window.__sfxlog.push(['voice',+simT.toFixed(3),id]);
  showCap(SCRIPT[id],dur,C.o.label||'');
  return sleep(dur+(opts.pad===undefined?.1:opts.pad)).then(()=>{C.S.env=null;C.S.talk=false;});}
