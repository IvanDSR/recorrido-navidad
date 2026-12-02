import * as THREE from "../js/three.module.js";
export default function E03 (x, y, z) {
    
// MATERIALES DE LAS BOCINAS
var materialBocina = new THREE.MeshPhongMaterial({color: 0x38251B});
var materialBocinaFrente = new THREE.MeshPhongMaterial({color: 0x171717});
var materialBocinaCentro = new THREE.MeshPhongMaterial({color: 0x777777});

// BOCINA 1
var bocina1 = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 2.5, 1),
    materialBocina
);
bocina1.position.set(-32, 1.25, 5);
//scene.add(bocina1);

var frenteBocina1 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.55, 0.12, 16),
    materialBocinaFrente
);
frenteBocina1.rotation.x = Math.PI / 2;
frenteBocina1.position.set(-32, 1.5, 5.55);
//scene.add(frenteBocina1);

var centroBocina1 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.2, 0.14, 16),
    materialBocinaCentro
);
centroBocina1.rotation.x = Math.PI / 2;
centroBocina1.position.set(-32, 1.5, 5.65);
//scene.add(centroBocina1);


// BOCINA 2
var bocina2 = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 2.5, 1),
    materialBocina
);
bocina2.position.set(32, 1.25, 5);
//scene.add(bocina2);

var frenteBocina2 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.55, 0.12, 16),
    materialBocinaFrente
);
frenteBocina2.rotation.x = Math.PI / 2;
frenteBocina2.position.set(32, 1.5, 5.55);
//scene.add(frenteBocina2);

var centroBocina2 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.2, 0.14, 16),
    materialBocinaCentro
);
centroBocina2.rotation.x = Math.PI / 2;
centroBocina2.position.set(32, 1.5, 5.65);
//scene.add(centroBocina2);


    const bocinaGroup = new THREE.Group();
    bocinaGroup.add(bocina1,frenteBocina1,centroBocina1,bocina2,frenteBocina2,centroBocina2);
    bocinaGroup.position.set(x, y, z);
    return bocinaGroup;
}