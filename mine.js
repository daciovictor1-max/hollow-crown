'use strict';
/* Mina do Abismo: golens de pedra no lugar dos NPCs e o Golem do Abismo */
THEMES.push({name:'Mina do Abismo',sky:0x07050d,fog:[18,64],wall:0x4e4a58,floor:0x2e2b36,in:0x3b3744,cloth:0x3a1a5a,flame:0xb070ff,hemi:[0x8a7ab8,0x1a1028,.7],moon:.25});
Object.assign(LOOK,{
 golem:{armor:0x5a5650,trim:0x3a3630,cloth:0x3a3640,eyes:0x9a6cff,weapon:'none',scale:1.15},
 golemchief:{armor:0x3c3450,trim:0xa070ff,cloth:0x2a2238,eyes:0xd9a0ff,weapon:'none',scale:1.45},
 mineboss:{armor:0x2a1a40,trim:0xb070ff,cloth:0x1a1028,eyes:0xe0a0ff,weapon:'none',scale:2.6}});
/* poderes de área do Golem: espinhos saindo do chão e pedras caindo do teto */
Object.assign(SP,{
 spikes:f=>{const q=f.g.position;Sfx.stone();for(let i=0;i<8;i++)hazard({type:'line',x:q.x,z:q.z,a:i*Math.PI/4,w:1.5,len:9,warn:1.2,dmg:f.dmg*1.1,from:f,color:0x9060ff})},
 rockfall:f=>{const p=P.g.position;Sfx.slam();for(let i=0;i<6;i++)hazard({type:'circle',x:p.x+(Math.random()-.5)*8,z:p.z+(Math.random()-.5)*8,r:3,warn:1+i*.25,dmg:f.dmg*.9,from:f,color:0xb070ff})}});
Object.assign(NEW,{mineboss:[[],['wave','leap','chain','spikes'],['wave','leap','chain','nova','spikes','rockfall']]});
function crystal(p,x,y,z,h,r,rx,ry,rz,c=0xa070ff){const m=mesh(cone(r,h,5),glow(c),x,y,z,p);m.rotation.set(rx,ry,rz);return m}
function crystalPillar(x,z){mesh(cyl(.55,.65,7,8),stone(TH.wall,7,2,3),x,3.5,z);crystal(root,x,7.4,z,2.4,.5,0,0,0);crystal(root,x+.3,7.1,z+.2,1.4,.3,.3,0,-.3);circles.push([x,z,.65])}
function crystalCluster(x,z){for(let i=0;i<4;i++){const a=i*1.6;crystal(root,x+Math.cos(a)*.35,.9+i*.05,z+Math.sin(a)*.35,1.1+(i%2)*.5,.16,(Math.random()-.5)*.4,0,(Math.random()-.5)*.4)}circles.push([x,z,.7])}
function golemStatue(x,z,rot){const s=human(LOOK.golem);s.g.position.set(x,0,z);s.g.rotation.y=rot;root.add(s.g);circles.push([x,z,.6])}
function stoneSkin(f){for(const s of[-1,1])crystal(f.body,s*.5,1.65,0,.42,.1,0,0,s*.9,0x7a5ad0);f.aura=0x9060ff}
function mineSkin(f){const b=f.body,C=0xa070ff;crystal(b,0,2.1,0,1.1,.16,0,0,0,C);
 for(const[x,y,rz]of[[-.5,1.75,.6],[.5,1.75,-.6],[-.56,1.25,1.1],[.56,1.25,-1.1]])crystal(b,x,y,0,.8,.13,0,0,rz,C);
 for(let i=0;i<5;i++)crystal(b,(i-2)*.22,1.3+(i%2)*.25,-.42,.7,.09,-.4,0,0,0x8a50e0);
 for(const a of[f.arm,f.off])crystal(a,0,-.45,0,.5,.1,0,0,0,C);f.aura=0xb070ff}
function buildMine(){
 const fl=(w,d,z,c,rows)=>{mesh(new THREE.PlaneGeometry(w,d),stone(c,rows,Math.round(w/5),Math.round(d/5)),0,0,z).rotation.x=-Math.PI/2};
 fl(44,46,7,TH.floor,8);fl(9,28,-30,TH.in,8);fl(44,18,-53,TH.floor,8);fl(44,28,-76,TH.in,4);fl(44,36,-108,TH.in,4);
 for(const x of[-21,21]){wall(x,7,2,46,8);wall(x,-53,2,18,8);wall(x,-76,2,28,8);wall(x,-108,2,36,10)}
 wall(0,31,44,2,3);wall(-12.5,-16,17,2.4,8);wall(12.5,-16,17,2.4,8);makeGate('front',-16);
 wall(-12.5,-30,16,28,6);wall(12.5,-30,16,28,6);wall(-12.5,-62,17,2,8);wall(12.5,-62,17,2,8);
 wall(-12.5,-90,17,2,9);wall(12.5,-90,17,2,9);makeGate('boss',-90);wall(0,-127,44,2,12);
 for(const z of[-14.4,-17.6,-60.5,-63.5,-88.4,-91.6])for(const x of[-4.4,4.4])crystalPillar(x,z);
 for(const b of BF){for(let i=0;i<8;i++)mesh(box(.3,.25,.3),0x555058,b.x+Math.cos(i*.785)*.7,.12,b.z+Math.sin(i*.785)*.7);mesh(box(.09,1.5,.09),metal(0x777788),b.x,.7,b.z);flames.push(mesh(cone(.35,.9,7),glow(0xb070ff),b.x,.55,b.z));light(b.x,1.6,b.z,0xb070ff,1,11)}
 light(0,7,-76,0xb070ff,.6,30);light(0,7,-112,0x9050ff,.9,34);
 for(const[x,z]of[[-7,8],[8,2],[-3,-25],[11,-40],[-12,-70],[13,-82],[-14,-104],[13,-118]])crystalCluster(x,z);
 golemStatue(1.6,13.5,-.4);golemStatue(SHOP.x,SHOP.z,.5);golemStatue(MASTER.x,MASTER.z,1.6);golemStatue(TAMER.x,TAMER.z,.8);
 mesh(new THREE.PlaneGeometry(4,34),0x2a1a50,0,.03,-108).rotation.x=-Math.PI/2;
}
/* na mina os NPCs saem de cena: quem fica são os golens de pedra */
function mineStage(){for(const n of[npc,merchant,master,tamer])n.g.position.set(99,-50,99)}
