//----------------SELECTEURS
// queryselector sʼappelle une METHODE (en realité cʼest une fonction codée a lʼavance)
// document.querySelector("h4").style.background = "grey";
/*on peut injecter toutes les propriétés css*/

// const baliseHTML = document.querySelector("h4");

// console.log(baliseHTML);

// baliseHTML.style.background = "grey";

//----------------------CLICK EVENT

const questionContainer = document.querySelector(".click-event"); //query selector est donc la pour pointer une classe une balise ou un id , on lʼinjecte dans une const pour appeller uniquement la const apres : ici questionContainer
const btn1 = document.querySelector("#btn-1");
const btn2 = document.getElementById("btn-2"); // deux methode pour appeler un id mais get element by id est plus performant et pas besoin dʼutiliser le #
const response = document.querySelector(".click-event p");
// console.log(btn1, btn2, response);

questionContainer.style.borderRadius = "50px"; //on a pas de tiret en js donc les propriétés secrivent en camel case

// questionContainer.addEventListener("evenement", function);
questionContainer.addEventListener("click", () => {
    // console.log("click!");
    // questionContainer.style.background = "red"; //cʼest injecté directement dans le dom du console ( dans la balise div click event box)
    // questionContainer.style.border = "3px solid teal";
    //au lieu dʼinjecter du style dans js on se cree une nouvelle classe dans css et on y met le style quʼon veut
    questionContainer.classList.add("question-click"); //add sert a ajouter une class mais elle ne peut pas se retirer
    // questionContainer.classList.toggle("question-click"); // toggle sert a ajouter class et la retirer si on reclique desuss par exemple , on peut aussi mettre remove mais la ca lʼenleve completement
});
//addEventListener est une methode qui prepare un evenement sur la balise quʼon a pointé
//enevement peut etre : click, mouse move, scroll, submit, input ...
//la function sʼzcrit () => {}
//donc cette balise je tʼajoute lʼevenement click , et des que cet evenement est declenché je veux que tu me fasse le code suivant (donc la fonction fléchée console log)

btn1.addEventListener("click", () => {
    response.classList.add("show-response");
    response.style.background = "green";
});

btn2.addEventListener("click", () => {
    response.classList.add("show-response");
    response.style.background = "red";
});

//-------------------------------------------------------------------------------------------------------------------------

//---------------------------MOUSE EVENT

//***Quand la souri bouge */
const mousemove = document.querySelector(".mousemove");
//console.log(mousemove);

window.addEventListener("mousemove", (e) => {
    //window est au dessus de document
    // console.log(e.target); //e cʼest pour voir les donnée de lʼévenement  et le . target cʼest evenement en question quʼon veut
    mousemove.style.left = e.pageX + "px";
    mousemove.style.top = e.pageY + "px";
});

//***Click de souris (click et declick) */
window.addEventListener("mousedown", () => {
    mousemove.style.transform = "scale(0.5) translate(-100%, -100%)";
    mousemove.style.border = "2px solid teal";
});
window.addEventListener("mouseup", () => {
    mousemove.style.transform = "scale(1) translate(-50%, -50%)";
    mousemove.style.border = "2px solid pink";
});

//*** quand la souri survole une zone ( different du hover) */
questionContainer.addEventListener("mouseenter", () => {
    questionContainer.style.background = "rgba(0, 0, 0, 0.3)";
});

questionContainer.addEventListener("mouseout", () => {
    questionContainer.style.background = "rgba(77, 43, 43, 1)";
}); //quand la souri sort de la zone de question container
//la diff avec le hover cʼest que le hover on survole la zone qui change de style puis quand on ne survole plus il revient au style de base / ici on peut ajouter un 3 eme style avec mouse  out

//***Mouse hover */

response.addEventListener("mouseover", () => {
    response.style.transform = "rotate(2deg)";
});

//------------------------------------------------------------------------------------------------------------------

//-----------------------KEYPRESS EVENT

const keypressContainer = document.querySelector(".keypress");
const key = document.getElementById("key");
const ring = () => {
    //pour ajouter un son
    const audio = new Audio(); //Audio est un objet parce quʼil a une majuscule et il a new devant qui sutilise pour les objets
    audio.src = "../music/Enter.mp3";
    audio.play();
};

//un evenement sur une touche se fait sur document en general
document.addEventListener("keypress", () => {
    key.classList.add("style-keypress");
});
//pour injecter du texte

