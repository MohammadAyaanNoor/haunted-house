import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import GUI from 'lil-gui';
import { Timer } from 'three/examples/jsm/Addons.js';
import { Sky } from 'three/examples/jsm/Addons.js';
const gui = new GUI();

const audio = new Audio('./static/insect-chirping-01-32552.mp3');
audio.play();
// audio.loop = true;


const canvas = document.querySelector('.webgl');

const scene = new THREE.Scene();

const textureLoader = new THREE.TextureLoader();
const floorAlpha = textureLoader.load('./static/floor/alpha.webp')
const floorColorTexture = textureLoader.load('./static/floor/coast_sand_rocks_02_1k/coast_sand_rocks_02_diff_1k.webp')
const floorARMTexture = textureLoader.load('./static/floor/coast_sand_rocks_02_1k/coast_sand_rocks_02_arm_1k.webp')
const floorNormalTexture = textureLoader.load('./static/floor/coast_sand_rocks_02_1k/coast_sand_rocks_02_nor_gl_1k.webp')
const floorDispTexture = textureLoader.load('./static/floor/coast_sand_rocks_02_1k/coast_sand_rocks_02_disp_1k.webp')

floorColorTexture.colorSpace = THREE.SRGBColorSpace

floorColorTexture.repeat.set(8, 8)
floorARMTexture.repeat.set(8, 8)
floorNormalTexture.repeat.set(8, 8)
floorDispTexture.repeat.set(8, 8)

floorColorTexture.wrapS = THREE.RepeatWrapping
floorARMTexture.wrapS = THREE.RepeatWrapping
floorNormalTexture.wrapS = THREE.RepeatWrapping
floorDispTexture.wrapS = THREE.RepeatWrapping

floorColorTexture.wrapT = THREE.RepeatWrapping
floorARMTexture.wrapT = THREE.RepeatWrapping
floorNormalTexture.wrapT = THREE.RepeatWrapping
floorDispTexture.wrapT = THREE.RepeatWrapping

const wallColorTexture = textureLoader.load('./static/wall/wood_peeling_paint_weathered_1k/wood_peeling_paint_weathered_diff_1k.webp')
const wallARMTexture = textureLoader.load('./static/wall/wood_peeling_paint_weathered_1k/wood_peeling_paint_weathered_arm_1k.webp')
const wallNormalTexture = textureLoader.load('./static/wall/wood_peeling_paint_weathered_1k/wood_peeling_paint_weathered_nor_gl_1k.webp')

wallColorTexture.colorSpace = THREE.SRGBColorSpace



wallColorTexture.wrapS = THREE.RepeatWrapping
wallARMTexture.wrapS = THREE.RepeatWrapping
wallNormalTexture.wrapS = THREE.RepeatWrapping


wallColorTexture.wrapT = THREE.RepeatWrapping
wallARMTexture.wrapT = THREE.RepeatWrapping
wallNormalTexture.wrapT = THREE.RepeatWrapping


const roofColorTexture = textureLoader.load('./static/roof/thatch_roof_angled_1k/thatch_roof_angled_diff_1k.webp')
const roofARMTexture = textureLoader.load('./static/roof/thatch_roof_angled_1k/thatch_roof_angled_arm_1k.webp')
const roofNormalTexture = textureLoader.load('./static/roof/thatch_roof_angled_1k/thatch_roof_angled_nor_gl_1k.webp')

roofColorTexture.colorSpace = THREE.SRGBColorSpace

roofColorTexture.repeat.set(8, 1)
roofARMTexture.repeat.set(8, 1)
roofNormalTexture.repeat.set(8, 1)

roofColorTexture.wrapS = THREE.RepeatWrapping
roofARMTexture.wrapS = THREE.RepeatWrapping
roofNormalTexture.wrapS = THREE.RepeatWrapping

const bushColorTexture = textureLoader.load('./static/bush/brown_mud_leaves_01_1k/brown_mud_leaves_01_diff_1k.webp')
const bushARMTexture = textureLoader.load('./static/bush/brown_mud_leaves_01_1k/brown_mud_leaves_01_arm_1k.webp')
const bushNormalTexture = textureLoader.load('./static/bush/brown_mud_leaves_01_1k/brown_mud_leaves_01_nor_gl_1k.webp')

bushColorTexture.colorSpace = THREE.SRGBColorSpace

bushColorTexture.repeat.set(2, 1)
bushARMTexture.repeat.set(2, 1)
bushNormalTexture.repeat.set(2, 1)

bushColorTexture.wrapS = THREE.RepeatWrapping
bushARMTexture.wrapS = THREE.RepeatWrapping
bushNormalTexture.wrapS = THREE.RepeatWrapping

bushColorTexture.wrapT = THREE.RepeatWrapping
bushARMTexture.wrapT = THREE.RepeatWrapping
bushNormalTexture.wrapT = THREE.RepeatWrapping

const graveColorTexture = textureLoader.load('./static/grave/plastered_stone_wall_1k/plastered_stone_wall_diff_1k.webp')
const graveARMTexture = textureLoader.load('./static/grave/plastered_stone_wall_1k/plastered_stone_wall_arm_1k.webp')
const graveNormalTexture = textureLoader.load('./static/grave/plastered_stone_wall_1k/plastered_stone_wall_nor_gl_1k.webp')

