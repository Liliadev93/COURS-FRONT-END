//-----------CANVA
// Canvas = espace où on peut agir graphiquement dessus
const canvas = document.getElementById("canvas");
//console.log(canvas);
const ctx = canvas.getContext("2d");
// contexte 2d ou 3d ...

//bonne pratique de mettre les formes dans une fonction et de lʼécouter au chargement de la page
function draw() {
    ctx.fillStyle = "rgb(200,0,0)"; //couleur
    ctx.fillRect(30, 10, 50, 50); //les deux premiers 10 cʼest la position a partir de haut et gauche , et les 2 dernier 50 cʼest la taille)

    ctx.fillStyle = "rgba(0,100,200,0.5)";
    ctx.fillRect(70, 50, 100, 50);

    ctx.fillStyle = "rgba(100,100,200,0.5)";
    ctx.fillRect(10, 45, 100, 100);
    ctx.clearRect(15, 25, 40, 40);
    ctx.strokeRect(125, 75, 50, 50); //pour creer bordures

    //triangle
    ctx.fillStyle = "rgba(59, 207, 146, 0.7)";
    ctx.beginPath();
    ctx.moveTo(180, 150);
    ctx.lineTo(100, 75);
    ctx.lineTo(100, 150);
    ctx.fill();
}

window.addEventListener("load", draw);
