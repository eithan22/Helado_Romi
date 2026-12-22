# 06 — Diseño (fuente de verdad)

**Proyecto:** La Receta del Abuelo — Helados artesanales, Santo Domingo
**Fecha de esta versión:** 2026-12-20
**Versión del documento:** 4.0.0 (resincronización con el canvas después de la edición del cliente)

---

## 0. Fuente de verdad

> **Esta es la ★ Versión final aprobada por el cliente** en el canvas de diseño
> (artifact «La Receta del Abuelo — Vistas», página **«★ Versión final — La Receta del Abuelo»**),
> extraída el **2026-12-20** a cuatro archivos HTML con su CSS y su bloque de datos completos:
> `FinalInicio`, `FinalMenu`, `FinalNosotros`, `FinalContacto`.
>
> Todo lo que hay abajo está **leído del CSS, del HTML y del `<script>` de datos reales**, no
> estimado a ojo. Donde digo un hex, un `clamp()` o un `px`, está literal en el archivo. Donde
> propongo algo que no existe todavía, lo marco **(propuesta)**.
>
> Cuando este documento y cualquier otro (`01`, `03`, `04-srs`, `05-roadmap`, `07-*`) se
> contradigan, **gana este**. Lo que queda desalineado está listado en §9.

### 0.1 Concepto en una línea

**Una heladería de barrio de las de antes:** toldo a rayas sobre la cabecera, vitrinas en forma
de arco, bordes festoneados entre secciones y la paleta "Fresa" que eligió el cliente. Cálido,
familiar, sin estridencias; la fruta y la foto mandan, el tipo acompaña.

### 0.2 Qué cambió respecto a la v3.0.0 (2026-12-15)

El cliente editó el canvas directamente. **La dirección visual no cambió** (ni un token de color,
ni una tipografía, ni un radio, ni una curva de animación). **Lo que cambió es el negocio y el
flujo**: el catálogo, el modelo de pedido y la estructura de tres de las cuatro vistas.

| # | Qué cambió | Dónde |
|---|---|---|
| 1 | **El catálogo pasa de 10 a 11 sabores**, con nombres nuevos y reparto 4/4/3 | §6.2.4 |
| 2 | **Los precios desaparecen de toda vista pública.** `PRECIOS = {}` en el código | §6.2.6, P-26 |
| 3 | **Vuelve el pedido con carrito**: botón «Agregar al pedido», stepper ±, barra flotante, sección «Tu pedido», `localStorage` y mensaje de WhatsApp armado | §5.6, §5.7, §6.2.5, §8 |
| 4 | **Ya no existe el estado «Agotado»** en los datos | §5.5, §9.3 |
| 5 | **«La carta» (hoja de papel con filas) desaparece**, la sustituyen tres secciones por categoría con foto grande | §6.2.3 |
| 6 | **Los chips de filtro desaparecen** | §9.2 (RF-16) |
| 7 | **«Tres formas de llevártelo» → «Escoge cómo lo quieres»**, sin precios | §6.2.4bis |
| 8 | **«Arma tu tanda» desaparece** del Menú (CSS muerto, HTML eliminado) | Apéndice A |
| 9 | **Contacto ya no tiene formulario de 5 campos**; es una tarjeta que remite al Menú + lista de vías | §6.4 |
| 10 | **Nosotros se reestructura**: cabecera partida con foto, historia a una columna centrada, sección nueva «Lo que no cambia», misión/visión sin tarjetas | §6.3 |
| 11 | **El pie cambia**: se va el horario, entran cuatro datos de pedido, y se corrige el handle de Instagram a `@larecetadelabuelo.rd` | §5.10 |
| 12 | **`.pcab` (banda de encabezado rosa) desaparece**: las tres vistas interiores usan ahora una **cabecera partida `.split`** con foto | §5.3 |
| 13 | **El botón «Pedir» del header apunta a `/menu#tu-pedido`**, ya no a `/contacto`. Todo el sitio embudea al Menú | §8.1 |
| 14 | **El arco solo sobrevive en 3 sitios**; el hero de Inicio, Menú y Nosotros pasó a rectángulo 14/9 con radio 22px | §4.3 |
| 15 | ~~La polaroid ya no se superpone a la foto: cuelga debajo~~ — revertido: el artifact la mantiene superpuesta a la esquina del arco | §4.4 |
| 16 | La banda de llamada final queda **solo en Inicio y Nosotros** (el Menú la pierde) | §5.9 |

### 0.3 Qué se verificó **idéntico** (no hace falta releerlo)

Comparado línea a línea contra la v3.0.0 y confirmado sin cambios en los cuatro archivos:

- **Los 11 tokens del `:root`** (§2.1) — byte a byte iguales en las 4 páginas, incluidos los
  comentarios del CSS.
- **Las tres familias tipográficas** y la etiqueta `<link>` de Google Fonts (§3).
- **La regla base de `h1/h2/h3`**, `em.it`, `body`, `.cont`, `:focus-visible` (§3, §4.5).
- **El toldo** (§4.1) y **el festón** (§4.2), con las mismas máscaras CSS.
- **`.btn`, `.btn--leche`, `.enlace`** (§5.8) — mismos valores.
- **La cabecera y el nav** (§5.2), incluido el comportamiento móvil ≤900px y ≤480px.
- **La rejilla y los estilos del pie** (§5.10) — solo cambió su contenido, no su CSS.
- **Todo el bloque de animaciones**: `f-entra`, `f-revela`, `f-foto`, `f-polaroid`, `f-cinta`,
  los delays `.a1`–`.a4`, el `.rv` con `animation-timeline: view()` y la envoltura en
  `prefers-reduced-motion: no-preference` (§4.5).
- **El selector interactivo de favoritos del Inicio** (§6.1.3): mismo CSS, mismo autoplay de
  4,5 s, misma técnica `grid-template-rows: 0fr → 1fr`. Solo cambiaron los datos.
- **La cinta de sabores** (§6.1.2): mismo CSS; solo cambiaron los nombres y ahora son 11.
- **Los tres pasos numerados** (§5.11): mismo círculo de 58px y mismo número en itálica.

### 0.4 Fiabilidad de los datos de este documento

| Aspecto | Fiabilidad |
|---|---|
| Colores, tipografías, radios, sombras, transiciones, breakpoints | **Exacto** — leído del `:root` y de las reglas CSS |
| Estructura de secciones y textos literales | **Exacto** — leído del HTML de los cuatro tableros |
| Catálogo (11 sabores, categorías, etiquetas, descripciones) | **Exacto** — leído del array `SABORES` de `FinalMenu` |
| Lógica del carrito y del mensaje de WhatsApp | **Exacto** — leído del `<script type="text/x-dc">` de `FinalMenu` |
| Ratios de contraste de §2.3 | **Calculados** sobre los hex reales (fórmula WCAG 2.1) |
| Fotografías | Referenciadas como blobs del canvas; hay que mapearlas a archivos reales (§7) |
| **Página «★ Versión final — en celular»** | **No inspeccionada.** Ver P-30 |

---

## 1. La dirección en una línea

Fondo **leche** casi blanco con tinte cálido, titulares en **Young Serif** color **vino**, una
palabra de acento en **Instrument Serif itálica** color **fresa**, cuerpo en **Figtree**, y el
**festón** (borde de semicírculos) como elemento firma que cose una sección con la siguiente.
Nada de tarjeta blanca flotando sobre gris, nada de Inter, nada de negro puro.

---

## 2. Color

### 2.1 Tokens (los once reales) — **sin cambios en esta versión**

Copiar tal cual a `src/styles/variables.css`.

| Token | Hex / valor | Rol real en el diseño |
|---|---|---|
| `--leche` | `#FFF9F4` | Fondo base de todo el sitio; fondo de la barra de navegación; relleno de `.btn--leche`; fondo de los números de paso, del stepper de cantidad y de la caja del pedido |
| `--rosa` | `#FBE7E9` | Fondo alterno suave: cabeceras partidas de las 3 vistas interiores, «Como en la casa», misión/visión, «Escoge cómo lo quieres»; aro del logo; fondo de hover del stepper |
| `--rosa-2` | `#F4D2D8` | Bordes y detalles rosados: separadores de las filas de sabor, borde de los campos del pedido, fondo de respaldo del marco de foto, texto secundario de la barra flotante sobre vino |
| `--crema` | `#F8EEE2` | Fondo cálido de sección: categoría alterna del Menú, «Tu pedido», «Lo que no cambia», «Tu pedido en tres pasos» |
| `--fresa` | `#B3304C` | **Acento.** Botones sólidos, palabra itálica de acento, subrayado del nav activo, anillo de foco, rayas del toldo, borde del stepper, banda de llamada |
| `--fresa-osc` | `#8C2139` | Estado hover del botón sólido y del texto sobre fondo claro |
| `--vino` | `#3E1A24` | Color de texto por defecto, titulares, fondo de la barra de aviso, del pie, de la cinta de sabores y de la barra flotante del pedido |
| `--gris` | `#6B5157` | Texto secundario: párrafos de apoyo, descripciones, leyendas, breadcrumb |
| `--blanco` | `#FFFFFF` | Texto sobre fresa y sobre vino; superficie de la tarjeta de Contacto; marco de la polaroid; fondo del sello circular |
| `--linea` | `rgba(62,26,36,.13)` | Separadores de 1px de las listas de Inicio (favoritos, «Como en la casa») |
| `--ancho` | `1200px` | Ancho máximo del contenedor `.cont` |

**Variación entre páginas: ninguna.** Los cuatro archivos tienen el `:root` byte a byte idéntico.
Lo único que cambia entre páginas es qué bloques de componente se incluyen.

### 2.2 Reglas de uso

1. **El fondo por defecto es `--leche`.** El ritmo se hace alternando
   `--leche` → `--rosa` → `--leche` → `--crema`, nunca con gris.
2. **`--fresa` es acento, no fondo de lectura.** Superficies pequeñas (botones, una palabra,
   un borde) y **una sola banda grande por página**: la llamada final.
3. **Los textos nunca van en negro.** Primario `--vino`, secundario `--gris`.
4. **`--vino` como fondo** solo en cuatro sitios: barra de aviso, cinta de sabores, pie y la
   **barra flotante del pedido** (nueva). Siempre a todo el ancho salvo la barra flotante, que
   es una píldora centrada.
5. **`--rosa-2` no se usa como relleno**, solo como borde, separador y texto sobre vino.
6. **Nunca se mezcla `--rosa` con `--crema` en secciones contiguas** sin un festón en medio.

### 2.3 Contraste (WCAG 2.1 AA)

Los tokens de color **no cambiaron**, así que la tabla de la v3.0.0 sigue vigente tal cual y no
se recalcula aquí. Se reproducen solo las combinaciones que se siguen usando, más **las tres
nuevas** que introdujo el carrito y que no existían:

| Combinación | Ratio | Veredicto |
|---|---|---|
| `--vino` sobre `--leche` / `--rosa` / `--crema` | 14,6 / 12,8 / 13,3 : 1 | AAA |
| `--gris` sobre `--leche` / `--rosa` / `--crema` | 6,8 / 6,0 / 6,2 : 1 | AA–AAA |
| `--fresa` sobre `--leche` / `--rosa` / `--crema` | 5,8 / 5,1 / 5,3 : 1 | AA |
| `--blanco` sobre `--fresa` | 6,1 : 1 | AA. Texto de botón |
| `#E9CFD5` sobre `--vino` (pie) | 10,4 : 1 | AAA |
| `#F6DCE1` sobre `--vino` (aviso) | 11,8 : 1 | AAA |
| `rgba(233,207,213,.75)` sobre `--vino` (legal del pie, 14px) | 6,5 : 1 | AA |
| `rgba(255,255,255,.88)` sobre `--fresa` (párrafo de la llamada, 18px) | 5,1 : 1 | AA |
| `#FFD9DF` sobre `--fresa` (itálica de la llamada, ≥32px) | 4,7 : 1 | AA |
| **`--rosa-2` sobre `--vino`** (texto de la barra flotante, 14px) | **10,9 : 1** | **AAA. Nuevo** |
| **`--leche` sobre `--vino`** (conteo de la barra flotante, 16px/700) | **14,6 : 1** | **AAA. Nuevo** |
| **Borde `--fresa` 1.5px del stepper sobre `--leche`** | **5,8 : 1** | **Pasa el 3:1 de 1.4.11. Nuevo** |

**Lo que sigue sin pasar:** el borde `--rosa-2` de los campos del formulario de pedido, 1,3:1
(§11.2). Es el mismo defecto de la v3.0.0, solo que ahora vive en el Menú en vez de en Contacto.

### 2.4 Colores literales fuera del set de tokens

