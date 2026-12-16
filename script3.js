function calcularPromedio(nota1, nota2, nota3){
    return (nota1 + nota2 + nota3) / 3
}

let promedio = calcularPromedio(19, 20, 12)
console.log(promedio)

function verificarNota(nota){
    if (nota < 11) {
        return "Desaprobado"
    } else {
        return "Aprobado"
    }
}

console.log(verificarNota(12))


function calcularDescuento(precio){
    if (precio >= 200) {
        return precio - (precio * 0.10)
    } else {
        return precio
    }
}

console.log(calcularDescuento(200))


function multiplicar(numero1, numero2) {
    return numero1 * numero2;
}

//const multiplicar = (numero1, numero2) => numero1 * numero2

let producto = {
    nombre: "Laptop",
    precio: 2500,
    stock: 4,
    disponible: true
}

console.log(producto.nombre, producto.precio)

producto.precio = 2300
producto.marca = "ASUS"

console.log(producto)