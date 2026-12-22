export function createBackShield(THREE) {
  const group = new THREE.Group();
  const layers = [
    [0.56,0.09,0xb72b38,0],
    [0.44,0.095,0xe8e9ed,0.055],
    [0.31,0.10,0xb72b38,0.11],
    [0.18,0.105,0xe8e9ed,0.165]
  ];
  for(const [radius,depth,color,z] of layers){
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius,radius,depth,64),new THREE.MeshStandardMaterial({color,metalness:0.45,roughness:0.32}));
    mesh.rotation.x = Math.PI/2; mesh.position.z=z; mesh.castShadow=true; group.add(mesh);
  }
  const star = new THREE.Mesh(new THREE.OctahedronGeometry(0.105,0),new THREE.MeshStandardMaterial({color:0x174a91,metalness:0.55,roughness:0.25}));
  star.position.z=0.23; star.castShadow=true; group.add(star);
  group.name='CaptainAmericaShield_BackMount';
  return group;
}
