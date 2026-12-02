import * as THREE from "../js/three.module.js";
export default function E03 (x, y, z) {

// MATERIALES DE LOS TRES PUESTOS
var materialMaderaPuestos = new THREE.MeshPhongMaterial({color: 0x8B5A2B});
var materialRojoPuestos = new THREE.MeshPhongMaterial({color: 0xB71C1C});
var materialVerdePuestos = new THREE.MeshPhongMaterial({color: 0x287A36});
var materialDoradoPuestos = new THREE.MeshPhongMaterial({color: 0xD6A52A});


// PUESTO 3: BUÑUELOS
// Mostrador
var mostradorBunuelos = new THREE.Mesh(
    new THREE.BoxGeometry(7, 1.2, 2),
    materialMaderaPuestos
);
mostradorBunuelos.position.set(27, 0.8, -25);
//scene.add(mostradorBunuelos);

// Postes
var posteBunuelos1 = new THREE.Mesh(new THREE.BoxGeometry(0.25, 4, 0.25), materialMaderaPuestos);
posteBunuelos1.position.set(23.7, 2.6, -26.5);
//scene.add(posteBunuelos1);

var posteBunuelos2 = new THREE.Mesh(new THREE.BoxGeometry(0.25, 4, 0.25), materialMaderaPuestos);
posteBunuelos2.position.set(30.3, 2.6, -26.5);
//scene.add(posteBunuelos2);

var posteBunuelos3 = new THREE.Mesh(new THREE.BoxGeometry(0.25, 4, 0.25), materialMaderaPuestos);
posteBunuelos3.position.set(23.7, 2.6, -23.5);
//scene.add(posteBunuelos3);

var posteBunuelos4 = new THREE.Mesh(new THREE.BoxGeometry(0.25, 4, 0.25), materialMaderaPuestos);
posteBunuelos4.position.set(30.3, 2.6, -23.5);
//scene.add(posteBunuelos4);

// Techo
var techoBunuelos = new THREE.Mesh(
    new THREE.BoxGeometry(8, 0.4, 4),
    materialDoradoPuestos
);
techoBunuelos.position.set(27, 4.8, -25);
//scene.add(techoBunuelos);

// Borde verde
var bordeBunuelos = new THREE.Mesh(
    new THREE.BoxGeometry(8, 0.2, 0.3),
    materialVerdePuestos
);
bordeBunuelos.position.set(27, 4.55, -23);
//scene.add(bordeBunuelos);

// Charola
var charolaBunuelos = new THREE.Mesh(
    new THREE.CylinderGeometry(1.1, 1.1, 0.15, 16),
    new THREE.MeshPhongMaterial({color: 0xB8B8B8})
);
charolaBunuelos.position.set(27, 1.5, -25);
//scene.add(charolaBunuelos);

// Buñuelos
var materialBunuelos = new THREE.MeshPhongMaterial({color: 0xD99A36});

var buñuelo1 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.65, 0.65, 0.12, 16),
    materialBunuelos
);
buñuelo1.position.set(26, 1.65, -25);
//scene.add(buñuelo1);

var buñuelo2 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.65, 0.65, 0.12, 16),
    materialBunuelos
);
buñuelo2.position.set(28, 1.65, -25);
//scene.add(buñuelo2);

// Letrero
var letreroBunuelos = new THREE.Mesh(
    new THREE.BoxGeometry(3.5, 0.8, 0.2),
    materialVerdePuestos
);
letreroBunuelos.position.set(27, 4, -22.9);
//scene.add(letreroBunuelos);


    const buñueloGroup = new THREE.Group();
    buñueloGroup.add(mostradorBunuelos,posteBunuelos1,posteBunuelos2,posteBunuelos3,posteBunuelos4,techoBunuelos,letreroBunuelos,bordeBunuelos,buñuelo1,buñuelo2,charolaBunuelos);
    buñueloGroup.position.set(x, y, z);
    return buñueloGroup;
}