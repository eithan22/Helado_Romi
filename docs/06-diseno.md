# 06 — Diseño (fuente de verdad)

**Proyecto:** La Receta del Abuelo — Helados artesanales, Santo Domingo
**Fecha:** 2026-10-14
**Origen:** artifact de canvas «La Receta del Abuelo — Vistas», página **«★ Versión final — La Receta del Abuelo»**
**Estado:** vigente — documenta la dirección que el usuario aprobó e iteró en vivo

---

> ## ESTE ES EL ÚNICO DOCUMENTO DE DISEÑO DEL PROYECTO
>
> Las direcciones descartadas (Sello de Colmado, Calco de Valentino, variantes premium/editorial,
> Azul Aviador y su ajuste de layout) ya no existen como archivos — se eliminaron del repositorio
> en la limpieza del 2026-10-15, junto con el export viejo del canvas
> (`docs/design/canvas-fuente/`) y los prototipos HTML (`docs/design/0X-*.html`, `docs/prototipo/`).
> Sus decisiones (mosaico de color, modal de detalle, panel de pedido) quedan **revertidas** por
> este documento. No quedó respaldo de esos archivos (se borraron sin commit previo): si hace
> falta retomar algo de ahí, hay que rehacerlo desde cero, no recuperarlo.

---

## 0. Lectura crítica antes de proponer nada

**Concepto en una línea — fuente de verdad:** es el único documento que gana cuando dos
archivos se contradicen; todo lo demás es historial.

### 0.1 Cómo se obtuvo esta información (y su límite)

El diseño vivo está dentro de un artifact de Claude.ai. La información de abajo viene de
**inspección visual directa en navegador** el 2026-10-14: navegación por las 4 vistas en modo
pantalla completa y zoom sobre áreas de color sólido para estimar los hex.

**Lo que NO se pudo hacer, y hay que decirlo claro:**

- No se leyeron *computed styles* (el artifact corre en un iframe cross-origin). Los colores
  son **estimación óptica**, no medición. Pueden estar a ±3 % del valor real.
- No se midieron tamaños de fuente, espaciados ni radios en píxeles. La escala tipográfica y
  de espaciado de este documento es **derivada por criterio de diseño**, no copiada.
- No se probaron interacciones (hover, click, scroll) con detalle; solo se observó el
  resultado visual estático de cada vista.

### 0.2 Confirmado vs. estimado — tabla de confianza

| # | Dato | Confianza | Cómo se supo |
|---|---|---|---|
| 1 | Tipografía display = **Young Serif** | **Confirmado** | Click en un texto dentro del editor del canvas; el panel de propiedades mostró el nombre |
| 2 | Logo = `referencia-ig/logo-badge-hd.png` | **Confirmado** | Coincidencia visual directa |
| 3 | Foto del Abuelo = `referencia-ig/abuelo-foto-real.png` | **Confirmado** | Comparación de píxeles; es la foto completa con gorra y camiseta, **no** el recorte de 06d |
| 4 | Estructura de 4 vistas y todos los textos literales | **Confirmado** | Leídos en pantalla |
| 5 | Chips de filtro y sus conteos (10/5/3/2) | **Confirmado** | Leídos en pantalla, y **cuadran exactos** con `src/data/helados.json` |
| 6 | Tarjetas de sabor con **foto real**, sin modal, sin carrito | **Confirmado** | Observado en las 4 vistas |
| 7 | Marrón vino `#3D1620` y rosa/burdeos `#B23457` | **Estimado** (alta) | Zoom sobre área sólida grande |
| 8 | Crema de fondo `#FBF5EC` | **Estimado** (alta) | Zoom; el rango observado fue `#FBF5EC`–`#FDF6EC` |
| 9 | Rosa pálido de banda `#F6DDE2` | **Estimado** (media) | Área pequeña, menos muestra |
| 10 | Crema arena de la banda de destacado | **Estimado** (baja) | Solo se vio de reojo; sin hex |
| 11 | Tipografía sans de apoyo | **No confirmado** | Recomendación razonada en §3.2 |
| 12 | Mecánica del acordeón «¿Cuál es el tuyo?» | **No confirmado** | Ver P-01 |
| 13 | Foto circular del final del Inicio y de Nosotros | **No confirmado** | Ver P-05, P-06 |

### 0.3 Los tres riesgos reales que veo, antes de que alguien escriba código

1. **No hay fotos para 7 de los 10 sabores.** La Versión final apuesta todo a la foto real de
   producto. En `docs/design/referencia-ig/` solo hay material utilizable de **dulce de leche**
   (vasitos), **coco** (paleta) y **fresa** (el vasito rosado en la mano del Abuelo). Chinola,
   mango, chocolate, zapote, morir soñando, habichuela con dulce y lechosa con lima **no tienen
   foto**. Y Chinola es justamente la tarjeta destacada con el pill «La más pedida». Esto es un
   bloqueante de contenido, no de diseño: o se consiguen 7 fotos, o el sistema necesita un
   fallback digno (§5.6).
2. **Las fotos disponibles son capturas de Instagram con basura encima.** `abuelo-foto-real.png`
   y `abuelo-con-producto.png` llevan el botón de play de IG en la esquina;
   `producto-cups-dulce-leche-2.png` tiene el texto «New» de un sticker de historia. Ninguna sirve
   tal cual en producción.
