let nota1;
let nota2;
let nota3;
let mediaponderada;
let peso1 = 1;
let peso2 = 2;
let peso3 = 3;


nota1 = parseFloat(prompt("Digite a primeira nota:"));
nota2 = parseFloat(prompt("Digite a segunda nota:"));
nota3 = parseFloat(prompt("Digite a terceira nota:"));

mediaponderada = (nota1 * peso1 + nota2 * peso2 + nota3 * peso3) / (peso1 + peso2 + peso3); // calculo da media ponderada
alert("A média ponderada é: " + mediaponderada.toFixed(2));
