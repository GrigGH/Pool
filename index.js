import { Children } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { color, metalness, roughness } from 'three/tsl'


//Scene and camera
const scene = new THREE.Scene()




const camera = new THREE.PerspectiveCamera(
    75, 
    window.innerWidth / window.innerHeight,
    0.1,
    100
)

camera.position.z = 8.25
camera.position.y = 3.5
camera.position.x = 0



// Light 
const ambientLight = new THREE.AmbientLight('white', 0.5)
scene.add(ambientLight)

const pointLight = new THREE.PointLight(0xffffff, 1);
pointLight.position.set(3, 5, 5);
scene.add(pointLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 1);
dirLight.castShadow = true;
dirLight.position.set(3, 5, 2);
scene.add(dirLight);


//Renderer and material
const renderer = new THREE.WebGLRenderer()
renderer.setSize(window.innerWidth, window.innerHeight)

document.body.appendChild(renderer.domElement)








const circle = new THREE.Mesh(
    new THREE.CylinderGeometry(
        5, 3, 1, 12
    ),
    new THREE.MeshStandardMaterial({
        color: 'gray'
    })
)
// scene.add(circle)
circle.position.z = -0.5
circle.rotation.x = Math.PI / 2

const edges = new THREE.EdgesGeometry(circle.geometry); 
const line = new THREE.LineSegments(
    edges,
    new THREE.LineBasicMaterial({ color: 0x000000, linewidth: 1}) 
);
circle.add(line); 

const frame = new THREE.Mesh(
    new THREE.TorusGeometry(5, 0.05, 16, 12), 
    new THREE.MeshStandardMaterial({ color: 'black' })
);
frame.rotation.x = Math.PI;
frame.position.z = 0.01; 
// scene.add(frame);

const planeCircle = new THREE.Mesh(
    new THREE.CircleGeometry(
        5, 12
    ),
    new THREE.MeshStandardMaterial({
        color: 'white'
    })
)
// scene.add(planeCircle)
planeCircle.position.z=0.03





const donut = new THREE.Mesh(
    new THREE.TorusGeometry(
        0.09, 0.04, 360, 1500
    ),
new THREE.MeshPhysicalMaterial({
     color: "#575757be", 
        metalness: 0.55,
        roughness: 0.1,  


})
)





const cone = new THREE.Mesh(
    new THREE.ConeGeometry(0.04, 4, 300),
    new THREE.MeshPhysicalMaterial({
        color: "gray", 
        metalness: 0.25,
        roughness: 0.05,  
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        envMapIntensity: 1
    })
)


const hand1 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.0001, 3, 4),
    new THREE.MeshPhysicalMaterial({
        color: "gray", 
        metalness: 0.7,
        roughness: 0.05,  
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        envMapIntensity: 1
    })
)
const hand2 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.22, 0.01, 0.4, 4),
    new THREE.MeshPhysicalMaterial({
        color: "gray", 
        metalness: 0.7,
        roughness: 0.05,  
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        envMapIntensity: 1
    })
)
const hand3 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.0001, 2.3, 4),
    new THREE.MeshPhysicalMaterial({
        color: "black", 
        metalness: 1,
        roughness: 0.3,  
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        envMapIntensity: 1
    })
)
const hand4 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.01, 0.7, 4),
    new THREE.MeshPhysicalMaterial({
        color: "black", 
        metalness: 1,
        roughness: 0.3,  
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        envMapIntensity: 1
    })
)


cone.rotation.z = Math.PI /1.75
hand1.rotation.x = Math.PI /4
hand1.rotation.z = Math.PI / 2
hand2.rotation.x = Math.PI / 4
hand2.rotation.z = - Math.PI / 2
hand3.rotation.set(
  0,   
  Math.PI/ 4,          
  0    
)
hand4.rotation.set(
  0,   
  Math.PI/ 4,          
  Math.PI   
)


scene.add(hand3)
scene.add(hand4)

cone.position.set(0.7, 0.1, 2)
hand1.position.set(3.5, 0.4 ,1.92)
hand2.position.set(1.8, 0.4 ,1.92)
donut.position.set(2, 0.4, 2)
hand3.position.set(2, -0.6, 1.52)
hand4.position.set(2, 0.9, 1.52)