| Hex literal | Dónde | Token propuesto | Estado |
|---|---|---|---|
| `#F6DCE1` | Texto de la barra de aviso sobre vino | `--rosa-aviso` | Vigente, 4 vistas |
| `#E9CFD5` | Texto del pie sobre vino | `--rosa-pie` | Vigente, 4 vistas |
| `#FFD9DF` | Itálica dentro de la banda de llamada | `--rosa-sobre-fresa` | Vigente (Inicio, Nosotros) |
| `#FFB9C6` | Itálica dentro de «Arma tu tanda» | — | **Código muerto** (Apéndice A) |
| `#FFF3F5` | Hover de fila de la carta | — | **Desaparecido** |
| `#9C8489` | `::placeholder` | — | **Desaparecido** |
| `#8D757B` | `::placeholder` del formulario de Contacto | `--gris-placeholder` | **Código muerto** (Apéndice A) |
| `rgba(62,26,36,.16)` | Separador de fila en la categoría alterna (Menú) | `--linea-crema` | Nuevo |
| `rgba(62,26,36,.2)` | Filetes verticales de `.fmts`, `.valores`, `.mv` | `--linea-filete` | Nuevo |
| `rgba(62,26,36,.28)` | Puntos de `.fila__puntos` en categoría alterna | — | **Código muerto** |
| `rgba(179,48,76,.45)` | Conector punteado entre los 3 pasos de Contacto | `--fresa-conector` | Nuevo |
| `rgba(179,48,76,.3)` | Halo del punto de la cinta de sabores | — | Vigente |

**Recomendación (sigue en pie, P-24):** tokenizar los que estén vivos al pasar a
`variables.css`; si no, se repiten sueltos por los CSS Modules y RNF-47 lo prohíbe.

### 2.5 Fondos por sabor (selector de favoritos del Inicio) — **cambiaron los cinco**

El selector «¿Cuál es el tuyo?» cambia el `background-color` de toda la sección según el sabor
activo, con `background-color .8s ease`. Estos pasteles **son dato, no token**: viven junto al
sabor, igual que su foto.

| # | Sabor | Fondo de sección |
|---|---|---|
| 1 | Coco con leche y pasas | `#F4EFE7` |
| 2 | Chinola con crema | `#FBF3D9` |
| 3 | Fresa crema | `#FCE4E8` |
| 4 | Mango chinola con leche | `#FCEAD9` |
| 5 | Morisoñando | `#FCEAD9` |

Los cinco son más claros que el más oscuro del set anterior (`#F6E6D3`), así que `--vino`
(≈13:1) y `--gris` (≥6:1) encima siguen pasando AA sin recalcular uno por uno.

**Defecto de dato:** los sabores 4 y 5 tienen **el mismo fondo** (`#FCEAD9`). Al pasar de «Mango
chinola con leche» a «Morisoñando» la sección no cambia de color y el efecto se pierde. Es un
dato, no un bug de CSS: basta darle a Morisoñando un pastel propio (P-27).

---

## 3. Tipografía — **sin cambios de familia ni de técnica**

Carga única, idéntica en las cuatro páginas:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Instrument+Serif:ital@1&family=Young+Serif&display=swap" rel="stylesheet">
```

### 3.1 Display — Young Serif

```css
--display: "Young Serif", Georgia, "Times New Roman", serif;
```

**Concepto en una línea:** una serif de remates gruesos y poco contraste, que se lee como rótulo
pintado a mano más que como libro.

Usada en: `h1`, `h2`, `h3`, nombre de marca, nombres de sabor, nombres de la cinta, el dato
grande de las vías de contacto, los nombres del pedido y la leyenda del sello de Contacto.

**Restricción dura (RES-09):** existe **solo en peso 400 y sin itálica**. La jerarquía se hace
con **tamaño y color**, nunca con `font-weight`. Todos los `h1/h2/h3` llevan `font-weight: 400`
explícito.

```css
h1,h2,h3{ margin:0; font-family:var(--display); font-weight:400; line-height:1.08;
          color:var(--vino); text-wrap:balance; letter-spacing:-.01em; }
h3{ line-height:1.2; }
```

### 3.2 Texto / UI — Figtree

```css
--texto: Figtree, "Segoe UI", Helvetica, Arial, sans-serif;
```

| Peso | Dónde |
|---|---|
| 400 | Cuerpo, descripciones, campos de formulario |
| 500 | Enlaces del nav |
| 600 | Botones, etiquetas de formulario, `<b>` del aviso y del pie, enlaces con flecha, «Agregar al pedido», etiqueta pequeña de las vías de contacto |
| 700 | Títulos de columna del pie (14px mayúsculas) y el número del stepper |

Base del documento: `font-size: 17px; line-height: 1.6; -webkit-font-smoothing: antialiased`.

### 3.3 Itálica de acento — Instrument Serif Italic

```css
--italica: "Instrument Serif", Georgia, serif;

em.it{ font-family:var(--italica); font-style:italic; font-weight:400;
       color:var(--fresa); letter-spacing:0; font-size:1.08em; }
```

**Concepto en una línea:** una itálica de verdad, un pelín más grande que lo que la rodea, que
hace que la palabra parezca escrita a mano dentro del rótulo.

Dos usos:

1. **Una palabra o frase dentro de un titular**, en `--fresa`: «la *receta* del Abuelo»,
   «como en la casa», «a tus manos», «este fin de semana», «de la casa», «lo quieres»,
   «pedido», «de cada tanda», «receta de la casa», «no cambia», «visión», «lo coordinamos»,
   «ve al menú», «de encontrarnos», «tres pasos», «pedidos» (leyenda del sello). Sobre fondo
   fresa cambia a `#FFD9DF`.
2. **Como voz propia de elementos pequeños**, siempre en `--fresa`: números romanos de «Como en
   la casa» (34px), números de paso (28px), epígrafe «los favoritos de la casa» (22px), pie de
   foto de la polaroid (19–20px), **etiqueta de sabor** `.fila__etq` (19px), **«En tu pedido»**
   `.fila__ok` (19px), **el número de catálogo bajo la foto** `.cat__ley em.it` (18px), los
   números 01/02/03 de «Lo que no cambia» (64px), y los títulos Misión/Visión (34–44px).

**Regla:** `em.it` nunca es un enlace ni un botón; es decoración tipográfica dentro de texto.

### 3.4 Escala real (medida del CSS, no derivada)

| Rol | Familia | Tamaño real | Cambio |
|---|---|---|---|
| `h1` base | Young Serif 400 | `clamp(42px, 6.2vw, 80px)` · `lh 1.08` | = |
| `h1` de vista interior (`.split h1`) | Young Serif 400 | `clamp(40px, 5.2vw, 68px)`; ≤900px `clamp(38px, 10vw, 52px)` | **Nuevo** |
| `h2` base | Young Serif 400 | `clamp(32px, 4.2vw, 52px)` | = |
| `h2` de categoría del Menú | Young Serif 400 | `clamp(36px, 4vw, 52px)` | **Nuevo** |
| `h2` de «Los favoritos» | Young Serif 400 | `clamp(36px, 4.4vw, 58px)` | = |
| `h2` de la tarjeta de Contacto | Young Serif 400 | `clamp(30px, 3.2vw, 40px)` | **Nuevo** |
| `h2` de «Otras formas» | Young Serif 400 | `clamp(28px, 3vw, 38px)` | **Nuevo** |
| `h3` base | Young Serif 400 | `clamp(22px, 2vw, 26px)` · `lh 1.2` | = |
| Nombre de sabor (fila del Menú) | Young Serif 400 | `clamp(22px, 2vw, 27px)` · `lh 1.2` | antes `clamp(23px,2.2vw,27px)` |
| Nombre de sabor (selector del Inicio) | Young Serif 400 | `clamp(24px, 2.6vw, 34px)` · `lh 1.15` | = |
| Nombre de línea del pedido | Young Serif 400 | `clamp(18px, 2vw, 21px)` | **Nuevo** |
| Nombres de la cinta de sabores | Young Serif 400 | `clamp(22px, 2.4vw, 30px)` | = |
| Nombre de marca (header) | Young Serif 400 | `21px` · `lh 1.05`; ≤480px `18px` | = |
| Dato grande de vía de contacto | Young Serif 400 | `23px` · `lh 1.25` | antes 24px |
| Leyenda del sello de Contacto | Young Serif 400 | `clamp(24px, 2.4vw, 32px)` · `lh 1.1` | **Nuevo** |
| Misión / Visión (cuerpo) | **Young Serif 400** | `clamp(20px, 1.8vw, 24px)` · `lh 1.45` | = |
| Título Misión / Visión | Instrument Serif it. | `clamp(34px, 3.2vw, 44px)` | antes `clamp(30px,3vw,40px)` |
| Número de «Lo que no cambia» | Instrument Serif it. | `64px` · `lh 1` | **Nuevo** |
| Cuerpo base | Figtree 400 | `17px` · `lh 1.6` | = |
| Primer párrafo de la historia | Figtree 400 | `clamp(20px, 1.9vw, 22px)` · `lh 1.6` · `--vino` | **Nuevo** |
| Resto de párrafos de la historia | Figtree 400 | `19px` · `lh 1.7` · `--gris` | antes 18px |
| Párrafo de apoyo de cabecera | Figtree 400 | `clamp(17px, 1.4vw, 19px)` · `--gris` | = |
| Subtítulo del hero | Figtree 400 | `clamp(18px, 1.5vw, 20px)` | = |
| Descripción de sabor (fila) | Figtree 400 | `16.5px` · `lh 1.55` · `max-width 500px` | antes 17px / 560px |
| Leyenda bajo la foto de categoría | Figtree 400 | `18px` · `--gris` | **Nuevo** |
| Botón | Figtree 600 | `16px` (nav: `15px`; `.btn--grande`: `17px`) | `--grande` nuevo |
| «Agregar al pedido» | Figtree 600 | `15px` | **Nuevo** |
| Número del stepper | Figtree 700 | hereda 17px, `min-width 28px` | **Nuevo** |
| Conteo de la barra flotante | Figtree 700 | `16px` sobre línea de `14px` | **Nuevo** |
| Enlace del nav | Figtree 500 | hereda 17px; ≤900px `15px` | = |
| Barra de aviso / breadcrumb / legal del pie / notas | Figtree 400 | `14px` | = |
| Etiqueta de campo del pedido | Figtree 600 | `14px` | = |
| Etiqueta pequeña de vía de contacto (`h3`) | Figtree 600 | `14px` · `--gris` | = |
| Títulos de columna del pie | Figtree 700 | `14px` mayúsculas, `letter-spacing .06em` | = |
| Línea secundaria de la marca | Figtree 400 | `13px` | = |

**Mínimo absoluto: 13px.** Nada por debajo.

---

## 4. Elemento firma y geometría de marca

### 4.1 El toldo a rayas (firma principal, las 4 vistas) — **sin cambios**

Cuelga del borde inferior de la cabecera pegajosa, de borde a borde. Rayas de 40px alternando
`--fresa` y `--leche`, con el borde inferior recortado en festón de 40px de paso. Todo con
`mask` CSS, cero imágenes.

```css
.toldo{
  height:34px;
  background:repeating-linear-gradient(90deg, var(--fresa) 0 40px, var(--leche) 40px 80px);
  mask: linear-gradient(#000 0 0) top/100% 14px no-repeat,
        radial-gradient(circle at 50% 0, #000 19.5px, transparent 20.5px) 0 14px/40px 20px repeat-x;
  filter: drop-shadow(0 2px 0 rgba(62,26,36,.08));
}
```

Siempre `aria-hidden="true"`.

### 4.2 El festón (une una sección con la siguiente) — **sin cambios de CSS**

```css
.feston{ height:22px; background:var(--c, var(--rosa));
  mask: radial-gradient(circle at 50% 100%, #000 21px, transparent 22px) 0 0/44px 22px repeat-x; }
.feston--abajo{
  mask: radial-gradient(circle at 50% 0,   #000 21px, transparent 22px) 0 0/44px 22px repeat-x; }
```

- El color se pasa con la custom property `--c` en el `style` del elemento.
- `.feston` **anuncia** la sección que viene: va fuera de ella, pintado con el color de la que
  sigue, con `margin-bottom:-1px`.
- `.feston--abajo` **cierra** la sección que acaba de terminar, con `margin-top:-1px`.
- Cuando el fondo de arriba no es `--leche`, el festón se envuelve en un `div` con ese fondo.
- Siempre `aria-hidden="true"`.

**Inventario real por vista** (cambió respecto a la v3.0.0):

| Vista | Festones | Dónde |
|---|---|---|
| Inicio | 3 | rosa antes de «Como en la casa» (envuelto en el fondo del sabor activo), rosa `--abajo` al cerrarla, fresa antes de la llamada (envuelto en leche) |
| Menú | 3 | rosa `--abajo` tras la cabecera, rosa antes de «Escoge cómo lo quieres», crema antes de «Tu pedido» |
| Nosotros | **4** | rosa `--abajo` tras la cabecera, crema antes de «Lo que no cambia», rosa antes de misión/visión (envuelto en crema), fresa antes de la llamada (envuelto en rosa) |
| Contacto | 2 | rosa `--abajo` tras la cabecera, crema antes de los tres pasos |

### 4.3 La foto en arco (vitrina) — **atención: se redujo su presencia**

```css
.arco{ border-radius: 999px 999px var(--r) var(--r); overflow:hidden; background:var(--rosa-2); }
```

*(En Inicio el relleno de respaldo es `var(--rosa)`; en las otras tres, `var(--rosa-2)`. Es la
única diferencia de CSS entre páginas en todo el sistema.)*

**El arco real ya solo aparece en tres sitios:**

| Sitio | Forma | Relación | Sombra |
|---|---|---|---|
| Inicio · «Como en la casa» (`.casa__foto`) | **Arco** (999px arriba, 18px abajo) | `4/5`, `max-width 460px` | `--sombra` heredada del contenedor |
| Menú · foto de Frutales y de Cremosos (`.cat__marco`) | **Arco** con base de 22px | `4/5`, `max-width 470px` | `0 40px 80px -46px rgba(62,26,36,.7)` |
| Menú · foto de Especiales (`#especiales .cat__marco`) | Rectángulo 22px | `11/6` | ídem |

