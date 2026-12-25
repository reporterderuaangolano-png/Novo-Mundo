import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const root = document.querySelector('#game');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9bd2e4);
scene.fog = new THREE.Fog(0x9bd2e4, 65, 190);
const camera = new THREE.PerspectiveCamera(62, innerWidth/innerHeight, .1, 350);
const renderer = new THREE.WebGLRenderer({antialias:true, powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
root.appendChild(renderer.domElement);
renderer.xr.enabled = true;

scene.add(new THREE.HemisphereLight(0xd8f4ff,0x77624d,2.0));
const sun = new THREE.DirectionalLight(0xffe0b0,2.1); sun.position.set(-35,65,25); sun.castShadow=true; sun.shadow.mapSize.set(1024,1024); sun.shadow.camera.left=-65;sun.shadow.camera.right=65;sun.shadow.camera.top=65;sun.shadow.camera.bottom=-65;scene.add(sun);
const mat=(color,roughness=.9)=>new THREE.MeshStandardMaterial({color,roughness});
const materials={road:mat(0x555d61),side:mat(0xd5b68f),sand:mat(0xe8c28d),grass:mat(0x6f985c),white:mat(0xf4eee0),blue:mat(0x1688bd),dark:mat(0x25333b),glass:new THREE.MeshStandardMaterial({color:0x6fa3ad,roughness:.3,metalness:.1}),yellow:mat(0xe8b24d),brick:mat(0xb8795d),cream:mat(0xd7c6a8),green:mat(0x63865a)};
const box=(w,h,d,material,x,y,z, parent=scene)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;};
const ground= new THREE.Mesh(new THREE.PlaneGeometry(260,260),materials.sand);ground.rotation.x=-Math.PI/2;ground.position.y=-.08;ground.receiveShadow=true;scene.add(ground);
// Cidade: ruas, passeios e quarteirões gerados por grelha.
for(let i=-2;i<=2;i++){
  const road1=box(13,.08,210,materials.road,i*34,.01,0); road1.receiveShadow=true;
  const road2=box(210,.08,13,materials.road,0,.012,i*34); road2.receiveShadow=true;
  for(let s of [-1,1]){box(2.2,.14,210,materials.side,i*34+s*7.7,.04,0);box(210,.14,2.2,materials.side,0,.04,i*34+s*7.7);}
  for(let z=-90;z<100;z+=18){box(.18,.025,2.8,materials.white,i*34,.07,z);}
  for(let x=-90;x<100;x+=18){box(2.8,.025,.18,materials.white,x,.07,i*34);}
}
// casas e prédios com variação de fachada
const buildingSpots=[];
for(let gx=-2;gx<=2;gx++) for(let gz=-2;gz<=2;gz++){
  if(Math.abs(gx)===2 && Math.abs(gz)===2) continue;
  const cx=gx*34+((gx+gz)%2? -10:10), cz=gz*34+((gx-gz)%2? -10:10);
  const w=10+(Math.abs(gx*7+gz*3)%5), d=9+(Math.abs(gz*5+gx)%5), h=5+(Math.abs(gx*13+gz*9)%4)*1.8;
  const colors=[materials.brick,materials.cream,materials.white,materials.green,mat(0xc6a0a0)];
  const b=box(w,h,d,colors[(gx*gx+gz*gz+10)%colors.length],cx,h/2,cz);
  box(w+.3,.25,d+.3,materials.dark,cx,h+.08,cz);
  for(let wx=-w/2+1.3;wx<w/2;wx+=2.5) for(let wy=1.7;wy<h-1;wy+=2.3) box(.9,1.05,.08,materials.glass,cx+wx,wy,cz-d/2-.05);
  box(1.2,2,.12,materials.dark,cx,h/2-1,cz-d/2-.11);
  buildingSpots.push({x:cx,z:cz,w,d,h,name: (buildingSpots.length%3===0?'Loja do Bairro':buildingSpots.length%3===1?'Residência':'Restaurante')});
}
// Pequeno mercado coberto e zona de construção
box(15,4,8,materials.yellow,-16,2,-16);box(15,.3,8,materials.dark,-16,4.15,-16);
for(let i=0;i<4;i++){box(1.5,1.2,1.1,materials.brick,-21+i*3.2,.65,-10);box(1.4,.12,1,materials.yellow,-21+i*3.2,1.3,-10);}
// obra com grua estilizada
box(13,1,10,materials.dark,51,.5,-50);for(let i=0;i<4;i++){box(2,3+i*1.2,2,materials.brick,47+i*3,1.5+i*.6,-50);}
box(.5,19,.5,materials.yellow,58,9.5,-52);box(13,.5,.5,materials.yellow,53,19,-52);box(.25,7,.25,materials.yellow,47,15.5,-52);
// iluminação urbana
for(let z=-85;z<=85;z+=34) for(let x of [-8,8]){box(.25,5,.25,materials.dark,x,2.5,z);const lamp=new THREE.Mesh(new THREE.BoxGeometry(1.3,.15,.4),materials.yellow);lamp.position.set(x+(x<0?-.5:.5),5,z);scene.add(lamp);}
// praia e água a leste
const water=new THREE.Mesh(new THREE.PlaneGeometry(95,240),new THREE.MeshStandardMaterial({color:0x2a9db5,roughness:.25,metalness:.12}));water.rotation.x=-Math.PI/2;water.position.set(135,-.12,0);scene.add(water);
const beach=box(14,.03,240,materials.sand,78,.01,0);
for(let z=-75;z<90;z+=22){const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.22,.35,4,7),mat(0x78583d));trunk.position.set(75,2,z);scene.add(trunk);const leaves=new THREE.Mesh(new THREE.SphereGeometry(2.3,7,5),mat(0x36784b));leaves.scale.set(1.6,.35,1);leaves.position.set(75,4.3,z);scene.add(leaves);}

