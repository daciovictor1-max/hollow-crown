'use strict';
const $=id=>document.getElementById(id);
const R=new THREE.WebGLRenderer({antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,1.5));document.body.prepend(R.domElement);
const S=new THREE.Scene();S.background=new THREE.Color(0x171226);S.fog=new THREE.Fog(0x171226,22,85);
const C=new THREE.PerspectiveCamera(68,1,.1,300);
function resize(){R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()}addEventListener('resize',resize);resize();
const hemi=new THREE.HemisphereLight(0x9d93c9,0x2c2018,.85),moon=new THREE.DirectionalLight(0xc4ccff,.65);moon.position.set(14,26,10);S.add(hemi,moon);
const MC={};const mat=c=>MC[c]||(MC[c]=new THREE.MeshLambertMaterial({color:c}));
const PC={};const metal=c=>PC[c]||(PC[c]=new THREE.MeshPhongMaterial({color:c,shininess:80,specular:0x999999}));
const GC={};const glow=c=>GC[c]||(GC[c]=new THREE.MeshBasicMaterial({color:c}));
let root=S;
function mesh(g,m,x,y,z,p){const o=new THREE.Mesh(g,typeof m==='number'?mat(m):m);o.position.set(x,y,z);(p||root).add(o);return o}
const BG={};const box=(w,h,d)=>BG[w+'_'+h+'_'+d]||(BG[w+'_'+h+'_'+d]=new THREE.BoxGeometry(w,h,d)),cyl=(a,b,h,n=8)=>new THREE.CylinderGeometry(a,b,h,n),cone=(r,h,n=8)=>new THREE.ConeGeometry(r,h,n);
const TX={};
function stone(base,rows,rx,ry){const key=[base,rows,rx,ry].join();if(TX[key])return TX[key];const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext&&c.getContext('2d');if(!x)return mat(base);
 x.fillStyle='#15121a';x.fillRect(0,0,128,128);const h=128/rows;
 for(let r=0;r<rows;r++)for(let i=-1;i<4;i++){const v=Math.random()*30-15;x.fillStyle=`rgb(${(base>>16&255)+v},${(base>>8&255)+v},${(base&255)+v})`;x.fillRect(i*42+(r%2)*21+1,r*h+1,40,h-2)}
 for(let i=0;i<600;i++){x.fillStyle=Math.random()<.5?'#0003':'#fff1';x.fillRect(Math.random()*128,Math.random()*128,2,2)}
 const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);return TX[key]=new THREE.MeshLambertMaterial({map:t})}

const walls=[],circles=[],flames=[],gates={};
const BF=[{x:4,z:17},{x:5,z:-48}],SHOP={x:-7,z:-53},MASTER={x:-9,z:18},TAMER={x:-12.6,z:-53};
const THEMES=[
 {name:'Castelo de Vareth',sky:0x171226,fog:[22,85],wall:0x6a6273,floor:0x35302c,in:0x524c5e,cloth:0x6e1826,flame:0xff9a2e,hemi:[0x9d93c9,0x2c2018,.85],moon:.65},
 {name:'Calabouço dos Ganchos',sky:0x0d0a09,fog:[16,60],wall:0x66574a,floor:0x3b322b,in:0x453a32,cloth:0x5a1a14,flame:0x9fdc4a,hemi:[0xb09880,0x21180f,.8],moon:.3},
 {name:'Igreja da Falsa Luz',sky:0x1a2036,fog:[24,90],wall:0x8b8794,floor:0x3f3b48,in:0x5d586a,cloth:0x15131c,flame:0xffe2a0,hemi:[0xaab4e0,0x2a2430,.85],moon:.75},
 {name:'O Vazio Divino',sky:0x12061f,fog:[30,110],wall:0xa8a0bc,floor:0x4a3c66,in:0x6a5c88,cloth:0x2a1040,flame:0xd090ff,hemi:[0xc0a0ff,0x301850,.95],moon:.7}];