**Los tres hero perdieron el arco.** `.hero__arco` (Inicio), `.mhero__arco` (Menú) y
`.nhero__arco` (Nosotros) llevan la clase `.arco` en el HTML pero la sobrescriben con
`aspect-ratio: 14/9; border-radius: 22px`. El resultado es un rectángulo apaisado de esquinas
suaves. **Contacto ya no tiene foto de cabecera** (§6.4.1).

> **Nota de diseño, no de documentación.** Esto debilita el elemento firma: de cinco apariciones
> del arco bajamos a tres, y las tres que quedan están por debajo del pliegue. La cabecera de
> cada vista —lo primero que se ve— ya no lleva ninguna forma propia de la marca salvo el toldo.
> No lo cambio por mi cuenta porque es una edición deliberada del cliente, pero lo dejo como
> **P-28** para que lo decida.

### 4.4 La polaroid del Abuelo Chío — **superpuesta a la esquina del arco**

Marco blanco con padding `10px 10px 0`, girado −5°, pie de foto en itálica «el Abuelo Chío»,
foto interior `4/5` con `object-position: 50% 12%`, sombra `0 22px 40px -18px rgba(62,26,36,.55)`.

Se superpone, ligeramente, a la esquina inferior izquierda del arco: el contenedor reserva
un hueco con `padding-bottom` para que la polaroid no se recorte, y la polaroid se ancla en
`left: 0; bottom: 0`, montándose apenas sobre el borde inferior de la foto (no hundida en ella).

| Vista | Ancho | Hueco reservado (`padding-bottom` del marco) | Pie de foto |
|---|---|---|---|
| Inicio (`.hero__fotos`) | `clamp(150px,16vw,196px)` | `200px` | 20px, color `--vino` |
| Nosotros (`.nhero__fotos`) | `clamp(140px,15vw,180px)` | `185px` | 19px, color heredado |

Sigue siendo el gesto humano de la marca: **la cara del Abuelo aparece en las dos vistas donde
se cuenta la historia**, nunca recortada en círculo, siempre como foto impresa.

### 4.5 El sello circular (nuevo, solo en Contacto)

```css
.chero__arco--sello{ display:flex; flex-direction:column; align-items:center;
  justify-content:center; gap:26px; background:none; box-shadow:none;
  border-radius:0; aspect-ratio:auto; }
.chero__arco--sello img.chero__logo{ width:68%; aspect-ratio:1; object-fit:cover;
  border-radius:50%; box-shadow:0 26px 46px -24px rgba(62,26,36,.6); }
```

El logo recortado en círculo al 68 % del ancho del bloque, con una sombra larga, y debajo la
leyenda «*pedidos* a domicilio» en Young Serif. Reemplaza a la foto de cabecera de Contacto.

**Ojo:** existe además una regla `.cat__sello` / `.chero__sello` en el CSS (un disco blanco de
92–104px girado 8°, superpuesto a la foto) que **no se usa en ningún HTML**. Ver Apéndice A.

### 4.6 Radios, sombras, espaciado y movimiento — **sin cambios de token**

| Token / valor | Qué es |
|---|---|
| `--r: 18px` | Radio base: tarjeta de Contacto, parte baja del arco |
| `999px` | Pill: botones, stepper de cantidad, barra flotante, avatares de red social |
| `22px` | Radio de los hero apaisados, de la base del marco de categoría y de la caja del pedido |
| `36px` | Radio del marco de la escena de favoritos |
| `12px` | Radio de los campos de formulario |
| `6px` | Radio del anillo de foco |
| `--sombra` | `0 1px 2px rgba(62,26,36,.06), 0 24px 48px -32px rgba(62,26,36,.45)` — dos capas: un contacto nítido de 1px y una sombra muy difusa. **Nunca sombra dura** |
| Sombra de foto grande | `0 40px 80px -46px rgba(62,26,36,.7)` |
| Sombra de la polaroid y del sello | `0 22px 40px -18px rgba(62,26,36,.55)` |
| Sombra del logo de Contacto | `0 26px 46px -24px rgba(62,26,36,.6)` |
| Sombra de la caja del pedido | `0 18px 44px rgba(62,26,36,.10)` |
| Sombra de la barra flotante | `0 14px 36px rgba(62,26,36,.35)` |
| Sombra de la escena de favoritos | fondo `0 30px 60px -40px`, marco `0 50px 90px -50px` |

**Contenedor y ritmo vertical**

```css
.cont{ width:100%; max-width:var(--ancho); margin-inline:auto; padding-inline:clamp(18px,4vw,40px); }
.sec { padding: clamp(72px,9vw,120px) 0; }
```

Ritmos específicos reales: hero `clamp(48px,6vw,84px)` / `clamp(72px,8vw,110px)`; cabecera del
Menú `clamp(40px,5vw,72px)` / `clamp(60px,7vw,100px)`; cabecera de Nosotros
`clamp(36px,4.5vw,64px)` / `clamp(48px,6vw,80px)`; cabecera de Contacto
`clamp(40px,5vw,72px)` / `clamp(64px,8vw,104px)`; sección de categoría
`clamp(64px,8vw,112px)`; sección de favoritos `clamp(80px,9vw,130px)`; historia
`clamp(56px,7vw,88px)`; banda de llamada `clamp(56px,7vw,88px)`; pie `72px` arriba.

**Breakpoints reales:** `900px` (el principal: casi todas las rejillas de 2 columnas pasan a 1,
el nav se reordena, la foto de categoría sube a `order: -1`), `820px` (llamada, `.fmts`,
`.valores`, `.mv`, y el conector punteado de los pasos solo existe **por encima** de 821px),
`760px` (solo «Arma tu tanda», hoy código muerto), `640px` (campos del pedido a 1 columna),
`560px` (pie a 1 columna, campos de Contacto a 1 columna), `480px` (marca compacta, barra
flotante compacta).

**Movimiento** — idéntico a la v3.0.0:

| Animación | Valor |
|---|---|
| Curva de entrada | `cubic-bezier(.2,.7,.2,1)`, `.8s` |
| Escalonado de entrada | `.a1`–`.a4` con delays `.05s / .15s / .27s / .39s` *(en Inicio solo existen `.a1`, `.a3`, `.a4`: el `.a2` se borró y el `h1` usa `.a1`)* |
| Foto del hero | `f-foto 1.1s` con delay `.2s` (sube 40px y escala de .96 a 1) |
| Polaroid | `f-polaroid 1.1s` con delay `.8s`, llega girando de −14° a 0° con rebote |
| Revelado al hacer scroll | `.rv` con `animation-timeline: view()` dentro de `@supports`; rango `entry 0% cover 25%`, escalonado por `:nth-child(2)` y `(3)` |
| Cinta de sabores | `f-cinta 38s linear infinite`, pausa en hover |
| Transiciones de UI | `.25s` color/fondo, `.2s` translate, `.4s` leyenda de categoría, `.5s` foto de categoría, `.7s`/`1.2s` escena de favoritos, `.45s` despliegue de descripción, `.8s` fondo de sección |
| Hover/active de botón | `translate: 0 -2px` / `0 1px` |

**Todas las animaciones están dentro de `@media (prefers-reduced-motion: no-preference)`.** El
`keyframe` `f-gira` sigue declarado en Inicio y sigue sin usarse: **no lo implementes.**

---

## 5. Componentes transversales

### 5.1 Barra superior de aviso — **texto nuevo**

Franja `--vino` a todo el ancho, texto `#F6DCE1` a 14px, centrada, `min-height: 38px`, dos
bloques que envuelven en móvil. Las partes en negrita en `--blanco` peso 600.

> **Pedidos por encargo** · agenda el tuyo con tiempo  ·  WhatsApp **829-598-0857**

*(Antes: «Solo por encargo · se prepara cuando nos escribes».)* **Presente en las 4 vistas,
siempre la primera del documento.**

### 5.2 Cabecera — **solo cambió el destino del botón**

`position: sticky; top: 0; z-index: 50`, fondo `--leche`, fila de `min-height: 86px`, y el toldo
(§4.1) colgando debajo. De izquierda a derecha:

1. **Marca**: logo circular de 54px con `box-shadow: 0 0 0 3px var(--rosa)` como aro, nombre
   «La Receta del Abuelo» en Young Serif 21px y la línea «Helados artesanales · Santo Domingo»
   en Figtree 13px `--gris`. Todo el bloque es un enlace a Inicio.
2. **Nav**: Inicio · Menú · Nosotros · Contacto. Figtree 500, `min-height: 44px`, padding 16px.
3. **Botón «Pedir»** con ícono de WhatsApp, pill, `min-height: 46px` → **`/menu#tu-pedido`**
   (antes `/contacto`).

**Estados del nav:**

| Estado | Qué pasa |
|---|---|
| Reposo | Texto `--vino`, sin subrayado |
| Hover | Subrayado de 2px `--fresa` que crece de izquierda a derecha (`scaleX(0→1)`, origen izquierda, `.3s`) |
| Activo | `aria-current="page"` + texto `--fresa` + el mismo subrayado ya desplegado |
| Foco | Anillo global `:focus-visible` |

**Móvil (≤900px):** la fila envuelve, el nav pasa a `order: 3` ocupando el ancho completo como
tira con scroll horizontal (`overflow-x: auto`, `scrollbar-width: none`, `white-space: nowrap`),
y la línea secundaria de la marca se oculta. **No hay menú hamburguesa.** A ≤480px el logo baja
a 42px y el nombre a 18px.

### 5.3 Cabecera partida `.split` (sustituye a la banda `.pcab`)

**`.pcab` ya no existe en ningún archivo.** Las tres vistas interiores usan ahora una cabecera
de dos columnas con fondo `--rosa`, que cierra con `.feston--abajo` rosa:

```css
.split h1{ font-size:clamp(40px,5.2vw,68px); }
@media (max-width:900px){ .split h1{ font-size:clamp(38px,10vw,52px); } }
```

| Vista | Clase | Rejilla | Columna derecha |
|---|---|---|---|
| Menú | `.mhero` | `1.05fr / .95fr`, gap `clamp(32px,5vw,72px)` | Foto 14/9 radio 22px, `max-width 480px` |
| Nosotros | `.nhero` | `1.05fr / .95fr`, gap `clamp(32px,6vw,88px)` | Foto 14/9 + polaroid debajo, `max-width 470px` |
| Contacto | `.chero` | `1.1fr / .9fr`, gap `clamp(32px,6vw,88px)` | Sello circular + leyenda (§4.5), `max-width 400px` |

La columna izquierda lleva siempre: **breadcrumb** `.migas` (`Inicio / [Vista]`, 14px `--gris`,
con «Inicio» en `--fresa` peso 600 como enlace real), **`h1`** con la palabra de acento en
itálica fresa, y **línea de apoyo** (`max-width: 520px`, `--gris`, `clamp(17px,1.4vw,19px)`).
Nosotros y Contacto añaden una acción debajo.

Entran escalonadas: `.a1` (migas), `.a2` (h1), `.a3` (apoyo y foto), `.a4` (acción).

Textos literales:

| Vista | h1 | Línea de apoyo | Acción |
|---|---|---|---|
| Menú | El menú *de la casa* | Diez sabores de la casa y uno de temporada en edición limitada, todos con receta de familia. Escoge el tuyo y coordinamos tu pedido por WhatsApp. | — |
| Nosotros | La familia detrás *de cada tanda* | Una receta de familia, un abuelo con mucho humor y helado artesanal con sabor dominicano, hecho en Santo Domingo. | `.enlace` «Ver el menú →» |
| Contacto | Escríbenos y *lo coordinamos* | ¿Tienes una duda o quieres hablar con nosotros? Escríbenos por WhatsApp y te respondemos. | `.btn--grande` «Escribir por WhatsApp» (→ `wa.me`) + `.enlace` «¿Quieres pedir? Ve al menú →» |

**La línea de apoyo del Menú dice «Diez sabores… y uno de temporada» = 11.** Es coherente con el
catálogo, pero es un conteo escrito a mano: si entra o sale un sabor, hay que tocar el texto.
En implementación debería calcularse (§9.3).

### 5.4 Chips de filtro — **ELIMINADOS**

No existen ni en CSS ni en HTML en ninguna de las cuatro vistas. El catálogo ya no se filtra: se
recorre, y cada categoría es su propia sección (§6.2.3). **No construyas `FiltroCategorias` ni
`ui/Chip`** (§9.2, RF-16).

### 5.5 Fila de sabor `.fila` (sustituye a la fila de «La carta»)

Es la unidad del catálogo. Ya **no es un enlace a Contacto**: es un `<li>` con foco propio que
controla qué foto se ve en su categoría, y que contiene el control de pedido.

```html
<li class="fila" onMouseEnter=… onFocus=… onClick=… tabindex="0">
  <div class="fila__linea">
    <h3 class="fila__nombre">Mango chinola con leche</h3>
    <span class="fila__etq">Favorito de muchos</span>   <!-- solo si etq ≠ "" -->
  </div>
  <p class="fila__desc">Mango y chinola con leche.</p>
  <div class="fila__acc">…</div>
</li>
```

