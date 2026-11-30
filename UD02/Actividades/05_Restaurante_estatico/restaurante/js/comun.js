// JavaScript común de las 4 páginas

// Añade sombra a la cabecera cuando se ha hecho scroll hacia abajo
const cabecera = document.getElementById('cabecera');

window.addEventListener('scroll', function () {
  if (window.scrollY > 10) {
    cabecera.classList.add('con-sombra');
  } else {
    cabecera.classList.remove('con-sombra');
  }
});
