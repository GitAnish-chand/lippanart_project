// src/components/modelLoader.js
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
// Optional: Draco compression
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';

export function loadModel(scene, path, onLoaded) {
    const loader = new GLTFLoader();

    // Optional: enable Draco compression
    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath('/draco/'); // path to draco decoder
    loader.setDRACOLoader(dracoLoader);

    loader.load(
        path,
        (gltf) => {
            const model = gltf.scene;
            scene.add(model);
            if (onLoaded) onLoaded(model);
        },
        (xhr) => {
            console.log(`Model ${path} ${Math.round((xhr.loaded / xhr.total) * 100)}% loaded`);
        },
        (error) => {
            console.error('An error happened while loading the model:', error);
        }
    );
}