graveColorTexture.colorSpace = THREE.SRGBColorSpace

const doorColorTexture = textureLoader.load('./static/door/color.webp')
const doorAlphaTexture = textureLoader.load('./static/door/alpha.webp')
const doorAOTexture = textureLoader.load('./static/door/ambientOcclusion.webp')
const doorHeightTexture = textureLoader.load('./static/door/height.webp')
const doorMetalnessTexture = textureLoader.load('./static/door/metalness.webp')
const doorNormalTexture = textureLoader.load('./static/door/normal.webp')
const doorRoughnessTexture = textureLoader.load('./static/door/roughness.webp')

doorColorTexture.colorSpace = THREE.SRGBColorSpace


const ambientLight = new THREE.AmbientLight('#86cdff', 0.275);
scene.add(ambientLight);

const directionalLight = new THREE.DirectionalLight('#86cdff', 1);
directionalLight.position.set(3, 2, -8);
scene.add(directionalLight);

const ghost1 = new THREE.PointLight('#8800ff', 6);
const ghost2 = new THREE.PointLight('#ff0088', 6);
const ghost3= new THREE.PointLight('#ff0000', 6);

scene.add(ghost1,ghost2,ghost3);



const house = new THREE.Group();
scene.add(house);

const walls = new THREE.Mesh(
  new THREE.BoxGeometry(4,2.5,4),
  new THREE.MeshStandardMaterial({
    map:wallColorTexture,
    aoMap: wallARMTexture,
    roughnessMap:wallARMTexture,
    metalnessMap:wallARMTexture,
    normalMap:wallNormalTexture,

  })
)

walls.position.y = 1.25;
house.add(walls);

const roof = new THREE.Mesh(
  new THREE.ConeGeometry(3.5, 1, 4),
  new THREE.MeshStandardMaterial({
    map:roofColorTexture,
    aoMap: roofARMTexture,
    roughnessMap:roofARMTexture,
    metalnessMap:roofARMTexture,
    normalMap:roofNormalTexture,

  })
)
roof.rotation.y = Math.PI * 0.25
roof.position.y = 2.5 +0.5;
house.add(roof);

const door = new THREE.Mesh(
  new THREE.PlaneGeometry(2.2,2.2,100,100),
  new THREE.MeshStandardMaterial({
    map:doorColorTexture,
    alphaMap:doorAlphaTexture,
    aoMap: doorAOTexture,
    roughnessMap:doorRoughnessTexture,
    metalnessMap:doorMetalnessTexture,
    normalMap:doorNormalTexture,
    displacementMap:doorHeightTexture,
    displacementScale:0.15,
    displacementBias:-0.04,
    transparent:true,
  })
)
door.position.z = 2 + 0.01;
door.position.y = 2.2/2;
house.add(door);

const doorLight = new THREE.PointLight('#ff7d46',6);
doorLight.position.set(0,2.2,2.5);
house.add(doorLight);

const bushGeometry = new THREE.SphereGeometry(1, 16, 16);
const bushMaterial =  new THREE.MeshStandardMaterial({
  color:'greenyellow',
  map:bushColorTexture,
  aoMap: bushARMTexture,
  roughnessMap:bushARMTexture,
  metalnessMap:bushARMTexture,
  normalMap:bushNormalTexture,


})

const bush1 = new THREE.Mesh(bushGeometry, bushMaterial)
bush1.scale.set(0.5, 0.5, 0.5)
bush1.position.set(0.8, 0.2, 2.2)
bush1.rotation.x = -0.75

const bush2 = new THREE.Mesh(bushGeometry, bushMaterial)
bush2.scale.set(0.25, 0.25, 0.25)
bush2.position.set(1.4, 0.1, 2.1)
bush2.rotation.x = -0.75

const bush3 = new THREE.Mesh(bushGeometry, bushMaterial)
bush3.scale.set(0.4, 0.4, 0.4)
bush3.position.set(- 0.8, 0.1, 2.2)
bush3.rotation.x = -0.75

const bush4 = new THREE.Mesh(bushGeometry, bushMaterial)
bush4.scale.set(0.15, 0.15, 0.15)
bush4.position.set(- 1, 0.05, 2.6)
bush4.rotation.x = -0.75

house.add(bush1, bush2, bush3, bush4);

const graves = new THREE.Group()
scene.add(graves);

const graveGeometry = new THREE.BoxGeometry(0.6, 0.8, 0.2)
const graveMaterial = new THREE.MeshStandardMaterial({
  map:graveColorTexture,
  aoMap: graveARMTexture,
  roughnessMap:graveARMTexture,
  metalnessMap:graveARMTexture,
  normalMap:graveNormalTexture,


})

