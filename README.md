# Oscar's Coffee Shop

Página web de una cafetería ficticia, hecha como ejercicio para practicar HTML semántico y primeros pasos con CSS.

Elegí este proyecto porque una página de cafetería reúne casi todas las etiquetas básicas que necesito aprender.

![Captura de la página de la cafetería](imagenes/imagenREADME5.png)
![Captura de la página de la cafetería responsive](imagenes/imagenREADME6.png)

## Qué practica este proyecto

### HTML

- Estructura de documento: `header`, `nav`, `main`, `section`, `aside`, `footer`
- Jerarquía de títulos y enlaces internos con `id`
- Citas (`blockquote` y `cite`), imágenes con `figure` y `figcaption`, y `address`

### CSS

- Modelo de caja (`margin`, `padding`, `border`, `box-sizing`) y centrado con `max-width` y `margin: 0 auto`
- Menú horizontal con Flexbox y efectos `:hover` y `:focus`
- Distribución del contenido con CSS Grid
- Variables CSS (`:root` y `var()`) para colores y espaciado
- Diseño responsive con `@media`

### JavaScript

- Conexión de un archivo `script.js` con `<script>`
- Variables (`const` y `let`), textos y números
- Operaciones y condiciones (`if` / `else`) en una calculadora de pedido con gastos de envío
- DOM: `getElementById`, `textContent` y `classList.toggle`
- Eventos: un botón con `addEventListener` que oculta y muestra la carta

## Cómo verlo

Descarga el repositorio y abre `index.html` en tu navegador.

El total de un pedido de ejemplo se calcula en `script.js` y se muestra en la sección Carta. Para probar otros valores, cambia `precio` y `unidades` en ese archivo y recarga la página.

El botón "Ocultar carta" muestra y oculta la lista de bebidas.

## Estado

HTML semántico y CSS completo: modelo de caja, Flexbox, Grid, variables, tema oscuro y diseño adaptable a móvil. JavaScript en marcha: variables, condiciones, DOM y eventos. Próximo paso: que el texto del botón cambie entre "Ocultar" y "Mostrar" según el estado.

---

Hecho por Òscar García mientras aprendo desarrollo web.
