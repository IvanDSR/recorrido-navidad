import * as THREE from "../js/three.module.js";

export default function E01(x, y, z) {

    // NEBLINA GENERAL DE LA VILLA

    var geometriaNeblina = new THREE.SphereGeometry(1, 16, 16);

    var materialNeblina = new THREE.MeshPhongMaterial({
        color: 0xDDE3E5,
        transparent: true,
        opacity: 0.08,
        shininess: 0
    });


    // NEBLINA 1

    var neblina1 = new THREE.Mesh(
        geometriaNeblina,
        materialNeblina
    );

    neblina1.scale.set(25, 4, 18);
    neblina1.position.set(0, 12, 0);


    // NEBLINA 2

    var neblina2 = neblina1.clone();
    neblina2.position.set(-25, 12, 0);


    // NEBLINA 3

    var neblina3 = neblina1.clone();
    neblina3.position.set(25, 12, 0);


    // NEBLINA 4

    var neblina4 = neblina1.clone();
    neblina4.position.set(0, 12, -25);


    // NEBLINA 5

    var neblina5 = neblina1.clone();
    neblina5.position.set(0, 12, 25);


    // NEBLINA 6

    var neblina6 = neblina1.clone();
    neblina6.position.set(-20, 12, 25);


    // NEBLINA 7

    var neblina7 = neblina1.clone();
    neblina7.position.set(20, 12, -25);
    const neblinaGroup = new THREE.Group();
    neblinaGroup.add(neblina1,neblina2,neblina3,neblina4,neblina5,neblina6,neblina7);

    neblinaGroup.neblina1 = neblina1;
    neblinaGroup.neblina2 = neblina2;
    neblinaGroup.neblina3 = neblina3;
    neblinaGroup.neblina4 = neblina4;
    neblinaGroup.neblina5 = neblina5;
    neblinaGroup.neblina6 = neblina6;
    neblinaGroup.neblina7 = neblina7;
    neblinaGroup.position.set(x, y, z);

    return neblinaGroup;
}


// ANIMACIÓN DE LA NEBLINA

export function animarNeblina(neblinaGroup) {
    neblinaGroup.neblina1.position.x += 0.03;
    neblinaGroup.neblina2.position.x -= 0.02;
    neblinaGroup.neblina3.position.z += 0.02;
    neblinaGroup.neblina4.position.x -= 0.03;
    neblinaGroup.neblina5.position.z -= 0.02;
    neblinaGroup.neblina6.position.x += 0.02;
    neblinaGroup.neblina7.position.z += 0.03;

}