// Esta modificación pertenece a rama-prueba

let nombres = ["Ana", "Evelyn", "Jasmin", "Nayara", "Rosa"]

for(let i = 0; i < nombres.length; i++){
    console.log(nombres[i])
}

for (let nombre of nombres) {
    console.log(nombre)
}


for(let i = 0; i < nombres.length; i++){
    if (nombres[i].length > 4){
        console.log(nombres[i])
    }
}

let resultado = nombres.filter(nombre => nombre.length > 4)
console.log(resultado)

let edades = [15, 22, 17, 30, 12, 25, 18];

let resultadoEdades = edades.filter(edad => edad >= 18)
console.log(resultadoEdades)

let productos = ["Mouse", "Teclado", "Montori", "Laptop"];

let resultadoProductos = productos.find(producto => producto.length > 6)
console.log(resultadoProductos)

let numeros = [2, 4, 6, 8, 10];

let dobles = numeros.map(numero => numero * 2)
console.log(dobles) 

let productos12 = [
    { nombre: "Laptop", precio: 2500 },
    { nombre: "Mouse", precio: 50 },
    { nombre: "Teclado", precio: 120 },
    { nombre: "Monitor", precio: 900 },
    { nombre: "Audifonos", precio: 80 }
];

let productosMayorA100 = productos12.filter(producto => producto.precio > 100).map(producto => producto.nombre)
console.log(productosMayorA100)

function sumar(num1, num2) {
    let resultado = num1 + num2
    console.log(resultado)
}

sumar(2, 6)

function restar(num1, num2){
    return num1 - num2
}

let resultadoResta = restar(5, 2) 

console.log(resultadoResta)