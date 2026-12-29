'use strict';
/* Modelos. Frente = +z; mão direita em -x. A arma é filha do punho e nunca se desloca dele. */
function sword(p,len,c,w=.1){mesh(box(w,.04,len),metal(c),0,0,len/2+.16,p);mesh(box(.015,.05,len*.85),metal(0x666a77),0,0,len/2+.12,p);
 const t=mesh(cone(w*.7,.22,4),metal(c),0,0,len+.27,p);t.rotation.x=1.571;t.scale.z=.35;
 mesh(box(w*4,.08,.09),metal(0xb08d45),0,0,.14,p);mesh(cyl(.04,.04,.3,6),0x3a2416,0,0,0,p).rotation.x=1.571;mesh(new THREE.SphereGeometry(.065,8,6),metal(0xb08d45),0,0,-.17,p)}
function shield(p,c,trim){const g=new THREE.Group();p.add(g);mesh(box(.62,.6,.07),metal(c),0,.08,0,g);const tip=cyl(.31,.02,.4,4);tip.rotateY(Math.PI/4);mesh(tip,metal(c),0,-.42,0,g).scale.set(1.41,1,.16);
 mesh(box(.68,.07,.1),metal(trim),0,.39,0,g);mesh(box(.09,.7,.1),metal(trim),0,-.05,0,g);mesh(new THREE.SphereGeometry(.1,8,6),metal(trim),0,.08,.06,g);return g}
