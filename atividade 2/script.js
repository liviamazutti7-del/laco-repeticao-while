let soma = 0;
let quantidade = 0;
let nota = 0; // inicializa com 0 para entrar no loop

while (nota >= 0) {
    nota = Number(prompt("Digite uma nota (0 a 10). Digite número negativo para sair:"));
    if (nota >= 0 && nota <= 10) {
    soma += nota;
    quantidade++;
} else if (nota > 10) {
    alert("Nota inválida! Digite entre 0 e 10.");
    }
}

let media = soma / quantidade;
alert("A média das notas é: " + media);



