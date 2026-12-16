let formulario = document.querySelector("#formulario")

let nombre = document.querySelector("#nombre")
let correo = document.querySelector("#correo")

let mensaje = document.querySelector("#mensaje")

let ventanaModal = document.querySelector("#ventanaModal")
let cerrarModal = document.querySelector("#cerrarModal")

formulario.addEventListener("submit", function(event){
    event.preventDefault();

    validarCampos()
})

function validarCampos(){
    if (nombre.value.trim() === "") {
        mensaje.textContent = "Ingrese nombre"
    } else if (correo.value.trim() === "") {
        mensaje.textContent = "Ingrese correo"
    } else {
        ventanaModal.classList.add("visible")
        nombre.value = ""
        correo.value = ""
        mensaje.textContent = ""
    }
}

cerrarModal.addEventListener("click", function(){
    ventanaModal.classList.remove("visible")
})

ventanaModal.addEventListener("click", function(event){
    if (event.target === ventanaModal){
        ventanaModal.classList.remove("visible")
    }
})