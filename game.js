'use strict';
const E=(hp,dmg,spd,reach,souls,coins,wind,len,name)=>({hp,dmg,spd,reach,souls,coins,wind,len,name});
const STATS={soldier:E(70,15,2.8,2,45,15,.55,1.2),lancer:E(80,18,2.6,3.2,55,20,.62,1.4),brute:E(190,30,2.1,3,120,45,.85,1.8),captain:E(1100,27,3.2,3.2,500,180,.56,1.2,'CAPITÃO MORWEN, GUARDIÃO DA CHAVE'),king:E(2300,34,3.2,4.6,1200,400,.7,1.5,'VARETH, O CAVALEIRO CAÍDO'),
 cultist:E(78,15,3.4,1.9,60,20,.5,1),zealot:E(92,19,2.7,3.2,70,22,.62,1.35),jailer:E(220,31,2.1,3,150,50,.85,1.8),warden:E(1500,28,3,3.4,700,220,.62,1.35,'CARCEREIRO-CHEFE'),butcher:E(3800,40,3,3.9,1800,600,.72,1.6,'O AÇOUGUEIRO'),
 prophet:E(95,16,3.5,1.9,75,28,.48,.95),thrower:E(75,13,2.5,11,75,28,.65,1.3),deacon:E(180,24,2.6,3.3,150,55,.7,1.5),herald:E(1700,25,3.4,3.2,900,280,.55,1.2,'ARAUTO DA FALSA LUZ'),pontiff:E(6000,42,3,4,2600,700,.66,1.45,'O BISPO CORRUPTO'),god:E(9000,48,3.4,5,5000,1500,.66,1.45,'O DEUS CORROMPIDO'),vigil:E(18000,56,3.5,6.2,9000,3000,.64,1.45,'O REI DA QUARTA VIGÍLIA'),golem:E(120,15,2.3,2.2,70,25,.6,1.3),golemchief:E(1700,30,3,3.3,800,280,.6,1.35,'GOLEM DE CRISTAL, GUARDIÃO DO VEIO'),mineboss:E(16000,52,3.2,5.4,8000,2600,.64,1.45,'O GOLEM DO ABISMO'),santa:E(11000,46,3.3,4.6,6000,2000,.64,1.4,'PAPAI NOEL REVOLTADO'),elfFoe:E(95,14,3.4,2,55,18,.5,1.1),elfGuard:E(150,20,2.9,3,80,30,.6,1.4)};
const MAPS=[
 {front:['soldier','soldier','lancer','soldier','brute'],mini:'captain',alley:['soldier','lancer','soldier','brute'],arena:['soldier','brute','soldier','lancer','soldier','lancer'],boss:'king',
  intro:['Há cem invernos, o rei Vareth vestiu a Coroa Oca para nunca morrer.','Ele não morreu. Mas tudo ao redor dele apodreceu.'],
  quest:'O portão só se abre quando os cinco guardas do pátio caírem.',taunt:'Vareth: "Veio buscar minha coroa? Ela já escolheu você como alimento."',win:'O Cavaleiro Caído tomba. Mas a coroa se desfaz em cinzas que descem pelo chão, até o calabouço.'},
 {front:['cultist','cultist','zealot','cultist','jailer'],mini:'warden',alley:['cultist','zealot','cultist','jailer'],arena:['cultist','jailer','cultist','zealot','cultist','zealot'],boss:'butcher',
  intro:['Sob o castelo há um calabouço onde adoradores alimentam algo faminto.','Os ganchos rangem. Alguém ainda trabalha lá no fundo.'],
  quest:'Cinco guardiões seguram as correntes do portão. E cuidado com o que mora no fundo.',taunt:'O Açougueiro grunhe e arrasta o cutelo pelo chão.',win:'O Açougueiro tomba. Entre os ganchos, um manto negro: os adoradores serviam uma igreja.'},
 {front:['prophet','thrower','prophet','thrower','deacon'],mini:'herald',alley:['prophet','thrower','prophet','deacon'],arena:['prophet','deacon','prophet','thrower','prophet','thrower'],boss:'pontiff',
  intro:['Na Igreja da Falsa Luz, profetas prometem salvação em troca de almas.','Foi daqui que a coroa veio. É aqui que ela termina.'],
  quest:'Cinco profetas guardam as portas. Eles lançam adagas: role ou apare.',taunt:'Bispo: "Ajoelhe-se. Toda coroa nasce de uma prece."',win:'A falsa luz se apaga. Mas, perto do comerciante, uma porta antiga continua pulsando.'},
 {front:[],alley:[],arena:[],boss:'god',intro:['Além da porta não há chão nem céu. Só o que restou de um deus.'],quest:'',taunt:'"Vocês me deram nome, coroa e fome. Agora rezem."',win:'O deus se desfaz em luz. Nenhuma coroa voltará a nascer. FIM.'},{front:['golem','golem','golem','golem','golem'],alley:['golem','golem','golem','golem'],arena:['golem','golem','golem','golem','golem','golem'],mini:'golemchief',boss:'mineboss',intro:['Sob o abismo, a mina de cristal alimentou a coroa por séculos.','Os golens de pedra ainda cumprem ordens de quem morreu.'],quest:'Os golens guardam o portão. Derrube todos eles para passar.',taunt:'O Golem de Cristal range, e os veios roxos se acendem.',win:'O golem racha em mil fragmentos. O brilho roxo se apaga, e a mina silencia.'}];
let P=null,npc=null,merchant=null,master=null,tamer=null,holdBlock=false,blockId=null,foes=[],shots=[],coinsFx=[],fx=[],started=false,lock=null,yaw=0,pitch=.34,msgT=0,dead=0,drop=0,cine=null,panel=null,shake=0,hurtT=0,freeze=0,running=false,talkArmed=true,beat=0,camDrag=9,atBF=-1;
let Q={talked:false,key:false,arena:false,boss:false,seen:false,bf:0};
const grave=mesh(new THREE.OctahedronGeometry(.4),glow(0xffd166),0,-9,0,S);
function say(s,t=2.2){const m=$('msg');m.textContent=s;msgT=t;m.classList.remove('pop');void m.offsetWidth;m.classList.add('pop')}
const dist=(a,b)=>Math.hypot(a.g.position.x-b.g.position.x,a.g.position.z-b.g.position.z);
const angTo=(a,b)=>Math.atan2(b.x-a.x,b.z-a.z);
const diff=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
const turn=(o,a,k)=>o.g.rotation.y+=diff(a,o.g.rotation.y)*Math.min(1,k);
const zone=z=>z>-16?0:z>-44?1:z>-62?2:z>-90?3:4;
const has=r=>SV.eq.rune===r||SV.eq.rune2===r,rune=()=>SV.eq.rune||SV.eq.rune2;

/* jogador */
function dressHero(){const old=P;const h=human(heroLook());if(old){h.g.position.copy(old.g.position);h.g.rotation.y=old.g.rotation.y;S.remove(old.g)}
 P=Object.assign(h,old?{hp:old.hp,st:old.st,inv:old.inv,combo:0,queue:null,aim:old.aim,vx:0,vz:0,stWait:0,free:old.free}:{hp:1,st:100,inv:0,combo:0,queue:null,aim:0,vx:0,vz:0,stWait:0,free:0});
 P.max=stats().hp;P.hp=Math.min(P.hp,P.max)}

/* inimigos */
function removeFoe(f){S.remove(f.g);S.remove(f.bar);if(f.ring)S.remove(f.ring)}
function mkFoe(kind,x,z,group){const f=human(LOOK[kind]),s=Object.assign({},STATS[kind]);if(!['king','butcher','pontiff','god','vigil','mineboss','santa','elfFoe','elfGuard'].includes(kind)){s.hp=Math.round(s.hp*[1,1.5,2.1,1,2.6][mapId]);s.dmg=Math.round(s.dmg*[1,1.25,1.55,1,1.8][mapId])}f.g.position.set(x,0,z);
 const bar=new THREE.Group();mesh(box(1,.09,.02),glow(0x120808),0,0,0,bar);const fill=mesh(box(1,.07,.03),glow(0xc03028),0,0,.01,bar);bar.visible=false;S.add(bar);if(kind==='vigil')vigilSkin(f);if(kind==='mineboss')mineSkin(f);if(kind==='golem'||kind==='golemchief')stoneSkin(f);if(kind==='santa')santaSkin(f);
 return Object.assign(f,s,{kind,group,max:s.hp,isBoss:!!s.name,boss:group==='boss',bar,fill,cd:1,awake:false,phase:1,stun:0,flinch:0,n:0,burnT:0,burnRate:0,fireUsed:false,invT:0,morph:0,thornT:0,thornRate:0,iceT:0,seq:[],conf:0,confCd:0,fast:1})}
