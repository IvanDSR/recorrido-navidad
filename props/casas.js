import * as THREE from "../js/three.module.js";
export default function E03 (x, y, z) {
    
// CASA 1
// Paredes
var geometriaCasa1 = new THREE.BoxGeometry(10, 6, 8);
var materialCasa1 = new THREE.MeshPhongMaterial({color: 0xE0C5A2});
var casa1 = new THREE.Mesh(
    geometriaCasa1,
    materialCasa1
);
casa1.position.set(-15, 3, -10);
//scene.add(casa1);

// Techo
var geometriaTecho1 = new THREE.ConeGeometry(7.5, 5, 4);
var materialTecho1 = new THREE.MeshPhongMaterial({
    color: 0x3B2E23
});
var techo1 = new THREE.Mesh(
    geometriaTecho1,
    materialTecho1
);
techo1.position.set(-15, 8.5, -10);
techo1.rotation.y = Math.PI / 4;
techo1.castShadow = true;
//scene.add(techo1);

// Puerta
var geometriaPuerta1 = new THREE.BoxGeometry(2, 3.5, 0.3);
var materialPuerta1 = new THREE.MeshPhongMaterial({
    color: 0x5B321F
});
var puerta1 = new THREE.Mesh(
    geometriaPuerta1,
    materialPuerta1
);
puerta1.position.set(-15, 1.75, -5.85);
//scene.add(puerta1);


// Ventana izquierda
var geometriaVentana1 = new THREE.BoxGeometry(2, 2, 0.3);
var materialVentana1 = new THREE.MeshPhongMaterial({
    color: 0xB5D8EB,
    
});
var ventana1 = new THREE.Mesh(
    geometriaVentana1,
    materialVentana1
);
ventana1.position.set(-18, 3.5, -5.85);
//scene.add(ventana1);

// Ventana derecha
var ventana2 = new THREE.Mesh(
    geometriaVentana1,
    materialVentana1
);
ventana2.position.set(-12, 3.5, -5.85);
//scene.add(ventana2);

// CASA 2
// Paredes
var geometriaCasa2 = new THREE.BoxGeometry(8, 5, 7);
var materialCasa2 = new THREE.MeshPhongMaterial({
    color: 0xB96F5A
});
var casa2 = new THREE.Mesh(
    geometriaCasa2,
    materialCasa2
);
casa2.position.set(13, 2.5, -12);
//scene.add(casa2);

// Techo
var geometriaTecho2 = new THREE.ConeGeometry(6, 4.5, 4);
var materialTecho2 = new THREE.MeshPhongMaterial({
    color: 0x6E1B2A
});
var techo2 = new THREE.Mesh(
    geometriaTecho2,
    materialTecho2
);
techo2.position.set(13, 7.25, -12);
techo2.rotation.y = Math.PI / 4;
//scene.add(techo2);

// Puerta
var geometriaPuerta2 = new THREE.BoxGeometry(1.7, 3, 0.3);
var materialPuerta2 = new THREE.MeshPhongMaterial({
    color: 0x57351F
});
var puerta2 = new THREE.Mesh(
    geometriaPuerta2,
    materialPuerta2
);
puerta2.position.set(13, 1.5, -8.35);
//scene.add(puerta2);

// Ventana izquierda
var geometriaVentana2 = new THREE.BoxGeometry(1.8, 1.8, 0.3);
var materialVentana2 = new THREE.MeshPhongMaterial({
    color: 0xFFE082,
    emissive: 0xFFB300
});
var ventana3 = new THREE.Mesh(
    geometriaVentana2,
    materialVentana2
);
ventana3.position.set(10.5, 3, -8.35);
//scene.add(ventana3);

// Ventana derecha
var ventana4 = new THREE.Mesh(
    geometriaVentana2,
    materialVentana2
);
ventana4.position.set(15.5, 3, -8.35);
//scene.add(ventana4);

// SERIES DE LUCES NAVIDEÑAS EN LAS CASAS
// Cable
var materialCableLuces = new THREE.MeshPhongMaterial({
    color: 0x174D2B
});

// Focos
var materialLuzRoja = new THREE.MeshPhongMaterial({
    color: 0xFF2222,
    emissive: 0xFF0000,
    emissiveIntensity: 1
});

var materialLuzAmarilla = new THREE.MeshPhongMaterial({
    color: 0xFFFF33,
    emissive: 0xFFFF00,
    emissiveIntensity: 1
});

var materialLuzVerde = new THREE.MeshPhongMaterial({
    color: 0x33FF66,
    emissive: 0x00FF22,
    emissiveIntensity: 1
});

var materialLuzAzul = new THREE.MeshPhongMaterial({
    color: 0x3399FF,
    emissive: 0x0066FF,
    emissiveIntensity: 1
});

var geometriaFoco = new THREE.SphereGeometry(0.22, 8, 8);

// LUCES CASA 1

var cableCasa1 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.04, 10, 8),
    materialCableLuces
);
cableCasa1.rotation.z = Math.PI / 2;
cableCasa1.position.set(-15, 5.5, -5.85);
//scene.add(cableCasa1);

