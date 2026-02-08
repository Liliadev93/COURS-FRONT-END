// fichier script.js
/*
Juste quelques lignes de code pour illustrer les commentaires JS
*/
//alert("Bonjour encore");
// affiche bonjour encore

// alert('çette ligne est désactivée')  // cette ligne est désactivée
console.log("message1");
console.log("message2");

let maSuperVariable = "hello";

console.log(maSuperVariable);

//UNE VARIABLE Cʼest un espace de stockage : une boite dans laquelle on va mettre toutes les données quʼon veut
//dans let variable = "Hello" , hello est la donnée
//il faut savoir que lʼélement a droite donc Hello passe sa valeur a gauche donc a variable

//************ LES VARIABLES ************
// var est ancien : cʼetait une variable quʼon pouvait reutiliser, facon unique de déclarer
var unTexte = "voici un texte";
console.log(unTexte);
// attention je met pas de guillemet a unTexte sinon il va comprendre consolelog la chaine de caractere unTexte

//maintenant 2 facon de declarer une variable :
const prenom = "justine"; //cʼest une variable qui change pas
console.log(prenom);
//pour modif une variable on dit dʼabbord const variable = puis on modif plus tard dans le projet sans avoir a redire const
// prenom = "julie";
//erreur dans la console nav car la const est constante pas possible de le modif mais let est modifiable :
let unChiffre = 24;
console.log(unChiffre);

unChiffre = 22;
//attention si on avait mis consollog entre les deux changement de variable la console aurait affiché 24 et si je marque dans la console du nav console.log unChiffre il mʼaffichera le 22

//************ LES GUILLEMETS ************

let chaine = "Je suis lʼune chaine de caracteres";
//en js , les ' ou " on prend celui quʼon veut ca nʼa pas dʼimportance

// ************ LA CONCATENATION ************
//si petite chose a concatener on fait avec +
let nouvelleChaine =
    "chaine précédente : " + chaine + ". Voila cʼétait le contenu";

//si beaucoup de chose a concatener : on utilise `` et ${} pour la variable
let autreConcatenation = `chaine précédente heyhey : ${chaine} . Voila cʼétait le contenu`;

console.log(autreConcatenation);

//************ TYPE DE DONNES ************
// !!! type primitif ( null, undefined, boolean, number, bigint, string, symbol)
//Les variables de type primitif ne peuvent contenir qu’une seule valeur et la valeur elle-même d’une primitive est non mutable
let string = "Je suis une chaine de caractere";

let number = 24; // attention "24" est une chaine de caractere

let boolean = false; //ou true

//!!! type objets ( tableau, date, function, object ...)

let array = ["je", "suis", 47, true]; //array est un tableau : il se caracterise par les [ ] , 2 chaines de carractere (string), un number et un boolean

//les objects se caracterisent par { }
// chaque element de lʼobject a une clé et une valeur
let object = {
    prenom: "audrey", //clé = prenom et valeur = audrey
    age: 33,
    ville: "bordeaux",
};

let arbre; //si je ne connais pas encore la valeur de la variable arbre je peux laisser comme ca pour quʼun utilisateur la remplisse plus tard par exemple
//  ou plus tard dans mon projet je peux dire :
arbre = "sapin";
//on peut donc creer une boite et dire au nav garde la en memoire et jʼy meetrais des choses un peu plus tard

//************ LES OPERATEURS ************

console.log(4 + 5);
console.log(4 - 5);
console.log(4 / 5);
console.log(4 * 5);
console.log(4 ** 5); //4 puissance 5

//************ LES OPERATEURS DʼAFFECTATION ************
console.log("operateur dʼaffectation");

let total = 0;

total = total + 1; //pas bonne pratique

total++; //++ ou -- = tu rajoutes (incremente) ou soustrait 1
console.log(total); // la console montre 2 car on a fait dʼabord total + 1 puis total++

total += 5; // en disant ca on ajoute 5
total -= 4;
total *= 2;

console.log(total);

//************ STRUCTURE DE CONTROLE ************ (pour faire des comparaison)
let x = 2;
let y = 2;

// if (x > y) {
//   //if cʼest le mot clé pour demarer une comparaison
//   alert("Yes x plus gros que y");
// } else {
//   //else cʼest si cʼest faux
//   alert("Y plus grand!");
// }

// if (x > y) {
//   alert("BRaVO");
// } else if (y > x) {
//   //on teste une nouvelle condition si la premiere nʼest pas remplie
//   alert("non");
// } else {
//   alert("ils sont egaux");
// }

if (x) {
    //pour savoir si la variable existe et est donc true
    console.log("x existe !");
}

// if ((x = y)) { ATTENTION ON TESTE PAS LʼEGALITE ICI CʼEST POUR PASSER LA VALEUR DE Y A X
//   //ce quʼon vient de lui demander : cʼest de passer la valeur y a x
//   console.log("ils sont egaux");
// }

// if (x === y) { LA CEST POUR TESTER LEGALITE
//   //attention on met 3 =
//   //mais la on teste lʼégalité de x et y en type (si cʼest une string ou un number ) et en valeur
//   // console.log("test egalité de x et de y");
// } else {
//   // console.log("pas egaux");
// }

let a = 2;
let b = "2";
if (a == b) {
    //   //attention on met 2 =  la cʼest juste pour tester lʼégalité de valeur sans prendre en compte le type
    console.log("ils sont egaux a et b");
} else {
    console.log("pas egaux a et b");
}

// || : ou  et  && : et

if (x < y || x > 6) {
    // OUI car une des condition est remplie
    console.log("OUI");
}

if (x < y && x > 1) {
    //il va pas sʼafficher car toutes les conditions ne sont pas reunies
    console.log("OOUI");
}

//************ LES FONCTIONS ************
console.log("LES FONCTIONS");
//JS est un lego avec lequel on imbrique des variables et des fonctions pour faire des applications
// une fonction est un algorithme de chose a faire, comme une recette de cuisine : par etape , on automatise les choses

//ici cʼest une fonction classique (a lʼancienne)
function calculs() {
    console.log("je fais un truc");
    console.log(5 + 6);
    alert("calcul terminé");
}
//  attention pour que la fonction se joue il faut IMPERATIVEMENT LʼAPPELER :
//calculs();

//fonction fléchée

const addition = (a, b) => {
    console.log(a + b);
};

//a et b sont des données quʼon a pas dʼavance, on va les demander quand on va apl la fonction
// => cʼest automatiquement une fonction

addition(4, 3);
//la dans la console nav il ecrit NaN = note a number : il faut lui passer les chiffre qui remplace a et b
addition(432, 68597);

//(a, b) cʼest le parametre et donc la porte dʼentree pour la fonction

//************ LA PORTEE DES VARIABLES ************

function add2() {
    let c = 4;
    console.log(c + 2);
}

add2();
//on peut declarer des variables dans une fonction qui sera utile uniquement dans cette fonction : elle nʼexistera que dans la fonction donc si on fait un console.log(a) il va dire error
