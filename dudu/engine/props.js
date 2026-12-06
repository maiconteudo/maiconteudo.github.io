let G=null;const TREES=[],LAMPG=[],BUNTS=[];
const cobbleTex=ctex(512,512,(x,w,h)=>{const r=rnd(5);x.fillStyle='#8f6a46';x.fillRect(0,0,w,h);const rows=14,rh=h/rows;
  for(let j=0;j<rows;j++){const n=7,sw=w/n,off=(j%2)*sw/2;for(let i=-1;i<=n;i++){const px=i*sw+off+2,py=j*rh+2,s=r();const cc=s<.3?'#f1d9ae':s<.65?'#e0bf8c':'#cfa974';
    const gr=x.createLinearGradient(0,py,0,py+rh);gr.addColorStop(0,cc);gr.addColorStop(1,shade(cc,-.1));x.fillStyle=gr;x.beginPath();x.roundRect?x.roundRect(px,py,sw-4,rh-4,9):x.rect(px,py,sw-4,rh-4);x.fill();
    x.fillStyle='rgba(255,255,255,.18)';x.fillRect(px+4,py+2,sw-14,3);}}
  for(let i=0;i<500;i++){x.fillStyle=r()<.5?'rgba(0,0,0,.05)':'rgba(255,255,255,.06)';x.fillRect(r()*w,r()*h,2+r()*5,2+r()*4);}},[13,13]);
function win(x0,x,y,w,h,frame,shut,lit){
  if(shut){x0.fillStyle=shut;x0.fillRect(x-w*.44,y,w*.4,h);x0.fillRect(x+w*1.04,y,w*.4,h);x0.strokeStyle='rgba(0,0,0,.18)';x0.lineWidth=1.5;for(let k=1;k<7;k++){const yy=y+h*k/7;x0.beginPath();x0.moveTo(x-w*.44,yy);x0.lineTo(x-w*.04,yy);x0.moveTo(x+w*1.04,yy);x0.lineTo(x+w*1.44,yy);x0.stroke();}}
  x0.fillStyle=frame;x0.fillRect(x-4,y-4,w+8,h+8);
  const gl=x0.createLinearGradient(x,y,x+w,y+h);if(lit){gl.addColorStop(0,'#ffe9a8');gl.addColorStop(1,'#ffb35e');}else{gl.addColorStop(0,'#d2ecff');gl.addColorStop(1,'#6ea6d6');}
  x0.fillStyle=gl;x0.fillRect(x,y,w,h);x0.strokeStyle=frame;x0.lineWidth=3;x0.beginPath();x0.moveTo(x+w/2,y);x0.lineTo(x+w/2,y+h);x0.moveTo(x,y+h*.45);x0.lineTo(x+w,y+h*.45);x0.stroke();
  x0.fillStyle='#fff4e0';x0.fillRect(x-7,y+h+3,w+14,6);x0.fillStyle='rgba(0,0,0,.2)';x0.fillRect(x-7,y+h+9,w+14,3);
  x0.fillStyle='rgba(255,255,255,.34)';x0.beginPath();x0.moveTo(x+4,y+4);x0.lineTo(x+w*.42,y+4);x0.lineTo(x+4,y+h*.42);x0.fill();}