const shHour = new THREE.Shape()
shHour.moveTo(0, 1.3)    // top
shHour.lineTo(0.2, 0)    // right
shHour.lineTo(0, -0.5)   // bottom
shHour.lineTo(-0.2, 0)   // left
shHour.lineTo(0, 1.3)    // back to top


const extrudeSettings = {
     
        // steps: 1,
        depth: 0.03,
        bevelEnabled: true,
        bevelThickness: 0.01,
        bevelOffset: 0.01,
        bevelSize: 0.05,
        bevelSegments: 1
}


// Create geometry
const geometry = new THREE.ExtrudeGeometry(shHour, extrudeSettings)
const material = new THREE.MeshPhysicalMaterial({ color: 'gray', roughness: 0.1 })
const rhombus = new THREE.Mesh(geometry, material)

const hourrotationMesh = new THREE.Object3D()
hourrotationMesh.position.set(-1, 0, -0.1)
hourrotationMesh.rotation.z = Math.PI /4

scene.add(hourrotationMesh)
hourrotationMesh.add(rhombus)


const shMinute = new THREE.Shape()
shMinute.moveTo(0, 2)    // top
shMinute.lineTo(0.14, 0)    // right
shMinute.lineTo(0, -0.5)   // bottom
shMinute.lineTo(-0.14, 0)   // left
shMinute.lineTo(0,2)    // back to top


const extrudeSettings1 = {
     
        // steps: 1,
        depth: 0.03,
        bevelEnabled: true,
        bevelThickness: 0.01,
        bevelOffset: 0.01,
        bevelSize: 0.05,
        bevelSegments: 1
}


const geometry1 = new THREE.ExtrudeGeometry(shMinute, extrudeSettings1)
const material1 = new THREE.MeshPhysicalMaterial({ 
    color: 'gray',
    roughness: 0.1,
    metalness: 0.4,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
    reflectivity: 1.0
})
const rhombus1 = new THREE.Mesh(geometry1, material1)

const minrotationMesh = new THREE.Object3D()
minrotationMesh.position.set(-1, 0, -0.07)
minrotationMesh.rotation.z = -Math.PI /4

scene.add(minrotationMesh)
minrotationMesh.add(rhombus1)



const shSecond = new THREE.Mesh(
    new THREE.CylinderGeometry(0.01, 0.035, 2.45, 32),
    new THREE.MeshPhysicalMaterial({
        color: "gray", 
        metalness: 0.7,
        roughness: 0.2,  
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        envMapIntensity: 1.2,
        reflectivity: 1.0
    })
)
shSecond.rotation.x = Math.PI / 2 
shSecond.position.set(0, 0, -0.85)
scene.add(shSecond)


const shDonut = new THREE.Mesh(
    new THREE.CylinderGeometry(0.07, 0.07, 0.1, 30),
    new THREE.MeshPhysicalMaterial({
     color: "#2c2b2bbe", 
        metalness: 1,
        roughness: 0.2,  
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        envMapIntensity: 1.2,
        reflectivity: 0.5
})
)
shDonut.position.set(-1, 0, 0)
shDonut.rotation.x = Math.PI / 2

scene.add(shDonut)

shSecond.rotation.z = Math.PI 

shDonut.add(shSecond)



const clockGeom = new THREE.CylinderGeometry(2.2, 2.2, 0.09, 64, true); 


const clockMaterial = new THREE.MeshPhysicalMaterial({
  color: 'silver',
  metalness: 0.2,
  roughness: 0.2,
  reflectivity: 0.5,
  side: THREE.DoubleSide
});

const clock = new THREE.Mesh(clockGeom, clockMaterial);

clock.rotation.x = Math.PI /2
clock.position.set(-1, 0, -0.2);

scene.add(clock)


const radius = 2.2;
const segments = 32; 
const circleBlue = new THREE.CircleGeometry(radius, segments);

const textureLoader = new THREE.TextureLoader();
const texture = textureLoader.load('img/clockblueimg.png'); 


const frontMaterial = new THREE.MeshBasicMaterial({
    map: texture,
    transparent: true,
    side: THREE.DoubleSide 
});

const circleMesh = new THREE.Mesh(circleBlue, frontMaterial);
circleMesh.position.set(3, 0, -0.12);

const shClock = new THREE.Group()
shClock.add(circleMesh)
shClock.position.set(-4, 0, 0)
scene.add(shClock)

const dateRadius = 2.2;
const dateSegments = 32;
const circleDate = new THREE.CircleGeometry(dateRadius, dateSegments);

