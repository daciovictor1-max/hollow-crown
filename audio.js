'use strict';
/* Todos os sons são sintetizados na hora (sem arquivos) */
const Sfx=(()=>{let a,out,noise;
function init(){if(a)return;try{a=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
 out=a.createGain();out.gain.value=.7;out.connect(a.destination);
 noise=a.createBuffer(1,a.sampleRate*2,a.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const w=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();w.buffer=noise;w.loop=true;f.type='lowpass';f.frequency.value=260;g.gain.value=.05;w.connect(f);f.connect(g);g.connect(out);w.start()}
function env(node,vol,dur,delay){const g=a.createGain(),t=a.currentTime+delay;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur);node.connect(g);g.connect(out);return t}
function tone(f0,f1,dur,vol=.2,type='sine',delay=0){if(!a)return;const o=a.createOscillator();o.type=type;const t=env(o,vol,dur,delay);o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);o.start(t);o.stop(t+dur+.05)}
function hiss(f0,f1,dur,vol=.2,type='bandpass',delay=0){if(!a)return;const s=a.createBufferSource(),f=a.createBiquadFilter();s.buffer=noise;f.type=type;f.Q.value=1.2;s.connect(f);const t=env(f,vol,dur,delay);f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);s.start(t,Math.random());s.stop(t+dur+.05)}
return{init,
 coin:()=>{tone(1400,1400,.08,.12,'square');tone(2100,2100,.18,.1,'triangle',.06)},
 buy:()=>{[660,880,1320].forEach((f,i)=>tone(f,f,.25,.14,'triangle',i*.07))},
 throwIt:()=>hiss(1500,4500,.16,.3,'highpass'),
 fire:()=>{hiss(300,1600,.5,.4);tone(110,60,.4,.15,'sawtooth')},
 ice:()=>{[2400,3100,2700].forEach((f,i)=>tone(f,f*.8,.3,.08,'sine',i*.05));hiss(5000,7000,.3,.15,'highpass')},
 step:r=>{hiss(r?700:450,120,.09,r?.22:.13,'lowpass');tone(90,50,.07,r?.12:.07)},
 swing:h=>{hiss(h?250:500,h?2200:3200,h?.3:.18,h?.5:.35)},
 hit:()=>{hiss(1800,200,.14,.5,'lowpass');tone(160,50,.18,.35,'square')},
 hurt:()=>{tone(230,90,.3,.3,'sawtooth');tone(180,70,.35,.2,'square',.02);hiss(900,150,.2,.3,'lowpass')},
 parry:()=>{[1320,2090,2790,3520].forEach((f,i)=>tone(f,f*.985,.7-i*.1,.16,'triangle'));hiss(6000,3000,.12,.5,'highpass')},
 warn:()=>tone(1750,1750,.09,.14,'triangle'),
 bark:strong=>{tone(strong?300:420,strong?130:220,.12,.3,'sawtooth');hiss(1200,400,.1,.25);if(strong)tone(260,110,.16,.3,'sawtooth',.14)},
 purr:()=>{for(let i=0;i<14;i++)tone(62,48,.05,.22,'sawtooth',i*.065)},
 caw:()=>{[0,.22].forEach(d=>{tone(820,480,.16,.18,'sawtooth',d);hiss(2200,1200,.14,.2,'bandpass',d)})},
 block:()=>{tone(400,300,.15,.2,'square');hiss(3000,800,.1,.3)},
 drink:()=>{[0,.17,.34].forEach(d=>tone(260,620,.13,.25,'sine',d));[880,1175,1568].forEach((f,i)=>tone(f,f,.6,.09,'triangle',.5+i*.09))},
 roll:()=>hiss(300,900,.3,.3,'lowpass'),
 roar:()=>{tone(120,38,1.4,.4,'sawtooth');hiss(500,90,1.3,.5,'lowpass')},
 slam:()=>{tone(90,28,.9,.6);hiss(600,60,.8,.7,'lowpass')},
 die:()=>{[220,185,147,110].forEach((f,i)=>tone(f,f*.97,1.1,.2,'triangle',i*.35))},
 gate:()=>{for(let i=0;i<14;i++)hiss(900,300,.12,.3,'bandpass',i*.13);tone(55,45,2,.3,'sawtooth')},
 bell:()=>{[196,294,392].forEach((f,i)=>tone(f,f*.99,2.4,.16,'sine',i*.05))},
 corruptDoor:()=>{tone(60,38,2.2,.5,'sawtooth');hiss(300,80,1.8,.4,'bandpass');[880,1320,1760].forEach((f,i)=>tone(f,f*.98,1.2,.09,'sine',.8+i*.25))},
 stone:()=>{hiss(900,160,.2,.45,'lowpass');tone(120,60,.2,.35,'square')},
 crystal:()=>{[1568,2093,2637].forEach((f,i)=>tone(f,f,1.1,.1,'sine',i*.08))},
 golemStep:()=>{tone(70,40,.25,.45);hiss(260,90,.2,.3,'lowpass')},
 petIdle:id=>{if(id==='scooby'){tone(520,300,.14,.22,'square');tone(430,260,.14,.2,'square',.2);hiss(1500,600,.1,.15,'bandpass',.1)}
  else if(id==='pretao'){tone(700,520,.25,.18,'sine');tone(640,420,.3,.16,'sine',.3)}
  else if(id==='itashi'){tone(900,600,.14,.12,'sawtooth');tone(1000,640,.12,.12,'sawtooth',.18)}
  else if(id==='casca'){tone(180,120,.35,.16,'sine');hiss(400,200,.18,.1,'lowpass',.3)}
  else{tone(360,300,.22,.14,'triangle');tone(330,280,.3,.14,'triangle',.3)}},
 drum:(deep)=>{tone(deep?70:110,35,.35,.3);hiss(200,60,.15,.2,'lowpass')}
}})();
