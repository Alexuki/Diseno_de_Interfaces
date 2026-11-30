// Validación del formulario de contacto

const formulario = document.getElementById('formulario');
const nombre = document.getElementById('nombre');
const correo = document.getElementById('correo');
const mensaje = document.getElementById('mensaje');
const privacidad = document.getElementById('privacidad');
const aviso = document.getElementById('aviso');



// Si el campo es "nombre", su mensaje de error está en el p con id "error-nombre"
function ponerError(campo, texto) {
  document.getElementById('error-' + campo.id).textContent = texto;
  campo.classList.add('con-error');
}

function quitarError(campo) {
  document.getElementById('error-' + campo.id).textContent = '';
  campo.classList.remove('con-error');
}

// Funciones de validación de cada campo

function validarNombre() {
  if (nombre.value.trim().length < 3) {
    ponerError(nombre, 'Escribe tu nombre completo.');
    return false;
  }
  quitarError(nombre);
  return true;
}

function validarCorreo() {
  // Patrón: algo + @ + algo + punto + algo.  \S+ = una o más letras que no sean espacio
  const patron = /^\S+@\S+\.\S+$/;

  if (!patron.test(correo.value)) {
    ponerError(correo, 'Escribe un correo válido (nombre@dominio.com).');
    return false;
  }
  quitarError(correo);
  return true;
}

function validarMensaje() {
  if (mensaje.value.trim().length < 10) {
    ponerError(mensaje, 'El mensaje debe tener al menos 10 caracteres.');
    return false;
  }
  quitarError(mensaje);
  return true;
}

function validarPrivacidad() {
  if (!privacidad.checked) {
    ponerError(privacidad, 'Debes aceptar la política de privacidad.');
    return false;
  }
  quitarError(privacidad);
  return true;
}


// change: al salir del campo después de escribir (o al marcar la casilla)
// input: cada vez que se escribe
// submit: al enviar

nombre.addEventListener('change', validarNombre);
correo.addEventListener('change', validarCorreo);
mensaje.addEventListener('change', validarMensaje);
privacidad.addEventListener('change', validarPrivacidad);

formulario.addEventListener('input', function (evento) {
  quitarError(evento.target);     // evento.target es el campo en el que se está escribiendo
  aviso.textContent = '';
});

// Envío del formulario. Se comprueban los campos y se muestran los errores si los hay
formulario.addEventListener('submit', function (evento) {
  evento.preventDefault();        // evitar envío de datos al servidor

  const nombreOk = validarNombre();
  const correoOk = validarCorreo();
  const mensajeOk = validarMensaje();
  const privacidadOk = validarPrivacidad();

  if (nombreOk && correoOk && mensajeOk && privacidadOk) {
    aviso.textContent = 'Mensaje enviado. Te responderemos en menos de 24 horas.';
    formulario.reset();           // vacía los campos
  }
});
