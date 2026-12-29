'use strict';
/* Catálogo, inventário e telas */
const ITEMS={
 ferro:{cat:'sword',name:'Espada de Ferro',price:0,dmg:22,blade:0xd5dae6,len:1.15,desc:'Simples e confiável.'},
 prata:{cat:'sword',name:'Lâmina de Prata',price:160,dmg:28,spd:.05,blade:0xf4f8ff,len:1.2,desc:'Leve e afiada.'},
 carrasco:{cat:'sword',name:'Montante do Carrasco',price:320,dmg:42,spd:-.07,blade:0x8a8f99,len:1.7,w:.17,desc:'Pesada. Muito dano, menos agilidade.'},
 aurora:{cat:'sword',name:'Alvorada',price:600,dmg:48,spd:.04,hp:15,blade:0xffd978,len:1.4,desc:'Forjada para o fim da noite.'},
 couro:{cat:'armor',name:'Armadura do Desperto',price:0,def:5,armor:0x7d8494,trim:0xb08d45,desc:'O que restou de você.'},
 sombra:{cat:'armor',name:'Traje da Sombra',price:180,def:8,spd:.12,st:20,armor:0x2b2e38,trim:0x5a6a8a,desc:'Rápido, com mais fôlego.'},
 ferroA:{cat:'armor',name:'Armadura de Cavaleiro',price:300,def:20,hp:30,spd:-.04,armor:0xa8b0c0,trim:0x8a2a30,desc:'Resistente e um pouco pesada.'},
 rei:{cat:'armor',name:'Placas da Coroa',price:650,def:28,hp:55,st:10,armor:0x3a2f48,trim:0xe0b64a,desc:'A melhor proteção do reino.'},
 rubra:{cat:'sword',name:'Lâmina Rubra',dmg:46,len:1.7,w:.15,blade:0xc02838,critD:.25,desc:'Recompensa do Cavaleiro Caído.'},
 cutelo:{cat:'sword',kind:'hcleaver',name:'Cutelo do Açougueiro',dmg:58,spd:-.05,len:1.3,w:.24,blade:0x9aa0aa,crit:.08,desc:'Recompensa do Açougueiro.'},
 vigilia:{cat:'sword',name:'Lâmina da Quarta Vigília',dmg:74,len:1.55,w:.15,blade:0x2a2430,crit:.1,critD:.3,desc:'Recompensa do Rei da Quarta Vigília.'},
 cristal:{cat:'sword',name:'Cristal do Abismo',dmg:70,len:1.5,w:.16,blade:0xa060ff,critD:.2,desc:'Recompensa do Golem do Abismo. Lâmina de cristal roxo.'},
 natalSword:{cat:'sword',kind:'natal',name:'Espada de Natal',dmg:95,len:1.6,w:.16,blade:0xe8f4ff,crit:.05,critD:.3,desc:'A mais poderosa do reino. Recompensa do Papai Noel.'},
 natalArmor:{cat:'armor',name:'Armadura de Natal',def:40,hp:120,armor:0xb81c28,trim:0xffffff,desc:'Vermelha e branca. Recompensa do Papai Noel.'},
 veu:{cat:'item',amulet:true,name:'Véu do Bispo',crit:.12,xp:.2,hp:30,desc:'Recompensa do Bispo Corrupto.'},
 sabio:{cat:'item',amulet:true,name:'Colar do Sábio',price:220,xp:.2,desc:'Colar: +20% de XP.'},
 mercador:{cat:'item',amulet:true,name:'Colar do Mercador',price:220,gold:.25,desc:'Colar: +25% de moedas.'},
 falcao:{cat:'item',amulet:true,name:'Colar do Falcão',price:260,crit:.1,critD:.2,desc:'Colar: acerto crítico.'},
 chave:{cat:'item',name:'Chave da Corrupção',price:1200,quest:true,desc:'Item de missão, nunca é consumido. Libera o 4º espaço especial e abre a porta antiga da igreja.'},
 divina:{cat:'rune',name:'Runa Divina',color:0xf0d080,crit:.1,desc:'Recompensa do Deus Corrompido. Cada golpe recupera 3% do dano causado.'},
 pocao:{cat:'item',name:'Poção de Vida',price:40,use:'hp',desc:'Cura 70 de vida.'},
 tonico:{cat:'item',name:'Tônico de Fôlego',price:35,use:'st',desc:'Fôlego sem gasto por 8 s.'},
 adaga:{cat:'item',name:'Adaga de Arremesso',price:8,use:'throw',desc:'Arremesse pelo botão ADAGA.'},
 lobo:{cat:'item',name:'Colar do Lobo',price:140,amulet:true,spd:.13,desc:'Colar: mais velocidade.'},
 urso:{cat:'item',name:'Colar do Urso',price:170,amulet:true,def:12,hp:15,desc:'Colar: mais resistência.'},
 rubi:{cat:'item',name:'Colar de Rubi',price:190,amulet:true,hp:45,desc:'Colar: mais vida.'},
 fogo:{cat:'rune',name:'Runa de Fogo',price:250,color:0xff6a20,desc:'Cada golpe arranca 1/4 da vida máxima e deixa o alvo em chamas por 5 s. Em chefes: queima até 1/5 da vida ao longo de 8 s, uma vez por luta.'},
 espinho:{cat:'rune',name:'Runa de Espinhos',price:220,color:0x55d060,desc:'Devolve o dano a quem te atacar. Aparar drena até metade da vida em 10 s. Em chefes: só devolve metade do dano; aparar não drena.'},
 gelo:{cat:'rune',name:'Runa de Gelo',price:220,color:0x70d8ff,desc:'Golpes deixam o inimigo lento ao andar e atacar por 5 s. Funciona em chefes.'}};
