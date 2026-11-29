const btnEdad = document.getElementById("btnEdad");
const inputEdad = document.getElementById("inputEdad");
const dialogEdad = document.getElementById("dialogEdad");
const dialogMensaje = document.getElementById("dialogMensaje");
const mensaje = document.getElementById("mensaje");


btnEdad.addEventListener("click", () => {
    inputEdad.value = "";   //Limpiar el campo al abrir el diálogo porque se conserva
    dialogEdad.returnValue = "";
    dialogEdad.showModal();     //Bloquea la página. Si se usa show() no la bloquea.
});

// La respuesta se detecta en el evento de cierre del diálogo
dialogEdad.addEventListener("close", () => {
    if (dialogEdad.returnValue == "aceptar") {
        const edad = Number(inputEdad.value);
        /*
        if (edad == 1) {
            alert(`Tienes ${edad} año`);
        } else {
            alert(`Tienes ${edad} años`);
        }
        */
        mensaje.textContent = `Tienes ${edad} año${edad == 1 ? "" : "s"}`;
        dialogMensaje.showModal();
    }
});