# Login y registro · web

Versión HTML + CSS + JS (nivel básico) del Figma [UD 2 - Actividad 4 - Login y Registro](https://www.figma.com/design/fxZObHfTLrrUUHeJvjVkAp/UD-2---Actividad-4---Login-y-Registro). Abre `index.html` en el navegador.

```text
web/
├── index.html              # 01 Login
├── registro.html           # 02 Registro (con errores = 02b)
├── recuperar.html          # 03 Recuperar contraseña
├── verificar.html          # 04 Verificar código (código incorrecto = 04b)
├── nueva-contrasena.html   # 05 Nueva contraseña
├── css/estilos.css         # 1 variables · 2 base · 3 estructura · 4 piezas · 5 escritorio
├── js/app.js               # 1 ayudas · 2 el ojo · 3 un bloque por formulario
└── img/                    # iconos (ojo, volver, Apple, Google, Facebook)
```

## De Figma al código

| Figma | Código |
| --- | --- |
| Cada frame (pantalla) | Una página `.html` |
| Conexiones del prototipo | Enlaces normales: `<a href="registro.html">` |
| Variables de color (`Background/Brand/Default`…) | `--marca`… en `:root` (el nombre de Figma va en el comentario) |
| Auto layout vertical con gap 24 | `display: flex; flex-direction: column; gap: 24px;` |
| `Rellenar` | `width: 100%` o `flex: 1` |
| Campo contraseña: `Caja` + `Ojo` (*Ignorar auto layout*) | `.caja` con `position: relative` + `.ojo` con `position: absolute` |
| Variante `Estado=Error` | Clase `error` en el `.campo` (la pone el JavaScript) |
| Variante `Hover` del botón | `:hover` en el CSS |
| Pantallas 02b y 04b | Los errores que muestra el JavaScript al validar |

## Móvil y escritorio

- Se escribe **primero para móvil**: todo en una columna, sin panel azul.
- `@media (min-width: 960px)`: dos columnas con el panel azul, y nombre/apellido y botones sociales en fila.

## Probarlo

- Registro con errores (correo `alejandro@correo`, contraseñas distintas) → salen los mensajes de la 02b.
- Código de verificación correcto: **482719**.
- Verificar lleva al **login** si vienes del registro y a la **nueva contraseña** si vienes de recuperar: se pasa en la dirección con `verificar.html?origen=registro`.