const TITLES={king:{name:'Caçador de Reis',desc:'+5 de dano.',bonus:{dmg:5}},butcher:{name:'Mestre do Gancho',desc:'+5% de resistência.',bonus:{def:5}},pontiff:{name:'Algoz da Falsa Luz',desc:'+5% de chance crítica.',bonus:{crit:.05}},god:{name:'Herdeiro do Deus Caído',desc:'+15% de XP.',bonus:{xp:.15}},vigil:{name:'Vigia da Quarta Vigília',desc:'+60 de vida.',bonus:{hp:60}},mineboss:{name:'Senhor do Abismo',desc:'+8% de velocidade.',bonus:{spd:.08}},santa:{name:'Destruidor do Natal',desc:'+20% de moedas.',bonus:{gold:.2}}};
const CATS=[['sword','Espadas',10],['armor','Armaduras',10],['item','Itens',10],['rune','Especiais',4]];
const ATTRS=[['forca','Força','+3 de dano'],['resist','Resistência','+1,5% de defesa, +4 de fôlego'],['veloc','Velocidade','+1,5% de movimento'],['vida','Vida','+14 de HP'],['destreza','Destreza','+2% de chance crítica'],['brutal','Brutalidade','+7% de dano crítico'],['sorte','Sorte','+3% de XP e moedas']];
const MAXLV=50,need=l=>l<10?105+30*(l-1):l<20?210+20*(l-10):400+40*(l-20);
const fresh=()=>({inv:{sword:{ferro:1},armor:{couro:1},item:{pocao:3,adaga:5},rune:{}},eq:{sword:'ferro',armor:'couro',amulet:null,rune:null,rune2:null},coins:150,xp:0,lvl:1,pts:0,at:{forca:0,resist:0,veloc:0,vida:0,destreza:0,brutal:0,sorte:0},map:0,unlocked:0,bishop:false,god:false,prog:{},combo:0,pets:{},pet:null,crowT:0,kingKills:0,vigilSeen:false,vigilDead:false,met:{},natal:'idle',titles:{},title:null});
let SV=fresh();
function loadSave(){try{const d=JSON.parse(localStorage.getItem('hc3'));if(!d||!d.inv||!d.eq)return null;const f=fresh(),s=Object.assign(f,d);s.at=Object.assign(fresh().at,d.at);s.eq=Object.assign(fresh().eq,d.eq);s.lvl=Math.min(MAXLV,s.lvl);if(d.kingKills===undefined&&d.prog&&d.prog[0]&&d.prog[0].boss)s.kingKills=1;return s}catch(e){return null}}
function save(){try{localStorage.setItem('hc3',JSON.stringify(SV))}catch(e){}}
function stats(){const g=[SV.eq.sword,SV.eq.armor,SV.eq.amulet,SV.eq.rune,SV.eq.rune2].filter(Boolean).map(i=>ITEMS[i]),pb={pretao:{spd:.1},casca:{def:12},nix:{xp:.2,crit:.05}}[SV.pet]||{},tb=(TITLES[SV.title]||{}).bonus||{},sum=k=>g.reduce((a,i)=>a+(i[k]||0),(pb[k]||0)+(tb[k]||0)),a=SV.at;
 return{hp:110+(SV.lvl-1)*8+a.vida*14+sum('hp'),dmg:sum('dmg')+(SV.lvl-1)+a.forca*3,spd:1+a.veloc*.015+sum('spd'),def:Math.min(60,Math.round(a.resist*1.5+sum('def'))),st:100+a.resist*4+sum('st'),
 crit:.05+a.destreza*.02+sum('crit'),critD:1.5+a.brutal*.07+sum('critD'),xp:1+a.sorte*.03+sum('xp'),gold:1+a.sorte*.03+sum('gold')}}