const loader=new GLTFLoader();
const loadModel=(url,scale=1)=>new Promise((resolve)=>loader.load(url,g=>{const obj=g.scene;obj.scale.setScalar(scale);obj.traverse(n=>{if(n.isMesh){n.castShadow=true;n.receiveShadow=true;}});resolve(obj);},undefined,()=>resolve(null)));
const player=new THREE.Group();scene.add(player);player.position.set(0,0,9);
let playerVisual=null;
const pedestrians=[];
async function addPedestrian(url,x,z,scale=.85,phase=0){const g=await loadModel(url,scale);const group=new THREE.Group();if(g)group.add(g);else{const m=new THREE.Mesh(new THREE.CapsuleGeometry(.35,.75,4,7),mat(0x725b47));m.position.y=.9;group.add(m);}group.position.set(x,0,z);scene.add(group);pedestrians.push({group,origin:new THREE.Vector3(x,0,z),phase,speed:.7+Math.random()*.35,radius:1.05});}
async function initializeCharacters(){
 const protagonist=await loadModel('./assets/models/protagonist-dreadlocks.glb',1.05);
 if(protagonist){playerVisual=protagonist;player.add(protagonist);protagonist.position.y=0;}
 else {const body=new THREE.Mesh(new THREE.CapsuleGeometry(.42,.9,5,8),mat(0x24272b));body.position.y=1;player.add(body);}
 // eixo de orientação do personagem
 const shadow=new THREE.Mesh(new THREE.CircleGeometry(.55,16),new THREE.MeshBasicMaterial({color:0x182128,transparent:true,opacity:.25}));shadow.rotation.x=-Math.PI/2;shadow.position.y=.025;player.add(shadow);
 await Promise.all([
  addPedestrian('./assets/models/realistic-young-black-woman.glb',-9,3,.85,0),
  addPedestrian('./assets/models/elderly-black-woman.glb',-14,-11,.82,1),
  addPedestrian('./assets/models/realistic-young-man.glb',16,11,.85,2),
  addPedestrian('./assets/models/realistic-young-black-woman.glb',29,-22,.85,3)
 ]);
}
initializeCharacters();

// candongueiros e carros low-cost construídos por peças para desempenho móvel
const vehicles=[];
function makeVehicle(type,x,z,routeZ,speed){const v=new THREE.Group();const isBus=type==='candongueiro';const color=isBus?0x168dc0:0xdfe5e8;box(2.15,1.05,4.2,mat(color),0,1,0,v);box(1.9,.55,3.1,materials.glass,0,1.65,-.05,v);box(2.18,.22,4.22,materials.white,0,2.17,0,v);for(const wx of [-1.08,1.08])for(const wz of [-1.35,1.35]){const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.36,.36,.18,10),materials.dark);wheel.rotation.z=Math.PI/2;wheel.position.set(wx,.4,wz);v.add(wheel);}if(isBus){box(1.7,.12,.12,materials.white,0,.95,2.12,v);}
 v.position.set(x,0,z);scene.add(v);vehicles.push({group:v,routeZ,speed,baseX:x,phase:Math.random()*10,type,stopped:0});}