function spawn(){clearHazards();moonMesh.material.color.set(0xe9e4ff);moonMesh.scale.setScalar(1);moonMesh.position.set(-55,62,-170);foes.forEach(removeFoe);shots.forEach(s=>S.remove(s.m));shots=[];foes=[];const M=MAPS[mapId];
 if(mapId===3){foes.push(mkFoe('god',0,-115,'boss'));lock=null;S.background.set(TH.sky);S.fog.color.set(TH.sky);return}
 [[-9,4],[9,3],[-7,-9],[8,-10],[0,-3]].forEach(([x,z],i)=>foes.push(mkFoe(M.front[i],x,z,'front')));
 [[-1.8,-23],[1.8,-28],[-1.8,-34],[1.8,-40]].forEach(([x,z],i)=>foes.push(mkFoe(M.alley[i],x,z,'alley')));
 if(!Q.arena){[[-16,-72],[16,-72],[-5,-74],[7,-79],[-15,-86],[15,-86]].forEach(([x,z],i)=>foes.push(mkFoe(M.arena[i],x,z,'arena')));foes.push(mkFoe(M.mini,0,-86,'mini'))}
 if(!Q.boss)foes.push(mkFoe(M.boss,0,-112,'boss'));
 lock=null;setGate('front',Q.key,true);setGate('boss',Q.arena,true);S.background.set(TH.sky);S.fog.color.set(TH.sky)}
function loadMap(id,fresh=true){SV.map=id;save();buildMap(id);Q=Object.assign({talked:false,key:false,arena:false,boss:false,seen:false,bf:0},SV.prog[id]);drop=0;grave.position.y=-9;atBF=-1;dead=0;
 npc.g.position.set(1.6,0,13.5);npc.g.rotation.y=-.4;merchant.g.position.set(SHOP.x,0,SHOP.z);merchant.g.rotation.y=.5;
 master.g.position.set(MASTER.x,0,MASTER.z);master.g.rotation.y=1.6;tamer.g.position.set(TAMER.x,0,TAMER.z);tamer.g.rotation.y=.8;
 if(id===3){Q.key=Q.arena=Q.talked=true;for(const n of[npc,merchant,master,tamer])n.g.position.set(99,-50,99)}if(id===4){Q.talked=true;mineStage()}rest();if(fresh&&started)intro()}
function rest(){natalStage();const b=BF[Q.bf];dressHero();P.hp=P.max;P.st=stats().st;P.free=0;P.g.position.set(Q.bf?b.x-2:0,0,b.z+(Q.bf?0:2.5));if(mapId===3)P.g.position.set(0,0,-96);P.g.rotation.y=Math.PI;P.body.rotation.set(0,0,0);yaw=0;P.act=null;P.queue=null;P.combo=0;P.lastN=null;holdBlock=false;P.vx=P.vz=0;refill();spawn();if(pet)pet.g.position.set(P.g.position.x+1,0,P.g.position.z+1);petS.shell=0;camSnap=true}
function refill(){if(count('pocao')<3)addItem('pocao',3-count('pocao'))}

/* efeitos */
function sparks(x,y,z,c,n=10){for(let i=0;i<n;i++){const m=mesh(box(.07,.07,.07),glow(c),x,y,z,S);fx.push({m,v:[Math.random()*6-3,Math.random()*4,Math.random()*6-3],t:.45,g:12})}}
function ember(f,c,up){const p=f.g.position,m=mesh(box(.08,.08,.08),glow(c),p.x+(Math.random()-.5)*.8*f.scale,.4+Math.random()*1.6*f.scale,p.z+(Math.random()-.5)*.8*f.scale,S);fx.push({m,v:[0,up,0],t:.5,g:0})}
function trail(e,color,r,flip){const m=new THREE.Mesh(new THREE.RingGeometry(r*.55,r,20,1,Math.PI/2-1.2,2.4),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.45,side:THREE.DoubleSide,depthWrite:false}));
 m.position.copy(e.g.position);m.position.y=1.25*e.scale;m.rotation.order='YXZ';m.rotation.set(Math.PI/2,e.g.rotation.y,flip?.18:-.18);S.add(m);fx.push({m,t:.18,fade:true})}
function updateFx(dt){fx=fx.filter(f=>{f.t-=dt;if(f.v){f.v[1]-=f.g*dt;f.m.position.x+=f.v[0]*dt;f.m.position.y+=f.v[1]*dt;f.m.position.z+=f.v[2]*dt}if(f.fade)f.m.material.opacity=Math.max(0,f.t*2.5);if(f.t<=0){S.remove(f.m);if(f.fade){f.m.geometry.dispose();f.m.material.dispose()}return false}return true})}
function dropCoins(f){const p=f.g.position;for(let i=0;i<5;i++){const m=mesh(cyl(.13,.13,.04,8),glow(0xffd23a),p.x+Math.random()-.5,1,p.z+Math.random()-.5,S);coinsFx.push({m,v:Math.ceil(f.coins/5),t:-i*.05,vy:3+Math.random()*2})}}
function updateCoins(dt){coinsFx=coinsFx.filter(c=>{c.t+=dt;const m=c.m.position,p=P.g.position;c.m.rotation.x+=dt*8;
 if(c.t<.6){c.vy-=12*dt;m.y=Math.max(.15,m.y+c.vy*dt);return true}
 const dx=p.x-m.x,dy=1-m.y,dz=p.z-m.z,d=Math.hypot(dx,dy,dz),v=Math.min(1,(c.t*14)*dt/Math.max(d,.01));m.x+=dx*v;m.y+=dy*v;m.z+=dz*v;
 if(d<.7||c.t>3){SV.coins+=c.v;S.remove(c.m);Sfx.coin();return false}return true})}

/* viagem entre áreas */
const REQ=[1,10,20,30,40];
const keep=()=>{if(mapId<5&&!Q.vigil){SV.prog[mapId]={talked:Q.talked,key:Q.key,arena:Q.arena,boss:Q.boss};save()}};
function travel(id,restart){if(SV.lvl<REQ[id])return false;keep();if(restart)SV.prog[id]={talked:true,key:true,arena:true,boss:false,seen:false,bf:1};closePanel();lock=null;shake=0;$('msg').textContent='';const first=!SV.prog[id];loadMap(id,first);if(restart)say('O chefe voltou. Siga até o fundo.',3);else if(!first)say(TH.name,3);return true}
function mapHtml(){let h=`<button id="close" data-close="1">Fechar ✕</button><h2>Mapa</h2><div>Seu nível: ${SV.lvl}</div>`;
 THEMES.map((t,i)=>i).filter(i=>i!==3).forEach(i=>{const t=THEMES[i];const p=i===mapId?Q:SV.prog[i],open=SV.lvl>=REQ[i],state=p&&p.boss?'Chefe derrotado':p&&p.arena?'Caminho do chefe aberto':p&&p.key?'Portão aberto':'Não concluída';
  h+=`<div class="card row" style="opacity:${open?1:.5}"><div><b>${t.name}</b>${i===mapId?' (você está aqui)':''}<br>${open?state:'🔒 Requer nível '+REQ[i]}</div><div>${open?`${i===mapId?'':`<button data-go="${i}">Viajar</button>`}${p&&p.boss?` <button data-restart="${i}">Lutar de novo</button>`:''}`:''}</div></div>`});
 if(SV.vigilSeen)h+=`<div class="card row" style="opacity:${SV.lvl>=30?1:.5};border-color:#c9a44c"><div><b>O Rei da Quarta Vigília</b><br>${SV.vigilDead?'Derrotado':SV.lvl>=30?'Ele espera no salão do trono.':'🔒 Requer nível 30'}</div>${SV.lvl>=30?'<button data-vigil="1">Desafiar</button>':''}</div>`;
 else h+=`<div class="card">Rumor: o rei do castelo caiu ${SV.kingKills||0} de 3 vezes…</div>`;
 return h+'<div class="card">O portão, o pátio e os chefes vencidos ficam salvos em cada área.</div>'}

/* cenas */
function play(list,done){cine={shots:list,i:0,t:0,done};document.body.classList.add('cine');joy.x=joy.y=0;joy.id=null;camId=null;for(const k in keys)keys[k]=0;P.act=null;P.queue=null;P.vx=P.vz=0;showShot()}
function showShot(){const s=cine.shots[cine.i];$('sub').textContent=s.text||'';if(s.on)s.on()}
function nextShot(){if(!cine)return;cine.i++;cine.t=0;if(cine.i>=cine.shots.length)endCine();else showShot()}
function endCine(){if(!cine)return;const c=cine;cine=null;document.body.classList.remove('cine');camSnap=true;if(c.done)c.done()}
function skip(){if(!cine)return;for(let i=cine.i+1;i<cine.shots.length;i++)if(cine.shots[i].on)cine.shots[i].on();endCine()}
function cineUpdate(dt){cine.t+=dt;const s=cine.shots[cine.i],k=Math.min(1,cine.t/s.dur),e=k*k*(3-2*k);C.position.set(...s.a.map((v,i)=>v+(s.b[i]-v)*e));C.lookAt(...s.look);if(cine.t>=s.dur)nextShot()}
function intro(){const M=MAPS[mapId];if(mapId===3)return;play([{a:[14,30,34],b:[8,20,14],look:[0,3,-40],dur:5,text:M.intro[0],on:()=>Sfx.bell()},{a:[-9,5,-3],b:[-3,4,-8],look:[0,3,-18],dur:4.5,text:M.intro[1]},
 {a:[-3,3,22],b:[-1,2.4,19],look:[1,1.4,13],dur:4,text:'Você desperta junto à brasa. Alguém espera por você.'}],()=>say(mapId===4?TH.name:TH.name+' · Fale com Isolde',3.5))}
const talk=()=>play([{a:[-2.5,2.3,17],b:[-1.5,2.2,16.5],look:[1.4,1.6,13.5],dur:6,text:'Isolde: "Sou a guardiã da brasa. Ela cura e guarda o seu retorno. Cada vitória lhe dará força."'},
 {a:[7,5,0],b:[3,5,-4],look:[0,3,-16],dur:6,text:'Isolde: "'+MAPS[mapId].quest+'"'},
 {a:[-3,4,-46],b:[-4,3,-49],look:[-7,1.5,-53],dur:6,text:'Isolde: "Há um comerciante adiante. Moedas compram armas, armaduras, colares e runas."'}],()=>{Q.talked=true;keep();say('Derrote os cinco guardas do pátio',3)});
