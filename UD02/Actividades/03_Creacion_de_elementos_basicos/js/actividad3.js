const input = document.getElementById("name");
const btn = document.getElementById("btn");

btn.addEventListener("click", () => {
    const nombre = input.value.trim();
    if(nombre) {
        console.log(`¡Hola ${nombre}!`);
    } else {
        console.log("Introduce un nombre");
    }
});