let TH=THEMES[0],MAPG=null,mapId=0;
/* céu permanente */
const skyG=new THREE.Group();S.add(skyG);
const moonMesh=mesh(new THREE.SphereGeometry(7,16,12),new THREE.MeshBasicMaterial({color:0xe9e4ff,fog:false}),-55,62,-170,skyG);
{const g=new THREE.BufferGeometry(),p=[];for(let i=0;i<350;i++)p.push(Math.random()*300-150,28+Math.random()*80,-200+Math.random()*60);g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));skyG.add(new THREE.Points(g,new THREE.PointsMaterial({color:0xffffff,size:.6,fog:false})))}

function solid(x,z,w,d,h){const o={x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2,h,on:true};walls.push(o);return o}
function wall(x,z,w,d,h){mesh(box(w,h,d),stone(TH.wall,6,Math.max(1,Math.round(Math.max(w,d)/4)),Math.max(1,Math.round(h/4))),x,h/2,z);solid(x,z,w,d,h);
 const horiz=w>d,len=Math.max(w,d),n=Math.floor(len/2);for(let i=0;i<n;i++){const k=-len/2+1+i*2;mesh(box(.9,.6,.9),mat(TH.wall),x+(horiz?k:0),h+.3,z+(horiz?0:k))}}
function torch(x,y,z){mesh(cyl(.06,.09,.8,5),0x2a1a10,x,y,z);const f=mesh(cone(.18,.55,6),glow(TH.flame),x,y+.6,z);mesh(cone(.09,.3,5),glow(0xfff0c0),0,-.05,0,f);flames.push(f)}
function light(x,y,z,c,i,d){const l=new THREE.PointLight(c,i,d);l.position.set(x,y,z);root.add(l)}
function banner(x,y,z){mesh(box(1.6,.12,.12),0xb08d45,x,y,z);mesh(box(1.3,2.8,.06),TH.cloth,x,y-1.45,z);mesh(box(.5,.5,.08),0xc9a44c,x,y-1.2,z).rotation.z=.785}
function column(x,z){mesh(box(1.6,.5,1.6),mat(TH.in),x,.25,z);mesh(cyl(.55,.65,7,10),stone(TH.wall,7,2,3),x,4,z);mesh(box(1.6,.6,1.6),mat(TH.in),x,7.7,z);circles.push([x,z,.85])}
function statue(x,z){mesh(box(1.5,1.2,1.5),mat(TH.in),x,.6,z);mesh(cone(.8,2.4,8),0x77727c,x,2.4,z);mesh(box(.55,.55,.55),0x77727c,x,3.85,z);mesh(box(.14,2.6,.1),0x8d8894,x,2.3,z+.7);circles.push([x,z,1.05])}
function barrel(x,z){mesh(cyl(.55,.55,1.3,9),0x4a3020,x,.65,z);mesh(cyl(.58,.58,.12,9),0x222228,x,1,z);circles.push([x,z,.65])}
function tree(x,z){mesh(cyl(.15,.45,4,6),0x231a17,x,2,z);for(let i=0;i<4;i++){const b=mesh(cyl(.04,.12,2,5),0x231a17,x,2.8+i*.4,z);b.rotation.z=(i%2?1:-1)*(.6+Math.random()*.5);b.translateY(.9)}circles.push([x,z,.5])}
function cage(x,z){for(let i=0;i<8;i++)mesh(box(.09,2.6,.09),metal(0x4a4540),x+Math.cos(i*.785),1.3,z+Math.sin(i*.785));mesh(cyl(1.15,1.15,.15,8),metal(0x3a3530),x,2.65,z);mesh(box(.35,.35,.35),0xd8cfb8,x,.2,z);circles.push([x,z,1.2])}
function bones(x,z){for(let i=0;i<5;i++){const b=mesh(cyl(.05,.05,.7,5),0xc9bfa6,x+Math.random()-.5,.08+i*.03,z+Math.random()-.5);b.rotation.set(1.57,0,Math.random()*3)}mesh(new THREE.SphereGeometry(.2,7,5),0xd8cfb8,x,.22,z)}
function hook(x,y,z){mesh(box(.05,4,.05),metal(0x55504a),x,y+2,z);const t=mesh(new THREE.TorusGeometry(.22,.04,5,10,4.4),metal(0x8a8078),x,y-.2,z);t.rotation.z=2.4}
function pew(x,z){mesh(box(5,.2,.7),0x3c2718,x,.6,z);mesh(box(5,.9,.15),0x2e1d12,x,1,z+.35);for(const k of[-2.3,2.3])mesh(box(.2,.6,.7),0x2e1d12,x+k,.3,z);circles.push([x-1.5,z,.55],[x,z,.55],[x+1.5,z,.55])}
function candle(x,z){for(let i=0;i<3;i++){const h=.3+Math.random()*.5;mesh(cyl(.07,.07,h,6),0xe8dcc0,x+i*.2-.2,h/2,z);const f=mesh(cone(.05,.16,5),glow(0xffd070),x+i*.2-.2,h+.1,z);flames.push(f)}}
function glass(x,y,z,side){const cols=[0x7a2a5a,0x2a4a9a,0xb08020,0x1f7a6a];const g=new THREE.Group();g.position.set(x,y,z);if(side)g.rotation.y=Math.PI/2;root.add(g);for(let i=0;i<2;i++)for(let j=0;j<4;j++)mesh(box(.75,.95,.08),glow(cols[(i+j)%4]),i*.8-.4,j-1.5,0,g);mesh(new THREE.CircleGeometry(.8,14),glow(0xb08020),0,2.6,.05,g)}
function halo(x,y,z,r){const t=mesh(new THREE.TorusGeometry(r,r*.09,6,24),glow(0xf0d080),x,y,z);mesh(new THREE.SphereGeometry(r*.25,8,6),glow(0xf0d080),x,y,z);return t}
function gateMesh(z,w){const g=new THREE.Group();for(let x=-w/2+.3;x<w/2;x+=.6){mesh(box(.16,6.4,.16),metal(0x50525e),x,3.3,0,g);mesh(cone(.13,.4,4),metal(0x8a8d99),x,0,0,g).rotation.x=Math.PI}for(const y of[1,3,5])mesh(box(w,.22,.26),metal(0x6a5a3a),0,y,0,g);g.position.z=z;root.add(g);return g}
function makeGate(name,z){const g={mesh:gateMesh(z,7),solid:solid(0,z,7.2,1,8),open:false,y:0};gates[name]=g;mesh(box(9,1.6,2.4),mat(TH.wall),0,8,z)}
function setGate(name,open,now){const g=gates[name];if(!g)return;g.open=open;if(!open)g.solid.on=true;if(now){g.y=open?6.6:0;g.mesh.position.y=g.y;g.solid.on=!open}}
function gatesUpdate(dt){for(const k in gates){const g=gates[k],t=g.open?6.6:0;if(g.y===t)continue;const v=g.open?2.4:12;g.y=g.open?Math.min(t,g.y+v*dt):Math.max(t,g.y-v*dt);g.mesh.position.y=g.y;if(g.open&&g.y>3.4)g.solid.on=false}}

