---
name: CYPHER CLTH
description: Streetwear uruguayo por drops chicos; la prenda recortada flota sin marco sobre dos fondos y una sola familia tipográfica.
colors:
  ink: "#0b0b0f"
  cream: "#ece7dc"
  hueso: "#f2efe9"
  navy: "#1c1e52"
typography:
  display:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(32px, 1.25rem + 3.35vw, 54px)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "-0.01em"
  headline:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "44px"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "normal"
  title:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.2em"
  body:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "normal"
  label:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "0.2em"
  price:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "0.12em"
  cta:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 800
    lineHeight: 1.2
    letterSpacing: "0.24em"
  field:
    fontFamily: "Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "normal"
rounded:
  none: "0"
spacing:
  xs: "4px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  gutter-mobile: "24px"
  gutter-desktop: "56px"
components:
  button-cta:
    textColor: "{colors.ink}"
    typography: "{typography.cta}"
    rounded: "{rounded.none}"
    height: "44px"
  button-cta-overlay:
    textColor: "{colors.cream}"
    typography: "{typography.cta}"
    rounded: "{rounded.none}"
    height: "44px"
  button-filled:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    typography: "{typography.cta}"
    rounded: "{rounded.none}"
    height: "56px"
    width: "100%"
  button-filled-on-ink:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    typography: "{typography.cta}"
    rounded: "{rounded.none}"
    height: "56px"
    width: "100%"
  button-outline:
    textColor: "{colors.ink}"
    typography: "{typography.cta}"
    rounded: "{rounded.none}"
    height: "56px"
    width: "100%"
  button-outline-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    typography: "{typography.cta}"
    rounded: "{rounded.none}"
    height: "56px"
    width: "100%"
  chip-size:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "44px"
    width: "56px"
  chip-size-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "44px"
    width: "56px"
  chip-size-sold-out:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "44px"
    width: "56px"
  field:
    textColor: "{colors.ink}"
    typography: "{typography.field}"
    rounded: "{rounded.none}"
    padding: "0 16px"
    height: "52px"
  quantity-cell:
    textColor: "{colors.cream}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    height: "44px"
    width: "44px"
  shipping-option:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "64px"
  shipping-option-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 20px"
    height: "64px"
  accordion-header:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    rounded: "{rounded.none}"
    height: "56px"
    width: "100%"
  nav-solid:
    backgroundColor: "{colors.hueso}"
    textColor: "{colors.ink}"
    padding: "24px"
    height: "144px"
  nav-overlay:
    textColor: "{colors.cream}"
    padding: "24px"
    height: "144px"
  footer:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.cream}"
    typography: "{typography.label}"
    padding: "56px 24px"
---

# Design System: CYPHER CLTH

## Overview

**Creative North Star: "La vidriera sin vidrio"**

Todo lo que normalmente encuadra un producto se sacó a propósito. No hay tarjeta, no hay borde, no hay caja, no hay esquina redondeada en ninguna parte del sitio. La prenda está recortada sobre fondo transparente y flota sobre el fondo de la sección, sostenida solo por su propia sombra. Lo que en otra tienda sería una grilla de fichas, acá es una vidriera a la que le sacaron el vidrio: quedan las prendas y el aire entre ellas.

De ahí sale la densidad. La escala es alta y el ritmo es amplio: un título de sección puede ocupar 54px mientras el nombre de la prenda que tiene al lado mide 12px con `0.2em` de tracking. Ese salto —display enorme contra micro-texto espaciado— es la única jerarquía que el sistema necesita, porque no hay pesos intermedios haciendo de puente. Una sola familia tipográfica (Archivo) sostiene los dos extremos.

El mundo se apoya en dos fondos y nada más: Tinta de Noche para lo que envuelve (menú, footer, hero, Last Drop y lookbook) y Hueso para lo que se recorre (shop, producto, legales, y la sección Quiénes somos de la home). El Navy del Emblema no es un color de interfaz: vive dentro de los assets de marca. Rechazos confirmados por la implementación: nada de `text-decoration: underline` para los títulos, nada de `rgb(0,0,0)` puro pasando por negro, nada de símbolo de moneda dibujado por el navegador.

**Key Characteristics:**
- Cero radio en todo el sitio: esquinas vivas, sin excepción.
- Cero sombra en la interfaz; la única sombra del sistema levanta la prenda.
- Dos fondos, un color de marca, una sola familia tipográfica.
- Salto tipográfico extremo: display fluido de 32→54px contra etiquetas de 11–12px con tracking ancho.
- Toda superficie táctil mide 44px de lado como mínimo.

## Colors

Una paleta de dos fondos y un color de marca: casi todo el sitio es tinta sobre hueso o crema sobre tinta, y el navy aparece solo donde habla la marca.

### Primary
- **Tinta de Noche** (`#0b0b0f`): el fondo que envuelve. Menú a pantalla completa (al 96% de opacidad), footer, sección de intro, Last Drop y lookbook, y los velos que oscurecen la foto del hero. También es el color del que están hechos el velo del hero, el degradado único que cruza la junta con Last Drop y el velo que cierra Last Drop contra el hueso de Quiénes somos. Como texto, es el color por defecto sobre Hueso. No es negro puro y la diferencia importa: un asset con `rgb(0,0,0)` adentro se recorta como un rectángulo visible contra este fondo.

