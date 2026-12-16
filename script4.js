let titulo = document.querySelector("#titulo")
let boton = document.querySelector("#boton")

let botonIncrementar = document.querySelector("#incrementar")
let elementoContador = document.querySelector("#contador")

titulo.textContent = "Bienvenido a mi pagina"
titulo.style.color = "green"


let parrafo = document.querySelector("#descripcion")

parrafo.textContent = "JavaScript puede modificar HTML"

boton.addEventListener("click", function(){
    titulo.textContent = "Has hecho click!!!"
})

let contador = 0 
botonIncrementar.addEventListener("click", function(){
    contador = contador + 1
    elementoContador.textContent = contador
})

let nombre = document.querySelector("#nombre");
let resultado = document.querySelector("#resultado");

nombre.addEventListener("input", function(){
    resultado.textContent = "Hola " + nombre.value + ". Bienvenido!!!"
})