function facade(o){
  const PX=56,w=Math.round((o.face==='x'||o.face==='-x'?o.d:o.bw)*PX),h=Math.round(o.h*PX);
  return ctex(w,h,(x,cw,ch)=>{const r=rnd(o.seed||1);
    const gr=x.createLinearGradient(0,0,0,ch);gr.addColorStop(0,o.color);gr.addColorStop(1,shade(o.color,-.16));x.fillStyle=gr;x.fillRect(0,0,cw,ch);
    for(let i=0;i<320;i++){x.fillStyle=r()<.5?'rgba(255,255,255,.035)':'rgba(0,0,0,.04)';x.fillRect(r()*cw,r()*ch,8+r()*44,3+r()*9);}
    x.fillStyle=o.trim;x.fillRect(0,0,cw,.42*PX);x.fillStyle='rgba(0,0,0,.22)';x.fillRect(0,.42*PX,cw,5);
    const gH=(o.ground==='none'?0:2.9)*PX,top=.65*PX,cols=o.cols,rows=o.rows,cwid=cw/cols,area=ch-gH-top-.35*PX,chh=area/rows;
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const cx=(i+.5)*cwid,cy=top+(j+.5)*chh,ww=Math.min(1.05*PX,cwid*.46),wh=Math.min(1.6*PX,chh*.62);win(x,cx-ww/2,cy-wh/2,ww,wh,o.trim,o.shut,r()<.2);}
    const gy=ch-gH;
    x.fillStyle='rgba(0,0,0,.1)';x.fillRect(0,gy-4,cw,4);
    if(o.ground==='shop'){
      x.fillStyle=o.sign.bg;x.fillRect(.5*PX,gy+2,cw-1*PX,.62*PX);x.fillStyle='rgba(255,255,255,.16)';x.fillRect(.5*PX,gy+2,cw-1*PX,5);
      x.font=`700 ${Math.round(.46*PX)}px Fredoka,Arial Black,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.lineWidth=7;x.strokeStyle='rgba(0,0,0,.35)';x.strokeText(o.sign.text,cw/2,gy+2+.31*PX);x.fillStyle=o.sign.fg;x.fillText(o.sign.text,cw/2,gy+2+.33*PX);
      const sx=.7*PX,sw=cw-1.4*PX,sy=gy+.8*PX,sh=2.1*PX;x.fillStyle='#4a2c1e';x.fillRect(sx-5,sy-5,sw+10,sh+8);
      const ig=x.createLinearGradient(0,sy,0,sy+sh);ig.addColorStop(0,'#fff0c0');ig.addColorStop(1,'#ffa456');x.fillStyle=ig;x.fillRect(sx,sy,sw,sh);
      if(o.draw){o.draw(x,sx,sy,sw,sh,PX);}else{
      x.fillStyle='#8a4d22';for(const yy of[.45,1.2])x.fillRect(sx+6,sy+yy*PX*1.1,sw-12,7);
      for(let i=0;i<9;i++){const bx=sx+30+i*(sw-60)/8;for(const yy of[.45,1.2]){x.fillStyle=i%3===0?'#b9692c':'#d38a40';x.beginPath();x.ellipse(bx,sy+yy*PX*1.1-9,17,9,0,0,TAU);x.fill();x.fillStyle='rgba(255,230,170,.7)';x.beginPath();x.ellipse(bx-3,sy+yy*PX*1.1-12,9,3,0,0,TAU);x.fill();}}
      }
      const dx=cw*(o.doorX||.5)-.55*PX;x.fillStyle='#4a2c1e';x.fillRect(dx-6,sy-5,1.1*PX+12,sh+8);x.fillStyle='#2f8f5b';x.fillRect(dx,sy,1.1*PX,sh);x.fillStyle='rgba(255,255,255,.4)';x.fillRect(dx+8,sy+10,1.1*PX-16,sh*.4);x.fillStyle='#f2b92b';x.beginPath();x.arc(dx+1.1*PX-10,sy+sh*.55,4,0,TAU);x.fill();
    } else if(o.ground==='door'){
      const dw=1.3*PX,dh=2.3*PX,dx=cw/2-dw/2;x.fillStyle=o.trim;x.fillRect(dx-8,gy+.5*PX-8,dw+16,dh+8);x.fillStyle='#7a4a2a';x.beginPath();x.moveTo(dx,gy+.5*PX+dh);x.lineTo(dx,gy+.5*PX+dw/2);x.arc(dx+dw/2,gy+.5*PX+dw/2,dw/2,Math.PI,0);x.lineTo(dx+dw,gy+.5*PX+dh);x.fill();
      x.fillStyle='rgba(0,0,0,.15)';x.fillRect(dx+dw/2-2,gy+.5*PX,4,dh);x.fillStyle='#f2b92b';x.beginPath();x.arc(dx+dw-12,gy+.5*PX+dh*.55,4,0,TAU);x.fill();
      for(const side of[-1,1]){const wx=cw/2+side*(cw*.28)-.45*PX;win(x,wx,gy+.55*PX,.9*PX,1.2*PX,o.trim,o.shut,r()<.3);}
    }
    x.fillStyle='rgba(0,0,0,.28)';x.fillRect(0,ch-.45*PX,cw,.45*PX);
    const sh=x.createLinearGradient(0,0,0,.9*PX);sh.addColorStop(0,'rgba(0,0,0,.22)');sh.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=sh;x.fillRect(0,.4*PX,cw,.9*PX);
  });}
function building(o){
  const side=new THREE.MeshLambertMaterial({color:new THREE.Color(o.color).multiplyScalar(.95)});
  const front=new THREE.MeshLambertMaterial({map:facade(o)});
  const mats=[side,side,new THREE.MeshLambertMaterial({color:o.trim}),side,side,side];
  mats[o.face==='x'?0:o.face==='-x'?1:4]=front;
  const m=new THREE.Mesh(new THREE.BoxGeometry(o.bw,o.h,o.d),mats);m.position.set(o.x,o.h/2,o.z);m.castShadow=m.receiveShadow=true;G.add(m);
  const cap=new THREE.Mesh(new THREE.BoxGeometry(o.bw+.5,.45,o.d+.5),new THREE.MeshLambertMaterial({color:o.roof||'#c8553a'}));cap.position.set(o.x,o.h+.2,o.z);cap.castShadow=true;G.add(cap);
  if(o.chim){const ch=new THREE.Mesh(new THREE.BoxGeometry(.8,1.6,.8),new THREE.MeshLambertMaterial({color:'#b5654a'}));ch.position.set(o.x+o.chim,o.h+1,o.z);ch.castShadow=true;G.add(ch);}
  return m;}
const walkTex=ctex(512,64,(x,w,h)=>{x.fillStyle='#efe3cf';x.fillRect(0,0,w,h);x.strokeStyle='rgba(120,90,60,.35)';x.lineWidth=3;for(let i=0;i<=8;i++){x.beginPath();x.moveTo(i*64,0);x.lineTo(i*64,h);x.stroke();}x.fillStyle='rgba(255,255,255,.4)';x.fillRect(0,0,w,5);},[10,1]);
function awning(x,y,z,w,cols){const t=ctex(256,64,(c,W,H)=>{for(let i=0;i<8;i++){c.fillStyle=i%2?cols[1]:cols[0];c.fillRect(i*W/8,0,W/8,H);}c.fillStyle='rgba(0,0,0,.18)';c.fillRect(0,H-10,W,10);},[w/1.2,1]);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,1.3),new THREE.MeshLambertMaterial({map:t,side:THREE.DoubleSide}));m.position.set(x,y,z);m.rotation.x=-1.0;m.castShadow=true;G.add(m);
  const sc=new THREE.Mesh(new THREE.BoxGeometry(w,.12,.16),new THREE.MeshLambertMaterial({color:cols[1]}));sc.position.set(x,y-.52,z+.62);G.add(sc);}
function M(c){return new THREE.MeshLambertMaterial({color:c})}
function add(m,x,y,z,sh=true){m.position.set(x,y,z);m.castShadow=sh;m.receiveShadow=true;G.add(m);return m}
function tree(x,z,s){const gr=new THREE.Group();gr.position.set(x,0,z);gr.scale.setScalar(s);
  const tr=new THREE.Mesh(new THREE.CylinderGeometry(.13,.22,2.6,8),M('#7a4a2a'));tr.position.y=1.3;tr.castShadow=true;gr.add(tr);
  const cols=['#3f9a56','#4fae62','#5cb86a','#3a8f50','#6cc477'],pos=[[0,3.5,0,1.5],[-.9,3.2,.2,1.1],[.95,3.3,-.1,1.15],[.1,4.4,0,1.05],[-.3,3.9,.7,.9],[.5,3.9,-.6,.85]];
  pos.forEach((p,i)=>{const m=new THREE.Mesh(new THREE.IcosahedronGeometry(p[3],1),new THREE.MeshStandardMaterial({color:cols[i%5],flatShading:true,roughness:1,metalness:0}));m.position.set(p[0],p[1],p[2]);m.castShadow=true;gr.add(m);});
  G.add(gr);TREES.push(gr);return gr;}
function lamp(x,z){const gr=new THREE.Group();gr.position.set(x,0,z);
  const pole=new THREE.Mesh(new THREE.CylinderGeometry(.06,.09,4.2,8),M('#2f4f43'));pole.position.y=2.1;pole.castShadow=true;gr.add(pole);
  const base=new THREE.Mesh(new THREE.CylinderGeometry(.18,.22,.4,8),M('#2f4f43'));base.position.y=.2;gr.add(base);
  const arm=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,.9,6),M('#2f4f43'));arm.rotation.z=Math.PI/2;arm.position.set(.4,4.15,0);gr.add(arm);
  const bulb=new THREE.Mesh(new THREE.SphereGeometry(.26,12,10),new THREE.MeshBasicMaterial({color:0xffe7a8}));bulb.position.set(.85,4.0,0);gr.add(bulb);
  const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex([[0,'rgba(255,230,150,.9)'],[.3,'rgba(255,200,110,.35)'],[1,'rgba(255,190,100,0)']]),transparent:true,depthWrite:false,fog:false}));gl.scale.set(2.6,2.6,1);gl.position.copy(bulb.position);gr.add(gl);LAMPG.push(gl);
  G.add(gr);}
function bench(x,z,ry){const g2=new THREE.Group();g2.position.set(x,0,z);g2.rotation.y=ry;
  const wood=M('#a4673a'),iron=M('#2f3b4f');
  [-.55,.55].forEach(px=>{const l=new THREE.Mesh(new THREE.BoxGeometry(.08,.5,.6),iron);l.position.set(px,.25,0);l.castShadow=true;g2.add(l);const b=new THREE.Mesh(new THREE.BoxGeometry(.08,.5,.08),iron);b.position.set(px,.7,-.28);g2.add(b);});
  const seat=new THREE.Mesh(new THREE.BoxGeometry(1.5,.07,.5),wood);seat.position.y=.52;seat.castShadow=true;g2.add(seat);
  const back=new THREE.Mesh(new THREE.BoxGeometry(1.5,.32,.06),wood);back.position.set(0,.85,-.28);back.castShadow=true;g2.add(back);G.add(g2);}
function barrel(x,z){const b=add(new THREE.Mesh(new THREE.CylinderGeometry(.42,.38,.9,14),M('#9a5a2c')),x,.45,z);[.25,.7].forEach(y=>{const r=new THREE.Mesh(new THREE.TorusGeometry(.41,.03,6,16),M('#3a2a22'));r.rotation.x=Math.PI/2;r.position.set(x,y,z);G.add(r);});}
function crate(x,z,fruit,ry){const c=add(new THREE.Mesh(new THREE.BoxGeometry(.7,.45,.5),M('#b5803f')),x,.225,z);c.rotation.y=ry||0;
  for(let i=0;i<6;i++){const f=new THREE.Mesh(new THREE.SphereGeometry(.11,8,8),M(fruit));f.position.set(x-.25+(i%3)*.25,.5,z-.1+Math.floor(i/3)*.2);f.castShadow=true;G.add(f);}}
function pot(x,z,s){const p=add(new THREE.Mesh(new THREE.CylinderGeometry(.28*s,.2*s,.4*s,10),M('#c8553a')),x,.2*s,z);const b=new THREE.Mesh(new THREE.IcosahedronGeometry(.34*s,1),new THREE.MeshStandardMaterial({color:'#4fae62',flatShading:true,roughness:1,metalness:0}));b.position.set(x,.58*s,z);b.castShadow=true;G.add(b);[0,1,2].forEach(i=>{const f=new THREE.Mesh(new THREE.SphereGeometry(.07*s,6,6),M(['#ff7aa0','#ffe14d','#fff'][i]));f.position.set(x+Math.cos(i*2.1)*.22*s,.7*s+i*.04,z+Math.sin(i*2.1)*.22*s);G.add(f);});}
function bunting(z,y0,y1,sag,x0,x1){const gr=new THREE.Group();const n=22,pts=[];
  for(let i=0;i<=n;i++){const t=i/n;pts.push(new THREE.Vector3(lerp(x0,x1,t),lerp(y0,y1,t)-sag*Math.sin(Math.PI*t),z));}
  gr.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),new THREE.LineBasicMaterial({color:0x5a3a3a})));
  const cols=[0xe5533d,0xf2b92b,0x2fa59d,0x3d7fd6,0xea7a2b];
  for(let i=0;i<n;i++){const a=pts[i],b=pts[i+1],mx=(a.x+b.x)/2,my=(a.y+b.y)/2,w=.42;
    const geo=new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-w,0,0),new THREE.Vector3(w,0,0),new THREE.Vector3(0,-.75,0)]);geo.computeVertexNormals();
    const m=new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:cols[i%5],side:THREE.DoubleSide}));m.position.set(mx,my,z);m.userData.ph=i*.7;gr.add(m);}
  G.add(gr);BUNTS.push(gr);}
function bush(x,z,s){const gr=new THREE.Group();gr.position.set(x,0,z);for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.IcosahedronGeometry(.5*s*(.7+Math.random()*.5),1),new THREE.MeshStandardMaterial({color:['#3f9a56','#4fae62','#5cb86a'][i%3],flatShading:true,roughness:1,metalness:0}));m.position.set((i-2)*.35*s,.4*s+Math.random()*.2,Math.random()*.3);m.castShadow=true;gr.add(m);}G.add(gr);return gr;}
