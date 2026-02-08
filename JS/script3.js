//RAPPEL TYPE DE DONNES

let string = "chaine de caractere";
let number = 25;
let boolean = true; //ou false
let maVariable;
//console.log(typeof maVariable); //dans le console ca va nous dire undefined car on a pas donné de valeur a la variable
let maVariable2 = null;
//console.log(typeof maVariable2); //la dans ce cas null renvoie a un object donc console va ecrire object
//quand on met null cʼest comme une valeur, en tout cas elle est typée

// LES TABLEAUX

let array = ["bordeaux", "toulouse", "lyon"];
//[] = tableaux different de objet {}

//console.log(array);
//on demarre au numéro 0 dans un tableau => bordeaux est le 0 toulouse 1 ....

//console.log(array[1]);
//pour afficher que toulouse voila comment on ecrit

//console.log(array[1][5]);
//pour afficher le 5eme element du mot 1 donc ca sera le u de touloUse vu quʼon commence a compter depuis 0

let array2 = ["lyon", 24, true, [1, 2], { nom: "Denis" }];
//on peut faire un tableau avec plusieurs types de données dedans , chaine , number, boolean, un autre tableau dans le tableau et un objet
//lobjet comporte donc des { } et un index (ou clé) : nom (comment est ce quʼon va appeller le mini espace de stockage)

//console.log(array2[4].nom);
//pour afficher uniquement la valeur sans lʼindex (ou clé) de lʼobjet

//LES OBJECTS
//dans un objet {index : valeur}

let objet = {
    pseudo: "denis",
    age: 33,
    technos: ["JS", "React", "NodeJs"],
    admin: false,
};
//un objet peut etre un utilisateur par exemple , ici avec tous les type de données

//console.log(objet.technos[0][1]);
//voila comment on se balade dans lʼobjet

objet.adresse = "22 rue du code";
//pour rajouter un element a lʼobjet
//parcontre si jʼavais mis un index(ou clé) quʼil connait ex objet.age = "22rue du code" il aurait écrasé 33 et aurait mis cette derniere valeur a la place dans lʼindex(ou clé) age

//cʼest pas vraiment possible de stocker un objet dans un objet, cʼest un peu compliqué
//donc quand on a pleins dʼobjets on les stocke dans un tableau
let data = [
    {
        pseudo: "denis",
        age: 33,
        technos: ["JS", "React", "NodeJs"],
        admin: false,
    },
    {
        pseudo: "samia",
        age: 24,
        technos: ["CSS", "React", "NodeJs"],
        admin: false,
    },
    {
        pseudo: "nico",
        age: 42,
        technos: ["PHP", "React", "NodeJs"],
        admin: true,
    },
];

//console.log(data[2].pseudo[0]);
//pour afficher le n de nico dans lʼindex (ou clé) pseudo du rang 2 du tableau

//-----------------------------------------------------------------------------------
//LES STRUCTURES DE CONTROLE

//moyens de controler des choses par exemple avec les conditions if else, while ...

//---IF ELSE
if (data[0].age > data[1].age) {
    //console.log(data[0].pseudo + " est plus agé que " + data[1].pseudo);
} else {
    //valeur si faux
}
//donc ici si le rang 0 du tableau data (objet de denis) index(ou clé) AGE > que rang 1 (samia) = alors tu me fais un console log / si ce nʼétait pas le cas le console nʼaffiche rien ou si on met un else bah il afficherait autre chose

//si il nʼy a quʼune ligne de condition, on peut faire comme ca sans accolade :
// if (valeur a tester)
//     valeur si vrai
// else
//     valeur si faux

//en ternaire
// valeur a tester ? si vrai : si faux

//---WHILE (TANT QUE)
let w = 0; //valeur de depart

while (w < 10) {
    w++;
    //console.log("La valeur de w est de : " + w);
}
//tant que w < 10 (il commence a 0) => tu fais w + 1
//cʼest une boucle

//---DO ... WHILE
let d = 0;

do {
    d++;
    //console.log(d);
} while (d < 5);

//fais d++ tant que d < 5

//---BOUCLE FOR

for (const user of data) {
    document.body.innerHTML += `<li>${user.pseudo} - ${user.age} ans</li>`;
}

