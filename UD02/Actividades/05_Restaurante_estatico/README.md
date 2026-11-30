# Actividad 5 · Restaurante estático (Nami Ramen-ya)

**Figma:** https://www.figma.com/design/xcKkydjljK7365iNx0WC4X/UD2---Actividad-5---Restaurante-est%C3%A1tico

## Carpetas

| Carpeta | Qué contiene |
|---|---|
| [restaurante/](restaurante/) | La web: 4 páginas, sus CSS, `js/`, `img/` y [diseño.pdf](restaurante/diseño.pdf) (modelo de diseño). Empieza por [index.html](restaurante/index.html) |
| [restaurante-figma/](restaurante-figma/) | Boceto inicial en Figma: PNG de las pantallas, los componentes y los fundamentos, y el enlace. La web final es más sencilla (menos colores, sin botón de reserva en la cabecera ni teléfono en el formulario) y sitúa el restaurante en Santiago |

## Fuentes de las imágenes

Los números son los de las pantallas: 01 Inicio, 02 Conócenos, 03 Carta, 04 Contacto y 04b Contacto con errores (la 04b solo está en Figma; en la web son los mensajes que muestra el JS).

| Foto | Dónde sale | Buscar | Autor | Fuente |
|---|---|---|---|---|
| Cuenco de ramen | 01 (portada) y 02 (2021) | `ramen bowl chopsticks` | Ver página | https://unsplash.com/photos/rAyCBQTH7ws |
| Fachada | 01, 02, 04 y 04b | `japanese restaurant facade` | Ver página | https://unsplash.com/photos/0IEw29fjnzw |
| Farolillos | 02 (2016) | `japanese lanterns` | Ver página | https://unsplash.com/photos/PjHTR_swWTE |
| Fideos | 02 (2019) | `cooking noodles` | Melanie Lim | https://unsplash.com/photos/cMweEHGZ8Y0 |
| Gyozas | 03 | `gyoza` | Mikey Frost | https://unsplash.com/photos/klTf2RN37Ts |
| Edamame | 03 | `edamame` | Ver página | https://unsplash.com/photos/Ukt3x_B5pqs |
| Takoyaki | 03 | `takoyaki` | Kouji Tsuru | https://unsplash.com/photos/aYFVEjXT2h4 |
| Shoyu | 03 | `shoyu ramen` | Ver página | https://unsplash.com/photos/lbxLlgi_8_w |
| Miso | 01 y 03 | `miso ramen` | Ver página | https://unsplash.com/photos/qom5MPOER-I |
| Tonkotsu | 01 y 03 | `tonkotsu ramen` | Ver página | https://unsplash.com/photos/vPMQl71yFDI |
| Shio | 03 | `shio ramen` | Ver página | https://unsplash.com/photos/TWTxHN2QIGc |
| Tantanmen | 01 y 03 | `tantanmen` | Ver página | https://unsplash.com/photos/hdfIOjp8ABE |
| Yasai | 03 | `vegetable ramen` | Ver página | https://unsplash.com/photos/0BhsN70JVA8 |
| Mochi helado | 03 | `mochi` | Ver página | https://unsplash.com/photos/TgF9mRE3TL4 |
| Dorayaki | 03 | `dorayaki` | Jelleke Vanooteghem | https://unsplash.com/photos/HKCNiY23Hxw |
| Cocina | 03 (portada del vídeo) | `ramen kitchen` | Anton Nazaretian | https://unsplash.com/photos/JCHlsKSgbSk |

Fotos de [Unsplash](https://unsplash.com), descargadas de esas páginas. [Licencia](https://unsplash.com/license): uso gratuito, atribución no obligatoria. Buscando con el plugin salen fotos parecidas, no siempre las mismas.

El vídeo de la carta (`asi_se_monta_un_ramen.webm`) es un pase de cinco de estas fotos: cocina, shoyu, shio, tonkotsu y tantanmen.

## Otros recursos

| Qué | De dónde sale |
|---|---|
| Campos del formulario (en Figma) | Biblioteca *Simple Design System* de Figma, sin modificar (`Input Field`, `Textarea Field` y `Checkbox Field`) |
| Resto de componentes (en Figma) | Propios (página `Componentes`) |
| Web | HTML, CSS y JavaScript sin librerías |
| Tipografías | [Dela Gothic One](https://fonts.google.com/specimen/Dela+Gothic+One) e [Inter](https://fonts.google.com/specimen/Inter) (Google Fonts) |

## Cómo poner las fotos con el plugin Unsplash

1. Selecciona uno o varios rectángulos (dentro de una instancia, `Ctrl` + clic en la capa `Foto`).
2. `Ctrl+K` → escribe *Unsplash* → Intro.
3. Elige cómo rellenar:
   - **Search**: palabras clave en inglés y clic en la foto.
   - **Presets**: foto al azar de un tema.
   - **Random** → *Insert random*: foto cualquiera, como un «lorem ipsum».
4. Encuadre: panel derecho → relleno de imagen → *Rellenar* o *Recortar*.

Sin nada seleccionado, el plugin crea una capa nueva. Si no carga: descargar la foto de unsplash.com y arrastrarla, o usar `https://picsum.photos/600/400` (foto al azar de ese tamaño).

## Entrega

`MARTINEZ_CORRAL_ALEJANDRO_Restaurante.zip` con la carpeta `restaurante/` (la web y `diseño.pdf`).
