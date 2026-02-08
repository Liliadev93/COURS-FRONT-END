const obj = {
    //clée : valeur
    pseudo: "lili",
    ville: "tozeur",
    admin: false,
};

// let array = [1, 2, 3];
// console.log(typeof array);

// console.log(typeof null);
// console.log(typeof document.body);

// tous renvoies object

// ajouter a un objet
obj.age = 24;
// console.log(obj);
// ou
obj["admin"] = true;

// modifier
obj.pseudo = "lolo";
// console.log(obj);

//supprimer une clée d'un objet
delete obj.ville;
// console.log(obj);

//checker si propriété existe
// console.log("pseudo" in obj); //true
// console.log("ville" in obj); //false

//parcourir un objet
for (const key in obj) {
    // console.log(key + " : " + obj[key]);
}

// LES METHODES D'OBJET

const obj2 = {
    //clée : valeur
    pseudo: "lili",
    ville: "tozeur",
    admin: false,

    // direBonjour() {
    //     console.log("Bonjour, je suis " + this.pseudo);
    // },
    //ou autre syntaxe (ATTENTION SANS FONCTION FLECHEE) = avantage on a toujours une clée dans lʼobjet qui est direBonjour et la valeur est une fonction
    direBonjour: function () {
        return "Bonjour, je suis " + this.pseudo;
    },
};
// console.log(obj2.direBonjour());

// this fait référence à l'objet dans lequel on se trouve

// LES METHODES NATIVES DE JS

//obtenir les clés dʼun objet
const keys = Object.keys(obj2);
// console.log(keys);
//renvoies dans un tableau les clées de lʼobjet

//obtenir les valeurs dʼun objet
const values = Object.values(obj2);
// console.log(values);
//renvoies dans un tableau les valeurs de lʼobjet

//obtenir les entrées dʼun objet
const nestedArray = Object.entries(obj2);
// console.log(nestedArray);
//crée des tableau pour chaque paire clé-valeur

//fusionner des objets
const obj3 = {
    taille: "1m80",
    poids: "80kg",
    pseudo: "lolo", // si il y a deux clés identiques: la dernière écrase la première
};

const fusion = Object.assign({}, obj2, obj3);
// console.log(fusion);

// Empecher modif sur un objet
// const newObj = Object.freeze(obj3);
// newObj.pseudo = "Test"; // ici on ne peux PAS modifier la valeur dʼune clée existante
// newObj.adresse = "45 rue du test"; //ni ajouter de nouvelle clée

// console.log(newObj);

const newObj2 = Object.seal(obj3);
newObj2.pseudo = "Test"; // ici on peut modifier la valeur dʼune clée existante
newObj2.adresse = "45 rue du test"; //mais on ne peux pas ajouter de nouvelle clée

// console.log(newObj2);

//-------------------------------
//CONSTRUCTEUR DʼOBJET

//1ere facon : fonction constructeur

//fonction normale mais il faut mettre en majuscule le nom de la fonction pour différencier les fonctions constructeurs des fonctions normales
function User(pseudo, ville) {
    this.pseudo = pseudo;
    this.ville = ville;

    this.getCity = function () {
        console.log(this.pseudo + " habite a " + this.ville);
    };
}

const user1 = new User("lili", "tozeur"); //on instantie un nouvel objet à partir de la fonction constructeur User : une instance de User
const user2 = new User("lolo", "tunis");

// console.log(user1);
// console.log(user2.getCity());

//2eme facon : factory functions

function User3(pseudo, ville) {
    return {
        pseudo, // = pseudo : pseudo,
        ville,
    };
}
const user4 = User3("lala", "hergla");
// console.log(user4);

//3eme facon : Class

class Utilisateur {
    constructor(pseudo, ville) {
        this.pseudo = pseudo;
        this.ville = ville;
    }
    sayMyName = function () {
        console.log("bonjour je suis " + this.pseudo);
    };
}
//Les fonctions declarées dans les class sont PLUS LENTE que si on les déclare dans les prototypes car elles sont recrees pour chaque instance de la classe alors que les fonctions dans les prototypes sont partagées entre toutes les instances de la classe

const user5 = new Utilisateur("lulu", "sousse");
// console.log(user5.sayMyName());

//on peut aussi ajouter des méthodes à la classe après sa création grâce au prototype
Utilisateur.prototype.sayCity = function () {
    console.log("j'habite a " + this.ville);
};
// console.log(user5.sayCity());

//ou
Object.assign(Utilisateur.prototype, {
    method1() {
        // ma methode 1;
    },
    method2() {
        // ma methode 2;
    },
});

// console.log(user5);

//------------------------------------
// lʼHeritage en JS

class Animal {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    saySomething(text) {
        console.log(this.name + " dit : " + text);
    }
}

//on etend la classe animal , on hérite de la class animal : du consytuvteur et de la méthode saySomething ry on lui ajoute une methode
class Dog extends Animal {
    run() {
        console.log("Le chien court !");
    }
}

class Cat extends Animal {
    hunt() {
        console.log("Le chat chasse !");
    }
}

const toto = new Dog("toto", 3);
console.log(toto);
