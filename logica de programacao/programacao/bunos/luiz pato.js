let salario;
let tempoDeServico;
let bonus;
   
salario = parseFloat(prompt("Digite o salário do funcionário:"));
tempoDeServico = parseInt(prompt("Digite o tempo de serviço do funcionário (em anos):"));

if (tempoDeServico < 5) {
   bonus = salario * 0.2; // 20% de bônus
} else {
   bonus = salario * 0.1; // 10% de bônus
}

alert("O bônus do funcionário é: " + bonus);



  