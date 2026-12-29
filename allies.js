'use strict';
/* Mestre espadachim, domadora e os cinco aliados */
const CHAIN={atk:[1,2,3,4],hvy:[1,1,2,3]},COMBO_PRICE=[600,1500,3000];
const chainLen=n=>CHAIN[n][SV.combo||0];
const PETS={
 scooby:{name:'Scooby',price:750,desc:'Morde com o seu dano, sem crítico. A cada 12 s dá uma mordida forte que atordoa por 3 s (1,5 s em chefes; nada em chefes secretos).'},
 pretao:{name:'Pretão',price:500,desc:'Não ataca. +10% de movimento e +15% de velocidade de ataque. Abaixo da metade da vida, ronrona e cura 3 por segundo até a metade.'},
 itashi:{name:'Itashi',price:1000,desc:'Ilusão: inimigos comuns num raio de 6,5 se atacam por 6 s. A cada 3 min voa e volta com 200 moedas (70%) ou um item (30%).'},
 casca:{name:'Casca, a tartaruga',price:800,desc:'+12% de resistência. A cada 20 s o casco anula um golpe inteiro.'},
 nix:{name:'Nix, a coruja',price:900,desc:'+20% de XP e +5% de chance crítica.'}};
const secretBoss=f=>f.kind==='god'||f.kind==='vigil';

/* ---------- modelos ---------- */
const ball=(r,c,x,y,z,p,sx=1,sy=1,sz=1)=>{const m=mesh(new THREE.SphereGeometry(r,10,8),c,x,y,z,p);m.scale.set(sx,sy,sz);return m};
function petModel(id){const g=new THREE.Group(),body=new THREE.Group();g.add(body);const o={g,body,legs:[],wings:[],tail:null,walk:0,lunge:0};
 const leg=(x,z,c,paw,h)=>{const l=new THREE.Group();l.position.set(x,h,z);body.add(l);mesh(box(.12,h,.12),c,0,-h/2,0,l);mesh(box(.15,.1,.18),paw,0,-h+.05,.03,l);o.legs.push(l)};
 if(id==='scooby'){const C1=0xc8893c,W=0xf2ede0;ball(.3,C1,0,.55,0,body,.95,.9,1.6);ball(.2,0xe6b872,0,.5,.3,body,1,.9,1);
  const h=new THREE.Group();h.position.set(0,.88,.46);body.add(h);ball(.22,C1,0,0,0,h);mesh(box(.17,.13,.22),0xd9a45c,0,-.05,.22,h);mesh(box(.08,.06,.05),0x1a1210,0,0,.34,h);
  ball(.14,W,.06,.14,.01,h,1.2,.55,1.3);for(const s of[-1,1]){mesh(box(.05,.05,.03),0x17100c,s*.09,.04,.2,h);const e=mesh(cone(.08,.2,4),0xa86e2c,s*.15,.2,-.03,h);e.rotation.z=-s*.55}
  mesh(box(.3,.07,.3),0xb02030,0,.7,.34,body);
  for(const[x,z]of[[-.17,.3],[.17,.3],[-.17,-.3],[.17,-.3]])leg(x,z,C1,W,.42);
  const t=new THREE.Group();t.position.set(0,.68,-.45);body.add(t);mesh(cyl(.05,.08,.5,6),W,0,.2,-.08,t).rotation.x=-.45;o.tail=t}
 else if(id==='pretao'){const K=0x14121a;ball(.27,K,0,.42,0,body,1.1,1,1.4);ball(.24,0x1c1924,0,.34,.02,body,1.15,.85,1.2);
  const h=new THREE.Group();h.position.set(0,.72,.34);body.add(h);ball(.2,K,0,0,0,h,1.1,.95,1);for(const s of[-1,1]){mesh(cone(.075,.17,4),K,s*.13,.2,0,h);mesh(box(.06,.07,.02),glow(0xd8e040),s*.08,.02,.19,h);mesh(box(.012,.06,.005),0x0a0a0a,s*.08,.02,.205,h);for(const k of[-.02,.03])mesh(box(.16,.006,.006),0xc8c8d0,s*.17,-.06+k,.17,h)}
  mesh(box(.05,.03,.03),0xd08088,0,-.05,.2,h);for(const[x,z]of[[-.16,.24],[.16,.24],[-.16,-.24],[.16,-.24]])leg(x,z,K,K,.28);
  const t=new THREE.Group();t.position.set(0,.52,-.36);body.add(t);mesh(cyl(.05,.065,.62,6),K,0,.26,-.08,t).rotation.x=-.3;o.tail=t}
 else if(id==='itashi'){const K=0x0e0c14;ball(.19,K,0,0,0,body,1,1,1.5);ball(.13,K,0,.17,.22,body);mesh(cone(.05,.2,5),0x55505a,0,.15,.4,body).rotation.x=1.571;
  for(const s of[-1,1]){mesh(box(.045,.045,.02),glow(0xff2030),s*.07,.2,.33,body);const w=new THREE.Group();w.position.set(s*.13,.05,0);body.add(w);for(let i=0;i<4;i++)mesh(box(.55-i*.09,.035,.11),i%2?0x1a1630:K,s*(.3-i*.04),0,.12-i*.11,w);o.wings.push(w)}
  mesh(box(.16,.03,.34),K,0,0,-.38,body)}
 else if(id==='casca'){ball(.36,0x4a6a3a,0,.34,0,body,1,.7,1.15);ball(.37,0x6a5a30,0,.28,0,body,1.02,.35,1.17);for(const[x,z]of[[0,0],[-.18,.18],[.18,.18],[-.18,-.18],[.18,-.18]])mesh(box(.14,.05,.14),0x2e4a26,x,.57-Math.hypot(x,z)*.2,z,body);
  ball(.15,0x8aa860,0,.38,.5,body);for(const s of[-1,1])mesh(box(.04,.04,.02),0x10100c,s*.07,.43,.63,body);for(const[x,z]of[[-.25,.24],[.25,.24],[-.25,-.24],[.25,-.24]])leg(x,z,0x8aa860,0x8aa860,.2)}
 else{const B=0x8a6a48;ball(.22,B,0,0,0,body,1,1.25,.9);ball(.17,0xd8c8a0,0,-.05,.11,body,1,1.3,.6);ball(.2,B,0,.34,0,body,1.1,.95,1);
  for(const s of[-1,1]){ball(.085,0xe8e0c8,s*.085,.36,.16,body);ball(.04,glow(0xffa020),s*.085,.36,.235,body);mesh(cone(.05,.18,4),B,s*.14,.54,0,body).rotation.z=-s*.4;const w=new THREE.Group();w.position.set(s*.2,.08,0);body.add(w);mesh(box(.42,.05,.26),0x6a4e34,s*.2,0,0,w);o.wings.push(w)}
  mesh(cone(.035,.09,4),0xd0a030,0,.29,.21,body).rotation.x=2}
 return o}