### Secondary
- **Navy del Emblema** (`#1c1e52`): el color del logo. Vive en los assets —el emblema en `logo-mark-navy.png`— y en la variante `solid` del nav. **No se usa como color de interfaz**: no hay botones navy, ni links navy, ni bordes navy.
  - **El patrón de logos quedó sin uso.** Fue la firma de Last Drop hasta la tanda 3; desde que esa sección comparte el fondo con el hero no se usa en ninguna parte. Ni `patron-logos-negro.png` ni el `patron-cypher.webp` anterior están en el sitio. Del navy solo queda el emblema del nav `solid`.

### Neutral
- **Crema de Papel** (`#ece7dc`): el texto sobre fondos oscuros, y el emblema en su variante para fondo oscuro. Es el par de lectura de Tinta de Noche.
- **Hueso** (`#f2efe9`): el fondo de todas las secciones claras y el fondo por defecto del `body`. Apenas más frío y más claro que Crema de Papel; los dos no son intercambiables aunque se parezcan.

### Named Rules

**La Regla de los Dos Fondos.** Una superficie es Tinta de Noche o es Hueso. No hay un tercer fondo, ni grises intermedios, ni tarjetas de otro tono flotando sobre el fondo de la sección. Si algo necesita despegarse, se despega con aire, no con un fondo propio.

**La Regla del Emblema.** El Navy solo existe adentro de un asset de marca. En el momento en que aparece pintando un botón, un borde o un texto, el sistema se rompió.

**La Regla de la Opacidad.** El texto secundario no tiene color propio: es el color heredado a opacidad reducida (60% para precio y texto de apoyo, 70% para links del footer). Nunca se declara un gris. Esto es lo que hace que los mismos componentes funcionen sobre los dos fondos sin variantes de color.

**La Regla del Borde al 50%.** Todo borde de un control con el que se puede interactuar —pastilla de talle, campo, opción de envío, selector de cantidad— va al **50% del color heredado**, no al 30%. Al 30% el borde da ~2:1 contra el fondo y WCAG 1.4.11 pide 3:1 para elementos no textuales. El 15% sigue siendo válido para reglas divisorias y para el borde de lo deshabilitado, que no se puede accionar.

**La Regla del Anillo de Foco.** El foco se dibuja una sola vez para todo el sitio, en `:focus-visible`: **outline de 2px sólidos en `currentColor` con 2px de offset**. Nada de anillos por componente y nada de `outline: none`. Va en `currentColor` para que sirva en los dos fondos sin variantes, y en `:focus-visible` y no `:focus` para que aparezca con teclado y no en cada clic del mouse.

**La Regla del Error Sin Color.** El sistema **no tiene color de error**. Un campo con error se marca con el borde a opacidad plena y un mensaje debajo precedido por una raya ("— Al mail le falta la @."). Nunca solo con color: quien no distingue rojo de gris tiene que poder resolver el formulario igual.

## Typography

**Display Font:** Archivo (con `ui-sans-serif`, `system-ui`, `sans-serif`)
**Body Font:** Archivo
**Label Font:** Archivo

**Character:** Una sola familia, cargada en 400/600/700/800, haciendo todo el trabajo. Archivo es una grotesca de proporciones anchas y terminaciones rectas: en 800 y a 54px es un bloque compacto de titular; en 600 a 11px con `0.2em` de tracking se vuelve una etiqueta casi técnica. La personalidad no sale de mezclar fuentes, sale de la distancia entre esos dos usos.

### Hierarchy
- **Display / Título de sección** (800, `clamp(32px, 1.25rem + 3.35vw, 54px)`, line-height 1, `-0.01em`, mayúsculas): encabeza cada sección y también el nombre de la prenda en `/producto`. Es fluido porque ese doble uso lo obliga: a 390px de ancho un nombre largo caía en tres líneas con 54px fijos. Los 54px del mockup se ven de ~1015px de viewport para arriba.
- **Headline / Ítem de menú** (800, 44px, line-height 1.1, mayúsculas): solo dentro del menú a pantalla completa. Es el único tamaño fijo grande del sistema; el menú siempre tiene el viewport entero para él.
- **Title / Nombre de producto** (600, 12px, `0.2em`, mayúsculas): debajo de cada prenda, alineado a su borde izquierdo.
- **Body** (400, 16px, line-height 1.625): descripción de producto y textos legales. Limitado a 68 caracteres por línea en las legales.
- **Label / Etiqueta chica** (600, 11px, `0.2em`, mayúsculas): footer, leyendas de selector, estado de stock, placeholders.
- **Price** (400, 12px, `0.12em`): el precio, siempre a 60% de opacidad. Tracking más angosto que las etiquetas para que los números no se separen de más.
- **CTA** (800, 12px, `0.24em`, mayúsculas): el tracking más ancho del sistema, reservado a lo accionable.

### Named Rules

**La Regla de la Barra al 86%.** Debajo de cada título de sección va una barra de 4px que mide el **86% del ancho del texto**, no del contenedor. Por eso el bloque del título es `inline-block`. Nunca `text-decoration: underline`: el subrayado sigue al texto y no se puede engrosar ni acortar.

**La Regla del Tracking Creciente.** Cuanto más chico el texto, más ancho el tracking: 54px va a `-0.01em`, 12px a `0.2em`, el CTA a `0.24em`. Un texto chico sin tracking en este sistema se lee como un error.