3. **Young Serif no tiene itálica ni negrita.** Es una fuente de **un solo peso (400) y sin
   cursiva**. Y el elemento firma tipográfico de esta dirección es, precisamente, **una palabra en
   itálica rosa en cada titular**. Lo que se vio en el canvas es casi seguro una oblicua
   sintética (el navegador inclinando la regular). Hay que decidirlo (§3.3, P-09).

### 0.4 Qué falta decidir (resumen; detalle en §10)

Precio único vs. tres presentaciones · mecánica del acordeón del Inicio · si «La carta» duplica a
las tarjetas o es otra vista · qué pasa con Zapote (agotado) · cómo se marca «la más pedida» ·
la itálica de los titulares · las 7 fotos faltantes.

---

## 1. La dirección en una línea

**Una vitrina de barrio bien hecha:** crema de papel, vino profundo, un rosa de dulce que
aparece poco pero manda, serif con carácter para hablar, foto real de producto en todo, y un
borde festoneado de bolitas que recorre el sitio como la cenefa de un mantel.

**Por qué no es diseño genérico de IA:** no es crema + serif + terracota (el acento es un rosa
burdeos saturado, no tierra); no hay tarjeta blanca con sombra suave flotando; no hay Inter ni
Roboto; y el festón es una forma propia, no un borde de 1px.

**Personalidad:** cercana, con humor seco, nada corporativa. El sitio habla como habla el Abuelo.

---

## 2. Color

> **Todos los hex de esta sección son estimación óptica, no medición.** Antes de congelarlos en
> `src/styles/variables.css`, conviene que alguien abra el artifact y verifique con un cuentagotas.
> Mientras tanto, son suficientemente buenos para construir: están dentro del rango observado y
> ya se validó contraste sobre ellos.

### 2.1 Tokens

| Token | Hex propuesto | Rango observado | Confianza | Rol |
|---|---|---|---|---|
| `--vino` | `#3D1620` | `#2E1015` – `#3D1620` | Alta | Barra superior, titulares, texto de marca |
| `--vino-tinta` | `#2E1015` | — | Derivado | Variante más oscura para footer o fondos densos |
| `--rosa` | `#B23457` | `#B23457` – `#B8345A` | Alta | Acento: botones, festón, palabra itálica, chip activo |
| `--rosa-hover` | `#9C2B4A` | — | Derivado | Estado hover/pressed del botón rosa (−10 % luminosidad) |
| `--crema` | `#FBF5EC` | `#FBF5EC` – `#FDF6EC` | Alta | Fondo principal de todo el sitio |
| `--rosa-palido` | `#F6DDE2` | — | **Media** | Fondo de la banda de breadcrumb/encabezado de sección interior |
| `--arena` | `#F2E6D6` | — | **Baja (a confirmar)** | Fondo de la banda del sabor destacado en el Inicio |
| `--texto` | `#5A4A46` | — | Derivado | Cuerpo de texto: gris-marrón, **nunca negro puro** |
| `--texto-suave` | `#8A7A74` | — | Derivado | Etiquetas pequeñas, captions, texto secundario |
| `--blanco` | `#FFFFFF` | — | — | Texto sobre rosa y sobre vino; superficie de tarjeta de lista |
| `--linea` | `#E7D9C9` | — | Derivado | Bordes finos de tarjetas, chips inactivos, separadores |

### 2.2 Reglas de uso

- **El crema es el default.** Todo fondo es crema salvo que haya una razón: barra superior (vino),
  banda de sección interior (rosa pálido), banda de destacado (arena).
- **El rosa se gana.** Solo en: botón «Pedir»/«Pedir este sabor», chip activo, festón, la palabra
  itálica del titular, el pill «La más pedida», íconos de acento. Si aparece en más de 4 lugares
  por pantalla, está de más.
- **El vino es voz, no fondo.** Solo barra superior y texto de titular. No se usa como fondo de
  tarjeta ni de sección (apaga el producto, que es lo que debe brillar).
- **Prohibido negro puro y gris frío.** Todo el gris de este sistema tiene marrón dentro.

### 2.3 Contraste (WCAG 2.1 AA) — calculado sobre los hex propuestos

| Combinación | Ratio | Veredicto |
|---|---|---|
| `--vino` sobre `--crema` | **14.5 : 1** | AAA. Titulares y texto fuerte, sin problema |
| `--texto` sobre `--crema` | **8.6 : 1** | AAA. Cuerpo |
| `--rosa` sobre `--crema` | **5.5 : 1** | AA para texto normal. **No pasa AAA**: no usar el rosa en texto corrido largo |
| `--blanco` sobre `--rosa` | **5.9 : 1** | AA. Botón «Pedir este sabor», correcto |
| `--vino` sobre `--rosa-palido` | **12.3 : 1** | AAA. Breadcrumb y titulares de banda |
| `--rosa` sobre `--rosa-palido` | **4.6 : 1** | AA **justo**. Solo a ≥16px y ≥600 de peso. Riesgo si el hex real del rosa pálido es más saturado |