var luzCasa1a = new THREE.Mesh(geometriaFoco, materialLuzRoja);
luzCasa1a.position.set(-19, 5.5, -5.85);
//scene.add(luzCasa1a);

var luzCasa1b = new THREE.Mesh(geometriaFoco, materialLuzAmarilla);
luzCasa1b.position.set(-17, 5.5, -5.85);
//scene.add(luzCasa1b);

var luzCasa1c = new THREE.Mesh(geometriaFoco, materialLuzVerde);
luzCasa1c.position.set(-15, 5.5, -5.85);
//scene.add(luzCasa1c);

var luzCasa1d = new THREE.Mesh(geometriaFoco, materialLuzAzul);
luzCasa1d.position.set(-13, 5.5, -5.85);
//scene.add(luzCasa1d);

var luzCasa1e = new THREE.Mesh(geometriaFoco, materialLuzRoja);
luzCasa1e.position.set(-11, 5.5, -5.85);
//scene.add(luzCasa1e);

// LUCES CASA 2

var cableCasa2 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.04, 8, 8),
    materialCableLuces
);
cableCasa2.rotation.z = Math.PI / 2;
cableCasa2.position.set(13, 4.5, -8.35);
//scene.add(cableCasa2);

var luzCasa2a = new THREE.Mesh(geometriaFoco, materialLuzVerde);
luzCasa2a.position.set(10, 4.5, -8.35);
//scene.add(luzCasa2a);

var luzCasa2b = new THREE.Mesh(geometriaFoco, materialLuzAmarilla);
luzCasa2b.position.set(11.5, 4.5, -8.35);
//scene.add(luzCasa2b);

var luzCasa2c = new THREE.Mesh(geometriaFoco, materialLuzRoja);
luzCasa2c.position.set(13, 4.5, -8.35);
//scene.add(luzCasa2c);

var luzCasa2d = new THREE.Mesh(geometriaFoco, materialLuzAzul);
luzCasa2d.position.set(14.5, 4.5, -8.35);
//scene.add(luzCasa2d);

var luzCasa2e = new THREE.Mesh(geometriaFoco, materialLuzVerde);
luzCasa2e.position.set(16, 4.5, -8.35);
//scene.add(luzCasa2e);

    const casasGroup = new THREE.Group();
    casasGroup.add(casa1,techo1,ventana1,ventana2,puerta1,casa2,techo2,puerta2,ventana3,ventana4,luzCasa1a,luzCasa1b,luzCasa1c,luzCasa1d,luzCasa1e,luzCasa2a,luzCasa2b,luzCasa2c,luzCasa2d,luzCasa2e,cableCasa1,cableCasa2);
    casasGroup.position.set(x, y, z);
    return casasGroup;
}