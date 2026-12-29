'use strict';
/* Segundas fases, ataques novos, escolha do Bispo, porta secreta */
let hz=[];
function clearHazards(){hz.forEach(h=>h.m&&S.remove(h.m));hz=[]}
const warnMat=c=>new THREE.MeshBasicMaterial({color:c,transparent:true,opacity:.18,depthWrite:false,side:THREE.DoubleSide});
function hazard(o){let g;if(o.type==='circle')g=new THREE.CircleGeometry(o.r,28);else if(o.type==='line'){g=new THREE.PlaneGeometry(o.w,o.len);g.translate(0,-o.len/2,0)}else g=new THREE.RingGeometry(.93,1,64);
 const m=new THREE.Mesh(g,warnMat(o.color||0xff3820));m.rotation.order='YXZ';m.rotation.x=-Math.PI/2;m.rotation.y=o.a||0;m.position.set(o.x,.1,o.z);S.add(m);hz.push(Object.assign(o,{m,t:0}))}
function updateHazards(dt){const p=P.g.position;hz=hz.filter(h=>{h.t+=dt;const dx=p.x-h.x,dz=p.z-h.z;
 if(h.type==='ring'){const r=1+h.t*10;h.m.scale.set(r,r,1);h.m.material.opacity=.8;if(!h.done&&Math.abs(Math.hypot(dx,dz)-r*.97)<.7&&hurt(h.dmg,h.from,null,true))h.done=true;if(r>24){S.remove(h.m);return false}return true}
 h.m.material.opacity=.14+Math.min(1,h.t/h.warn)*.5;if(h.t<h.warn)return true;
 let inside;if(h.type==='circle')inside=Math.hypot(dx,dz)<h.r;else{const fx=Math.sin(h.a),fz=Math.cos(h.a),along=dx*fx+dz*fz;inside=along>0&&along<h.len&&Math.abs(dx*fz-dz*fx)<h.w/2}
 if(inside)hurt(h.dmg,h.from,null,true);
 for(let i=0;i<14;i++){const along=h.type==='line'?Math.random()*h.len:0,x=h.type==='line'?h.x+Math.sin(h.a)*along:h.x+(Math.random()-.5)*h.r*1.6,z=h.type==='line'?h.z+Math.cos(h.a)*along:h.z+(Math.random()-.5)*h.r*1.6;sparks(x,.3+Math.random()*2,z,h.color||0xff5030,1)}
 shake=Math.max(shake,.25);S.remove(h.m);return false})}
function cast(f,d,w,fire,style=2){f.t=0;f.act={n:'cast',d,w,style,fire};Sfx.roar()}
function wave(f,a){const m=new THREE.Group(),r=mesh(new THREE.TorusGeometry(.9,.14,5,14,Math.PI),glow(0xff2838),0,0,0,m);r.rotation.x=Math.PI/2;const p=f.g.position;m.position.set(p.x,.7,p.z);m.rotation.y=a;addShot({m,a,dmg:f.dmg,from:f,t:2.6,spd:11,rad:1.05})}
function orb(f,a){const m=mesh(new THREE.SphereGeometry(.28,8,6),glow(f.kind==='god'?0xffd860:0xb060ff),0,0,0,S);const p=f.g.position;m.position.set(p.x+Math.sin(a)*1.5,1.6,p.z+Math.cos(a)*1.5);addShot({m,a,dmg:f.dmg*.7,from:f,t:4.2,spd:6,rad:.7,home:1.5})}
const SP={
 wave:f=>cast(f,1.5,.55,f=>{Sfx.swing(true);const a=angTo(f.g.position,P.g.position);for(const k of[-.4,0,.4])wave(f,a+k)}),
 leap:f=>{const p=P.g.position,q=f.g.position;f.t=0;f.act={n:'leap',d:1.9,w:.6,style:2,fx:q.x,fz:q.z,tx:p.x,tz:p.z};hazard({type:'circle',x:p.x,z:p.z,r:3.8,warn:1.9*.7,dmg:f.dmg*1.2,from:f});Sfx.roar()},
 spin:f=>{f.t=0;f.act={n:'spin',d:3,w:.25,style:0,next:0};Sfx.roar()},
 chain:f=>cast(f,1.25,.55,f=>{Sfx.throwIt();const q=f.g.position,a=angTo(q,P.g.position),m=new THREE.Group();for(let i=0;i<7;i++){const t=mesh(new THREE.TorusGeometry(.14,.04,4,8),metal(0x8a8680),0,0,-i*.3,m);t.rotation.y=i%2?1.57:0}const h=mesh(new THREE.TorusGeometry(.3,.08,5,9,4.4),metal(0xb0a898),0,0,.3,m);h.rotation.x=1.57;m.position.set(q.x,1.3,q.z);m.rotation.y=a;addShot({m,a,dmg:f.dmg*.6,from:f,t:1.6,spd:15,rad:.8,pull:true})}),
 pillars:f=>cast(f,2,.3,f=>{for(let i=0;i<4;i++){const p=P.g.position;hazard({type:'circle',x:p.x+(i?Math.random()*5-2.5:0),z:p.z+(i?Math.random()*5-2.5:0),r:2,warn:.8+i*.35,dmg:f.dmg,from:f,color:0xa040ff})}}),
 orbs:f=>cast(f,1.4,.55,f=>{Sfx.throwIt();const a=angTo(f.g.position,P.g.position);for(const k of[-1.5,-.5,.5,1.5])orb(f,a+k)}),
 beam:f=>cast(f,1.9,.55,f=>{},3),
 rain:f=>cast(f,1.6,.4,f=>{const p=P.g.position;for(let i=0;i<12;i++)hazard({type:'circle',x:i<2?p.x:Math.random()*30-15,z:i<2?p.z:-108+Math.random()*30-15,r:2.3,warn:1+i*.09,dmg:f.dmg*.9,from:f,color:0xffd860})}),
 nova:f=>cast(f,1.8,.65,f=>{Sfx.slam();const q=f.g.position;hazard({type:'ring',x:q.x,z:q.z,dmg:f.dmg,from:f,color:0xe080ff})})};
