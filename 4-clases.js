// CLASE QUE PERMITE HACER LAS 4 OPERACIONES MATEMÁTICAS BÁSICAS
class OperacionesMatematicas {
    sumar(num1, num2) {
        return num1 + num2;
    }
    restar(num1, num2) {
        return num1 - num2;
    }
    multiplicar(num1, num2) {
        return num1 * num2;
    }
    dividir(num1, num2) {
        return num1 / num2;
    }
}

// INSTANCIA DE CLASE
// la clase es una "plantilla" para crear objetos con las mismas
// propiedades y métodos, y se instancian con la palabra "new"

// const operador = new OperacionesMatematicas();
// console.log(operador.sumar(10, 20));
// console.log(operador.restar(10, 20));
// console.log(operador.multiplicar(10, 20));
// console.log(operador.dividir(10, 20));

// console.log(new OperacionesMatematicas().sumar(10, 20));

// EJEMPLO DE HERENCIA DE CLASES
// cuando una clase hereda de otra (clase hija), adquiere
// automáticamente las propiedades de la otra clase (clase padre)
// Ejemplo típico de personas con distintas props y metodos

class Persona {

    constructor(nombre, apellido, edad, dni) {
        this.nombre = nombre;
        this.apellido = apellido;
        this.edad = edad;
        this.dni = dni
    }

    comer() {
        console.log("ñam");
    }

    dormir() {
        console.log("zzzz");
    }
}

const persona1 = new Persona("Maximiliano", "Martin", 36, 34000000);
const persona2 = new Persona("Fernanda", "Arrieta", 36, 35000000);

// Empleado puede acceder a las props y metodos de Persona

class Empleado extends Persona {

    constructor(nombre, apellido, edad, dni, trabajo) {
        super(nombre, apellido, edad, dni)
        this.trabajo = trabajo;
    }

    trabajar() {
        console.log("mi primera chamba");
    }
}

const empleado1 = new Empleado("Maximiliano", "Martin", 36, 34000000, "Coderhouse");

empleado1.comer();
class EmpleadoJerarquico extends Empleado {

    constructor(nombre, apellido, edad, trabajo, cargo) {
        super(nombre, apellido, edad, trabajo)
        this.cargo = cargo;
    }
}