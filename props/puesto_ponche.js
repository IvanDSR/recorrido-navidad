import * as THREE from "../js/three.module.js";
export default function E03 (x, y, z) {

// MATERIALES DE LOS TRES PUESTOS
 var materialMaderaPuestos = new THREE.MeshPhongMaterial({color: 0x8B5A2B});
 var materialRojoPuestos = new THREE.MeshPhongMaterial({color: 0xB71C1C});
 var materialVerdePuestos = new THREE.MeshPhongMaterial({color: 0x287A36});
 var materialDoradoPuestos = new THREE.MeshPhongMaterial({color: 0xD6A52A});
    
// PUESTO 1: PONCHE
// Mostrador
var mostradorPonche = new THREE.Mesh(
    new THREE.BoxGeometry(7, 1.2, 2),
    materialMaderaPuestos
);
mostradorPonche.position.set(-27, 0.8, 27);
//scene.add(mostradorPonche);

// Postes
var postePonche1 = new THREE.Mesh(new THREE.BoxGeometry(0.25, 4, 0.25), materialMaderaPuestos);
postePonche1.position.set(-30.3, 2.6, 25.5);
//scene.add(postePonche1);

var postePonche2 = new THREE.Mesh(new THREE.BoxGeometry(0.25, 4, 0.25), materialMaderaPuestos);
postePonche2.position.set(-23.7, 2.6, 25.5);
//scene.add(postePonche2);

var postePonche3 = new THREE.Mesh(new THREE.BoxGeometry(0.25, 4, 0.25), materialMaderaPuestos);
postePonche3.position.set(-30.3, 2.6, 28.5);
//scene.add(postePonche3);

var postePonche4 = new THREE.Mesh(new THREE.BoxGeometry(0.25, 4, 0.25), materialMaderaPuestos);
postePonche4.position.set(-23.7, 2.6, 28.5);
//scene.add(postePonche4);

// Techo
var techoPonche = new THREE.Mesh(
    new THREE.BoxGeometry(8, 0.4, 4),
    materialRojoPuestos
);
techoPonche.position.set(-27, 4.8, 27);
//scene.add(techoPonche);

// Borde del techo
var bordePonche = new THREE.Mesh(
    new THREE.BoxGeometry(8, 0.2, 0.3),
    materialVerdePuestos
);
bordePonche.position.set(-27, 4.55, 29);
//scene.add(bordePonche);

// Olla de barro
var ollaPonche = new THREE.Mesh(
    new THREE.CylinderGeometry(0.8, 0.7, 1.2, 12),
    new THREE.MeshPhongMaterial({color: 0x8B4513})
);
ollaPonche.position.set(-27, 2, 27);
//scene.add(ollaPonche);

// Ponche
var poncheDentro = new THREE.Mesh(
    new THREE.CylinderGeometry(0.65, 0.65, 0.12, 12),
    new THREE.MeshPhongMaterial({color: 0xB94A20})
);
poncheDentro.position.set(-27, 2.62, 27);
//scene.add(poncheDentro);

// Vasitos
var vasoPonche1 = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.18, 0.5, 8), new THREE.MeshPhongMaterial({color: 0xFFF1D0}));
vasoPonche1.position.set(-29, 1.7, 27.5);
//scene.add(vasoPonche1);

var vasoPonche2 = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.18, 0.5, 8), new THREE.MeshPhongMaterial({color: 0xFFF1D0}));
vasoPonche2.position.set(-25, 1.7, 27.5);
//scene.add(vasoPonche2);

// Letrero
var letreroPonche = new THREE.Mesh(
    new THREE.BoxGeometry(3.5, 0.8, 0.2),
    materialVerdePuestos
);
letreroPonche.position.set(-27, 4, 29.1);
//scene.add(letreroPonche);

    const poncheGroup = new THREE.Group();
    poncheGroup.add(mostradorPonche,postePonche1,postePonche2,postePonche3,postePonche4,techoPonche,letreroPonche,bordePonche,ollaPonche,poncheDentro,vasoPonche1,vasoPonche2,);
    poncheGroup.position.set(x, y, z);
    return poncheGroup;
}