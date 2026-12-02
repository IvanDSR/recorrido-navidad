import * as THREE from "../js/three.module.js";
export default function E03 (x, y, z) {

// MATERIALES DE LOS TRES PUESTOS
var materialMaderaPuestos = new THREE.MeshPhongMaterial({color: 0x8B5A2B});
var materialRojoPuestos = new THREE.MeshPhongMaterial({color: 0xB71C1C});
var materialVerdePuestos = new THREE.MeshPhongMaterial({color: 0x287A36});
var materialDoradoPuestos = new THREE.MeshPhongMaterial({color: 0xD6A52A});


// PUESTO 2: TAMALES
// Mostrador
var mostradorTamales = new THREE.Mesh(
    new THREE.BoxGeometry(7, 1.2, 2),
    materialMaderaPuestos
);
mostradorTamales.position.set(27, 0.8, 27);
//scene.add(mostradorTamales);

// Postes
var posteTamales1 = new THREE.Mesh(new THREE.BoxGeometry(0.25, 4, 0.25), materialMaderaPuestos);
posteTamales1.position.set(23.7, 2.6, 25.5);
//scene.add(posteTamales1);

var posteTamales2 = new THREE.Mesh(new THREE.BoxGeometry(0.25, 4, 0.25), materialMaderaPuestos);
posteTamales2.position.set(30.3, 2.6, 25.5);
//scene.add(posteTamales2);

var posteTamales3 = new THREE.Mesh(new THREE.BoxGeometry(0.25, 4, 0.25), materialMaderaPuestos);
posteTamales3.position.set(23.7, 2.6, 28.5);
//scene.add(posteTamales3);

var posteTamales4 = new THREE.Mesh(new THREE.BoxGeometry(0.25, 4, 0.25), materialMaderaPuestos);
posteTamales4.position.set(30.3, 2.6, 28.5);
//scene.add(posteTamales4);

// Techo
var techoTamales = new THREE.Mesh(
    new THREE.BoxGeometry(8, 0.4, 4),
    materialVerdePuestos
);
techoTamales.position.set(27, 4.8, 27);
//scene.add(techoTamales);

// Borde rojo
var bordeTamales = new THREE.Mesh(
    new THREE.BoxGeometry(8, 0.2, 0.3),
    materialRojoPuestos
);
bordeTamales.position.set(27, 4.55, 29);
//scene.add(bordeTamales);

// Vaporera
var vaporeraTamales = new THREE.Mesh(
    new THREE.CylinderGeometry(0.85, 0.75, 1.2, 12),
    new THREE.MeshPhongMaterial({color: 0xA8A8A8})
);
vaporeraTamales.position.set(27, 2, 27);
//scene.add(vaporeraTamales);

// Tapa de la vaporera
var tapaTamales = new THREE.Mesh(
    new THREE.CylinderGeometry(0.85, 0.85, 0.15, 12),
    new THREE.MeshPhongMaterial({color: 0x777777})
);
tapaTamales.position.set(27, 2.65, 27);
//scene.add(tapaTamales);

// Tamales
var tamal1 = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.8, 8), new THREE.MeshPhongMaterial({color: 0xD6B45C}));
tamal1.rotation.z = Math.PI / 2;
tamal1.position.set(25, 1.65, 27.5);
//scene.add(tamal1);

var tamal2 = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.8, 8), new THREE.MeshPhongMaterial({color: 0xD6B45C}));
tamal2.rotation.z = Math.PI / 2;
tamal2.position.set(26, 1.65, 27.5);
//scene.add(tamal2);

var tamal3 = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.8, 8), new THREE.MeshPhongMaterial({color: 0xD6B45C}));
tamal3.rotation.z = Math.PI / 2;
tamal3.position.set(28, 1.65, 27.5);
//scene.add(tamal3);

// Letrero
var letreroTamales = new THREE.Mesh(
    new THREE.BoxGeometry(3.5, 0.8, 0.2),
    materialRojoPuestos
);
letreroTamales.position.set(27, 4, 29.1);
//scene.add(letreroTamales);


    const tamalesGroup = new THREE.Group();
    tamalesGroup.add(mostradorTamales,posteTamales1,posteTamales2,posteTamales3,posteTamales4,techoTamales,letreroTamales,bordeTamales,vaporeraTamales,tapaTamales,tamal1,tamal2,tamal3);
    tamalesGroup.position.set(x, y, z);
    return tamalesGroup;
}