const flier=id=>id==='itashi'||id==='nix';

/* ---------- comportamento ---------- */
let pet=null;const petS={bite:0,special:4,ill:3,shell:0,purr:0,fly:0};
function syncPet(){const want=SV.pet||null;if(pet&&pet.id===want)return;if(pet){S.remove(pet.g);pet=null}
 if(want){pet=petModel(want);pet.id=want;S.add(pet.g);pet.g.position.set(P.g.position.x+1.2,0,P.g.position.z+1)}}
function petShield(){if(SV.pet!=='casca'||petS.shell>0)return false;petS.shell=20;P.inv=.6;Sfx.block();say('O casco de Casca segurou o golpe!',1.4);sparks(P.g.position.x,1.2,P.g.position.z,0x80e060,22);return true}
function petMove(tx,tz,dt,fast){const q=pet.g.position,dx=tx-q.x,dz=tz-q.z,d=Math.hypot(dx,dz);if(d>16){q.x=tx;q.z=tz;return 0}
 if(d<.12)return d;const v=Math.min(fast,d*4.5)*dt;q.x+=dx/d*v;q.z+=dz/d*v;pet.walk+=v*5;pet.g.rotation.y+=diff(Math.atan2(dx,dz),pet.g.rotation.y)*Math.min(1,12*dt);return d}