**Acción para Frontend:** el único punto frágil es rosa sobre rosa pálido. Si la palabra itálica
del titular cae sobre la banda rosa pálido (pasa en Menú, Nosotros y Contacto), tiene que ir
grande — y lo está, es un h1 — pero nadie debe reutilizar esa combinación en texto chico.

---

## 3. Tipografía

### 3.1 Display — Young Serif (CONFIRMADO)

Serif de contraste bajo y remates gruesos, con aire de cartel antiguo. Es la voz de la marca.

**Se usa en:** `h1`, `h2`, nombre de marca del header, nombre del sabor en tarjetas y en «La
carta», precio grande, título del sabor destacado.
**No se usa en:** nav, botones, chips, cuerpo, labels, breadcrumb.

**Restricción técnica que hay que respetar:** Young Serif existe **solo en regular (400)** y
**sin itálica**. Consecuencias directas:

- La jerarquía de titulares se construye con **tamaño y color**, nunca con `font-weight: 700`.
  Pedir bold produce una negrita falsa (sintética) y se nota.
- La itálica necesita una decisión explícita: ver §3.3.

### 3.2 Texto / UI — recomendación: **Figtree** (NO CONFIRMADO)

No se pudo leer el nombre real de la sans. Lo observado: humanista-geométrica, x-height generosa,
bold en botones. Recomiendo **Figtree** por tres razones concretas:

1. Es geométrica con esquinas suavizadas: no pelea con los remates gruesos de Young Serif, los
   acompaña. Un sans muy neutro (Helvetica-like) dejaría el titular solo y haría el conjunto frío.
2. Tiene x-height alta y terminaciones rectas, que es exactamente lo observado en el nav y en los
   chips.
3. Ya figura en los documentos previos del proyecto, así que si la sans del canvas resultó ser
   Figtree, acertamos sin cambiar nada.

**Alternativa si Figtree no encaja al compararla lado a lado:** Plus Jakarta Sans (un punto más
técnica) o Work Sans (un punto más neutra).
**Descartadas de entrada:** Inter, Roboto, Arial, Open Sans — son el default de IA y aquí no
aportan nada.

**Pesos a cargar:** 400 (cuerpo), 500 (nav, labels), 700 (botones, chips activos, precios en UI).

### 3.3 La itálica de los titulares — decisión pendiente (P-09)

El elemento firma tipográfico es una palabra o frase en itálica rosa dentro de cada titular:
«receta», «de la casa», «de cada tanda», «lo coordinamos». Como Young Serif no tiene itálica, hay
tres caminos:

| Opción | Qué implica | Mi lectura |
|---|---|---|
| **A. Oblicua sintética** (`font-style: italic` sobre Young Serif) | Es lo que probablemente se ve hoy en el canvas, y al usuario le gustó | Honesto decirlo: una oblicua falsa sobre una serif de remates gruesos se ve torcida, no cursiva. A tamaño grande se nota más, no menos |
| **B. Itálica real de una serif compañera** — recomiendo **Fraunces Italic** (~wght 600, SOFT alto) | Una fuente más que cargar, solo para la palabra de acento | **Es lo que recomiendo.** Fraunces tiene la misma calidez y peso visual que Young Serif, y su itálica es de verdad: con ella la palabra rosa se siente escrita a mano, que es justo lo que la composición quiere decir |
| **C. Quitar la itálica**, dejar solo el cambio de color | Lo más simple | Pierde el gesto. No lo recomiendo: ese contraste recto/cursivo es la mitad de la personalidad del titular |

**Decisión (2026-10-15): opción B, Fraunces Italic.** Se carga como segunda fuente solo para la
palabra de acento de cada titular (~wght 600). Young Serif no lleva nunca `font-style: italic`.

### 3.4 Escala sugerida (DERIVADA, no medida — verificar contra el artifact)

| Rol | Fuente | Desktop | Móvil | Notas |
|---|---|---|---|---|
| H1 hero | Young Serif 400 | 60–68px | 36–40px | `line-height: 1.08`, dos líneas forzadas |
| H1 interior | Young Serif 400 | 48–52px | 32–34px | Centrado en Menú/Nosotros/Contacto |
| H2 sección | Young Serif 400 | 36–40px | 28px | |
| Nombre de sabor (tarjeta) | Young Serif 400 | 24px | 22px | |
| Precio grande | Young Serif 400 | 30–34px | 28px | |
| Cuerpo / párrafo de apoyo | Figtree 400 | 17–18px | 16px | `line-height: 1.6`, `max-width: 62ch` |
| Nav, botones, chips | Figtree 500/700 | 15–16px | 16px | Nunca por debajo de 14px |
| Etiqueta pequeña («los favoritos de la casa») | Figtree 500 | 12–13px | 12px | `letter-spacing: 0.08em`, mayúsculas |
| Barra superior | Figtree 400 | 13px | 12px | Blanco sobre vino |
| Caption Polaroid («el Abuelo Chío») | Fraunces/Figtree italic | 15px | 14px | |

---

## 4. Elemento firma — el borde festoneado

**Concepto en una línea — elemento firma:** la cosa que se repite y hace que una pantalla sea
reconocible como tuya aunque le tapes el logo.

**Qué es:** una fila continua de semicírculos en `--rosa`, colgando del borde inferior de una
banda. Lee como cucharadas de helado alineadas, o como la cenefa de un mantel de colmado.

