import * as THREE from "../js/three.module.js";
export default function E03 (x, y, z) {
// ARBOLITOS PEQUEÑOS - NUEVAS POSICIONES
var materialTroncoPequeno = new THREE.MeshPhongMaterial({
    color: 0x6B3E26
});

var materialArbolPequeno = new THREE.MeshPhongMaterial({
    color: 0x26734D
});
   
// ÁRBOL PEQUEÑO 1
var troncoPequeno1 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.35, 0.45, 2, 8),
    materialTroncoPequeno
);
troncoPequeno1.position.set(-34, 1, 0);
//scene.add(troncoPequeno1);
var copaPequena1 = new THREE.Mesh(
    new THREE.ConeGeometry(2.3, 4, 8),
    materialArbolPequeno
);
copaPequena1.position.set(-34, 4, 0);
//scene.add(copaPequena1);

// ÁRBOL PEQUEÑO 2
var troncoPequeno2 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.35, 0.45, 2, 8),
    materialTroncoPequeno
);
troncoPequeno2.position.set(34, 1, 0);
//scene.add(troncoPequeno2);
var copaPequena2 = new THREE.Mesh(
    new THREE.ConeGeometry(2.3, 4, 8),
    materialArbolPequeno
);
copaPequena2.position.set(34, 4, 0);
//scene.add(copaPequena2);

// ÁRBOL PEQUEÑO 3
var troncoPequeno3 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.35, 0.45, 2, 8),
    materialTroncoPequeno
);
troncoPequeno3.position.set(-10, 1, -33);
//scene.add(troncoPequeno3);
var copaPequena3 = new THREE.Mesh(
    new THREE.ConeGeometry(2.3, 4, 8),
    materialArbolPequeno
);
copaPequena3.position.set(-10, 4, -33);
//scene.add(copaPequena3);

// ÁRBOL PEQUEÑO 4
var troncoPequeno4 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.35, 0.45, 2, 8),
    materialTroncoPequeno
);
troncoPequeno4.position.set(10, 1, -33);
//scene.add(troncoPequeno4);
var copaPequena4 = new THREE.Mesh(
    new THREE.ConeGeometry(2.3, 4, 8),
    materialArbolPequeno
);
copaPequena4.position.set(10, 4, -33);
//scene.add(copaPequena4);

// ÁRBOL PEQUEÑO 5
var troncoPequeno4 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.35, 0.45, 2, 8),
    materialTroncoPequeno
);
troncoPequeno4.position.set(20, 1, 33);
//scene.add(troncoPequeno4);
var copaPequena4 = new THREE.Mesh(
    new THREE.ConeGeometry(2.3, 4, 8),
    materialArbolPequeno
);
copaPequena4.position.set(20, 4, 33);
//scene.add(copaPequena4);

// ÁRBOL PEQUEÑO 6

var troncoPequeno3 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.35, 0.45, 2, 8),
    materialTroncoPequeno
);
troncoPequeno3.position.set(-10, 1, 33);
//scene.add(troncoPequeno3);
var copaPequena3 = new THREE.Mesh(
    new THREE.ConeGeometry(2.3, 4, 8),
    materialArbolPequeno
);
copaPequena3.position.set(-10, 4, 33);
//scene.add(copaPequena3);

    const pinosGroup = new THREE.Group();
    pinosGroup.add(copaPequena1,troncoPequeno1,copaPequena2,troncoPequeno2,copaPequena3,troncoPequeno3,copaPequena4,troncoPequeno4);
    pinosGroup.position.set(x, y, z);
    return pinosGroup;
}