//for sʼutilise avec des ( dans lesquelles on met une variable ou une const) ici user cʼest nous qui lʼavons inventé
//ca veut dire que dans tableau data chaque elements (donc chaques objets) sʼappellera individuellement user
//donc la boucle for va faire tourner le tableau et a chaque tour on peut lui donner une logique
//avec les accent grave on a pas besoin de mettre des + on ecrit tout normalement et on met des $ avant les  logiques JS
//+= sert a ne pas ecraser tout ce quʼil y avait avant dans le body avec innerHTML de base

//si on voulait afficher que samia
// for (const user of data) {
//     if (user.pseudo === "samia") {
//         document.body.innerHTML += `<li>${user.pseudo} - ${user.age} ans</li>`;
//     }
// }

//voici un exemple de ce quʼon peut faire avec for , permet de faire tour a tour et de mettre une logique sur chacun des tours
for (const user of data) {
    if (user.admin) {
        //console.log(`${user.pseudo} est admin`);
    } else {
        //console.log(`${user.pseudo} n'est pas admin`);
    }
}

//---autre boucle for

for (i = 0; i < data.length; i++) {
    //console.log(i);
    //console.log(data[i].technos[0]);
    document.body.innerHTML +=
        "<h2>" +
        data[i].pseudo +
        " : technos pref =  " +
        data[i].technos.join("/") +
        "</h2>";
}
//on déclare la valeur de i en premier , ensuite on dit jusquʼou on boucle (tant que i est inferieur a data.lenght = tu continu dʼexecuter ta boucle) et le dernier element on dit ce quʼil faut faire (ici incrementation a chaque tour que la boucle < data.lenght)
//console.log(data.lenght) permet de savoir combien de rang il y a dans un tableau
//.join("/") est une methode qui permet de mettee des / au lieu des virgule par defaut quand un tableau JS est affiché
//les boucle for comme celle ci sont interessante si on comprends bien lʼalgorithme par exemple avec les tri a bulle ...

//---SWITCH

// document.body.addEventListener("click", (e) => {
//     //console.log(e.target.id); quand je fais ca dans le console je nʼai que id qui saffiche
//     if (e.target.id === "javascript") {
//         document.body.style.background = "orange";
//     }
//     if (e.target.id === "php") {
//         document.body.style.background = "yellow";
//     }
//     if (e.target.id === "python") {
//         document.body.style.background = "pink";
//     }
// });
//quand je clique sur javascript le fond dʼécran devient orange
//quand je clique sur php le fond dʼécran devient jaune
//quand je clique sur python le fond dʼécran devient rose
//au lieu de creer des if en cascade on utilise switch

document.body.addEventListener("click", (e) => {
    //console.log(e.target.id); quand je fais ca dans le console je nʼai que id qui saffiche
    switch (e.target.id) {
        case "javascript":
            document.body.style.background = "orange";
            break;
        case "php":
            document.body.style.background = "yellow";
            break;
        case "python":
            document.body.style.background = "pink";
            break;
        default:
            null;
    }
});

//--------------------------------
//--- LES DIFFERENTES METHODES
//methode = fonction déja codée par JS pour eviter de perdre du temps

//---------Methodes String

// let string2 = "JavaScript est un langage orienté objet";

// console.log(typeof string2);
// //typeof est une methode

// console.log(eval(parseInt("1") + 2));
// //eval permet de conquatener "1" + 2 meme si ils sont de type differnets donc ca fera 12 et parcontre si on rajoute en plus parseInt ca permet de transformer un string en number
// //donc ici parseInt = 1 + 2 = 3

// console.log(isNaN(string2));
// //permet de savoir si la variable string2 nʼest pas un nombre (is not a number) le console va dire true

// console.log(string2.length);
// console.log(string2[string2.length - 1]); //pour connaitre le dernier caractere par exemple

// console.log(string2.indexOf("langage"));
// //pour connaitre le chiffre de ou se place le mot langage le console me donne 18 , et si javais mis un mot ou une lettre quʼil nʼy a pas dans string2 il mʼayraut affiché -1

