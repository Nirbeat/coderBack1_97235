// import { existsSync, readFile, writeFile } from "fs";
// import fs from "fs/promises";
// VAMOS A USAR EL MÓDULO FS PARA CREAR Y LEER ARCHIVOS
// EN SU VERSION ASINCRONA SIN PROMESAS, RECIBE UN CALLBACK, USADO
// PARA MANEJAR EL ERROR Y, EN CASOS, ALGUNA OPERACION MAS
// EN SUS METODOS SINCRONOS, NO RECIBE CALLBACK, PERO ESTAMOS SIN
// SEGURO ANTE LA APARICIÓN DE ERRORES

// if (existsSync("archivo.txt")) {
//     readFile("archivo.txt", { encoding: "utf8" }, (error, text) => {
//         if (error) {
//             writeFile("archivo.txt", "hola chicos, estoy en el archivo", { encoding: "utf-8" }, (error) => {
//                 if (error) {
//                     console.log(error)
//                 } else {
//                     readFile("archivo.txt", { encoding: "utf8" }, (error) => {
//                         console.log(error.message);
//                     })
//                 }
//             })
//         } else {
//             console.log(text)
//         }
//     });
// }

// EL MODULO FS TIENE SU VERSION CON PROMESAS, USARLO SIEMPRE QUE SE
// PUEDA
// try {
//     if (existsSync("archivo.txt")) {
//         const text = await fs.readFile("archivo.txt", { encoding: "utf8" });
//         console.log(text)
//     } else {
//         await fs.writeFile("archivo.txt", "hola chicos con promesas", { encoding: "utf8" });
//         const text = await fs.readFile("archivo.txt", { encoding: "utf8" });
//         console.log(text);
//     }
// } catch (error) {
//     console.log(error);
// }
// ESTAREMOS USANDO ESTE MÓDULO PARA HACER NUESTRAS PRIMERAS PERSISTENCIAS
// DE DATOS EN EL EJERCICIO PROPUESTO
