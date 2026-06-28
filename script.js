function calcularDias(){

let nome =
document.getElementById("evento").value;

let data =
document.getElementById("data").value;

if(nome === "" || data === ""){
alert("Preencha todos os campos");
return;
}

let hoje = new Date();

let dataEvento =
new Date(data);

let diferenca =
hoje - dataEvento;

let dias =
Math.floor(
diferenca /
(1000*60*60*24)
);

document.getElementById(
"resultado"
).innerHTML =

nome +
"<br><br>Há " +
dias +
" dias";

}