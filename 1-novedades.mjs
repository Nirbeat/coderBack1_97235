// ES6

// IMPORTACIÓN DE MÓDULOS
// LO VEMOS CON EL PROYECTO TODO EL TIEMPO, TENGAN CALMA
// require("") cambia por import

// // TEMPLATE STRINGS
// const edad = 36;
// console.log(`el profesor tiene ${edad} años
//     y es de argentina`);
// console.log("el profesor tiene " + edad + " años");

// VALORES POR DEFECTO EN LOS ARGUMENTOS DE FUNCIONES
// function prueba(dato) {
//     console.log(dato)
// }
// prueba();
// function sumar(a, b = 3) {
//     return a + b;
// }
// console.log(sumar(1, undefined));
// function mostrarObjeto({ nombre, edad, rol = "user" }) {
//     return {
//         nombre, edad, rol
//     }
// }
// console.log(mostrarObjeto({ nombre: "eduardo", edad: 36 }));

// DESTRUCTURACION EN OBJETOS Y ARRAYS
// const array = [1, 2, 3];
// const num1 = array[0];
// console.log(num1)
// const [, , num3] = array;// const num3 = array[2];
// console.log(num3)
// const obj = { nombre: "maxi", edad: 36, pais: "argentina" };
// const { edad, pais } = obj;//const edad = obj.edad
// console.log(edad, pais);

// SPREAD Y REST PARA ARRAYS
// const array = [1, 2, 3, 4, 5];
// let arrayCopia = [];
// for (let i = 0; i < array.length; i++) {
//     arrayCopia.push(array[i]);
// }
// const arrayConCero = [0, ...array];
// console.log(arrayConCero);
// let [, , ...ultimos3] = array;
// console.log(ultimos3);

// PROMESAS EN REEMPLAZO DE CALLBACKS (ver asincronismo.js, callback.js, promesas.js)
// VER EJEMPLO DE "CALLBACK HELL" EN LAS DIAPOSITIVAS PARA ENTENDER EL PROBLEMA
// QUE SOLUCIONAN LAS PROMESAS
// const dividir = require("./4-promesas.js");

// const valor1 = 4;
// const valor2 = 0;

// dividir(valor1, valor2)
//     .then((resultado) => console.log(`el resultado de la division es ${resultado}`))
//     .catch((error) => console.log(error));

// -----------------------------------------------------------------
// ES7

// // OPERADOR EXPONENCIAL
// const numero = 7;
// const cuadrado = Math.pow(numero, 2);
// const cuadrado = numero ** 2;
// const cubo = numero ** 3;
// console.log(cuadrado);
// console.log(cubo);

// METODO INCLUDES PARA ARRAY Y STRING
// const array = [1, 2, 3, 4, 5];
// console.log(array.includes(2));
// const saludo = "hola chicos de coder";
// console.log(saludo.includes("chicos"));

// -----------------------------------------------------------------
// ES8

// entries, keys y values de Object
// const obj = { nombre: "maxi", edad: 36, pais: "argentina" };

// console.log(Object.keys(obj));
// console.log(Object.values(obj));
// console.log(Object.entries(obj));

// ASYNC AWAIT PARA PROMESAS EN FUNCION
// ACA HAY UN EJEMPO DE IMPORTACION EN COMMONJS
// const dividir = require("./4-promesas.js");
// async function resultadoDivision() {
//     return await dividir(4, 0);
// }
// resultadoDivision()
//     .then(resultado => console.log(resultado))
//     .catch(error => console.log(error));

// -----------------------------------------------------------------
// ES9

// SPREAD Y REST PARA OBJETOS
// SPREAD => COPIA PROPIEDADES DENTRO DE UN OBJETO DENTRO DE OTRO
// const obj = { nombre: "maxi", edad: 36, pais: "argentina" };
// const objCopia = { ...obj };

// console.log(objCopia);
// const lenguajes = ["JS", "C#"];
// const datosAmpliados = { lenguajes, ...obj };

// console.log(datosAmpliados);

// // REST =>EXTRAE PROPIEDADES A OTRO OBJETO
// const obj = { nombre: "maxi", edad: 36, lenguajes: ["JS", "C#"] };
// const { lenguajes, ...datosPersonales } = obj;
// console.log(datosPersonales);

// -----------------------------------------------------------------
// ES10

// trimStart y trimEnd
// const string = "      hola     "
// console.log(string.length)
// console.log(string.trim().length);
// console.log(string.trimStart().length);
// console.log(string.trimEnd().length);

// -----------------------------------------------------------------
// ES11

// IMPORT DINÁMICO

// OPERADORES NULLISH (?? Y ||)
// VALORES FALSIES: 0, "", null, undefined, false, NaN
// let numero = false;

// const copia1Numero = numero || 3; //este funciona para todos los falsies
// const copia2Numero = numero ?? 3; //este solo funciona contra null o undefined
// console.log(copia1Numero);
// console.log(copia2Numero);
// -----------------------------------------------------------------

// // ES12

// // PROPIEDADES PRIVADAS DE CLASE

// class Persona {
//     #nroCuenta = 1234;
//     constructor(nombre, nroCuenta) {
//         this.nombre = nombre;
//         this.#nroCuenta = nroCuenta;
//     }
//     getNroCuenta() {
//         return this.#nroCuenta;
//     }
// }

// const persona1 = new Persona("maxi", 3609);
// console.log(persona1.getNroCuenta());

// -----------------------------------------------------------------
// ES13

// PROPIEDADES Y METODOS ESTATICOS
// class Persona {
//     static nroCuenta = 1234;
//     constructor(nombre) {
//         this.nombre = nombre;
//     }
// }

// // TOP LEVEL AWAIT (YA NO ES OBLIGATORIO ESTAR DENTRO DE UNA FUNCION)// const dividir = require("./4-promesas.js");
// // APROVECHO A MOSTRAR COMO SE IMPORTA EN ES MODULES
// import dividir from "./4-promesas.js";

// async function resultadoDivision() {
//     return await dividir(4, 2);
// }

// try {
//     const resultado = await resultadoDivision();
//     console.log(resultado);
// } catch (error) {
//     console.log(error);
// }