```css
.fila{ padding:22px 0 24px; border-top:1px solid var(--rosa-2); }
.fila:last-child{ border-bottom:1px solid var(--rosa-2); }
.cat--alt .fila{ border-color:rgba(62,26,36,.16); }
.fila__nombre{ font-size:clamp(22px,2vw,27px); line-height:1.2; transition:color .25s; }
.fila.on .fila__nombre{ color:var(--fresa); }
.fila__desc{ margin-top:6px; max-width:500px; color:var(--gris); font-size:16.5px; line-height:1.55; }
.fila__etq{ font-family:var(--italica); font-style:italic; font-size:19px; color:var(--fresa); }
```

| Estado | Qué pasa |
|---|---|
| Reposo | Nombre en `--vino`, acción = botón «Agregar al pedido +» |
| Foco / hover / clic en la fila | La fila se marca `.fila.on`: el nombre pasa a `--fresa`, su foto se muestra en el marco de la categoría y su leyenda aparece bajo la foto |
| Con cantidad > 0 | El botón se reemplaza por el **stepper** (§5.6) + la etiqueta «En tu pedido» en itálica fresa |

**La fila por defecto de cada categoría es la primera** (`lista[0].id`), así que al cargar la
página cada categoría ya tiene foto y leyenda — no hay estado vacío.

**Desapareció el estado «Agotado».** `.fila--off` (nombre y precio en gris + `line-through`)
sigue declarado en el CSS pero **ningún sabor lo activa**: los 11 traen `"off": false`. Tampoco
existe ya el texto «Avísame cuando vuelva» (cerraba P-14; ver P-29).

**También desaparecieron del HTML, aunque el CSS los conserve:** `.fila__puntos` (la línea
punteada de carta de restaurante), `.fila__precio`, `.fila__pie`. Apéndice A.

### 5.6 Stepper de cantidad `.paso-cant` (nuevo)

```css
.paso-cant{ display:inline-flex; align-items:center; border:1.5px solid var(--fresa);
            border-radius:999px; background:var(--leche); }
.paso-cant button{ width:44px; height:44px; border:0; background:none; color:var(--fresa);
            font:600 22px/1 var(--texto); border-radius:999px; }
.paso-cant button:hover{ background:var(--rosa); }
.paso-cant__n{ min-width:28px; text-align:center; font-weight:700; color:var(--vino); }
```

- Píldora con borde fresa de 1.5px. **Los dos botones son 44 × 44 reales** (cumple objetivo
  táctil sin ayuda de padding).
- Los signos son los caracteres `−` (U+2212) y `+`, no íconos.
- Va dentro de `role="group" aria-label="Cantidad de {nombre}"`, con cada botón etiquetado
  (`aria-label="Quitar uno"` / `"Agregar uno"`).
- **Máximo 99 por sabor** (`Math.min(n, 99)`); al llegar a 0 la línea se borra del pedido y el
  stepper vuelve a ser el botón «Agregar al pedido».

Aparece en dos sitios: en la fila de sabor y en cada línea de la sección «Tu pedido».

### 5.7 Barra flotante del pedido `.barra` (nueva)

```css
.barra{ position:fixed; z-index:60; left:50%; bottom:16px; translate:-50% 0;
  width:min(560px, calc(100% - 24px)); display:flex; align-items:center;
  justify-content:space-between; gap:14px; padding:10px 10px 10px 22px;
  border-radius:999px; background:var(--vino); color:var(--leche);
  box-shadow:0 14px 36px rgba(62,26,36,.35); }
.barra__txt{ font-size:14px; color:var(--rosa-2); }
.barra__txt b{ font-size:16px; color:var(--leche); }
.barra .btn{ min-height:46px; padding:0 22px; white-space:nowrap; }
@media (max-width:480px){ .barra{ padding-left:16px; }
                          .barra .btn{ padding:0 16px; font-size:15px; } }
```

- **Solo existe en el Menú** y **solo si hay algo en el carrito**.
- Contenido: el conteo («3 helados en tu pedido» / «1 helado en tu pedido», singular y plural
  resueltos en el dato) y un `.btn` **«Ver mi pedido»** que ancla a `#tu-pedido`.
- `role="region" aria-label="Tu pedido"`.
- `z-index: 60`, por encima de la cabecera pegajosa (50).

**Dos riesgos que hay que resolver en implementación (§11.3):** tapa el final de la página
porque nada reserva espacio abajo, y aparece sin anuncio para lector de pantalla.

### 5.8 Botones y enlaces — **sin cambios, más una variante nueva**

```css
.btn{ display:inline-flex; align-items:center; justify-content:center; gap:10px;
      min-height:52px; padding:0 28px; border:0; border-radius:999px;
      background:var(--fresa); color:var(--blanco); font:600 16px/1 var(--texto);
      transition: background .25s, color .25s, box-shadow .25s, translate .2s; }
```

| Variante | Uso y estados |
|---|---|
| `.btn` (sólido) | Acción principal. Hover `--fresa-osc` + `translate: 0 -2px`; active `0 1px`. Ícono SVG de 19px con `fill: currentColor` |
| `.btn--leche` | Mismo botón **sobre fondo fresa**: fondo `--leche`, texto `--fresa`; hover a blanco + `--fresa-osc` |
| **`.btn--grande`** | **Nuevo.** Solo en la cabecera de Contacto: `min-height: 60px`, padding `0 34px`, 17px, ícono de 22px |
| `.nav .btn` | Compacta: `min-height: 46px`, padding 22px, 15px; ≤900px `42px` / 18px |
| `.enlace` | Enlace de texto con flecha: `--fresa`, peso 600, `min-height: 44px`; la flecha se desplaza `translate: 4px 0` en hover |
| `.fila__pedir` | Botón de texto, no pill: `min-height: 44px`, Figtree 600 15px `--fresa`, con un `+` en `<b aria-hidden>` |

**`.btn--borde` ya no existe** en ningún archivo (antes estaba declarado y sin usar). **No existe
estado `:disabled`** en ningún botón del diseño.

### 5.9 Banda de llamada final — **solo en 2 vistas**

Fondo `--fresa` a todo el ancho, precedida siempre de un festón color fresa. Rejilla `1fr auto`
que pasa a 1 columna en ≤820px. Titular en blanco con la itálica en `#FFD9DF`, párrafo en
`rgba(255,255,255,.88)` a 18px y `max-width: 540px`, y un `.btn--leche` con ícono de WhatsApp.

| Vista | Titular | Párrafo | Botón |
|---|---|---|---|
| Inicio | ¿Lo quieres para *este fin de semana?* | Elige tus sabores en el menú y envíanos tu pedido por WhatsApp. | «Hacer mi pedido» → `/menu#tu-pedido` |
| Nosotros | Prueba la receta *del Abuelo* | Elige tus sabores en el menú y haz tu primer pedido. | «Hacer mi pedido» → `/menu#tu-pedido` |

**El Menú la perdió** (termina en «Tu pedido», que ya es la conversión) y **Contacto nunca la
tuvo**. El CSS `.llamada` sigue presente en los cuatro archivos; en Menú y Contacto es muerto.

### 5.10 Pie — **contenido nuevo, CSS idéntico**

Fondo `--vino`, texto `#E9CFD5`, padding `72px 0 0`. Rejilla `1.5fr 1fr 1.2fr` → `1fr 1fr`
(≤900px, con la primera columna a todo el ancho) → `1fr` (≤560px).

| Columna | Contenido |
|---|---|
| 1 | Marca (logo + nombre en blanco + «Helados artesanales»), descripción de 340px, y dos avatares redondos de 44px con fondo `rgba(255,255,255,.08)` que pasa a `--fresa` en hover |
| 2 | **PÁGINAS** — los cuatro enlaces |
| 3 | **PEDIDOS** — cuatro líneas `.pie__dato`, con la etiqueta en `--blanco` peso 600 |

**Descripción:** «Helados artesanales con receta de familia: sabores únicos y cremosos, hechos
por encargo en Santo Domingo, D.N.»

**Los cuatro datos (reemplazan al horario de tres líneas):**

- **Por encargo** · agenda tu pedido con tiempo
- **Entrega** · Santo Domingo, D.N.
- **WhatsApp** · 829-598-0857
- **Instagram** · @larecetadelabuelo.rd

**El handle de Instagram quedó corregido**: `@larecetadelabuelo.rd`, con enlace a
`https://www.instagram.com/larecetadelabuelo.rd/`. La v3.0.0 documentaba `@larecetadelabuelo`,
que no correspondía a la cuenta real.

**El horario ya no aparece en el pie de ninguna vista.** Solo queda una versión reducida —y que
ya no habla de horas— en la cuarta vía de contacto (§6.4.3).

Cierra con `.pie__base`: borde superior `rgba(255,255,255,.12)`, «La Receta del Abuelo ·
Helados artesanales · **Sabor dominicano**» *(antes: «Helados artesanales por encargo»)* y
«© 2026. Todos los derechos reservados.»

El avatar de WhatsApp del pie **enlaza a `/contacto`**, no a `wa.me`. El de Instagram sí va
directo a la red.

### 5.11 Pasos numerados — **CSS igual, con un añadido en Contacto**

`.pasos` — rejilla `repeat(auto-fit, minmax(min(260px,100%), 1fr))`, `gap: 40px`,
`margin-top: 56px`. Cada paso: círculo de 58px con fondo `--leche` y
`box-shadow: inset 0 0 0 1.5px var(--fresa)` (borde interior, no `border`), número en Instrument
Serif itálica 28px `--fresa`; debajo `h3` y párrafo `--gris`. Es un `<ol>`.

**Solo en Contacto**, por encima de 821px, los pasos se unen con un **conector punteado**:

```css
@media (min-width:821px){
  .paso:not(:last-child)::after{ content:""; position:absolute; top:29px; left:72px;
    right:-32px; border-top:2px dotted rgba(179,48,76,.45); }
}
```

Es el único resto del gesto «línea punteada de carta» que tenía la versión anterior.

### 5.12 Cabecera de sección

`.cab` (`max-width: 660px`) y `.cab--c` (centrada). El `h2` lleva su palabra de acento; el
párrafo va a 16px de margen, `--gris`, `clamp(17px,1.4vw,19px)`.

---

## 6. Las cuatro vistas

### 6.1 INICIO — *estructura igual, contenido reescrito*

Orden exacto: hero → cinta → favoritos → festón → «Como en la casa» → festón → «Como te llega»
→ festón → banda de llamada → pie. **Las secciones son las mismas que en la v3.0.0; cambiaron
los textos, los datos y la forma de la foto del hero.**

#### 6.1.1 Hero

Rejilla `1.1fr / .9fr`, `gap: clamp(40px,6vw,88px)`, centrada verticalmente; 1 columna en
≤900px (texto primero).

- Izquierda: `h1` **«Helados hechos con la *receta* del Abuelo»** (sin cambios), subtítulo
  **nuevo**: «Helados artesanales, cremosos y con sabor a casa, hechos por encargo con la receta
  de familia que el Abuelo Chío lleva años repitiendo.» (`max-width: 520px`, `--gris`), y dos
  acciones: `.btn` **«Ver el menú»** → `/menu` y `.enlace` **«Hacer mi pedido»** →
  `/menu#tu-pedido` *(antes «Pedir por WhatsApp» → `/contacto`)*.
- Derecha: **rectángulo apaisado 14/9 radio 22px** (vasitos con etiqueta de la marca) con la
  polaroid del Abuelo Chío **superpuesta a su esquina inferior izquierda** (§4.4).
- El círculo rosa decorativo `.hero::before` sigue en `display: none`. No lo implementes.

#### 6.1.2 Cinta de sabores — ahora 11 nombres

Marquesina horizontal, fondo `--vino`, texto `--leche`, `padding: 20px 0`. Los nombres en Young
Serif `clamp(22px,2.4vw,30px)`, separados por un punto de 10px en `--fresa` con halo
`0 0 0 4px rgba(179,48,76,.3)`, `gap: 34px`. El grupo está duplicado y el segundo es
`aria-hidden` para que el bucle de `translateX(-50%)` sea continuo.
`role="region" aria-label="Nuestros sabores"`. Se pausa en hover; no existe con movimiento
reducido.

**Orden literal (no es el del catálogo):** Coco con leche y pasas · Coco con batata · Chinola con
crema · Chinola con dulce de leche · Mango chinola con leche · Guanábana con crema · Fresa crema
· Café con dulce de leche · Dulce de leche · Morisoñando · Coco Navideño.

#### 6.1.3 Los favoritos — «¿Cuál es el tuyo?»

**Mismo componente y mismo CSS que la v3.0.0.** Rejilla `minmax(0,.95fr) / minmax(0,1.05fr)`.

- **Izquierda:** epígrafe «los favoritos de la casa» (itálica fresa 22px), `h2` «¿Cuál es el
  tuyo?», y una lista de **5 sabores** separados por `1px solid var(--linea)`. Cada sabor es un
  `<button aria-pressed>` a todo el ancho, con `onClick` y `onMouseEnter` al mismo handler.
  Cierra con `.enlace` **«Ver todos los sabores →»** → `/menu` *(antes «Ver los 10 sabores →»;
  el conteo se quitó del texto, buena decisión)*.
- **Derecha:** `.escena` cuadrada con tres capas: rectángulo `--leche` girado +5° detrás, marco
  girado −2° con `border-radius: 36px`, y dentro las 5 fotos apiladas en absoluto; la activa
  pasa a `opacity: 1; scale: 1` y las demás a `opacity: 0; scale: 1.06`. En ≤900px la escena
  sube a `order: -1`.

