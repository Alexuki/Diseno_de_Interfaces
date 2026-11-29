const nombreInput = document.getElementById("nombre");
const passwordInput = document.getElementById("password");
const btnLogin = document.getElementById("btnLogin");

btnLogin.addEventListener("click", () => {
    // Comprobamos la validez de los campos que son obligatorios.
    // Si falla, reportValidity muestra el mensaje de error en el campo afectado
    if(nombreInput.reportValidity() && passwordInput.reportValidity()) {
        const nombre = nombreInput.value.trim();
        const password = passwordInput.value;

        console.log("Usuario: " + nombre);
        console.log("Contraseña: " + password);
    }
});