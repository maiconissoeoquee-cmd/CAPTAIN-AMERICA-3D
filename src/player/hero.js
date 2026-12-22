import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.170.0/examples/jsm/loaders/GLTFLoader.js';
import { createBackShield } from './shield.js';

export async function createHero(THREE, scene) {
  const root = new THREE.Group();
  root.position.set(0,0,8);
  scene.add(root);
  const loader = new GLTFLoader();
  try {
    const gltf = await loader.loadAsync('./assets/characters/captain-america.glb');
    const model = gltf.scene;
    const bounds = new THREE.Box3().setFromObject(model);
    const size = bounds.getSize(new THREE.Vector3());
    const scale = 2.15 / Math.max(size.y, 0.001);
    model.scale.setScalar(scale);
    const scaledBounds = new THREE.Box3().setFromObject(model);
    model.position.y -= scaledBounds.min.y;
    model.traverse(o => { if(o.isMesh){o.castShadow=true;o.receiveShadow=true;} });
    root.add(model);
    root.userData.modelLoaded = true;
    document.querySelector('#status').textContent = 'Capitão América carregado na cidade.';
  } catch (error) {
    console.warn('Modelo GLB ainda não foi encontrado no caminho assets/characters/captain-america.glb', error);
    const blue = new THREE.MeshStandardMaterial({color:0x174a91,roughness:0.7});
    const red = new THREE.MeshStandardMaterial({color:0xb72b38,roughness:0.65});
    const skin = new THREE.MeshStandardMaterial({color:0xd2a17f});
    const part=(geo,mat,x,y,z)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=true;root.add(m);return m;};
    part(new THREE.CylinderGeometry(.42,.5,1.15,12),blue,0,1.35,0);
    part(new THREE.SphereGeometry(.29,12,10),skin,0,2.12,0);
    part(new THREE.BoxGeometry(.82,.16,.22),red,0,1.85,0);
    for(const s of [-1,1]){part(new THREE.CapsuleGeometry(.16,.65,4,8),blue,s*.57,1.35,0);part(new THREE.CapsuleGeometry(.17,.72,4,8),blue,s*.23,.48,0);}
  }
  const shield = createBackShield(THREE);
  shield.position.set(0,1.35,0.34);
  shield.rotation.set(Math.PI/2,0,0);
  root.add(shield);
  root.userData.shield = shield;
  return root;
}
