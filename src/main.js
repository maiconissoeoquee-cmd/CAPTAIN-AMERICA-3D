import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
import { createCity } from './world/city.js';
import { createHero } from './player/hero.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x9bb7d4);
scene.fog = new THREE.Fog(0x9bb7d4, 90, 330);
const camera = new THREE.PerspectiveCamera(65, innerWidth / innerHeight, 0.1, 600);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);
scene.add(new THREE.HemisphereLight(0xdceeff, 0x425064, 2));
const sun = new THREE.DirectionalLight(0xffffff, 2.2);
sun.position.set(-45, 75, 35); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); sun.shadow.camera.left = -110; sun.shadow.camera.right = 110; sun.shadow.camera.top = 110; sun.shadow.camera.bottom = -110;
scene.add(sun);
createCity(scene);

const hero = await createHero(THREE, scene);
const keys = new Set();
const move = { forward:false, back:false, left:false, right:false };
let vertical = 0, throwing = null;
addEventListener('keydown', e => keys.add(e.code));
addEventListener('keyup', e => keys.delete(e.code));
document.querySelectorAll('[data-move]').forEach(btn => {
  const k = btn.dataset.move;
  const down = e => { e.preventDefault(); move[k] = true; };
  const up = e => { e.preventDefault(); move[k] = false; };
  btn.addEventListener('pointerdown', down); btn.addEventListener('pointerup', up);
  btn.addEventListener('pointerleave', up); btn.addEventListener('pointercancel', up);
});
function throwShield(){
  if (throwing || !hero.userData.shield) return;
  const shield = hero.userData.shield;
  hero.remove(shield); scene.add(shield);
  const forward = new THREE.Vector3(0,0,-1).applyQuaternion(hero.quaternion);
  shield.position.copy(hero.position).add(new THREE.Vector3(0,1.45,0)).addScaledVector(forward,0.9);
  shield.rotation.set(Math.PI/2,0,0);
  throwing = { shield, start: shield.position.clone(), direction: forward, time: 0 };
  document.querySelector('#status').textContent = 'Escudo lançado!';
}
document.querySelector('#throw').addEventListener('pointerdown', e => { e.preventDefault(); throwShield(); });
document.querySelector('#jump').addEventListener('pointerdown', e => { e.preventDefault(); if(hero.position.y < 0.03) vertical = 7.5; });
const clock = new THREE.Clock();
function animate(){
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.04);
  const f = move.forward || keys.has('KeyW') || keys.has('ArrowUp');
  const b = move.back || keys.has('KeyS') || keys.has('ArrowDown');
  const l = move.left || keys.has('KeyA') || keys.has('ArrowLeft');
  const r = move.right || keys.has('KeyD') || keys.has('ArrowRight');
  const dir = new THREE.Vector3((r?1:0)-(l?1:0),0,(b?1:0)-(f?1:0));
  if(dir.lengthSq()) { dir.normalize(); hero.position.addScaledVector(dir, 8*dt); hero.rotation.y = Math.atan2(dir.x,dir.z)+Math.PI; }
  vertical -= 18*dt; hero.position.y = Math.max(0, hero.position.y + vertical*dt); if(hero.position.y===0) vertical=0;
  if(throwing){
    throwing.time += dt; throwing.shield.position.addScaledVector(throwing.direction, 22*dt); throwing.shield.rotateZ(14*dt);
    if(throwing.time > 0.75){ scene.remove(throwing.shield); hero.add(throwing.shield); throwing.shield.position.set(0,1.35,0.34); throwing.shield.rotation.set(Math.PI/2,0,0); throwing=null; document.querySelector('#status').textContent='Escudo retornou às costas.'; }
  }
  const target = new THREE.Vector3(hero.position.x, hero.position.y+2.1, hero.position.z);
  const desired = new THREE.Vector3(hero.position.x, hero.position.y+5.3, hero.position.z+10.5);
  camera.position.lerp(desired,0.09); camera.lookAt(target);
  renderer.render(scene,camera);
}
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
animate();
