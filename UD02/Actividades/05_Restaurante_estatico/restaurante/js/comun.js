// Nami · JavaScript de todas las páginas

// 1. Sombra en la cabecera al bajar (efecto visual)
const cabecera = document.getElementById('cabecera');

window.addEventListener('scroll', function () {
  if (window.scrollY > 10) {
    cabecera.classList.add('con-sombra');
  } else {
    cabecera.classList.remove('con-sombra');
  }
});

// 2. Menú en el móvil: el botón lo abre y lo cierra
const botonMenu = document.getElementById('boton-menu');
const menu = document.getElementById('menu');

botonMenu.addEventListener('click', function () {
  const abierto = menu.classList.toggle('abierto');   // devuelve true si lo acaba de poner
  botonMenu.setAttribute('aria-expanded', abierto);
});