**Dónde aparece (CONFIRMADO, en las 4 vistas):**
- Separando el header del contenido.
- Separando bandas de sección entre sí.

**Especificación geométrica (derivada; ajustar al verificar):**
- Diámetro del semicírculo: ~24px desktop / ~16px móvil.
- Altura de la banda del festón: la mitad del diámetro (12px / 8px).
- Repetición: continua de borde a borde del viewport, sin márgenes laterales.
- Color: `--rosa` sólido. No degradado, no sombra.
- Técnica: `repeating-radial-gradient` sobre el fondo de un pseudo-elemento, o un SVG en
  `background-repeat: repeat-x`. Debe ser decorativo puro: `aria-hidden`, nunca contenido.

**Regla de disciplina:** máximo **dos festones por pantalla**. Es un acento rítmico; si se pone en
cada separador se convierte en ruido y deja de firmar nada.

**Verificación obligatoria:** ninguna pantalla se da por terminada si el festón no es visible en
ella. Si una vista no tiene dónde ponerlo, es señal de que le falta estructura.

---

## 5. Componentes transversales

### 5.1 Barra superior de anuncio

- Fondo `--vino`, texto blanco centrado, ~13px, una sola línea.
- Contenido literal: **«Solo por encargo · se prepara cuando nos escribes»** + **«WhatsApp
  829-598-0857»**.
- El número debe ser `tel:`/`wa.me` clicable, no texto muerto.
- Móvil: si no cabe en una línea, se queda solo la primera frase y el número pasa al header.

### 5.2 Header

De izquierda a derecha:
1. **Logo circular** (placa ilustrada del Abuelo con lentes de sol) — `logo-badge-hd.png`, ~56px.
2. **Nombre de marca** «La Receta del Abuelo» en Young Serif, color `--vino`, con una línea
   secundaria debajo en Figtree 12–13px `--texto-suave`: «Helados artesanales · Santo Domingo».
3. **Nav**: Inicio · Menú · Nosotros · Contacto. Figtree 500. Estado activo: color `--rosa` o
   subrayado rosa de 2px (a confirmar, P-10).
4. **Botón «Pedir»**: pill de esquinas totalmente redondeadas, fondo `--rosa`, texto blanco,
   ícono de WhatsApp a la izquierda. Altura mínima 44px.

Móvil: logo + nombre a la izquierda, botón «Pedir» a la derecha, nav colapsado (hamburguesa o
barra inferior — P-11). El botón «Pedir» **no se colapsa nunca**: es la acción principal del sitio.

### 5.3 Banda de encabezado de sección interior

Fondo `--rosa-palido`, centrada. Contiene: breadcrumb («Inicio / Menú»), H1 con la palabra de
acento en itálica rosa, y una línea de apoyo. Cierra con el festón.

El breadcrumb debe ser navegable de verdad («Inicio» es enlace) y marcarse como `nav` con
`aria-label="Ruta"`.

### 5.4 Chips de filtro

- Inactivo: fondo transparente, borde 1px `--linea`, texto `--texto`.
- Activo: fondo `--rosa` sólido, texto blanco, sin borde.
- Altura mínima 44px, padding horizontal generoso, pill completo.
- Contenido literal: `Todos · 10` · `Frutales · 5` · `Cremosos · 3` · `Especiales · 2`.
- Son botones con `aria-pressed`, no enlaces.

### 5.5 Tarjeta de sabor

Esto **revierte 06d §5.3**: la Versión final usa **foto real**, no mosaico de color.

Orden vertical, de arriba abajo:
1. **Foto** del sabor, recortada en **arco redondeado por arriba** (radio grande arriba, recto
   abajo). Relación ~4:3.
2. **Pill «La más pedida»** superpuesta, solo en la tarjeta que corresponda (hoy: Chinola).
   Fondo rosa, texto blanco, esquina superior de la foto.
3. **Precio grande** en Young Serif: `RD$90`.
4. **Nombre del sabor** y **descripción corta** (1–2 líneas, Figtree, `--texto`).
5. **Botón «Pedir este sabor»** a todo el ancho de la tarjeta, con ícono de WhatsApp.

**No hay modal de detalle. No hay panel de pedido. No hay carrito.** Tocar la tarjeta no abre
nada: el único camino es el botón.

**Todas las tarjetas de una fila deben terminar a la misma altura** (el botón alineado abajo).
Era el defecto 6 de 06d y no se puede repetir.

### 5.6 Fallback cuando no hay foto (propuesta mía, no observada)

Como 7 sabores no tienen foto (§0.3), hace falta un plan B que no parezca maqueta a medias:

- **Opción recomendada:** usar una de las fotos genéricas de producto (textura de helado,
  presentación en vasito) en escala de grises cálido con una capa de `--rosa` al 12 %, y el nombre
  del sabor encima en Young Serif. Se lee como decisión, no como hueco.
- **Lo que NO se hace:** el bloque de color plano con una letra gigante recortada de 06d. Mezclado
  con fotos reales se ve roto.

Esto es una propuesta de contingencia. **La solución correcta es conseguir las 7 fotos.**

### 5.7 Fila de «La carta»

