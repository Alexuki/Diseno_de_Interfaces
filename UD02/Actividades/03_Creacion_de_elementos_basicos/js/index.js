const select = document.getElementById("actividad");
const instrucciones = document.getElementById("instrucciones");
const visor = document.getElementById("visor");
const btnCargar = document.getElementById("btnCargar");

btnCargar.addEventListener("click", () => {
    const ruta = select.value;
    visor.src = ruta;
    instrucciones.classList.add("oculto");
    visor.classList.remove("oculto");
});
