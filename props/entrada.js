import * as THREE from "../js/three.module.js";
export default function E01 (x, y, z) {
    
// POSTES
var materialPostes = new THREE.MeshPhongMaterial({
    color: 0x754421
});

// Poste izquierdo
var geometriaPoste1 = new THREE.CylinderGeometry(0.22, 0.3, 12, 8);
var poste1 = new THREE.Mesh(geometriaPoste1, materialPostes);
poste1.position.set(-7, 5, 20);
//scene.add(poste1);

// Poste derecho
var geometriaPoste2 = new THREE.CylinderGeometry(0.25, 0.3, 12, 8);
var poste2 = new THREE.Mesh(geometriaPoste2, materialPostes);
poste2.position.set(7, 5, 20);
//scene.add(poste2);

// GUIRNALDA DE FOLLAJE
var materialMusgo = new THREE.MeshPhongMaterial({
    color: 0x285C25
});

var materialMusgoClaro = new THREE.MeshPhongMaterial({
    color: 0x4B8B35
});

// Parte izquierda
var hoja1 = new THREE.Mesh(new THREE.SphereGeometry(0.8, 12, 12), materialMusgo);
hoja1.scale.set(1.3, 0.7, 0.5);
hoja1.position.set(-6, 10.8, 20.2);
//scene.add(hoja1);

var hoja2 = new THREE.Mesh(new THREE.SphereGeometry(0.8, 12, 12), materialMusgoClaro);
hoja2.scale.set(1.3, 0.7, 0.5);
hoja2.position.set(-4.5, 10.4, 20.2);
//scene.add(hoja2);

var hoja3 = new THREE.Mesh(new THREE.SphereGeometry(0.8, 12, 12), materialMusgo);
hoja3.scale.set(1.3, 0.7, 0.5);
hoja3.position.set(-3, 10.1, 20.2);
//scene.add(hoja3);

// Centro
var hoja4 = new THREE.Mesh(new THREE.SphereGeometry(0.9, 12, 12), materialMusgoClaro);
hoja4.scale.set(1.3, 0.7, 0.5);
hoja4.position.set(-1.5, 9.9, 20.2);
//scene.add(hoja4);

var hoja5 = new THREE.Mesh(new THREE.SphereGeometry(0.9, 12, 12), materialMusgo);
hoja5.scale.set(1.3, 0.7, 0.5);
hoja5.position.set(0, 9.8, 20.2);
//scene.add(hoja5);

var hoja6 = new THREE.Mesh(new THREE.SphereGeometry(0.9, 12, 12), materialMusgoClaro);
hoja6.scale.set(1.3, 0.7, 0.5);
hoja6.position.set(1.5, 9.9, 20.2);
//scene.add(hoja6);

// Parte derecha
var hoja7 = new THREE.Mesh(new THREE.SphereGeometry(0.8, 12, 12), materialMusgo);
hoja7.scale.set(1.3, 0.7, 0.5);
hoja7.position.set(3, 10.1, 20.2);
//scene.add(hoja7);

var hoja8 = new THREE.Mesh(new THREE.SphereGeometry(0.8, 12, 12), materialMusgoClaro);
hoja8.scale.set(1.3, 0.7, 0.5);
hoja8.position.set(4.5, 10.4, 20.2);
//scene.add(hoja8);

var hoja9 = new THREE.Mesh(new THREE.SphereGeometry(0.8, 12, 12), materialMusgo);
hoja9.scale.set(1.3, 0.7, 0.5);
hoja9.position.set(6, 10.8, 20.2);
//scene.add(hoja9);

// NOCHEBUENAS
var materialFlor = new THREE.MeshPhongMaterial({
    color: 0xD71920
});

var materialCentro = new THREE.MeshPhongMaterial({
    color: 0xFFD700
});

// Flor izquierda
var flor1 = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 12), materialFlor);
flor1.scale.set(1, 1, 0.4);
flor1.position.set(-4, 10.9, 20.8);
//scene.add(flor1);

var flor2 = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 12), materialFlor);
flor2.scale.set(1, 1, 0.4);
flor2.position.set(-4.5, 10.4, 20.8);
//scene.add(flor2);

var centro1 = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 12), materialCentro);
centro1.position.set(-4.25, 10.65, 21);
//scene.add(centro1);

// Flor central
var flor3 = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 12), materialFlor);
flor3.scale.set(1, 1, 0.4);
flor3.position.set(0, 10.8, 20.8);
//scene.add(flor3);

var flor4 = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 12), materialFlor);
flor4.scale.set(1, 1, 0.4);
flor4.position.set(0.5, 10.3, 20.8);
//scene.add(flor4);

var centro2 = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 12), materialCentro);
centro2.position.set(0.25, 10.55, 21);
//scene.add(centro2);

// Flor derecha
var flor5 = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 12), materialFlor);
flor5.scale.set(1, 1, 0.4);
flor5.position.set(4, 10.9, 20.8);
//scene.add(flor5);

var flor6 = new THREE.Mesh(new THREE.SphereGeometry(0.35, 12, 12), materialFlor);
flor6.scale.set(1, 1, 0.4);
flor6.position.set(4.5, 10.4, 20.8);
//scene.add(flor6);

var centro3 = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 12), materialCentro);
centro3.position.set(4.25, 10.65, 21);
//scene.add(centro3);

    const entradaGroup = new THREE.Group();
    entradaGroup.add(poste1,poste2,hoja1,hoja2,hoja3,hoja4,hoja5,hoja6,hoja7,hoja8,hoja9,flor1,flor2,flor3,flor4,flor5,flor6,centro1,centro2,centro3);
    entradaGroup.position.set(x, y, z);
    return entradaGroup;
}