Horizontal: miniatura circular de foto (~48px) · nombre del sabor · descripción corta ·
`la más pedida` en itálica cuando aplique · precio a la derecha, alineado en columna.
Agrupadas bajo encabezados de categoría en Young Serif.

---

## 6. Las cuatro vistas

Las 4 están reproducidas como sitio navegable real en el artifact (modo pantalla completa), no
como mockup estático. Todo el texto de abajo es **literal de lo observado**.

### 6.1 INICIO

1. **Barra superior** (§5.1).
2. **Header** (§5.2).
3. **Festón.**
4. **Hero**, dos columnas:
   - **Izquierda:** H1 en dos líneas — «Helados hechos con la *receta* del Abuelo» (la palabra
     **receta** en itálica `--rosa`; el resto `--vino`). Debajo, un párrafo de apoyo en `--texto`.
     Debajo, dos CTA: uno sólido **«Ver el menú»** y uno de texto **«Pedir por WhatsApp»**
     (*texto exacto del segundo sin confirmar — P-02*).
   - **Derecha:** foto grande de producto (vasito de dulce de leche con la etiqueta circular de la
     marca), **recortada en arco por arriba**. Encima, abajo a la izquierda, una **foto tipo
     Polaroid** superpuesta: el Abuelo Chío con gorra y camiseta de la marca, con caption en
     cursiva **«el Abuelo Chío»**.
   - Móvil: la columna de texto va primero; la foto de producto debajo a ancho completo, con la
     Polaroid superpuesta en la esquina inferior izquierda, reducida.
5. **«¿Cuál es el tuyo?»** — bloque interactivo:
   - Etiqueta pequeña encima: **«los favoritos de la casa»**.
   - Lista vertical de nombres de sabores: Chinola · Fresa del campo · Coco criollo · Dulce de
     leche · Morir soñando…
   - **Uno a la vez se expande** mostrando precio y descripción. Ejemplo observado literal:
     **«Morir soñando — RD$95 — Leche, jugo de naranja y mucho frío. El clásico de la casa.»**
   - *Mecánica sin confirmar (scroll / hover / click) — P-01.* Mi recomendación, pase lo que pase:
     en móvil tiene que ser **click/tap**, porque hover no existe y scroll-driven en una lista
     corta marea. Y debe ser un acordeón accesible (`button` + `aria-expanded`), no un `div`.
6. **Banda de sabor destacado**: fondo crema más oscuro (`--arena`), un nombre de sabor tratado
   como título grande (se vio «Morir soñando» aquí también, con tratamiento distinto al de la
   lista de arriba) y un enlace **«Ver los 10 sabores →»**.
   *Posible duplicación con el punto 5 — P-03.*
7. **Foto circular grande** sobre fondo `--rosa-palido`. Contenido no identificado (solo se vio el
   arranque del círculo al hacer scroll) — **P-05**.
8. Footer: no capturado — **P-12**.

### 6.2 MENÚ

1. Barra superior + header + festón.
2. **Banda de encabezado**: breadcrumb «Inicio / Menú» · H1 «El menú *de la casa*» («de la casa»
   en itálica rosa) · línea de apoyo: **«Diez sabores, todos hechos por tandas pequeñas. Escoge el
   tuyo y lo coordinamos por WhatsApp.»**
3. **Chips de filtro**: `Todos · 10` `Frutales · 5` `Cremosos · 3` `Especiales · 2`.
   Estos conteos **cuadran exactamente** con `src/data/helados.json` (frutales: chinola, mango,
   fresa, zapote, lechosa-con-lima = 5; cremosos: coco, dulce-de-leche, chocolate = 3; especiales:
   morir-sonando, habichuela-con-dulce = 2). Buena señal: el canvas está hecho sobre los datos reales.
4. **Tarjetas de sabor** (§5.5), con el pill «La más pedida» sobre Chinola y precio «RD$90».
5. **Sección «La carta»**, dentro de una tarjeta/panel con borde:
   - Subtítulo literal: **«Toca un sabor para verlo de cerca · precio por vasito de 8 oz»**.
   - Lista agrupada por categoría («Frutales», etc.) con filas según §5.7.
   - *Relación con el punto 4 sin confirmar — P-04.* Mi hipótesis: el bloque 4 es un carrusel de
     destacados y «La carta» es el listado completo. Si resultan ser lo mismo repetido, hay que
     eliminar uno: dos listas idénticas en la misma página es ruido, no redundancia útil.
   - Ojo con el subtítulo: dice «Toca un sabor para verlo de cerca», lo que **sugiere** que sí hay
     una vista ampliada. Contradice el «no hay modal». Probablemente sea texto heredado de una
     iteración anterior que quedó ahí.
   - **Decisión (2026-10-15):** no se construye modal. El subtítulo se cambia a algo que no
     prometa un detalle ampliado (ej. «Diez sabores, por categoría» — redacción final libre para
     Frontend). Las tarjetas (punto 4) y «La carta» (este punto) se quedan ambas: una es el
     destacado/carrusel, la otra el listado completo — no es contenido duplicado.

### 6.3 NOSOTROS

1. Barra superior + header + festón.
2. **Banda de encabezado**: breadcrumb «Inicio / Nosotros» · H1 **«La familia detrás *de cada
   tanda*»** (itálica rosa en «de cada tanda») · línea de apoyo centrada: **«Una receta de casa, un
   abuelo con mucho humor y helado hecho sin prisa en Santo Domingo.»**
