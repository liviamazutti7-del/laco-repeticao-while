let numero = Number(prompt("digite um número positivo"));

while(numero < 0){
    alert("você digitou um numero negativo")
    numero = Number(prompt("digite um número positivo"));
}
alert("Você digitou: "+ numero);