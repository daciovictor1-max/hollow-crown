'use strict';
/* O Rei da Quarta Vigília: aparência, revelação e combos */
LOOK.vigil={armor:0x211d27,trim:0x5a4a2a,cloth:0x241318,eyes:0xffc830,weapon:'vigil',scale:3.2};
const BONE=new THREE.MeshLambertMaterial({color:0xb4a476,emissive:0x221804}),GOLD=0xc9a44c,BLOOD=0x4a0c12;
function vigilSkin(f){const b=f.body,bone=BONE,gold=metal(GOLD),dk=metal(0x17141c),ly=glow(0xffc22a);
 const spike=(x,y,z,r,h,rz,rx,p=b,m=bone)=>{const s=mesh(cone(r,h,4),m,x,y,z,p);s.rotation.z=rz;s.rotation.x=rx||0;return s};
 /* coroa e capuz */
 mesh(cyl(.245,.235,.09,8),gold,0,2.1,0,b);for(let i=0;i<8;i++){const a=i*.785,tall=i%2?.3:.52;spike(Math.sin(a)*.22,2.1+tall/2,Math.cos(a)*.22,.05,tall,-Math.sin(a)*.22,Math.cos(a)*.22,b,gold)}
 /* visor escuro com as duas fendas inclinadas */
 mesh(box(.36,.3,.05),0x0c0a10,0,1.89,.245,b);for(const s of[-1,1]){mesh(box(.14,.035,.02),ly,s*.085,1.93,.275,b).rotation.z=s*.38;mesh(box(.022,.13,.02),ly,s*.022,1.84,.275,b).rotation.z=s*.14}
 for(const s of[-1,1])mesh(box(.06,.4,.3),BLOOD,s*.25,1.86,-.03,b);mesh(box(.54,.5,.08),BLOOD,0,1.86,-.22,b);mesh(box(.62,.13,.5),BLOOD,0,1.66,.02,b);mesh(box(.4,.16,.1),0x33080e,0,1.58,.27,b).rotation.z=.12;
 /* ombreira gigante no lado esquerdo */
 const L=f.off;for(let i=0;i<3;i++){const m=mesh(new THREE.SphereGeometry(.34-i*.06,8,6,0,6.3,0,1.7),bone,.08+i*.05,.04+i*.11,0,L);m.rotation.z=-.35}
 spike(.3,.36,0,.09,.62,-.75,0,L);spike(.14,.44,.16,.06,.42,-.35,.4,L);spike(.16,.42,-.17,.06,.46,-.4,-.45,L);spike(.42,.14,.05,.07,.4,-1.35,0,L);
 mesh(new THREE.SphereGeometry(.22,8,6,0,6.3,0,1.6),dk,-.04,.04,0,f.arm);spike(-.1,.22,0,.05,.3,.6,0,f.arm);
 /* peitoral rachado */
 for(const s of[-1,1]){const p=mesh(box(.24,.3,.06),bone,s*.19,1.46,.27,b);p.rotation.z=s*.25;p.rotation.y=s*.3}
 for(const[x,y,h,z]of[[0,1.43,.24,.55],[-.06,1.3,.16,-.6],[.07,1.56,.13,-.5],[.03,1.2,.14,.2],[-.11,1.5,.12,1.1]])mesh(box(.026,h,.02),ly,x,y,.3,b).rotation.z=z;
 /* faixa vermelha e tiras */
 mesh(cyl(.34,.33,.16,8),BLOOD,0,.97,0,b).scale.z=.8;for(const[x,l,rz]of[[-.07,.72,.05],[.08,.56,-.09],[.2,.4,-.2]])mesh(box(.12,l,.03),x>0?0x5e121a:BLOOD,x,.92-l/2,.3,b).rotation.z=rz;
 for(const s of[-1,1])for(let i=0;i<3;i++)mesh(box(.2,.11,.06),i%2?dk:bone,s*.3,.93-i*.11,.14-i*.02,b).rotation.z=s*.25;
 /* placas de osso nos braços e pernas */
 f.legs.forEach(l=>{mesh(box(.19,.3,.09),bone,0,-.6,.1,l);spike(0,-.4,.15,.075,.2,0,.5,l);mesh(box(.2,.06,.1),gold,0,-.76,.11,l)});
 [f.arm,f.off].forEach(a=>{mesh(cyl(.13,.11,.26,6),bone,0,-.55,0,a);mesh(cyl(.135,.135,.04,6),gold,0,-.44,0,a)});
 /* capa rasgada */
 const cape=new THREE.Group();cape.position.set(0,1.66,-.3);b.add(cape);for(let i=-4;i<=4;i++){const l=-.12+1.25+[.3,.05,.22,0,.34,.1,.27,.02,.2][i+4],p=mesh(box(.23+l*.02,l+.12,.025),i%2?0x6a1018:0x42080f,i*.205,-l/2-.06,Math.abs(i)*.008-.05,cape);p.rotation.z=i*.04;const tip=mesh(cone(.1,.24,3),i%2?0x6a1018:0x42080f,0,-l/2-.17,0,p);tip.rotation.z=3.14;tip.scale.z=.2}
 f.cape=cape;
 /* espada negra com veios dourados */
 const h=f.arm.wr;mesh(cyl(.045,.045,.42,6),0x241014,0,0,0,h).rotation.x=1.571;mesh(new THREE.SphereGeometry(.08,8,6),gold,0,0,-.24,h);mesh(box(.5,.09,.1),gold,0,0,.23,h);for(const s of[-1,1])spike(s*.27,0,.3,.05,.22,0,1.571,h,gold);
 mesh(box(.17,.05,1.55),dk,0,0,1.05,h);const tip=mesh(cone(.12,.36,4),dk,0,0,2,h);tip.rotation.x=1.571;tip.scale.z=.3;
 for(const[x,z,l,r]of[[-.02,.55,.4,.14],[.03,.93,.45,-.2],[-.02,1.32,.42,.17],[.01,1.68,.34,-.12]])mesh(box(.028,.062,l),ly,x,0,z,h).rotation.y=r;
 f.aura=0xffc030}