3. **Imagen circular grande**, centrada. Foto exacta sin confirmar — **P-06**.
4. El resto de la sección no se capturó. El texto de la historia ya existe en
   `src/data/negocio.json → historia.texto` (tres párrafos, buen material) — **P-07**: confirmar si
   la Versión final lo usa tal cual.

### 6.4 CONTACTO

1. Barra superior + header + festón.
2. **Banda de encabezado**: breadcrumb «Inicio / Contacto» · H1 **«Escríbenos y *lo
   coordinamos*»** (itálica rosa) · línea de apoyo: **«Trabajamos por encargo. Nos dices qué
   quieres y para cuándo, y lo dejamos listo.»**
3. **Tarjeta de WhatsApp**: ícono, número grande **«829-598-0857»**, texto **«Es la vía más
   rápida. Te respondemos ahí mismo.»**
4. Resto no capturado — presumiblemente horario y ubicación con el mismo patrón de tarjetas.
   Los datos ya existen en `negocio.json` (`horario`, `ubicacion`, `zonaEntrega`, `instagram`) —
   **P-08**.

---

## 7. Mapeo de fotos — qué archivo va en qué lugar

Carpeta base: `docs/design/referencia-ig/`

| Ubicación | Archivo | Estado | Trabajo pendiente antes de usar |
|---|---|---|---|
| Logo del header y favicon | `logo-badge-hd.png` | **Confirmado** | Ninguno. Ya está copiado en `public/img/marca/` |
| Logo sobre fondo no crema | `logo-badge-transparente.png` | Alternativo | — |
| Hero — foto de producto | `producto-cups-dulce-leche-1.png` | **Candidata principal** | Es la más limpia de las dos: varios vasitos con la etiqueta circular bien visible. **No tiene texto de IG encima**. Recortar en arco superior |
| Hero — foto de producto (alt) | `producto-cups-dulce-leche-2.png` | Candidata secundaria | **Tiene el texto «New» de un sticker de historia arriba.** Inutilizable sin retoque. Primer plano más cerrado, el logo se lee mejor |
| Hero — versiones ya recortadas | `producto-cups-1-limpia.png`, `producto-cups-2-limpia.png` | A evaluar | Son recortes sin el borde de la captura; puede que sean las que realmente usa el canvas. **Verificar (P-13)** |
| Hero — Polaroid del Abuelo | `abuelo-foto-real.png` | **Confirmado** | Lleva el **botón de play de Instagram en la esquina superior derecha**: hay que borrarlo. El marco Polaroid reemplaza al recorte de 06d |
| Nosotros — círculo grande | `abuelo-nosotros-recorte.png` | **Candidata principal** | Encuadre vertical del Abuelo sosteniendo un vasito rosado; centra bien en círculo. Quitar el play de IG |
| Nosotros — círculo grande (alt) | `abuelo-con-producto.png` | Candidata secundaria | Mismo contenido, encuadre más abierto |
| Inicio — círculo del final | — | **Sin identificar (P-05)** | Candidatas por descarte: `producto-textura-limpia.png` o `abuelo-con-producto.png` |
| Sabor «Dulce de leche» | `producto-cups-dulce-leche-1.png` / `producto-paleta-caramelo.png` | Disponible | Recorte 4:3 |
| Sabor «Coco criollo» | `producto-paleta-coco.png` | Disponible | Es una paleta, no un vasito: romper la consistencia de formato del catálogo. Evaluar |
| Sabor «Fresa del campo» | `abuelo-nosotros-recorte.png` (vasito rosado) | Disponible con reserva | Aparece una mano y una camiseta: como foto de catálogo compite. Recortar al vasito |
| Sabores Chinola, Mango, Chocolate, Zapote, Morir soñando, Habichuela con dulce, Lechosa con lima | **NO EXISTE** | **Bloqueante** | 7 fotos por conseguir. Ver §0.3 y §5.6 |
| Presentaciones / apoyo | `pres-vasito.png`, `pres-paleta.png`, `pres-tanda.png`, `producto-textura(-limpia).png` | Disponibles | Material de relleno si hace falta una banda de textura |
| Historias destacadas IG | `historias-destacadas.png` | No usado | — |

**Nota para quien implemente:** las imágenes hay que moverlas a `public/img/` en el formato final
(WebP, con variantes de ancho). Los PNG de `referencia-ig/` son material fuente, no assets de
producción.

---

## 8. El botón «Pedir este sabor» — especificación

**Decisión ya tomada por el usuario el 2026-10-14, no se vuelve a discutir:** el flujo de carrito
del SRS (RF-05: panel lateral, modal de detalle, cantidades, total, persistencia en
`localStorage`) **se sustituye** por pedido directo de un sabor a la vez.

### 8.1 Comportamiento

- Un botón por tarjeta de sabor. Al pulsarlo, abre `https://wa.me/<whatsapp>?text=<mensaje>` en
  una pestaña nueva, con el mensaje ya redactado.
- `<whatsapp>` sale de `negocio.json.whatsapp` → `18295980857`.
- El mensaje va codificado con `encodeURIComponent`.
- No guarda estado. No hay carrito. No hay confirmación previa.
- Si el sabor no está disponible (`disponible: false`), el botón cambia a estado no accionable y el
  texto a «Avísame cuando vuelva» (propuesta mía — ver P-14).

