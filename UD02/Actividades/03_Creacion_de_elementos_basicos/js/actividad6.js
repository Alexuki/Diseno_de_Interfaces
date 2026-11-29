const btnColor = document.getElementById("btnColor");
const colorSelect = document.getElementById("color");
const mensajeBox = document.getElementById("mensaje");


btnColor.addEventListener("click", () => {
    const index = colorSelect.selectedIndex;
    const colorValue = colorSelect.value;
    const colorName = colorSelect.options[index].text;
    
    mensajeBox.className = `color-${colorValue}`;
    mensajeBox.textContent = `Color seleccionado: ${colorName}`;
});