const count=id=>SV.inv[ITEMS[id].cat][id]||0;
function addItem(id,n=1){const it=ITEMS[id],bag=SV.inv[it.cat],max=CATS.find(c=>c[0]===it.cat)[2];
 if(!bag[id]&&Object.keys(bag).length>=max)return false;
 if((it.cat!=='item'||it.amulet)&&bag[id])return false;
 bag[id]=(bag[id]||0)+n;if(it.cat==='item'&&!it.amulet)bag[id]=Math.min(bag[id],99);return true}
function takeItem(id){const bag=SV.inv[ITEMS[id].cat];if(!bag[id])return false;if(--bag[id]<=0)delete bag[id];return true}
function buy(id){const it=ITEMS[id],n=id==='adaga'?5:1,price=it.price*n;
 if(SV.coins<price)return'Moedas insuficientes';if(!addItem(id,n))return'Você já tem ou não há espaço';SV.coins-=price;save();return''}
function equip(id){const it=ITEMS[id];if(!count(id))return;const slot=it.cat==='item'?(it.amulet?'amulet':null):it.cat;if(!slot)return;
 if(slot==='rune'){const e=SV.eq;if(e.rune===id)e.rune=null;else if(e.rune2===id)e.rune2=null;else if(!e.rune)e.rune=id;else if(count('chave'))e.rune2=id;else e.rune=id}
 else SV.eq[slot]=SV.eq[slot]===id&&slot==='amulet'?null:id;save()}
function info(it){const p=[];if(it.dmg)p.push('Dano '+it.dmg);if(it.def)p.push('Resistência +'+it.def+'%');if(it.hp)p.push('Vida +'+it.hp);if(it.st)p.push('Fôlego +'+it.st);if(it.spd)p.push('Velocidade '+(it.spd>0?'+':'')+Math.round(it.spd*100)+'%');if(it.crit)p.push('Crítico +'+Math.round(it.crit*100)+'%');if(it.critD)p.push('Dano crítico +'+Math.round(it.critD*100)+'%');if(it.xp)p.push('XP +'+Math.round(it.xp*100)+'%');if(it.gold)p.push('Moedas +'+Math.round(it.gold*100)+'%');return p.join(' · ')}
