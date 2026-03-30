const numeroDaIndovinare = Math.floor(Math.random() * 100) + 1;
const tentativiMassimi = 10;
let tentativi = 0;
let giocoFinito = false;


function verificaInput(input) {
    if (input === null) {
        return null;
    }
    input = input.trim();
    if (input === '') {
        alert("Per favore inserisci un numero.");
        return null;
    }
    const numero = Number(input);
    if (isNaN(numero) || numero < 1 || numero > 100) {
        alert("Inserisci un numero intero tra 1 e 100.");
        return null;
    }
    return numero;
}


while (!giocoFinito && tentativi < tentativiMassimi) {
    let numeroScelto = prompt("Indovina il numero da 1 a 100");
    let numeroConvertito = verificaInput(numeroScelto);

    if (numeroConvertito === null) {
        continue;
    }

    tentativi++;

    if (numeroConvertito === numeroDaIndovinare) {
        alert("Hai indovinato in " + tentativi + " tentativi!");
        giocoFinito = true;
    } else if (numeroConvertito < numeroDaIndovinare) {
        alert("Troppo basso!");
    } else {
        alert("Troppo alto!");
    }

    if (tentativi === tentativiMassimi && !giocoFinito) {
        alert("Hai esaurito i tentativi! Il numero era: " + numeroDaIndovinare);
        giocoFinito = true;
    }
}
