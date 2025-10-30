let qtdPaes;
let valortotalpaes;
let qtdBroas;
let valortotalbroas;
let valortotaldodia;
let valortotalDoDia;
let depositopoupanca;


qtdPaes = parseInt(prompt("Digite a quantidade de pães vendidos:"));
qtdBroas = parseInt(prompt("Digite a quantidade de broas vendidas:")); 

valortotalpaes = qtdPaes * 0.12; // Cada pão custa R$ 0,12
valortotalbroas = qtdBroas * 1.50; // Cada broa custa R$ 1,50
valortotalDoDia = valortotalpaes + valortotalbroas; // total do dia
depositopoupanca = valortotalDoDia * 0.1; // 10% do total do dia


alert("Valor depositado na poupança: R$ " + depositopoupanca.toFixed(2));
alert("O total de pães vendidos foi: " + qtdPaes + " e o total de broas vendidos foi: " + qtdBroas);
alert("O valor total do dia foi: R$ " + valortotalDoDia.toFixed(2));
alert("O valor total de pães foi: R$ " + valortotalpaes.toFixed(2));
alert("O valor total de broas foi: R$ " + valortotalbroas.toFixed(2));