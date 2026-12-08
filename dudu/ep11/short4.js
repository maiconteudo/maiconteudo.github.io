/* ===== Ep.11 v4 — SHORT "FALTA MUITO?" · tela dividida (3 páginas sincronizadas: top · bot · bar) + final do sofá (página sofa) =====
   Cada página roda a MESMA agenda mestra (MS). O compositor (tools/pane_compose + ffmpeg vstack) junta: cima 1080×900 + faixa 1080×120 (rótulo+legenda) + baixo 1080×900;
   depois do corte (MS.CUT) entra a página 'sofa' em tela cheia. Vozes: só a página 'bar' registra as falas (as outras só dão lip-sync e SFX). */
/* ---------- agenda mestra (s, a partir do início da história; a thumb de 0,8 s entra depois, fora do motor) ---------- */
const MS={N1:.15,K1:2.95,N2:4.9,D1:7.5,R1:9.2,R2:12.2,R3:17.0,R4:23.5,R5:31.2,CUT:38.45,K2:39.4,D2:41.0,R6:42.3,R7:47.0,END:51.9};
const LINES4=[[MS.N1,'v4_01'],[MS.K1,'v4_02'],[MS.N2,'v4_03'],[MS.D1,'v4_04'],[MS.R1,'v4_05'],[MS.R2,'v4_06'],[MS.R3,'v4_07'],[MS.R4,'v4_08'],[MS.R5,'v4_09'],[MS.K2,'v4_10'],[MS.D2,'v4_11'],[MS.R6,'v4_12'],[MS.R7,'v4_13']];
const PG4=window.PGE||'top';
if(/[?&]nc=1/.test(location.search))document.documentElement.classList.add('nochrome');
/* ---------- legenda por blocos (≤4 palavras / ≤26 letras), 1 destaque amarelo ---------- */
const capEl=(()=>{const e=document.createElement('div');e.id='cap4';if(PG4==='bar'||PG4==='sofa')$('stage').appendChild(e);return e;})();
if(PG4==='bar'){const l=document.createElement('div');l.id='lab4';l.innerHTML='MESMO NATAL · RELÓGIO REAL <b>1,0×</b>';$('stage').appendChild(l);}
function capChunks(id){
  const raw=SCRIPT[id],ws=[];let hl=false,cur='';const push=()=>{if(cur){ws.push({t:cur,h:hl});cur='';}};
  for(const ch of raw){if(ch==='*'){push();hl=!hl;}else if(ch===' '){push();}else cur+=ch;}push();
  const out=[];let g=[],len=0;const flush=()=>{if(g.length){out.push(g);g=[];len=0;}};
  ws.forEach(w=>{if(g.length&&(len+w.t.length+1>26||g.length>=4))flush();g.push(w);len+=w.t.length+1;if(/[.!?…]$/.test(w.t)&&len>=10)flush();});
  flush();
  const weak=/^(o|a|os|as|e|de|da|do|das|dos|um|uma|por|que|na|no|em|pro|pra|com|se|ou)$/i;
  for(let i=0;i<out.length-1;i++){const g=out[i];while(g.length>1&&weak.test(g[g.length-1].t)){out[i+1].unshift(g.pop());}}
  return out;}
