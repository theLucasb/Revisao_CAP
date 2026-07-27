var nome = "Lucas"; // Pode ser alterada(não recomendada)
let idade = 24; // Pode ser alterada
const cidade = "Capanema"; // Não se altera
let status = true;

console.log(typeof nome); // String
console.log(typeof idade); // Number
console.log(typeof cidade); // String
console.log(typeof status); // Boolean

function somar(a,b) {
    let resultado = a + b;
    console.log(resultado);
    return;
}

somar(4,5);

// 9

