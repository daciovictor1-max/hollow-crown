'use strict';
/* Evento de Natal: a revolta do Papai Noel, três ondas e o chefe. Também os títulos dos chefes */
Object.assign(LOOK,{
 santa:{armor:0xb81c28,trim:0xffffff,cloth:0xc41e2a,eyes:0x202020,belly:true,skin:0xe0b090,weapon:'natal',blade:0xe8f4ff,len:1.6,w:.16,scale:2},
 elf:{armor:0x2e7d32,trim:0xffd54f,cloth:0xc62828,eyes:0x9fe8ff,hood:true,scale:.95}});
Object.assign(LOOK,{
 elfFoe:{armor:0x2e7d32,trim:0xffd54f,cloth:0x1b5e20,eyes:0xffe08a,hood:true,weapon:'dagger',scale:.95},
 elfGuard:{armor:0x7a1a20,trim:0xffd54f,cloth:0x3a0c10,eyes:0xffb070,hood:true,weapon:'spear',scale:1.05}});
/* poderes de Natal do Papai Noel: presentes que caem, renas em investida e sinos que empurram */
Object.assign(SP,{
 gifts:f=>cast(f,1.4,.5,f=>{Sfx.throwIt();const p=P.g.position;for(let i=0;i<6;i++)hazard({type:'circle',x:p.x+(Math.random()-.5)*7,z:p.z+(Math.random()-.5)*7,r:1.6,warn:.9+i*.2,dmg:f.dmg*.9,from:f,color:0xff3040})}),
 reindeer:f=>cast(f,1.2,.5,f=>{Sfx.roar();const q=f.g.position,a=angTo(q,P.g.position);for(const off of[-.35,0,.35])hazard({type:'line',x:q.x,z:q.z,a:a+off,w:2,len:20,warn:1.2,dmg:f.dmg,from:f,color:0xffe0a0})}),
 bells:f=>cast(f,1.6,.6,f=>{Sfx.bell();const q=f.g.position;hazard({type:'ring',x:q.x,z:q.z,dmg:f.dmg*1.1,from:f,color:0xffd060});hazard({type:'circle',x:P.g.position.x,z:P.g.position.z,r:2.6,warn:1.6,dmg:f.dmg,from:f,color:0xffd060})})});
Object.assign(NEW,{santa:[[],['gifts','reindeer'],['gifts','reindeer','bells']]});
const nat={phase:'idle',wave:0};
function santaSkin(f){const b=f.body;mesh(cone(.3,.7,8),glow(0xc41e2a),0,2.35,-.05,b).rotation.x=-.25;mesh(cyl(.3,.3,.14,8),glow(0xffffff),0,2.1,0,b);mesh(new THREE.SphereGeometry(.22,8,6),glow(0xffffff),0,1.7,.2,b)}
const sleigh=(()=>{const g=new THREE.Group();S.add(g);mesh(box(2.2,.5,1.2),0x8a1c24,0,.6,0,g);mesh(box(2.4,.12,.15),0xd8c890,0,.25,.6,g);mesh(box(2.4,.12,.15),0xd8c890,0,.25,-.6,g);mesh(box(.15,.6,.15),0x4a2a10,1.2,.6,0,g);
 for(let i=0;i<4;i++){const r=new THREE.Group();r.position.set(2.2+i*.5,.9,i%2?.35:-.35);g.add(r);mesh(cyl(.07,.07,.9,5),0x6a4020,0,0,0,r).rotation.z=1.2;mesh(box(.2,.2,.2),0x6a4020,0,.45,0,r);mesh(box(.05,.05,.05),glow(0xff3030),.12,.5,0,r)}
 const lt=new THREE.PointLight(0xffe0a0,1.2,8);lt.position.set(0,1,0);g.add(lt);g.position.set(99,-50,99);return g})();
