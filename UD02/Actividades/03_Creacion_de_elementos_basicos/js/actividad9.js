const btnPedir = document.getElementById("btnPedir");
const mensajeBox = document.getElementById("mensaje");

btnPedir.addEventListener("click", () => {
    const seleccionados = document.querySelectorAll("input[name='ingrediente']:checked");


    if (seleccionados.length > 0) {
        const ingredientes = [...seleccionados].map((seleccion) => seleccion.labels[0].textContent.trim())
        mensajeBox.textContent = `Ingredientes: ${ingredientes.join(", ")}`;
    } else {
        mensajeBox.textContent = "No se ha seleccionado ningún ingrediente.";
    }
});