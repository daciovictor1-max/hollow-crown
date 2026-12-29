/* MULTIJOGADOR · etapa 1
   Conexão direta entre celulares (WebRTC) via PeerJS, sem servidor próprio.
   Sincroniza: mapa atual e posição/direção do outro jogador.
   Ainda NÃO sincroniza: inimigos, chefes, dano, inventário, votos, trocas, revive. */

const NET={peer:null,conn:null,code:null,host:false,remote:null,tgt:null,lastMap:-1,lastX:0,lastZ:0,moving:false};
const NET_LIB='https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js';
const NET_ALPHA='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

/* a última mensagem de conexão fica visível na faixa do topo, para não sumir */
function netSay(t){
 say(t,4);
 NET.status=t;
 const b=document.getElementById('netbar');
 if(b)b.dataset.status=t;
 const s=document.getElementById('netstat');
 if(s)s.textContent=t;
}

function netLoadLib(cb){
 if(window.Peer)return cb();
 const s=document.createElement('script');
 s.src=NET_LIB;
 s.onload=cb;
 s.onerror=()=>netSay('Não consegui carregar a conexão. O artifact pode estar bloqueando.');
 document.head.appendChild(s);
}

function netCode(){let c='';for(let i=0;i<4;i++)c+=NET_ALPHA[Math.random()*NET_ALPHA.length|0];return c}

function netNewGame(){
 if(!started){begin();SV=fresh();dressHero();loadMap(0)}
}

/* faixa fixa no topo mostrando o código da sala enquanto ela estiver ativa */
function netBanner(show){
 let b=document.getElementById('netbar');
 if(!show){if(b)b.remove();return}
 if(!b){
  b=document.createElement('div');
  b.id='netbar';
  b.style.cssText='position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:9;background:#000d;border:2px solid #d4b469;color:#e8dcc0;padding:8px 14px;font:15px Georgia;border-radius:6px;text-align:center;pointer-events:none;max-width:92vw';
  b.innerHTML='<div id="netcodeline"></div><div id="netstat" style="font-size:12px;margin-top:4px"></div>';
  document.body.appendChild(b);
 }
 document.getElementById('netcodeline').textContent='Código da sala: '+NET.code;
 const s=document.getElementById('netstat');
 if(s&&NET.status)s.textContent=NET.status;
}

function netCreate(){
 netNewGame();
 netLoadLib(()=>{
  NET.code=netCode();NET.host=true;
  netBanner(true);
  netOpen('hc-'+NET.code);
  netSay('Sala criada. Código: '+NET.code+'. Aguardando o outro jogador...');
 });
}

function netJoin(){
 const code=($('mpcode').value||'').trim().toUpperCase();
 if(code.length!==4){netSay('O código tem 4 letras.');return}
 netNewGame();
 netLoadLib(()=>{
  NET.code=code;NET.host=false;
  netBanner(true);
  netOpen(null);
  netSay('Entrando na sala '+code+'...');
 });
}

function netOpen(id){
 NET.peer=id?new Peer(id):new Peer();
 NET.peer.on('open',()=>{
  if(!NET.host){
   const c=NET.peer.connect('hc-'+NET.code,{reliable:true});
   netWire(c);
  }
 });
 NET.peer.on('connection',c=>netWire(c));
 NET.peer.on('error',e=>{
  const msg=e.type==='unavailable-id'?'Esse código já está em uso. Tente criar outra sala.':
            e.type==='peer-unavailable'?'Sala não encontrada. Confira o código.':
            'Erro de conexão: '+e.type;
  netSay(msg);
 });
}

function netWire(c){
 NET.conn=c;
 c.on('open',()=>{
  netSay('Jogador conectado!');
  netBanner(true);
  NET.lastMap=mapId;
  c.send({t:'map',id:mapId});
 });
 c.on('data',netRecv);
 c.on('close',()=>{netSay('O outro jogador saiu.');netDrop()});
 c.on('error',()=>netSay('A conexão caiu.'));
}

function netRecv(m){
 if(!m)return;
 if(m.t==='map'){
  if(m.id!==mapId){NET.lastMap=m.id;loadMap(m.id)}
  return;
 }
 if(m.t==='pos'){
  if(!NET.remote)netSpawn(m.x,m.z);
  NET.tgt=m;
 }
}

function netSpawn(x,z){
 NET.remote=human(heroLook());
 NET.remote.g.position.set(x,0,z);
}

function netDrop(){
 if(NET.remote){S.remove(NET.remote.g);NET.remote=null}
 NET.tgt=null;NET.conn=null;
 netBanner(false);
}

/* envia a posição a cada 100ms e avisa quando o mapa muda */
setInterval(()=>{
 const c=NET.conn;
 if(!c||!c.open||!P||!started)return;
 if(mapId!==NET.lastMap){NET.lastMap=mapId;c.send({t:'map',id:mapId})}
 const x=P.g.position.x,z=P.g.position.z;
 NET.moving=Math.hypot(x-NET.lastX,z-NET.lastZ)>.02;
 NET.lastX=x;NET.lastZ=z;
 c.send({t:'pos',x,z,r:P.g.rotation.y});
},100);

/* suaviza o movimento do outro jogador */
let netLast=0;
function netLoop(ms){
 const t=ms/1000,dt=Math.min(.05,t-netLast);netLast=t;
 if(NET.remote&&NET.tgt){
  const g=NET.remote.g,k=1-Math.exp(-12*dt);
  g.position.x+=(NET.tgt.x-g.position.x)*k;
  g.position.z+=(NET.tgt.z-g.position.z)*k;
  g.rotation.y=NET.tgt.r;
  pose(NET.remote,NET.moving?1:0,dt);
 }
 requestAnimationFrame(netLoop);
}
requestAnimationFrame(netLoop);

$('mpc').onclick=netCreate;
$('mpj').onclick=netJoin;