const openFront=()=>play([{a:[8,6,-3],b:[5,4,-6],look:[0,3,-16],dur:4,text:'O último guarda cai. As correntes erguem o portão.',on:()=>{Q.key=true;keep();setGate('front',true);Sfx.gate()}}]);
const openArena=()=>play([{a:[6,6,-76],b:[3,4,-81],look:[0,3,-90],dur:4,text:'O último cai. A passagem para o fundo se abre.',on:()=>{Q.arena=true;keep();setGate('boss',true);Sfx.gate()}}]);
const bossIntro=f=>play([{a:[0,3,-96],b:[0,3,-101],look:[0,3,-112],dur:3.5,text:mapId===3?'O vazio se fecha ao redor.':'O portão cai atrás de você.',on:()=>{setGate('boss',false);Sfx.gate()}},
 {a:[5,2,-105],b:[2.5,4,-106],look:[0,3.2,-112],dur:4.5,text:MAPS[mapId].taunt,on:()=>Sfx.roar()}],()=>{if(f.kind==='pontiff')askChoice(f);else{f.awake=true;f.cd=1}});
function victory(){const bk=foes.find(f=>f.boss);if(bk){giveTitle(bk.kind);if(bk.kind==='santa'){natalWin();return}}const id=mapId,boss=foes.find(f=>f.boss),q=boss.g.position,x=Math.max(-12,Math.min(12,q.x)),z=Math.max(-118,Math.min(-98,q.z));
 const vig=boss.kind==='vigil',mineV=boss.kind==='mineboss',gift=vig?'vigilia':mineV?'cristal':['rubra','cutelo','veu','divina'][id],got=addItem(gift);clearHazards();shots.forEach(s=>S.remove(s.m));shots=[];
 if(vig){SV.vigilDead=true;save();play([{a:[x+9,7,z+11],b:[x+6,9,z+9],look:[q.x,1,q.z],dur:5,text:got?'Recompensa: '+ITEMS[gift].name+'. Está na bolsa.':'O gigante volta a dormir.',on:()=>{Sfx.bell();setGate('boss',true)}},{a:[0,4,-106],b:[0,10,-96],look:[0,3,-120],dur:6,text:'A quarta vigília termina. Pela primeira vez em cem invernos, amanhece.'}],()=>{Q.vigil=false;Q.boss=true;keep();say('Lenda. Você venceu o Rei da Quarta Vigília.',6)});return}
 const fresh2=id<2&&!SV.prog[id+1];if(id===0)SV.kingKills=(SV.kingKills||0)+1;
 if(id<5)SV.prog[id]={talked:true,key:true,arena:true,boss:true};if(id===2)SV.bishop=true;if(id===3)SV.god=true;else SV.unlocked=Math.max(SV.unlocked,Math.min(2,id+1));save();
 play([{a:[x+5,6,z+8],b:[x+3,7,z+6],look:[q.x,.8,q.z],dur:4,text:got?'Recompensa: '+ITEMS[gift].name+'. Está na bolsa.':'O silêncio volta.',on:()=>{Q.boss=true;setGate('boss',true);Sfx.bell()}},
  {a:[0,4,-108],b:[0,8,-100],look:[0,2,-120],dur:6,text:MAPS[id].win}],
  ()=>{if(id===0&&SV.kingKills>=3&&!SV.vigilSeen)revealVigil();else if(id<2){if(SV.lvl<REQ[id+1])say('Alcance o nível '+REQ[id+1]+' para viajar. Use o MAPA para lutar de novo.',7);else if(fresh2)loadMap(id+1,true);else say('Chefe derrotado. Use o MAPA para viajar.',5)}else if(id===2)say('Vasculhe a porta antiga perto do comerciante.',6);else if(id===4)say('A mina silencia. Os golens viram pó.',6);else{loadMap(2,false);Q.talked=Q.key=Q.arena=Q.boss=true;Q.bf=1;keep();rest();say('Vitória. Obrigado por jogar.',6)}})}
function gainXP(n){if(SV.lvl>=MAXLV)return;SV.xp+=Math.round(n*stats().xp);let up=0;while(SV.lvl<MAXLV&&SV.xp>=need(SV.lvl)){SV.xp-=need(SV.lvl);SV.lvl++;SV.pts+=2;up++}
 if(SV.lvl>=MAXLV)SV.xp=0;if(up){const old=P.max;P.max=stats().hp;P.hp=Math.min(P.max,P.hp+(P.max-old)+P.max*.25);say('NÍVEL '+SV.lvl+'! Distribua os pontos na Bolsa.',3);Sfx.bell();sparks(P.g.position.x,1.5,P.g.position.z,0xffe080,30)}}

/* combate */
function damageFoe(f,d,quiet){if(f.hp<=0||f.invT>0||f.morph>0)return;f.hp=Math.max(phaseFloor(f),f.hp-d);f.awake=true;if(!quiet)sparks(f.g.position.x,1.3*f.scale,f.g.position.z,0xc22a2a,10);
 if(f.hp<=0){f.hp=0;f.act=null;f.bar.visible=false;if(f.ring){S.remove(f.ring);f.ring=null}gainXP(f.souls);f.coins=Math.round(f.coins*stats().gold);dropCoins(f);f.g.position.y=0;if(lock===f)lock=null;
  if((f.kind==='thrower'||f.kind==='prophet')&&Math.random()<.6)addItem('adaga',2);
  const dead2=g=>!foes.some(o=>o.group===g&&o.hp>0);
  if(f.group==='boss')victory();else if(f.group==='front'&&!Q.key&&dead2('front'))openFront();else if((f.group==='arena'||f.group==='mini')&&!Q.arena&&dead2('arena')&&dead2('mini'))openArena();save()}}
function applyRune(f){const p=f.g.position;if(f.invT>0||f.morph>0)return;
 if(has('fogo')){if(f.isBoss){if(!f.fireUsed){f.fireUsed=true;f.burnT=8;f.burnRate=f.max/5/8;Sfx.fire()}}else{f.burnT=5;f.burnRate=0;Sfx.fire();sparks(p.x,1.4*f.scale,p.z,0xff6a20,16);damageFoe(f,f.max/4,true)}}
 if(has('gelo')){f.iceT=5;Sfx.ice();sparks(p.x,1.2*f.scale,p.z,0x90e0ff,8)}}
function status(f,dt){
 if(f.burnT>0){f.burnT-=dt;if(Math.random()<dt*25)ember(f,0xff7a20,2);if(f.burnRate)damageFoe(f,f.burnRate*Math.min(dt,f.burnT+dt),true)}
 if(f.thornT>0){const s=Math.min(dt,f.thornT);f.thornT-=dt;if(Math.random()<dt*15)ember(f,0x50e060,1);damageFoe(f,f.thornRate*s,true)}
 if(f.iceT>0){f.iceT-=dt;if(Math.random()<dt*14)ember(f,0xa0e8ff,-.6)}}
function hurt(d,from,ranged,noParry){
 if(P.inv>0||dead||cine)return false;const src=ranged||(from&&from.g.position);
 const a0=P.act,guard=!!(a0&&a0.n==='parry'&&src&&Math.abs(diff(angTo(P.g.position,src),P.g.rotation.y))<1.5);
 if(guard&&!noParry&&from&&(a0.age!==undefined?a0.age:P.t)<.38){
  P.inv=.45;P.st=Math.min(stats().st,P.st+35);P.act=null;freeze=.1;shake=.2;Sfx.parry();say('APARADO!',1);const a=P.g.position;sparks((a.x+src.x)/2,1.5,(a.z+src.z)/2,0xffe9a0,22);
  if(!ranged){from.stun=from.kind==='vigil'?.8:from.isBoss?1.5:2.2;from.act=null;from.seq=[]}
  if(has('espinho')&&!from.isBoss&&from.hp>0&&from.thornT<=0){from.thornT=10;from.thornRate=from.max/2/10}
  return false}
 if(petShield())return false;
 const real=d*(1-stats().def/100)*(guard?.6:1);P.hp-=real;P.inv=.5;
 if(guard){shake=.15;Sfx.block();sparks(P.g.position.x,1.4,P.g.position.z,0xd0d8e8,10);if(!P.free){P.st-=real*.6;P.stWait=.6}say('BLOQUEIO',.6);
  if(P.st<=0&&!P.free){P.st=0;P.act={n:'broken',d:.9};P.t=0;P.queue=null;holdBlock=false;say('GUARDA QUEBRADA!',1.2)}}
 else{hurtT=1;shake=.3;Sfx.hurt();sparks(P.g.position.x,1.3,P.g.position.z,0xa01818,8);if(P.act&&P.act.n!=='roll')P.act=null;P.queue=null}
 if(has('espinho')&&from&&from.hp>0){sparks(from.g.position.x,1.3*from.scale,from.g.position.z,0x50e060,10);damageFoe(from,from.isBoss?real/2:real,true)}
 if(P.hp<=0){P.hp=0;dead=3.5;holdBlock=false;say('VOCÊ PERECEU',3.5);Sfx.die();if(SV.xp){drop=SV.xp;SV.xp=0;grave.position.copy(P.g.position);grave.position.y=.7}save()}
 return true}
