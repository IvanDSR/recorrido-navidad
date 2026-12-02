import * as THREE from "../js/three.module.js";
export default function E01(x, y, z) {

    // MATERIALES
    var materialPosteFarol = new THREE.MeshPhongMaterial({
        color: 0x5A3825
    });
    var materialFarolRojo = new THREE.MeshPhongMaterial({
        color: 0xD62828,
        emissive: 0x5A0808
    });
    var materialFarolRosa = new THREE.MeshPhongMaterial({
        color: 0xE85D9E,
        emissive: 0x4A1230
    });
    var materialFarolAzul = new THREE.MeshPhongMaterial({
        color: 0x2878B5,
        emissive: 0x081F35
    });
    var materialFarolVerde = new THREE.MeshPhongMaterial({
        color: 0x239B56,
        emissive: 0x092E19
    });


    // FAROL 1
    var posteFarol1 = new THREE.Mesh(
        new THREE.CylinderGeometry(0.15, 0.2, 3.5, 8),
        materialPosteFarol
    );
    posteFarol1.position.set(-34, 1.75, 34);
    var farol1 = new THREE.Mesh(
        new THREE.BoxGeometry(1, 1.2, 1),
        materialFarolRojo
    );
    farol1.position.set(-34, 3.8, 34);

    // FAROL 2
    var posteFarol2 = new THREE.Mesh(
        new THREE.CylinderGeometry(0.15, 0.2, 3.5, 8),
        materialPosteFarol
    );
    posteFarol2.position.set(34, 1.75, 34);
    var farol2 = new THREE.Mesh(
        new THREE.BoxGeometry(1, 1.2, 1),
        materialFarolRosa
    );
    farol2.position.set(34, 3.8, 34);

    // FAROL 3
    var posteFarol3 = new THREE.Mesh(
        new THREE.CylinderGeometry(0.15, 0.2, 3.5, 8),
        materialPosteFarol
    );
    posteFarol3.position.set(-34, 1.75, -34);
    var farol3 = new THREE.Mesh(
        new THREE.BoxGeometry(1, 1.2, 1),
        materialFarolAzul
    );
    farol3.position.set(-34, 3.8, -34);

    // FAROL 4
    var posteFarol4 = new THREE.Mesh(
        new THREE.CylinderGeometry(0.15, 0.2, 3.5, 8),
        materialPosteFarol
    );
    posteFarol4.position.set(34, 1.75, -34);
    var farol4 = new THREE.Mesh(
        new THREE.BoxGeometry(1, 1.2, 1),
        materialFarolVerde
    );
    farol4.position.set(34, 3.8, -34);

    const lucesGroup = new THREE.Group();
    lucesGroup.add(farol1,farol2,farol3,farol4,posteFarol1,posteFarol2,posteFarol3,posteFarol4);
    lucesGroup.position.set(x, y, z);

    // GUARDAMOS LOS FAROLES EN EL GRUPO
    lucesGroup.farol1 = farol1;
    lucesGroup.farol2 = farol2;
    lucesGroup.farol3 = farol3;
    lucesGroup.farol4 = farol4;
    return lucesGroup;
}


// ANIMACIÓN

export function animarLuces(lucesGroup) {

    lucesGroup.farol1.rotation.y += 0.03;
    lucesGroup.farol2.rotation.y += 0.03;
    lucesGroup.farol3.rotation.y += 0.03;
    lucesGroup.farol4.rotation.y += 0.03;

}