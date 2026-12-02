import * as THREE from "../js/three.module.js";
export default function E01 (x, y, z) {
    

// ===============================
// REGALOS DEBAJO DE LOS ÁRBOLES
// ===============================

// MATERIALES DE LOS REGALOS

var materialRojo = new THREE.MeshPhongMaterial({color: 0xC62828});
var materialVerde = new THREE.MeshPhongMaterial({color: 0x2E7D32});
var materialAzul = new THREE.MeshPhongMaterial({color: 0x1976D2});
var materialDorado = new THREE.MeshPhongMaterial({color: 0xD4A017});
var materialRosa = new THREE.MeshPhongMaterial({color: 0xD85A8A});
var materialMorado = new THREE.MeshPhongMaterial({color: 0x7B3F98});
var materialBlanco = new THREE.MeshPhongMaterial({color: 0xF2F2F2});

var materialListonRojo = new THREE.MeshPhongMaterial({color: 0xE53935});
var materialListonDorado = new THREE.MeshPhongMaterial({color: 0xFFD54F});

// ÁRBOL 1
// REGALO 1
var regalo1 = new THREE.Mesh(
    new THREE.BoxGeometry(2, 1.5, 2),
    materialRojo
);
regalo1.position.set(-27, 0.75, -15);
//scene.add(regalo1);

var liston1 = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 1.55, 2.05),
    materialListonDorado
);
liston1.position.set(-27, 0.75, -15);
//scene.add(liston1);

var liston2 = new THREE.Mesh(
    new THREE.BoxGeometry(2.05, 1.55, 0.3),
    materialListonDorado
);
liston2.position.set(-27, 0.75, -15);
//scene.add(liston2);

// REGALO 2
var regalo2 = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 1.2, 1.5),
    materialVerde
);
regalo2.position.set(-23, 0.6, -14);
//scene.add(regalo2);

var liston3 = new THREE.Mesh(
    new THREE.BoxGeometry(0.25, 1.25, 1.55),
    materialListonRojo
);
liston3.position.set(-23, 0.6, -14);
//scene.add(liston3);

var liston4 = new THREE.Mesh(
    new THREE.BoxGeometry(1.55, 1.25, 0.25),
    materialListonRojo
);
liston4.position.set(-23, 0.6, -14);
//scene.add(liston4);

// REGALO 3
var regalo3 = new THREE.Mesh(
    new THREE.BoxGeometry(1.3, 1, 1.3),
    materialAzul
);
regalo3.position.set(-24, 0.5, -17);
//scene.add(regalo3);

var liston5 = new THREE.Mesh(
    new THREE.BoxGeometry(0.25, 1.05, 1.35),
    materialListonDorado
);
liston5.position.set(-24, 0.5, -17);
//scene.add(liston5);

var liston6 = new THREE.Mesh(
    new THREE.BoxGeometry(1.35, 1.05, 0.25),
    materialListonDorado
);
liston6.position.set(-24, 0.5, -17);
//scene.add(liston6);



// ÁRBOL 2
// REGALO 4
var regalo4 = new THREE.Mesh(
    new THREE.BoxGeometry(2, 1.4, 2),
    materialRosa
);
regalo4.position.set(18, 0.7, -5);
//scene.add(regalo4);

var liston7 = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 1.45, 2.05),
    materialListonRojo
);
liston7.position.set(18, 0.7, -5);
//scene.add(liston7);

var liston8 = new THREE.Mesh(
    new THREE.BoxGeometry(2.05, 1.45, 0.3),
    materialListonRojo
);
liston8.position.set(18, 0.7, -5);
//scene.add(liston8);

// REGALO 5
var regalo5 = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 1.1, 1.5),
    materialDorado
);
regalo5.position.set(22, 0.55, -6);
//scene.add(regalo5);

var liston9 = new THREE.Mesh(
    new THREE.BoxGeometry(0.25, 1.15, 1.55),
    materialListonRojo
);
liston9.position.set(22, 0.55, -6);
//scene.add(liston9);

var liston10 = new THREE.Mesh(
    new THREE.BoxGeometry(1.55, 1.15, 0.25),
    materialListonRojo
);
liston10.position.set(22, 0.55, -6);
//scene.add(liston10);

// REGALO 6
var regalo6 = new THREE.Mesh(
    new THREE.BoxGeometry(1.3, 1, 1.3),
    materialMorado
);
regalo6.position.set(20, 0.5, -8);
//scene.add(regalo6);

var liston11 = new THREE.Mesh(
    new THREE.BoxGeometry(0.25, 1.05, 1.35),
    materialListonDorado
);
liston11.position.set(20, 0.5, -8);
//scene.add(liston11);