const datetexture = new THREE.TextureLoader();
const textureDate = datetexture.load('img/hanwatchDate.jpg')

const dateMaterial = new THREE.MeshBasicMaterial({
    map: textureDate,
    transparent: true,
    side: THREE.DoubleSide 
});

const circleDateMesh = new THREE.Mesh(circleDate, dateMaterial);
circleDateMesh.position.set(-1, 0, -0.125);

scene.add(circleDateMesh)




const shDate = new THREE.Shape();
shDate.moveTo(-0.16, -0.1); // bottom-left
shDate.lineTo(0.16, -0.1);  // bottom-right
shDate.lineTo(0.16, 0.1);   // top-right
shDate.lineTo(-0.16, 0.1);  // top-left
shDate.lineTo(-0.16, -0.1); // back to start (optional)


const extrudeSettings3 = {
     
        // steps: 1,
        depth: 0.03,
        bevelEnabled: true,
        bevelThickness: 0.01,
        bevelOffset: 0.01,
        bevelSize: 0.05,
        bevelSegments: 1
}


const geometry3 = new THREE.ExtrudeGeometry(shDate, extrudeSettings3)
const material3 = new THREE.MeshPhysicalMaterial({ 
    color: 'silver',
    roughness: 0.05,
    metalness: 0.1,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
    reflectivity: 0.5
})
const shSquare = new THREE.Mesh(geometry3, material3)
shSquare.position.set(0.6, 0.03, -0.17)

scene.add(shSquare)






const length = 0.44, width = 0.01;

const tickers = new THREE.Shape();
tickers.moveTo( 0,0 );
tickers.lineTo( 0, width );
tickers.lineTo( length, width );
tickers.lineTo( length, 0 );
tickers.lineTo( 0, 0 );


const extrudeSettings4 = {
	steps: 2,
	depth: 0.01,
	bevelEnabled: true,
	bevelThickness: 0.07,
	bevelSize: 0.1,
	bevelOffset: 0.03,
	bevelSegments: 1
};


// Create geometry
const geometry4 = new THREE.ExtrudeGeometry(tickers, extrudeSettings4)
const material4 = new THREE.MeshPhysicalMaterial({ 
    color: 'silver',
    roughness: 0.1,
    metalness: 0.01,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
    reflectivity: 0.5
})
const shTickers = new THREE.Mesh(geometry4, material4)
shTickers.position.set(-1, -1.9, -0.15)
shTickers.rotation.z = Math.PI /2

scene.add(shTickers)

const shTickers2 = shTickers.clone();
shTickers2.position.set(-2.51, 0, -0.15)
shTickers2.rotation.z = Math.PI 
scene.add(shTickers2)

const shTickers3 = shTickers.clone();
shTickers3.position.set(-1, 1.51, -0.15)
shTickers3.rotation.z = Math.PI / 2
// scene.add(shTickers3)

const shTickers4 = shTickers.clone();
shTickers4.position.set(-1.12, 1.51, -0.15)
shTickers4.rotation.z = Math.PI / 2
// scene.add(shTickers4)

const topTickers = new THREE.Group()
topTickers.add(shTickers3, shTickers4)
topTickers.position.set(0.05, 0, 0)
scene.add(topTickers)

const shTickers5 = shTickers.clone();
shTickers5.position.set(-2.3, 0.75, -0.15)
shTickers5.rotation.z = Math.PI / 1.2
scene.add(shTickers5)

const shTickers6 = shTickers.clone();
shTickers6.position.set(-1.80, -1.27, -0.15)
shTickers6.rotation.z = Math.PI / -1.5
scene.add(shTickers6)

const shTickers7 = shTickers.clone();
shTickers7.position.set(-2.69, -0.95, -0.15)
shTickers7.rotation.z = Math.PI / 6
scene.add(shTickers7)

const shTickers8 = shTickers.clone();
shTickers8.position.set(-1.77, 1.3, -0.15)
shTickers8.rotation.z = Math.PI / 1.5
scene.add(shTickers8)

const shTickers9 = shTickers.clone();
shTickers9.position.set(-0.05, 1.7, -0.15)
shTickers9.rotation.z = - Math.PI / 1.5
scene.add(shTickers9)

const shTickers10 = shTickers.clone();
shTickers10.position.set(0.65, 1, -0.15)
shTickers10.rotation.z = - Math.PI / 1.22
scene.add(shTickers10)

