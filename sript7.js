let tarea = document.querySelector("#tarea")
let agregar = document.querySelector("#agregar")
let listaTareas = document.querySelector("#listaTareas")




agregar.addEventListener("click", function(){

      if (tarea.value.trim() === "") {
            alert("Escribe algo xd")
            return
      }else {
            let nuevaLista = document.createElement("li")
            nuevaLista.textContent = tarea.value
            listaTareas.appendChild(nuevaLista)

            tarea.value = ""

            let botonEliminar = document.createElement("button")
            botonEliminar.textContent = "Eliminar"
            nuevaLista.appendChild(botonEliminar)

            botonEliminar.addEventListener("click", function(){
            nuevaLista.remove()
            })
      }
})