function strike(dmg,range,arc){for(const f of [...foes]){if(f.hp<=0)continue;
 if(dist(f,P)<range+.45*f.scale&&Math.abs(diff(angTo(P.g.position,f.g.position),P.g.rotation.y))<arc){
  let d=dmg;const st=stats();if(f.stun>0){d*=2.5;f.stun=0;say('CONTRA-ATAQUE',1);freeze=.12}else if(Math.random()<st.crit){d*=st.critD;say('CRÍTICO!',.7);freeze=.09;sparks(f.g.position.x,1.6*f.scale,f.g.position.z,0xffe060,14)}
  if(has('divina'))P.hp=Math.min(P.max,P.hp+d*.03);
  shake=Math.max(shake,.1);freeze=Math.max(freeze,.045);Sfx.hit();
  if(!f.isBoss&&f.scale<1.2){f.act=null;f.flinch=.28}
  damageFoe(f,d);if(f.hp>0)applyRune(f)}}}
function shoot(x,z,ang,dmg,from){const m=new THREE.Group();sword(m,.35,from?0xc8b8ff:0xe8eef8,.08);m.position.set(x,1.3,z);m.rotation.y=ang;return addShot({m,a:ang,dmg,from,t:1.4,spd:from?6.4:9.6,rad:.65})}
function addShot(s){S.add(s.m);shots.push(s);return s}
function updateShots(dt){shots=shots.filter(s=>{s.t-=dt;const p=s.m.position,me=P.g.position;let gone=s.t<=0;
 if(s.home){s.a+=Math.max(-s.home*dt,Math.min(s.home*dt,diff(Math.atan2(me.x-p.x,me.z-p.z),s.a)));s.m.rotation.y=s.a}
 for(let i=0;i<2&&!gone;i++){p.x+=Math.sin(s.a)*s.spd*dt/2;p.z+=Math.cos(s.a)*s.spd*dt/2;
  if(walls.some(w=>w.on&&p.x>w.x0&&p.x<w.x1&&p.z>w.z0&&p.z<w.z1))gone=true;
  else if(s.from){if(Math.hypot(p.x-me.x,p.z-me.z)<s.rad&&!(P.act&&P.act.n==='roll')){if(hurt(s.dmg,s.from,{x:p.x-Math.sin(s.a),z:p.z-Math.cos(s.a)})&&s.pull&&s.from.hp>0){const b=s.from.g.position,a=angTo(b,me);me.x=b.x+Math.sin(a)*2.8;me.z=b.z+Math.cos(a)*2.8}gone=true}}
  else{const f=foes.find(f=>f.hp>0&&Math.hypot(p.x-f.g.position.x,p.z-f.g.position.z)<.45+.4*f.scale);if(f){Sfx.hit();damageFoe(f,s.dmg);gone=true}}}
 if(gone)S.remove(s.m);return!gone})}

/* controles */
const keys={},joy={x:0,y:0,id:null};let camId=null,camSnap=true;
function moveVec(){let x=joy.x+(keys.KeyD?1:0)-(keys.KeyA?1:0),y=joy.y+(keys.KeyS?1:0)-(keys.KeyW?1:0);return{l:Math.min(1,Math.hypot(x,y)),a:Math.atan2(x*Math.cos(yaw)+y*Math.sin(yaw),-x*Math.sin(yaw)+y*Math.cos(yaw))}}
function aimDir(wide){const m=moveVec(),base=m.l>.15?m.a:P.g.rotation.y;if(lock)return angTo(P.g.position,lock.g.position);
 let best=null,bs=99;for(const f of foes){if(f.hp<=0)continue;const d=dist(f,P),a=Math.abs(diff(angTo(P.g.position,f.g.position),base));if(d<(wide?14:4.8)&&a<(m.l>.15?.9:wide?1.2:1.9)&&d+a*(wide?8:1.5)<bs){bs=d+a*(wide?8:1.5);best=f}}
 return best?angTo(P.g.position,best.g.position):base}
const MOVES={atk:{d:.48,hit:.45,cost:12,mul:1},hvy:{d:.9,hit:.6,cost:24,mul:2.3},roll:{d:.5,cost:18},parry:{d:.5,cost:6},broken:{d:.9},heal:{d:1,hit:.6,cost:0},throw:{d:.42,hit:.5,cost:6}};
function act(n){
 if(!started||dead||cine||panel)return;
 if(P.act){const M=MOVES[P.act.n],after=M.hit&&P.t>P.act.d*(M.hit+.05),cancel=P.act.n==='parry'?n==='roll'||(P.act.age||0)>.2:(n==='roll'||n==='parry')&&(after||P.t<P.act.d*.15&&P.act.n==='atk');
  if(!cancel){if(P.t>P.act.d*.25&&n!=='heal')P.queue=n;return}}
 const M=MOVES[n];if(n==='heal'){if(!count('pocao'))return say('Sem poções',1);Sfx.drink()}else if(P.st<=0&&!P.free)return;
 if(n==='throw'){if(!count('adaga'))return say('Sem adagas',1)}
 if(!P.free){P.st-=M.cost;P.stWait=.35}
 let step=0,d=M.d,style,fin=false;
 if(n==='atk'||n==='hvy'){const len=chainLen(n),same=P.lastN===n;step=same?P.combo%len:0;P.combo=same?P.combo+1:1;P.lastN=n;fin=len>1&&step===len-1;style=n==='atk'?[0,1,3,2][step]:[2,0,1][step];if(SV.pet==='pretao')d/=1.15}
 else{P.combo=0;P.lastN=null}
 P.act={n,d,combo:step,style,fin,age:0};P.t=0;P.queue=null;
 if(n==='atk'||n==='hvy'){P.aim=aimDir();Sfx.swing(n==='hvy'||fin);windTrail(P,n==='hvy'?0xffe0b0:0xdfeeff,n==='hvy'?1.1:0)}
 if(n==='throw'){P.aim=aimDir(true);P.g.rotation.y=P.aim}
 if(n==='parry')P.g.rotation.y=aimDir();
 if(n==='roll'){const m=moveVec();if(m.l>.1)P.g.rotation.y=m.a;P.inv=.4;Sfx.roll()}}
function toggleLock(){if(lock){lock=null;return}lock=foes.filter(f=>f.hp>0&&dist(f,P)<22&&zone(f.g.position.z)===zone(P.g.position.z)).sort((a,b)=>dist(a,P)-dist(b,P))[0]||null}

/* quem está por perto */
function context(){const nc=natalCtx();if(nc)return nc;const n=[[merchant,'COMERCIAR','shop'],[tamer,'ALIADOS','pets'],[master,'TREINAR','master']].map(([e,l,k])=>({d:dist(e,P),l,k})).sort((a,b)=>a.d-b.d)[0];
 if(n.d<3.8)return[n.l,()=>openPanel(n.k)];if(nearDoor())return['ABRIR PORTA',openDoor];return null}
const interact=()=>{const c=context();if(c)c[1]()};
/* bolsa e comerciante */
let tab='sword',sel=null,note='';
function openPanel(kind){if(!started||cine||dead)return;holdBlock=false;panel=kind;tab='sword';sel=null;note='';joy.x=joy.y=0;joy.id=null;$('panel').style.display='block';render()}
function closePanel(){if(panel==='choice')return;panel=null;$('panel').style.display='none';for(const k in keys)keys[k]=0;save()}
function statsHtml(){const s=stats(),eq=k=>SV.eq[k]?ITEMS[SV.eq[k]].name:'vazio';return`<div class="card">Vida ${Math.ceil(P.hp)}/${s.hp} · Dano ${s.dmg} · Resistência ${s.def}% · Velocidade ${Math.round(s.spd*100)}% · Fôlego ${s.st}<br>Crítico ${Math.round(s.crit*100)}% · Dano crítico ${Math.round(s.critD*100)}% · XP ${Math.round(s.xp*100)}% · Moedas ${Math.round(s.gold*100)}%<br>Efeito: ${[eq('rune'),eq('rune2')].filter(x=>x!=='vazio').join(' + ')||'nenhum'}<br>Equipado: ⚔ ${eq('sword')} · 🛡 ${eq('armor')} · 📿 ${eq('amulet')} · ◈ ${eq('rune')} · ◈ ${count('chave')?eq('rune2'):'4º espaço trancado'}</div>`}
function render(){if(panel==='choice')return;if(panel==='map'||panel==='pets'||panel==='master'){$('panel').innerHTML=panel==='map'?mapHtml():panel==='pets'?petHtml():masterHtml();return}const shop=panel==='shop';let h=`<button id="close" data-close="1">Fechar ✕</button><h2>${shop?'Comerciante':'Bolsa'}</h2><div>Moedas ${SV.coins} · Nível ${SV.lvl}${SV.lvl<MAXLV?' · XP '+SV.xp+'/'+need(SV.lvl):' (máximo)'} · Pontos ${SV.pts}</div>${statsHtml()}<div class="tabs">`+CATS.map(([k,n])=>`<button data-tab="${k}" class="${k===tab?'on':''}">${n}</button>`).join('')+(shop?'':`<button data-tab="attr" class="${tab==='attr'?'on':''}">Atributos${SV.pts?' ('+SV.pts+')':''}</button>`)+'</div>';
 if(note)h+=`<div style="color:#ffd070">${note}</div>`;
 if(tab==='attr'){for(const[k,n,dsc]of ATTRS)h+=`<div class="card row"><div><b>${n}</b> ${SV.at[k]}/15<br>${dsc}</div><button data-up="${k}">+1</button></div>`;h+='<div class="card"><button data-reset="1">Redistribuir pontos</button></div>'+titlesHtml()}
 else if(shop){for(const id in ITEMS){const it=ITEMS[id];if(it.cat!==tab||!it.price||id==='chave'&&mapId!==2)continue;const n=id==='adaga'?5:1,own=count(id),uniq=it.cat!=='item'||it.amulet||it.quest;
   h+=`<div class="card row"><div><b>${it.name}${n>1?' x5':''}</b><br>${info(it)} ${it.desc}${own&&!uniq?'<br>Você tem '+own:''}</div><button data-buy="${id}">${uniq&&own?'Comprado':it.price*n+' 🪙'}</button></div>`}}
 else{const max=CATS.find(c=>c[0]===tab)[2],ids=Object.keys(SV.inv[tab]);h+='<div class="grid">';
  for(let i=0;i<max;i++){const id=ids[i];h+=id?`<button class="slot ${sel===id?'sel':''} ${Object.values(SV.eq).includes(id)?'eq':''}" data-sel="${id}">${ITEMS[id].name}${tab==='item'&&!ITEMS[id].amulet?' x'+SV.inv[tab][id]:''}</button>`:'<button class="slot" style="opacity:.3">—</button>'}
  h+='</div>';if(sel&&count(sel)){const it=ITEMS[sel],on=Object.values(SV.eq).includes(sel),can=it.cat!=='item'||it.amulet,use=it.use==='hp'||it.use==='st';
   h+=`<div class="card"><b>${it.name}</b><br>${info(it)} ${it.desc}<br>${can?`<button data-eq="${sel}">${on?(it.cat==='sword'||it.cat==='armor'?'Equipado':'Remover'):'Equipar'}</button>`:use?`<button data-use="${sel}">Usar</button>`:''}</div>`}
  else h+='<div class="card">Toque em um item para ver os detalhes.</div>'}
 $('panel').innerHTML=h}
