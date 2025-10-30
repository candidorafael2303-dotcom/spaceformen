let precoGasolina;
let valordesejado;
let litrosabastecidos;

precoGasolina = parseFloat(prompt("Digite o preço da gasolina por litro:"));
valordesejado = parseFloat(prompt("Digite o valor que deseja abastecer:"));

litrosabastecidos = valordesejado / precoGasolina; // cálculo dos litros abastecidos

alert("Você abasteceu " + litrosabastecidos.toFixed(2) + " litros de gasolina.");