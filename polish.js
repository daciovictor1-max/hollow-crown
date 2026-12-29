'use strict';
/* Efeitos visuais, rastros, sons de aliados parados e animações de interface */
let auraT=0,petIdle=0,petIdleNext=10;
/* brilho da runa na lâmina: faíscas da cor da runa */
function runeAura(dt){auraT-=dt;if(auraT>0||!P||dead||cine)return;const r=rune();if(!r)return;auraT=.06;
 const p=P.g.position,a=P.g.rotation.y,hx=p.x+Math.sin(a)*1.3,hz=p.z+Math.cos(a)*1.3;
 sparks(hx+(Math.random()-.5)*.3,1.3+Math.random()*.3,hz+(Math.random()-.5)*.3,ITEMS[r].color,1)}
/* rastro de vento: um arco largo e leve que some rápido */
function windTrail(e,color,extra){const r=1.9+ITEMS[SV.eq.sword].len*.8+extra;
 const m=new THREE.Mesh(new THREE.RingGeometry(r*.8,r,28,1,Math.PI/2-1.4,2.8),new THREE.MeshBasicMaterial({color,transparent:true,opacity:.22,side:THREE.DoubleSide,depthWrite:false}));
 m.position.copy(e.g.position);m.position.y=1.1*e.scale;m.rotation.order='YXZ';m.rotation.set(Math.PI/2,e.g.rotation.y+(Math.random()-.5)*.4,0);S.add(m);fx.push({m,t:.32,fade:true})}
/* o pet só faz barulho depois de ficar parado uns 10 s, sem combate */
function petIdleTick(dt,moving,id){
 const fight=foes.some(f=>f.awake&&f.hp>0&&dist(f,P)<12);
 if(moving||fight||!pet){petIdle=0;petIdleNext=10+Math.random()*4;return}
 petIdle+=dt;
 if(petIdle>=petIdleNext){petIdle=0;petIdleNext=10+Math.random()*4;Sfx.petIdle(id);const q=pet.g.position;sparks(q.x,1.1,q.z,0xfff0b0,3)}}
/* interface: pulso no botão de contexto, entrada suave das mensagens e barras */
(()=>{const st=document.createElement('style');st.textContent=`
@keyframes ctxPulse{0%,100%{box-shadow:0 0 0 #ffd40000}50%{box-shadow:0 0 16px #ffd400cc}}
@keyframes msgIn{0%{opacity:0;transform:translateY(-8px) scale(1.08);filter:blur(3px)}100%{opacity:1;transform:none;filter:none}}
@keyframes bossIn{from{opacity:0;transform:translateY(-12px)}to{opacity:1;transform:none}}
#ctx{animation:ctxPulse 1.4s infinite}
#msg.pop{animation:msgIn .35s ease-out}
#boss{animation:bossIn .4s ease-out}
.bar i{transition:width .18s ease-out}
.b{transition:transform .08s,box-shadow .2s}
.b.ready{box-shadow:0 0 10px #d4b46988}
#obj{transition:color .4s}`;document.head.appendChild(st)})();