**La Regla del Único H1.** Cada página tiene exactamente un `h1` y es su título principal: el nombre de la prenda en `/producto`, "SHOP" en el shop, el título de cada legal, "LAST DROP" en la home. `SectionTitle` lo resuelve con la prop `as`, porque el nivel depende de dónde se usa el título y no de cómo se ve: la tipografía y la barra al 86% son idénticas en `h1` y en `h2`.

**La Regla de la Familia Única.** Archivo es la única familia del sitio. Sumar una segunda fuente es un cambio de identidad, no una decisión de componente.

## Layout

El sitio se recorre en vertical, sin scroll-snap, **con una excepción**: entre el hero y Last Drop la home tiene dos estados y nada en el medio. Cualquier gesto hacia abajo en el hero lleva al inicio de Last Drop, y cualquier gesto hacia arriba estando en ese inicio vuelve al hero; de Last Drop para abajo el scroll es normal. Es la misma transición que ya hacía la flecha, aplicada a la rueda, al trackpad, al swipe y al teclado.

No se resuelve con `scroll-snap` de CSS: el snap se aplica al contenedor entero, así que con `mandatory` el resto de la página quedaría obligado a descansar en uno de esos dos puntos y no se podría llegar al footer. Lo hace `components/SaltoDeSeccion.tsx`, que no se mete si hay un overlay abierto ni si el foco está en un campo, y con `prefers-reduced-motion` salta sin animación. Las secciones a pantalla completa usan **`100dvh`, nunca `100vh`**: en mobile el `vh` incluye la barra del navegador, con lo cual la foto queda recortada y lo de abajo cae fuera del fold.

**Gutters:** 24px en mobile, 56px desde `640px`. Es el único cambio de márgen del sistema.

**Grilla del catálogo:** 1 columna en mobile, 2 desde `640px`, 3 desde `1024px`, con 32px entre columnas y 64px entre filas. El detalle de producto es una columna en mobile y dos desde `1024px`, con 80px entre ellas.

**Ritmo vertical:** la escala en uso es 4 / 12 / 16 / 24 / 40px, más 56 y 64 para separar bloques. El paso de 24px es el que más aparece y funciona como unidad base.

**Proporción de la prenda:** toda caja de prenda es `5/6` (vertical), en la grilla, en Last Drop y en el detalle. Esa regla gobierna el **recorte de prenda**, que es el componente firma. La **foto editorial** del lookbook es otro objeto —hay una persona, un lugar y una escena, no una prenda flotando— y va en `4/5`, un poco más ancha, porque a `5/6` la escena se recorta hasta quedarse sin lugar.

**Last Drop no tiene fondo propio.** Ni color ni patrón: lo que se ve detrás de las camperas es la capa que comparte con el hero —`hero-frame.jpg` con `blur(18px) saturate(1.06)` y un velo del 38%—, que arranca 260px antes de que termine el hero y sigue hasta el final de la sección. La tipografía va en Crema de Papel. Lo único que la sección pinta es el velo de abajo: 320px de `rgba(11,11,15,0.85)` a transparente, para llegar al hueso de Quiénes somos desde un tono plano y no desde la mitad de una foto desenfocada.

**Last Drop muestra una línea, no una prenda.** Desde la tanda 3 la sección muestra **todos los colores del drop** —las dos camperas juntas— con **un solo bloque de información** al costado izquierdo: nombre en vertical, colores con su muestra, talles, precio y un CTA. Nombre, talles y precio son los mismos en rosa y en roja; lo único que cambia es el color, y repetir los tres debajo de cada campera diría que son dos productos distintos. Debajo de cada prenda va solo su color, y cada una linkea a su página.

Desde 860px la grilla es `auto minmax(0,1fr)` con 56px de separación y los dos bloques alineados por abajo, que es lo que hace que el nombre vertical termine donde terminan las camperas. Abajo de 860px el nombre deja de ser vertical, pasa a encabezar el bloque y las camperas quedan en dos columnas.

**Last Drop se mide contra el viewport.** El ancho de **cada** campera es el menor de dos cosas: 480px, que es lo que le toca en el mockup a 1440px, y lo que deja el alto del viewport una vez descontados título, márgenes y nombre del color. El alto sale del aspecto 5/6. Sin esa cota la grilla se mide solo contra el ancho disponible y a 1440×800 cada campera daba 575px de alto: la sección pasaba de 860px y el nombre quedaba abajo del fold.

**El nombre vertical lleva tope de alto.** `writing-mode: vertical-rl` más `rotate(180deg)` para que se lea de abajo hacia arriba; el giro además invierte el orden de las líneas, así que la primera queda a la izquierda. El tope **no es decorativo**: sin él "Campera Cropeada Cypher" a 54px mide unos 760px de alto y pasa a ser el elemento más alto de la sección, empujando todo lo demás abajo del fold. Atado al alto de la campera, el nombre parte en columnas y la sección entra.

### Named Rules

**La Regla del Fold.** En desktop, si las prendas y su información no entran juntas en el viewport sin scrollear, la sección está rota. Verificado en 1440×800 y 1280×720: la sección mide exactamente una pantalla.

**En mobile la regla no aplica a Last Drop, y es a propósito.** La sección pasó de una campera a dos más un bloque de información con cuatro datos; a 390px eso son unos 893px y no hay forma de meterlo en 844 sin achicar las camperas hasta que no se vean. Se scrollea, que es lo que se hace en un teléfono. El resto de las secciones a pantalla completa sí siguen midiendo `100dvh`.

