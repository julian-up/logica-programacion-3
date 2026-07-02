# Lógica de programación 3 — Factorial de un número

Programa en JavaScript que calcula el factorial de un número ingresado por el usuario.

El factorial de un número es igual al producto de todos los números enteros positivos desde el 1 hasta dicho número.

Ejemplo: `4! = 1 x 2 x 3 x 4 = 24`

## Cómo probarlo

1. Abrir `index.html` en el navegador.
2. Ingresar un número entero positivo en la ventana de `prompt`.
3. El resultado se muestra en la página (DOM) y en la consola del navegador (F12).

## Algoritmo

1. Inicio.
2. Solicitar al usuario un número.
3. Convertir el valor ingresado a tipo `number`.
4. Si el valor no es un número, no es entero o es negativo, mostrar un mensaje de error e ir al paso 8.
5. Inicializar una variable `factorial` en 1.
6. Recorrer los números desde 1 hasta el número ingresado, multiplicando cada uno por `factorial`.
7. Mostrar el resultado por consola y por el DOM.
8. Fin.

## Pseudocódigo

```
INICIO
    ESCRIBIR "Ingresa un número entero positivo"
    LEER valorIngresado
    numero <- CONVERTIR_A_NUMERO(valorIngresado)

    SI numero NO es un número O numero NO es entero O numero < 0 ENTONCES
        ESCRIBIR "Error: el valor ingresado no es válido"
    SINO
        factorial <- 1
        PARA i DESDE 1 HASTA numero HACER
            factorial <- factorial * i
        FIN PARA
        ESCRIBIR "El factorial de", numero, "es:", factorial
    FIN SI
FIN
```

## Pruebas realizadas

| Entrada | Resultado |
|---------|-----------|
| 0       | 1         |
| 1       | 1         |
| 4       | 24        |
| 5       | 120       |
| 10      | 3628800   |
| -3      | Error: el número debe ser positivo |
| 2.5     | Error: el número debe ser entero |
| "hola"  | Error: no es un número válido |
