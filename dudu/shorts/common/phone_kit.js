/* kit de celular dos Shorts: mkPhone([desenhos]) → grupo com userData.scr(i); phHold/phOff seguem a mão (posição + rotação); ring() vibra */
function mkPhone(draws,scale){const g=new THREE.Group();
  const b=new THREE.Mesh(new THREE.BoxGeometry(.11,.2,.016),toon(0x14101a));ink(b,.005);g.add(b);
  const tx=draws.map(fn=>ctex(160,290,(c,w,h)=>fn(c,w,h)));
  const sc=new THREE.Mesh(new THREE.PlaneGeometry(.098,.18),new THREE.MeshBasicMaterial({map:tx[0]}));sc.position.set(0,0,.0085);g.add(sc);
  g.userData.scr=i=>{sc.material.map=tx[i];sc.material.needsUpdate=true;};g.userData.vib=0;
  g.scale.setScalar(scale||2.2);g.visible=false;scene.add(g);return g;}
const PHH=[];const _ph=new THREE.Vector3();
on(()=>{for(const h of PHH){h.C.ARM[h.i].hand.getWorldPosition(_ph);h.o.position.set(_ph.x+h.dx,_ph.y+h.dy,_ph.z+h.dz);h.o.rotation.set(h.rx,h.ry,h.rz);
  if(h.o.userData.vib>0){const t=simT;h.o.position.x+=Math.sin(t*95)*.006*h.o.userData.vib;h.o.position.y+=Math.cos(t*83)*.004*h.o.userData.vib;}}});
function phHold(o,C,i,dx,dy,dz,rx,ry,rz){const k=PHH.findIndex(h=>h.o===o);if(k>=0)PHH.splice(k,1);PHH.push({o,C,i,dx,dy,dz,rx:rx||0,ry:ry||0,rz:rz||0});o.visible=true;}
function phOff(o){const k=PHH.findIndex(h=>h.o===o);if(k>=0)PHH.splice(k,1);o.visible=false;}
async function ring(o,sec){o.userData.vib=1;sfx('ding',.5);await W(sec||.35);o.userData.vib=0;}
/* poses de braço com celular (guardadas: o s3 tem as suas próprias) */
if(!ACTS.tphone){
ACTS.tphone={dur:Infinity,talkOK:1,f:(t,C)=>Object.assign({},idleF(t,C),{side:0,uR:70,fR:120,lean:8,htilt:6,mouth:'smile',eyes:'open',lid:.3,lookY:-.75,ba:6,by:-2})};
ACTS.dcall={dur:Infinity,talkOK:1,f:(t,C)=>Object.assign({},idleF(t,C),{side:0,uR:95,fR:170,lean:2,htilt:-5,mouth:'smile',eyes:'open'})};}
