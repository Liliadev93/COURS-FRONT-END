"use strict";
// //-----------CANVA
// // Canvas = espace où on peut agir graphiquement dessus
// const canvas = document.getElementById("canvas");
// //console.log(canvas);
// const ctx = canvas.getContext("2d");
// // contexte 2d ou 3d ...

// //bonne pratique de mettre les formes dans une fonction et de lʼécouter au chargement de la page
// function draw() {
//     ctx.fillStyle = "rgb(200,0,0)"; //couleur
//     ctx.fillRect(30, 10, 50, 50); //les deux premiers 10 cʼest la position a partir de haut et gauche , et les 2 dernier 50 cʼest la taille)

//     ctx.fillStyle = "rgba(0,100,200,0.5)";
//     ctx.fillRect(70, 50, 100, 50);

//     ctx.fillStyle = "rgba(100,100,200,0.5)";
//     ctx.fillRect(10, 45, 100, 100);
//     ctx.clearRect(15, 25, 40, 40);
//     ctx.strokeRect(125, 75, 50, 50); //pour creer bordures

//     //triangle
//     ctx.fillStyle = "rgba(59, 207, 146, 0.7)";
//     ctx.beginPath();
//     ctx.moveTo(180, 150);
//     ctx.lineTo(100, 75);
//     ctx.lineTo(100, 150);
//     ctx.fill();
// }

// window.addEventListener("load", draw);

//--------------------TRY / CATCH
// fonctionnement : on excecute du code dans un try block (bloc dʼélement, fonction...) = si jamais il y a une erreur ("yes") alors on arrete quoi quil arrive dʼexecuter quoi que ce soit dʼautre et on execute directement le catch block puis la fin, si yʼa pas dʼerreur ("no") alors on ignore le catch block et on va jusquʼa la fin
//catch cʼest pour attraper lʼerreur et pouvoir lʼinterpreter
try {
    // Test un block de code
    maFonction();
} catch (err) {
    //console.log(err);
}

function isValidJSON(txt) {
    try {
        JSON.parse(txt); //.parse transforme une chaine de caractere en objet ou donnée structurée
        return true;
    } catch {
        return false;
    }
}

//console.log(isValidJSON(25));

// -- Finally
try {
    // Test un block de code
    //isValidJSON(25);
    maFunction();
} catch (err) {
    //console.log(err);
} finally {
    //console.log("on est arrivé au bout");
}
//que le try marche ou ne marche pas , le finally sera toujours joué quoi quʼil arrive

// --Throw (jetter , lancer quelque chose)
//pour le backend node.js
//quand on déclare un throw ca arrete toute lʼexecution dʼun code et nous envoie dans la console quʼil y a une erreur
//la veritable difference cʼest que throw cʼest un arret brutel et catch cʼest pour comprendre lerreur et deriver sur un autre bloc de code qui ne fait pas planter lapp alors que throw oui

function isNumber(num) {
    if (isNaN(num)) {
        throw "Not a number !";
    } else {
        console.log("cʼest un nombre");
    }
    //plein de code
}

try {
    isNumber("2d");
} catch (err) {
    //console.log("Erreur : " + err);
}

// -------------- STRICT MODE
// Js est un langage qui evolue, mais avec le temps yʼa tout qui est permis et donc moins de message dʼerreur donc ils ont crée un strict mode où yʼa + dʼerreur qui remonte et tout ce qui a été fait dans js en ans nʼest pas permis

//pour activer le strict mode au debut de la page faut ecrire :

//"use strict";

//voiture = "Toyota";
//console.log(voiture); //renvoie une erreur

//on doit donc ecrire
let vago = "Toyota";
vago = "Honda"; // Pas de problème, on peut la changer
console.log(vago);

// MODULE (IMPORT & EXPORT de fonction)
// voir dans le dossier TEST_JS_FROMSCRATCH