### 8.2 Qué debe llevar el mensaje — mi recomendación

Tres datos y nada más. El mensaje tiene que caber en una pantalla de WhatsApp y ser editable por
el cliente antes de enviarlo.

```
Hola, quiero pedir helado de La Receta del Abuelo.

Sabor: Chinola
Presentación: Vasito 8 oz — RD$90
Cantidad: 1

¿Para cuándo lo tendrían listo?
```

**Por qué así:**

- **Sabor y presentación/precio** son obligatorios: sin ellos el negocio tiene que preguntar y se
  pierde la ventaja de la automatización.
- **Cantidad: 1 por defecto, escrita en el mensaje.** No se pone un selector de cantidad en la
  tarjeta (volvería a meter estado y complejidad); se pone el número en el texto para que el
  cliente lo cambie en WhatsApp si quiere más. Es un selector de cantidad gratis.
- **La última línea abre conversación.** El negocio es por encargo; la pregunta por la fecha es la
  siguiente que iba a venir de todas formas.
- **No se incluye** nombre del cliente, modalidad ni nota libre: WhatsApp ya trae el nombre y el
  resto se habla en el chat.

**Pendiente (P-15):** si se mantienen las tres presentaciones de `helados.json` (vaso pequeño,
vaso grande, litro), hace falta decidir si el mensaje lleva la pequeña por defecto o si la tarjeta
ofrece elegir.

**Decisión (2026-10-15): precio único.** `helados.json` pasa de `presentaciones: [...]` a un solo
campo `precio` por sabor. No hay selector de presentación en la tarjeta ni en el mensaje.

### 8.3 Botón «Pedir» del header y flotante

- El del header arma un mensaje genérico sin sabor: «Hola, quiero hacer un pedido de helado.»
- El SRS tiene además un botón flotante de WhatsApp (Módulo 08). **No se vio en la Versión final.**
  Pendiente — P-16. Mi opinión: con el botón «Pedir» siempre visible en el header, el flotante
  sobra y en móvil tapa contenido.

---

## 9. Impacto en los documentos y datos existentes

Esto no es trabajo de Diseño, pero hay que dejarlo escrito para que el resto no construya sobre
suposiciones viejas.

### 9.1 SRS (`docs/04-srs.md`)

| Módulo | Qué cambia |
|---|---|
| **04 — Vitrina virtual** | La tarjeta usa foto real y botón directo. Se elimina el modal de detalle (salvo que se resuelva P-04b a favor de construirlo) |
| **05 — Panel de pedido** | **Se elimina completo.** RF-05.1 a RF-05.9 quedan sustituidos por §8 de este documento |
| **08 — Botón flotante** | A revisar (P-16) |
| **Nuevo** | Falta especificar el acordeón «¿Cuál es el tuyo?» del Inicio y la sección «La carta» del Menú |

### 9.2 Datos (`src/data/helados.json`)

Discrepancias concretas entre la Versión final y el JSON actual:

1. **Destacados.** La lista «los favoritos de la casa» del Inicio muestra Chinola, Fresa del campo,
   Coco criollo, Dulce de leche y Morir soñando. En el JSON, `destacado: true` está en coco,
   chinola, mango y morir-sonando. **Sobra mango, faltan fresa y dulce-de-leche.** Hay que
   reajustar el campo.
2. **«La más pedida».** No existe campo para eso. Hoy la frase está **dentro del texto de la
   descripción de Chinola** («…ácida y dulce a la vez. La más pedida.»), lo cual es frágil: el
   pill no puede depender de parsear una descripción. Hace falta una etiqueta explícita.
3. **Nombres de presentación.** El canvas dice «vasito de 8 oz»; el JSON dice «Vaso pequeño». Hay
   que unificar el vocabulario de cara al cliente.
4. **Zapote** tiene `disponible: false`, pero el chip dice «Todos · 10» y no se observó ningún
   estado «agotado» en la Versión final. **O el conteo está mal, o el sabor volvió, o falta
   diseñar el estado agotado.** (P-17 — y recordar que el estado agotado ya estaba roto en 06d.)
5. **Descripciones reescritas.** La Versión final muestra «Morir soñando — Leche, jugo de naranja y
   mucho frío. El clásico de la casa.» El JSON dice «El clásico dominicano en helado: leche, jugo
   de naranja y mucho frío.» Son reescrituras, y las del canvas son mejores (más cortas, mejor
   ritmo). **Recomiendo adoptar los textos del canvas** y capturarlos todos de una pasada.
6. **Imágenes.** El JSON apunta a `/img/helados/*.svg` — placeholders vectoriales. La Versión final
   exige foto. Hay que cambiar las rutas cuando existan las fotos (§7).

---

## 10. Preguntas abiertas — pendientes de confirmar

Ordenadas por lo que bloquea más.

### Bloqueantes — RESUELTAS el 2026-10-15