/* cada chefe ganha dois ataques exclusivos na segunda fase */
const NEW={king:[[],['wave','leap']],butcher:[[],['spin','chain']],pontiff:[[],['pillars','orbs']],god:[[],['beam','rain'],['beam','rain','nova','orbs','leap']],
 vigil:[['wave','leap'],['wave','leap','pillars'],['wave','leap','pillars','rain']]};
function special(f,d){const list=f.kind==='vigil'?NEW.vigil[f.phase-1]:f.phase>1?NEW[f.kind][f.phase-1]:f.kind==='god'?['pillars','orbs','wave']:[];
 if(!list.length||Math.random()>(f.invT>0?.6:f.kind==='god'?.45:.4))return false;
 let k=list[Math.floor(Math.random()*list.length)];if(k===f.last)k=list[(list.indexOf(k)+1)%list.length];f.last=k;
 SP[k](f);
 if(k==='beam'){const q=f.g.position,a=angTo(q,P.g.position);for(const off of(f.phase===3?[-.55,0,.55]:[0]))hazard({type:'line',x:q.x,z:q.z,a:a+off,w:2.6,len:34,warn:1.25,dmg:f.dmg*1.1,from:f,color:0xffd860})}
 return true}
function specialMove(f,a,dt,fast){const q=f.g.position,p=P.g.position;
 if(a.n==='leap'){const k=Math.max(0,Math.min(1,(f.t-a.d*.3)/(a.d*.4)));q.x=a.fx+(a.tx-a.fx)*k;q.z=a.fz+(a.tz-a.fz)*k;q.y=Math.sin(k*Math.PI)*5;if(k===1&&!a.land){a.land=true;Sfx.slam();q.y=0}}
 if(a.n==='spin'&&f.t>a.d*a.w&&f.t<a.d*.9){f.g.rotation.y+=14*dt;const ang=angTo(q,p);q.x+=Math.sin(ang)*4.4*dt*fast;q.z+=Math.cos(ang)*4.4*dt*fast;a.next-=dt;if(a.next<=0){a.next=.55;Sfx.swing(true);trail(f,0xff5040,f.reach+.3)}
  if(dist(f,P)<f.reach)hurt(f.dmg*.8,f,null,true)}}
