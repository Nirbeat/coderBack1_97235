// TIPOS DE VARIABLES

// VAR
// en desuso, define variables globales que escapan al scope
// var num = 3;

// LET
// variable moderna, permite reasignación de valores, conserva scope
// let numero = 3;
// console.log(numero);
// numero = "hola";
// console.log(numero);

// CONST
// define un valor constante, es decir, no se puede reasignar
// lo que sí se puede hacer es mutarlo
const pi = 3.1415;
console.log(pi);
pi = 7;
console.log(pi);

// ---------------------------------------------------------//
// CREAR UNA VARIABLE PARA CADA TIPO DE DATO

// NUMBER
// los numeros pueden operarse matematicamente
// se recomienda iniciarlos con let
// let numero = 3;
// console.log(numero);
// numero += 1;
// console.log(numero);

// STRING
// las cadenas de texto tienen muchas propiedades
// (buscar caracteres o subcadenas, concatenar, etc)
// se recomienda iniciarlos con let
// let nombre = "Juan";
// console.log(nombre);
// nombre += " Perez";
// console.log(nombre);

// BOOLEAN
// define solo verdadero o falso
// se recomienda iniciarlos con let
// let esMayorDeEdad = true;
// console.log(esMayorDeEdad);

// NULL
// indica que la posición de memoria está vacía
// se recomienda iniciarlos con let
// let saldo = null;
// console.log(saldo);

// UNDEFINED
// indica que el dato es indefinido, es decir,existe, pero se desconoce
// su valor
// se recomienda iniciarlos con let
// let saldo;
// console.log(saldo);

// ARRAY
// conjunto de valores, si bien en JS se puede pasar cualquier tipo
// de dato en un array, es una mala práctica hacerlo
// dependiendo el uso, se recomienda iniciarlo con let o const
// const array = [1, "hola", true, null, undefined, [1, 2, 3], { nombre: "Juan" }];
// console.log(array[0]);
// console.log(array[1]);
// console.log(array[2]);
// console.log(array[3]);
// console.log(array[4]);
// console.log(array[5]);
// console.log(array[6]);

// OBJECT
// conjunto de claves-valor
// casi obligatorio declararlo con const
// existen objetos literales y objetos como instancia de clase
// const objeto = {
//     nombre: "Juan",
//     edad: 25,
//     esMayorDeEdad: true,
//     saldo: null,
//     array: [1, 2, 3],
//     objeto: { nombre: "Juan" }
// };

// console.log(objeto.edad);

// objeto.edad = 16;

// console.log(objeto.edad);

// ----------------------------------------------------------------//
// SCOPE (ALCANCE) DE VARIABLES
// las llaves delimitan bloques de código, y las variables dentro
// de un bloque no deberían poder "escapar" del bloque, es decir,
// no deberian ser accesibles desde fuera
// VAR escapa del bloque (excepto en funciones)
// LET y CONST no lo hacen

// {
//     let nombre = "Juan";
//     var apellido = "Perez";
//     console.log(nombre);
// }

// console.log(apellido);
// console.log(nombre);