makeVehicle('candongueiro',-34,-70,-70,5.2);makeVehicle('candongueiro',34,70,70,4.5);makeVehicle('carro',0,-95,-95,7);makeVehicle('carro',0,95,95,6.5);
// árvores, bancos e quiosques
for(let i=0;i<16;i++){const x=(i%2?1:-1)*15;const z=-95+i*12;const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.18,.25,2.4,7),mat(0x76533a));trunk.position.set(x,1.2,z);scene.add(trunk);const crown=new THREE.Mesh(new THREE.SphereGeometry(1.4,8,6),mat(0x3f7d4d));crown.position.set(x,3,z);scene.add(crown);}

const keys={};addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.key.toLowerCase()==='e')interact();});addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
let joy={x:0,y:0,active:false},running=false,lookPointer=null,lastPointer=null,yaw=0,pitch=.18;
const joyEl=document.querySelector('#joystick'),stick=document.querySelector('#stick');
joyEl.addEventListener('pointerdown',e=>{joy.active=true;joyEl.setPointerCapture(e.pointerId);updateJoy(e);});joyEl.addEventListener('pointermove',e=>{if(joy.active)updateJoy(e);});function updateJoy(e){const r=joyEl.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2),len=Math.hypot(dx,dy),k=Math.min(1,48/(len||1));joy.x=dx/48*k;joy.y=dy/48*k;stick.style.transform=`translate(${joy.x*35}px,${joy.y*35}px)`;}function endJoy(){joy.active=false;joy.x=joy.y=0;stick.style.transform='';}joyEl.addEventListener('pointerup',endJoy);joyEl.addEventListener('pointercancel',endJoy);
renderer.domElement.addEventListener('pointerdown',e=>{if(e.clientX<150&&e.clientY>innerHeight-170)return;lookPointer=e.pointerId;lastPointer={x:e.clientX,y:e.clientY};renderer.domElement.setPointerCapture(e.pointerId);});renderer.domElement.addEventListener('pointermove',e=>{if(lookPointer!==e.pointerId||!lastPointer)return;yaw-=(e.clientX-lastPointer.x)*.004;pitch=THREE.MathUtils.clamp(pitch+(e.clientY-lastPointer.y)*.002,-.15,.65);lastPointer={x:e.clientX,y:e.clientY};});renderer.domElement.addEventListener('pointerup',()=>{lookPointer=null;lastPointer=null;});
document.querySelector('#run-btn').addEventListener('pointerdown',()=>running=true);document.querySelector('#run-btn').addEventListener('pointerup',()=>running=false);document.querySelector('#run-btn').addEventListener('pointerleave',()=>running=false);
document.querySelector('#jump-btn').addEventListener('click',()=>toast('Salto: disponível no próximo módulo de animações.'));
document.querySelector('#action-btn').addEventListener('click',interact);

