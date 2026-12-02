import * as THREE from "../js/three.module.js";
export default function E03 (x, y, z) {
    
// ÁRBOL 1
// Tronco
var geometriaTronco1 = new THREE.CylinderGeometry(0.8, 1, 3, 8);
var materialTronco1 = new THREE.MeshPhongMaterial({
    color: 0x6B3E26
});
var tronco1 = new THREE.Mesh(
    geometriaTronco1,
    materialTronco1
);
tronco1.position.set(-25, 1.5, -15);
//scene.add(tronco1);

// Copa inferior
var geometriaCopa1 = new THREE.ConeGeometry(5, 6, 8);
var materialCopa1 = new THREE.MeshPhongMaterial({
    color: 0x176B3A
});
var copa1 = new THREE.Mesh(
    geometriaCopa1,
    materialCopa1
);
copa1.position.set(-25, 5.5, -15);
//scene.add(copa1);

// Copa media
var geometriaCopa2 = new THREE.ConeGeometry(4, 5, 8);
var copa2 = new THREE.Mesh(
    geometriaCopa2,
    materialCopa1
);
copa2.position.set(-25, 8.5, -15);
//scene.add(copa2);

// Copa superior
var geometriaCopa3 = new THREE.ConeGeometry(3, 4, 8);
var copa3 = new THREE.Mesh(
    geometriaCopa3,
    materialCopa1
);
copa3.position.set(-25, 11.5, -15);
//scene.add(copa3);

// Estrella
var geometriaEstrella1 = new THREE.SphereGeometry(0.8, 16, 16);
var materialEstrella1 = new THREE.MeshPhongMaterial({
    color: 0xFFD700,
    emissive: 0xFFAA00
});

var estrella1 = new THREE.Mesh(
    geometriaEstrella1,
    materialEstrella1
);

estrella1.position.set(-25, 14.2, -15);
//scene.add(estrella1);

// ÁRBOL 2
// Tronco
var geometriaTronco2 = new THREE.CylinderGeometry(0.7, 0.9, 2.7, 8);
var materialTronco2 = new THREE.MeshPhongMaterial({
    color: 0x6B3E26
});
var tronco2 = new THREE.Mesh(
    geometriaTronco2,
    materialTronco2
);
tronco2.position.set(20, 1.35, -5);
//scene.add(tronco2);

// Copa inferior
var geometriaCopa4 = new THREE.ConeGeometry(4.5, 5.5, 8);
var materialCopa2 = new THREE.MeshPhongMaterial({
    color: 0x1C743C
});

var copa4 = new THREE.Mesh(
    geometriaCopa4,
    materialCopa2
);
copa4.position.set(20, 5, -5);
//scene.add(copa4);

// Copa media
var geometriaCopa5 = new THREE.ConeGeometry(3.5, 4.5, 8);
var copa5 = new THREE.Mesh(
    geometriaCopa5,
    materialCopa2
);
copa5.position.set(20, 8, -5);
//scene.add(copa5);

// Copa superior
var geometriaCopa6 = new THREE.ConeGeometry(2.5, 3.5, 8);
var copa6 = new THREE.Mesh(
    geometriaCopa6,
    materialCopa2
);
copa6.position.set(20, 10.5, -5);
copa6.castShadow = true;
//scene.add(copa6);

// Estrella
var geometriaEstrella2 = new THREE.SphereGeometry(0.7, 16, 16);
var estrella2 = new THREE.Mesh(
    geometriaEstrella2,
    materialEstrella1
);
estrella2.position.set(20, 12.8, -5);
//scene.add(estrella2);

// ÁRBOL 3
// Tronco
var geometriaTronco3 = new THREE.CylinderGeometry(0.6, 0.8, 2.5, 8);
var tronco3 = new THREE.Mesh(
    geometriaTronco3,
    materialTronco1
);
tronco3.position.set(-20, 1.25, 15);
//scene.add(tronco3);

// Copa inferior
var geometriaCopa7 = new THREE.ConeGeometry(4, 5, 8);

var copa7 = new THREE.Mesh(
    geometriaCopa7,
    materialCopa1
);
copa7.position.set(-20, 4.5, 15);
//scene.add(copa7);

// Copa media
var geometriaCopa8 = new THREE.ConeGeometry(3.2, 4, 8);
var copa8 = new THREE.Mesh(
    geometriaCopa8,
    materialCopa1
);
copa8.position.set(-20, 7, 15);
//scene.add(copa8);

// Copa superior
var geometriaCopa9 = new THREE.ConeGeometry(2.3, 3, 8);
var copa9 = new THREE.Mesh(
    geometriaCopa9,
    materialCopa1
);
copa9.position.set(-20, 9.5, 15);
copa9.castShadow = true;
//scene.add(copa9);

// Estrella
var geometriaEstrella3 = new THREE.SphereGeometry(0.6, 16, 16);
var estrella3 = new THREE.Mesh(
    geometriaEstrella3,
    materialEstrella1
);
estrella3.position.set(-20, 11.5, 15);
//scene.add(estrella3);

// ÁRBOL 4
// Tronco
var geometriaTronco4 = new THREE.CylinderGeometry(0.8, 1, 3, 8);
var tronco4 = new THREE.Mesh(
    geometriaTronco4,
    materialTronco1
);
tronco4.position.set(17, 1.5, 15);
//scene.add(tronco4);

// Copa inferior
var geometriaCopa10 = new THREE.ConeGeometry(5, 6, 8);
var copa10 = new THREE.Mesh(
    geometriaCopa10,
    materialCopa2
);
copa10.position.set(17, 5.5, 15);
//scene.add(copa10);

// Copa media
var geometriaCopa11 = new THREE.ConeGeometry(4, 5, 8);
var copa11 = new THREE.Mesh(
    geometriaCopa11,
    materialCopa2
);
copa11.position.set(17, 8.5, 15);
//scene.add(copa11);


// Copa superior
var geometriaCopa12 = new THREE.ConeGeometry(3, 4, 8);
var copa12 = new THREE.Mesh(
    geometriaCopa12,
    materialCopa2
);
copa12.position.set(17, 11.5, 15);
copa12.castShadow = true;
//scene.add(copa12);

// Estrella
var geometriaEstrella4 = new THREE.SphereGeometry(0.8, 16, 16);
var estrella4 = new THREE.Mesh(
    geometriaEstrella4,
    materialEstrella1
);
estrella4.position.set(17, 14.2, 15);
//scene.add(estrella4);

// ESFERAS NAVIDEÑAS
// Materiales
var materialEsferaRoja = new THREE.MeshPhongMaterial({
    color: 0xE53935,
    emissive: 0x4A0808
});

var materialEsferaDorada = new THREE.MeshPhongMaterial({
    color: 0xFFD700,
    emissive: 0x553900
});

var materialEsferaAzul = new THREE.MeshPhongMaterial({
    color: 0x2196F3,
    emissive: 0x08264A
});

var materialEsferaRosa = new THREE.MeshPhongMaterial({
    color: 0xEC70A5,
    emissive: 0x4A1028
});


// ÁRBOL 1

var esfera1 = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 16), materialEsferaRoja);
esfera1.position.set(-21.5, 4.5, -15);
//scene.add(esfera1);

