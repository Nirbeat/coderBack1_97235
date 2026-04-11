// FUNCION TRADICIONAL
// function saludar(nombre) {
//     console.log("Hola " + nombre);
// }
// saludar("Fernanda");

// ARGUMENTOS
// valores pasados a los paréntesis
// se puede acceder a ellos mediante la propiedad arguments
// dentro de la función

// ARROW FUNCTION
// a diferencia de las tradicionales, carecen de contexto propio (this)
// y heredan el del bloque que las precede
// tienen también return implícito si no usamos las llaves
// const saludar = (nombre) => {
//     console.log("Hola " + nombre);
// }
// saludar("Fernanda");

// const sumar = (num1, num2) => num1 + num2;//return implicito

// let num1 = 10;
// let num2 = 20;

// console.log(sumar(num1, num2));

// --------------------------------------------------//
// ACTIVIDAD
// -CREAR UNA FUNCION QUE PERMITA SUMAR DOS NÚMEROS ALMACENADOS
// EN VARIABLES (CON INYECCION DE CONTEXTO)

// function sumar(num1) {
//     return num1 + this;
// }

// let num1 = 10;
// let num2 = 20;

// console.log(sumar.apply(num2, [num1]));