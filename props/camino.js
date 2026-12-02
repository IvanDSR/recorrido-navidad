import * as THREE from "../js/three.module.js";
export default function E01 (x, y, z) {
    
// CAMINO
var geometriaCamino = new THREE.BoxGeometry(8, 0.2, 40);
var materialCamino = new THREE.MeshPhongMaterial({
    color: 0xC8B28A
});
var camino = new THREE.Mesh(
    geometriaCamino,
    materialCamino
);
camino.position.set(0, 0.1, 0);
camino.receiveShadow = true;
//scene.add(camino);

    const caminoGroup = new THREE.Group();
    caminoGroup.add(camino);
    caminoGroup.position.set(x, y, z);
    return caminoGroup;
}