var esfera2 = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 16), materialEsferaDorada);
esfera2.position.set(-28.5, 5.5, -15);
//scene.add(esfera2);

var esfera3 = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 16), materialEsferaAzul);
esfera3.position.set(-23, 8, -11.8);
//scene.add(esfera3);

var esfera4 = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 16), materialEsferaRosa);
esfera4.position.set(-27, 10, -12.5);
//scene.add(esfera4);


// ÁRBOL 2

var esfera5 = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 16), materialEsferaDorada);
esfera5.position.set(23.5, 4.5, -5);
//scene.add(esfera5);

var esfera6 = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 16), materialEsferaRoja);
esfera6.position.set(16.5, 5, -5);
//scene.add(esfera6);

var esfera7 = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 16), materialEsferaAzul);
esfera7.position.set(18, 7.5, -2.2);
//scene.add(esfera7);

var esfera8 = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 16), materialEsferaRosa);
esfera8.position.set(21.5, 10, -3);
//scene.add(esfera8);


// ÁRBOL 3

var esfera9 = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 16), materialEsferaRosa);
esfera9.position.set(-17, 4, 15);
//scene.add(esfera9);

var esfera10 = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 16), materialEsferaDorada);
esfera10.position.set(-23, 4.5, 15);
//scene.add(esfera10);

var esfera11 = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 16), materialEsferaAzul);
esfera11.position.set(-18, 7, 17.5);
//scene.add(esfera11);

var esfera12 = new THREE.Mesh(new THREE.SphereGeometry(0.5, 16, 16), materialEsferaRoja);
esfera12.position.set(-21.5, 9, 13.5);
//scene.add(esfera12);


// ÁRBOL 4

var esfera13 = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 16), materialEsferaAzul);
esfera13.position.set(20.5, 4.5, 15);
//scene.add(esfera13);

var esfera14 = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 16), materialEsferaRoja);
esfera14.position.set(13.5, 5.5, 15);
//scene.add(esfera14);

var esfera15 = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 16), materialEsferaDorada);
esfera15.position.set(15, 8, 18);
//scene.add(esfera15);

var esfera16 = new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 16), materialEsferaRosa);
esfera16.position.set(19.5, 10, 12.5);
//scene.add(esfera16);

    const arbolesGroup = new THREE.Group();
    arbolesGroup.add(tronco1,copa1,copa2,copa3,estrella1,tronco2,copa4,copa5,copa6,estrella2,tronco3,copa7,copa8,copa9,estrella3,tronco4,copa10,copa11,copa12,estrella4,esfera1,esfera2,esfera3,esfera4,esfera5,esfera6,esfera7,esfera8,esfera9,esfera10,esfera11,esfera12,esfera13,esfera14,esfera15,esfera16);
    arbolesGroup.position.set(x, y, z);
    return arbolesGroup;
}