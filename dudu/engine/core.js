/* ===== CORE: utilidades, renderer, luz, materiais, relógio de simulação ===== */
const D=Math.PI/180,TAU=Math.PI*2;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t;
const easeOutBack=x=>{x=clamp(x,0,1);const a=1.70158,b=a+1;return 1+b*Math.pow(x-1,3)+a*Math.pow(x-1,2)};
const easeInOut=x=>{x=clamp(x,0,1);return x*x*(3-2*x)};
function rnd(seed){let s=Math.abs(seed|0)%2147483647||7;return()=>{s=s*16807%2147483647;return(s-1)/2147483646;};}
class Sp{constructor(v,k=150,c=15){this.v=v;this.t=v;this.vel=0;this.k=k;this.c=c}
  step(dt){const n=Math.max(1,Math.ceil(dt/.004)),h=dt/n;for(let i=0;i<n;i++){this.vel+=(this.k*(this.t-this.v)-this.c*this.vel)*h;this.v+=this.vel*h;}return this.v}
  snap(v){this.v=this.t=v;this.vel=0}}
function shade(hex,f){const c=parseInt(hex.slice(1),16);let r=c>>16,g=(c>>8)&255,b=c&255;const t=f<0?0:255,p=Math.abs(f);r=Math.round((t-r)*p+r);g=Math.round((t-g)*p+g);b=Math.round((t-b)*p+b);return `rgb(${r},${g},${b})`}
let simT=0;
const stage=document.getElementById('stage');
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,window.__maxPR||2));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
stage.insertBefore(renderer.domElement,stage.firstChild);
const scene=new THREE.Scene();scene.fog=new THREE.Fog(0xffd7b0,20,95);
const camera=new THREE.PerspectiveCamera(46,9/16,.1,500);
function glowTex(stops){const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');const gr=x.createRadialGradient(64,64,0,64,64,64);stops.forEach(s=>gr.addColorStop(s[0],s[1]));x.fillStyle=gr;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c)}
function ctex(w,h,fn,rep){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.anisotropy=8;if(rep){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rep[0],rep[1]);}return t}
/* céu */
const sky=new THREE.Mesh(new THREE.SphereGeometry(300,32,18),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
 uniforms:{top:{value:new THREE.Color(.30,.60,.92)},mid:{value:new THREE.Color(.66,.84,.97)},hor:{value:new THREE.Color(1,.86,.66)}},
 vertexShader:'varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform vec3 top;uniform vec3 mid;uniform vec3 hor;varying vec3 vP;void main(){float h=normalize(vP).y;vec3 c=mix(hor,mid,smoothstep(.0,.2,h));c=mix(c,top,smoothstep(.18,.75,h));c=mix(hor*.95,c,smoothstep(-.06,.0,h));gl_FragColor=vec4(c,1.);}'}));