/* cada fase libera um combo novo: [estilo, duração, preparação] */
const VIGIL_COMBOS=[
 {name:'Julgamento',hits:[[0,1.45,.62],[1,1,.55],[3,1.3,.62]]},
 {name:'Procissão',hits:[[1,1.2,.56],[0,.95,.5],[1,.95,.5],[2,1.9,.72]]},
 {name:'Quarta Vigília',hits:[[0,1.15,.55],[1,.9,.5],[3,.9,.5],[0,.9,.5],[1,.9,.5],['slam',1.9,.68]]}];
function vigilStep(f){const h=f.seq.shift();if(!h)return false;const[style,len,wind]=h;
 if(style==='slam')ringAt(f,8,len);else{startAtk(f,'atk',len,wind,style);turn(f,angTo(f.g.position,P.g.position),.5)}return true}
function vigilCombo(f){const i=Math.random()<.5?f.phase-1:Math.floor(Math.random()*f.phase),c=VIGIL_COMBOS[i];f.seq=c.hits.slice();if(i)say(c.name,1);vigilStep(f)}

function redSky(){moonMesh.material.color.set(0xff3828);moonMesh.scale.setScalar(2.8);moonMesh.position.set(-10,34,-160);S.background.set(0x2a0a10);S.fog.color.set(0x2a0a10)}
function vigilArena(){clearHazards();foes.forEach(removeFoe);shots.forEach(s=>S.remove(s.m));shots=[];foes=[mkFoe('vigil',0,-116,'boss')];foes[0].g.rotation.y=0;lock=null;Q.vigil=true;redSky();return foes[0]}
function beginVigil(f){Q.seen=true;f.awake=true;f.cd=1.6;setGate('boss',false);Sfx.roar()}
function revealVigil(){SV.vigilSeen=true;save();const ready=SV.lvl>=30;let f;
 play([{a:[3,9,-101],b:[2,6,-104],look:[0,1,-116],dur:4,text:'Três vezes o rei caiu. Na quarta vigília, ninguém deveria estar acordado.',on:()=>{f=vigilArena();setGate('boss',false);Sfx.bell()}},
  {a:[2.5,1,-108],b:[3,2.5,-108.5],look:[0,4,-116],dur:5,text:'Uma sombra maior que o trono se ergue atrás das cinzas.',on:()=>Sfx.slam()},
  {a:[-3,6.5,-108],b:[-1,6.8,-110],look:[0,6.2,-116],dur:5,text:ready?'"Três coroas você quebrou. A verdadeira nunca saiu da minha cabeça."':'"Você ainda é pequeno. Volte quando for digno (nível 30)."',on:()=>Sfx.roar()},
  {a:[9,5,-96],b:[7,6,-98],look:[0,4,-116],dur:3.5,text:'O REI DA QUARTA VIGÍLIA'}],
  ()=>{if(ready){P.hp=P.max;P.st=stats().st;refill();P.g.position.set(0,0,-100);P.g.rotation.y=Math.PI;yaw=0;beginVigil(f)}
   else{Q.vigil=false;spawn();say('Alcance o nível 30 e desafie-o pelo MAPA.',6)}})}
function startVigil(){if(!SV.vigilSeen||SV.lvl<30)return false;keep();closePanel();$('msg').textContent='';loadMap(0,false);
 Q.talked=Q.key=Q.arena=true;setGate('front',true,true);setGate('boss',true,true);const f=vigilArena();P.g.position.set(0,0,-97);P.g.rotation.y=Math.PI;yaw=0;camSnap=true;Q.seen=true;
 play([{a:[0,3,-94],b:[0,2,-100],look:[0,4,-116],dur:3.5,text:'O portão cai. A vigília recomeça.',on:()=>{setGate('boss',false);Sfx.gate()}},
  {a:[3,1,-108],b:[-2,4.5,-107],look:[0,4.8,-116],dur:4.5,text:'"Ajoelhe-se ou seja apagado. Não há terceira opção."',on:()=>Sfx.roar()}],()=>beginVigil(f));return true}