| Estado del sabor | Nombre | Descripción |
|---|---|---|
| Reposo | `opacity: .38` | colapsada (`grid-template-rows: 0fr`) |
| Hover | `opacity: .75` | colapsada |
| Activo (`aria-pressed="true"`) | `opacity: 1`, color `--fresa`, `translate: 8px 0` | desplegada (`1fr`, `.45s`) |

**Ya no hay precio por sabor.** El CSS `.sabor__precio` (Young Serif 19px fresa, que aparecía al
activarse) sigue declarado pero el HTML no lo pinta. Apéndice A.

**Autoplay:** avanza cada **4,5 s**; se apaga en cuanto el usuario toca o pasa por encima
(`manual: true`) y **no arranca** si `prefers-reduced-motion: reduce`.

**Los cinco favoritos reales (datos nuevos):**

| # | Sabor | Descripción | Fondo |
|---|---|---|---|
| 1 | Coco con leche y pasas | Heladito de coco con leche y pasas, con tradición y cariño. | `#F4EFE7` |
| 2 | Chinola con crema | Helado cremoso de chinola. | `#FBF3D9` |
| 3 | Fresa crema | Lo dulce, lo cremoso y el sabor natural de la fresa. | `#FCE4E8` |
| 4 | Mango chinola con leche | El favorito de muchos. | `#FCEAD9` |
| 5 | Morisoñando | Cremoso, refrescante y con el auténtico sabor dominicano. | `#FCEAD9` |

Los cinco existen en el catálogo del Menú. **Pero solo hay 4 fotos distintas para 5 sabores**:
«Chinola con crema» y «Mango chinola con leche» apuntan al mismo blob. Ver P-27.

#### 6.1.4 Como en la casa

Fondo `--rosa`, entre dos festones. Rejilla `.85fr / 1.15fr`: **arco real** `4/5` a la izquierda
(`max-width: 460px`, vasitos recién tapados), a la derecha `h2` **«Tanda por tanda, *como en la
casa*»**, párrafo **nuevo** («Sabores únicos y cremosos, ingredientes de calidad y receta de
familia. Si no sabe como en casa, no sale de la cocina.», 18px `--gris`, `max-width: 540px`) y
una lista con **números romanos en itálica fresa de 34px**:

| | | |
|---|---|---|
| *i.* | Solo por encargo | No hay vitrina parada: cada pedido se agenda con tiempo. |
| *ii.* | **Once sabores** | Diez sabores de la casa y uno de temporada en edición limitada. |
| *iii.* | **Hecho como en casa** | Cremosos, deliciosos y con ingredientes de calidad. |

*(Antes: «Diez sabores fijos» y «Nada en polvo».)* El punto *ii.* vuelve a traer un conteo
escrito a mano.

#### 6.1.5 Como te llega

Fondo `--leche`, cabecera centrada **«Del congelador de casa *a tus manos*»** + «Todo se prepara
por encargo, y cada entrega se agenda con tiempo para que tus helados lleguen congeladitos.», y
los tres pasos de §5.11 (sin conector punteado):

| # | Título | Texto |
|---|---|---|
| 1 | Nos escribes | Eliges tus sabores en el menú y nos envías el pedido por WhatsApp. |
| 2 | Coordinamos tu pedido | Confirmamos sabores, cantidades y precio. Si es para una ocasión, la armamos contigo. |
| 3 | Te lo llevamos | Agendamos la entrega para que lleguen congeladitos y listos para disfrutar. |

#### 6.1.6 Banda de llamada final

§5.9. Sigue sin existir la «banda de sabor destacado» ni la «foto circular grande» (RF-14 y
RF-15 del SRS).

---

### 6.2 MENÚ — *la vista que más cambió*

Orden exacto: cabecera partida → festón → **3 secciones de categoría** → festón → «Escoge cómo
lo quieres» → festón → **«Tu pedido»** → pie. Más la **barra flotante** por encima de todo.

#### 6.2.1 Cabecera partida

§5.3. Breadcrumb, `h1` «El menú *de la casa*», línea de apoyo y foto 14/9. **Sin chips.**

#### 6.2.2 Qué desapareció del Menú

- **«La carta»**: la hoja de papel blanca con radio 28px, doble filete `inset`, título centrado
  «La carta», el subtítulo «Precios por vasito de 8 onzas» y el pie «Todo se hace por tandas
  pequeñas…». Nada de eso existe ya.
- **Los chips de filtro** (§5.4).
- **«Arma tu tanda»**: la tarjeta ancha fondo `--vino` con el sello del logo y el botón «Cotizar
  mi tanda`». El CSS `.tanda` sigue íntegro en el archivo; **el HTML no la incluye**. Es la
  pieza más grande de código muerto (Apéndice A). *Corrige la suposición de que seguía intacta.*
- **La banda de llamada final** (§5.9).

#### 6.2.3 Las tres secciones de categoría (nuevo layout del catálogo)

Una sección por categoría, en orden fijo **Frutales → Cremosos → Especiales**, con la clase
calculada por índice (`i % 2 ? 'cat cat--alt cat--inv' : 'cat'`). El resultado real es:

| Orden | Categoría | Clase | Fondo | Foto | Forma de la foto |
|---|---|---|---|---|---|
| 1 | Frutales | `cat` | `--leche` | izquierda | **Arco** `4/5`, base 22px |
| 2 | Cremosos | `cat cat--alt cat--inv` | `--crema` | **derecha** (`order: 2`) | **Arco** `4/5`, base 22px |
| 3 | Especiales | `cat` | `--leche` | izquierda | Rectángulo `11/6`, radio 22px |

*(«Alternadas» significa una sola sección invertida, la del medio. La tercera vuelve al layout
de la primera.)*

```css
.cat{ padding:clamp(64px,8vw,112px) 0; }
.cat--alt{ background:var(--crema); }
.cat__in{ display:grid; grid-template-columns:minmax(0,5fr) minmax(0,6fr);
          gap:clamp(36px,6vw,92px); align-items:center; }
.cat__fotos{ position:relative; width:100%; max-width:470px; justify-self:center; }
.cat__marco{ position:relative; aspect-ratio:4/5; border-radius:999px 999px 22px 22px;
             overflow:hidden; background:var(--rosa-2);
             box-shadow:0 40px 80px -46px rgba(62,26,36,.7); }
#especiales .cat__marco{ aspect-ratio:11/6; border-radius:22px; }
.cat__img{ position:absolute; inset:0; object-fit:cover; opacity:0; transition:opacity .5s ease; }
.cat__img.on{ opacity:1; }
```

**La foto cambia con el foco.** Las fotos de los sabores de la categoría están apiladas en
absoluto dentro del marco; la del sabor con `.on` sube a `opacity: 1`. Debajo, `.cat__leyendas`
(una rejilla de una sola celda con todas las leyendas superpuestas, `aria-hidden="true"`,
18px `--gris`, centrada) hace el mismo intercambio en `.4s` y muestra:

> *N.º 02* · Mango chinola con leche

**Aquí sí se pinta el campo `num`**, cosa que la v3.0.0 decía que no pasaba nunca. Es su único
uso en todo el sitio.

**Columna de texto** `.cat__txt`: `h2` con el nombre de la categoría `clamp(36px,4vw,52px)`,
`.cat__bajada` (`max-width: 460px`, `--gris`, `clamp(17px,1.4vw,19px)`) y la `ul.lista`
(`margin: 30px 0 0`) con las filas de §5.5.

| Categoría | Bajada |
|---|---|
| Frutales | Sabores de fruta hechos helado artesanal. |
| Cremosos | Cremosos, con receta de familia. |
| Especiales | Combinaciones de la casa y sabores de temporada. |

**≤900px:** una columna; la foto sube a `order: -1` y baja a `max-width: 340px` en las tres
categorías (la inversión de Cremosos se anula).

**Defecto de dato grave.** Los 4 Frutales comparten un mismo blob de foto, los 4 Cremosos otro y
los 3 Especiales un tercero. Es decir: **el intercambio de foto al cambiar de sabor hoy no se ve**
— solo cambian la leyenda y el color del nombre. La interacción está bien construida y es
invisible hasta que lleguen las 11 fotos reales. Ver P-18 y P-27.

#### 6.2.4 Catálogo real — **11 sabores**

Todos los campos salen del array `SABORES` de `FinalMenu`. **El campo `precio` existe en los 11
objetos y en los 11 está vacío (`""`); no se pinta en ninguna parte.** Ninguno tiene `off: true`.

| # | `id` | Sabor | Categoría | Etiqueta | Descripción |
|---|---|---|---|---|---|
| 01 | `chinola-crema` | Chinola con crema | Frutales | — | Helado cremoso de chinola. |
| 02 | `mango-chinola` | Mango chinola con leche | Frutales | *Favorito de muchos* | Mango y chinola con leche. |
| 03 | `guanabana` | Guanábana con crema | Frutales | — | Helado cremoso de guanábana. |
| 04 | `fresa-crema` | Fresa crema | Frutales | — | Lo dulce, lo cremoso y el sabor natural de la fresa. |
| 05 | `coco-leche` | Coco con leche y pasas | Cremosos | — | Heladito de coco con leche y pasas, con tradición y cariño. |
| 06 | `coco-batata` | Coco con batata | Cremosos | — | Una combinación de coco y batata. |
| 07 | `cafe-dulce` | Café con dulce de leche | Cremosos | — | Cremoso, intenso e irresistible. |
| 08 | `dulce-leche` | Dulce de leche | Cremosos | — | Para comerlo solo o con tu topping favorito. |
| 09 | `morisonando` | Morisoñando | Especiales | — | Cremoso, refrescante y con el auténtico sabor dominicano. |
| 10 | `chinola-dulce` | Chinola con dulce de leche | Especiales | — | Chinola con dulce de leche. |
| 11 | `coco-navideno` | Coco Navideño | Especiales | *Edición limitada* | Sabor de temporada para las fiestas. Agenda tu pedido con tiempo. |

**Reparto: Frutales 4 · Cremosos 4 · Especiales 3.** *(Antes: 5/3/2 sobre 10 sabores.)*

**Solo quedan dos etiquetas** de las siete que había: «Favorito de muchos» y «Edición limitada».
Se fueron «La más pedida», «Favorito», «Intenso», «De temporada», «Sin lactosa», «Nuevo» y
«Agotado hoy».

**Ningún sabor del catálogo viejo sobrevive con el mismo nombre** salvo «Dulce de leche».
Desaparecen: Chinola (ahora «Chinola con crema»), Coco criollo, Chocolate 70%, Mango banilejo,
Lechosa con lima, Fresa del campo (ahora «Fresa crema»), Morir soñando (ahora «Morisoñando»),
Zapote y Habichuela con dulce.

#### 6.2.4bis «Escoge cómo lo quieres» (reemplaza a «Tres formas de llevártelo»)

Fondo **`--rosa`** *(antes `--crema`)*, cabecera centrada:

> ## Escoge cómo *lo quieres*
> Se pide por encargo. El tamaño y el precio te los confirmamos por WhatsApp.

Y **tres opciones sin precio**, en una tira con filetes en vez de tarjetas:

```css
.fmts{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); margin:52px 0 0;
       border-top:1px solid rgba(62,26,36,.2); border-bottom:1px solid rgba(62,26,36,.2); }
