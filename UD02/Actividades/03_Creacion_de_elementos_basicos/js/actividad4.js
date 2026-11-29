const inputNombre = document.getElementById("name");
const inputApellidos = document.getElementById("surname");
const btnEnviar = document.getElementById("btnEnviar");
const respuesta = document.getElementById("respuesta");

btnEnviar.addEventListener("click", () => {
    const nombre = inputNombre.value.trim();
    const apellidos = inputApellidos.value.trim().replace(/\s+/g, " ");

    if(nombre && apellidos) {
        respuesta.textContent = `¡Hola ${nombre} ${apellidos}!`;
        respuesta.classList.remove("warning");
    } else {
        respuesta.textContent = "Introduce el nombre y los apellidos";
        respuesta.classList.add("warning");
    }
});