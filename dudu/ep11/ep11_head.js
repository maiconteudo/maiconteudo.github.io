const SHORT=new URLSearchParams(location.search).get('short')==='1';const TRIM=SHORT;
/* ===== EPISÓDIO 11 — NATAL: "Falta muito?" (o tempo não passa mais rápido; a gente se acostuma) ===== */
const W=s=>sleep(s);
const DM=o=>{o=Object.assign({},o);if(window.VERT&&o.dv!==undefined)o.d=o.dv;delete o.dv;if(o.d)o.d=o.d*(o.d<6?1.32:1.12);return o;};
const cut=o=>shot(Object.assign({},DM(o),{cut:true}));
const go=o=>shot(Object.assign({},DM(o),{cut:false}));
const EZ=x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2;
function on(f){everyFrame.push(f);return f;}
function off(f){const i=everyFrame.indexOf(f);if(i>=0)everyFrame.splice(i,1);}
/* ===== ELENCO ===== */
const SK=[0xf0c49c,0xe3a67a,0xc88a64,0xa56d48,0x8a5a3a,0xeab48a,0xd9a07a,0xd29a72];
function npc(name,o){return regChar(makeChar(Object.assign({name,label:'',skin:SK[1],top:0xffffff,torsoStyle:'shirt',pants:0x3a3f50,shoe:0x2a2530,sole:0x14101a,scale:1,hair:{style:'short',color:0x2a1a14},cheek:0xf08a7a,blush:.5},o)));}
const DU=dudu,NE=neide,ZE=ze,MA=marcao;
/* pensamento do Dudu (voz com reverb, legenda azulada) */
const think=id=>{window.__sfxlog.push(['voice',+simT.toFixed(3),id]);showCap(SCRIPT[id],VOICE.durs[id],'',true);return sleep(VOICE.durs[id]+.1);};
/* ===== HUD do Ep.11: FALTAM hh:mm PRO NATAL · RELÓGIO REAL 1,0× (nunca muda) · chamada da mãe ===== */
const bumpEl=e=>{e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump');};
const HUD={t:300,
  faltam(min,bump){HUD.t=min;const h=Math.floor(min/60),m=Math.round(min-h*60);$('faltamV').innerHTML=h+'<small>h</small>'+String(m).padStart(2,'0');$('faltam').classList.toggle('low',min<120);if(bump)bumpEl($('faltam'));},
  faltamTo(min,dur){const a=HUD.t;return anim(dur||.8,u=>HUD.faltam(a+(min-a)*u),EZ);},
  showF(on){$('faltam').classList.toggle('on',on!==false);},
  rel(on){$('rel').classList.toggle('on',on!==false);},
  relHit(){bumpEl($('rel'));},
  call(state,who,sub){const c=$('call');c.classList.toggle('on',state!=='off');c.classList.toggle('talk',state==='talk');if(who)$('callN').textContent=who;if(sub)$('callE').textContent=sub;},
  off(){['faltam','rel','call'].forEach(i=>$(i).classList.remove('on'));}};
/* ===== adereços na mão ===== */
const _hp=new THREE.Vector3();
const HP=[];
on(()=>{for(const h of HP){h.C.ARM[h.i].hand.getWorldPosition(_hp);h.obj.position.set(_hp.x+(h.ox||0),_hp.y+(h.oy||0),_hp.z+(h.oz||0));}});
function holdIn(obj,C,i,o){holdOut(obj);HP.push(Object.assign({obj,C,i},o||{}));obj.visible=true;}
function holdOut(obj){const k=HP.findIndex(h=>h.obj===obj);if(k>=0)HP.splice(k,1);}
/* ===== apoio de câmera: closeOn recua/gira se houver gente no caminho; limites por cenário ===== */
NARR.col.rafael='#9ae7ff';
const BND={escritorio:[-5.1,5.1,-4.8,6.0]};
const closeOn=(C,o)=>{o=Object.assign({at:C,h:1.2,d:2.5,az:0,el:3,fov:34,rate:0,face:true},o||{});if(window.VERT&&o.dv!==undefined){o.d=o.dv;}delete o.dv;if(o.rel){o.az+=C.hd.t*180/Math.PI;}const faceIt=o.face,free=o.free;delete o.rel;delete o.face;delete o.free;
  const dd=o.d*(o.d<6?1.32:1.12),ce=Math.cos(o.el*Math.PI/180),others=CHARS.filter(c=>c!==C&&c.root.visible),bn=window.CURSET&&BND[window.CURSET.name];
  const ok=a=>{const r=a*Math.PI/180,cx=C.S.x+Math.sin(r)*ce*dd,cz=C.S.z+Math.cos(r)*ce*dd;
    if(bn&&(cx<bn[0]||cx>bn[1]||cz<bn[2]||cz>bn[3]))return false;
    for(const X of others){const dx=X.S.x-C.S.x,dz=X.S.z-C.S.z,vx=cx-C.S.x,vz=cz-C.S.z,L2=vx*vx+vz*vz;
      let t=Math.max(0,Math.min(1,(dx*vx+dz*vz)/L2));const px=C.S.x+vx*t-X.S.x,pz=C.S.z+vz*t-X.S.z;
      if(Math.hypot(px,pz)<1.05)return false;if(Math.hypot(cx-X.S.x,cz-X.S.z)<1.35)return false;}
    return true;};
  let best=o.az;if(!free&&!ok(o.az)){let f=false;for(let k=1;k<=18&&!f;k++)for(const sg of [1,-1]){const a=o.az+sg*k*10;if(ok(a)){best=a;f=true;break;}}}
  o.az=best;if(faceIt){const r=best*Math.PI/180;faceTo(C,C.S.x+Math.sin(r)*ce*dd,C.S.z+Math.cos(r)*ce*dd);}return cut(o);};
function route(C,pts,speed,act){let i=0;const pr=setAct(C,act||'walk',{to:pts[0],speed:speed||1});
  if(pts.length>1){const f=on(()=>{const S=C.S;if(S.act!==(act||'walk')){off(f);return;}if(i<pts.length-1&&Math.hypot(pts[i][0]-S.x,pts[i][1]-S.z)<.32){i++;S.walkTarget=pts[i];}if(i>=pts.length-1)off(f);});}
  return pr;}
const faceCam=(...Cs)=>Cs.forEach(c=>faceTo(c,c.S.x,c.S.z+10));