function panelClick(d){note='';
 if(d.close)return closePanel();if(d.go!==undefined)return travel(+d.go);if(d.restart!==undefined)return travel(+d.restart,true);if(d.vigil)return startVigil();if(d.pet)petClick(d.pet);if(d.learn)learn();if(d.title!==undefined)equipTitle(d.title);if(d.tab){tab=d.tab;sel=null}if(d.sel)sel=d.sel;
 if(d.buy){const it=ITEMS[d.buy];if(!((it.cat!=='item'||it.amulet||it.quest)&&count(d.buy))){note=buy(d.buy);if(!note){Sfx.buy();note='Comprado: '+it.name+'. Está na bolsa.';if(it.cat!=='item'||it.amulet){equip(d.buy);note='Comprado e equipado: '+it.name;dressHero()}}}}
 if(d.up&&SV.pts>0&&SV.at[d.up]<15){SV.at[d.up]++;SV.pts--;const old=P.max;P.max=stats().hp;P.hp+=P.max-old;Sfx.coin();save()}
 if(d.reset){for(const k in SV.at){SV.pts+=SV.at[k];SV.at[k]=0}P.max=stats().hp;P.hp=Math.min(P.hp,P.max);save()}
 if(d.eq){equip(d.eq);dressHero()}
 if(d.use){const it=ITEMS[d.use];takeItem(d.use);if(it.use==='hp'){P.hp=Math.min(P.max,P.hp+Math.max(70,P.max*.3))}else{P.free=8;P.st=stats().st}Sfx.drink()}
 render()}
$('panel').addEventListener('click',e=>{const b=e.target.closest('button');if(b)panelClick(b.dataset)});

const binds={KeyJ:'atk',KeyK:'hvy',KeyL:'parry',Space:'roll',KeyE:'heal',KeyF:'throw'};
addEventListener('keydown',e=>{keys[e.code]=1;if(e.repeat)return;if(cine){if(e.code==='Escape')skip();else if(e.code==='Space')nextShot();return}
 if(panel){if(e.code==='Escape'||e.code==='KeyI')closePanel();return}if(binds[e.code])act(binds[e.code]);if(e.code==='KeyQ')toggleLock();if(e.code==='KeyI')openPanel('bag');if(e.code==='KeyM')openPanel('map');if(e.code==='KeyR')interact();if(e.code==='KeyL')holdBlock=true});
addEventListener('keyup',e=>{keys[e.code]=0;if(e.code==='KeyL')holdBlock=false});
const press=(id,fn)=>$(id).addEventListener('pointerdown',e=>{e.preventDefault();fn()});
for(const id of['atk','hvy','roll','heal'])press(id,()=>act(id));
$('parry').addEventListener('pointerdown',e=>{e.preventDefault();blockId=e.pointerId;holdBlock=true;act('parry')});
addEventListener('contextmenu',e=>e.preventDefault());addEventListener('blur',()=>holdBlock=false);press('dagger',()=>act('throw'));press('lock',toggleLock);
press('run',()=>{running=!running;$('run').classList.toggle('on',running)});
$('bag').addEventListener('click',()=>openPanel('bag'));$('mapbtn').addEventListener('click',()=>openPanel('map'));$('ctx').addEventListener('click',interact);
$('cine').addEventListener('pointerdown',e=>{if(e.target.id==='skip')skip();else if(cine&&cine.t>.6)nextShot()});
R.domElement.addEventListener('pointerdown',e=>{if(e.clientX<innerWidth*.45&&joy.id===null){joy.id=e.pointerId;joy.ox=e.clientX;joy.oy=e.clientY;const j=$('joy').style;j.left=(e.clientX-55)+'px';j.top=(e.clientY-55)+'px';j.bottom='auto'}else camId={id:e.pointerId,x:e.clientX,y:e.clientY}});
addEventListener('pointermove',e=>{if(e.pointerId===joy.id){let x=(e.clientX-joy.ox)/42,y=(e.clientY-joy.oy)/42;const l=Math.max(1,Math.hypot(x,y));joy.x=x/l;joy.y=y/l;$('knob').style.transform=`translate(${joy.x*32}px,${joy.y*32}px)`}
 else if(camId&&e.pointerId===camId.id){yaw-=(e.clientX-camId.x)*.008;pitch=Math.max(.08,Math.min(1,pitch+(e.clientY-camId.y)*.004));camId.x=e.clientX;camId.y=e.clientY;camDrag=0}});
function up(e){if(e.pointerId===blockId){blockId=null;holdBlock=false}if(e.pointerId===joy.id){joy.id=null;joy.x=joy.y=0;$('knob').style.transform='';const j=$('joy').style;j.left='22px';j.top='auto';j.bottom='38px'}if(camId&&e.pointerId===camId.id)camId=null}
addEventListener('pointerup',up);addEventListener('pointercancel',up);
function begin(){$('start').style.display='none';started=true;Sfx.init()}
$('go').onclick=()=>{begin();SV=fresh();dressHero();loadMap(0)};
$('cont').onclick=()=>{const d=loadSave();if(!d)return;begin();SV=d;dressHero();loadMap(SV.map===3?2:SV.map)};
function testSetup(i){SV=fresh();const lv=[1,10,20,30,30][i];SV.lvl=lv;SV.coins=[2000,3000,5000,6000,6000][i];SV.combo=[0,1,2,3,3][i];const order=['forca','vida','resist','destreza','forca','vida','brutal','veloc'];for(let n=0;n<(lv-1)*2;n++)SV.at[order[n%8]]++;
 const gear=[[],['prata','sombra'],['rubra','ferroA'],['rubra','rei'],['rubra','rei']][i];for(const g of gear){addItem(g);equip(g)}if(i>=3){for(const r of['fogo','gelo','espinho'])addItem(r);addItem('chave');equip('gelo');equip('fogo');SV.bishop=true}}
[0,1,2,3].forEach(i=>$('m'+i).onclick=()=>{begin();testSetup(i);dressHero();loadMap(i)});
$('m4').onclick=()=>{begin();testSetup(4);SV.kingKills=3;SV.vigilSeen=true;dressHero();loadMap(0,false);startVigil()};
$('m5').onclick=()=>{begin();testSetup(4);SV.lvl=40;SV.coins=8000;dressHero();loadMap(4)};
if(loadSave())$('cont').style.display='block';