async function capRun(id){
  const dur=VOICE.durs[id],chs=capChunks(id),wts=chs.map(g=>g.reduce((a,w)=>a+w.t.length+2,0)),sum=wts.reduce((a,b)=>a+b,0),my=++capRun.n;
  for(let k=0;k<chs.length;k++){
    if(capRun.n!==my)return;
    capEl.innerHTML='<span class="p">'+chs[k].map(w=>w.h?'<i>'+w.t+'</i>':w.t).join(' ')+'</span>';
    await sleep(dur*wts[k]/sum);
  }
  if(capRun.n===my)capEl.innerHTML='';
}
capRun.n=0;
/* ---------- relógio real (igual nos dois painéis) ---------- */
const BIGCLK=(()=>{const d=document.createElement('div');d.id='bigclk';
  let t='';for(let i=0;i<12;i++){const a=i*30;t+=`<line x1="50" y1="${i%3?7:5}" x2="50" y2="${i%3?11:14}" stroke="#3a2a22" stroke-width="${i%3?1.6:2.6}" transform="rotate(${a} 50 50)"/>`;}
  d.innerHTML='<svg viewBox="0 0 100 100">'+t+'<line x1="50" y1="50" x2="50" y2="28" stroke="#2a1c16" stroke-width="3.6" stroke-linecap="round" transform="rotate(305 50 50)"/><line x1="50" y1="50" x2="50" y2="15" stroke="#2a1c16" stroke-width="2.6" stroke-linecap="round" transform="rotate(60 50 50)"/><g id="sechand"><line x1="50" y1="56" x2="50" y2="12" stroke="#d63a2a" stroke-width="1.3" stroke-linecap="round"/></g><circle cx="50" cy="50" r="3" fill="#2a1c16"/></svg><em>RELÓGIO REAL 1,0×</em>';
  $('stage').appendChild(d);return d;})();
const clockOn=v=>BIGCLK.classList.toggle('on',v);
let _sec=-1;on(()=>{const s=Math.floor(simT);if(s!==_sec){_sec=s;$('sechand').setAttribute('transform','rotate('+(s%60*6)+' 50 50)');if(PG4==='top'&&BIGCLK.classList.contains('on'))sfx('tick',.5);}});
/* relógio de parede da cozinha/sala: segundo a segundo */
let _ks=-1;on(()=>{const s=Math.floor(simT);if(s!==_ks){_ks=s;KCLK.set(10,10,s%60);}});
/* ---------- cartões do painel de baixo (DOM) ---------- */
const MCARD=(()=>{const d=document.createElement('div');d.className='card4';d.id='mcard';
  d.innerHTML='<h4><u></u>Feliz Natal!</h4><div id="dots">'+'<u></u>'.repeat(44)+'</div><div class="ft" id="mft">enviando…</div>';$('stage').appendChild(d);return d;})();
const BCARD=(()=>{const d=document.createElement('div');d.className='card4';d.id='bcard';
  d.innerHTML='<h4>PRESENTE · R$ 99,90</h4><div id="bbtn">COMPRAR COM 1 CLIQUE</div>';$('stage').appendChild(d);return d;})();
const CTA4=(()=>{const d=document.createElement('div');d.id='cta4';d.innerHTML='COM QUE IDADE O NATAL FICOU <b>"RÁPIDO"</b> PRA VOCÊ?';$('stage').appendChild(d);return d;})();
/* ---------- adereços 3D da cozinha: cartinha, carregador, carrinho de controle remoto, controle ---------- */
const LET={cv:document.createElement('canvas')};LET.cv.width=256;LET.cv.height=176;LET.tex=new THREE.CanvasTexture(LET.cv);LET.tex.anisotropy=8;
LET.draw=function(txt,strike){const c=LET.cv.getContext('2d'),W=256,H=176;c.fillStyle='#fffdf3';c.fillRect(0,0,W,H);
  c.strokeStyle='#b7d4f0';c.lineWidth=1;for(let y=34;y<H;y+=24){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke();}
  c.strokeStyle='#e88a8a';c.beginPath();c.moveTo(26,0);c.lineTo(26,H);c.stroke();
  c.fillStyle='#2a3a8a';c.font='700 19px Fredoka,Arial,sans-serif';c.textAlign='left';
  const L=txt.split('|');L.forEach((l,i)=>c.fillText(l,34,26+i*24));
  if(strike!==undefined&&strike>0){const i=L.length-1,w=c.measureText(L[i]).width;c.strokeStyle='#d63a2a';c.lineWidth=4;c.beginPath();c.moveTo(34,20+i*24);c.lineTo(34+w*strike,12+i*24);c.stroke();}
  LET.tex.needsUpdate=true;};