for(let i = 0; i<30; i++){
  const angle = Math.random()*Math.PI *2;
  const radius = 3 + Math.random() * 4;
  const x = Math.sin(angle) * radius;
  const z = Math.cos(angle) * radius;

  const grave = new THREE.Mesh(graveGeometry, graveMaterial)
  grave.position.x = x;
  grave.position.y = Math.random() * 0.4;
  grave.position.z = z;

  grave.rotation.x = (Math.random() -0.5) * 0.4;
  grave.rotation.y = (Math.random() -0.5) * 0.4;
  grave.rotation.z = (Math.random() -0.5) * 0.4;
  graves.add(grave)
}



const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(20,20,100,100),
  new THREE.MeshStandardMaterial({
    side : THREE.DoubleSide,
    alphaMap:floorAlpha,
    transparent:true,
    map: floorColorTexture,
    aoMap: floorARMTexture,
    roughnessMap:floorARMTexture,
    metalnessMap:floorARMTexture,
    normalMap:floorNormalTexture,
    displacementMap:floorDispTexture,
    displacementScale:0.3,
    displacementBias:-0.18,

  })


)
gui.add(floor.material,'displacementScale').min(0).max(1).step(0.001).name('displacementScale')
gui.add(floor.material,'displacementBias').min(-1).max(1).step(0.001).name('displacementBias')


floor.rotation.x = - Math.PI * 0.5;
floor.position.y = 0;
scene.add(floor);

const sizes ={
  width: window.innerWidth,
  height: window.innerHeight
}

window.addEventListener('resize',()=>{
  sizes.width = window.innerWidth;
  sizes.height = window.innerHeight;

  camera.aspect = sizes.width / sizes.height;
  camera.updateProjectionMatrix();

  renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
})

const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100);
camera.position.z = 7;
camera.position.y = 4;
// camera.lookAt(mesh.position);
scene.add(camera);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;

const renderer = new THREE.WebGLRenderer({
  canvas: canvas
})

renderer.setSize(sizes.width, sizes.height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

//Shadows

renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
directionalLight.castShadow = true;
ghost1.castShadow=true;
ghost2.castShadow=true;
ghost3.castShadow=true;
walls.castShadow=true;
walls.receiveShadow = true;
roof.castShadow=true;
floor.receiveShadow = true;

graves.children.forEach(function(grave){
  grave.castShadow = true;
  grave.receiveShadow = true;
})

//Mapping

directionalLight.shadow.mapSize.width = 256;
directionalLight.shadow.mapSize.height = 256;
directionalLight.shadow.camera.top = 8;
directionalLight.shadow.camera.right = 8;
directionalLight.shadow.camera.bottom = -8;
directionalLight.shadow.camera.left = -8;
directionalLight.shadow.camera.near = 1;
directionalLight.shadow.camera.far = 20;

ghost1.shadow.mapSize.width = 256;
ghost1.shadow.mapSize.height = 256;
ghost1.shadow.camera.far = 10;

ghost2.shadow.mapSize.width = 256;
ghost2.shadow.mapSize.height = 256;
ghost2.shadow.camera.far = 10;

ghost3.shadow.mapSize.width = 256;
ghost3.shadow.mapSize.height = 256;
ghost3.shadow.camera.far = 10;

//sky
const sky = new Sky();
sky.scale.setScalar(100);
scene.add(sky);

sky.material.uniforms['turbidity'].value = 10
sky.material.uniforms['rayleigh'].value = 3
sky.material.uniforms['mieCoefficient'].value = 0.1
sky.material.uniforms['mieDirectionalG'].value = 0.95
sky.material.uniforms['sunPosition'].value.set(0.4, -0.038, -0.95)

//fog

// scene.fog = new THREE.Fog('#02343f',1,13);
scene.fog = new THREE.FogExp2('#02343f',0.1);



const timer = new Timer();

function tick(){
  timer.update();
  const elapsedTime = timer.getElapsed();

  const doorLightIntensity = elapsedTime * 2;
  doorLight.intensity = (Math.sin(doorLightIntensity) * Math.sin(doorLightIntensity * 2.34)) + 3

  const ghost1Angle = elapsedTime * 0.5;

  ghost1.position.x = Math.cos(ghost1Angle) * 4;
  ghost1.position.z = Math.sin(ghost1Angle) * 4;
  ghost1.position.y = Math.sin(ghost1Angle) * Math.sin(ghost1Angle * 2.43) * Math.sin(ghost1Angle * 3.45);

  const ghost2Angle = -elapsedTime * 0.38;

  ghost2.position.x = Math.cos(ghost2Angle) * 6;
  ghost2.position.z = Math.sin(ghost2Angle) * 6;
  ghost2.position.y = Math.sin(ghost2Angle) * Math.sin(ghost2Angle * 2.43) * Math.sin(ghost2Angle * 3.45);

  const ghost3Angle = elapsedTime * 0.2;

  ghost3.position.x = Math.cos(ghost3Angle) * 7;
  ghost3.position.z = Math.sin(ghost3Angle) * 7;
  ghost3.position.y = Math.sin(ghost3Angle) * Math.sin(ghost3Angle * 2.43) * Math.sin(ghost3Angle * 3.45);


  controls.update();
  renderer.render(scene, camera);
  window.requestAnimationFrame(tick);
}
tick();