//let newString = string2.slice(20); // pour couper la phrase string2 et enlever les 20 premiers caracteres
// let newString = string2.slice(5, 17); // pour enlever 5 premier caractere et enlever a partir du 17eme

// console.log(newString);

// console.log(string2.split("i")); // pour enlever la lettre i par exemple , et isoler les bouts de phrqses entres les suppression de i
// console.log(string2.split(" ")); //on peut aussi mettre un espace entre les guillemet pour enlever tous les espaces ca permettra dʼisoler tous les mots

// console.log(string2.toUpperCase()); //pour mettre tout en majuscule
// console.log(string2.toLowerCase()); //minuscule

// console.log(string2.replace("JavaScript", "PHP")); //pour remplacer le mot JavaScript par PHP

//-------Methode number

// let number2 = 42.1234;
// let numberString = "42.12 est un chiffre";

// console.log(number2.toFixed(2));
// //permet de garder que 2 chiffres apres la virgule

// console.log(parseInt("43"));
// //rendre chaine de caractere en chiffre
// console.log(parseInt(numberString));
// //le premier chiffre quʼil trouve il nous le retourne , parcontre en chiffre entier

// console.log(parseFloat(numberString));
// //la il garde le chiffre en entier avec la virgule

// console.log(Math.PI);
// //ca nous met le chiffre pi 3.14...

// console.log(Math.round(4.6));
// //pour arrondir un chifffre a virgule au plus proche ici 5

// console.log(Math.floor(4.9));
// //arrondir au chiffre inferieur quoi quʼil arrive ici 4

// console.log(Math.ceil(4.1));
// //arrondir au chiffre supperieur quoi quʼil arrive ici 5

// console.log(Math.pow(2, 7));
// //les puissances : ici 2 puissance 7 et le conbsole renvoie 128

// console.log(Math.sqrt(16));
// //racine carrée de 16 , cobsole envoie 4

// console.log(Math.random() * 100);
// //chiffre random entre 0 et 1 et si  on met * 100 unchiffre entre 0 et 100 a virgule
// console.log(Math.floor(Math.random() * 100));
// //et si on voulait un chiffre entier entre 0 et 100

//---------Methode Array tableau
// utile quand on fera appel aux API ou pour traiter des données

let array3 = ["Javascript", "php", "python"];
let array4 = ["Ruby", "React"];

//let newArray = array3 + array4;
//console.log(newArray);
//la ca nous concatene les deux tableau mais ca les fusionne pas

//let newArray2 = array3.concat(array4);
//console.log(newArray2);
//la cʼest cest ce quʼon veut on a fusionné les deux tableaux

// let newArray3 = [...array3, ...array4];
// console.log(newArray3);
//... = le spread operateur permet aussi de faire fusionner les deux tableaux : si on les avait pas mis ca aurait concatené les deux tableau dans 1 mais pas fusionné

// console.log(array3.join(" "));
//deja expliqué , on peut mettre ce quʼon veut entre les "" et les ( ) avec join

//console.log(array3.slice(1));
//decoupe moi le 1er element du tableau, si javais mis 2 ca aurait decoupé les 2 1er elemennt du tableau
//peut prendre 2 parametre : si je met array3.slice(1, 2) il me garde php si je met 2, 3 il me garde python ....

//console.log(array3.indexOf("python"));
//pour rechercher le rang dans le tableau

//array3.forEach((languages) => console.log(languages));
//cette mthode marche pour tableaux et objets : a chaque tour , lʼélement individuel tu lʼappelles languages, donc log moi tous ceux qui sappellent languages

//console.log(array3.every((language) => language == "php"));
//on teste si dans chaque tour , chaque element du tableau il y a ecrit "php " donc la il renvoi false

//console.log(array3.some((language) => language == "php"));
//ici : est ce que tu trouves php quelque part il renvoie true , attention il faut que ce soit la chaine de caractere ecrite en entier

//let shift = array3.shift();
// console.log(shift); //il renvoi javascript
// console.log(array3); // il renvoie le tableau avec la coupure shift
//shift permet dʼenlever le 1er element du tableau

//console.log(array3.pop());
//pour retirer le dernier element du tableau

