const btnConfirmar = document.getElementById("btnConfirmar");
const mensajeBox = document.getElementById("mensaje");

btnConfirmar.addEventListener("click", () => {
    const radioSeleccionado = document.querySelector("input[name='pago']:checked");

    mensajeBox.classList.toggle("warning", !radioSeleccionado);

    if (radioSeleccionado) {
        const metodoPago = radioSeleccionado.labels[0].textContent.trim();
        mensajeBox.textContent = `Método de pago seleccionado: ${metodoPago}`;
    } else {
        mensajeBox.textContent = "Es necesario seleccionar un método de pago";
    }
});