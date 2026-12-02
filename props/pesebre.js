import * as THREE from "../js/three.module.js";
export default function E01 (x, y, z) {
    
//PESEBRE 
// TEXTURA DE MADERA
var texturaMadera = new THREE.TextureLoader().load(
    'textura/madera.jpg'
);
texturaMadera.wrapS = THREE.RepeatWrapping;
texturaMadera.wrapT = THREE.RepeatWrapping;

texturaMadera.repeat.set(2, 2);

var materialMadera = new THREE.MeshPhongMaterial({
    map: texturaMadera,
    color: 0xFFFFFF
});

// PISO DE PAJA
var geometriaPaja = new THREE.BoxGeometry(10, 0.25, 10);
var materialPaja = new THREE.MeshPhongMaterial({
    color: 0xD9A441
});

var pisoPaja = new THREE.Mesh(geometriaPaja, materialPaja);
pisoPaja.position.set(0, 0.12, -26);
//scene.add(pisoPaja);

// PARED TRASERA
var geometriapes = new THREE.BoxGeometry(10, 6, 1);
var pesebre = new THREE.Mesh(geometriapes, materialMadera);
pesebre.position.set(0, 3, -30);
//scene.add(pesebre);

// PAREDES LATERALES
var geometriaLateral1 = new THREE.BoxGeometry(1, 4, 8);
var lateral1 = new THREE.Mesh(geometriaLateral1, materialMadera);
lateral1.position.set(-4.5, 2, -26);
//scene.add(lateral1);

var geometriaLateral2 = new THREE.BoxGeometry(1, 4, 8);
var lateral2 = new THREE.Mesh(geometriaLateral2, materialMadera);
lateral2.position.set(4.5, 2, -26);
//scene.add(lateral2);

// POSTES FRONTALES
var geometriaPoste = new THREE.BoxGeometry(0.5, 5, 0.5);
var poste1 = new THREE.Mesh(geometriaPoste, materialMadera);
poste1.position.set(-4.5, 2.5, -22);
//scene.add(poste1);

var poste2 = new THREE.Mesh(geometriaPoste, materialMadera);
poste2.position.set(4.5, 2.5, -22);
//scene.add(poste2);

// TECHO
var geometriaTecho1 = new THREE.BoxGeometry(6, 0.4, 9);
var techo1 = new THREE.Mesh(geometriaTecho1, materialMadera);
techo1.position.set(2.5, 6, -26);
techo1.rotation.z = -0.45;
//scene.add(techo1);

var geometriaTecho2 = new THREE.BoxGeometry(6, 0.4, 9);
var techo2 = new THREE.Mesh(geometriaTecho2, materialMadera);
techo2.position.set(-2.5, 6, -26);
techo2.rotation.z = 0.45;
//scene.add(techo2);

// COMEDERO
var geometriaComedero = new THREE.BoxGeometry(2.5, 0.5, 1);
var comedero = new THREE.Mesh(geometriaComedero, materialMadera);
comedero.position.set(0, 1, -26);
//scene.add(comedero);

// PATAS DEL COMEDERO
var geometriaPata = new THREE.BoxGeometry(0.25, 1, 0.25);
var pata1 = new THREE.Mesh(geometriaPata, materialMadera);
pata1.position.set(-0.9, 0.5, -26.3);
//scene.add(pata1);

var pata2 = new THREE.Mesh(geometriaPata, materialMadera);
pata2.position.set(0.9, 0.5, -26.3);
//scene.add(pata2);

    const pesebreGroup = new THREE.Group();
    pesebreGroup.add(pisoPaja,poste1,poste2,pesebre,lateral1,lateral2,comedero,pata2,pata1,techo1,techo2);
    pesebreGroup.position.set(x, y, z);
    return pesebreGroup;
}