/* animação: a arma gira junto com o braço e o punho, sem sair da mão */
function animate(e,speed,dt){const a=e.act,h=e.arm,o=e.off,spear=e.weapon==='spear'||e.weapon==='staff',cl=e.weapon==='cleaver';
 if(speed>.3){const old=Math.floor(e.walk/Math.PI);e.walk+=dt*(3+speed*1.35);if(e===P&&Math.floor(e.walk/Math.PI)!==old&&!a)Sfx.step(speed>6.5)}
 const mv=Math.min(1,speed/4),sw=Math.sin(e.walk)*mv,run=speed>6.5,br=Math.sin(performance.now()/600+e.scale*3)*.02;
 e.body.rotation.set(run?.2:0,0,0);e.body.position.y=Math.abs(Math.cos(e.walk))*(run?.12:.05)*mv+br;
 e.legs.forEach((l,i)=>l.rotation.x=sw*(i?-1:1)*(run?1:.65));
 if(e.cloth){const t=performance.now()/1000,v=Math.min(1,speed/8.8);e.cape.rotation.x=.1+v*.32;
  e.cloth.forEach((s,i)=>{s.rotation.x=(i?v*.08:0)+Math.sin(t*(2+v*9)-i*.9)*(.025+v*.06)*(i*.5+.3);s.rotation.z=Math.sin(t*(1.6+v*5)-i*.7)*.018*i})}
 else if(e.cape)e.cape.rotation.x=.12+speed*.11+sw*.06;
 h.rotation.set(-.2+sw*.3*(run?2:1),0,0);h.wr.rotation.set(spear?-.7-h.rotation.x-.2:cl?.7:.45,0,0);o.rotation.set(-.25-sw*.3,.15,0);o.wr.rotation.set(.25,0,0);
 if(e.weapon==='vigil'&&!a){h.rotation.set(-.15,-.1,0);h.wr.rotation.x=.82}
 if(!a)return;const k=Math.min(1,e.t/a.d);
 if(a.n==='roll'){e.body.rotation.x=k*Math.PI*2;e.body.position.y=Math.sin(k*Math.PI)*.9;e.legs.forEach(l=>l.rotation.x=-1.3)}
 else if(a.n==='broken'){e.body.rotation.x=-.35;h.rotation.set(.6,-.9,0);o.rotation.set(.5,.9,0)}
 else if(a.n==='heal'){o.rotation.set(-2.1*Math.min(1,k*3),-.5,0);e.body.rotation.x=-.15}
 else if(a.n==='parry'){const q=Math.min(1,k/.2)*(k>.7?(1-k)/.3:1);o.rotation.set(-1.5*q,-.75*q,0);o.wr.rotation.x=1.45*q;e.body.rotation.y=.35*q}
 else if(a.n==='charge'){const go=k>a.w?1:k/a.w;e.body.rotation.x=.45*go;h.rotation.x=-.9*go;if(k>a.w)e.legs.forEach((l,i)=>l.rotation.x=Math.sin(e.t*22+i*3.14))}
 else{const w=a.w!==undefined?a.w:(a.n==='hvy'?.55:a.n==='throw'?.4:.36),pre=Math.min(1,k/w),s=Math.max(0,Math.min(1,(k-w)/.16)),back=Math.max(0,(k-.75)/.25),kind=a.style!==undefined?a.style:(a.n==='hvy'||a.n==='throw'?2:a.combo);
  if(kind===3){const x=(-.2+.85*pre-2.15*s)*(1-back)-.2*back;h.rotation.set(x,0,0);h.wr.rotation.x=-x;e.body.rotation.y=(.45*pre-.55*s)*(1-back);e.body.rotation.x=.18*s*(1-back)}
  else if(kind===2){h.rotation.x=-.2-2.8*pre+2.5*s;h.wr.rotation.x=.3+1.1*s;e.body.rotation.x=-.2*pre+.55*s*(1-back)}
  else{const dir=kind===1?-1:1;h.rotation.set(-1.4*pre,(-1.7*pre+3.1*s)*dir*(1-back),0);h.wr.rotation.x=1.4*pre;e.body.rotation.y=(-.55*pre+1*s)*dir*(1-back)}
  e.legs[0].rotation.x=.3*pre-.7*s*(1-back);e.legs[1].rotation.x=-.2*pre+.4*s*(1-back)}}
/* o escudo acompanha o antebraço e continua em pé */
function pose(e,speed,dt){animate(e,speed,dt);if(e.dual&&e.act){e.off.rotation.set(e.arm.rotation.x,-e.arm.rotation.y,0);e.off.wr.rotation.copy(e.arm.wr.rotation)}else if(e.weapon==='cleaver')e.off.wr.rotation.x=.7;
 if(e.fx&&e.fx.halo)e.fx.halo.rotation.z+=dt*.8;if(e.fx&&e.fx.wings)e.fx.wings.forEach((w,i)=>w.rotation.y=Math.sin(performance.now()/450)*.18*(i%2?-1:1));
 if(e.shieldArm)e.shieldArm.rotation.x=-e.off.rotation.x}
function collide(e){const p=e.g.position,r=.42*e.scale;
 if(mapId===3){const dx=p.x,dz=p.z+108,d=Math.hypot(dx,dz),m=19.2-r;if(d>m){p.x=dx/d*m;p.z=-108+dz/d*m}}
 p.x=Math.max(-19.6,Math.min(19.6,p.x));p.z=Math.max(-125,Math.min(29.5,p.z));
 for(const w of walls){if(!w.on)continue;const x0=w.x0-r,x1=w.x1+r,z0=w.z0-r,z1=w.z1+r;if(p.x>x0&&p.x<x1&&p.z>z0&&p.z<z1){const m=Math.min(p.x-x0,x1-p.x,p.z-z0,z1-p.z);if(m===p.x-x0)p.x=x0;else if(m===x1-p.x)p.x=x1;else if(m===p.z-z0)p.z=z0;else p.z=z1}}
 for(const[x,z,pr]of circles){const dx=p.x-x,dz=p.z-z,d=Math.hypot(dx,dz),m=pr+r;if(d<m&&d>0){p.x=x+dx/d*m;p.z=z+dz/d*m}}}

function updatePlayer(dt){const p=P.g.position,m=moveVec(),st=stats();P.inv-=dt;P.stWait-=dt;if(P.free>0){P.free=Math.max(0,P.free-dt);P.st=st.st}
 let tx=0,tz=0,face=null;
 if(P.act){const a=P.act,prev=P.t;P.t+=dt;const M=MOVES[a.n];
  if(a.n==='roll'){const v=12*(1-P.t/a.d*.55);P.vx=Math.sin(P.g.rotation.y)*v;P.vz=Math.cos(P.g.rotation.y)*v;tx=P.vx;tz=P.vz}
  if(a.n==='atk'||a.n==='hvy'){const k=P.t/a.d;
   if(k<M.hit){if(m.l>.2&&!lock&&k<.3)P.aim=aimDir();turn(P,P.aim,20*dt)}
   if(k>.2&&k<M.hit+.1&&!foes.some(f=>f.hp>0&&dist(f,P)<1.2+.5*f.scale)){const v=a.n==='hvy'?4.5:3.4;tx=Math.sin(P.g.rotation.y)*v;tz=Math.cos(P.g.rotation.y)*v}}
  if((a.n==='heal'||a.n==='parry')&&m.l>.1){tx=Math.sin(m.a)*2;tz=Math.cos(m.a)*2}
  if(M.hit&&prev<a.d*M.hit&&P.t>=a.d*M.hit){
   if(a.n==='heal'){takeItem('pocao');P.hp=Math.min(P.max,P.hp+Math.max(70,P.max*.3));sparks(p.x,1.2,p.z,0x7dffa0,18);save()}
   else if(a.n==='throw'){takeItem('adaga');Sfx.throwIt();shoot(p.x,p.z,P.aim,20+SV.lvl*2+SV.at.forca*2,null)}
   else{const heavy=a.n==='hvy'||a.fin;trail(P,rune()?ITEMS[rune()].color:heavy?0xffd9a0:0xcfe4ff,1.7+ITEMS[SV.eq.sword].len*.7,a.style===1);strike(st.dmg*M.mul*(a.n==='atk'?[1,1.1,1.25,1.6]:[1,1.2,1.45])[a.combo||0],1.5+ITEMS[SV.eq.sword].len*.75,heavy?1.15:1.5)}}
  if(a.n==='parry'){a.age=(a.age||0)+dt;if(holdBlock&&P.t>a.d*.5)P.t=a.d*.5;turn(P,aimDir(),14*dt);
   if(P.queue&&P.queue!=='parry'&&a.age>.2){const q=P.queue;P.act=null;P.queue=null;act(q)}}
  const done=P.t>=a.d||M.hit&&P.t>a.d*(M.hit+.3)&&(P.queue||m.l>.5);
  if(done&&P.act===a){const q=P.queue;P.act=null;P.queue=null;if(q)act(q);else if(P.t>=a.d){P.combo=0;P.lastN=null}}}
 else{if(holdBlock&&P.st>5){P.act={n:'parry',d:.5,age:1};P.t=.2}
  const fight=foes.some(f=>f.awake&&f.hp>0),run=(running||keys.ShiftLeft||keys.ShiftRight)&&m.l>.5&&P.st>1;
  if(run&&fight&&!P.free){P.st-=9*dt;P.stWait=.2}
  if(m.l>.1){const v=(run?8.8:5.2)*st.spd*m.l;tx=Math.sin(m.a)*v;tz=Math.cos(m.a)*v;face=lock&&!run?angTo(p,lock.g.position):m.a;
   if(!lock&&camDrag>1.2)yaw+=Math.sin(m.a+Math.PI-yaw)*.7*dt*m.l}
  else if(lock)face=angTo(p,lock.g.position)}
 if(P.stWait<=0)P.st=Math.min(st.st,P.st+(P.act&&P.act.n==='parry'?20:48)*dt);
 if(face!==null)turn(P,face,16*dt);
 const k=Math.min(1,16*dt);P.vx+=(tx-P.vx)*k;P.vz+=(tz-P.vz)*k;p.x+=P.vx*dt;p.z+=P.vz*dt;
 collide(P);
 if(!(P.act&&P.act.n==='roll')){for(const f of foes){if(f.hp<=0)continue;const d=dist(f,P),min=.45+.4*f.scale;if(d<min&&d>0){p.x+=(p.x-f.g.position.x)/d*(min-d);p.z+=(p.z-f.g.position.z)/d*(min-d)}}
  for(const n of[npc,merchant,master,tamer]){const q=n.g.position,dx=p.x-q.x,dz=p.z-q.z,d=Math.hypot(dx,dz);if(d<.95&&d>0){p.x=q.x+dx/d*.95;p.z=q.z+dz/d*.95}}collide(P)}
 pose(P,P.act?0:Math.hypot(P.vx,P.vz),dt)}

