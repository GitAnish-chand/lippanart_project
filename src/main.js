import { initScene } from './components/scene.js';
import { loadModel } from './components/modelLoader.js';
import { createNavbar } from "./components/navbar.js";
import { createLatestCollection } from './components/latestCollection.js';
import { createLoginAndFooter } from './components/login_footer.js';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

// 1️⃣ Initialize scene, camera, renderer
const { scene, camera, renderer } = initScene();

// 2️⃣ Show loader first
const loaderDiv = document.getElementById('loader');

// 3️⃣ Load model first
loadModel(scene, './src/models/jewellery.glb', (model) => {
    console.log('Model loaded:', model);

    // Optional: adjust scale/position
    model.scale.set(3, 3, 3);
    model.position.set(0, -1, 0);

    // Remove loader after model is ready
    if (loaderDiv && loaderDiv.parentNode) {
        loaderDiv.parentNode.removeChild(loaderDiv);
    }

    // 4️⃣ Initialize other important things **after model is loaded**
    initPage();
});

function initPage() {
    // Add navbar
    createNavbar();

    // Add latest collection
    createLatestCollection();
    createLoginAndFooter();

    // Overlay hero text
    const heroText = document.getElementById('hero-text');
    heroText.style.transition = "opacity 0.8s ease";
    heroText.style.opacity = 1;
    heroText.style.pointerEvents = 'auto';

    const pageContent = document.getElementById('page-content');

    // Scroll-to-hide hero text
    window.addEventListener('scroll', () => {
        if (window.scrollY >= pageContent.offsetTop) {
            heroText.style.opacity = 0;
            heroText.style.pointerEvents = 'none';
        } else {
            heroText.style.opacity = 1;
            heroText.style.pointerEvents = 'auto';
        }
    });

    // Add OrbitControls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enablePan = false;
    controls.minDistance = 2;
    controls.maxDistance = 10;
    controls.zoomSpeed = 1.2;
    controls.enableZoom = false;

    // Scroll wheel to zoom
    window.addEventListener("wheel", (e) => {
        camera.position.z += e.deltaY * 0.01; 
        if (camera.position.z < 2) camera.position.z = 10;
        if (camera.position.z > 10) camera.position.z = 2;
    });

    // Start animation loop
    animate();
}

// 5️⃣ Animate function
function animate() {
    requestAnimationFrame(animate);

    scene.traverse((obj) => {
        if (obj.isMesh) obj.rotation.y += 0.005;
        if (obj.isMesh) obj.rotation.x += 0.005;
    });

    renderer.render(scene, camera);
}
