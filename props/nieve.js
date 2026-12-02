import * as THREE from "../js/three.module.js";

export default function E01(x, y, z) {


// MATERIAL DE LA NIEVE
var materialNieve = new THREE.MeshPhongMaterial({
    color: 0xFFFFFF
});


// GEOMETRÍA DE LOS COPOS
var geometriaNieve = new THREE.SphereGeometry(0.08, 8, 8);


// COPOS DE NIEVE

var nieve1 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve1.position.set(-30, 20, -30);

var nieve2 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve2.position.set(-20, 15, -20);

var nieve3 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve3.position.set(-10, 23, -25);

var nieve4 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve4.position.set(0, 18, -30);

var nieve5 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve5.position.set(10, 22, -20);

var nieve6 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve6.position.set(20, 17, -30);

var nieve7 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve7.position.set(30, 21, -15);

var nieve8 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve8.position.set(-30, 19, -5);

var nieve9 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve9.position.set(-15, 24, -5);

var nieve10 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve10.position.set(0, 20, -10);

var nieve11 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve11.position.set(15, 16, -5);

var nieve12 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve12.position.set(30, 23, 0);

var nieve13 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve13.position.set(-25, 18, 10);

var nieve14 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve14.position.set(-10, 22, 15);

var nieve15 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve15.position.set(5, 19, 10);

var nieve16 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve16.position.set(20, 24, 15);

var nieve17 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve17.position.set(30, 17, 20);

var nieve18 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve18.position.set(-30, 23, 25);

var nieve19 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve19.position.set(-15, 17, 30);

var nieve20 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve20.position.set(0, 24, 25);

var nieve21 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve21.position.set(15, 18, 30);

var nieve22 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve22.position.set(30, 22, 30);
var nieve23 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve23.position.set(-35, 26, -25);

var nieve24 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve24.position.set(-25, 28, -15);

var nieve25 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve25.position.set(-15, 26, -30);

var nieve26 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve26.position.set(-5, 27, -20);

var nieve27 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve27.position.set(5, 26, -35);

var nieve28 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve28.position.set(15, 28, -25);

var nieve29 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve29.position.set(25, 26, -10);

var nieve30 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve30.position.set(35, 28, -5);

var nieve31 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve31.position.set(-35, 27, 5);

var nieve32 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve32.position.set(-25, 26, 20);

var nieve33 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve33.position.set(-15, 28, 5);

var nieve34 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve34.position.set(-5, 26, 25);

var nieve35 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve35.position.set(5, 28, 15);

var nieve36 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve36.position.set(15, 26, 5);

var nieve37 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve37.position.set(25, 28, 25);

var nieve38 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve38.position.set(35, 26, 30);

var nieve39 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve39.position.set(-35, 25, 30);

var nieve40 = new THREE.Mesh(geometriaNieve, materialNieve);
nieve40.position.set(35, 27, 10);


// GRUPO DE NIEVE

var nieveGroup = new THREE.Group();

nieveGroup.add(
    nieve1,
    nieve2,
    nieve3,
    nieve4,
    nieve5,
    nieve6,
    nieve7,
    nieve8,
    nieve9,
    nieve10,
    nieve11,
    nieve12,
    nieve13,
    nieve14,
    nieve15,
    nieve16,
    nieve17,
    nieve18,
    nieve19,
    nieve20,
    nieve21,
    nieve22,
    nieve23,
    nieve24,
    nieve25,
    nieve26,
    nieve27,
    nieve28,
    nieve29,
    nieve30,
    nieve31,
    nieve32,
    nieve33,
    nieve34,
    nieve35,
    nieve36,
    nieve37,
    nieve38,
    nieve39,
    nieve40
);


// GUARDAMOS LOS COPOS EN EL GRUPO

nieveGroup.nieve1 = nieve1;
nieveGroup.nieve2 = nieve2;
nieveGroup.nieve3 = nieve3;
nieveGroup.nieve4 = nieve4;
nieveGroup.nieve5 = nieve5;
nieveGroup.nieve6 = nieve6;
nieveGroup.nieve7 = nieve7;
nieveGroup.nieve8 = nieve8;
nieveGroup.nieve9 = nieve9;
nieveGroup.nieve10 = nieve10;
nieveGroup.nieve11 = nieve11;
nieveGroup.nieve12 = nieve12;
nieveGroup.nieve13 = nieve13;
nieveGroup.nieve14 = nieve14;
nieveGroup.nieve15 = nieve15;
nieveGroup.nieve16 = nieve16;
nieveGroup.nieve17 = nieve17;
nieveGroup.nieve18 = nieve18;
nieveGroup.nieve19 = nieve19;
nieveGroup.nieve20 = nieve20;
nieveGroup.nieve21 = nieve21;
nieveGroup.nieve22 = nieve22;
nieveGroup.nieve23 = nieve23;
nieveGroup.nieve24 = nieve24;
nieveGroup.nieve25 = nieve25;
nieveGroup.nieve26 = nieve26;
nieveGroup.nieve27 = nieve27;
nieveGroup.nieve28 = nieve28;
nieveGroup.nieve29 = nieve29;
nieveGroup.nieve30 = nieve30;
nieveGroup.nieve31 = nieve31;
nieveGroup.nieve32 = nieve32;
nieveGroup.nieve33 = nieve33;
nieveGroup.nieve34 = nieve34;
nieveGroup.nieve35 = nieve35;
nieveGroup.nieve36 = nieve36;
nieveGroup.nieve37 = nieve37;
nieveGroup.nieve38 = nieve38;
nieveGroup.nieve39 = nieve39;
nieveGroup.nieve40 = nieve40;



nieveGroup.position.set(x, y, z);

return nieveGroup;

}


