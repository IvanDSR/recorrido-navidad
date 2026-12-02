import * as THREE from "../js/three.module.js";

export default function E01(x, y, z, colorRopa) {


// PERSONA DE LA VILLA

// MATERIAL DE LA PIEL
var materialPiel = new THREE.MeshPhongMaterial({
    color: 0xE8B18D
});

// MATERIAL DEL CABELLO
var materialCabello = new THREE.MeshPhongMaterial({
    color: 0x38251B
});

// MATERIAL DE LA ROPA
var materialRopa = new THREE.MeshPhongMaterial({
    color: colorRopa
});

// MATERIAL DEL PANTALON
var materialPantalon = new THREE.MeshPhongMaterial({
    color: 0x30343B
});

// MATERIAL DE LOS ZAPATOS
var materialZapatos = new THREE.MeshPhongMaterial({
    color: 0x29221E
});


// CUERPO
var cuerpoPersona = new THREE.Mesh(
    new THREE.BoxGeometry(0.9, 1.5, 0.5),
    materialRopa
);
cuerpoPersona.position.set(0, 1.5, 0);


// CABEZA
var cabezaPersona = new THREE.Mesh(
    new THREE.SphereGeometry(0.45, 16, 16),
    materialPiel
);
cabezaPersona.position.set(0, 2.55, 0);


// CABELLO
var cabelloPersona = new THREE.Mesh(
    new THREE.SphereGeometry(0.46, 16, 16),
    materialCabello
);
cabelloPersona.scale.y = 0.5;
cabelloPersona.position.set(0, 2.85, 0);


// PIERNA IZQUIERDA
var piernaIzquierda = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.9, 0.4),
    materialPantalon
);
piernaIzquierda.position.set(-0.25, 0.45, 0);


// PIERNA DERECHA
var piernaDerecha = new THREE.Mesh(
    new THREE.BoxGeometry(0.32, 0.9, 0.4),
    materialPantalon
);
piernaDerecha.position.set(0.25, 0.45, 0);


// BRAZO IZQUIERDO
var brazoIzquierdo = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 1.1, 0.35),
    materialRopa
);
brazoIzquierdo.position.set(-0.65, 1.55, 0);


// BRAZO DERECHO
var brazoDerecho = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 1.1, 0.35),
    materialRopa
);
brazoDerecho.position.set(0.65, 1.55, 0);


// ZAPATO IZQUIERDO
var zapatoIzquierdo = new THREE.Mesh(
    new THREE.BoxGeometry(0.4, 0.2, 0.55),
    materialZapatos
);
zapatoIzquierdo.position.set(-0.25, 0.1, 0);


// ZAPATO DERECHO
var zapatoDerecho = new THREE.Mesh(
    new THREE.BoxGeometry(0.4, 0.2, 0.55),
    materialZapatos
);
zapatoDerecho.position.set(0.25, 0.1, 0);

const personaGroup = new THREE.Group();

personaGroup.add(
    cuerpoPersona,
    cabezaPersona,
    cabelloPersona,
    piernaDerecha,
    piernaIzquierda,
    brazoDerecho,
    brazoIzquierdo,
    zapatoDerecho,
    zapatoIzquierdo
);

personaGroup.position.set(x, y, z);

return personaGroup;

}