import * as THREE from "../js/three.module.js";
export default function E02 (x, y, z) {
    
// NIÑO JESÚS
// Cabeza
var geometriaCabezaNino = new THREE.SphereGeometry(0.45, 16, 16);
var materialPielNino = new THREE.MeshPhongMaterial({
    color: 0xF2C6A0
});
var cabezaNino = new THREE.Mesh(
    geometriaCabezaNino,
    materialPielNino
);
cabezaNino.position.set(0, 1.65, -26);
//scene.add(cabezaNino);

// Cuerpo
var geometriaCuerpoNino = new THREE.SphereGeometry(0.6, 16, 16);
var materialRopaNino = new THREE.MeshPhongMaterial({
    color: 0xF5F0E6
});
var cuerpoNino = new THREE.Mesh(
    geometriaCuerpoNino,
    materialRopaNino
);
cuerpoNino.scale.set(1, 0.8, 1.2);
cuerpoNino.position.set(0, 1.15, -26);
//scene.add(cuerpoNino);

// MARÍA
// Cuerpo
var geometriaCuerpoMaria = new THREE.CylinderGeometry(0.7, 0.9, 2.5, 8);
var materialVestidoMaria = new THREE.MeshPhongMaterial({
    color: 0x5B7FA3
});
var cuerpoMaria = new THREE.Mesh(
    geometriaCuerpoMaria,
    materialVestidoMaria
);
cuerpoMaria.position.set(-2.2, 1.4, -26);
//scene.add(cuerpoMaria);

// Cabeza
var geometriaCabezaMaria = new THREE.SphereGeometry(0.55, 16, 16);
var cabezaMaria = new THREE.Mesh(
    geometriaCabezaMaria,
    materialPielNino
);
cabezaMaria.position.set(-2.2, 3, -26);
//scene.add(cabezaMaria);

// Manto
var geometriaMantoMaria = new THREE.SphereGeometry(0.7, 16, 16);
var materialMantoMaria = new THREE.MeshPhongMaterial({
    color: 0xD9D2C3
});

var mantoMaria = new THREE.Mesh(
    geometriaMantoMaria,
    materialMantoMaria
);

mantoMaria.scale.set(1.2, 0.8, 1);
mantoMaria.position.set(-2.2, 3.15, -26);
//scene.add(mantoMaria);

// JOSÉ
// Cuerpo
var geometriaCuerpoJose = new THREE.CylinderGeometry(0.7, 0.9, 2.7, 8);
var materialVestidoJose = new THREE.MeshPhongMaterial({
    color: 0x8B6F47
});
var cuerpoJose = new THREE.Mesh(
    geometriaCuerpoJose,
    materialVestidoJose
);
cuerpoJose.position.set(2.2, 1.5, -26);
//scene.add(cuerpoJose);

// Cabeza
var geometriaCabezaJose = new THREE.SphereGeometry(0.55, 16, 16);
var cabezaJose = new THREE.Mesh(
    geometriaCabezaJose,
    materialPielNino
);
cabezaJose.position.set(2.2, 3.2, -26);
//scene.add(cabezaJose);

// Manto de José
var geometriaMantoJose = new THREE.SphereGeometry(0.75, 16, 16);
var materialMantoJose = new THREE.MeshPhongMaterial({
    color: 0xB9A88E
});
var mantoJose = new THREE.Mesh(
    geometriaMantoJose,
    materialMantoJose
);
mantoJose.scale.set(1.2, 0.8, 1);
mantoJose.position.set(2.2, 3.3, -26);
//scene.add(mantoJose);

    const muñecosGroup = new THREE.Group();
    muñecosGroup.add(cabezaNino,cuerpoNino,cuerpoMaria,cabezaMaria,mantoMaria,cuerpoJose,cabezaJose,mantoJose);
    muñecosGroup.position.set(x, y, z);
    return muñecosGroup;
}