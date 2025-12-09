function pedirNumeroValido() {
    let num;

    while (true) {
        let entrada = prompt("Ingresa un número para calcular su factorial:");

        num = Number(entrada);

      
        if (!isNaN(num) && Number.isInteger(num) && num >= 0) {
            return num;
        }

        alert("Error: Debes ingresar un número entero válido (0 o mayor). Intenta nuevamente.");
    }
}

function calcularFactorial(n) {
    if (n === 0 || n === 1) return 1;

    let factorial = 1;
    for (let i = 2; i <= n; i++) {
        factorial *= i;
    }
    return factorial;
}


let numero = pedirNumeroValido();
let resultado = calcularFactorial(numero);

console.log(`El factorial de ${numero} es: ${resultado}`);
document.body.innerHTML += `<h2>El factorial de ${numero} es: ${resultado}</h2>`;
