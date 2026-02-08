//XMLHttpRequest : avant Fetch : cʼest chiant donc ils lʼont fait evoluer mais voyons ensemble quand meme car toujours visible dans vieux code js

function reqListener() {
    // console.log(this.responseText);
}

let req = new XMLHttpRequest();
req.onload = reqListener;
// req.open("get", "data.txt", true);
// req.open("get", "data.json", true);
req.open("get", "https://api.blablagues.net/?rub=blagues", true);
req.send();

//POURQUOI MAINTENANT CʼEST MIEUX ?

//------------------------------------
// FETCH

// fetch = va chercher en anglais

fetch("monlien", "objects options").then((response) => {
    //then permet de faire une promesse, quand on a dit ce quʼon veut aller chercher "then = puis"
    //response = reponse du serveur
    //console.log(response);
    //on peut faire dʼautre then mais on peut faire aussi un catch );
});
//.catch((err) => console.log(err));
//si la requete nʼest pas passé tu mʼattrape lʼerreur et tu me la logue

fetch("data.txt").then((res) => res.text());
//.then((data) => console.log(data));

fetch("data.json").then((res) => res.json());
//.then((data) => console.log(data));

//-------------------------------------
// LES OPTIONS DE REQUETTES

/*en plus du lien on peut passer des options (object de données, dʼinfo, dʼautorisation...)*/

const myHeaders = new Headers();
const init = {
    method: "GET", //pour obtenir des données (get = fourni moi les données pour que je puisse les lire), de base le fetch a deja un GET
    headers: myHeaders,
    mode: "cors", //gere les permissions
    cache: "default", //type de cache ....
};

//fetch("data.json", init).then((res) => console.log(res));

//GET =  fournir, lire des données
//POST = envoyer des données au serveur (incrémente des données dans base de données par ex)
//PUT = update = met a jour des données
//DELETE = supprime des données

//faut penser CRUD => Create (post), Read (get), Update (put), Delete (delete)

//MAINTENANT on va se simuler un serveur (comme si on taffait avec un vrai serveur mais sans avoir de back) POUR POSTER DES DONNéES
// avec json serveur et  node.js = cʼest le moteur de javascript en dehors du nav, permet aussi de recup des bibliotheques
//ce qui nous interesse cʼest npm (gestionnaire de paquets)

//en installant json-server via npm on peut se creer une fausse base de données en local : ici on a un fichier db.json
//cʼest comme si cetait une base de données distante

//on va incrementer des données dans db.json

const init2 = {
    method: "POST",
    headers: {
        "Content-Type": "application/json", //on precise quʼon envoie du json
        //on peut aussi mettre dʼautres choses comme des tokens dʼidentification
    },
    body: JSON.stringify({
        pseudo: "Lilia",
        message: "heyheyhey",
    }),
    mode: "cors",
    credentials: "same-origin",
};

document.querySelector("form").addEventListener("submit", () => {
    fetch("http://localhost:3000/posts", init2).then(() =>
        console.log("données postées"),
    );
});

//---------------
// LʼASYNCHRONE

//pouvoir executer du code et dire attend avant de faire ceci,  que ceci sʼexecute ...

//la facon la plus primaire cʼest avec setTimeout

setTimeout(() => {
    // console.log(" apparition 3 seconde plus tard");
}, 3000);

// meilleure facon : promise et async await

//----- Promise
fetch("monlien").then((res) => res);
//le .then ne sera excecuté que si on a un retour de fetch , cʼest ca la promesse

//------ Async Await
// dans une declaration de fonction je te declare cette fonction comme asynchrone et a partir de maintenant quand je te met await : tu attend que ca sexecute

async function fetchData() {
    await fetch("monlien");
    //des quʼon met async sur une fonction il attend le await : des quʼil voit await il attent que le fetch donne une reponse avant de poursuivre avec executeFonction()

    executeFonction();

    //on peut faire une cascade de await
    await executeFonction2();
    await console.log("coucou");
    await console.log("salut");
    await console.log("bye");
}
//on peut utiliser lasync await et le promise dans un meme projet

// dans une fonction fléchée on doit ecrire comme ca :
const maFonction = async () => {};

//------------------------
//JSON = javascript Object Notation

//la facon de noter des objets en js pour les echanger entre serveurs et clients

//Methode .json()

//cʼest une methode qui sʼauto resout toute seule cʼest pour ca quʼon la met dans une promesse en renvoyant le body de la requete

fetch("data.json")
    .then((res) => res.json())
    .then((data) => {
        //stringify = transforme un objet js en chaine de caractere json
        let settings = JSON.stringify(data);
        //console.log(settings);
        //parse = transforme une chaine de caractere json en objet js
        //console.log(JSON.parse(settings));
    });

// -----------\
// WEB API

//api de base dans javascript et dans le nav (ex : geolocation , canva , history , local storage ( client storage ))

//CLIENT STORAGE
//local storage

//la capacité de stockage du local storage est plus importante que les cookies
//et les données ne transite pas alors que cookies oui

localStorage.data = "Je stocke de la data";
//console.log(localStorage.data);
document.body.textContent = localStorage.data;

localStorage.data2 = "juste pour supprimer";
localStorage.removeItem("data2");

//on peut pas lui passer un array ou un objetc juste une string

const obj = {
    pseudo: "Lilia",
    age: 25,
};

localStorage.user = JSON.stringify(obj);

//console.log(JSON.parse(localStorage.user));
//et voila comment on transforme un objet en string json puis ensuite pour lʼafficher dans la console en objet js normal

//SESSION STORAGE

//meme chose que local storage mais les données sont supprimées a la fermeture de lʼonglet

sessionStorage.dataSettings = "55px";

//console.log(sessionStorage.dataSettings);

sessionStorage.clear();

// LES COOKIES
//quelque chose qui est envoyé dʼun serveur a un nav et qui est stocké par le nav
//tous les cookies qui sont stockés sont envoyés a chaque requete : permet de verifier que personne connectée ou autre ou comme un token ( plein dʼautre chose)
document.cookie = "username=Lilia; expires=Fri; 31 Dec 2024 23:59:59 GMT";
// de base un cookie si on ne lui donne pas de date dʼexpiration il est supprimé a la session

//bonne pratique du cookie

document.cookie = "pseudo=Lilia; path=/; max-age=360000; secure; samesite";
//max age en mili secondes ou expire en format date JS chiant
//samesite = empeche le cookie dʼetre envoyé par des sites tiers
//path = origine du domaine
// httos only = securise le cookie

//-----------------