function updatePet(dt){syncPet();if(!pet)return;const id=pet.id,p=P.g.position,r=P.g.rotation.y,t=performance.now()/1000;
 for(const k of['bite','special','ill','shell','purr'])petS[k]-=dt;
 let tx=p.x-Math.cos(r)*1.3-Math.sin(r)*.9,tz=p.z+Math.sin(r)*1.3-Math.cos(r)*.9,target=null;
 if(id==='scooby'){let bd=10;for(const f of foes){if(f.hp<=0||!f.awake||f.invT>0||f.morph>0)continue;const d=dist(f,P);if(d<bd){bd=d;target=f}}
  if(target){const q=target.g.position,a=angTo(q,pet.g.position),gap=.45+.42*target.scale;tx=q.x+Math.sin(a)*gap;tz=q.z+Math.cos(a)*gap}}
 const d=petMove(tx,tz,dt,id==='scooby'?11:id==='casca'?8:9.5);
 if(target&&d<.6&&petS.bite<=0){petS.bite=1.6;pet.lunge=.25;pet.g.rotation.y=angTo(pet.g.position,target.g.position);const strong=petS.special<=0;
  if(strong){petS.special=12;Sfx.bark(true);sparks(target.g.position.x,1.2*target.scale,target.g.position.z,0xffffff,18);
   if(!secretBoss(target)){target.stun=target.isBoss?1.5:3;target.act=null;target.seq=[];if(target.ring){S.remove(target.ring);target.ring=null}say('Mordida do Scooby! Atordoado',1.2)}}
  else Sfx.bark(false);
  damageFoe(target,stats().dmg);if(cine)return}
 if(id==='pretao'&&!dead&&P.hp<P.max*.5){P.hp=Math.min(P.max*.5,P.hp+3*dt);if(petS.purr<=0){petS.purr=1.1;Sfx.purr();sparks(p.x,1,p.z,0x90ffb0,4)}}
 if(id==='itashi'){
  if(petS.ill<=0){const near=foes.filter(f=>f.hp>0&&f.awake&&!f.isBoss&&dist(f,P)<6.5);
   if(near.length){petS.ill=25;near.forEach(f=>{f.conf=6;f.confCd=.5;f.act=null});Sfx.caw();say('Ilusão do Itashi!',1.4);for(let i=0;i<36;i++){const a=i*.175;sparks(p.x+Math.sin(a)*6.5,.3,p.z+Math.cos(a)*6.5,0xc02050,1)}}}
  SV.crowT=(SV.crowT||0)+dt;if(SV.crowT>=180&&petS.fly<=0){SV.crowT=0;petS.fly=7;Sfx.caw();say('Itashi saiu voando...',2)}
  if(petS.fly>0){petS.fly-=dt;if(petS.fly<=0)crowGift()}}
 /* animação */
 const moving=d>.2?1:0;petIdleTick(dt,moving,id);pet.lunge=Math.max(0,pet.lunge-dt);pet.body.position.z=Math.sin(pet.lunge*12)*.3;
 pet.legs.forEach((l,i)=>l.rotation.x=Math.sin(pet.walk+(i===0||i===3?0:3.14))*.7*moving);
 if(pet.tail)pet.tail.rotation.z=Math.sin(t*(id==='scooby'?9:2))*.35;
 if(flier(id)){const away=petS.fly>0?Math.sin(Math.min(1,(7-petS.fly)/7)*Math.PI)*22:0;pet.g.position.y=2.35+Math.sin(t*3)*.15+away;pet.wings.forEach((w,i)=>w.rotation.z=Math.sin(t*(moving||away?14:6))*.55*(i?-1:1))}
 else{pet.g.position.y=0;pet.body.position.y=Math.abs(Math.sin(pet.walk))*.06*moving}}
const LOOT=['prata','carrasco','aurora','rubra','cutelo','sombra','ferroA','rei','veu','sabio','mercador','falcao','chave','lobo','urso','rubi','fogo','espinho','gelo','pocao','tonico','adaga'];
function crowGift(){if(Math.random()<.7){SV.coins+=200;Sfx.coin();say('Itashi voltou com 200 moedas!',3)}
 else{const id=LOOT[Math.floor(Math.random()*LOOT.length)],n=id==='adaga'?5:ITEMS[id].use?2:1;
  if(addItem(id,n)){Sfx.buy();say('Itashi trouxe: '+ITEMS[id].name+(n>1?' x'+n:'')+'!',4)}else{SV.coins+=200;Sfx.coin();say('Itashi achou algo repetido e trocou por 200 moedas.',3)}}
 save()}

/* ---------- painéis ---------- */
const panelHead=t=>`<button id="close" data-close="1">Fechar ✕</button><h2>${t}</h2><div>Moedas ${SV.coins} · Nível ${SV.lvl}</div>${note?`<div style="color:#ffd070">${note}</div>`:''}`;
function petHtml(){let h=panelHead('Domadora')+'<div class="card">Só um aliado anda com você por vez. Os comprados ficam guardados e podem ser trocados aqui.</div>';
 for(const id in PETS){const it=PETS[id],own=SV.pets[id];h+=`<div class="card row"><div><b>${it.name}</b><br>${it.desc}</div><button data-pet="${id}">${!own?it.price+' 🪙':SV.pet===id?'Descansar':'Levar'}</button></div>`}return h}
