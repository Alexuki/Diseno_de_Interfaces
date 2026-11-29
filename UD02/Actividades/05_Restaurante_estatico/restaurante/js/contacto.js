// Nami · Validación del formulario de contacto
// Cada función devuelve el texto del error, o '' si el campo está bien.

function errorNombre() {
  const texto = document.getElementById('nombre').value.trim();
  if (texto.length < 3) { return 'Escribe tu nombre completo.'; }
  return '';
}

function errorCorreo() {
  const texto = document.getElementById('correo').value.trim();
  const correcto = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(texto);   // algo @ algo . algo
  if (!correcto) { return 'Escribe un correo válido (nombre@dominio.com).'; }
  return '';
}

function errorTelefono() {
  const cifras = document.getElementById('telefono').value.replaceAll(' ', '');
  if (cifras === '') { return ''; }                            // es opcional
  if (!/^[0-9]{9}$/.test(cifras)) { return 'El teléfono debe tener 9 cifras.'; }
  return '';
}

function errorMensaje() {
  const texto = document.getElementById('mensaje').value.trim();
  if (texto.length < 10) { return 'El mensaje debe tener al menos 10 caracteres.'; }
  return '';
}

function errorPrivacidad() {
  if (!document.getElementById('privacidad').checked) { return 'Debes aceptar la política de privacidad.'; }
  return '';
}

// Pinta (o quita) el error de un campo. Devuelve true si está bien.
function comprobar(id, funcionError) {
  const input = document.getElementById(id);
  const campo = input.closest('.campo');             // el .campo que contiene el input
  const error = funcionError();
  campo.querySelector('.error-texto').textContent = error;
  if (error === '') {
    campo.classList.remove('error');
    input.removeAttribute('aria-invalid');
    return true;
  }
  campo.classList.add('error');
  input.setAttribute('aria-invalid', 'true');
  return false;
}

// El error sale al salir del campo y se quita en cuanto se corrige
function vigilar(id, funcionError) {
  const input = document.getElementById(id);

  input.addEventListener('blur', function () {
    if (input.value !== '') { comprobar(id, funcionError); }   // no molestar si aún no ha escrito
  });

  input.addEventListener('input', function () {
    document.getElementById('aviso').textContent = '';
    if (input.closest('.campo').classList.contains('error')) { comprobar(id, funcionError); }
  });
}

vigilar('nombre', errorNombre);
vigilar('correo', errorCorreo);
vigilar('telefono', errorTelefono);
vigilar('mensaje', errorMensaje);
document.getElementById('privacidad').addEventListener('change', function () {
  comprobar('privacidad', errorPrivacidad);
});

// Al enviar se comprueba todo
const formulario = document.getElementById('formulario');

formulario.addEventListener('submit', function (evento) {
  evento.preventDefault();                           // no hay servidor: no se recarga la página

  const nombreBien = comprobar('nombre', errorNombre);
  const correoBien = comprobar('correo', errorCorreo);
  const telefonoBien = comprobar('telefono', errorTelefono);
  const mensajeBien = comprobar('mensaje', errorMensaje);
  const privacidadBien = comprobar('privacidad', errorPrivacidad);

  if (nombreBien && correoBien && telefonoBien && mensajeBien && privacidadBien) {
    formulario.reset();
    document.getElementById('aviso').textContent = 'Mensaje enviado. Te responderemos en menos de 24 horas.';
  } else {
    document.getElementById('aviso').textContent = '';
    formulario.querySelector('.error input, .error textarea').focus();   // al primer error
  }
});