function human(o){
 const g=new THREE.Group(),body=new THREE.Group();g.add(body);S.add(g);
 const A=metal(o.armor),T=metal(o.trim),dark=0x1d1a20,skin=o.skin||0xc99a7c;
 mesh(cyl(.38,.27,.72,8),A,0,1.33,0,body).scale.z=.7;mesh(cyl(.29,.29,.12,8),0x3a2416,0,.94,0,body).scale.z=.75;mesh(box(.12,.1,.05),T,0,.94,.22,body);
 if(o.robe){mesh(cyl(.31,.52,.95,9),o.cloth,0,.52,0,body).scale.z=.75;mesh(box(.1,1,.03),T,0,.8,.34,body).rotation.x=-.16}
 else{mesh(cyl(.3,.42,.38,8),o.cloth,0,.74,0,body).scale.z=.7;mesh(box(.24,.6,.04),o.cloth,0,.68,.27,body)}
 mesh(box(.07,.45,.03),T,0,1.35,.27,body);
 if(o.belly){mesh(new THREE.SphereGeometry(.44,10,8),skin,0,1.15,.04,body);mesh(box(.66,1.2,.06),0xd8d0c0,0,.95,.46,body);for(const[x,y]of[[-.15,1.1],[.12,.8],[.05,1.25]])mesh(box(.17,.14,.02),0x6a1410,x,y,.5,body)}
 if(o.pack){mesh(box(.75,.85,.4),0x6a4a28,0,1.35,-.45,body);mesh(cyl(.17,.17,.8,8),0x8a2a30,0,1.9,-.45,body).rotation.z=1.571}
 const head=new THREE.Group();head.position.y=1.88;body.add(head);
 if(o.old){mesh(box(.32,.34,.3),skin,0,0,.02,head);mesh(box(.34,.12,.33),0xd8d4cc,0,.14,-.02,head);mesh(cone(.2,.5,6),0xe8e4dc,0,-.3,.14,head).rotation.x=3.14;mesh(box(.34,.07,.04),0xe8e4dc,0,-.08,.18,head);for(const x of[-.08,.08])mesh(box(.05,.03,.02),0x1a1410,x,.04,.18,head);mesh(cone(.58,.24,12),0x9a7a3a,0,.3,0,head)}
 else if(o.pig){const P1=0xc47c78;mesh(new THREE.SphereGeometry(.4,10,8,0,6.3,0,1.7),o.cloth,0,.08,-.08,head);mesh(new THREE.SphereGeometry(.34,10,8),P1,0,.02,0,head);mesh(cyl(.17,.19,.22,10),0xc97a78,0,-.06,.34,head).rotation.x=1.571;
  for(const x of[-.06,.06])mesh(box(.05,.08,.02),0x3a1414,x,-.06,.46,head);for(const x of[-.14,.14])mesh(box(.07,.05,.03),glow(0xff3020),x,.09,.31,head);
  for(const s of[-1,1]){const e=mesh(cone(.13,.32,4),P1,s*.26,.3,0,head);e.rotation.z=-s*.7;mesh(cone(.04,.2,5),0xe8dcc0,s*.17,-.16,.36,head).rotation.z=-s*.5}}
 else if(o.hood){mesh(box(.32,.34,.3),o.mask?0xeae6da:skin,0,0,.02,head);mesh(cone(.36,.62,8),o.cloth,0,.2,-.05,head);mesh(box(.52,.5,.14),o.cloth,0,-.04,-.16,head);for(const s of[-1,1])mesh(box(.08,.4,.3),o.cloth,s*.21,-.02,-.02,head);
  for(const x of[-.08,.08])mesh(box(.06,.035,.02),glow(o.eyes||0x9fe8ff),x,.02,.18,head)}
 else{mesh(cyl(.21,.23,.36,8),A,0,0,0,head);mesh(new THREE.SphereGeometry(.21,8,6,0,6.3,0,1.6),A,0,.17,0,head);mesh(box(.3,.045,.04),glow(o.eyes),0,.03,.21,head);mesh(box(.04,.24,.04),T,0,-.04,.23,head);
  if(o.horns)for(const s of[-1,1]){const h=mesh(cone(.07,.45,6),0xd8cfb8,s*.28,.2,0,head);h.rotation.z=-s*.8}
  if(o.plume)mesh(box(.07,.22,.45),o.plume,0,.4,-.06,head)}
 if(o.crown){mesh(cyl(.24,.24,.1,10),metal(0xe0b64a),0,.32,0,head);for(let i=0;i<8;i++)mesh(cone(.045,.24,4),metal(0xe0b64a),Math.cos(i*.785)*.21,.48,Math.sin(i*.785)*.21,head)}
 if(o.halo){const t=mesh(new THREE.TorusGeometry(.5,.035,6,24),glow(0xf0d080),0,.2,-.25,head);for(let i=0;i<8;i++)mesh(box(.04,.2,.03),glow(0xf0d080),Math.cos(i*.785)*.64,Math.sin(i*.785)*.64,0,t)}
 let cape=null,cloth=null;if(o.cape&&o.flow){cape=new THREE.Group();cape.position.set(0,1.66,-.28);body.add(cape);cloth=[];
  const dark=o.cape,light=o.fold;let parent=cape;
  for(let s=0;s<5;s++){const seg=new THREE.Group();seg.position.y=s?-.27:0;parent.add(seg);parent=seg;cloth.push(seg);const w=.56+s*.085,n=7;
   for(let i=0;i<n;i++){const u=i/(n-1)-.5,ridge=i%2,len=.3+(s===4?[.02,.1,0,.14,.03,.08,0][i]:0),p=mesh(box(w/n+.014,len,.03),ridge?light:dark,u*w,-len/2,-(ridge?.035:0)+u*u*.22,seg);p.rotation.y=(ridge?-1:1)*.22-u*.5;
    if(s===4)mesh(box(w/n+.016,.035,.036),metal(0xb08d45),0,-len/2+.02,0,p)}}
  for(const x of[-.3,.3]){mesh(new THREE.SphereGeometry(.075,8,6),metal(0xe0b64a),x,1.68,-.2,body)}mesh(box(.66,.09,.12),dark,0,1.69,-.27,body)}
 else if(o.cape){cape=new THREE.Group();cape.position.set(0,1.65,-.27);body.add(cape);mesh(box(.72,1.35,.05),o.cape,0,-.68,0,cape);cape.rotation.x=.12}
 const legs=[-.17,.17].map(x=>{const l=new THREE.Group();l.position.set(x,.9,0);mesh(cyl(.13,.1,.48,7),o.cloth,0,-.22,0,l);mesh(cyl(.11,.09,.42,7),A,0,-.62,0,l);mesh(new THREE.SphereGeometry(.11,7,5),T,0,-.43,.05,l);mesh(box(.2,.13,.36),dark,0,-.84,.07,l);body.add(l);return l});
 const arms=[-1,1].map(s=>{const a=new THREE.Group();a.position.set(s*.47,1.6,0);a.rotation.order='YXZ';body.add(a);
  if(!o.robe){mesh(new THREE.SphereGeometry(.2,8,6),A,s*.02,.02,0,a);mesh(cyl(.21,.23,.07,8),T,s*.02,-.07,0,a)}
  mesh(cyl(.1,.09,.4,7),o.belly?skin:o.cloth,0,-.22,0,a);mesh(cyl(.11,o.robe?.16:.08,.4,7),o.robe?o.cloth:o.belly?skin:A,0,-.55,0,a);mesh(box(.15,.16,.16),o.robe||o.belly?skin:dark,0,-.76,0,a);
  const w=new THREE.Group();w.position.y=-.76;a.add(w);a.wr=w;return a});
 const hand=arms[0].wr,W=o.weapon,fx={};
 if(o.fallen){for(const s of[-1,1])for(let i=0;i<3;i++){const c=mesh(cone(.07,.34-i*.05,5),metal(0x2a242c),s*(.09+i*.09),.2-i*.04,0,arms[s<0?0:1]);c.rotation.z=-s*(.35+i*.3)}
  for(let i=0;i<10;i++){const a=i*.628,h=.34+(i%3)*.16;mesh(cone(.035,h,4),metal(0x1c181e),Math.cos(a)*.2,.36+h/2,Math.sin(a)*.2,head)}
  for(let i=-3;i<=3;i++){const len=1.5+((i+3)%3)*.25,p=mesh(box(.15,len,.03),i%2?0x52080e:0x240408,i*.16,-len/2,-.06-Math.abs(i)*.01,cape);p.rotation.z=i*.035}
  for(let i=0;i<9;i++)mesh(box(.16,.06,.03),metal(0x55525a),-.3+i*.075,1.45-i*.06,.3,body)}
 if(o.chains){for(const s of[-1,1])for(let i=0;i<8;i++){const t=mesh(new THREE.TorusGeometry(.055,.014,4,8),metal(0x6a6660),s*(.34-i*.075),1.55-i*.085,.5,body);t.rotation.y=i%2?1.2:0}}
 if(o.wings){fx.wings=[];for(let k=0;k<3;k++)for(const s of[-1,1]){const w=new THREE.Group();w.position.set(s*.2,1.55-k*.25,-.35);body.add(w);for(let i=0;i<6;i++){const len=1.5-i*.16-k*.2,p=mesh(box(len,.09,.03),glow(k===1?0x8a4ad0:0xe8dcb0),s*(len/2+.05),-i*.1,0,w);p.rotation.z=s*(.5-k*.45-i*.04)}w.visible=k===0;fx.wings.push(w)}}
 if(o.sun){const t=mesh(new THREE.TorusGeometry(.42,.03,6,20),metal(0xc9a44c),0,.42,-.2,head);for(let i=0;i<12;i++){const a=i*.524,p=mesh(cone(.03,.26,4),metal(0xc9a44c),Math.cos(a)*.53,Math.sin(a)*.53,0,t);p.rotation.z=a-1.571}fx.halo=t}
 if(W==='staff'){mesh(cyl(.04,.04,2.7,6),metal(0x5a4a30),0,0,.5,hand).rotation.x=1.571;const t=mesh(new THREE.TorusGeometry(.28,.035,6,18),metal(0xc9a44c),0,0,2.05,hand);t.rotation.y=1.571;for(let i=0;i<8;i++){const a=i*.785,p=mesh(cone(.035,.3,4),metal(0xc9a44c),0,Math.sin(a)*.42,2.05+Math.cos(a)*.42,hand);p.rotation.x=1.571-a}mesh(new THREE.SphereGeometry(.11,8,6),glow(o.orb||0xb070ff),0,0,2.05,hand)}
 if(W==='great'&&o.fallen)for(let i=0;i<9;i++)mesh(box(.05,.06,.11),glow(0xff2030),(i%2-.5)*.07,0,.45+i*.2,hand);
 if(W==='sword')sword(hand,o.len||1.15,o.blade||0xd5dae6,o.w||.1);
 if(W==='natal')natalBlade(hand,o.len||1.6,o.w||.13);
 if(W==='great')sword(hand,2,0x9a8fb0,.2);
 if(W==='hcleaver'){mesh(cyl(.05,.055,.46,6),0x3a2416,0,0,.04,hand).rotation.x=1.571;for(const z of[-.12,.04,.2])mesh(cyl(.062,.062,.035,6),metal(0x55525a),0,0,z,hand).rotation.x=1.571;
  mesh(box(.07,.1,.2),metal(0x55525a),0,0,.33,hand);mesh(box(.05,.52,.82),metal(0x9aa0aa),0,.13,.82,hand);mesh(box(.062,.09,.82),metal(0x60646e),0,.38,.82,hand);mesh(box(.035,.07,.82),metal(0xe4e8f0),0,-.16,.82,hand);
  mesh(cyl(.065,.065,.065,10),0x17131a,0,.24,1.08,hand).rotation.z=1.571;for(const[y,z,h,l]of[[-.05,1.05,.16,.22],[.02,.8,.08,.14],[-.09,.66,.07,.2]])mesh(box(.056,h,l),0x6a1410,0,y,z,hand)}
 if(W==='dagger'){sword(hand,.5,0xcfd4e0,.08);if(o.dual)sword(arms[1].wr,.5,0xcfd4e0,.08)}
 if(W==='spear'){mesh(cyl(.035,.035,2.6,6),0x4a3020,0,0,.55,hand).rotation.x=1.571;const t=mesh(cone(.1,.45,4),metal(0xc8ccd8),0,0,2.05,hand);t.rotation.x=1.571}
 if(W==='axe'){mesh(cyl(.05,.05,1.7,6),0x3a2416,0,0,.6,hand).rotation.x=1.571;for(const s of[-1,1])mesh(box(.06,.4,.45),metal(0x8a8e99),0,s*.22,1.3,hand)}
 if(W==='cleaver')for(const h of[hand,arms[1].wr]){mesh(cyl(.06,.06,.55,6),0x3a2416,0,0,.15,h).rotation.x=1.571;mesh(box(.07,.66,1.15),metal(0x9aa0aa),0,.1,1,h);mesh(box(.078,.16,1.05),0x6a1410,0,-.21,1,h);mesh(box(.08,.2,.3),0x5a100c,0,.15,1.35,h)}
 let sh=null;if(o.shield){sh=new THREE.Group();sh.position.set(0,-.58,0);arms[1].add(sh);shield(sh,o.shield,o.trim).position.set(.1,0,.15);mesh(box(.25,.09,.25),0x3a2416,0,0,0,sh)}
 g.scale.setScalar(o.scale||1);return{g,body,legs,cloth,fx,dual:o.dual||W==='cleaver',shieldArm:sh,arm:arms[0],off:arms[1],cape,weapon:W,scale:o.scale||1,walk:0,act:null,t:0}}