**La Regla del Empalme Sin Línea.** Entre el hero y Last Drop no hay ninguna junta visible, y eso **no se puede resolver desde adentro de ninguna de las dos secciones**: una capa que vive dentro de una sección se corta en el borde de esa sección, y ese corte es la línea. Las tres cosas que cruzan el borde viven en el contenedor que envuelve a las dos (`components/Portada.tsx`):

1. **Una sola capa de fondo** desenfocada, que empieza dentro del hero y termina con Last Drop.
2. **Un solo degradado oscuro**, de 420px a cada lado del borde, que sube a `rgba(11,11,15,0.62)` y **se mantiene** en ese valor alrededor de la junta en vez de hacer pico: un pico en el borde es una línea, aunque sea suave.
3. **La flecha de bajar**, que va después del degradado para quedar por encima de él. Por eso no vive dentro del hero.

Medido: la diferencia de tono entre las dos filas de píxeles que se tocan en la junta es de 0,7 a 1,2 sobre 255, contra un ruido propio de la foto de 0,6. O sea, por debajo del grano de la imagen.

**Nada de `backdrop-filter` para el empalme.** Es lo primero que se prueba y no sirve: toma lo que haya detrás del elemento y lo corta en el borde de la sección, con lo cual dibuja exactamente la línea que se quería sacar. El desenfoque progresivo de abajo del hero es una **segunda copia de la misma foto**, desenfocada y enmascarada a esa franja, que no tiene borde porque se desvanece dentro de la foto.

## Elevation & Depth

El sistema es **plano por definición**. No hay `box-shadow` en ninguna parte del sitio, no hay superficies apiladas, no hay tarjetas elevadas. La profundidad que existe es de dos tipos y ninguno es una sombra de interfaz: la separación por fondo (Tinta contra Hueso) y el desenfoque del fondo que comparten el hero y Last Drop, que empuja esa capa hacia atrás para que las camperas se despeguen sin necesidad de una tarjeta.

La única sombra del sistema entero cuelga de la prenda recortada.

### Shadow Vocabulary
- **Sombra de prenda** (`drop-shadow(0 30px 34px rgba(11,11,15,0.22))`): va sobre el recorte, no sobre su contenedor. Es `drop-shadow` y no `box-shadow` a propósito: sigue el contorno de la prenda, que es lo que hace que parezca colgada en el aire y no apoyada sobre una caja invisible.
  - **Sobre el fondo de Last Drop sigue valiendo, sin tocarle nada.** Ese fondo es una foto desenfocada y oscurecida al 38%, no tinta plena: tiene de dónde bajar, así que la sombra tiene contra qué dibujarse. Donde el velo de abajo ya dejó el fondo casi en tinta la sombra desaparece, y eso no se arregla subiéndole la opacidad: tinta sobre tinta no tiene a dónde ir. Ahí lo que separa la prenda es su propia luminancia.

### Named Rules

**La Regla de la Única Sombra.** Nada de la interfaz proyecta sombra ni se redondea. La única profundidad del sitio es la que levanta la prenda del fondo. Un botón con sombra, una tarjeta elevada o un modal con blur de fondo son, cada uno, una ruptura del sistema.

**La Regla de los Velos.** Desde la tanda 3 **la foto del hero va nítida** (`hero-cruce.jpg`, sin blur, sin escala, calidad 85, encuadre anclado abajo con `object-position: 50% 100%`). Los tres velos de antes —220px arriba, 260px abajo y un 10% general— se reemplazan por **uno solo arriba**: `rgba(11,11,15,0.58)` que baja a `0.52` a los 160px y recién ahí se abre, hasta transparente a los 280px. El de abajo ya no hace falta, porque ese trabajo lo hace el degradado único del empalme.

Los valores no son de gusto, son el mínimo medido. El mockup pedía 160px al 40%, que a la altura del nav ya está desvanecido al 13%: con la foto nítida, "SHOP" quedaba en **2,14:1** contra el peor píxel de fondo, el logo en **1,68:1** y la hamburguesa en **2,34:1**. Los velos mínimos para llegar a lo que pide WCAG (4,5:1 el texto chico, 3:1 el logo y los íconos) eran 49%, 44% y 30%, y por eso el velo se mantiene por encima del 50% hasta los 160px, que es donde termina el logo. Con el velo nuevo: SHOP 5,35:1, logo 4,48:1, hamburguesa 5,67:1.

La versión vieja de esta regla avisaba que si se sacaba el blur había que reforzar los velos. Era cierto: **se verifica midiendo, no mirando.**

**El desenfoque de abajo arranca debajo de los pies, y por eso no se mide en píxeles.** `object-fit: cover` escala la foto con el viewport, así que una franja fija en píxeles de pantalla es cada vez más foto a medida que la pantalla se achica y termina comiéndose los pies: con los 130px fijos del mockup, el desenfoque arrancaba 2px por encima de los pies en 1280×720 y 30px por encima en 390×667. Lo que es constante es **dónde están los pies dentro de la foto** (141px desde el borde de abajo, en píxeles de `hero-cruce.jpg`), así que la franja se declara a partir de eso y sale un `max()` entre una fracción del ancho del viewport y una del alto del hero. Verificado entre 20 y 26px por debajo de la suela más baja en 1440×900, 1440×800, 1280×720, 390×844 y 390×667. **Si se cambia la foto del hero hay que volver a medir esos 141px**: nada avisa, el desenfoque simplemente arranca en el lugar equivocado.

## Shapes

