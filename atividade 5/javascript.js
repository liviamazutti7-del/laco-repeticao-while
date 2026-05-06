let saldo = 1000;

while (saldo > 0) {
    let saque = Number(prompt("Seu saldo é: " + saldo + "\nDigite o valor que deseja sacar:"));

    if (saque <= saldo && saque > 0) {
        saldo = saldo - saque;
    } else {
        alert("Saldo insuficiente ou valor inválido, tente novamente");
    }
}

alert("Conta zerada ou negativa. Programa encerrado");