.fmt{ padding:38px clamp(20px,3vw,44px) 42px; }
.fmt:first-child{ padding-left:0; } .fmt:last-child{ padding-right:0; }
.fmt + .fmt{ border-left:1px solid rgba(62,26,36,.2); }
```

| Formato | Texto |
|---|---|
| **En vasito** | Con la etiqueta de La Receta del Abuelo. |
| **En fundita** *(nuevo)* | También con la etiqueta de La Receta del Abuelo. |
| **Para tus fiestas** *(reemplaza a «Tanda por encargo»)* | Agenda tu pedido con tiempo y te llega congeladito. |

Se fueron «Vasito de la casa» (RD$85), «Paleta artesanal» (RD$95 c/u) y sus notas de onzas y
mínimos. **`.fmt__precio`** (Young Serif `clamp(34px,3.4vw,44px)` fresa) sigue en el CSS y ya no
se usa: Apéndice A.

**≤820px:** una columna, `padding: 30px 0 32px`, y el filete pasa de `border-left` a
`border-top`.

#### 6.2.5 «Tu pedido» (`id="tu-pedido"`)

Sección `.sec.sec--crema`, contenedor `.mp` de `max-width: 760px`. Cabecera centrada:

> ## Tu *pedido*
> Elige tus sabores, ajusta las cantidades y envíanos el pedido por WhatsApp.

**Estado vacío** (`.mp__vacio`, `--gris`, centrado): «Aún no has elegido sabores. Toca «Agregar
al pedido» en el que quieras.» Es el único estado vacío real de todo el diseño y está bien
resuelto: dice qué hacer, no solo que no hay nada.

**Estado con pedido** — caja `.mp__caja` (fondo `--leche`, radio 22px,
`box-shadow: 0 18px 44px rgba(62,26,36,.10)`, padding `clamp(20px,3vw,32px)`):

1. **Lista de líneas** `.mp__lista`: por cada sabor, nombre en Young Serif
   `clamp(18px,2vw,21px)` a la izquierda y a la derecha el stepper (§5.6). `padding: 12px 0`,
   `border-bottom: 1px solid var(--rosa-2)`.
2. **Total** `.mp__total` (Young Serif 22px): **solo se pinta si todos los sabores del pedido
   tienen precio**. Como `PRECIOS` está vacío, hoy nunca aparece. Igual que `.mp__pre`, el
   precio por línea.
3. **Campos** `.mp__campos`, rejilla `1fr 1fr` → `1fr` en ≤640px:

| Campo | Tipo | Etiqueta | Placeholder / opciones |
|---|---|---|---|
| `m-nombre` | `text`, `autocomplete="name"` | Tu nombre | Ej. Ramona Díaz |
| `m-pres` | `select` | ¿Cómo lo quieres? | **En vasito** (`Vasito`) · **En fundita** (`Fundita`) · **Para una fiesta** (`Para una fiesta`) |
| `m-nota` | `textarea` (`rows="2"`, ancho completo) | Algo más que debamos saber (opcional) | Cuéntanos si es para una ocasión especial o si algo debe ir distinto. |

   Estilo de campo: `min-height: 52px`, padding `12px 16px`, radio 12px, borde
   `1.5px solid var(--rosa-2)`, fondo `--leche`. **Al enfocar: borde `--fresa` y fondo blanco**
   (con `outline: none`, porque el cambio de borde ya marca el foco).

   **Las tres etiquetas son `<label>` envolventes reales.** No hay campo de teléfono ni de fecha:
   el teléfono lo pone WhatsApp y la fecha se acuerda en la conversación. Buena simplificación.

4. **Botón** `.btn.mp__enviar` a ancho completo con ícono de WhatsApp: **«Enviar mi pedido por
   WhatsApp»**.
5. **Nota** `.mp__nota` (14px `--gris`, centrada): «Se abre WhatsApp con tu pedido listo. Solo
   tocas enviar y te respondemos con el precio y cuándo te lo llevamos.»

Las etiquetas del `<select>` no coinciden con las de `.fmts` («En vasito» / «En fundita» /
**«Para una fiesta»** vs **«Para tus fiestas»**). Es una inconsistencia menor de redacción que
conviene unificar.

#### 6.2.6 Los precios

En el código, literal:

```js
const PRECIOS = {};  // { 'chinola-crema': 150, ... } cuando tu tía confirme los precios
```

**Esto no es una decisión de diseño cerrada, es un pendiente de negocio.** Toda la maquinaria de
precio sigue construida y esperando datos: el total, el precio por línea, el formato
`'RD$ ' + n.toLocaleString('es-DO')` y la condición `todosConPrecio`. En cuanto el cliente
confirme los precios, se rellena el objeto y todo vuelve a aparecer solo.

**No documentes «el sitio no muestra precios» como una regla.** Documéntalo como **P-26**: hay
que preguntarle al cliente si quiere (a) publicarlos cuando los tenga, o (b) dejarlos fuera a
propósito y confirmarlos siempre por WhatsApp. El texto de la cabecera de `.fmts` («el tamaño y
el precio te los confirmamos por WhatsApp») sugiere (b), pero el comentario del código sugiere
(a). Son incompatibles y hay que elegir.

---

### 6.3 NOSOTROS — *reestructurada* (corrige la suposición de que solo cambió el pie)

Orden: cabecera partida → festón → La historia → festón → **«Lo que no cambia» (nueva)** →
festón → Misión y visión → festón → banda de llamada → pie. **Cinco bloques, no cuatro.**

#### 6.3.1 Cabecera partida

§5.3. `h1` «La familia detrás *de cada tanda*», línea de apoyo nueva, `.enlace` «Ver el menú →»,
y a la derecha la foto 14/9 con la polaroid superpuesta a su esquina inferior izquierda.

#### 6.3.2 La historia — **ahora a una columna, sin foto**

```css
.historia__in{ max-width:760px; margin-inline:auto; }
.historia__tit{ text-align:center; }
.historia__txt p{ margin-top:20px; color:var(--gris); font-size:19px; line-height:1.7; }
.historia__txt p:first-child{ margin-top:0; font-size:clamp(20px,1.9vw,22px);
                              line-height:1.6; color:var(--vino); }
```

Se fue la rejilla `.9fr / 1.1fr` con el arco del Abuelo sosteniendo un vasito de fresa. Ahora es
un bloque centrado de 760px: `h2` centrado **«Todo empezó por una *receta de la casa*»** y tres
párrafos, con **el primero destacado** (más grande y en `--vino`, no en `--gris`) a modo de
entradilla.

1. «La Receta del Abuelo nació en una cocina de Santo Domingo, con una receta que lleva años
   pasando de mano en mano en la familia. Nada de fórmulas raras: **ingredientes de calidad y
   mucho cariño**.» *(antes terminaba en «leche, fruta de verdad y paciencia»)*
2. «El Abuelo Chío es la cara de todo esto. Él le pone el nombre, el humor y el gusto por hacer
   las cosas despacio. Por eso cada tanda sale pequeña: si no sabe como en casa, no sale.»
   *(sin cambios)*
3. «Hoy lo preparamos por encargo: nos escribes, agendamos tu pedido y te llega congeladito.»
   *(reescrito y más corto)*

**La foto del Abuelo con el vasito de fresa ya no se usa en ninguna vista.** Es la única
fotografía del inventario de §7 que se quedó sin sitio.

#### 6.3.3 «Lo que no cambia» (sección nueva)

Fondo `--crema`, cabecera centrada **«Lo que *no cambia*»** (sin párrafo de apoyo), y tres
valores en la misma tira con filetes que `.fmts`:

```css
.valores{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); margin:56px 0 0; }
.valor{ padding:4px clamp(20px,3vw,48px); }
.valor + .valor{ border-left:1px solid rgba(62,26,36,.2); }
.valor__n{ font-family:var(--italica); font-style:italic; font-size:64px;
           line-height:1; color:var(--fresa); }
```

| № | Título | Texto |
|---|---|---|
| *01* | Ingredientes de calidad | Cremosos, deliciosos y hechos como en casa. Lo que lleva la receta es lo que pruebas. |
| *02* | Tandas pequeñas | Preparamos poco y con calma. Si no sabe como en casa, no sale. |
| *03* | Por encargo, sin prisa | Agendas tu pedido con tiempo y te lo entregamos congeladito y listo para disfrutar. |

Los números van en `<span aria-hidden="true">`: son decoración, el `h3` lleva el contenido.
**≤820px:** una columna, filete arriba en vez de a la izquierda.

#### 6.3.4 Misión y visión — **sin tarjetas**

Fondo `--rosa`, cabecera centrada «Misión y *visión*». Las dos tarjetas con fondo `--leche`,
radio 18px y `--sombra` **desaparecieron**: ahora es la misma tira de dos columnas con filete
central.

```css
.mv{ display:grid; grid-template-columns:1fr 1fr; margin-top:52px; }
.mv__item{ padding:4px clamp(24px,4vw,64px); }
.mv__item + .mv__item{ padding-right:0; border-left:1px solid rgba(62,26,36,.2); }
.mv__item h3{ font-family:var(--italica); font-style:italic;
              font-size:clamp(34px,3.2vw,44px); color:var(--fresa); }
.mv__item p{ margin-top:14px; font-family:var(--display);
             font-size:clamp(20px,1.8vw,24px); line-height:1.45; color:var(--vino); }
```

- **Misión:** «Hacer helados artesanales cremosos y con sabor dominicano, por encargo y con la
  receta de la familia, para que cada pedido sepa a hecho en casa.»
- **Visión:** «Ser la heladería artesanal por encargo de referencia en Santo Domingo, reconocida
  por su sabor de casa y su trato familiar, y llevar la receta del Abuelo a más hogares sin
  cambiar la forma en que se hace.»

**Se conserva la excepción tipográfica:** el cuerpo de misión/visión va en **Young Serif**, no en
Figtree. Es deliberado: hace que esos dos párrafos se lean como una declaración.

#### 6.3.5 Banda de llamada

§5.9. «Prueba la receta *del Abuelo*» → «Hacer mi pedido» → `/menu#tu-pedido`.

**Sigue sin haber fotos del equipo, ni timeline, ni cifras.**

---

### 6.4 CONTACTO — *ya no es la página del pedido*

Orden: cabecera partida → festón → dos columnas (remisión al Menú + vías) → festón → tres pasos
→ pie. **Sin banda de llamada.**

#### 6.4.1 Cabecera partida

§5.3. `h1` «Escríbenos y *lo coordinamos*», apoyo «¿Tienes una duda o quieres hablar con
nosotros? Escríbenos por WhatsApp y te respondemos.», y dos acciones:

- `.btn.btn--grande` **«Escribir por WhatsApp»** → `https://wa.me/18295980857` (sin mensaje
  prellenado). **Es el único enlace directo a `wa.me` fuera del Menú.**
- `.enlace` **«¿Quieres pedir? Ve al menú →»** → `/menu#tu-pedido`.

A la derecha, el **sello circular** con la leyenda «*pedidos* a domicilio» (§4.5), no una foto.

#### 6.4.2 El formulario desapareció

**Cambio mayor.** Los cinco campos (nombre, WhatsApp, tipo de pedido, fecha, sabores y
cantidades) y el botón «Enviar por WhatsApp» **ya no existen**. En su lugar, la misma tarjeta
`.form` (fondo `--blanco`, radio 18px, `--sombra`, padding `clamp(28px,4vw,48px)`) contiene solo
una remisión:

> ## Para pedir, *ve al menú*
> Elige tus sabores, ajusta las cantidades y envíanos tu pedido por WhatsApp. Es la forma más
> rápida y no tienes que escribir nada a mano.
>
> [ **Ir al menú y pedir** ]  → `/menu#tu-pedido`
>
> *Pedimos por encargo. Agenda con tiempo para que llegue congeladito.*

**Todo el CSS del formulario sigue en el archivo y es código muerto**: `.campos`, `.campo`,
`.campo textarea`, `.campo ::placeholder` (ahora `#8D757B`), `.lbl`, y además un bloque
`.ped*` completo —lista de pedido, stepper de 40px, total— que **nunca llegó a tener HTML**:
es un carrito a medio portar desde el Menú. Apéndice A.

Es una decisión coherente: con el pedido centralizado en el Menú, un segundo formulario sería un
segundo embudo que mantener. **Esto retira de hecho a RF-33** (§9.2).

#### 6.4.3 Vías de contacto — **ahora una lista, no tarjetas**

Las cuatro tarjetas `.via` (fondo blanco, radio 18px, ícono en círculo rosa de 52px)
desaparecieron. Ahora es un `<aside class="otras">` con `h2` «Otras formas *de encontrarnos*» y
una lista con filetes:

```css
.otra{ display:grid; grid-template-columns:28px minmax(0,1fr); gap:18px; padding:22px 0;
       border-top:1px solid var(--rosa-2); }
.otra:last-child{ border-bottom:1px solid var(--rosa-2); }
.otra > svg{ width:24px; height:24px; fill:var(--fresa); margin-top:3px; }
.otra h3{ font-family:var(--texto); font-size:14px; font-weight:600; color:var(--gris); }
.otra b{ display:block; margin-top:2px; font-family:var(--display);
         font-weight:400; font-size:23px; line-height:1.25; }
```

El ícono ya no va dentro de un círculo rosa: es un SVG suelto de 24px en `--fresa`.

| # | Etiqueta (`h3`) | Dato | Nota |
|---|---|---|---|
| 1 | WhatsApp | 829-598-0857 | Es la vía más rápida. Te respondemos ahí mismo. |
| 2 | Instagram | **@larecetadelabuelo.rd** | Ahí publicamos los sabores nuevos y de temporada. + `.enlace` «Ver el Instagram →» |
| 3 | Zona de entrega | Santo Domingo, D.N. | Coordinamos la entrega al confirmar tu pedido. |
| 4 | **Cómo se pide** *(reemplaza a «Horario para pedidos»)* | — | Un `<dl class="horario">` de dos columnas |

El cuarto ítem **ya no da horas**. Su `<dl>` dice:

| | |
|---|---|
| Pedidos | Por encargo, por WhatsApp |
| Entrega | Agendada con tiempo |
| Sabores | Diez, más uno de temporada |

**No hay mapa embebido** y no hay ningún dato de horario en todo el sitio (§9.3). El dato nº 1
**no es un enlace**: el teléfono se muestra como texto; el único `wa.me` de la vista está en la
cabecera.

#### 6.4.4 Tu pedido en tres pasos

Fondo `--crema`, cabecera centrada «Tu pedido en *tres pasos*» (sin párrafo de apoyo), y los tres
pasos de §5.11 **con el conector punteado** (único sitio donde aparece). Textos propios, algo
más largos que los del Inicio:

| # | Título | Texto |
|---|---|---|
| 1 | **Eliges y nos escribes** | Eliges tus sabores en el menú y nos envías el pedido por WhatsApp. |
| 2 | Coordinamos tu pedido | Confirmamos sabores, cantidades y precio, y te decimos cuándo te lo llevamos. Si es para una ocasión, la armamos contigo. |
| 3 | Te lo llevamos | Agendamos la entrega para que tus helados lleguen congeladitos y listos para disfrutar. |

Los pasos 2 y 3 son casi idénticos a los del Inicio; **merece la pena unificarlos en un solo
dato** y que ambas vistas lean de ahí (§9.3).

---

## 7. Mapeo de fotos