**Radio cero, en todo.** No existe un solo `border-radius` en el sitio: ni en botones, ni en pastillas de talle, ni en miniaturas, ni en imágenes. Las esquinas son vivas. Esto no es una omisión que alguien no llegó a hacer, es la forma del sistema.

Los bordes son de **1px y aparecen solo cuando significan algo**: el borde inferior de un CTA, el contorno de una pastilla de talle, el marco de la miniatura elegida en la galería. Una superficie en reposo no tiene borde. El contenedor de producto, que es donde otra tienda pondría una tarjeta, no tiene ni borde ni fondo.

La geometría recurrente de la marca no está en la interfaz sino en los assets: el emblema es una cruz de cuatro puntas con lettering graffiti adentro, y el rombo de la cinta de envío la repite a escala chica.

## Components

### Buttons
- **Shape:** rectangular, radio 0. Los CTA no tienen caja: son texto con borde inferior de 1px.
- **CTA primario:** tipografía `cta` (12px / 800 / `0.24em` / mayúsculas), `border-bottom` de 1px al 80% de opacidad del color heredado, alto mínimo 44px. Hereda el color: ink sobre Hueso, crema sobre la foto.
- **Hover:** el borde inferior sube a opacidad plena (`transition-colors`). Nada de fondo, nada de desplazamiento.
- **Deshabilitado:** caja con borde de 1px al 30%, todo al 40% de opacidad. Se ve, no se toca, y una etiqueta debajo dice por qué. Se usa solo cuando la acción es **imposible** (una prenda agotada), nunca cuando falta un paso del usuario.

### Botón lleno [nuevo]
La acción principal de cada pantalla: COMPRAR, IR A PAGAR, PAGAR CON MERCADO PAGO.
- **Shape:** 56px de alto, ancho completo, radio 0, sin borde.
- **Color:** la misma inversión de fondo que la pastilla elegida. Sobre Hueso es fondo Tinta de Noche y texto Crema de Papel; sobre Tinta (el panel del carrito) se da vuelta: fondo Crema de Papel y texto Tinta de Noche.
- **Tipografía:** `cta` (12px / 800 / `0.24em` / mayúsculas).
- **Hover:** opacidad 88%. Sin desplazamiento, sin sombra.
- **Deshabilitado:** el mismo tratamiento que el botón deshabilitado de arriba.

### Botón de borde [actualizado]
La acción secundaria que acompaña al botón lleno: AGREGAR AL CARRITO.
- **Shape:** misma caja de 56px y ancho completo, borde de 1px a opacidad **plena**, sin relleno. Es el único borde del sistema que arranca pleno, porque acá el borde es la forma del botón y no la pista de que algo se puede tocar.
- **Hover:** se invierte, y queda igual que el botón lleno.
- **Variante de ancho intrínseco:** la misma caja de 56px pero con 44px de padding lateral en vez de ancho completo. Es la que usa IR AL SHOP en el hero. Dos diferencias con la de arriba, y las dos son del contexto: va **sola sobre la foto**, donde un botón de ancho completo sería una barra que parte la imagen al medio, y ahí es la acción **primaria**, no la secundaria. Un botón lleno en ese lugar taparía el hero; el borde deja ver la foto por adentro.

### Chips (pastillas de talle y color)
- **Style:** 44px de alto y **56px de ancho mínimo** (antes 44), 16px de padding lateral, borde de 1px, radio 0, tipografía `label`.
- **Sin elegir:** borde ink al **50%** (antes 30%, que no llegaba al 3:1 de WCAG 1.4.11); en hover pasa a ink pleno.
- **Sin preselección:** cuando hay más de un talle, ninguno viene elegido. Elegir es del usuario.
- **Elegida:** fondo Tinta de Noche, texto Crema de Papel, borde ink pleno. La inversión de fondo es la señal de selección; no hay check ni punto.
- **Agotada:** borde al 15%, texto al 30%, tachado, cursor `not-allowed` y `disabled`. **Se ve deshabilitada, nunca se esconde**: esconderla hace parecer que la prenda no existe en ese talle.

### Cards / Containers
- **No hay tarjeta.** La tarjeta de producto es un contenedor sin borde, sin fondo, sin radio y sin padding propio: solo el recorte con su sombra, el nombre debajo a la izquierda y el precio debajo del nombre.
- **Placeholder** (prenda sin foto todavía): bloque en `bg-current/8` —el color de texto heredado al 8%— con la leyenda `[FOTO DE LA PRENDA]` al 60% de opacidad. Se deriva del color heredado justamente para que funcione sobre los dos fondos; un gris fijo desaparecía sobre Tinta.

### Navigation
- **Dos variantes del mismo componente.** `overlay`: crema, superpuesta a la foto, sin barra ni fondo. `solid`: ink sobre Hueso, en el flujo, arriba del contenido.
- **Contenido**, de izquierda a derecha: hamburguesa + SHOP (texto, estilo CTA) · emblema centrado a 96px de alto (crema en `overlay`, navy en `solid`) · Instagram + carrito.
- **Mobile:** SHOP desaparece de la barra y vive solo en el menú. Al lado del emblema no entra sin bajar los toques de 44px.
- **Menú abierto:** capa a pantalla completa en `rgba(11,11,15,0.96)`, emblema arriba al centro, ítems a 44px alineados a la izquierda **arrancando al 40% del alto**, y "ENVÍOS A TODO EL PAÍS" abajo. El 40% y los 96px del logo salieron de medir `design/04-menu.png`: no se vuelven a derivar.

