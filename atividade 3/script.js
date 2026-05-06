const readline = require("readline-sync");

let total = 0;

while (true) {
    let valor = parseFloat(readline.question("Digite o valor da compra (0 para finalizar): "));
    
    if (valor === 0) break;
    
    total += valor;
}

console.log("Total da compra:", total);




