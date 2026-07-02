// Ejercicio: Factorial de un número
// El factorial de un número es igual al producto de todos los números
// enteros positivos desde el 1 hasta dicho número.
// Ejemplo: 4! = 1 x 2 x 3 x 4 = 24

// Función que calcula el factorial de un número entero positivo
function calcularFactorial(numero) {
    let factorial = 1;
    for (let i = 1; i <= numero; i++) {
        factorial = factorial * i;
    }
    return factorial;
}

// Solicitamos el número al usuario y lo convertimos a number
let valorIngresado = prompt("Ingresa un número entero positivo para calcular su factorial:");
let numero = Number(valorIngresado);

let mensaje;

// Validamos que sea un número, entero y no negativo
if (valorIngresado === null || valorIngresado.trim() === "" || isNaN(numero)) {
    mensaje = "Error: el valor ingresado no es un número válido.";
} else if (!Number.isInteger(numero)) {
    mensaje = "Error: el número debe ser entero, sin decimales.";
} else if (numero < 0) {
    mensaje = "Error: el número debe ser positivo.";
} else {
    let resultado = calcularFactorial(numero);
    mensaje = "El factorial de " + numero + " es: " + resultado;
}

// Mostramos el resultado por consola y por el DOM
console.log(mensaje);
document.getElementById("resultado").textContent = mensaje;