function buildMap(id){
 if(MAPG)S.remove(MAPG);walls.length=circles.length=flames.length=floating.length=0;for(const k in gates)delete gates[k];mapId=id;TH=THEMES[id];MAPG=root=new THREE.Group();S.add(root);
 S.background.set(TH.sky);S.fog.color.set(TH.sky);S.fog.near=TH.fog[0];S.fog.far=TH.fog[1];hemi.color.set(TH.hemi[0]);hemi.groundColor.set(TH.hemi[1]);hemi.intensity=TH.hemi[2];moon.intensity=TH.moon;skyG.visible=id!==1;moonMesh.material.color.set(0xe9e4ff);moonMesh.scale.setScalar(1);
 if(id===3){buildVoid();root=S;return}
 if(id===4){buildMine();root=S;return}
 const floor=(w,d,z,c,rows,y=0)=>mesh(new THREE.PlaneGeometry(w,d),stone(c,rows,Math.round(w/5),Math.round(d/5)),0,y,z).rotation.x=-Math.PI/2;
 floor(44,46,7,TH.floor,8);floor(9,28,-30,TH.in,8);floor(44,18,-53,TH.floor,8);floor(44,28,-76,TH.in,4);floor(44,36,-108,TH.in,4);
 /* paredes */
 for(const x of[-21,21]){wall(x,7,2,46,id===0?3:8);wall(x,-53,2,18,8);wall(x,-76,2,28,8);wall(x,-108,2,36,10)}
 wall(0,31,44,2,3);wall(-12.5,-16,17,2.4,8);wall(12.5,-16,17,2.4,8);makeGate('front',-16);
 wall(-12.5,-30,16,28,6);wall(12.5,-30,16,28,6);
 wall(-12.5,-62,17,2,8);wall(12.5,-62,17,2,8);mesh(box(9,1.6,2.4),mat(TH.wall),0,8,-62);
 wall(-12.5,-90,17,2,9);wall(12.5,-90,17,2,9);makeGate('boss',-90);wall(0,-127,44,2,12);
 for(const z of[-14.4,-17.6,-60.5,-63.5,-88.4,-91.6])for(const x of[-4.4,4.4])torch(x,2.6,z);
 for(const z of[-23,-32,-41])for(const x of[-4.3,4.3])torch(x,2.4,z);
 /* terreiro do mestre */
 {const{x,z}=MASTER,ring=mesh(new THREE.RingGeometry(2.5,2.75,32),glow(0xb08d45),x,.06,z);ring.rotation.x=-Math.PI/2;
  mesh(cyl(.11,.14,1.7,6),0x4a3020,x-2,.85,z-1);mesh(box(1.1,.12,.12),0x4a3020,x-2,1.3,z-1);mesh(new THREE.SphereGeometry(.26,8,6),0xb89a68,x-2,1.85,z-1);circles.push([x-2,z-1,.4]);
  for(const k of[-.8,0,.8]){mesh(box(.08,1.2,.03),metal(0xc8ccd8),x+k,.75,z-2.2);mesh(box(.34,.07,.09),metal(0xb08d45),x+k,1.36,z-2.2);mesh(box(.07,.26,.07),0x3a2416,x+k,1.52,z-2.2)}
  mesh(box(.14,3,.14),0x2a1d14,x-2.4,1.5,z+1);mesh(box(.9,1.3,.05),TH.cloth,x-1.9,2.3,z+1)}
 /* canto da domadora */
 {const{x,z}=TAMER;mesh(new THREE.PlaneGeometry(3.6,3),0x3a5a34,x,.05,z+.3).rotation.x=-Math.PI/2;
  for(const[dx,dz,s]of[[-1.9,-.4,.9],[-1.9,.7,.7],[1.5,-1.2,.6]]){mesh(box(s,s,s),0x5a3c20,x+dx,s/2,z+dz);for(let i=0;i<3;i++)mesh(box(.05,s*.8,.02),metal(0x8a8680),x+dx-s/4+i*s/4,s/2,z+dz+s/2+.01);circles.push([x+dx,z+dz,s*.6])}
  mesh(box(.12,2.6,.12),0x2a1d14,x-1,1.3,z-1.3);mesh(box(1.2,.1,.1),0x2a1d14,x-.6,2.5,z-1.3);mesh(cyl(.3,.34,.14,10),0x8a8680,x+1.3,.08,z+1.2);torch(x+1.9,1.4,z-.6)}
 /* comércio */
 mesh(box(3.6,1,1.2),0x4a3322,SHOP.x,.5,SHOP.z+1.3);for(const x of[-1.8,1.8])for(const z of[-1,.1])mesh(box(.14,3.5,.14),0x2a1d14,SHOP.x+x,1.75,SHOP.z+z);
 mesh(box(4,.12,1.6),id===2?0x2a2438:0x7a3a20,SHOP.x,3.5,SHOP.z-.5).rotation.x=.14;for(const x of[-1.2,-.4,.4,1.2])mesh(box(.3,.4,.3),x<0?0x8a2030:0x2a6a5a,SHOP.x+x,1.2,SHOP.z+1.3);
 circles.push([SHOP.x-1.2,SHOP.z+1.3,.9],[SHOP.x+1.2,SHOP.z+1.3,.9]);torch(SHOP.x+2.4,1.6,SHOP.z);
 barrel(-16,-47);barrel(-14.8,-47.4);barrel(17,-59);barrel(16,-58);barrel(-17,-59);
 for(const b of BF){for(let i=0;i<8;i++)mesh(box(.3,.25,.3),0x555058,b.x+Math.cos(i*.785)*.7,.12,b.z+Math.sin(i*.785)*.7);mesh(box(.09,1.5,.09),metal(0x777788),b.x,.7,b.z);flames.push(mesh(cone(.35,.9,7),glow(0x4fb8ff),b.x,.55,b.z));light(b.x,1.6,b.z,0x4fb8ff,1,11)}
 light(0,5,-30,TH.flame,.8,22);light(0,7,-76,TH.flame,.8,30);light(0,7,-112,id===1?0xff6040:id===2?0xfff0c0:0xc890ff,.9,34);
 for(let z=28;z>-15;z-=1.8)for(const x of[-.8,.8]){const s=mesh(box(1.2,.05,1.4),mat(TH.in),x+Math.random()*.3,.04,z);s.rotation.y=Math.random()*.3-.15}
 const front=[[-14,20],[14,14],[-16,4],[13,-4],[-12,-9],[17,-11],[-18,-13],[10,24]];
 if(id===0){front.forEach(p=>tree(...p));for(const x of[-11,11]){banner(x,7,-14.6);banner(x,7,-60.8);statue(x,-70);statue(x,-84)}
  for(const x of[-6,6])for(const z of[-16]){mesh(cyl(2.2,2.6,13,10),stone(TH.wall,9,5,4),x,6.5,z);mesh(cone(2.9,4.2,10),0x351722,x,15,z);circles.push([x,z,2.5])}
  for(const z of[-98,-106,-114]){column(-10,z);column(10,z);torch(-9,2.8,z);torch(9,2.8,z)}
  mesh(new THREE.PlaneGeometry(4,34),0x5c1422,0,.03,-108).rotation.x=-Math.PI/2;for(const x of[-12,-5,5,12])banner(x,9,-125.8);
  mesh(box(10,.4,5),mat(TH.in),0,.2,-123);mesh(box(2.4,.8,1.6),0x3a2c22,0,.8,-124);mesh(box(2.4,4,.5),0x3a2c22,0,2.8,-125);for(const x of[-1.2,0,1.2])mesh(cone(.25,1.2,4),metal(0xc9a44c),x,5.4,-125);circles.push([0,-124,2])}
 if(id===1){front.forEach(([x,z],i)=>{if(i%2)cage(x,z);else{mesh(cone(1.2,4+i*.3,6),mat(TH.wall),x,2,z);circles.push([x,z,1.1])}});
  for(const[x,z]of[[-7,8],[8,2],[-3.6,-25],[3.7,-37],[-12,-70],[12,-82],[-14,-104],[13,-118],[6,-96]])bones(x,z);
  for(const x of[-13,13])for(const z of[-68,-80]){cage(x,z)}
  for(const z of[-98,-108,-118])for(const x of[-13,-8,8,13])hook(x,3.4,z);
  for(const x of[-9,9]){mesh(box(4,1,2),0x4a3020,x,.5,-122);mesh(box(3.6,.08,1.7),0x4a1210,x,1.05,-122);circles.push([x,-122,2])}
  for(const[x,z]of[[3,6],[-6,-70],[7,-100],[-4,-116]])mesh(new THREE.CircleGeometry(1+Math.random(),10),0x3a0e0c,x,.035,z).rotation.x=-Math.PI/2}
 if(id===2){front.forEach(([x,z],i)=>{if(i%3===0)tree(x,z);else{const g=mesh(box(.8,1.3,.2),0x8a8794,x,.6,z);g.rotation.z=Math.random()*.2-.1;circles.push([x,z,.5])}});
  halo(0,11.5,-16,1.5);
  for(const z of[-69,-81])for(const x of[-11,11]){pew(x,z);pew(x,z+2.6)}
  for(const x of[-19.9,19.9])for(const z of[-70,-82,-98,-110,-120])glass(x,4.5,z,true);
  for(const x of[-10,-5,5,10])glass(x,6,-125.9);halo(0,8,-125.6,2.2);
  for(const z of[-98,-108,-118]){column(-12,z);column(12,z)}
  mesh(new THREE.PlaneGeometry(4,34),0x2a1a50,0,.03,-108).rotation.x=-Math.PI/2;
  mesh(box(10,.5,5),mat(TH.in),0,.25,-123);mesh(box(4,1.3,1.4),0xb8b4c4,0,1.1,-124);circles.push([0,-124,2.4]);
  for(const x of[-4,-2.6,2.6,4])candle(x,-121);for(const x of[-5,5])for(const z of[9,-4,-66,-86])candle(x,z);
  for(const z of[-55.4,-50.6]){mesh(box(1,5.6,1),0x1c1424,19.6,2.8,z)}mesh(box(1,.9,5.8),0x1c1424,19.6,5.9,-53);mesh(box(.2,5.4,3.8),0x241a2c,19.9,2.7,-53);
  for(let i=0;i<14;i++)mesh(box(.12,.1+Math.random()*.7,.1),glow(0xa040ff),19.72,.4+Math.random()*4.8,-54.8+Math.random()*3.6).rotation.x=Math.random()*3;light(17.5,2.5,-53,0xa040ff,1.1,12)}
 root=S}
