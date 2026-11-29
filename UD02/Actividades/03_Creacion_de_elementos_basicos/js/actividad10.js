const enlaces = document.querySelectorAll("nav a");
const secciones = document.querySelectorAll(".section");

enlaces.forEach((enlace) => {
    enlace.addEventListener("click", navegar);
});

function navegar(event) {
    event.preventDefault(); // No navegar

    const enlaceSeleccionado = event.currentTarget;
    const id = enlaceSeleccionado.hash.slice(1); // href sin almohadilla 

    // Control de enlace activo y secciones visibles
    enlaces.forEach((e) => {
        e.classList.toggle("activo", e === enlaceSeleccionado);
    });

    // Habilitamos la clase usando toggle y con el parámetro force
    // para que solo lo añada si coincide y lo quite si no coincide
    secciones.forEach((seccion) => {
        seccion.classList.toggle("visible", seccion.id === id);
    });
}
