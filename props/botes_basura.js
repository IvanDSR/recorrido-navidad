import * as THREE from "../js/three.module.js";
export default function E03 (x, y, z) {
    
// MATERIALES
var materialBote = new THREE.MeshPhongMaterial({color: 0x176B45});
var materialTapaBote = new THREE.MeshPhongMaterial({color: 0xB71C1C});
var materialAbertura = new THREE.MeshPhongMaterial({color: 0x292929});

// BOTE 1
var bote = new THREE.Mesh(
    new THREE.CylinderGeometry(0.65, 0.55, 1.6, 12),
    materialBote
);
bote.position.set(34, 0.8, -15);
//scene.add(bote);

var tapaBote = new THREE.Mesh(
    new THREE.CylinderGeometry(0.7, 0.7, 0.2, 12),
    materialTapaBote
);
tapaBote.position.set(34, 1.7, -15);
//scene.add(tapaBote);

var abertura = new THREE.Mesh(
    new THREE.BoxGeometry(0.7, 0.25, 0.08),
    materialAbertura
);
abertura.position.set(34, 1.1, -15.58);
//scene.add(abertura);


    const boteGroup = new THREE.Group();
    boteGroup.add(bote,abertura,tapaBote);
    boteGroup.position.set(x, y, z);
    return boteGroup;
}