function petClick(id){const it=PETS[id];if(!SV.pets[id]){if(SV.coins<it.price){note='Moedas insuficientes';return}SV.coins-=it.price;SV.pets[id]=true;SV.pet=id;Sfx.buy();note=it.name+' agora anda com você.'}
 else SV.pet=SV.pet===id?null:id;const old=P.max;P.max=stats().hp;P.hp=Math.min(P.max,P.hp+Math.max(0,P.max-old));save()}
const COMBO_TXT=['1 golpe fraco e 1 forte','2 golpes fracos e 1 forte','3 golpes fracos e 2 fortes','4 golpes fracos e 3 fortes'];
function masterHtml(){const t=SV.combo||0,max=mapId+1;let h=panelHead('Mestre Espadachim')+`<div class="card">Seu combo atual: <b>${COMBO_TXT[t]}</b>.<br>Para encadear, toque de novo no mesmo botão durante o golpe.</div>`;
 if(t<max)h+=`<div class="card row"><div><b>Lição ${t+1}</b><br>${COMBO_TXT[t+1]}. O último golpe da sequência bate mais forte.</div><button data-learn="1">${COMBO_PRICE[t]} 🪙</button></div>`;
 else h+=`<div class="card">${t>=3?'"Não há mais nada que eu possa ensinar."':'"Sobreviva até a próxima área. Lá eu ensino o resto."'}</div>`;return h}
function learn(){const t=SV.combo||0;if(t>=mapId+1||t>=3)return;if(SV.coins<COMBO_PRICE[t]){note='"Volte com mais moedas."';return}
 SV.coins-=COMBO_PRICE[t];SV.combo=t+1;note='Aprendido: '+COMBO_TXT[t+1]+'.';Sfx.buy();save()}
const MASTER_LINES=[['Aldric, mestre espadachim: "Segura essa lâmina como quem segura uma pá."','"Traga moedas e eu ensino um segundo corte."'],
 ['Aldric: "Você desceu vivo. Nada mau para quem só sabia bater uma vez."','"Aqui embaixo, quem não emenda golpes vira carne no gancho."'],
 ['Aldric: "Esta é minha última escola. Ensinei o Bispo a segurar o cajado."','"Me pague bem, e termine o que eu não tive coragem de terminar."']];
function meetMaster(){const m=MASTER,L=MASTER_LINES[mapId];play([{a:[m.x+5,3,m.z+4],b:[m.x+4,2.6,m.z+3],look:[m.x,1.6,m.z],dur:5,text:L[0],on:()=>Sfx.parry()},
 {a:[m.x+1,2,m.z+4.5],b:[m.x+2,2.4,m.z+4],look:[m.x,1.7,m.z],dur:5,text:L[1]}],()=>{SV.met[mapId]=true;save()})}

/* ---------- aviso amarelo de parry ---------- */
const warnPool=[];
function warnMark(i){if(!warnPool[i]){const g=new THREE.Group(),m=new THREE.MeshBasicMaterial({color:0xffdd20,depthTest:false,transparent:true,fog:false});
  for(const o of[mesh(cyl(.13,.05,.5,6),m,0,.22,0,g),mesh(new THREE.SphereGeometry(.09,8,6),m,0,-.18,0,g)])o.renderOrder=9;S.add(g);warnPool[i]=g}return warnPool[i]}
let warned=false;
function updateWarn(){let n=0;
 if(!cine&&!dead){for(const f of foes){const a=f.act;if(!a||a.n!=='atk'||f.hp<=0||f.stun>0)continue;const left=(a.d*(a.w+.1)-f.t)/(f.fast||1);
   if(left>0&&left<=.34&&dist(f,P)<f.reach+1.4){const g=warnMark(n++);g.position.set(f.g.position.x,f.g.position.y+2.55*f.g.scale.x,f.g.position.z);g.scale.setScalar(Math.max(1,f.scale*.7));g.visible=true}}
  for(const s of shots){if(!s.from)continue;const m=s.m.position,p=P.g.position,d=Math.hypot(p.x-m.x,p.z-m.z);if(n<8&&d/s.spd<=.34&&(p.x-m.x)*Math.sin(s.a)+(p.z-m.z)*Math.cos(s.a)>0){const g=warnMark(n++);g.position.set(m.x,m.y+.8,m.z);g.scale.setScalar(.8);g.visible=true}}}
 for(let i=n;i<warnPool.length;i++)if(warnPool[i])warnPool[i].visible=false;
 if(n&&!warned)Sfx.warn();warned=!!n;$('warn').style.opacity=n?1:0}