### Cinta de envío [nuevo]
La barra que corre arriba del nav en todas las páginas menos `/proximamente`.
- **Shape:** 36px de alto, ancho completo, fondo Tinta de Noche, texto Crema de Papel en `label`. Sin borde: la separa el cambio de fondo, igual que el footer.
- **Contenido:** una frase repetida, separada por un rombo de 5px —un cuadrado rotado 45°, no un carácter: Archivo no trae `◆` y el navegador caería en otra familia—. El rombo repite la geometría romboidal del patrón de marca.
- **Movimiento:** desplazamiento lineal e infinito de 38s, en pausa con `hover` y con `focus-within`. La tira se dibuja dos veces y el contenedor se corre `-50%`, de modo que el reinicio cae en el borde entre copias y no se ve.
- **Accesibilidad:** la frase va una sola vez en un `sr-only`; todas las copias visibles van `aria-hidden`. Leer la misma frase ocho veces no es información.
- **Alto como token:** `--alto-cinta`. El hero lo descuenta de su `100dvh`; si la cinta cambia de alto y el hero no se entera, la flecha de bajar cae debajo del fold.

**Es la única animación continua del sistema.** Hasta acá lo único que se movía era el cross-fade de 0.5s del hover de prenda y las transiciones de color, las dos disparadas por una acción y con final. Una animación que corre sola es vocabulario nuevo, y queda reservada a esta cinta: el resto del sistema sigue quieto. Toda la regla vive dentro de `prefers-reduced-motion: no-preference`, así que para quien pidió menos movimiento la cinta nace quieta en vez de apagarse después.

### Footer
Fondo Tinta de Noche, texto Crema de Papel, todo en tipografía `label`. Tres bloques: copyright, los cuatro links legales en columna, e Instagram con "Envíos a todo el país". En una sola columna hasta `1024px`. Está en todas las páginas menos `/proximamente`.

### Nota de estado [nuevo]
La línea de texto que explica qué pasa o qué falta, en `label`. Tres tonos:
- **Informativa**, al 60%: "ELEGÍ UN TALLE", "Envíos a todo el país. El stock se confirma al pagar."
- **Concreta**, a opacidad plena: "QUEDAN 2 EN TALLE M", "ÚLTIMA UNIDAD EN ESTE TALLE". Es stock real y bajo: decirlo es información, no marketing.
- **Reclamo**, con `role="alert"` y precedida por una raya: "— Elegí un talle para seguir." Aparece cuando alguien acciona sin haber elegido, y va acompañada de las pastillas disponibles pasando a borde pleno.

### Acordeón [nuevo]
Descripción, composición y cuidado, envíos y cambios.
- **Cabecera:** 56px de alto, ancho completo, tipografía `title`, con el signo + / − dibujado en SVG a la derecha. `aria-expanded` en el botón.
- **Reglas:** 1px al 15%, arriba de cada cabecera.
- **Cuerpo:** tipografía `body` al 60%, máximo 52 caracteres por línea.
- La primera (Descripción) viene abierta.

### Selector de cantidad [nuevo]
Tres casillas de 44×44 —menos, número, más— dentro de un único borde de 1px al 50%. Sin radio. El menos se deshabilita en 1; el más, al llegar al stock de esa variante.

### Campo de formulario [nuevo]
- **Etiqueta siempre visible arriba**, en `label` al 60%. Nada de placeholder haciendo de etiqueta.
- **Caja:** 52px de alto, borde de 1px al 50%, radio 0, texto de **16px**: con menos, iOS hace zoom al enfocar y descoloca la página.
- **Foco:** borde pleno más un outline de 2px con 2px de offset.
- **Error:** borde pleno y el mensaje debajo precedido por una raya. Se valida **al salir del campo**, no mientras se escribe.

### Opción de envío [nuevo]
Caja de 64px con borde al 50% y radio 0, con un cuadrado de selección a la izquierda y el costo a la derecha. La elegida se invierte: fondo Tinta de Noche, texto Crema de Papel. Misma gramática que la pastilla elegida, en tamaño de fila.

### Capa a pantalla completa
El menú y la guía de talles comparten el mismo gesto: `rgba(11,11,15,0.96)` sobre todo el viewport, título con barra, X para cerrar arriba a la izquierda, cierre también con Escape, foco a la X al abrir y de vuelta al disparador al cerrar, y scroll del fondo bloqueado. El panel del carrito es la variante lateral del mismo gesto: 480px desde la derecha en desktop, pantalla completa en mobile, con velo `rgba(11,11,15,0.55)` sin blur.

### Carril con scroll-snap [nuevo]
La galería de la prenda en mobile y la sección "más prendas". Carril horizontal con `scroll-snap`, donde la segunda pieza **asoma a la derecha** para que se entienda que hay más. Debajo, el contador en `label` al 60%: "1 / 2 · FRENTE". El carril lleva 48px de padding abajo para no cortar la sombra de la prenda.