// const restArray = array3.splice(1, 1, "C++"); //la cʼest pour lui dire a quel index il commence dans le tableau puis combien tu enleve dʼélement et par quoi tu remplace : ici tu remplace php (index 1) par c++
// console.log(restArray);
// console.log(array3);

// const restArray = array3.splice(0, 2, ...array4);
// console.log(array3);
//la on vient de remplacer les 2 1er element par array4 avec le spread et splice

// --- IMPORTANT pour MANIPULATION DE TABLEAU

let arrayNumber = [4, 74, 28, 12, 1];

//console.log(arrayNumber.reduce((x, y) => x + y));
//pour additionner tous les number du tableau , comment est ce quʼon veut quʼils soient calculé , ici on met x + y pour additionner , on peut mettre tous les opérateurs quʼon veut

// arrayNumber.push("coucou");
//push permet dʼajouter nʼimporte quel type de donnée a un tableau
// console.log(arrayNumber);

// ---encore plud important pour manip de tableau ( filter [filtrer] , sort [trier], map [lister les choses])

// console.log(arrayNumber.filter((numberCanard) => numberCanard > 10));
// //pour garder (filtrer) les nombre > 10 par exemple

// console.log(arrayNumber.sort());
// //si on met juste (arrayNumber.sort()) il range tous les 1er chiffres des nombres par ordre croissant = [1, 12, 28, 4, 74] cʼest pour ca que le 4 se retouve dans cette position
// console.log(arrayNumber.sort((a, b) => b - a));
// // a est le plus petit b est le plus grand , tous le monde les ecrit comme ca cʼest une convention mais on peut mettre ce quʼon veut
// //si on met b - a = classement du plus grand au plus petit dans lʼordre nimérique = ORDRE DECROISSANT
// //si on met a - b = ORDRE CROISSANT

// console.log(
//     arrayNumber
//         .filter((numberCanard) => numberCanard > 10)
//         .sort((a, b) => b - a)
// );
//on peut ajouter plusieurs methode , affiche moi et range moi par ordre decroissanr les chiffre > 10

// arrayNumber.map((numberDiamant) => console.log(numberDiamant));
// //ca veut dire quʼon a appellé chaque element numberCouillon et le console enumere a la suite tous les numberDiamant
// document.body.innerHTML += arrayNumber
//     .map((numberDiamant) => `<li> ${numberDiamant} </li>`)
//     .join("");

//----METHODE OBEJTS

document.body.innerHTML += data
    //.filter((user) => user.admin === false)
    .filter((user) => user.pseudo.includes("a"))
    .sort((a, b) => b.age - a.age) //pour ranger dans un objet
    .map(
        (user) => `
<div class="user-card">
    <h2>${user.pseudo}</h2>
    <p>Age : ${user.age} ans</p>
    <p>Status : ${user.admin ? "Modérateur" : "Membre"}</p> 
</div>
`
    )
    .join("");
//on peut mettre une ternaire dans la logique dʼaffichage : user.admin est ce que tu es true ? si oui marque "modérateur" , pour autre cas marque "membre"

//----LES DATES

//--dates classiques

let date = new Date();
//console.log(date);

//--TimeStamp
//cʼest le temps qui sʼest ecoulé depuis 1970 en milli sexonde
let timestamp = Date.parse(date);
//console.log(timestamp);

//--IsoString

let iso = date.toISOString();

//pour remettre les dates a lʼendroit .... il faut creer une fonction
function dateParser(chaine) {
    let newDate = new Date(chaine).toLocaleDateString("fr-FR", {
        year: "numeric",
        month: "long", //on peut mettre short ici pour ecrire sept au lieu de septembre par ex | on peut aussi mettre numeric
        day: "numeric",
        hour: "numeric",
        minute: "numeric",
    });
    return newDate;
} //voir la doc pour locate date string si on doit taffer avec une date
// console.log(dateParser(date));
// console.log(dateParser(timestamp)); //meme resultat avec celui ci
//console.log(dateParser(iso));

//--------------DESTRUCTURING

let moreData = {
    destVar: ["Element 1", "Element 2 "],
};
//log = element 1
//console.log(moreData.destVar[0]);