const shTickers11 = shTickers.clone();
shTickers11.position.set(0.3, -0.72, -0.15)
shTickers11.rotation.z = - Math.PI / 6
scene.add(shTickers11)

const shTickers12 = shTickers.clone();
shTickers12.position.set(-0.25, -1.28, -0.15)
shTickers12.rotation.z = - Math.PI / 3
scene.add(shTickers12)

const clockFrame = new THREE.TorusGeometry(2.4, 0.45, 3, 100); 
const frameMaterial = new THREE.MeshPhysicalMaterial( { 
    color: 'silver',  
    roughness: 0.1,
    metalness: 0.3,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
    reflectivity: 0.5 
}); 
const torus = new THREE.Mesh( clockFrame, frameMaterial ); 

torus.position.set(-1, 0, -0.2)
scene.add( torus );



const glradius = 2;
const glsegments = 64;
const glgeometry = new THREE.CircleGeometry(glradius, glsegments);

const glmaterial = new THREE.MeshPhysicalMaterial({
  color: 0xffffff,
  metalness: 0,
  roughness: 0.01,
  transparent: true,
  opacity: 1,         
  transmission: 1.0, 
  thickness: 0.05,    
  clearcoat: 1,
  clearcoatRoughness: 0,
  side: THREE.DoubleSide,
  depthWrite: false   
});

const glass = new THREE.Mesh(glgeometry, glmaterial);
glass.position.z = 0.2;
glass.position.x = -1;
scene.add(glass);



const miban = new THREE.Shape()

miban.moveTo(-1.2, 0.5);
miban.lineTo(1.2, 0.5);
miban.lineTo(3.5, -0.5);
miban.lineTo(-3.5, -0.5);
miban.lineTo(-1.2, 0.5);

const extrudeSettings6 = {
     
        // steps: 1,
        depth: 0.8,
        bevelEnabled: true,
        bevelThickness: 0.01,
        bevelOffset: 0.01,
        bevelSize: 0.1,
        bevelSegments: 1
}


const geometry6 = new THREE.ExtrudeGeometry(miban, extrudeSettings6)
const material6 = new THREE.MeshPhysicalMaterial({ 
    color: 'silver',
    roughness: 0.4,
    metalness: 0.7,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
    reflectivity: 1.0
})
const rhombus6 = new THREE.Mesh(geometry6, material6)

rhombus6.rotation.y = Math.PI 
rhombus6.rotation.z = Math.PI / 2
rhombus6.position.set(1.3, 0, -0.3)
scene.add(rhombus6)


const miban1 = new THREE.Shape()

miban1.moveTo(-1.2, 0.5);
miban1.lineTo(1.2, 0.5);
miban1.lineTo(3.5, -0.5);
miban1.lineTo(-3.5, -0.5);
miban1.lineTo(-1.2, 0.5);

const extrudeSettings7 = {
     
        // steps: 1,
        depth: 0.8,
        bevelEnabled: true,
        bevelThickness: 0.01,
        bevelOffset: 0.01,
        bevelSize: 0.1,
        bevelSegments: 1
}


const geometry7 = new THREE.ExtrudeGeometry(miban1, extrudeSettings7)
const material7 = new THREE.MeshPhysicalMaterial({ 
    color: 'silver',
    roughness: 0.4,
    metalness: 0.7,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
    reflectivity: 1.0
})
const rhombus7 = new THREE.Mesh(geometry7, material7)

rhombus7.rotation.y = - Math.PI 
rhombus7.rotation.z = - Math.PI / 2
rhombus7.position.set(-3.3, 0, -0.3)
scene.add(rhombus7)

const chradius = 0.35;
const chheight = 0.2;
const chshape = new THREE.Shape();
chshape.absarc(0, 0, chradius, 0, Math.PI * 2, false);

const chextrudeSettings = {
    depth: chheight,
    bevelEnabled: true,
    bevelThickness: 0.1,  
    bevelSize: 0.1,       
    bevelSegments: 5     
};

const geo = new THREE.ExtrudeGeometry(chshape, chextrudeSettings);
const mat = new THREE.MeshStandardMaterial({ 
    color: 'silver',
    roughness: 0.4,
    metalness: 0.7,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
    reflectivity: 1.0
});
const chcylinder = new THREE.Mesh(geo, mat);
chcylinder.rotation.x = Math.PI / 2; 