sky.renderOrder=-20;scene.add(sky);
const sun=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex([[0,'rgba(255,250,210,1)'],[.12,'rgba(255,240,190,.95)'],[.3,'rgba(255,214,140,.35)'],[1,'rgba(255,200,120,0)']]),fog:false,depthWrite:false,transparent:true}));
sun.position.set(60,34,-170);sun.scale.set(90,90,1);sun.renderOrder=-19;scene.add(sun);
const cloudTex=ctex(256,128,(c,W,H)=>{[[90,70,50],[140,60,60],[190,72,46],[120,82,40],[165,84,40]].forEach(b=>{const gr=c.createRadialGradient(b[0],b[1],0,b[0],b[1],b[2]);gr.addColorStop(0,'rgba(255,255,255,.95)');gr.addColorStop(.6,'rgba(255,248,240,.7)');gr.addColorStop(1,'rgba(255,240,230,0)');c.fillStyle=gr;c.fillRect(0,0,W,H);});});
const clouds=[];for(let i=0;i<9;i++){const s=new THREE.Sprite(new THREE.SpriteMaterial({map:cloudTex,transparent:true,fog:false,depthWrite:false,opacity:.9}));s.position.set(-120+i*30+(i%2)*10,45+(i%3)*14,-160-(i%2)*30);s.renderOrder=-18;s.scale.set(60+(i%3)*14,30+(i%3)*7,1);scene.add(s);clouds.push(s);}
/* luzes */
const hemi=new THREE.HemisphereLight(0xcfe6ff,0xf2b27c,.62);scene.add(hemi);
const dl=new THREE.DirectionalLight(0xffd7a0,.95);dl.position.set(10,9,6);dl.target.position.set(0,0,0);
dl.castShadow=true;dl.shadow.mapSize.set(2048,2048);{const s=dl.shadow.camera;s.left=-9;s.right=9;s.top=9;s.bottom=-9;s.near=1;s.far=50;}dl.shadow.bias=-.0006;
scene.add(dl,dl.target);
const rimL=new THREE.DirectionalLight(0xbfdcff,.3);rimL.position.set(-6,3,-9);scene.add(rimL);
const fillL=new THREE.DirectionalLight(0xffe6c8,.4);fillL.position.set(-3,4,12);scene.add(fillL);
/* ambiente reflexivo (LDR) */
const envCv=document.createElement('canvas');envCv.width=1024;envCv.height=512;
(function(){const c=envCv.getContext('2d'),W=1024,H=512;let g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#6f95d8');g.addColorStop(.42,'#c9d8ee');g.addColorStop(.5,'#f2d3a8');g.addColorStop(.58,'#7a5640');g.addColorStop(1,'#2a1d18');c.fillStyle=g;c.fillRect(0,0,W,H);
 function win(u,v,w,h,col,r){c.save();c.filter='blur(3px)';c.fillStyle=col;const x=u*W-w/2,y=(1-v)*H-h/2;c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h);c.fill();c.restore();}
 win(.83,.70,150,70,'#ffffff',10);win(.83,.70,70,30,'#fffdf5',6);win(.30,.62,36,150,'#ffcf94',14);win(.72,.58,70,26,'#cfe4ff',8);win(.5,.9,120,40,'#e6f0ff',12);})();
const envTex=(function(){const t=new THREE.CanvasTexture(envCv);t.encoding=THREE.sRGBEncoding;t.mapping=THREE.EquirectangularReflectionMapping;const pm=new THREE.PMREMGenerator(renderer);const r=pm.fromEquirectangular(t).texture;t.dispose();return r;})();
/* materiais toon */
const toonGrad=(()=>{const d=new Uint8Array([232,245,255]);const t=new THREE.DataTexture(d,3,1,THREE.LuminanceFormat);t.minFilter=t.magFilter=THREE.NearestFilter;t.needsUpdate=true;return t;})();
const toon=c=>new THREE.MeshToonMaterial({color:c,gradientMap:toonGrad});
const INKC=0x14101a;
const matLine=new THREE.MeshBasicMaterial({color:INKC});
const matInk=new THREE.MeshBasicMaterial({color:INKC,side:THREE.BackSide,fog:false});
const matWhite=toon(0xffffff),matBlack=new THREE.MeshBasicMaterial({color:0x0a0709}),matHi=new THREE.MeshBasicMaterial({color:0xffffff});
function mesh(g,m,cast){const o=new THREE.Mesh(g,m);o.castShadow=cast!==false;return o}
const sph=(r,w,h)=>new THREE.SphereGeometry(r,w||20,h||14);
function ink(m,t,radial){const g=m.geometry.clone(),p=g.attributes.position,n=g.attributes.normal,sc=m.scale;
  for(let i=0;i<p.count;i++){let nx=n.getX(i),ny=radial?0:n.getY(i),nz=n.getZ(i);const l=Math.hypot(nx,ny,nz);if(l<1e-4)continue;nx/=l;ny/=l;nz/=l;
    p.setXYZ(i,p.getX(i)+nx*t/sc.x,p.getY(i)+ny*t/(radial?1:sc.y),p.getZ(i)+nz*t/sc.z);}
  const h=new THREE.Mesh(g,matInk);h.castShadow=false;m.add(h);return h;}
/* esperas por tempo de simulação */
const waiters=[];function sleep(s){return new Promise(res=>waiters.push({t:simT+s,res}))}
function tickWaiters(){for(let i=waiters.length-1;i>=0;i--)if(simT>=waiters[i].t){const w=waiters.splice(i,1)[0];w.res();}}
/* log de sons (para sintetizar o áudio depois) */
window.__sfxlog=[];function sfx(name,vol){window.__sfxlog.push([name,+simT.toFixed(3),vol||1]);}
