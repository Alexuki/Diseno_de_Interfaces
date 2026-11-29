/* =========================================================
   Login y registro · JavaScript
   Este archivo se carga en las 5 páginas. Cada parte comprueba
   primero si su formulario existe en la página en la que estamos.
   1. Funciones de ayuda
   2. El ojo (mostrar u ocultar la contraseña)
   3. Un bloque por cada formulario
   ========================================================= */


/* ---------- 1. Funciones de ayuda ---------- */

// Pone un campo en rojo con su mensaje (la variante "Error" de Figma)
function mostrarError(input, mensaje) {
  const campo = input.closest('.campo');            // el .campo que contiene el input
  campo.classList.add('error');
  campo.querySelector('.error-texto').textContent = mensaje;
}

// Quita el rojo y el mensaje
function quitarError(input) {
  const campo = input.closest('.campo');
  campo.classList.remove('error');
  campo.querySelector('.error-texto').textContent = '';
}

// Un correo válido tiene una @ y un punto después
function esCorreoValido(texto) {
  const posicionArroba = texto.indexOf('@');
  return posicionArroba > 0 && texto.indexOf('.', posicionArroba) > posicionArroba + 1;
}

// Contraseña segura: 8 caracteres o más, una mayúscula y un número
function esContrasenaSegura(texto) {
  const tieneMayuscula = /[A-Z]/.test(texto);       // /[A-Z]/ busca una letra de la A a la Z
  const tieneNumero = /[0-9]/.test(texto);          // /[0-9]/ busca un número
  return texto.length >= 8 && tieneMayuscula && tieneNumero;
}


/* ---------- 2. El ojo: cambia el input entre "password" (puntos) y "text" ---------- */

const botonesOjo = document.querySelectorAll('.ojo');

for (const boton of botonesOjo) {
  boton.addEventListener('click', function () {
    const input = boton.parentElement.querySelector('input');
    const imagen = boton.querySelector('img');

    if (input.type === 'password') {
      input.type = 'text';                      // se ve la contraseña
      imagen.src = 'img/ojo.svg';
      imagen.alt = 'Ocultar contraseña';
    } else {
      input.type = 'password';                  // vuelven los puntos
      imagen.src = 'img/ojo-tachado.svg';
      imagen.alt = 'Mostrar contraseña';
    }
  });
}


/* ---------- 3a. 01 Login (index.html) ---------- */

const formLogin = document.getElementById('form-login');

if (formLogin) {
  formLogin.addEventListener('submit', function (evento) {
    evento.preventDefault();                    // que el formulario no recargue la página

    const email = document.getElementById('email');
    const password = document.getElementById('password');
    let todoBien = true;

    if (esCorreoValido(email.value)) {
      quitarError(email);
    } else {
      mostrarError(email, 'Introduce un correo válido (usuario@correo.dominio).');
      todoBien = false;
    }

    if (password.value !== '') {
      quitarError(password);
    } else {
      mostrarError(password, 'Escribe tu contraseña.');
      todoBien = false;
    }

    if (todoBien) {
      alert('Sesión iniciada (es una simulación: no hay servidor).');
    }
  });
}


/* ---------- 3b. 02 Registro (registro.html) ---------- */

const formRegistro = document.getElementById('form-registro');

if (formRegistro) {
  formRegistro.addEventListener('submit', function (evento) {
    evento.preventDefault();

    const nombre = document.getElementById('nombre');
    const apellido = document.getElementById('apellido');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const password2 = document.getElementById('password2');
    const terminos = document.getElementById('terminos');
    let todoBien = true;

    if (nombre.value.trim() !== '') {
      quitarError(nombre);
    } else {
      mostrarError(nombre, 'Escribe tu nombre.');
      todoBien = false;
    }

    if (apellido.value.trim() !== '') {
      quitarError(apellido);
    } else {
      mostrarError(apellido, 'Escribe tu apellido.');
      todoBien = false;
    }

    if (esCorreoValido(email.value)) {
      quitarError(email);
    } else {
      mostrarError(email, 'Introduce un correo válido (usuario@correo.dominio).');
      todoBien = false;
    }

    if (esContrasenaSegura(password.value)) {
      quitarError(password);
    } else {
      mostrarError(password, 'La contraseña debe tener mínimo 8 caracteres, con una mayúscula y un número.');
      todoBien = false;
    }

    if (password2.value !== '' && password2.value === password.value) {
      quitarError(password2);
    } else {
      mostrarError(password2, 'Las contraseñas no coinciden.');
      todoBien = false;
    }

    if (terminos.checked) {
      quitarError(terminos);
    } else {
      mostrarError(terminos, 'Debes aceptar los términos y condiciones.');
      todoBien = false;
    }

    if (todoBien) {
      // "?origen=registro" le dice a la página de verificar de dónde venimos
      window.location.href = 'verificar.html?origen=registro';
    }
  });
}


/* ---------- 3c. 03 Recuperar contraseña (recuperar.html) ---------- */

const formRecuperar = document.getElementById('form-recuperar');

if (formRecuperar) {
  formRecuperar.addEventListener('submit', function (evento) {
    evento.preventDefault();

    const email = document.getElementById('email');

    if (esCorreoValido(email.value)) {
      window.location.href = 'verificar.html?origen=recuperar';
    } else {
      mostrarError(email, 'Introduce un correo válido (usuario@correo.dominio).');
    }
  });
}


/* ---------- 3d. 04 Verificar código (verificar.html) ---------- */

const formVerificar = document.getElementById('form-verificar');

if (formVerificar) {
  formVerificar.addEventListener('submit', function (evento) {
    evento.preventDefault();

    const codigo = document.getElementById('codigo');

    if (codigo.value.trim() !== '482719') {
      mostrarError(codigo, 'El código introducido no es correcto. Revísalo o solicita otro.');
      return;                                   // nos quedamos en esta página
    }

    // Leemos el "?origen=..." de la dirección para saber a dónde seguir
    const parametros = new URLSearchParams(window.location.search);
    const origen = parametros.get('origen');

    if (origen === 'recuperar') {
      window.location.href = 'nueva-contrasena.html';
    } else {
      alert('¡Cuenta verificada! Ya puedes iniciar sesión.');
      window.location.href = 'index.html';
    }
  });

  document.getElementById('reenviar').addEventListener('click', function (evento) {
    evento.preventDefault();                    // el enlace no lleva a ningún sitio
    alert('Te hemos enviado un código nuevo (simulación).');
  });
}


/* ---------- 3e. 05 Nueva contraseña (nueva-contrasena.html) ---------- */

const formNueva = document.getElementById('form-nueva');

if (formNueva) {
  formNueva.addEventListener('submit', function (evento) {
    evento.preventDefault();

    const password = document.getElementById('password');
    const password2 = document.getElementById('password2');
    let todoBien = true;

    if (esContrasenaSegura(password.value)) {
      quitarError(password);
    } else {
      mostrarError(password, 'La contraseña debe tener mínimo 8 caracteres, con una mayúscula y un número.');
      todoBien = false;
    }

    if (password2.value !== '' && password2.value === password.value) {
      quitarError(password2);
    } else {
      mostrarError(password2, 'Las contraseñas no coinciden.');
      todoBien = false;
    }

    if (todoBien) {
      alert('Contraseña actualizada. Inicia sesión con la nueva.');
      window.location.href = 'index.html';
    }
  });
}
