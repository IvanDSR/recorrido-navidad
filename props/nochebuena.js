import * as THREE from "../js/three.module.js";
export default function E03 (x, y, z) {
    
// NOCHEBUENAS DEL PESEBRE
var materialMacetaPesebre = new THREE.MeshPhongMaterial({
    color: 0x8B4513
});
var materialHojasPesebre = new THREE.MeshPhongMaterial({
    color: 0x176B3A
});
var materialFlorPesebre = new THREE.MeshPhongMaterial({
    color: 0xC62828
});
var materialCentroPesebre = new THREE.MeshPhongMaterial({
    color: 0xFFD700
});


// NOCHEBUENA 1
var macetaPesebre1 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.6, 0.45, 0.8, 8),
    materialMacetaPesebre
);
macetaPesebre1.position.set(-6, 0.4, -23);
//scene.add(macetaPesebre1);

// Hojas
var hojasPesebre1 = new THREE.Mesh(
    new THREE.SphereGeometry(0.8, 8, 8),
    materialHojasPesebre
);
hojasPesebre1.scale.set(1.4, 0.5, 1.4);
hojasPesebre1.position.set(-6, 1.1, -23);
//scene.add(hojasPesebre1);

// Flor roja
var florPesebre1 = new THREE.Mesh(
    new THREE.SphereGeometry(0.7, 8, 8),
    materialFlorPesebre
);
florPesebre1.scale.set(1.5, 0.5, 1.5);
florPesebre1.position.set(-6, 1.5, -23);
//scene.add(florPesebre1);

// Centro
var centroPesebre1 = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 12, 12),
    materialCentroPesebre
);
centroPesebre1.position.set(-6, 1.8, -23);
//scene.add(centroPesebre1);

// NOCHEBUENA 2
var macetaPesebre2 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.6, 0.45, 0.8, 8),
    materialMacetaPesebre
);
macetaPesebre2.position.set(6, 0.4, -23);
//scene.add(macetaPesebre2);

// Hojas
var hojasPesebre2 = new THREE.Mesh(
    new THREE.SphereGeometry(0.8, 8, 8),
    materialHojasPesebre
);
hojasPesebre2.scale.set(1.4, 0.5, 1.4);
hojasPesebre2.position.set(6, 1.1, -23);
//scene.add(hojasPesebre2);

// Flor roja
var florPesebre2 = new THREE.Mesh(
    new THREE.SphereGeometry(0.7, 8, 8),
    materialFlorPesebre
);
florPesebre2.scale.set(1.5, 0.5, 1.5);
florPesebre2.position.set(6, 1.5, -23);
//scene.add(florPesebre2);

// Centro
var centroPesebre2 = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 12, 12),
    materialCentroPesebre
);
centroPesebre2.position.set(6, 1.8, -23);
//scene.add(centroPesebre2);

// NOCHEBUENA 3
var macetaPesebre3 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.3, 0.6, 8),
    materialMacetaPesebre
);
macetaPesebre3.position.set(-5, 0.3, -21.8);
//scene.add(macetaPesebre3);

var hojasPesebre3 = new THREE.Mesh(
    new THREE.SphereGeometry(0.6, 8, 8),
    materialHojasPesebre
);
hojasPesebre3.scale.set(1.3, 0.5, 1.3);
hojasPesebre3.position.set(-5, 0.8, -21.8);
//scene.add(hojasPesebre3);

var florPesebre3 = new THREE.Mesh(
    new THREE.SphereGeometry(0.5, 8, 8),
    materialFlorPesebre
);
florPesebre3.scale.set(1.4, 0.5, 1.4);
florPesebre3.position.set(-5, 1.2, -21.8);
//scene.add(florPesebre3);

var centroPesebre3 = new THREE.Mesh(
    new THREE.SphereGeometry(0.15, 12, 12),
    materialCentroPesebre
);
centroPesebre3.position.set(-5, 1.45, -21.8);
//scene.add(centroPesebre3);

// NOCHEBUENA 4
var macetaPesebre4 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.45, 0.3, 0.6, 8),
    materialMacetaPesebre
);
macetaPesebre4.position.set(5, 0.3, -21.8);
//scene.add(macetaPesebre4);

var hojasPesebre4 = new THREE.Mesh(
    new THREE.SphereGeometry(0.6, 8, 8),
    materialHojasPesebre
);
hojasPesebre4.scale.set(1.3, 0.5, 1.3);
hojasPesebre4.position.set(5, 0.8, -21.8);
//scene.add(hojasPesebre4);

var florPesebre4 = new THREE.Mesh(
    new THREE.SphereGeometry(0.5, 8, 8),
    materialFlorPesebre
);
florPesebre4.scale.set(1.4, 0.5, 1.4);
florPesebre4.position.set(5, 1.2, -21.8);
//scene.add(florPesebre4);

var centroPesebre4 = new THREE.Mesh(
    new THREE.SphereGeometry(0.15, 12, 12),
    materialCentroPesebre
);
centroPesebre4.position.set(5, 1.45, -21.8);
//scene.add(centroPesebre4);


    const floresGroup = new THREE.Group();
    floresGroup.add(macetaPesebre1,macetaPesebre2,macetaPesebre3,macetaPesebre4,hojasPesebre1,hojasPesebre2,hojasPesebre3,hojasPesebre4, florPesebre1,florPesebre2,florPesebre3,florPesebre3,florPesebre4,centroPesebre1,centroPesebre2,centroPesebre3,centroPesebre4);
    floresGroup.position.set(x, y, z);
    return floresGroup;
}