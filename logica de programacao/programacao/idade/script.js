let anoDoSeuNascimento;
let anoAtual;
let idade;


anoDoSeuNascimento = parseInt(prompt("Digite o ano do seu nascimento:"));
anoAtual = parseInt(prompt("Digite o ano atual:"));

idade = anoAtual - anoDoSeuNascimento;

alert("Sua idade é: " + idade);