import * as THREE from "../js/three.module.js";
import { FontLoader } from "../js/FontLoader.js";
import { TextGeometry } from "../js/TextGeometry.js";
export default function E01 (x, y, z) {
    
// CARTEL DE BIENVENIDA
// TABLA DE MADERA
var geometriaCartel = new THREE.BoxGeometry(7, 3, 0.35);
var materialCartel = new THREE.MeshPhongMaterial({
    color: 0x1A2F52
});
var cartel = new THREE.Mesh(geometriaCartel, materialCartel);
cartel.position.set(0, 2.5, 25);
//scene.add(cartel);

// POSTE IZQUIERDO
var posteIzquierdo = new THREE.Mesh(
    new THREE.BoxGeometry(0.35, 3, 0.35),
    materialCartel
);
posteIzquierdo.position.set(-2.8, 1.5, 25);
//scene.add(posteIzquierdo);

// POSTE DERECHO
var posteDerecho = new THREE.Mesh(
    new THREE.BoxGeometry(0.35, 3, 0.35),
    materialCartel
);
posteDerecho.position.set(2.8, 1.5, 25);
//scene.add(posteDerecho);


// TEXTO DEL CARTEL
var loaderTexto = new FontLoader();
loaderTexto.load('font/helvetiker_bold.typeface.json', function(font) {
    // TITULO
    var geometriaTitulo = new TextGeometry(
        'FELIZ NAVIDAD',
        {
            font: font,
            size: 0.50,
            height: 0.08
        }
    );
    var materialTexto = new THREE.MeshPhongMaterial({
        color: 0xFFF0C2
    });
    var titulo = new THREE.Mesh(geometriaTitulo, materialTexto);
    titulo.position.set(-2.60, 2.8, 25.5);
   

    // MENSAJE
    var geometriaMensaje = new TextGeometry(
        'Bienvenidos a nuestra posada',
        {
            font: font,
            size: 0.28,
            height: 0.05
        }
    );

    var mensaje = new THREE.Mesh(geometriaMensaje, materialTexto);
    mensaje.position.set(-2.70, 2, 25.5);
   
    letreroGroup.add(titulo,mensaje);

});

    const letreroGroup = new THREE.Group();
    letreroGroup.add(cartel,posteDerecho,posteIzquierdo);
    letreroGroup.position.set(x, y, z);
    return letreroGroup;
}