const LOOK={
 soldier:{armor:0x6b5a48,trim:0x443428,cloth:0x3b3a30,eyes:0xff5a3c,weapon:'sword',shield:0x4a3a2c,scale:.97},
 lancer:{armor:0x56606a,trim:0x8a7a52,cloth:0x243044,eyes:0x7fffd0,weapon:'spear',plume:0x2b4a7a},
 brute:{armor:0x4a3f46,trim:0x6b6b70,cloth:0x2d1c14,eyes:0xffb020,weapon:'axe',horns:true,scale:1.4},
 captain:{armor:0x2f333d,trim:0xc08a30,cloth:0x4a1018,eyes:0xffd166,weapon:'sword',shield:0x5a1018,cape:0x2b0c12,plume:0xd4a634,scale:1.3},
 king:{armor:0x17131a,trim:0x6a5058,cloth:0x140c10,eyes:0xff2030,weapon:'great',cape:0x3a060c,fallen:true,scale:1.9},
 cultist:{armor:0x3a1210,trim:0x8a6a30,cloth:0x5a1612,eyes:0xffa030,weapon:'dagger',hood:true,robe:true},
 zealot:{armor:0x2a1a14,trim:0x6a5a30,cloth:0x3a1c10,eyes:0x9fdc4a,weapon:'spear',hood:true,robe:true},
 jailer:{armor:0x3a342c,trim:0x55504a,cloth:0x2d2014,eyes:0xff5030,weapon:'axe',belly:true,skin:0x9a7060,hood:true,scale:1.4},
 warden:{armor:0x2c2620,trim:0xa08040,cloth:0x3a100c,eyes:0xff8030,weapon:'axe',horns:true,cape:0x1a0c08,scale:1.35},
 butcher:{armor:0x4a342a,trim:0x55525a,cloth:0x1c1410,eyes:0xff3020,weapon:'cleaver',pig:true,chains:true,belly:true,skin:0xb87e6e,scale:2},
 prophet:{armor:0x0f0e14,trim:0x6a6480,cloth:0x121017,eyes:0xd8d0ff,weapon:'dagger',dual:true,hood:true,mask:true,robe:true},
 thrower:{armor:0x0f0e14,trim:0xa08a50,cloth:0x17121f,eyes:0xffe080,weapon:'dagger',hood:true,mask:true,robe:true},
 deacon:{armor:0x14121a,trim:0xb8a060,cloth:0x0e0c12,eyes:0xffd0d0,weapon:'spear',hood:true,mask:true,robe:true,scale:1.2},
 herald:{armor:0x1a1622,trim:0xe0c060,cloth:0x0c0a10,eyes:0xffe890,weapon:'sword',blade:0xe8d8a0,hood:true,mask:true,robe:true,cape:0x1c1430,scale:1.35},
 pontiff:{armor:0x1a1028,trim:0xc9a44c,cloth:0x120a1e,eyes:0xb070ff,weapon:'staff',hood:true,mask:true,robe:true,sun:true,cape:0x2a1250,scale:1.8},
 god:{armor:0xd8d2e4,trim:0xe8c060,cloth:0x2a1840,eyes:0xd060ff,weapon:'staff',orb:0xffe090,hood:true,mask:true,robe:true,sun:true,halo:true,crown:true,wings:true,scale:2.3},
 isolde:{armor:0x8d93a6,trim:0xc9a44c,cloth:0x2f4a5c,eyes:0x9fe8ff,hood:true,cape:0x1f3342},
 master:{armor:0x3a3844,trim:0xc9a44c,cloth:0x24402e,eyes:0xffe0a0,old:true,weapon:'sword',len:1.45,cape:0x1a2a20,scale:1.12},
 tamer:{armor:0x5a4030,trim:0x9a7a40,cloth:0x3a5a34,eyes:0x9cffb0,hood:true,robe:true},
 merchant:{armor:0x6a5030,trim:0xc9a44c,cloth:0x5a3c20,eyes:0xffd060,hood:true,robe:true,pack:true,scale:1.05}};
function heroLook(){const s=ITEMS[SV.eq.sword],a=ITEMS[SV.eq.armor];return{armor:a.armor,trim:a.trim,cloth:0x5a1e2c,eyes:0x9fd8ff,weapon:s.kind||'sword',blade:s.blade,len:s.len,w:s.w,shield:0x46506b,cape:0x5e1220,fold:0x8a2232,flow:true,plume:0x9b2323}}