document.addEventListener("keypress", (e) => {
    key.textContent = e.key;

    if (e.key === "j") {
        keypressContainer.style.background = "pink";
    } else if (e.key === "h") {
        keypressContainer.style.background = "orange";
    } else {
        keypressContainer.style.background = "black";
    }

    //ring(); //pour appeler la const de lʼaudio sur chaque lettres
});

//-----------------------------SCROLL EVENT

//pour faire apparaitre navbar quand on scrolle a un certain moment

const nav = document.querySelector("nav");

window.addEventListener("scroll", () => {
    //les event sur scroll se font sur window et pas sur document
    //console.log(window.scrollY); //window.scrolly donne les données en px de la ou se trouve la scroll bar\

    if (window.scrollY > 120) {
        nav.style.top = 0;
    } else {
        nav.style.top = "-50px";
    }
});

//---------------------------------------------------------------------------------

//------------------------------EVENEMENT FORMULAIRE

const inputName = document.querySelector("input[type='text']");
//console.log(inputName);
const select = document.querySelector("select");
const form = document.querySelector("form");
const cgv = document.getElementById("cgv");

let pseudo = "";
let language = "";

inputName.addEventListener("input", (e) => {
    pseudo = e.target.value; // quand on console.log dans le console du navigateur directement on peut voir les données presente dans la memoire du navigateur
    //ce qui a été écrit dans les input juste avant
});

select.addEventListener("input", (e) => {
    language = e.target.value;
});

form.addEventListener("submit", (e) => {
    e.preventDefault(); // methode pour se premunir du comportement par defaut du nav : on annule le changement de page quand on appuit sur un submit, toujours le mettre avec le e car on reccupere lʼévenement
    //console.log("test");

    console.log(cgv.checked);

    if (cgv.checked) {
        //pour dire quil faut checked les cgv avant de valider le bouton submit
        // cette notation nʼest oas tres bonne mais on peut appeler une balise sans lʼenfermer dans une variable
        document.querySelector("form > div").innerHTML = ` 
            <h3>Pseudo : ${pseudo}</h3>
            <h4>Langage préféré : ${language}</h4>
        `; // ci dessus innerHTML = pour injecter des balise dans la div vide (en html) qui se trouve dans le formulaire que quand on valide le bouton submit
    } else {
        alert("veuillez accepter CGV");
    }
});

//-------------------------------------------------------------------------------------------

//--------------------------LOAD EVENT
//se declenche quand toute la page est chargée , interessant pour le chargement de page (evite probleme performance)
window.addEventListener("load", () => {
    //console.log("document chargé");
});

//-------------------------------------------------------------------------------------------

//----------------------------LES FOR EACH (pour chacun dʼeux ... donne leur telle logique)

const boxes = document.querySelectorAll(".box");
//queryselectorAll pour aller chercher toutes les boites qui ont la classe .box

//console.log(boxes);

boxes.forEach((box) => {
    box.addEventListener("click", (e) => {
        //console.log((e.target.style.transform = "scale(0.7)"));
    });
});
//adosser boxes a toutes les boites qui ont la classe .box avec query S All = cʼest pour dire que quand on va clicker sur chacune des boites on aura un ecouteur dʼevenement

//--------------------------------------------------------------------------------------------------

// -----------------------addEventListener VS onclick

/*document.body.onclick = function () {
    console.log("click");
};*/

//function est la methode a lancienne pour faire la fonction flechée () => {}
//onclick est une methode aussi ancienne mais elle fonctionne toujours

//---les defaut de onclick :
//avec addLis.. on accole un evenement , avec onclick: on ne peut pas faire deux ou plus evenemernt sur la meme balise alors quʼavec add Lis on peut autant de fois quʼon veut

//---les qualité : le onclick peut sʼécrire directement dans le html

//----------

// Bubbling = pour declencher a la fin ( de base eventListener est paramétré en mode Bubbling donc deja sur false ( on est pas obligé de mettre false))
document.body.addEventListener(
    "click",
    () => {
        console.log("click 1");
    }
    //false
);

// Usecapture
document.body.addEventListener(
    "click",
    () => {
        console.log("click 2");
    },
    true
);
//en gros mettre false a click 1 bubbling et true a click 2 usecapture dans le console ca va inverser lʼordre de lecture : au lieu de click 1 click 2 on aura click2 click 1