var liston12 = new THREE.Mesh(
    new THREE.BoxGeometry(1.35, 1.05, 0.25),
    materialListonDorado
);
liston12.position.set(20, 0.5, -8);
//scene.add(liston12);

// ÁRBOL 3
// REGALO 7
var regalo7 = new THREE.Mesh(
    new THREE.BoxGeometry(2, 1.5, 2),
    materialAzul
);
regalo7.position.set(-22, 0.75, 15);
//scene.add(regalo7);

var liston13 = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 1.55, 2.05),
    materialListonDorado
);
liston13.position.set(-22, 0.75, 15);
//scene.add(liston13);

var liston14 = new THREE.Mesh(
    new THREE.BoxGeometry(2.05, 1.55, 0.3),
    materialListonDorado
);
liston14.position.set(-22, 0.75, 15);
//scene.add(liston14);

// REGALO 8
var regalo8 = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 1.2, 1.5),
    materialRojo
);
regalo8.position.set(-18, 0.6, 14);
//scene.add(regalo8);

var liston15 = new THREE.Mesh(
    new THREE.BoxGeometry(0.25, 1.25, 1.55),
    materialListonDorado
);
liston15.position.set(-18, 0.6, 14);
//scene.add(liston15);

var liston16 = new THREE.Mesh(
    new THREE.BoxGeometry(1.55, 1.25, 0.25),
    materialListonDorado
);
liston16.position.set(-18, 0.6, 14);
//scene.add(liston16);


// REGALO 9
var regalo9 = new THREE.Mesh(
    new THREE.BoxGeometry(1.3, 1, 1.3),
    materialBlanco
);
regalo9.position.set(-20, 0.5, 18);
//scene.add(regalo9);

var liston17 = new THREE.Mesh(
    new THREE.BoxGeometry(0.25, 1.05, 1.35),
    materialListonRojo
);
liston17.position.set(-20, 0.5, 18);
//scene.add(liston17);

var liston18 = new THREE.Mesh(
    new THREE.BoxGeometry(1.35, 1.05, 0.25),
    materialListonRojo
);
liston18.position.set(-20, 0.5, 18);
//scene.add(liston18);

// ÁRBOL 4
// REGALO 10
var regalo10 = new THREE.Mesh(
    new THREE.BoxGeometry(2, 1.5, 2),
    materialVerde
);
regalo10.position.set(15, 0.75, 15);
//scene.add(regalo10);

var liston19 = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 1.55, 2.05),
    materialListonRojo
);
liston19.position.set(15, 0.75, 15);
//scene.add(liston19);

var liston20 = new THREE.Mesh(
    new THREE.BoxGeometry(2.05, 1.55, 0.3),
    materialListonRojo
);
liston20.position.set(15, 0.75, 15);
//scene.add(liston20);


// REGALO 11
var regalo11 = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 1.2, 1.5),
    materialRosa
);
regalo11.position.set(19, 0.6, 14);
//scene.add(regalo11);

var liston21 = new THREE.Mesh(
    new THREE.BoxGeometry(0.25, 1.25, 1.55),
    materialListonDorado
);
liston21.position.set(19, 0.6, 14);
//scene.add(liston21);

var liston22 = new THREE.Mesh(
    new THREE.BoxGeometry(1.55, 1.25, 0.25),
    materialListonDorado
);
liston22.position.set(19, 0.6, 14);
//scene.add(liston22);


// REGALO 12
var regalo12 = new THREE.Mesh(
    new THREE.BoxGeometry(1.3, 1, 1.3),
    materialDorado
);
regalo12.position.set(17, 0.5, 18);
//scene.add(regalo12);

var liston23 = new THREE.Mesh(
    new THREE.BoxGeometry(0.25, 1.05, 1.35),
    materialListonRojo
);
liston23.position.set(17, 0.5, 18);
//scene.add(liston23);

var liston24 = new THREE.Mesh(
    new THREE.BoxGeometry(1.35, 1.05, 0.25),
    materialListonRojo
);
liston24.position.set(17, 0.5, 18);
//scene.add(liston24);


    const regaloGroup = new THREE.Group();
    regaloGroup.add(regalo1, liston1, liston2,
    regalo2, liston3, liston4,
    regalo3, liston5, liston6,
    regalo4, liston7, liston8,
    regalo5, liston9, liston10,
    regalo6, liston11, liston12,
    regalo7, liston13, liston14,
    regalo8, liston15, liston16,
    regalo9, liston17, liston18,
    regalo10, liston19, liston20,
    regalo11, liston21, liston22,
    regalo12, liston23, liston24);
    regaloGroup.position.set(x, y, z);
    return regaloGroup;
}