El canvas referencia las imágenes como blobs internos. Hay que resolverlas a archivos reales en
`public/` o `src/assets/` antes de construir.

| Blob | Contenido | Dónde se usa hoy | Texto alternativo real |
|---|---|---|---|
| `011edd97…` | Logo circular | Header y pie de las 4 vistas; sello de Contacto | «Logo de La Receta del Abuelo» / «Sello de La Receta del Abuelo» |
| `47d7b915…` | Vasitos con etiqueta | Hero de Inicio, cabecera de Menú, cabecera de Nosotros, **y los 3 Especiales** | «Vasitos de helado artesanal con la etiqueta de La Receta del Abuelo» |
| `722edcbe…` | El Abuelo Chío con gorra | Polaroid de Inicio y de Nosotros | «El Abuelo Chío con su gorra y la camiseta de La Receta del Abuelo» |
| `2f495b12…` | Vasitos tapados | «Como en la casa», favorito nº 1, **y los 4 Cremosos** | «Vasitos recién tapados, listos para entregar» |
| `4d7c94e4…` | Vasito de chinola | Favoritos nº 2 y nº 4, **y los 4 Frutales** | «Vasito de helado de chinola» |
| `bdbe5d30…` | — | Solo favorito nº 3 (Fresa crema) | `alt=""` |
| `f12fd67c…` | — | Solo favorito nº 5 (Morisoñando) | `alt=""` |

**Siete blobs para once sabores más cuatro fotos de contenido.** Las 11 fotos de sabor siguen
faltando (P-18), y mientras falten, dos de las piezas interactivas del sitio (el selector del
Inicio y el intercambio de foto por categoría del Menú) **no tienen nada que mostrar**.

**Regla de `alt` del diseño:** si la foto está dentro de un control que ya se nombra solo, la
imagen va con `alt=""`. Si es foto de contenido (hero, historia), lleva `alt` descriptivo. Está
bien aplicada; **no la «mejores» poniéndole alt a todo**: duplicarías el anuncio. *(Hoy los
`alt` de las fotos de categoría sí están rellenos y la leyenda está `aria-hidden`: correcto,
porque el nombre ya lo da el `h3` de la fila.)*

---

## 8. El pedido por WhatsApp

### 8.1 Un solo embudo, y ahora está en el Menú

**Cambio de dirección respecto a la v3.0.0.** Antes todo apuntaba a `/contacto`. Ahora todo
apunta a **`/menu#tu-pedido`**:

| Control | Destino |
|---|---|
| Botón «Pedir» del header (4 vistas) | `/menu#tu-pedido` |
| `.enlace` «Hacer mi pedido» del hero | `/menu#tu-pedido` |
| Banda de llamada de Inicio y Nosotros | `/menu#tu-pedido` |
| «Ir al menú y pedir» (Contacto) | `/menu#tu-pedido` |
| «¿Quieres pedir? Ve al menú →» (Contacto) | `/menu#tu-pedido` |
| «Ver mi pedido» (barra flotante) | `#tu-pedido` |
| Avatar de WhatsApp del pie | `/contacto` |
| **«Escribir por WhatsApp» (cabecera de Contacto)** | **`wa.me/18295980857`** sin mensaje |
| **«Enviar mi pedido por WhatsApp» (Menú)** | **`wa.me/18295980857?text=…`** con el pedido |

Siguen sin existir: enlace `wa.me` por sabor, y **botón flotante de WhatsApp** (la única pieza
flotante es la barra del pedido).

### 8.2 El carrito

| Aspecto | Comportamiento real |
|---|---|
| Forma del dato | `{ "<id de sabor>": <cantidad> }` |
| Persistencia | `localStorage`, clave **`pedido`** |
| Sincronización entre pestañas | `BroadcastChannel('pedido')` + evento `storage` + `window.postMessage` |
| Carga inicial por URL | Si hay `?pedido=id:cant,id:cant` en el query string, **gana sobre `localStorage`** |
| Límite | 99 por sabor; al llegar a 0 la clave se borra del objeto |
| Vaciar el pedido | **No hay botón.** Se vacía bajando cada sabor a 0, uno por uno |

**Dos cosas del canvas que NO hay que portar a producción:**

1. Un `setInterval(…, 800)` que relee `localStorage` cada 0,8 s. Es un parche para que los
   tableros del canvas se sincronicen entre iframes; en el sitio real, `BroadcastChannel` más el
   evento `storage` bastan.
2. El `window.parent.postMessage({ pedido }, '*')` con origen comodín. En producción eso sobra
   del todo y, si se dejara, sería un agujero.

El parámetro `?pedido=` sí vale la pena conservarlo: deja compartir un pedido armado por enlace,
es gratis y no necesita backend. Confírmalo con el cliente (P-31).

### 8.3 El mensaje de WhatsApp

Se arma al hacer clic sobre el botón y se abre `https://wa.me/18295980857?text=<urlencoded>`:

```
Hola, quiero hacer un pedido 🍨
*Nombre:* Ramona Díaz
*Pedido:*
- 2 x Chinola con crema
- 1 x Coco Navideño
*Presentación:* Vasito
*Nota:* Es para un cumpleaños el sábado
```

Las líneas de nombre, presentación y nota **solo se incluyen si tienen valor**. Los asteriscos
son la negrita de WhatsApp.

**Defecto de implementación a corregir al portarlo:** el `href` del enlace se reescribe *dentro*
del `onClick`, es decir, en la misma carrera que la navegación. En el canvas funciona, pero en
producción es frágil: el mensaje hay que componerlo **antes** (recalculando el `href` cada vez
que cambia el carrito) o interceptar el clic con `preventDefault()` y navegar a mano. Es
`utils/whatsapp.js`, no un componente.

**Tres detalles más del canvas que son artefactos, no diseño:** el nombre y la nota se guardan en
`this._nombre` / `this._nota` en vez de en estado (no sobreviven a un re-render), el handler del
`<select>` es un no-op, y el valor final se lee del DOM con `document.getElementById`. En React
eso es estado controlado normal y corriente.

---

## 9. Impacto en los documentos y datos existentes

### 9.1 Tokens: nada que migrar en esta versión

Los once tokens no cambiaron, así que la tabla de migración de la v3.0.0 (§9.1 de aquella)
**sigue válida tal cual** y no se repite. Recordatorio de su estado:

- Ya aplicada en: `04-srs.md` y `05-roadmap.md` (2026-12-15).
- **Sigue pendiente en: `07-estructura-src.md` y `07-sdd.md`.**

### 9.2 Requisitos del SRS que esta versión deja sin objeto o reabre

No he tocado `04-srs.md` (es decisión de producto). Lista para la revisión del SRS:

| Requisito | Qué dice el SRS | Qué hay de verdad en el canvas del 2026-12-20 |
|---|---|---|
| **PRD RF-05 / SRS §7.2** | «Panel de pedido: **retirado**; sustituido por RF-24, RF-25 y RF-33» | **Se revierte.** Vuelve el carrito completo: cantidades por sabor, persistencia en `localStorage`, barra flotante y resumen. Es casi exactamente lo que el PRD v1.0.0 describía y el SRS v2.0.0 retiró. **Hacen falta RF nuevos** |
| RF-16 | Chips de filtro con `aria-pressed` y conteos | **No existen.** El catálogo se recorre por secciones (§6.2.3) |
| RF-21 | «La carta»: hoja + grupos + filas | La hoja (`.papel`) desaparece; quedan los grupos (como secciones) y las filas, con otro layout |
| RF-18 / RF-20 | Fila con miniatura circular de 84px, precio y acción «Pedir →» hacia `/contacto` | La fila no tiene miniatura, ni precio, ni enlace: tiene **un control de cantidad** y controla una foto grande de la categoría |
| RF-33 | Formulario de Contacto de 5 campos + «Enviar por WhatsApp» | **Retirado de hecho.** Contacto solo remite al Menú (§6.4.2). El formulario que queda (3 campos) vive en el Menú y es parte del carrito |
| RF-24 / RF-25 | Mensaje genérico + `utils/whatsapp.js` | Siguen vigentes, pero el mensaje ahora es **el resumen del carrito** (§8.3), no un saludo |
| RF-13 | Selector «¿Cuál es el tuyo?» | **Sin cambios**, salvo que ya no muestra precio y el enlace de salida no lleva conteo |
| RF-14 / RF-15 / RF-17 / RF-19 / RF-29 / RF-32 | Ya marcados «No aplica» | Siguen sin aplicar |
| RF-09 | Banda de encabezado `.pcab` con breadcrumb, h1, apoyo y chips | **`.pcab` no existe.** Es una cabecera partida con foto (§5.3) |
| RF-28 | Contacto: 4 vías en tarjetas + 3 pasos + horario | Las vías son una **lista con filetes**, no tarjetas; el horario **ya no existe** |
| RF-30 | Indicador abierto/cerrado desde el horario | **Sin datos.** No hay horario en ninguna vista |
| RF-10 | Pie | Contenido nuevo (§5.10) |
| §5 «sin estado global» del SRS/SDD | «Sin carrito no hay nada que persistir» | **Falso ahora.** Hay estado compartido entre el catálogo y la sección de pedido, y persistencia en `localStorage` |

### 9.3 Datos (`src/data/`)

| Archivo | Qué hay que hacer |
|---|---|
| `helados.json` | **Reemplazo completo.** Hoy tiene los 10 sabores viejos con `precio`, `disponible`, `destacado` y `colorFondo`. Debe pasar a los **11 de §6.2.4**: `id`, `nombre`, `descripcion`, `categoria`, `etq` (solo 2 la tienen), `num`, `imagen`. El campo `precio` se queda **vacío** hasta que el cliente lo confirme; `disponible` ya no tiene uso (ningún sabor está agotado) |
| `helados.json` → destacados | Los cinco del Inicio son **Coco con leche y pasas, Chinola con crema, Fresa crema, Mango chinola con leche y Morisoñando**, cada uno con su `colorFondo` de §2.5 y **una descripción propia**, que en dos casos no coincide con la del catálogo del Menú («El favorito de muchos» vs «Mango y chinola con leche»). Decide si son un campo aparte o si se unifican |
| `negocio.json` | `instagram` ya está bien (`@larecetadelabuelo.rd`). **El array `horario` se queda sin consumidor**: ninguna vista lo muestra. `historia.texto` tiene los párrafos **viejos** (§6.3.2 trae los nuevos). `historia.foto` apunta al logo, no a la foto del Abuelo. `mapaEmbedUrl: null` sigue siendo correcto |
| Datos nuevos que no tienen archivo | Las bajadas de categoría, los tres formatos de `.fmts`, los tres valores de «Lo que no cambia», los tres pasos (que están duplicados entre Inicio y Contacto con textos distintos) y el conteo «Diez sabores… y uno de temporada», que hoy está escrito a mano en tres sitios |

---

## 10. Preguntas: qué queda cerrado y qué sigue abierto

### 10.1 Cerradas y que siguen cerradas

P-01 (hover + clic + autoplay de 4,5 s), P-02, P-03, P-05, P-07, P-09 (Instrument Serif Italic),
P-10 (`aria-current` + color + subrayado), P-11 (tira con scroll, sin hamburguesa), P-12 (el pie
existe), P-16 (no hay botón flotante de WhatsApp), P-19/P-21, P-20 (Figtree), P-22.

### 10.2 Cerradas de otra manera por esta versión

| ID | Pregunta | Respuesta nueva |
|---|---|---|
| P-06 | Foto del círculo de Nosotros | **Ya no hay foto en la historia**: es un bloque de texto centrado (§6.3.2) |
| P-08 | Qué más lleva Contacto | Remisión al Menú + 4 vías en lista + 3 pasos. **Sin formulario y sin mapa** (§6.4) |
| P-14 | Estado agotado | **Ya no existe el concepto**; el CSS sobrevive sin datos (§5.5, P-29) |
| P-15 | ¿Precio único o tres presentaciones? | **Ni uno ni otro hoy**: no hay precio visible. La presentación se elige en un `<select>` del pedido (§6.2.5) |
| P-17 | ¿Zapote sigue agotado? | **Zapote ya no está en el catálogo** |
| P-23 | ¿El formulario de Contacto abre `wa.me` o va a un servicio? | **Sin objeto: el formulario de Contacto desapareció.** El del Menú abre `wa.me` con el pedido armado (§8.3) |

### 10.3 Siguen abiertas