LET.draw('');
const LETM=new THREE.Mesh(new THREE.PlaneGeometry(.52,.36),new THREE.MeshBasicMaterial({map:LET.tex}));LETM.position.set(-2.5,.78,-1.02);LETM.rotation.x=-1.12;LETM.visible=false;scene.add(LETM);PROPS.push(LETM);
const CHG=(()=>{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(.2,.07,.14),toon(0x3a3f50));ink(b,.004);g.add(b);
  const led=new THREE.Mesh(new THREE.SphereGeometry(.014,8,6),new THREE.MeshBasicMaterial({color:0xff2a2a}));led.position.set(.07,.045,.04);g.add(led);g.userData.led=led;
  for(let i=0;i<2;i++){const bt=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,.08,10),toon(i?0xc8a23a:0x9aa0aa));bt.rotation.z=Math.PI/2;bt.position.set(-.03,.06,-.03+i*.06);ink(bt,.003);g.add(bt);}
  g.position.set(-2.32,.755,-.75);g.visible=false;scene.add(g);PROPS.push(g);return g;})();
const RCC=(()=>{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(.26,.09,.15),toon(0xe5533d));ink(b,.005);b.position.y=.07;g.add(b);
  const t=new THREE.Mesh(new THREE.BoxGeometry(.13,.06,.12),toon(0xffd24a));ink(t,.004);t.position.set(-.02,.14,0);g.add(t);
  for(const x of[-1,1])for(const z of[-1,1]){const w=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,.04,12),toon(0x14101a));w.rotation.x=Math.PI/2;w.position.set(x*.09,.045,z*.085);g.add(w);}
  const an=new THREE.Mesh(new THREE.CylinderGeometry(.004,.004,.2,6),toon(0x14101a));an.position.set(.1,.2,.05);g.add(an);
  g.visible=false;scene.add(g);PROPS.push(g);return g;})();
const CTL=(()=>{const g=new THREE.Group();const b=new THREE.Mesh(new THREE.BoxGeometry(.13,.04,.08),toon(0x2a2f44));ink(b,.003);g.add(b);
  const st=new THREE.Mesh(new THREE.CylinderGeometry(.008,.008,.05,6),toon(0xe5533d));st.position.set(-.03,.04,0);g.add(st);const a=new THREE.Mesh(new THREE.SphereGeometry(.014,8,6),toon(0xe5533d));a.position.set(-.03,.07,0);g.add(a);
  g.visible=false;scene.add(g);PROPS.push(g);return g;})();