### Lookbook [actualizado en la tanda 3]
La sección de fotos de campaña, al final de la home. Fondo Tinta de Noche.
- **Separación:** una regla de 1px en Crema de Papel al 15% arriba de la sección, que es el 15% que el sistema reserva para las divisorias. Ahora la separa del hueso de "Quiénes somos".
- **Cabecera:** el título "LOOKBOOK" con su barra al 86% a la izquierda y el CTA `@clth.cypher` a la derecha, en `label` al 70%. El emblema rosa que encabezaba la sección hasta la tanda 3 ya no va: el título con barra la alinea con el resto de la home.
- **Grilla (≥860px):** `2fr 1fr` con 24px de gap. A la izquierda el carrusel, ocupando las dos filas; a la derecha las dos fotos fijas, apiladas. Las dos columnas terminan juntas: las filas se reparten el alto del carrusel y las de la derecha llenan lo que les toca, así que su caja queda un poco más alta que `4/5`. Ninguna se deforma —`cover` recorta, no estira—, solo se ve un poco menos de escena.
- **Mobile:** una sola columna, las tres en `4/5`, una debajo de la otra. **No es carril con scroll-snap**, como era antes: el carrusel ya se desliza con el dedo, y dos gestos horizontales encimados —uno que pasa la foto y otro que corre el carril— se pelean.
- **Sin links y sin pie, en todas.** Son fotos de campaña, con una escena y dos personas, y en casi todas aparecen los dos colores a la vez: no hay una prenda a la que apuntar. Un pie con nombre y precio convertiría la campaña en una vidriera, que es lo que esta sección no es. (Reemplaza lo que decía el plan sobre que las dos chicas mantenían su link: las fotos nuevas muestran las dos camperas juntas.)
- **Foto:** `4/5` con `object-fit: cover`, sin borde, sin radio y **sin la sombra de prenda** —esa cuelga del recorte, no de una foto con fondo—.

### Carrusel de campaña [nuevo]
La foto grande del lookbook. Siete fotos, incluida la del hero: la campaña es una sola y la portada sale de ahí.

- **Pasa sola cada 5s** con un cruce de 1,1s.
- **Se para con el mouse encima y con el foco adentro.** Las dos cosas, no una: quien navega con teclado no puede hacer hover, y un carrusel que sigue girando mientras se tabulea por sus puntos es imposible de usar. Es el mismo criterio que la cinta de envío, que se frena con `:hover` y con `:focus-within`.
- **Se desliza con el dedo**, con el mismo umbral de 40px que usa el salto entre secciones.
- **Puntos de 44×44** con la marca adentro: 4px de alto, 8px de ancho en reposo y 22px el actual. **El actual se alarga, no solo se aclara**: la forma se nota sin depender del contraste contra la foto que tenga detrás, que cambia siete veces.
- **Las fotos que no se ven van `aria-hidden`.** Con las siete expuestas, quien escucha la página oye siete descripciones de fotos de las que ve una.
- **Con `prefers-reduced-motion: reduce` no avanza solo y no hay cruce**, y los puntos siguen funcionando. Se decide en JS y no solo en CSS: lo que molesta no es el fundido, es que la imagen cambie sola. La media query se lee con `useSyncExternalStore`, para que se pueda activar sin recargar y el carrusel frene ahí mismo.

### Quiénes somos [nuevo]
La única sección clara de la home, y eso la define: arriba el hero y Last Drop, abajo el lookbook, los tres en Tinta de Noche. El fondo Hueso es lo que hace que se lea como "acá se habla" y no como una vidriera más.

- **Tipografía más grande que el resto del sitio.** El cuerpo va a **18px** y la primera frase a **26px / 800**, contra los 16px que el sistema usa en legales y descripción. Es la única sección donde la marca habla de sí misma y el texto es el contenido, no el apoyo de una foto.
- **Ilustración que entra al scrollear:** `ilustracion-cypher.png`, con `transform-origin: left bottom`, entrando desde `translateX(-38%) rotate(-2deg)` al 15% de opacidad. El origen a la izquierda es lo que hace que se lea como un empujón y no como un deslizamiento.
- **Tres palabras que se abren**, de a una, con el mismo `PlusMinusIcon` que el acordeón de la ficha de prenda. Arrancan con la primera abierta: tres palabras cerradas no dicen que se tocan. Separadores de **2px**, no de 1: acá la regla no divide, es el renglón sobre el que se apoya cada palabra.
- **Dos columnas desde 860px**, `1.1fr 1fr`: el párrafo necesita largo de línea y la lista no.

### Named Rules

**La Regla de las Tres Ramas de Movimiento.** Toda animación atada al scroll se escribe tres veces, y las tres importan:

1. Con `animation-timeline: view()` va atada al scroll de verdad (Chrome, Edge).
2. Sin soporte —Safari y Firefox, o sea la mayoría de los teléfonos de acá— un `IntersectionObserver` la revela **una sola vez**. Es una animación distinta a propósito: imitar el scroll atado desde JS obliga a escuchar el scroll y eso cuesta cuadros en el teléfono justo mientras se scrollea.
3. Con `prefers-reduced-motion: reduce` se ve entera y quieta, en las dos ramas.

Y una cuarta condición que no es una rama: **sin JS nada queda escondido**. La clase que esconde la pone el componente al montar, nunca el HTML, así una ilustración no se queda invisible esperando un script que no llegó.

**`overflow: clip`, no `overflow: hidden`, alrededor de algo atado al scroll.** Los dos recortan, pero `hidden` convierte la caja en *scroll container*, y `animation-timeline: view()` mide el avance contra el scroll container más cercano: adentro de esa caja el elemento está siempre entero a la vista, así que la animación queda clavada en el 100% y no se mueve nunca. Medido: el transform daba la matriz identidad tanto apenas asomando como ya entrada.