function startAtk(f,n,d,w,style){f.t=0;f.act={n,d,w:Math.min(w,.86),style}}/* o dano precisa cair antes do fim do golpe */
function ringAt(f,r,d){const q=f.g.position;f.ring=mesh(new THREE.CircleGeometry(r,36),new THREE.MeshBasicMaterial({color:0xff3820,transparent:true,opacity:.15,depthWrite:false}),q.x,.09,q.z,S);f.ring.rotation.x=-Math.PI/2;startAtk(f,'slam',d,.68,2);f.act.r=r;Sfx.roar()}
function chooseAttack(f,d){const q=f.g.position,p=P.g.position,w=f.wind-.08+Math.random()*.14,roll=Math.random(),two=f.phase===2;
 if(f.boss&&special(f,d))return;
 if(f.kind==='vigil'){if(d<=f.reach+1.5)vigilCombo(f);return}
 if(f.group==='mini'){if(roll<.16&&d<5){ringAt(f,4.5,1.7);return}if(f.hp<f.max*.5&&roll<.34){SP.wave(f);return}if(d<=f.reach+.5){f.n=1+Math.floor(Math.random()*2);startAtk(f,'atk',f.len,w,Math.floor(Math.random()*3))}return}
 if(f.kind==='thrower')return startAtk(f,d<2.6?'atk':'shoot',f.len,w,d<2.6?1:2);
 if(f.boss){
  if(f.kind==='king'&&roll<(two?.18:.15))return ringAt(f,6.5,1.9);
  if(f.kind==='butcher'&&!f.invT){if(d>6||roll<.15){Sfx.roar();return startAtk(f,'charge',1.9,.45)}if(roll<.3)return ringAt(f,5,1.6)}
  if(f.kind==='pontiff'||f.kind==='god'){if(roll<.28||d>8)return startAtk(f,'fan',1.3,.6,2);if(roll<.42)return ringAt(f,6,1.8);
   if(roll<(two?.65:.52)){sparks(q.x,2,q.z,0xfff0a0,30);const a=P.g.rotation.y+Math.PI;q.x=p.x+Math.sin(a)*3.4;q.z=p.z+Math.cos(a)*3.4;collide(f);sparks(q.x,2,q.z,0xfff0a0,30);Sfx.ice();f.g.rotation.y=angTo(q,p);return startAtk(f,'atk',1.3,.66,3)}}}
 if(d>f.reach+.6)return;
 f.n=f.boss?Math.floor(Math.random()*(two?4:2)):0;startAtk(f,'atk',f.len,w,f.weapon==='spear'||f.weapon==='staff'?3:f.weapon==='axe'?2:Math.floor(Math.random()*3))}
/* inimigo sob a ilusão do Itashi: ataca o vizinho ou a si mesmo */
function confused(f,dt){f.conf-=dt;f.confCd-=dt;f.act=null;if(f.ring){S.remove(f.ring);f.ring=null}if(Math.random()<dt*12)ember(f,0xc02050,1.5);
 let t=null,bd=12;for(const o of foes){if(o===f||o.hp<=0||o.boss)continue;const d=dist(o,f);if(d<bd){bd=d;t=o}}let speed=0;
 const q=f.g.position;if(t){turn(f,angTo(q,t.g.position),8*dt);if(bd>f.reach*.8&&f.kind!=='thrower'){speed=f.spd;q.x+=Math.sin(f.g.rotation.y)*speed*dt;q.z+=Math.cos(f.g.rotation.y)*speed*dt}}
 if(f.confCd<=0&&(!t||bd<f.reach+.5||f.kind==='thrower')){f.confCd=1.2;f.swing=.4;Sfx.swing(false);trail(f,0xc02050,f.reach);damageFoe(t||f,f.dmg*1.5)}
 if(f.hp<=0)return;collide(f);pose(f,speed,dt);if(f.swing>0){f.swing-=dt;f.arm.rotation.set(-1.2,t?0:1.4,0);f.body.rotation.y=Math.sin(f.swing*8)*.6}}
function updateFoe(f,dt){
 if(f.hp<=0){f.body.rotation.x+=(-1.55-f.body.rotation.x)*Math.min(1,6*dt);f.body.position.y=.25;return}
 status(f,dt);if(f.hp<=0||cine)return;if(f.boss&&bossTick(f,dt))return;
 if(f.conf>0){confused(f,dt);return}
 const d=dist(f,P),q=f.g.position,p=P.g.position,slow=f.iceT>0?.5:1;let speed=0;
 const sees=zone(q.z)===zone(p.z);
 if(f.boss){if(!f.awake&&zone(p.z)===4&&p.z<-93){if(!Q.seen){Q.seen=true;bossIntro(f)}else{f.awake=true;setGate('boss',false);Sfx.roar()}return}}
 else if(!f.awake&&sees&&d<(f.group==='mini'?9.5:f.group==='alley'?9:8)){f.awake=true;if(f.group==='mini')say('"Ninguém chega ao fundo!"')}
 if(f.stun>0){f.stun-=dt;f.act=null;f.seq=[];q.y=0;if(f.ring){S.remove(f.ring);f.ring=null}pose(f,0,dt);f.body.rotation.x=-.3;f.arm.rotation.set(.5,-.8,0);return}
 if(f.flinch>0){f.flinch-=dt;pose(f,0,dt);f.body.rotation.x=-.3;return}
  const fast=(f.invT>0?1.55:f.phase>1?(f.kind==='vigil'?1+.08*f.phase:1.25):1)*slow;f.fast=fast;
 if(f.act){const a=f.act,prev=f.t;f.t+=dt*fast;const hit=a.d*(a.w+.1),melee=a.n==='atk';
  if(f.t<a.d*a.w*.8)turn(f,angTo(q,p),6*dt*slow);
  if(prev<a.d*a.w*.72&&f.t>=a.d*a.w*.72&&a.n!=='slam')sparks(q.x+Math.sin(f.g.rotation.y)*.5,2.2*f.scale,q.z+Math.cos(f.g.rotation.y)*.5,0xffffff,4);
  if(melee&&f.t>a.d*a.w&&f.t<hit&&d>1.8){q.x+=Math.sin(f.g.rotation.y)*5*dt*slow;q.z+=Math.cos(f.g.rotation.y)*5*dt*slow}
  if(a.n==='charge'&&f.t>a.d*a.w&&f.t<a.d*.85){q.x+=Math.sin(f.g.rotation.y)*11*dt*fast;q.z+=Math.cos(f.g.rotation.y)*11*dt*fast;if(!a.done&&dist(f,P)<2.4&&hurt(34,f,null,true))a.done=true}
  specialMove(f,a,dt,fast);
  if(prev<hit&&f.t>=hit){
   if(a.n==='cast')a.fire(f);
   else    if(a.n==='slam'){Sfx.slam();shake=.6;sparks(q.x,.3,q.z,0xff6030,40);S.remove(f.ring);f.ring=null;if(dist(f,P)<a.r)hurt(f.dmg*1.15,f,null,true)}
   else if(a.n==='shoot'){Sfx.throwIt();shoot(q.x,q.z,angTo(q,p),f.dmg,f)}
   else if(a.n==='fan'){Sfx.throwIt();for(let i=-2;i<=2;i++)shoot(q.x,q.z,angTo(q,p)+i*.24,16,f)}
   else if(melee){Sfx.swing(f.scale>1.2);trail(f,0xff7a5a,f.reach+.2,a.style===1);if(dist(f,P)<f.reach+.5&&Math.abs(diff(angTo(q,p),f.g.rotation.y))<(a.style===3?.55:1.2))hurt(f.dmg,f)}}
  if(f.ring)f.ring.material.opacity=.12+f.t/a.d*.7;
  if(f.act===a&&f.t>=a.d){f.act=null;if(f.seq.length){if(d<f.reach+5)vigilStep(f);else{f.seq=[];f.cd=.4}}else if((f.boss||f.group==='mini')&&f.n>0&&d<f.reach+1){f.n--;startAtk(f,'atk',f.len*.85,f.wind-.1,f.weapon==='spear'||f.weapon==='staff'?3:f.n%3)}else f.cd=(f.kind==='vigil'?.3:f.boss?.5:1)*(.6+Math.random())}}
 else if(f.awake){if(!sees&&!f.boss){f.awake=false;return}f.cd-=dt*fast;turn(f,angTo(q,p),7*dt*slow);
  const ranged=f.kind==='thrower';
  if(ranged?d>8:d>f.reach-.4){speed=f.spd*fast;q.x+=Math.sin(f.g.rotation.y)*speed*dt;q.z+=Math.cos(f.g.rotation.y)*speed*dt}
  else if(ranged&&d<5){speed=f.spd*fast*.8;q.x-=Math.sin(f.g.rotation.y)*speed*dt;q.z-=Math.cos(f.g.rotation.y)*speed*dt}
  /* só dois atacam corpo a corpo ao mesmo tempo */
  if(f.cd<=0&&(ranged||f.boss||foes.filter(o=>o!==f&&o.hp>0&&o.act&&o.act.n==='atk').length<2))chooseAttack(f,d)}
 collide(f);
 for(const o of foes){if(o===f||o.hp<=0)continue;const s=dist(o,f);if(s<1.5&&s>0){q.x+=(q.x-o.g.position.x)/s*dt*2;q.z+=(q.z-o.g.position.z)/s*dt*2}}
 pose(f,speed,dt)}