// ANIMACIÓN DE LA NIEVE

export function animarNieve(nieveGroup) {

    nieveGroup.nieve1.position.y -= 0.03;
    nieveGroup.nieve2.position.y -= 0.02;
    nieveGroup.nieve3.position.y -= 0.04;
    nieveGroup.nieve4.position.y -= 0.03;
    nieveGroup.nieve5.position.y -= 0.02;
    nieveGroup.nieve6.position.y -= 0.04;
    nieveGroup.nieve7.position.y -= 0.03;
    nieveGroup.nieve8.position.y -= 0.02;
    nieveGroup.nieve9.position.y -= 0.04;
    nieveGroup.nieve10.position.y -= 0.03;
    nieveGroup.nieve11.position.y -= 0.02;
    nieveGroup.nieve12.position.y -= 0.04;
    nieveGroup.nieve13.position.y -= 0.03;
    nieveGroup.nieve14.position.y -= 0.02;
    nieveGroup.nieve15.position.y -= 0.04;
    nieveGroup.nieve16.position.y -= 0.03;
    nieveGroup.nieve17.position.y -= 0.02;
    nieveGroup.nieve18.position.y -= 0.04;
    nieveGroup.nieve19.position.y -= 0.03;
    nieveGroup.nieve20.position.y -= 0.02;
    nieveGroup.nieve21.position.y -= 0.04;
    nieveGroup.nieve22.position.y -= 0.03;
    nieveGroup.nieve23.position.y -= 0.04;
nieveGroup.nieve24.position.y -= 0.03;
nieveGroup.nieve25.position.y -= 0.05;
nieveGroup.nieve26.position.y -= 0.02;
nieveGroup.nieve27.position.y -= 0.04;
nieveGroup.nieve28.position.y -= 0.03;
nieveGroup.nieve29.position.y -= 0.05;
nieveGroup.nieve30.position.y -= 0.02;
nieveGroup.nieve31.position.y -= 0.04;
nieveGroup.nieve32.position.y -= 0.03;
nieveGroup.nieve33.position.y -= 0.05;
nieveGroup.nieve34.position.y -= 0.02;
nieveGroup.nieve35.position.y -= 0.04;
nieveGroup.nieve36.position.y -= 0.03;
nieveGroup.nieve37.position.y -= 0.05;
nieveGroup.nieve38.position.y -= 0.02;
nieveGroup.nieve39.position.y -= 0.04;
nieveGroup.nieve40.position.y -= 0.03;
    


}