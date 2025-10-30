let peso;
let altura;
let imc;

peso = parseFloat(prompt("Digite seu peso em kg:"));
altura = parseFloat(prompt("Digite sua altura em metros:"));

imc = peso / (altura * altura); // cálculo do IMC

alert("Seu IMC é: " + imc.toFixed(2));


if (imc <19.0) {
    alert("Abaixo do peso");
} else if (imc < 25.0) {
    alert("Peso ideal");
} else if (imc < 25.0){
    alert("Acima do peso");
}

