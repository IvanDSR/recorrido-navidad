import * as THREE from "../js/three.module.js";
export default function E03 (x, y, z) {
    
// FAROLES NAVIDEÑOS
// Farol izquierdo 1
var posteFarol1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 3, 0.3),
    new THREE.MeshPhongMaterial({color: 0x4A3426})
);
posteFarol1.position.set(-4.5, 1.5, 10);
//scene.add(posteFarol1);

var luzFarol1 = new THREE.Mesh(
    new THREE.SphereGeometry(0.45, 16, 16),
    new THREE.MeshPhongMaterial({
        color: 0xFFD75A,
        emissive: 0xFFD75A,
        emissiveIntensity: 0.8
    })
);
luzFarol1.position.set(-4.5, 3.2, 10);
//scene.add(luzFarol1);


// Farol derecho 1
var posteFarol2 = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 3, 0.3),
    new THREE.MeshPhongMaterial({color: 0x4A3426})
);
posteFarol2.position.set(4.5, 1.5, 10);
//scene.add(posteFarol2);

var luzFarol2 = new THREE.Mesh(
    new THREE.SphereGeometry(0.45, 16, 16),
    new THREE.MeshPhongMaterial({
        color: 0xFFD75A,
        emissive: 0xFFD75A,
        emissiveIntensity: 0.8
    })
);
luzFarol2.position.set(4.5, 3.2, 10);
//scene.add(luzFarol2);


// Farol izquierdo 2
var posteFarol3 = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 3, 0.3),
    new THREE.MeshPhongMaterial({color: 0x4A3426})
);
posteFarol3.position.set(-4.5, 1.5, -5);
//scene.add(posteFarol3);

var luzFarol3 = new THREE.Mesh(
    new THREE.SphereGeometry(0.45, 16, 16),
    new THREE.MeshPhongMaterial({
        color: 0xFFD75A,
        emissive: 0xFFD75A,
        emissiveIntensity: 0.8
    })
);
luzFarol3.position.set(-4.5, 3.2, -5);
//scene.add(luzFarol3);


// Farol derecho 2
var posteFarol4 = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 3, 0.3),
    new THREE.MeshPhongMaterial({color: 0x4A3426})
);
posteFarol4.position.set(4.5, 1.5, -5);
//scene.add(posteFarol4);

var luzFarol4 = new THREE.Mesh(
    new THREE.SphereGeometry(0.45, 16, 16),
    new THREE.MeshPhongMaterial({
        color: 0xFFD75A,
        emissive: 0xFFD75A,
        emissiveIntensity: 0.8
    })
);
luzFarol4.position.set(4.5, 3.2, -5);
//scene.add(luzFarol4);

    const farosGroup = new THREE.Group();
    farosGroup.add(posteFarol1,posteFarol2,posteFarol3,posteFarol4,luzFarol1,luzFarol2,luzFarol3,luzFarol4);
    farosGroup.position.set(x, y, z);
    return farosGroup;
}