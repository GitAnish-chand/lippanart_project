import { initScene } from './components/scene.js';
import { loadModel } from './components/modelLoader.js';
import { createNavbar } from "./components/navbar.js";
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
const { scene, camera, renderer } = initScene();

createNavbar();
// Add OrbitControls
const controls = new OrbitControls(camera, renderer.domElement);

// Optional settings
controls.enableDamping = true;       // smooth movement
controls.dampingFactor = 0.05;
controls.enablePan = false;          // disable panning if you want
controls.minDistance = 2;            // min zoom
controls.maxDistance = 10;           // max zoom
controls.zoomSpeed = 1.2;   

// Load the GLB model
loadModel(scene, './src/models/jewellery.glb', (model) => {
    console.log('Model loaded:', model);
    // Optional: adjust scale or position
    model.scale.set(2, 2, 2);
    model.position.set(0, -1, 0);
});

// Animate loop
function animate() {
    requestAnimationFrame(animate);
    scene.traverse((obj) => {
        if (obj.isMesh) obj.rotation.y += 0.005; // simple rotation
        if (obj.isMesh) obj.rotation.x += 0.005;
    });
    renderer.render(scene, camera);
}

animate();
