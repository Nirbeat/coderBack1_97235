// LANZAMIENTO DE ERRORES
// siempre que haya un error podemos (y debemos) lanzar el error
// el error es una instancia de clase, y se le puede pasar un
// mensaje de error. Ese mensaje podemos mostrarlo en consola
// const errorDePrueba = new Error("descripcion del error");
// throw errorDePrueba;

// USO DE TRY/CATCH
// dentro del bloque try se intenta hacer algo, si eso falla se lanza
// error y se captura y maneja en el catch
// try {
//     const errorDePrueba = new Error("descripcion del error");
//     throw errorDePrueba;
// } catch (error) {
//     console.log(error.message);
// }
// console.log("ocurrio un error pero sigo vivo");

// en este ejemplo lanzamos error si se intenta dividir por cero
// function dividir(num1, num2) {
//     if (num2 != 0) {
//         return num1 / num2;
//     } else {
//         throw new Error("no se puede dividir por cero");
//     }
// }

// try {
//     const resultado = dividir(10, 5);
//     console.log(resultado);
//     console.log("se terminó la primera operacón");
// } catch (error) {
//     console.log(error.message);
// }

// const resultado = dividir(10, 2);
// console.log(resultado);
// console.log("se terminó la segunda operación");