//--------------------------------------------------------------------------------------------------------------

//-----------------------STOP PROPAGATION

//quand on veut toucher un evenement ou creer un enevement au click (par exemple sur une div) mais quʼon veut pas que les autres evenement au click soient touchés ( body ou windows) . on veut que ce soit cet evenement qui se declenche et qui sʼarrete ( on arrete la propagation)

//il faut se recup lʼévenement e pour pouvoir utiliser la méthode stopPropagation
questionContainer.addEventListener("click", (e) => {
    //alert("test");
    e.stopPropagation();
});

//le click 2 dʼavant en usecapture se charge en premier puis vient lʼalerte puis le click 1

//avec stop propagation le click 1 ne sʼest pas déclenché

//-----------------
//removeEventListener a la place de addEventListener
// pour dire que tel evenement arrete de se produire

//------------------------------------------------------------------------------------------------------------------

//-------------------- LE BOM

//(browser object modele) =/ de DOM

//Lʼobjet window est au dessus de tout ( fenetre) dans window on a le dom (document ...) , le bom (navigateur , screen , location , frames, history, xmlHttpRequest), et javascript (array, object, function ...)

// pour avoir les données de la fenetre il y a plein de parametre comme ca
// console.log(window.innerHeight);
// console.log(window.screenY);

window.open("http://google.com", "cours js", "height=600, width=800"); // pour ouvrir une autre fenetre quand on recharge la page avec le format quʼon voulait le site quʼon veut
//par exemple on peut rediriger vers un formulaire dʼinscription etc

//window.close();

//----evenement adossés a window

//window.alert("hello"); //ici on peut evidement se passer de window

// confirm
btn2.addEventListener("click", () => {
    confirm("voulez vous vraiment vous tromper ?");
});
//sert a confirmer , lʼutilisateur peut annuler si jamais

//prompt

let answer;

btn1.addEventListener("click", () => {
    answer = prompt("entrez votre nom !");

    questionContainer.innerHTML += "<h3>Bravo " + answer + "</h3>"; //si on met pas += on aura dans question container que bravo + answer
});

// compte a rebour
setTimeout(() => {
    questionContainer.style.borderRadius = "300px";
}, 2000);
//ce bout de code tu me lʼexecute dans 2000ms autrement dit dans 2s

// let interval = setInterval(() => {
//     document.body.innerHTML +=
//         "<div class='box'> <h2> Nouvelle Boite ! </h2></div>";
// }, 5000);
//pour stopper lʼapparition des nouvelles boite il faut declarer une let pour set interval puis mettre clear interval dans un addlistener
document.body.addEventListener("click", (e) => {
    //e.target.remove(); //attention pas grand chose avoir avec set interval !!!! quand on clique on supprime les elements
    clearInterval(interval);
});

// object du BOM : location

// console.log(location.href); //pour recup lien dans le console
// console.log(location.host); //le host server
// console.log(location.pathname); // nom du dossier dans le lien
// console.log(location.search); //pour le back end php (comme si on avait un ? dans query)

//location.replace("http://lequipe.fr"); // au rechargement page il nous envoie sur autre page

// window.onload = () => {
//     location.href = "http://twitter.com"; AUSSI POUR REDIRIGER , ICI METHODE decriture de fonction RAPIDE
// }

//objet du BOM : navigator

//console.log(navigator.userAgent); pour voir les infos du nav

//pour connaitre geoloc = vu sur mozzila dev
// var options = {
//     enableHighAccuracy: true,
//     timeout: 5000,
//     maximumAge: 0,
// };

// function success(pos) {
//     var crd = pos.coords;

//     console.log("Votre position actuelle est :");
//     console.log(`Latitude : ${crd.latitude}`);
//     console.log(`Longitude : ${crd.longitude}`);
//     console.log(`La précision est de ${crd.accuracy} mètres.`);
// }

// function error(err) {
//     console.warn(`ERREUR (${err.code}): ${err.message}`);
// }

// navigator.geolocation.getCurrentPosition(success, error, options);

// object bom : history
// console.log(history);
// window.history.back(); // pour retourner en arriere sur les pages
//history.go(-2)  // pour retourner de 2 pages en arriere

//-------------------------------------------------------------------------------------------------------------------------

//------------------------SET PROPERTY
// j