/* ---------- atos do Dudu criança ---------- */
ACTS.kidFaint={dur:Infinity,f:(t,C)=>fallF(t*.6,C)};
ACTS.kidWrite={dur:Infinity,f:(t,C)=>Object.assign({},idleF(t,C),{uL:16,fL:64,uR:36+4*Math.sin(t*9),fR:80+10*Math.sin(t*12+1),lean:15,htilt:-12,lid:.12,eo:1.0,mouth:'smirk',blush:.95,by:-2})};
ACTS.kidWait={dur:Infinity,f:(t,C)=>Object.assign({},idleF(t,C),{uL:34,fL:126,uR:34,fR:126,lean:8,htilt:-10+2*Math.sin(t*.9),lid:.28,eo:1.08,mouth:'worried',blush:.8,by:-3})};
ACTS.kidPlay={dur:Infinity,f:(t,C)=>Object.assign({},idleF(t,C),{lift:6*Math.abs(Math.sin(t*7)),uL:26,fL:62,uR:26,fR:62,lean:4,htilt:6*Math.sin(t*5),mouth:'big',eyes:'happy',blush:1,by:-6})};
/* ---------- tela de cada painel ---------- */
async function TOP4(){
  const T0=simT,at=t=>sleep(Math.max(0,T0+t-simT));
  ST('cozinha11');NARR.clear();HUD.off();NARR.bub=false;
  KCAL.draw(5,true);PNL.set('6 ANOS','19 DIAS',true);
  show(KID4);show(NEY);stoolAt(0,-2.4);place(KID4,0,-2.4,-1.15,.27);place(NEY,1.35,-2.1,-1.3,0);
  KID4.S.look=[-.9,-3.0];NEY.S.look=[0,-2.4];setAct(KID4,'point');setAct(NEY,'idle');
  cut({at:[.35,1.08,-2.5],d:3.4,az:-12,el:4,fov:34,dv:3.2});
  await at(MS.N1);say(NEY,'v4_01');
  await at(MS.K1);say(KID4,'v4_02');setAct(KID4,'hold',{hold:'shock'});KID4.S.look=null;sfx('gasp',.8);
  go({at:[-.1,1.1,-2.4],d:3.0,az:-22,el:3,fov:32,k:[8,6],dv:2.9});
  await at(MS.K1+.55);   /* desmaia de dramático, em câmera lenta */
  setAct(KID4,'kidFaint');sfx('slip',.8);anim(.7,u=>{KID4.S.y=.27*(1-u);});
  go({at:[-.1,.75,-2.4],d:3.6,az:-18,el:12,fov:34,k:[6,5],dv:3.8});
  setAct(NEY,'laugh');
  await at(MS.K1+.55+1.6);sfx('thud',.9);window.shake=1.2;
  await at(MS.D1+.9);
  setAct(KID4,'hold',{hold:'shock'});KID4.S.look=null;       /* mesma cara */
  closeOn(KID4,{h:.8,d:1.4,az:-8,el:2,fov:30,dv:1.7,face:false});
  await at(MS.R2-.1);clockOn(true);
  go({at:KID4,h:.8,d:1.9,az:-8,el:2,fov:30,k:[6,5],dv:2.4});
  await at(MS.R3-.9);clockOn(false);
  /* CARTINHA: 11 MIN */
  show(NEY,false);place(KID4,-2.5,-1.78,0,0);KID4.S.look=null;setAct(KID4,'kidWrite');LETM.visible=true;LET.draw('');
  PNL.set('CARTINHA','11 MIN',true,'LEVOU');
  cut({at:[-2.5,.92,-1.3],d:1.9,az:0,el:12,fov:32,dv:2.05});
  const txt1='Querido Papai Noel,|quero um carro de|COTROLE RMOTO';
  anim(1.5,u=>{LET.draw(txt1.slice(0,Math.floor(txt1.length*u)));});sfx('paper',.5);
  await at(MS.R3+1.6);anim(.5,u=>{LET.draw(txt1,u);});sfx('rub',.6);
  await at(MS.R3+2.3);sfx('paper',.5);const txt2='Querido Papai Noel,|quero um carro de|CONTROLE REMOTO';anim(1.6,u=>{LET.draw(txt2.slice(0,Math.floor(txt2.length*u)));});
  /* CARRINHO: espera 4 h, brinca 4 min */
  await at(MS.R4);LETM.visible=false;CHG.visible=true;PNL.set('ESPERA','4 HORAS',true,'FICOU');setAct(KID4,'kidWait');
  cut({at:[-2.45,.86,-1.2],d:2.2,az:0,el:10,fov:32,dv:2.3});
  anim(2.6,u=>{CHG.userData.led.material.color.setHex(Math.floor(u*8)%2?0xff2a2a:0x551111);});
  await at(MS.R4+3.0);CHG.userData.led.material.color.setHex(0x2aff5a);sfx('ding',.7);
  await at(MS.R4+3.5);setAct(KID4,'kidPlay');holdIn(CTL,KID4,0,{oy:.02,oz:.02});RCC.visible=true;PNL.set('BRINCOU','4 MIN',true,'FICOU');sfx('vroom',.5);
  let rcOn=true;const rcf=on((dt,t)=>{if(!rcOn)return;const a=simT*2.4;RCC.position.set(-1.5+Math.cos(a)*.7,0,-1.0+Math.sin(a)*.5);RCC.rotation.y=-a;});
  cut({at:[-1.9,.62,-1.3],d:3.4,az:0,el:12,fov:34,dv:3.6});
  await at(MS.R5-.2);rcOn=false;off(rcf);RCC.visible=false;holdOut(CTL);CTL.visible=false;CHG.visible=false;
  /* PLACAR: 47 olhadas */
  show(KID4);place(KID4,-1.4,-2.35,-1.4,0);KID4.S.look=[-1.95,-3.1];setAct(KID4,'idle');
  PNL.set('OLHOU O RELÓGIO','0',true,'');
  cut({at:[-1.15,1.2,-2.6],d:3.0,az:-20,el:6,fov:34,dv:3.2});
  const n0=simT;let shown=0;const cf=on(()=>{const n=Math.min(47,Math.floor((simT-n0)*14));if(n!==shown){shown=n;PNL.set('OLHOU O RELÓGIO',String(n),true,'');if(n<47)sfx('tick',.3);else{sfx('sting',.6);}}});
  await at(MS.CUT);off(cf);
  window.__paneDone=true;
}
async function BOT4(){
  const T0=simT,at=t=>sleep(Math.max(0,T0+t-simT));
  ST('escritorio');NARR.clear();HUD.off();NARR.bub=false;
  OFC.clock(19,0);OFC.cal(false);OFC.chairD.position.set(-.4,0,-1.5);MONV(false);
  POSTIT.visible=true;POSTIT.position.set(POST0.x,POST0.y,POST0.z);POSTIT.rotation.set(0,0,.07);POSTIT.scale.setScalar(1);
  TREE.visible=true;TREE.position.set(TREE0.x,TREE0.y,TREE0.z);TREE.rotation.set(0,0,0);OFC.door(0);
  PNL.set('30 ANOS','5 HORAS',false);
  show(DU);place(DU,-.4,-1.5,Math.PI,0);DU.S.look=null;setAct(DU,'sitSleep');phoneRest();HANDC.visible=false;
  cut({at:DU,h:1.22,d:2.4,az:196,el:8,fov:36,dv:2.7});
  await at(1.0);NARR.tag('Zzz',{C:DU,head:true,dur:1.4});
  await at(MS.K1+.9);   /* o celular da mãe toca */
  PH.userData.vib=1;sfx('ring',.8);
  await at(MS.K1+1.3);PH.userData.vib=0;setAct(DU,'sitWake');
  await at(MS.N2-.1);PH.userData.setScr('talk');PH.userData.talk=1;HUD.call('talk','MÃE','CHAMADA DE');
  closeOn(DU,{h:1.28,d:1.9,az:178,el:6,fov:34,dv:2.6,face:false});
  DU.S.look=[PHR.x,PHR.z];setAct(DU,'sitPhoneEyes');
  await at(MS.D1);PH.userData.talk=0;HUD.call('off');DU.S.look=null;
  say(DU,'v4_04');setAct(DU,'sitShock');
  /* o 24 acende e o post-it voa (como na abertura da v3.1) */
  show(DU,false);MONV(true);
  cut({at:[-.3,1.07,-2.098],d:.7,az:0,el:0,fov:30,dv:.8});sfx('whoosh',.9);
  const p1=POSTIT.position.clone();await sleep(.25);
  anim(.55,u=>{POSTIT.position.set(p1.x-.1*u,p1.y-.42*u*u+.1*Math.sin(u*3),p1.z+.6*u);POSTIT.rotation.set(.7*u,1.5*u,.07+3.2*u);});
  OFC.cal(true);sfx('sting',1);flash(.35);window.shake=.8;
  await sleep(.55);POSTIT.visible=false;show(DU);setAct(DU,'sitShock');MONV(false);
  closeOn(DU,{h:1.2,d:1.8,az:178,el:6,fov:34,dv:2.4,face:false});
  await at(MS.R2-.1);clockOn(true);
  await at(MS.R3-.9);clockOn(false);
  /* MENSAGEM: 4 SEG */
  setAct(DU,'sitType');PNL.set('MENSAGEM','4 SEG',false,'LEVOU');
  closeOn(DU,{h:1.1,d:1.9,az:176,el:6,fov:34,dv:2.6,face:false});
  const dots=[...document.querySelectorAll('#dots u')];dots.forEach(u=>u.classList.remove('on'));
  await at(MS.R3+2.4);MCARD.classList.add('on');$('mft').innerHTML='enviando…';
  const m0=simT;let md=0;const mf=on(()=>{const n=Math.min(43,Math.floor((simT-m0)*55));if(n!==md){md=n;for(let i=0;i<n;i++)dots[i].classList.add('on');$('mft').innerHTML=n>=43?'<b>43/43 ENVIADO ✔</b>':n+'/43';if(n>=43)sfx('ding',.6);}});
  sfx('pop',.5);
  await at(MS.R4-.1);off(mf);MCARD.classList.remove('on');setAct(DU,'sitGlad');
  /* COMPRA 1 CLIQUE */
  PNL.set('COMPRA','1 CLIQUE',false,'EM');
  await at(MS.R4+.6);BCARD.classList.add('on');$('bbtn').textContent='COMPRAR COM 1 CLIQUE';$('bbtn').classList.remove('done');
  await at(MS.R4+4.4);$('bbtn').textContent='COMPRADO ✔';$('bbtn').classList.add('done');sfx('cash',.6);sfx('bip',.5);
  await at(MS.R4+5.0);NARR.tag('?',{C:DU,head:true,dur:1.6});setAct(DU,'sitFreeze');
  await at(MS.R5-.2);BCARD.classList.remove('on');
  /* PLACAR: 0 olhadas */
  PNL.set('OLHOU O RELÓGIO','0',false,'');setAct(DU,'sitType');
  closeOn(DU,{h:1.28,d:1.9,az:176,el:6,fov:34,dv:2.6,face:false});
  await at(MS.CUT);
  window.__paneDone=true;
}
async function BAR4(){
  const T0=simT,at=t=>sleep(Math.max(0,T0+t-simT));
  ST('cozinha11');NARR.clear();HUD.off();NARR.bub=false;
  for(const [t,id] of LINES4){await at(t);window.__sfxlog.push(['voice',+simT.toFixed(3),id]);capRun(id);}
  await at(MS.END);
}
async function SOFA4(){
  const T0=simT-MS.CUT,at=t=>sleep(Math.max(0,T0+t-simT));
  ST('sala11');NARR.clear();HUD.off();NARR.bub=false;
  /* relógio de parede da sala (o 1º "olhou o relógio" do adulto) */
  if(!window.__salaClk){window.__salaClk=true;const m=new THREE.Mesh(new THREE.PlaneGeometry(.5,.5),new THREE.MeshBasicMaterial({map:KCLK.tex,transparent:true}));m.position.set(-.3,2.0,-3.36);SETS.sala11.group.add(m);}
  show(DU);place(DU,-.5,-1.64,0,0);DU.S.noSep=true;DU.S.look=[.4,-.6];setAct(DU,'sitChat');
  show(KID4);place(KID4,.5,-1.64,0,0);KID4.S.noSep=true;KID4.S.look=[-.4,-.6];setAct(KID4,'sitKid');
  PNL.set('OLHOU O RELÓGIO','0',true,'');
  cut({at:[0,1.0,-1.64],d:3.4,az:0,el:3,fov:34,dv:3.4});flash(.95);
  await at(MS.K2);say(KID4,'v4_10');capRun('v4_10');KID4.S.look=[-.5,-1.2];
  await at(MS.D2-.6);DU.S.look=[-.3,-3.4];setAct(DU,'sitChat');
  await at(MS.D2);say(DU,'v4_11');capRun('v4_11');setAct(DU,'sitKidPoint');KID4.S.look=[-.3,-3.4];
  go({at:[0,1.0,-1.64],d:3.1,az:0,el:3,fov:33,k:[3,3],dv:3.1});
  await at(MS.D2+.5);PNL.set('OLHOU O RELÓGIO','1',true,'');sfx('ding',.8);sfx('sting',.5);
  await at(MS.R6);capRun('v4_12');setAct(DU,'sitChat');
  go({at:[0,1.0,-1.64],d:3.0,az:0,el:3,fov:32,k:[2,2],dv:3.0});
  await at(MS.R7-.3);CTA4.classList.add('on');DU.S.look=[0,-.6];KID4.S.look=[0,-.6];setAct(DU,'sitChatLaugh');
  await at(MS.R7);capRun('v4_13');
  await at(MS.END);
}
async function SHORT4(){
  window.__paneDone=false;
  if(PG4==='bar')return BAR4();
  if(PG4==='bot')return BOT4();
  if(PG4==='sofa')return SOFA4();
  return TOP4();
}