/* limite de dano: nenhum golpe pula uma transformação */
function phaseAt(f){if(!f.boss)return 0;if(f.kind==='king')return f.phase===1?.5:0;if(f.kind==='butcher')return f.phase===1?.2:0;if(f.kind==='pontiff')return f.phase===1&&Q.choice==='insult'?.5:0;return f.phase===1?.66:f.phase===2?.33:0}/* god e vigil: três fases */
function phaseFloor(f){const t=phaseAt(f);return t?Math.floor(f.max*t):-1e9}
function transform(f){const q=f.g.position;f.phase++;f.act=null;f.stun=f.flinch=f.thornT=f.burnT=0;f.n=0;f.seq=[];f.conf=0;q.y=0;f.morph=2.4;clearHazards();if(f.ring){S.remove(f.ring);f.ring=null}shake=1;Sfx.roar();Sfx.slam();
 const vg=f.kind==='vigil',red=f.kind==='king'||vg,col=red?0x3a080e:f.kind==='butcher'?0x2a0c08:f.kind==='god'?(f.phase===2?0x2a0838:0x3a0a20):0x220a3a;S.background.set(col);S.fog.color.set(col);
 if(red){moonMesh.material.color.set(0xff3828);moonMesh.scale.setScalar(2.6);moonMesh.position.set(-10,34,-160)}
 f.aura=vg?(f.phase===2?0xff8020:0xff2030):red?0xff2030:f.kind==='butcher'?0xff7020:f.kind==='god'&&f.phase===2?0xffe090:0xa040ff;
 if(f.kind==='butcher'){f.invT=15;say('FÚRIA! Sobreviva!',3)}else if(vg)say(f.phase===2?'Segunda fase: a Procissão dos mortos.':'Terceira fase: a Quarta Vigília!',3);else say({king:'O Cavaleiro Caído desperta a lâmina de sangue!',pontiff:'"Blasfemo!" A verdadeira face do Bispo se revela.',god:f.phase===2?'O deus abre as asas.':'A divindade se despedaça!',mineboss:f.phase===2?'O golem racha e o cristal brilha!':'O veio roxo explode!',santa:f.phase===2?'Ele ergue a espada de Natal!':'O Papai Noel grita de fúria!'}[f.kind],3);
 if(f.fx.wings)f.fx.wings.forEach((w,i)=>w.visible=i<f.phase*2);f.g.scale.setScalar(f.scale*(1+.07*(f.phase-1)))}
/* devolve true enquanto o chefe está se transformando */
function bossTick(f,dt){const t=phaseAt(f);if(t&&f.awake&&f.hp<=Math.floor(f.max*t))transform(f);
 if(f.aura&&Math.random()<dt*30)ember(f,f.aura,2.2);
 if(f.invT>0){f.invT-=dt;if(f.invT<=0){f.invT=0;say('A fúria passou. Agora!',2)}}
 if(f.morph>0){f.morph-=dt;sparks(f.g.position.x,Math.random()*3*f.scale,f.g.position.z,f.aura,2);pose(f,0,dt);f.arm.rotation.set(-2.6,0,0);f.off.rotation.set(-2.6,0,0);f.body.rotation.x=-.25;f.cd=.4;return true}
 return false}
/* escolha narrativa antes do Bispo */
function askChoice(f){panel='choice';joy.x=joy.y=0;joy.id=null;const begin=c=>{if(panel!=='choice')return;panel=null;$('choice').style.display='none';Q.choice=c;
  play([{a:[3,3,-104],b:[2,3.5,-106],look:[0,3.4,-112],dur:4,text:c==='insult'?'Bispo: "Como ousa?! Você verá o que a minha fé é capaz de fazer."':'Bispo: "Educado. Então terá uma morte rápida, sem espetáculo."',on:()=>Sfx.roar()}],()=>{f.awake=true;f.cd=1})};
 $('choice').style.display='flex';$('insult').onclick=()=>begin('insult');$('respect').onclick=()=>begin('respect')}
/* porta antiga e arena secreta */
const nearDoor=()=>mapId===2&&!dead&&Math.hypot(P.g.position.x-18.5,P.g.position.z+53)<3.4;
function openDoor(){if(!nearDoor()||cine||panel)return;
 if(!SV.bishop)return say('A porta não se move enquanto o Bispo viver.',3);if(SV.lvl<30)return say('A porta exige um guerreiro de nível 30.',3);if(!count('chave'))return say('Falta a Chave da Corrupção.',3);
 play([{a:[9,3,-48],b:[13,3,-52],look:[19.5,2.5,-53],dur:3.5,text:'A chave pulsa. A porta antiga se abre para lugar nenhum.',on:()=>Sfx.corruptDoor()}],()=>{loadMap(3);say('O Vazio Divino',3)})}