chcylinder.rotation.y = Math.PI / 2
chcylinder.position.set(2, 0, -0.7)
scene.add(chcylinder);

//New


const len = 4, wid = 0.6;

const fig = new THREE.Shape();
fig.moveTo(0, 0);
fig.lineTo(0, wid);
fig.lineTo(len, wid);
fig.lineTo(len, 0);
fig.lineTo(0, 0);

const extrOpts = {
	steps: 1,
	depth: 3.3,
	bevelEnabled: true,
	bevelThickness: 0.1,
	bevelSize: 0.1,
	bevelOffset: 0,
	bevelSegments: 1
};

const geo1 = new THREE.ExtrudeGeometry(fig, extrOpts);
const mat1 = new THREE.MeshPhysicalMaterial({ 
    color: 'silver',
    roughness: 0.4,
    metalness: 0.7,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
    reflectivity: 1.0
});
const obj = new THREE.Mesh(geo1, mat1);

obj.rotation.z = Math.PI / 2;
obj.rotation.y = Math.PI / 2;
obj.position.set(-2.65, 0, -1);

scene.add(obj);

const obj1 = obj.clone()
obj1.position.set(-2.65, -4.2, -1)
scene.add(obj1)

const envTexture = new THREE.TextureLoader().load('img/envmap.jpg'); 
envTexture.mapping = THREE.EquirectangularReflectionMapping;
cone.material.envMap = envTexture;
rhombus.material.envMap = envTexture;
rhombus1.material.envMap = envTexture;
shSecond.material.envMap = envTexture;
shDonut.material.envMap = envTexture;
shSquare.material.envMap = envTexture;
shTickers.material.envMap = envTexture;
torus.material.envMap = envTexture;
glass.material.envMap = envTexture;
rhombus6.material.envMap = envTexture;
rhombus7.material.envMap = envTexture;
chcylinder.material.envMap = envTexture;


const group = new THREE.Group();
const group1 = new THREE.Group();
const group2 = new THREE.Group();


group1.add(hand1, hand2)
group2.add(hand3, hand4)



//Post process

const renderPass= new RenderPass(scene, camera)

const bloomPass= new UnrealBloomPass(new THREE.Vector2(window.innerWidth, window.innerHeight),
    0.5,
    0.4,
    1
)

const effectComposer = new EffectComposer(renderer)
effectComposer.addPass(renderPass)
effectComposer.addPass(bloomPass)


//Orbit Controls

const orbControls = new OrbitControls(camera, renderer.domElement)
orbControls.enableDamping = true
orbControls.dampingFactor = 0.05
orbControls.screenSpacePanning = false
orbControls.minDistance = 2
orbControls.maxDistance = 50


const secondTime = 60
const minuteTime = 3600
const hourTime = 86400

const intervals = 30
var counter = 0

function animate(){
    requestAnimationFrame(animate)

    
    const currentDate = new Date();
    const day = currentDate.getDate();

    let currentMinute = currentDate.getMinutes();
    let currentHour = currentDate.getHours();
    let currentSecond = currentDate.getSeconds();

    let elapsedTime = (Date.now() ) / 1000
    counter++

    if(counter % intervals == 0){
        shDonut.rotation.y = - (elapsedTime / secondTime) * 2 * Math.PI
    }

    //let currentSecond = currentDate.getSeconds();
    //currentHour = 23;
    //currentMinute = currentSecond

    let cur = 0.00
    if(currentHour == 23){
        cur =  (11.6 * currentMinute / secondTime)
    }


    circleDateMesh.rotation.z =  THREE.MathUtils.degToRad(11.6 * (31 - day) - cur); //Math.PI - (elapsedTime / secondTime) * 2 * Math.PI
    minrotationMesh.rotation.z = - (elapsedTime / minuteTime) * 2 * Math.PI
    //hourrotationMesh.rotation.z = - (elapsedTime  / hourTime) * 2 * Math.PI
    // chcylinder.rotation.x = - (elapsedTime / secondTime) * 2 * Math.PI
   let hourRotation = ((currentHour % 12) + currentMinute / 60 + currentSecond / 3600) * 30;
   hourrotationMesh.rotation.z = -THREE.MathUtils.degToRad(hourRotation); 


// if(hourrotationMesh == Date.now(23))
    
    orbControls.update()
    renderer.setClearColor('white')
    effectComposer.render() 


}

animate()