// Mi primer proyecto utilizando Git y GitHub
// Nueva funcionalidad en desarrollo

let precio = 250;
let cantidad = 3;
let saldo = 1000;

let total = precio * cantidad

console.log("Total a pagar: ", total)
console.log("El saldo es mayor al total a pagar? ", saldo >= total)
console.log("Dinero sobrante: ", saldo - total)

if (saldo >= total) {
    console.log("Compra Realizada Correctamente!!!!")
}
else {
    console.log("Saldo Insuficiente!!!!")
}


let nota = 10;


if (nota > 20 || nota < 0){
    console.log("Ingrese numeros del 0 al 20!!!")
} else {
    if (nota >= 18) {
    console.log("Excelente!!!")
    } else if (nota >= 14) {
        console.log("Aprobado!!!")
    } else if (nota >= 11) {
        console.log("En recuperacion!!!")
    } else  {
        console.log("Desaprobado!!!")
    }
}

for(let i = 1; i <=10; i++){
    if (i % 2 === 0){
        console.log(i)
    }
}


numero = 7

for(let i = 1; i <=12; i++){
    console.log(`${numero} x ${i} = ${numero * i}`)
}


let pares = 0
let impares = 0


for(let i = 1; i <=50; i++){
    if (i % 2 === 0){
        pares = pares + 1
        console.log("Numeros pares: ", i)
    } else if (i % 2 === 1) {
        impares = impares + 1
        console.log("Numeros impares: ",i)
    }
}

console.log("Numeros pares totales: ", pares)
console.log("Numeros impares totales: ", impares)


for(let i = 1; i <= 30; i++){
    let divisores = 0
    for(j = 1; j <= i; j++){
        if( i % j === 0) {
            divisores = divisores + 1
        }
    }
    if (divisores === 2){
            console.log(i)
    } 
}   


let productos1 = ["Laptop", "Mouse", "Pantalla", "Teclado"]

console.log(productos1)

productos1.push("Algo mas")

console.log(productos1)

for (let i = 0; i < productos1.length; i++) {
    console.log(productos1[i]);
}