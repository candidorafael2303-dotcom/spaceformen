let nome;
let idade;
let diasVividos;

nome = prompt("Digite seu nome:");
idade = parseInt(prompt("Digite sua idade:"));
diasVividos = idade * 365;//Considerando 365 dias por ano

alert("Olá " + nome + ", você já viveu aproximadamente " + diasVividos + " dias.");