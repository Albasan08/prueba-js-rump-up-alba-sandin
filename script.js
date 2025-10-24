// Ejercicio 1 - Declara una función que acepte una palabra como parámetro y la devuelva con todos sus caractéres en mayúsculas y separados por espacios. Ejemplo: Para "Ana" devolverá "A N A"

function devolverCaracteresNombre (palabra) {
    return palabra.toUpperCase().split(' ').toString(); //split y touppercase incompatibles.
};

console.log(devolverCaracteresNombre("Ana"));

// Ejercicio 2 - Declara una función que acepte un nombre como parámetro y devuelva el número de palabras que tiene el nombre. Ejemplo: Para "Antonio Alberto Jesús" devolverá 3.

function devolverParametroNombre (nombre) {
    return nombre.split(' ').length.toString(); //Separar el string que lo convierte a array, contar el número de elementos, devolver a string.
};

console.log(devolverParametroNombre("Juan Antonio David"));


// Ejercicio 3 - Diseña un algoritmo que cuente las veces que aparece una determinada letra en una frase.
// Pseudo-código

/* 
Inicio
    Pedir frase
    Introducir frase
    Leer frase
    Introducir letra a comparar (caracterAComparar)
    Inicializar comparacionLetras
        Para i = 1 hasta n (i es el primer caracter de la frase, n es el último caracter de la frase)
            Si frase[i] coincide con caracter a (coincidenciaCaracter)
                Return numero 
                Incrementar numero 
                Seguir con el resto de caracteres
            Si frase[i] no coincide con caracter a (noCoincidenciaCaracter)
                Seguir con el resto de caracteres
            Fin si
        Fin para
    Escribir en consola: ("Hay " + coincidenciaCaracter + del caracter (caracterAComparar))
Fin
*/

function contarLetraEnFrase (frase, letra) {
        let contador = 0;
    for (let i = 0; i < frase.length; i++) {
        if (frase)
        contador++;
        if (letra = i) {
            return frase[i] =+ i;  // falla
        } else {
            return 0;
        }
    }
};

console.log(contarLetraEnFrase("Hola mundo que tal todos" , "o"));