const gift=(x,z,c)=>{const g=new THREE.Group();S.add(g);mesh(box(.9,.9,.9),metal(c),0,.45,0,g);mesh(box(.95,.12,.95),glow(0xffd54f),0,.92,0,g);mesh(box(.12,.95,.95),glow(0xffd54f),0,.45,0,g);g.position.set(x,0,z);return g};
const pres=[[-15,6,0xc62828],[-14,7.4,0x2e7d32],[15,9,0x1565c0],[16,7.5,0xc62828],[-15,-12,0x2e7d32],[15,-14,0x6a1b9a]].map(([x,z,c])=>gift(x,z,c));
const elf=human(LOOK.elf),natalSanta=human(LOOK.santa);
/* lâmina de bengala de Natal: listras vermelhas e brancas, laço de azevinho e sinos dourados */
function natalBlade(p,len,w){const n=8,seg=len/n;
 for(let i=0;i<n;i++)mesh(box(w,.05,seg*1.02),metal(i%2?0xf4f4f8:0xd42030),0,0,.2+seg*(i+.5),p);
 mesh(cone(w*.7,.26,4),metal(0xf4f4f8),0,0,.2+len+.1,p).rotation.x=1.571;
 mesh(box(w*4.6,.09,.1),metal(0xe0b050),0,0,.17,p);
 for(const s of[-1,1])mesh(new THREE.SphereGeometry(.07,6,5),metal(0xe0b050),s*w*2.3,0,.17,p);
 mesh(box(.2,.07,.16),0xb01820,-.1,.05,.2,p);mesh(box(.2,.07,.16),0xb01820,.1,.05,.2,p);mesh(box(.12,.09,.12),0xd42030,0,.08,.2,p);
 for(const s of[-1,1])mesh(box(.12,.03,.07),0x1f8a3a,s*.14,.04,.24,p).rotation.z=s*.5;
 mesh(cyl(.04,.04,.32,6),0x5a1a1a,0,0,-.04,p).rotation.x=1.571;
 for(const z of[-.22,-.3])mesh(new THREE.SphereGeometry(.07,6,5),metal(0xe0b050),0,0,z,p);
 mesh(box(.09,.09,.09),0xe0b050,0,.02,-.38,p);
}
/* no início: o elfo e os presentes só existem na área inicial, e some tudo depois de vencer */
function natalStage(){if(nat.phase!=='idle')nat.phase='idle';
 const home=mapId===0&&SV.natal!=='done';
 elf.g.position.set(home?9:99,home?0:-50,home?20:99);elf.g.rotation.y=-.5;
 natalSanta.g.visible=false;natalSanta.g.position.set(99,-50,99);sleigh.position.set(99,-50,99);
 pres.forEach(p=>{p.visible=home})}
function natalCtx(){if(mapId!==0||SV.natal!=='idle'||nat.phase!=='idle'||cine||dead)return null;if(dist(elf,P)<3.8)return['EVENTO DE NATAL',startNatal];return null}
function startNatal(){if(SV.natal!=='idle'||nat.phase!=='idle'||cine||dead)return;closePanel();nat.phase='cut';
 const sx=12,sz=-6;
 play([
  {a:[0,14,30],b:[0,12,22],look:[8,20,-6],dur:4.5,text:'O céu escurece. Sinos distantes tocam fora de hora.',on:()=>{sleigh.position.set(22,22,-30);sleigh.rotation.y=-.6;Sfx.bell()}},
  {a:[sx-7,4,sz+7],b:[sx-5,3,sz+5],look:[sx,2,sz],dur:5,text:'Papai Noel: "Quem ousou abrir os meus presentes?!"',on:()=>{sleigh.position.set(sx+2,0,sz-5);natalSanta.g.position.set(sx,0,sz);natalSanta.g.visible=true;Sfx.roar()}},
  {a:[10,3,4],b:[9,3,2],look:[14,1.5,-4],dur:4.5,text:'Ele arranca os presentes das mãos das crianças, um por um.',on:()=>{pres.forEach(p=>p.visible=false);Sfx.stone()}},
  {a:[16,4,2],b:[14,3,-1],look:[12,1,-10],dur:4,text:'Ele marcha de volta ao trenó, com os olhos em chamas.',on:()=>{natalSanta.g.position.set(12,0,-8)}},
  {a:[6,2.5,-4],b:[4,2.5,-6],look:[12,1.5,-9],dur:3.5,text:'Ele sobe no trenó... e sai de lá ainda mais bravo.',on:()=>{natalSanta.g.visible=false;Sfx.roar()}}],
  ()=>{sleigh.position.set(99,-50,99);startRaid()})}
