import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x91b7d4);
scene.fog = new THREE.Fog(0x91b7d4, 28, 100);
const camera = new THREE.PerspectiveCamera(65, innerWidth / innerHeight, .1, 180);
const renderer = new THREE.WebGLRenderer({antialias:true, powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.7)); renderer.setSize(innerWidth,innerHeight); renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap; document.body.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xdceeff,0x425064,2));
const sun=new THREE.DirectionalLight(0xffffff,2.2); sun.position.set(-12,22,10); sun.castShadow=true; sun.shadow.mapSize.set(1024,1024); scene.add(sun);
const ground=new THREE.Mesh(new THREE.PlaneGeometry(150,150),new THREE.MeshStandardMaterial({color:0x536b57,roughness:1})); ground.rotation.x=-Math.PI/2; ground.receiveShadow=true; scene.add(ground);
const grid=new THREE.GridHelper(100,50,0x829b82,0x718a71); grid.position.y=.012; scene.add(grid);
// Training-yard buildings and cover blocks.
for(let i=0;i<18;i++){const h=5+Math.random()*13;const b=new THREE.Mesh(new THREE.BoxGeometry(5,h,5),new THREE.MeshStandardMaterial({color:i%2?0x536276:0x68798a,roughness:.9}));const a=i/18*Math.PI*2;b.position.set(Math.cos(a)*28,h/2-0.02,Math.sin(a)*28);b.castShadow=true;b.receiveShadow=true;scene.add(b)}
for(let i=0;i<12;i++){const box=new THREE.Mesh(new THREE.BoxGeometry(2.5,1.5,2.5),new THREE.MeshStandardMaterial({color:0x7b8790}));box.position.set((Math.random()-.5)*24,.75,(Math.random()-.5)*24);box.castShadow=true;box.receiveShadow=true;scene.add(box)}
// Original low-poly hero placeholder, built from meshes so the prototype runs without external assets.
const hero=new THREE.Group();scene.add(hero);
const blue=new THREE.MeshStandardMaterial({color:0x174a91,roughness:.7});const red=new THREE.MeshStandardMaterial({color:0xb72b38,roughness:.65});const skin=new THREE.MeshStandardMaterial({color:0xd2a17f});const silver=new THREE.MeshStandardMaterial({color:0xbfc9d2,metalness:.75,roughness:.25});
function part(g,geo,mat,x,y,z){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;g.add(m);return m}
part(hero,new THREE.CylinderGeometry(.42,.5,1.15,8),blue,0,1.35,0);part(hero,new THREE.SphereGeometry(.29,12,10),skin,0,2.12,0);part(hero,new THREE.BoxGeometry(.82,.16,.22),red,0,1.85,0);
for(const s of [-1,1]){part(hero,new THREE.CapsuleGeometry(.16,.65,4,8),blue,s*.57,1.35,0);part(hero,new THREE.CapsuleGeometry(.17,.72,4,8),blue,s*.23,.48,0);part(hero,new THREE.BoxGeometry(.22,.22,.42),red,s*.23,.12,.08)}
// Helmet wings and chest star.
part(hero,new THREE.ConeGeometry(.12,.25,5),silver,0,2.42,0);const star=part(hero,new THREE.OctahedronGeometry(.17),silver,0,1.42,.43);
// Round shield on left arm; thrown shield is a separate spinning disc.
const shield=new THREE.Group();hero.add(shield);shield.position.set(-.72,1.42,.12);shield.rotation.y=-.25;
function disc(r,depth,mat,z){const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,depth,48),mat);m.rotation.x=Math.PI/2;m.position.z=z;m.castShadow=true;return m}
shield.add(disc(.52,.12,red,0));shield.add(disc(.39,.13,silver,.075));shield.add(disc(.27,.14,red,.15));shield.add(disc(.13,.15,silver,.225));shield.add(part(shield,new THREE.CylinderGeometry(.055,.055,.025,12),new THREE.MeshStandardMaterial({color:0x174a91}),.32));
const keys=new Set(), move={forward:false,back:false,left:false,right:false};let vertical=0,throwing=null;
addEventListener('keydown',e=>{keys.add(e.code);});addEventListener('keyup',e=>keys.delete(e.code));
document.querySelectorAll('[data-move]').forEach(btn=>{const k=btn.dataset.move;const down=e=>{e.preventDefault();move[k]=true};const up=e=>{e.preventDefault();move[k]=false};btn.addEventListener('pointerdown',down);btn.addEventListener('pointerup',up);btn.addEventListener('pointerleave',up);btn.addEventListener('pointercancel',up)});
function throwShield(){if(throwing)return;hero.remove(shield);scene.add(shield);shield.position.copy(hero.position).add(new THREE.Vector3(-.7,1.4,0));shield.rotation.set(0,0,0);throwing={t:0,start:shield.position.clone()};document.querySelector('#status').textContent='Escudo lançado!'}
document.querySelector('#throw').addEventListener('pointerdown',e=>{e.preventDefault();throwShield()});
function jump(){if(hero.position.y<.02)vertical=7.5}document.querySelector('#jump').addEventListener('pointerdown',e=>{e.preventDefault();jump()});
const clock=new THREE.Clock();
function animate(){requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.04);const f=move.forward||keys.has('KeyW')||keys.has('ArrowUp'),b=move.back||keys.has('KeyS')||keys.has('ArrowDown'),l=move.left||keys.has('KeyA')||keys.has('ArrowLeft'),r=move.right||keys.has('KeyD')||keys.has('ArrowRight');const dir=new THREE.Vector3((r?1:0)-(l?1:0),0,(b?1:0)-(f?1:0));if(dir.lengthSq()){dir.normalize();hero.position.addScaledVector(dir,7*dt);hero.rotation.y=Math.atan2(dir.x,dir.z)}vertical-=18*dt;hero.position.y=Math.max(0,hero.position.y+vertical*dt);if(hero.position.y===0)vertical=0;
if(throwing){throwing.t+=dt;shield.position.add(new THREE.Vector3(0,0,-18*dt));shield.rotation.z+=dt*13;if(throwing.t>1.1){scene.remove(shield);hero.add(shield);shield.position.set(-.72,1.42,.12);shield.rotation.set(0,-.25,0);throwing=null;document.querySelector('#status').textContent='Escudo retornou. Continue explorando.'}}
const target=new THREE.Vector3(hero.position.x,hero.position.y+2.2,hero.position.z);const desired=new THREE.Vector3(hero.position.x,hero.position.y+5,hero.position.z+9);camera.position.lerp(desired,.09);camera.lookAt(target);renderer.render(scene,camera)}animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});
