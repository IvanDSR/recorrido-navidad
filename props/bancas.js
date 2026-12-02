import * as THREE from "../js/three.module.js";
export default function E01 (x, y, z) {
    
// BANCAS NAVIDEÑAS
var materialBanca = new THREE.MeshPhongMaterial({
    color: 0x6B4226
});

// BANCA 1 - HACIA ENFRENTE
var asientoBanca1 = new THREE.Mesh(
    new THREE.BoxGeometry(5, 0.35, 1),
    materialBanca
);
asientoBanca1.position.set(-8, 1.2, 10);
//scene.add(asientoBanca1);

var respaldoBanca1 = new THREE.Mesh(
    new THREE.BoxGeometry(5, 1.6, 0.3),
    materialBanca
);
respaldoBanca1.position.set(-8, 1.9, 10.35);
//scene.add(respaldoBanca1);

var pataBanca1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.35, 1.2, 0.35),
    materialBanca
);
pataBanca1.position.set(-9.2, 0.6, 10);
//scene.add(pataBanca1);

var pataBanca2 = new THREE.Mesh(
    new THREE.BoxGeometry(0.35, 1.2, 0.35),
    materialBanca
);
pataBanca2.position.set(-6.8, 0.6, 10);
//scene.add(pataBanca2);

// BANCA 2 - LATERAL
var asientoBanca2 = new THREE.Mesh(
    new THREE.BoxGeometry(1, 0.35, 5),
    materialBanca
);
asientoBanca2.position.set(8, 1.2, 8);
//scene.add(asientoBanca2);

var respaldoBanca2 = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 1.6, 5),
    materialBanca
);
respaldoBanca2.position.set(8.35, 1.9, 8);
//scene.add(respaldoBanca2);

var pataBanca3 = new THREE.Mesh(
    new THREE.BoxGeometry(0.35, 1.2, 0.35),
    materialBanca
);
pataBanca3.position.set(8, 0.6, 6.8);
//scene.add(pataBanca3);

var pataBanca4 = new THREE.Mesh(
    new THREE.BoxGeometry(0.35, 1.2, 0.35),
    materialBanca
);
pataBanca4.position.set(8, 0.6, 9.2);
//scene.add(pataBanca4);

// BANCA 3 - LATERAL
var asientoBanca4 = new THREE.Mesh(
    new THREE.BoxGeometry(1, 0.35, 5),
    materialBanca
);
asientoBanca4.position.set(-27, 1.2, -5);
//scene.add(asientoBanca4);

var respaldoBanca4 = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 1.6, 5),
    materialBanca
);
respaldoBanca4.position.set(-27.35, 1.9, -5);
//scene.add(respaldoBanca4);

var pataBanca7 = new THREE.Mesh(
    new THREE.BoxGeometry(0.35, 1.2, 0.35),
    materialBanca
);
pataBanca7.position.set(-27, 0.6, -6.2);
//scene.add(pataBanca7);

var pataBanca8 = new THREE.Mesh(
    new THREE.BoxGeometry(0.35, 1.2, 0.35),
    materialBanca
);
pataBanca8.position.set(-27, 0.6, -3.8);
//scene.add(pataBanca8);

// BANCA 4 - LATERAL
var asientoBanca7 = new THREE.Mesh(
    new THREE.BoxGeometry(1, 0.35, 5),
    materialBanca
);
asientoBanca7.position.set(27, 1.2, -5);
//scene.add(asientoBanca7);

var respaldoBanca7 = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 1.6, 5),
    materialBanca
);
respaldoBanca7.position.set(27.35, 1.9, -5);
//scene.add(respaldoBanca7);

var pataBanca13 = new THREE.Mesh(
    new THREE.BoxGeometry(0.35, 1.2, 0.35),
    materialBanca
);
pataBanca13.position.set(27, 0.6, -6.2);
//scene.add(pataBanca13);

var pataBanca14 = new THREE.Mesh(
    new THREE.BoxGeometry(0.35, 1.2, 0.35),
    materialBanca
);
pataBanca14.position.set(27, 0.6, -3.8);
//scene.add(pataBanca14);

    const bancaGroup = new THREE.Group();
    bancaGroup.add(asientoBanca1,asientoBanca2,asientoBanca4,asientoBanca7,respaldoBanca1,respaldoBanca2,respaldoBanca4,respaldoBanca7,pataBanca1,pataBanca2,pataBanca3,pataBanca4,pataBanca7,pataBanca8,pataBanca13,pataBanca14);
    bancaGroup.position.set(x, y, z);
    return bancaGroup;
}