let cash=25000,health=100,gameTime=8*60,nearby=null;
function toast(s){const el=document.querySelector('#toast');el.textContent=s;el.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>el.classList.remove('show'),2200);}
function interact(){if(!nearby){toast('Aproxima-te de uma pessoa, veículo ou edifício.');return;}if(nearby.kind==='building'){toast(`${nearby.name}: estabelecimento em preparação.`);document.querySelector('#mission-title').textContent=nearby.name;document.querySelector('#mission-text').textContent='Explora o espaço e conhece as actividades do bairro.';}else if(nearby.kind==='person'){toast('Olá! Bem-vindo ao bairro.');cash+=100;document.querySelector('#money').textContent=cash.toLocaleString('pt-PT')+' Kz';}else if(nearby.kind==='vehicle'){toast('Veículo identificado. Sistema de condução em desenvolvimento.');}}
const interactBtn=document.querySelector('#interact-btn');interactBtn.addEventListener('click',interact);
const clockEl=document.querySelector('#clock');
const clock=new THREE.Clock();let elapsed=0;
function update(dt){elapsed+=dt;gameTime=(gameTime+dt*2.4)%(24*60);const hh=String(Math.floor(gameTime/60)).padStart(2,'0'),mm=String(Math.floor(gameTime%60)).padStart(2,'0');clockEl.textContent=`${hh}:${mm}`;
 let forward=(keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0)-joy.y;let side=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0)+joy.x;const mag=Math.hypot(forward,side);if(mag>1){forward/=mag;side/=mag;}const speed=(running||keys.shift?8:4.4);const dir=new THREE.Vector3(Math.sin(yaw),0,Math.cos(yaw));const right=new THREE.Vector3(dir.z,0,-dir.x);player.position.addScaledVector(dir,forward*speed*dt);player.position.addScaledVector(right,side*speed*dt);player.position.x=THREE.MathUtils.clamp(player.position.x,-105,105);player.position.z=THREE.MathUtils.clamp(player.position.z,-105,105);if(mag>.08)player.rotation.y=Math.atan2(side,forward)+yaw;
 // NPCs vagueiam em percursos locais e afastam-se do jogador.
 for(const p of pedestrians){const a=elapsed*p.speed*.35+p.phase;const tx=p.origin.x+Math.sin(a)*3.2,tz=p.origin.z+Math.cos(a*.8)*2.3;const dx=tx-p.group.position.x,dz=tz-p.group.position.z;const l=Math.hypot(dx,dz)||1;p.group.position.x+=dx/l*p.speed*dt;p.group.position.z+=dz/l*p.speed*dt;if(l>.2)p.group.rotation.y=Math.atan2(dx,dz);const pd=Math.hypot(player.position.x-p.group.position.x,player.position.z-p.group.position.z);if(pd<1.5){p.group.position.x+=Math.sign(p.group.position.x-player.position.x)*dt*1.2;p.group.position.z+=Math.sign(p.group.position.z-player.position.z)*dt*1.2;}}
 // trânsito com travagem por proximidade do jogador e peões.
 for(const v of vehicles){const g=v.group;let stop=false;for(const p of pedestrians){if(Math.hypot(g.position.x-p.group.position.x,g.position.z-p.group.position.z)<3.2)stop=true;}if(Math.hypot(g.position.x-player.position.x,g.position.z-player.position.z)<4.2)stop=true;if(stop)v.stopped=Math.min(1,v.stopped+dt*2);else v.stopped=Math.max(0,v.stopped-dt*1.5);g.position.z+=v.speed*(1-v.stopped)*dt*(v.baseX<0?1:-1);if(g.position.z>108)g.position.z=-108;if(g.position.z< -108)g.position.z=108;}
 // câmara de seguimento amortecida
 const target=new THREE.Vector3(player.position.x-Math.sin(yaw)*8,player.position.y+4.2+pitch*3,player.position.z-Math.cos(yaw)*8);camera.position.lerp(target,1-Math.exp(-5.5*dt));const look=new THREE.Vector3(player.position.x,1.5,player.position.z);camera.lookAt(look);
 // descobrir ponto de interacção mais próximo
 nearby=null;let best=5.2;for(const b of buildingSpots){const d=Math.hypot(player.position.x-b.x,player.position.z-b.z);if(d<best){best=d;nearby={kind:'building',name:b.name};}}for(const p of pedestrians){const d=Math.hypot(player.position.x-p.group.position.x,player.position.z-p.group.position.z);if(d<best){best=d;nearby={kind:'person'};}}for(const v of vehicles){const d=Math.hypot(player.position.x-v.group.position.x,player.position.z-v.group.position.z);if(d<best){best=d;nearby={kind:'vehicle'};}}
 const panel=document.querySelector('#interaction');if(nearby){panel.classList.remove('hidden');document.querySelector('#interaction-title').textContent=nearby.name|| (nearby.kind==='person'?'Morador do bairro':'Veículo');document.querySelector('#interaction-desc').textContent='Toca em interagir para iniciar uma acção.';}else panel.classList.add('hidden');
}
function animate(){const dt=Math.min(clock.getDelta(),.05);update(dt);renderer.render(scene,camera);}
renderer.setAnimationLoop(animate);
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));});
// VR: só aparece funcional em navegador/dispositivo que suporte WebXR immersive-vr.
document.querySelector('#vr-btn').addEventListener('click',async()=>{if(!navigator.xr){toast('Este dispositivo/navegador não disponibiliza WebXR.');return;}try{const ok=await navigator.xr.isSessionSupported('immersive-vr');if(!ok){toast('VR não suportado neste dispositivo.');return;}const session=await navigator.xr.requestSession('immersive-vr',{optionalFeatures:['local-floor','bounded-floor','hand-tracking']});await renderer.xr.setSession(session);toast('Modo VR activado.');}catch(e){toast('Não foi possível iniciar VR neste navegador.');}});
setTimeout(()=>{const l=document.querySelector('#loading');l.style.opacity='0';setTimeout(()=>l.remove(),550);},2600);