function objective(){const alive=g=>foes.filter(f=>f.group===g&&f.hp>0),at=f=>f?[f.g.position.x,f.g.position.z]:null;
 if(Q.vigil)return['Enfrente o Rei da Quarta Vigília.',null];
 if(Q.boss)return mapId===2&&!SV.god?(SV.lvl<30?['Alcance o nível 30 para abrir a porta antiga.',null]:[count('chave')?'Abra a porta antiga perto do comerciante.':'Compre a Chave da Corrupção no comerciante.',count('chave')?[18,-53]:[SHOP.x,SHOP.z]]):['Área livre.',null];
 if(!Q.talked&&!Q.key)return['Fale com Isolde, junto à brasa.',[npc.g.position.x,npc.g.position.z]];
 if(!Q.key){const l=alive('front');return[`Derrote os guardas do pátio (${5-l.length}/5).`,at(l.sort((a,b)=>dist(a,P)-dist(b,P))[0])]}
 const z=P.g.position.z;
 if(z>-44)return['Atravesse o beco.',[0,-47]];
 if(!Q.arena&&z>-62)return['Visite o comércio e siga adiante.',[0,-66]];
 if(!Q.arena){const n=alive('arena').length;return n?[`Vença os duelos (${6-n}/6).`,null]:['Derrote o mini chefe.',at(alive('mini')[0])]}
 const b=alive('boss')[0];return['Enfrente o chefe.',b&&!b.awake?[0,-96]:null]}

function update(dt){
 msgT-=dt;if(msgT<=0)$('msg').textContent='';camDrag+=dt;
 if(keys.ArrowLeft){yaw+=2.4*dt;camDrag=0}if(keys.ArrowRight){yaw-=2.4*dt;camDrag=0}
 if(dead){dead-=dt;P.body.rotation.x+=(-1.5-P.body.rotation.x)*Math.min(1,5*dt);P.body.position.y=.2;if(dead<=0){dead=0;if(Q.vigil){Q.vigil=false;Q.seen=false}rest()}return}
 updatePlayer(dt);if(cine)return;for(const f of foes){updateFoe(f,dt);if(cine||dead)return}
 updateShots(dt);updateHazards(dt);updateCoins(dt);if(cine||dead)return;updatePet(dt);runeAura(dt);natalTick(dt);if(cine||dead)return;
 const p=P.g.position;
 if(lock&&(lock.hp<=0||dist(lock,P)>26))lock=null;
 const nb=dist(npc,P);if(nb>5)talkArmed=true;
 if(!Q.talked&&!Q.key&&talkArmed&&nb<2.6){talkArmed=false;talk()}else turn(npc,angTo(npc.g.position,p),3*dt);
 turn(merchant,angTo(merchant.g.position,p),3*dt);turn(tamer,angTo(tamer.g.position,p),3*dt);turn(master,angTo(master.g.position,p),3*dt);
 if(mapId<3&&!SV.met[mapId]&&dist(master,P)<3.6&&!foes.some(f=>f.awake&&f.hp>0)){meetMaster();return}
 const near=mapId===3?-1:BF.findIndex(b=>Math.hypot(p.x-b.x,p.z-b.z)<1.9);
 if(near>=0&&atBF!==near&&!foes.some(f=>f.awake&&f.hp>0)){atBF=near;Q.bf=near;let s='Descanso na brasa. Ponto de retorno salvo.';
  P.max=stats().hp;P.hp=P.max;refill();say(s,3);Sfx.bell();spawn();save()}
 else if(near<0)atBF=-1;
 if(drop&&Math.hypot(p.x-grave.position.x,p.z-grave.position.z)<1.3){gainXP(drop/stats().xp);drop=0;grave.position.y=-9;say('XP recuperado',1.5)}
 const boss=foes.find(f=>f.isBoss&&f.awake&&f.hp>0&&zone(f.g.position.z)===zone(p.z));
 $('boss').style.display=boss?'block':'none';if(boss){$('bname').textContent=boss.name;$('bhp').style.width=boss.hp/boss.max*100+'%';$('rage').style.display=boss.invT>0?'block':'none';if(boss.invT>0){$('rtxt').textContent='FÚRIA · INVULNERÁVEL '+Math.ceil(boss.invT)+'s';$('rbar').style.width=boss.invT/15*100+'%'}if(boss.boss){beat-=dt;if(beat<=0){beat=boss.phase===2?.42:.65;Sfx.drum(true)}}}}

function camera(dt){const p=P.g.position;
 if(lock)yaw+=diff(angTo(lock.g.position,p),yaw)*Math.min(1,7*dt);
 const big=foes.some(f=>(f.kind==='vigil'||f.kind==='mineboss')&&f.awake&&f.hp>0),D=big?9.5:6.4,dx=Math.sin(yaw)*Math.cos(pitch),dy=Math.sin(pitch),dz=Math.cos(yaw)*Math.cos(pitch);let d=D;
 for(let s=.6;s<=D;s+=.3){const x=p.x+dx*s,y=1.7+dy*s,z=p.z+dz*s;if(walls.some(w=>w.on&&y<w.h&&x>w.x0-.3&&x<w.x1+.3&&z>w.z0-.3&&z<w.z1+.3)){d=Math.max(1.3,s-.3);break}}
 const t=new THREE.Vector3(p.x+dx*d,1.7+dy*d+(D-d)*.55,p.z+dz*d);if(camSnap){C.position.copy(t);camSnap=false}else C.position.lerp(t,1-Math.exp(-18*dt));
 if(shake>0){C.position.x+=(Math.random()-.5)*shake*.4;C.position.y+=(Math.random()-.5)*shake*.4}
 for(const f of foes)f.g.visible=Math.hypot(f.g.position.x-C.position.x,f.g.position.z-C.position.z)>1.1*f.scale;
 if(lock)C.lookAt((p.x+lock.g.position.x)/2,big?3:1.5,(p.z+lock.g.position.z)/2);else C.lookAt(p.x,big?3:1.8,p.z)}
function hud(){const st=stats();$('hp').style.width=P.hp/P.max*100+'%';$('st').style.width=Math.max(0,P.st)/st.st*100+'%';
 $('info').textContent=`🪙 ${SV.coins} · Nível ${SV.lvl}${SV.lvl<MAXLV?' · XP '+SV.xp+'/'+need(SV.lvl):' MÁX'}${SV.pts?' · ▲'+SV.pts+' pontos':''}`;$('xpb').style.width=(SV.lvl<MAXLV?SV.xp/need(SV.lvl)*100:100)+'%';
 $('heal').textContent='POÇÃO '+count('pocao');$('dagger').textContent='ADAGA '+count('adaga');
 const c=context();$('ctx').style.display=!panel&&!dead&&!cine&&c?'block':'none';if(c)$('ctx').textContent=c[0];
 const[o,t]=objective();$('obj').textContent='◆ '+o;beacon.visible=!!t&&!cine&&Math.hypot(t[0]-P.g.position.x,t[1]-P.g.position.z)>4;if(t)beacon.position.set(t[0],15,t[1])}
function bars(){for(const f of foes){const show=f.hp>0&&f.hp<f.max&&!f.isBoss&&!cine;f.bar.visible=show;if(show){f.bar.position.set(f.g.position.x,2.45*f.scale,f.g.position.z);f.bar.quaternion.copy(C.quaternion);const r=f.hp/f.max;f.fill.scale.x=r;f.fill.position.x=(r-1)/2}}}
let last=0;
function loop(ms){const time=ms/1000,dt=Math.max(0,Math.min(.05,time-last));last=time;
 if(started){shake=Math.max(0,shake-dt);hurtT=Math.max(0,hurtT-dt*2);$('hurt').style.opacity=hurtT;
  if(!panel){flames.forEach((f,i)=>f.scale.y=1+Math.sin(time*12+i)*.18);grave.rotation.y+=dt*2;updateFx(dt);gatesUpdate(dt);floating.forEach((g,i)=>g.position.y+=Math.sin(time*.5+i)*dt*.25);
   if(cine){foes.forEach(f=>f.g.visible=true);for(const e of[P,npc,merchant,master,tamer,...foes])if(e.hp===undefined||e.hp>0){e.act=null;pose(e,0,dt)}cineUpdate(dt)}
   else{if(freeze>0)freeze-=dt;else update(dt);if(!cine)camera(dt)}}
  updateWarn();hud();bars()}
 else{C.position.set(Math.sin(time*.1)*20,14,20);C.lookAt(0,3,-30)}
 R.render(S,C);requestAnimationFrame(loop)}
npc=human(LOOK.isolde);merchant=human(LOOK.merchant);master=human(LOOK.master);tamer=human(LOOK.tamer);master.g.position.set(MASTER.x,0,MASTER.z);tamer.g.position.set(TAMER.x,0,TAMER.z);dressHero();buildMap(0);npc.g.position.set(1.6,0,13.5);merchant.g.position.set(SHOP.x,0,SHOP.z);rest();
requestAnimationFrame(loop);