//on vient de destructurer le tableau : ce qui fait quʼon a plu a apl moreData mais juste destVar, cʼest un raccourci
const { destVar } = moreData;
//cʼest comme si on disait const destVar = moreData.destVar;

//ici le log = element 1
//console.log(destVar[0]);

let array5 = [70, 80, 90];
// console.log(array5[0]);
// console.log(array5[1]);
// console.log(array5[2]);

//pour aller plus vite au lieu decrire tout le temps array5[0] on va se declarer lʼinterieur du tableau en variable et on aura quʼa apl la variable dans le log
let [x, y, z] = array5;

// console.log(x);
// console.log(y);
// console.log(z);

//console.log(iso); //pour afficher la date iso , car on va la couper et la remettre dans lʼordre pour afficher que la date et pas lʼheure
const dateDestructuring = (chaine) => {
    //cʼest comme si on ecrivait function mais ici cʼest fléché
    let newDate2 = chaine.split("T")[0]; // on coupe au T = ca nous donne deux tableau coupé au T | puis on garde que le tableau 0, on a reussi a isoler le tableau 0 (donc juste la date)
    let [y, m, d] = newDate2.split("-"); //maintenant on attribue y m et d (year month day) a la newDate2 et on coupe la date en plusieurs element y m et d
    return [d, m, y].join("/"); //on remet la date dans lʼordre et on join avec des /
};
//console.log(dateDestructuring(iso));

//---------------DATASETS

// datasets = des données quʼon peut mettre dans des balises (balise = en quelque sorte des objets)
//ca peut remplacer les id ou les class qui sont pas assez parlante ou si on veut stocker des donnée communes a certaines balises

const h3js = document.getElementById("javascript");
//console.log(h3js.dataset.lang); //on a rajouté data-lang (ou data- quelquechose) dans les balise html du h3 et pour le retrouver dans js on fait dataset.lang

const h3 = document.querySelectorAll("h3"); //pour toutes les data-lang
// h3.forEach((language) => console.log(language.dataset));

//-------------------REGEX

//expression réguliere , tester des chaines de caractere et voir si elles correspondent par exemple une adresse email on sait quʼelle doit pas contenir de caractere spéciaux (or "-" et "_" et "@") et nom de domaine . en gros faut pas quʼil ai de charabia

let mail = "lilia.chahed56@gmail.com";
//.search est pas trop utilisé
// console.log(mail.search(/lilia/)); // si il trouve il renvoie 0 comme true
// console.log(mail.search(/lilialdfihggsfd/)); // si il trouve pas il renvoie -1 comme false

//regex replace pour remplacer lilia par de
//console.log(mail.replace(/lilia/, "de"));

//regex pour tester si lʼexpression reguliere elle matche
// console.log(mail.match(/LIlia/)); //renvoie null quand ca matche pas
// console.log(mail.match(/LIlia/i)); //en revanche si je glisse un i ca renvoie a un tableau et ca matche , on est plus sensible a la casse
// console.log(mail.match(/[zui]/)); //je cherche si ces caractere figurent dans mail : est ce que tu trouves un z , un  u ou un i | oui il trouve un i car il renvoie un tableau avec i
// console.log(mail.match(/[123]/)); //avec les chiffres // il renvoie null
// console.log(mail.match(/\d/)); //pour tous les chiffres
// console.log(mail.match(/[a-z]/)); //pour toutes les lettres

//CʼEST AVEC UNE REGEX QUʼON CONTROLE UN MOT DE PASSE : QUAND ON DIT AUX UTILISATEUR DE METTRE AU MOINS UN CARACTERE SPE OU UN CHIFFRE OU UNE MAJUSCULE

//POUR CONTROLER UN MAIL
//console.log(mail.match(/^[\w._-]+@[\w.-]+\.[a-z]{2,4}$/i)); // \w = tous les caractere chiffre ou lettres // le chapeau permet de commencer une chaine et $ de le finir

//POUR CREER UN SEPARATEUR DE MILLIER
let separator = 2654874654;

console.log(separator.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ")); //on passe la valeur separator en chaine de caractere avec toString
//et on met .replace pour faire un regex " tous les trois elements tu me fait une séparation (moi jʼai mis " " espace
