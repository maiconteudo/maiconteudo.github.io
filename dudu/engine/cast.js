/* ===== ELENCO ===== */
const tiao=regChar(makeChar({name:'tiao',label:'',chain:true,hair:{style:'short',color:0x1b1522,shades:{}},apron:0xe5533d}));const dudu=tiao;
const neide=regChar(makeChar({name:'neide',label:'DONA NEIDE',skin:0xeab48a,top:0xff6f91,torsoStyle:'dress',apron:0xffffff,shoe:0x8a4a3a,sole:0x3a2418,scale:.95,glasses:0xb0468a,hair:{style:'bun',color:0x9a9aa8,tie:0xff6f91},cheek:0xff6f6f,blush:.8,limb:1.05}));
const ze=regChar(makeChar({name:'ze',label:'SEU ZÉ',skin:0xe3a67a,top:0xc8352d,torsoStyle:'belly',torsoX:.7,shoulder:.14,limb:1.2,build:1.15,pants:0x2a3a5a,shoe:0x3a2418,sole:0x14101a,scale:1.0,must:0x2a1a14,hair:{style:'sides',color:0x3a2a22,toupee:0x5a3a24},cheek:0xe86a5a}));
const marcao=regChar(makeChar({name:'marcao',label:'MARCÃO',skin:0xa56d48,top:0x3d7fd6,torsoStyle:'belly',torsoX:.74,shoulder:.16,limb:1.4,build:1.3,pants:0x2a2530,shoe:0xe5533d,sole:0xffffff,scale:1.12,hair:{style:'flat',color:0x14101a},cheek:0xd45a4a}));
const lia=regChar(makeChar({name:'lia',label:'LIA',skin:0xd29a72,top:0xffe14d,torsoStyle:'dress',shoe:0xff7aa0,scale:.68,hair:{style:'pigtails',color:0x3a2418,tie:0xff5d7a},blush:.9,cheek:0xff6f8a}));
const vera=regChar(makeChar({name:'vera',label:'DRA. VERA',skin:0xd9a07a,top:0x2f7d6a,torsoStyle:'shirt',pants:0x2a2f3a,shoe:0x1a1d24,sole:0x0e1016,scale:.97,glasses:0x1c2230,hair:{style:'bun',color:0x2a1a14,tie:0x2f7d6a},cheek:0xe86a5a,blush:.5}));
const LOOKS={
 base:{top:0xffffff,apron:null,hair:{style:'short',color:0x1b1522,shades:{}},hat:null},
 semoculos:{top:0xffffff,apron:null,hair:{style:'short',color:0x1b1522},hat:null},
 padeiro:{top:0xffffff,hair:null,hat:{type:'chef',color:0xffffff},apron:0xe5533d},
 entregador:{top:0xd6402c,apron:null,hair:{style:'ponytail'},hat:{type:'helmet',color:0xd6402c}},
 passeador:{top:0x4fae62,apron:null,hair:{style:'afro'},hat:null},
 mudanca:{top:0xff9d4d,apron:null,hair:{style:'mohawk'},hat:{type:'band',color:0xe5533d}},
 cowboy:{top:0xffffff,apron:null,hair:null,hat:{type:'cowboy',color:0x9a5a2c}},
 estatua:{top:0xffffff,apron:null,hair:{style:'pompadour'},hat:null}
};
function look(C,name){C.setLook(Object.assign({apron:null,hat:null},LOOKS[name]));}
tiao.setLook({apron:null});
if(tiao.apronM)tiao.apronM.visible=false;
GAG.dog=makeDog();GAG.dough=makeDough();GAG.scooter=makeScooter();GAG.sofa=makeSofa();GAG.pigeon=makePigeon();makeCoins(64);
GAG.pizzas=[];for(let i=0;i<10;i++){const p=makePizzaBox(i);p.visible=false;scene.add(p);GAG.pizzas.push(p);}
GAG.leash=mesh(new THREE.CylinderGeometry(.014,.014,1,6),toon(0xd6402c),false);GAG.leash.visible=false;scene.add(GAG.leash);
GAG.props=[];
function attachBoth(C,obj,off,rot){C.props=C.props||[];C.props.push({obj,off,rot});C.pel.add(obj);}
function detachProps(C){if(C.props){C.props.forEach(p=>{C.pel.remove(p.obj);});}C.props=[];}
function hideAll(){CHARS.forEach(c=>c.root.visible=false);GAG.dog.root.visible=false;GAG.dough.visible=false;GAG.scooter.visible=false;GAG.sofa.visible=false;GAG.pigeon.visible=false;GAG.pizzas.forEach(p=>p.visible=false);GAG.leash.visible=false;coinsClear();}