| # | Pregunta | Decisión |
|---|---|---|
| **P-18** | Las 7 fotos de sabor que faltan | **El usuario las va a conseguir.** Mientras llegan, se construye con un placeholder simple (no el fallback definitivo de §5.6) — queda pendiente de trabajo real, no de decisión |
| **P-15** | ¿Precio único o tres presentaciones? | **Precio único** por vasito. `helados.json` pasa de `presentaciones: [...]` a un solo campo `precio`. El mensaje de WhatsApp lleva un solo precio, sin selector |
| **P-04** | ¿Tarjetas y «La carta» son contenido duplicado? | **No, se quedan ambas**: las tarjetas son el destacado/carrusel, «La carta» es el listado completo por categoría |
| **P-04b** | «Toca un sabor para verlo de cerca» promete un detalle que no existe | **Se cambia el texto** (no se construye modal). Nuevo subtítulo: «Diez sabores, por categoría» (o similar — pendiente de redacción final en Frontend) |
| **P-09** | Itálica de los titulares | **B. Fraunces Italic real.** Se carga como segunda fuente solo para la palabra de acento; Young Serif se queda sin itálica sintética |

### Precisión del sistema

| # | Pregunta | Cómo se resuelve |
|---|---|---|
| **P-19** | Verificar con cuentagotas los 11 hex de §2.1 | Abrir el artifact y medir |
| **P-20** | Confirmar el nombre real de la sans de apoyo | Abrir el artifact en el editor y hacer click en un texto de nav |
| **P-21** | Confirmar hex de `--rosa-palido` y `--arena` (los dos de menor confianza) | Igual que P-19 |
| **P-22** | Medir la escala tipográfica y el radio del arco de las fotos | Igual |

### Contenido e interacción

| # | Pregunta |
|---|---|
| **P-01** | «¿Cuál es el tuyo?»: ¿la expansión es por scroll, hover o click? |
| **P-02** | Texto exacto del segundo CTA del hero (¿«Pedir por WhatsApp»?) |
| **P-03** | ¿La banda de sabor destacado del Inicio repite a propósito un sabor que ya salió en la lista de arriba? |
| **P-05** | ¿Qué foto va en el círculo grande del final del Inicio? |
| **P-06** | ¿Qué foto va en el círculo de Nosotros? (`abuelo-nosotros-recorte.png` es mi apuesta) |
| **P-07** | ¿Nosotros usa el texto de `negocio.json → historia.texto` tal cual? |
| **P-08** | ¿Qué más trae Contacto debajo de la tarjeta de WhatsApp (horario, ubicación, mapa, Instagram)? |
| **P-10** | ¿Cómo se marca el ítem activo del nav? |
| **P-11** | ¿Cómo se comporta el nav en móvil? (no se observó la vista móvil) |
| **P-12** | ¿Hay footer? ¿Qué lleva? |
| **P-13** | ¿El hero usa `producto-cups-dulce-leche-1/2.png` o las versiones `-limpia`? |
| **P-14** | ¿Se diseña estado «agotado» en la tarjeta? ¿Con qué texto de botón? |
| **P-16** | ¿Se mantiene el botón flotante de WhatsApp del Módulo 08 del SRS? |
| **P-17** | Zapote: ¿sigue agotado? El chip cuenta 10 sabores |

---

## 11. Checklist antes de dar cualquier pantalla por terminada

1. ¿El **festón rosa** está visible en esta pantalla? (y como máximo dos veces)
2. ¿Hay al menos una **foto real** de producto o del Abuelo? Esta marca no funciona sin cara.
3. ¿Aparece el **titular con la palabra en itálica rosa**? Es la mitad de la firma.
4. ¿El **rosa está contenido** (≤4 apariciones)? Si inunda, deja de ser acento.
5. ¿Todo texto cumple **AA**? Cuidado con rosa sobre rosa pálido (§2.3).
6. ¿Todos los botones, chips y enlaces tienen **44×44px** reales de área táctil?
7. ¿No queda ningún **hueco grande sin contenido realista**? Nada de lorem ni bloques vacíos.
8. ¿Las tarjetas de una misma fila **terminan a la misma altura**?
9. ¿La pantalla podría ser de **cualquier heladería genérica**? Si la respuesta es sí, falta firma.
10. ¿Se corrió `/impeccable audit`?

---

## 12. Registro

- **2026-10-14** — Creado. Documenta la página «★ Versión final — La Receta del Abuelo» del
  artifact `6e15ab7e-0549-4b59-9f06-0626ea3d3c36`. Reemplaza a 06, 06b, 06c y 06d. Incorpora la
  decisión del usuario de sustituir el flujo de carrito (RF-05) por pedido directo por sabor.
  Pendiente: cerrar las 22 preguntas de §10, empezando por las cinco bloqueantes.
- **2026-10-15** — Limpieza de `docs/`: se borran 06/06b/06c/06d, los prototipos HTML y el export
  viejo del canvas; este documento se renombra de `06e-version-final.md` a `06-diseno.md` como
  única fuente de verdad. Se cierran las 5 preguntas bloqueantes de §10 (P-18, P-15, P-04, P-04b,
  P-09) — ver la tabla actualizada. Pendiente de ejecución (no de decisión): conseguir las 7 fotos,
  colapsar `presentaciones` a `precio` en `helados.json`, cargar Fraunces Italic, y F-01 (ver
  `07-estructura-src.md` §2.1) queda autorizado: se usa `react-router-dom`.