**No observar un elemento transformado.** `intersectionRatio` mide el área visible contra el área **total** del elemento. Un elemento corrido un 38% hacia afuera tiene medio cuerpo fuera de la pantalla de entrada, así que el ratio se queda cerca del umbral y no lo cruza: medido, con `threshold: 0.25` el observador no disparaba nunca. Se observa el contenedor **sin transformar**, con umbral 0, y el momento se ajusta con `rootMargin`.

### Recorte de prenda (componente firma)
El componente que define el sistema. Un recorte sobre fondo transparente con `object-contain` dentro de una caja `5/6`, con la sombra de prenda, y un segundo recorte encima —la espalda— a opacidad 0.

- **Hover:** cross-fade de frente a espalda en 500ms con `ease-out`; la espalda entra con `scale(1.02)`.
- **Todo en CSS**, con `group-hover`: sin estado, así los componentes que lo usan siguen siendo Server Components.
- **Sin espalda no hay cruce:** si la prenda no tiene imagen `BACK`, la segunda capa no se dibuja y el frente se queda quieto.
- **Los recortes traen 12px de margen transparente propio** (lienzos de 820×904 y 770×891). Ese margen es lo que le da aire a la prenda dentro de su caja; sin él las mangas tocan el borde.

## Do's and Don'ts

### Do:
- **Do** usar los cuatro colores del `@theme` y nada más. Si un estado necesita otro tono, es opacidad del color heredado, no un color nuevo.
- **Do** poner `100dvh` en cualquier sección a pantalla completa.
- **Do** darle 44×44px como mínimo a todo lo que se toca. Un control que en desktop se compacta nunca baja de 24px de lado, que es el mínimo de área de puntero de WCAG 2.5.8.
- **Do** pasar todo precio por `formatPrice()`. Es la única función que le da forma a un precio en el sitio.
- **Do** dejar visible y deshabilitado lo agotado, con su razón escrita al lado.
- **Do** derivar el color de los placeholders y los estados sutiles de `currentColor`, para que el mismo componente sirva sobre Tinta y sobre Hueso.
- **Do** verificar cualquier sección nueva a 390px de ancho antes de darla por terminada.
- **Do** poner al 50% el borde de todo control accionable, y dejar el 15% para reglas divisorias y para lo deshabilitado.
- **Do** darle 16px al texto de los campos de formulario, para que iOS no haga zoom al enfocar.
- **Do** validar al salir del campo, no mientras se escribe.
- **Do** decir el stock real cuando es bajo: "QUEDAN 2 EN TALLE M" es información, no marketing.

### Don't:
- **Don't** agregar `border-radius` en ningún lado. El sistema tiene radio 0 y no tiene excepciones.
- **Don't** agregar `box-shadow`. La única sombra es la `drop-shadow` de la prenda.
- **Don't** meter la prenda en una tarjeta con borde o fondo. El contenedor de producto es invisible por diseño.
- **Don't** usar el Navy como color de interfaz. Vive adentro de los assets de marca.
- **Don't** darle fondo propio a Last Drop. Comparte la capa del hero: un `background` ahí vuelve a dibujar la línea que el empalme saca.
- **Don't** usar `backdrop-filter` para empalmar dos secciones. Se corta en el borde y deja justamente una línea; el desenfoque progresivo se hace con una segunda copia de la foto, enmascarada.
- **Don't** medir en píxeles de pantalla algo que tiene que caer en un punto de una foto con `cover`. La foto escala con el viewport y el valor fijo se corre; se declara el punto dentro de la foto y se deriva.
- **Don't** confiar en un `z-index` negativo para meter una capa entre el fondo de una sección y su contenido sin que la sección sea contexto de apilamiento. `position: relative` con `z-index: auto` no lo es, y la capa se va detrás del fondo: hace falta `isolate`.
- **Don't** usar `text-decoration: underline` en un título; la barra al 86% es el subrayado del sistema.
- **Don't** usar `style: "currency"` con `currency: "UYU"`: el símbolo cambia de forma según el navegador.
- **Don't** sumar una segunda familia tipográfica.
- **Don't** usar `rgb(0,0,0)` puro en un asset que vaya sobre Tinta de Noche: se recorta como un rectángulo visible.
- **Don't** esconder un talle agotado.
- **Don't** frenar un carrusel solo con `hover`. Sin `focus` adentro, quien navega con teclado queda tabuleando por los puntos de algo que sigue girando.
- **Don't** deshabilitar un botón porque al usuario le falta un paso. Un botón apagado no explica por qué: se deja activo y al tocarlo dice qué falta. Deshabilitado se reserva para lo imposible, como una prenda agotada.
- **Don't** agregar un color de error al sistema. El error se comunica con borde pleno y texto.
- **Don't** usar un placeholder como etiqueta de campo.
- **Don't** ponerle la sombra de prenda a una miniatura: a ese tamaño se ve como una mancha.
- **Don't** preseleccionar un talle cuando hay más de uno.
- **Don't** ordenar talles por lo que diga la base. Alfabético da "L, M, S" y por SKU da lo mismo, porque el talle va adentro del SKU: un talle es una escala y la escala vive en `lib/talles.ts`.
- **Don't** inventar el color de una muestra. Si el color no está declarado en `lib/colores.ts` no se dibuja el cuadradito y se muestra solo el nombre: un hex parecido le miente a quien compra sobre de qué color es la prenda.
- **Don't** escribir `outline: none` ni anillos de foco por componente: el foco es una regla global.