| ID | Pregunta | A quién |
|---|---|---|
| P-13 | Qué archivo de foto corresponde a cada blob del canvas (§7) | Usuario |
| P-18 | **Las 11 fotos de sabor.** Ahora es más urgente: sin ellas, dos interacciones del sitio no muestran nada (§6.2.3) | Usuario |
| P-24 | ¿Se tokenizan los colores literales de §2.4 o se dejan sueltos? | Decisión técnica (recomiendo tokenizarlos) |
| P-25 | ¿Se arregla el contraste del borde de campos (1,3:1), que no pasa 1.4.11? (§11.2) | Decisión de diseño (recomiendo arreglarlo) |
| **P-26** | **Los precios están vacíos (`PRECIOS = {}`).** ¿Es (a) un pendiente —se publican en cuanto la tía los confirme— o (b) una decisión —nunca se publican y siempre se confirman por WhatsApp? El código dice (a), el texto de la página dice (b) | **Cliente** |
| **P-27** | Dos defectos de dato que anulan efectos visuales ya construidos: los 11 sabores comparten 3 fotos (la foto de categoría no cambia) y dos favoritos comparten fondo `#FCEAD9` (la sección no cambia de color) | **Cliente / datos** |
| **P-28** | El arco (elemento firma) bajó de 5 a 3 apariciones y ya no está en ninguna cabecera. ¿Fue deliberado o es efecto colateral de cambiar las fotos? (§4.3) | **Cliente** |
| **P-29** | ¿Se elimina del todo el estado «Agotado» o se conserva por si un sabor se acaba? Hoy el CSS existe y los datos no lo usan | **Cliente** |
| **P-30** | **La página nueva «★ Versión final — en celular»** (4 tableros `Movil*`, 390px) no se ha inspeccionado. ¿Es una especificación aparte del comportamiento móvil o solo una previsualización de lo mismo? Hay que revisarla antes de implementar móvil | **Diseño, próxima sesión** |
| **P-31** | ¿Se conserva el parámetro `?pedido=id:cant` para compartir pedidos por enlace? (§8.2) | Cliente / técnica |
| **P-32** | Textos duplicados con redacción distinta: los 3 pasos (Inicio vs Contacto) y las presentaciones («Para tus fiestas» vs «Para una fiesta»). ¿Se unifican? | Diseño / contenido |

---

## 11. Accesibilidad

### 11.1 Lo que el diseño sigue haciendo bien (conservarlo tal cual)

1. **Anillo de foco global y visible:** `:focus-visible { outline: 2.5px solid var(--fresa);
   outline-offset: 3px; border-radius: 6px; }`. Grueso, separado, 5,8:1. No se desactiva nunca.
2. **`prefers-reduced-motion` respetado de verdad:** todas las animaciones están **dentro** de
   `@media (prefers-reduced-motion: no-preference)` — el enfoque correcto (opt-in). Incluye el
   autoplay del selector, comprobado también en JS con `matchMedia`.
3. **Objetivos táctiles ≥44px:** botón 52px, `.btn--grande` 60px, nav 44px, enlaces con flecha
   44px, avatares del pie 44px, «Agregar al pedido» 44px y **los dos botones del stepper
   44 × 44 exactos**.
4. **Estados semánticos reales:** `aria-current="page"` en el nav, `aria-pressed` en el selector
   de favoritos, `role="group"` con `aria-label` en cada stepper, `role="region"` con
   `aria-label` en la cinta y en la barra del pedido.
5. **Decoración marcada como tal:** toldo, festones, escena de fotos, flechas, leyendas de
   categoría y números de «Lo que no cambia» llevan `aria-hidden="true"`; el grupo duplicado de
   la marquesina también.
6. **Etiquetas de formulario reales:** los tres campos del pedido usan `<label>` envolvente con
   su `<span>` visible; ninguno depende del placeholder.
7. **El estado vacío del pedido dice qué hacer**, no solo que está vacío (§6.2.5).
8. **Borde del stepper en `--fresa`:** 5,8:1, por encima del 3:1 que pide 1.4.11 para el
   contorno de un control. Es la pieza nueva mejor resuelta.
9. **`text-wrap: balance`** en titulares y `pretty` en párrafos.
10. **Nada de texto por debajo de 13px** y `line-height: 1.6` de base.

### 11.2 Lo que NO pasa y hay que corregir en implementación

1. **Borde de los campos del pedido: 1,3 : 1.** `--rosa-2` sobre `--leche` no llega al 3:1 que
   **WCAG 1.4.11** pide para el borde de un control de formulario, y el borde **es** lo único que
   dibuja el campo. Es el mismo defecto de la v3.0.0, ahora en `.mp__campo`. **Arreglo mínimo:**
   `--gris` al 35–40 % o un rosa más oscuro solo para el borde. El foco (borde `--fresa`) sí pasa.
   *(Copia el borde del stepper: ahí ya está bien resuelto.)*
2. **`.fila` es un `<li tabindex="0">` con `onClick`, no un control.** Es enfocable y accionable
   pero no se anuncia como accionable, no responde a Enter/Espacio, y envuelve a otro botón real
   («Agregar al pedido»). **Arreglo:** la fila no debería ser enfocable; el cambio de foto debe
   dispararlo el `:focus`/`:hover` del botón que ya está dentro, o un `role="radio"` dentro de un
   `radiogroup` si de verdad se quiere que la fila sea seleccionable. Es el peor punto nuevo.
3. **Los placeholders del pedido no tienen color declarado.** El Menú no trae regla
   `::placeholder`, así que hereda el del navegador (≈4,5:1 en Chrome, menos en otros). Fíjalo
   explícitamente a ≥4,5:1 sobre `--leche`. *(El `#8D757B` que el cliente corrigió —y que da
   4,05:1— está en el CSS muerto de Contacto; no lo copies.)*

### 11.3 Riesgos nuevos que trae la barra flotante (no son fallos, hay que resolverlos)

1. **Tapa el final de la página.** `.barra` es `position: fixed; bottom: 16px` y **nada reserva
   espacio abajo**. Con el pedido abierto se come el botón «Enviar mi pedido», la nota y los
   primeros enlaces del pie, justo en móvil, que es donde más duele. **Arreglo:** añadir al
   `<body>` un `padding-bottom` del alto de la barra mientras esté visible, o esconderla cuando
   `#tu-pedido` esté en pantalla (`IntersectionObserver`).
2. **Aparece y desaparece sin avisar.** Es un `role="region"` que entra y sale del DOM según el
   carrito; un lector de pantalla no se entera de que hay un pedido. **Arreglo:** que el conteo
   viva en un `aria-live="polite"`, o anunciar «Agregado: 2 × Chinola con crema» al tocar el
   stepper. Es una línea de código y cambia la experiencia entera.
3. **Z-index 60 sobre una cabecera pegajosa de 50.** Correcto hoy, pero deja constancia en el
   código: si entra cualquier capa nueva (modal, aviso de cookies), hay que mantener la escala.

### 11.4 Riesgos que ya estaban y siguen

1. **La marquesina de sabores** se mueve indefinidamente y solo se pausa con el ratón encima.
   WCAG 2.2.2 pide un mecanismo de pausa para movimiento de más de 5 s. Con movimiento reducido
   no se anima; **falta una pausa accesible por teclado**. Al ser decorativa y duplicar el menú,
   la vía barata es aceptarlo documentando el riesgo; la correcta es un botón de pausa pequeño.
2. **El selector de favoritos usa `aria-pressed` en cinco botones** que son un grupo excluyente.
   Funciona y se anuncia, pero el patrón canónico sería `radiogroup` o `tablist`. **No lo
   cambies sin probarlo con lector de pantalla.**

---

## 12. Checklist antes de dar cualquier pantalla por terminada

- [ ] ¿Está el **toldo a rayas** debajo de la cabecera y **al menos un festón** entre secciones?
- [ ] ¿Hay **al menos una palabra en Instrument Serif itálica fresa** en el titular principal?
- [ ] ¿Alterna el fondo `--leche` → `--rosa`/`--crema`, en vez de dejar todo blanco?
- [ ] ¿Aparece el **arco** o la **polaroid** en algún punto de la vista? (hoy solo quedan tres
      arcos en todo el sitio: no dejes que bajen de ahí — P-28)
- [ ] ¿Todos los colores salen de `variables.css` y **ningún hex está suelto** en un CSS Module?
- [ ] ¿Ningún `h1/h2/h3` lleva `font-weight` distinto de 400?
- [ ] ¿Todo control llega a **44px** de alto y tiene foco visible? ¿Y es un control de verdad y
      no un `<li tabindex="0">`?
- [ ] ¿Cada animación está dentro de `prefers-reduced-motion: no-preference`?
- [ ] ¿La barra flotante **no tapa** el final del contenido ni el pie?
- [ ] ¿Hay **contenido de ejemplo realista** (sabores y textos reales), y no `lorem` ni huecos
      grandes vacíos?
- [ ] ¿Esta pantalla **podría ser la de cualquier otra heladería**? Si sí, le falta festón,
      falta itálica o falta foto.

---

## Apéndice A — CSS muerto del canvas (**no lo implementes**)

Reglas presentes en los archivos cuyo HTML ya no existe. Son restos de versiones anteriores que
quedaron al editar el canvas; copiarlas a producción sería arrastrar peso muerto.

| Archivo | Reglas muertas | Qué eran |
|---|---|---|
| **FinalMenu** | **`.tanda`, `.tanda h3`, `.tanda p`, `.tanda__sello`** y su media query de 760px | La tarjeta «Arma tu tanda» completa, con su sello del logo |
| FinalMenu | `.llamada*` (8 reglas) | La banda de llamada final, que el Menú perdió |
| FinalMenu | `.fila__puntos`, `.fila__precio`, `.fila__pie`, `.cat--alt .fila__puntos` | La línea punteada y el precio de la fila |
| FinalMenu | `.fila--off` (3 reglas) | El estado «Agotado» |
| FinalMenu | `.fmt__precio`, `.fmt__precio small` | El precio grande de cada formato |
| FinalMenu | `.cat__sello`, `.cat--inv .cat__sello` y su variante móvil | Un disco blanco girado superpuesto a la foto de categoría |
| FinalMenu | `.cat--sf .cat__in`, `.cat--sf .cat__txt`, `.cat--sf .lista` | Un layout de categoría «sin foto» que nunca se aplica |
| FinalMenu | `.mp__pre`, `.mp__total` | Precio por línea y total: vivos en el HTML pero **nunca renderizados** mientras `PRECIOS` esté vacío |
| FinalMenu | `.fila__pedir svg` | El botón usa un `<b>+</b>`, no un SVG |
| **FinalContacto** | **`.campos`, `.campo`, `.campo input/select/textarea`, `.campo ::placeholder` (`#8D757B`), `.lbl`** | El formulario de 5 campos |
| **FinalContacto** | **`.ped`, `.ped__nom`, `.ped__der`, `.ped__pre`, `.ped__cant`, `.ped__vacio`, `.ped__total`** | Un carrito a medio portar desde el Menú, **sin HTML en ningún momento** |
| FinalContacto | `.llamada*`, `.chero__arco` (sobrescrito por `--sello`), `.chero__sello` | Banda de llamada y foto de cabecera |
| FinalContacto | `.arco`, `.sec--rosa` | Declarados y sin uso en esta vista |
| **FinalInicio** | **`.sabor__precio`, `.sabor[aria-pressed="true"] .sabor__precio`** | El precio del sabor en el selector de favoritos |
| FinalInicio | `@keyframes f-gira`, `.hero::before` (`display: none`) | Rotación y círculo rosa decorativo |
| FinalNosotros | `.arco` (sobrescrito en el único sitio que lo usa), `.sec--crema` sí se usa | — |

**Regla práctica:** si una clase no aparece en el `class=` de ninguno de los cuatro HTML, no
entra en `src/`. Las únicas excepciones razonables son `.fila--off` (si se decide conservar el
estado agotado, P-29) y el bloque de precio (si se decide publicarlos, P-26).

---

## 13. Registro

| Versión | Fecha | Cambios |
|---|---|---|
| 1.x | 2026-10 | Direcciones exploratorias (Sello de Colmado, Calco de Valentino, Azul Aviador, Vitrina de Menta). Descartadas y borradas del repositorio el 2026-10-15 |
| 2.0.0 | 2026-10-14 | Primera documentación de la Versión final, por **inspección visual en navegador**: hex estimados ópticamente y nombres de token propuestos |
| 3.0.0 | 2026-12-15 | **Reescritura completa desde los 4 archivos HTML+CSS reales del canvas.** Tokens exactos, tipografía confirmada (Instrument Serif Italic), escala con los `clamp()` literales, inventario de componentes y estados de las 4 vistas, contraste recalculado, se cierran 17 preguntas y se abren 3 (P-23 a P-25) |
| **4.0.0** | **2026-12-20** | **Resincronización con el canvas tras la edición del cliente.** La dirección visual no cambió (los 11 tokens, las 3 tipografías, el toldo, el festón, los radios, las sombras y todas las animaciones se verificaron idénticos, §0.3). Cambió el negocio y el flujo: **catálogo de 10 a 11 sabores** con nombres nuevos y reparto 4/4/3 (§6.2.4); **precios retirados de toda vista pública** y marcados como pendiente de negocio, no como decisión (§6.2.6, P-26); **vuelve el pedido con carrito** —stepper, barra flotante, `localStorage`, mensaje de WhatsApp armado— revirtiendo la retirada que el SRS §7.2 daba por cerrada (§5.6, §5.7, §8); **desaparecen** «La carta», los chips de filtro, «Arma tu tanda», el estado «Agotado» y el formulario de Contacto; **se reestructuran** el Menú (3 secciones por categoría con foto intercambiable), Nosotros (historia a una columna + sección nueva «Lo que no cambia») y Contacto (remisión al Menú + vías en lista); **`.pcab` se sustituye por la cabecera partida `.split`** en las 3 vistas interiores (§5.3); el pie pierde el horario, gana 4 datos de pedido y **corrige el handle de Instagram** a `@larecetadelabuelo.rd` (§5.10); todo el sitio embudea a `/menu#tu-pedido` (§8.1). Se cierran 6 preguntas de otra manera (§10.2) y se abren 7 nuevas (P-26 a P-32). Se añaden el **Apéndice A de CSS muerto** y tres puntos de accesibilidad nuevos (§11.2.2, §11.3) |