const floating=[];
function buildVoid(){const cz=-108;
 mesh(cyl(20,17,2,32),stone(0x4a3c66,6,10,2),0,-1,cz);const fl=mesh(new THREE.CircleGeometry(20,48),stone(0x55486e,6,8,8),0,.01,cz);fl.rotation.x=-Math.PI/2;
 for(const r of[6,12,19.4]){const t=mesh(new THREE.TorusGeometry(r,.09,4,64),glow(r===12?0x9040e0:0xe8c870),0,.04,cz);t.rotation.x=Math.PI/2}
 for(let i=0;i<14;i++){const a=i*.449,r=26+Math.random()*16,g=new THREE.Group();g.position.set(Math.cos(a)*r,Math.random()*16-4,cz+Math.sin(a)*r);g.rotation.set(Math.random()*.5-.25,Math.random()*6,Math.random()*.5-.25);root.add(g);
  mesh(box(5,5,4),stone(0xa8a0bc,5,2,2),0,2.5,0,g);mesh(cone(3.4,3,4),0x3a1a50,0,6.5,0,g).rotation.y=.785;mesh(box(1.4,7,1.4),0x8a829c,3,3.5,0,g);mesh(cone(1,3,4),0x3a1a50,3,8.5,0,g);mesh(box(.9,1.8,.1),glow(0xe0a0ff),0,3,2.05,g);mesh(cone(2.8,4,6),0x2a2036,0,-2,0,g).rotation.x=Math.PI;floating.push(g)}
 for(let i=0;i<8;i++){const a=i*.785+.39,x=Math.cos(a)*18,z=cz+Math.sin(a)*18;mesh(cyl(.5,.7,3+i%3,8),0x8a829c,x,1.5+(i%3)/2,z);torch(x,3.6+(i%3),z);circles.push([x,z,.8])}
 halo(0,17,cz-30,7);light(0,9,cz,0xb060ff,1,40);light(0,4,cz-14,0xffe0a0,.8,26)}
const beacon=mesh(cyl(.35,.35,30,8),new THREE.MeshBasicMaterial({color:0xffd166,transparent:true,opacity:.18,depthWrite:false,fog:false}),0,15,0);
