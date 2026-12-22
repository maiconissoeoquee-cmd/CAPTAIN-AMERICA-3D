export function createCity(scene) {
  const THREE = scene.constructor === undefined ? null : null;
  const T = globalThis.THREE;
  // World objects use the Three.js constructors passed through the scene module namespace below.
  return buildCity(scene);
}
function buildCity(scene){
  // Use the constructors attached by main.js at runtime via the imported Three module.
  const T = scene.userData.THREE;
  if(!T) return;
  const ground = new T.Mesh(new T.PlaneGeometry(420,420),new T.MeshStandardMaterial({color:0x536b57,roughness:1}));
  ground.rotation.x=-Math.PI/2; ground.receiveShadow=true; scene.add(ground);
  const roadMat=new T.MeshStandardMaterial({color:0x303943,roughness:0.95});
  const road=(x,z,w,d)=>{const m=new T.Mesh(new T.BoxGeometry(w,.035,d),roadMat);m.position.set(x,.02,z);m.receiveShadow=true;scene.add(m);};
  road(0,0,420,22); road(0,0,22,420); road(-70,0,12,420); road(70,0,12,420); road(0,-70,420,12); road(0,70,420,12);
  const blockMat=[0x68798a,0x7b8790,0x596b7b,0x8b8174].map(color=>new T.MeshStandardMaterial({color,roughness:.9}));
  for(let x=-170;x<=170;x+=28) for(let z=-170;z<=170;z+=28){
    if(Math.abs(x)<18||Math.abs(z)<18||Math.abs(x-70)<10||Math.abs(x+70)<10||Math.abs(z-70)<10||Math.abs(z+70)<10) continue;
    const h=8+Math.random()*25, w=12+Math.random()*7, d=12+Math.random()*7;
    const b=new T.Mesh(new T.BoxGeometry(w,h,d),blockMat[Math.floor(Math.random()*blockMat.length)]);
    b.position.set(x+(Math.random()-.5)*5,h/2,z+(Math.random()-.5)*5);b.castShadow=true;b.receiveShadow=true;scene.add(b);
    const roof=new T.Mesh(new T.BoxGeometry(w*.75,.5,d*.75),new T.MeshStandardMaterial({color:0x414d59}));roof.position.set(b.position.x,h+.25,b.position.z);scene.add(roof);
  }
  const lineMat=new T.MeshStandardMaterial({color:0xe7dfb4});
  for(let i=-190;i<190;i+=12){for(const [x,z,rx,rz] of [[i,.04,4,.16],[.04,i,.16,4]]){const stripe=new T.Mesh(new T.BoxGeometry(rx,.025,rz),lineMat);stripe.position.set(x,.06,z);scene.add(stripe);}}
  const plaza=new T.Mesh(new T.CylinderGeometry(13,13,.25,48),new T.MeshStandardMaterial({color:0x8c969a}));plaza.position.set(0,.12,0);plaza.receiveShadow=true;scene.add(plaza);
  const marker=new T.Mesh(new T.CylinderGeometry(1.4,2.2,7,12),new T.MeshStandardMaterial({color:0x52616d,metalness:.4,roughness:.5}));marker.position.set(0,3.6,0);marker.castShadow=true;scene.add(marker);
  for(const [x,z] of [[-12,-12],[12,-12],[-12,12],[12,12]]){const lamp=new T.Group();const pole=new T.Mesh(new T.CylinderGeometry(.12,.16,5,8),new T.MeshStandardMaterial({color:0x333b44,metalness:.65}));pole.position.y=2.5;lamp.add(pole);const bulb=new T.PointLight(0xffdda0,1.2,18);bulb.position.y=5;lamp.add(bulb);lamp.position.set(x,0,z);scene.add(lamp);}
}