/* a raide: as áreas do início são limpas e as ondas começam */
function startRaid(){nat.phase='raid';nat.wave=0;
 foes.forEach(f=>{if(f.group!=='raid'){f.hp=0;removeFoe(f)}});foes=foes.filter(f=>f.hp>0);nextWave()}
const POOL=[['elfFoe'],['elfFoe','elfGuard'],['elfFoe','elfGuard','elfFoe','elfGuard']];
const SPOTS=[[-10,2],[10,2],[0,-2],[-14,-6],[14,-6],[-5,-10],[6,-12],[-14,8],[14,8]];
function nextWave(){nat.wave++;const n=3*nat.wave,pool=POOL[nat.wave-1];
 for(let i=0;i<n;i++){const[x,z]=SPOTS[i],f=mkFoe(pool[i%pool.length],x,z,'raid');f.awake=true;f.cd=1+i*.2;foes.push(f)}
 say('Onda '+nat.wave+' de 3!',3);Sfx.bell()}
function natalTick(dt){if(nat.phase!=='raid'||cine||dead)return;
 if(!foes.some(f=>f.group==='raid'&&f.hp>0)){if(nat.wave<3)nextWave();else{nat.phase='arrive';santaArrival()}}}
/* o trenó desce na frente do jogador e o Papai Noel vem para a luta */
function santaArrival(){const r=P.g.rotation.y,px=P.g.position.x+Math.sin(r)*6,pz=P.g.position.z+Math.cos(r)*6;
 const boss=mkFoe('santa',px+1.5,pz,'boss');foes.push(boss);
 play([{a:[px+6,4,pz+6],b:[px+5,3,pz+4],look:[px,2,pz],dur:4,text:'Um clarão desce do céu. O trenó toca o chão à sua frente.',on:()=>{sleigh.position.set(px,0,pz);sleigh.rotation.y=r;Sfx.slam()}},
  {a:[px-4,2.5,pz+3],b:[px-3,2.6,pz+2],look:[px+1,2.2,pz],dur:4.5,text:'Papai Noel: "Vocês têm coragem. Vamos ver se têm força."',on:()=>{Sfx.roar()}}],
  ()=>{boss.awake=true;boss.cd=1.2;sleigh.position.set(99,-50,99)})}
/* vitória: a espada e a armadura de Natal */
function natalWin(){nat.phase='win';const q=(foes.find(f=>f.kind==='santa')||{g:{position:{x:0,z:0}}}).g.position,qx=q.x,qz=q.z;
 play([{a:[qx+4,3,qz+3],b:[qx+3,3,qz+1],look:[qx,1.8,qz],dur:4,text:'Papai Noel cai de joelhos. A fúria se apaga no seu olhar.',on:()=>Sfx.bell()},
  {a:[qx-2,2,qz+4],b:[qx-1,2.2,qz+2],look:[qx,1.8,qz],dur:4.5,text:'Ele deixa a espada e a armadura de Natal no chão. "Cuidem do Natal."'}],
  ()=>{addItem('natalSword');addItem('natalArmor');equip('natalSword');equip('natalArmor');dressHero();SV.natal='done';nat.phase='idle';save();say('Feliz Natal! Espada e armadura de Natal na bolsa.',6)})}
/* títulos: cada chefe derrotado dá um título, com bônus de atributo */
function giveTitle(kind){const t=TITLES[kind];if(!t)return;const isNew=!SV.titles[kind];SV.titles[kind]=true;
 if(!SV.title){SV.title=kind;const old=P.max;P.max=stats().hp;P.hp=Math.min(P.max,P.hp+Math.max(0,P.max-old))}save();if(isNew)say('Título conquistado: '+t.name,4)}
function equipTitle(id){SV.title=SV.title===id?null:id;const old=P.max;P.max=stats().hp;P.hp=Math.min(P.max,P.hp+Math.max(0,P.max-old));save()}
function titlesHtml(){let h='<div class="card"><b>Títulos</b> · um por vez</div>';const ids=Object.keys(TITLES).filter(i=>SV.titles[i]);
 if(!ids.length)return h+'<div class="card">Derrote chefes para conquistar títulos.</div>';
 for(const id of ids){const t=TITLES[id],on=SV.title===id;h+=`<div class="card row"><div><b>${t.name}</b><br>${t.desc}</div><button data-title="${id}">${on?'Remover':'Usar'}</button></div>`}return h}
