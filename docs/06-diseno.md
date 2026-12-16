# 06 — Diseño (fuente de verdad)

**Proyecto:** La Receta del Abuelo — Helados artesanales, Santo Domingo
**Fecha de esta versión:** 2026-12-15
**Versión del documento:** 3.0.0 (reescritura completa desde el código real del canvas)

---

## 0. Fuente de verdad

> **Esta es la ★ Versión final aprobada por el cliente** en el canvas de diseño
> (artifact «La Receta del Abuelo — Vistas», página **«★ Versión final»**), extraída el
> **2026-12-15** a cuatro archivos HTML con su CSS completo:
> `FinalInicio`, `FinalMenu`, `FinalNosotros`, `FinalContacto`.
>
> Todo lo que hay abajo está **leído del CSS y del HTML reales**, no estimado a ojo.
> Donde digo un hex, un `clamp()` o un `px`, está literal en el archivo. Donde propongo algo
> que no existe todavía, lo marco **(propuesta)**.
>
> Cuando este documento y cualquier otro (`01`, `03`, `04-srs`, `05-roadmap`, `07-*`) se
> contradigan, **gana este**. Lo que queda desalineado está listado en §9.

**Qué reemplaza esta versión.** La v2 de este documento (2026-10-14) describía la misma
dirección visual pero con **hex estimados ópticamente** desde capturas: `#3D1620`, `#B23457`,
`#FBF5EC`, `#F6DDE2`, `#F2E6D6`… y nombres de token inventados (`--vino-tinta`, `--rosa-hover`,
`--rosa-palido`, `--arena`, `--texto`, `--texto-suave`). **Ninguno de esos nombres ni de esos
hex existe en el diseño real.** Los reales están en §2.1. La tabla de equivalencias para migrar
documentos viejos está en §9.1.

### 0.1 Concepto en una línea

**Una heladería de barrio de las de antes:** toldo a rayas sobre la cabecera, vitrinas en forma
de arco, bordes festoneados entre secciones, sellos de la casa y la paleta "Fresa" que eligió
el cliente. Cálido, familiar, sin estridencias; la fruta y la foto mandan, el tipo acompaña.

### 0.2 Fiabilidad de los datos de este documento

| Aspecto | Fiabilidad |
|---|---|
| Colores, tipografías, radios, sombras, transiciones, breakpoints | **Exacto** — leído del `:root` y de las reglas CSS |
| Estructura de secciones y textos literales | **Exacto** — leído del HTML |
| Datos de catálogo (10 sabores, precios, categorías) | **Exacto** — leído del bloque de datos del canvas |
| Ratios de contraste de §2.3 | **Calculados** por mí sobre los hex reales (fórmula WCAG 2.1) |
| Fotografías | Referenciadas como blobs del canvas; hay que mapearlas a archivos reales (§7) |

---

## 1. La dirección en una línea

Fondo **leche** casi blanco con tinte cálido, titulares en **Young Serif** color **vino**,
una palabra de acento en **Instrument Serif itálica** color **fresa**, cuerpo en **Figtree**,
y el **festón** (borde de semicírculos) como elemento firma que cose una sección con la
siguiente. Nada de tarjeta blanca flotando sobre gris, nada de Inter, nada de negro puro.

---

## 2. Color

### 2.1 Tokens (los once reales)

Copiar tal cual a `src/styles/variables.css`.

| Token | Hex / valor | Rol real en el diseño |
|---|---|---|
| `--leche` | `#FFF9F4` | Fondo base de todo el sitio; fondo de la barra de navegación; relleno de botón `--btn--leche`; fondo de los números de paso y de las tarjetas de formato |
| `--rosa` | `#FBE7E9` | Fondo alterno suave: sección "Como en la casa", banda de encabezado de vistas interiores, misión/visión; aro del logo; fondo del ícono de las vías de contacto; fondo de respaldo de fotos mientras cargan |
| `--rosa-2` | `#F4D2D8` | Bordes y detalles rosados: filete interior de la carta, línea punteada entre nombre y precio, borde de los chips, borde de los campos de formulario, aro de la miniatura circular, separador dashed |
| `--crema` | `#F8EEE2` | Fondo cálido de sección: "Tres formas de llevártelo" (Menú) y "Tu pedido en tres pasos" (Contacto) |
| `--fresa` | `#B3304C` | **Acento.** Botones sólidos, precios, palabra itálica de acento, subrayado del nav activo, anillo de foco, rayas del toldo, chip activo, banda de llamada final |
| `--fresa-osc` | `#8C2139` | Estado hover del botón sólido y del texto sobre fondo claro |
| `--vino` | `#3E1A24` | Color de texto por defecto, titulares, fondo de la barra de aviso, fondo del pie, fondo de la cinta de sabores y de la tarjeta "Arma tu tanda" |
| `--gris` | `#6B5157` | Texto secundario: párrafos de apoyo, descripciones, etiquetas, breadcrumb, pie de tarjetas |
| `--blanco` | `#FFFFFF` | Texto sobre fresa y sobre vino; superficie de la carta, de las tarjetas de vía y del formulario; marco de la polaroid |
| `--linea` | `rgba(62,26,36,.13)` | Separadores de 1px dentro de listas (favoritos, "Como en la casa") |
| `--ancho` | `1200px` | Ancho máximo del contenedor `.cont` |

**Nota:** `--ancho`, `--r` y `--sombra` viven en el mismo `:root` aunque no sean color; se
documentan en §4.5.

**Variación entre páginas: ninguna.** Los cuatro archivos tienen el `:root` byte a byte
idéntico. Lo único que cambia entre páginas es **qué bloques de componente se incluyen**
(Contacto no trae `.arco` ni `.sec--rosa`; Inicio no trae `.pcab` ni `.chip`; etc.). El set de
tokens es uno solo y es el de arriba.

### 2.2 Reglas de uso

1. **El fondo por defecto es `--leche`.** El ritmo de la página se hace alternando
   `--leche` → `--rosa` → `--leche` → `--crema`, nunca con gris.
2. **`--fresa` es acento, no fondo de lectura.** Se usa en superficies pequeñas (botones,
   precios, una palabra) y en **una sola banda grande por página**: la llamada final.
3. **Los textos nunca van en negro.** Primario `--vino`, secundario `--gris`.
4. **`--vino` como fondo** solo en tres sitios y siempre a todo el ancho: barra de aviso,
   cinta de sabores y pie. Es lo que le da "peso" a la página arriba y abajo.
5. **`--rosa-2` no se usa como relleno**, solo como borde/filete/punteado. Es demasiado claro
   para llevar texto encima.
6. **Nunca se mezcla `--rosa` con `--crema` en secciones contiguas** sin un festón en medio:
   son dos cálidos muy próximos y el salto se ve sucio.

### 2.3 Contraste (WCAG 2.1 AA) — calculado sobre los hex reales

| Combinación | Ratio | Veredicto |
|---|---|---|
| `--vino` sobre `--leche` | **14,6 : 1** | AAA. Titulares y cuerpo |
| `--vino` sobre `--rosa` | **12,8 : 1** | AAA |
| `--vino` sobre `--crema` | **13,3 : 1** | AAA |
| `--gris` sobre `--leche` | **6,8 : 1** | AAA para texto grande, AA cómodo para cuerpo |
| `--gris` sobre `--rosa` | **6,0 : 1** | AA |
| `--gris` sobre `--crema` | **6,2 : 1** | AA |
| `--gris` sobre `--blanco` | **7,1 : 1** | AAA |
| `--fresa` sobre `--leche` | **5,8 : 1** | AA. Precios, enlaces, palabra de acento |
| `--fresa` sobre `--rosa` | **5,1 : 1** | AA incluso a tamaño de cuerpo |
| `--fresa` sobre `--crema` | **5,3 : 1** | AA |
| `--blanco` sobre `--fresa` | **6,1 : 1** | AA. Texto de botón |
| `#E9CFD5` sobre `--vino` (pie) | **10,4 : 1** | AAA |
| `#F6DCE1` sobre `--vino` (aviso) | **11,8 : 1** | AAA |
| `rgba(233,207,213,.75)` sobre `--vino` (línea legal del pie, 14px) | **6,5 : 1** | AA |
| `rgba(255,255,255,.88)` sobre `--fresa` (párrafo de la llamada, 18px) | **5,1 : 1** | AA |
| `#FFD9DF` sobre `--fresa` (itálica dentro de la llamada) | **4,7 : 1** | AA normal; sobra para su tamaño (≥32px) |
| Anillo de foco `--fresa` sobre `--leche` | **5,8 : 1** | Pasa el 3:1 de componentes |

**El comentario del CSS dice "blanco encima 5,9:1" y "`--gris` 6:1 sobre leche".** Mis cálculos
dan 6,1 y 6,8. La diferencia es irrelevante (ambos pasan cómodamente), pero el valor bueno es
el de esta tabla.

**Dos puntos que NO pasan y hay que arreglar en implementación** — ver §11.2.

### 2.4 Colores literales fuera del set de tokens

Aparecen escritos a mano en el CSS. **Recomendación: convertirlos en tokens** al pasar a
`variables.css`, porque si no se repiten sueltos por los CSS Modules (RNF-47 lo prohíbe).

| Hex literal | Dónde | Token propuesto |
|---|---|---|
| `#F6DCE1` | Texto de la barra de aviso sobre vino | `--rosa-aviso` |
| `#E9CFD5` | Texto del pie sobre vino | `--rosa-pie` |
| `#FFD9DF` | Palabra itálica dentro de la banda de llamada (sobre fresa) | `--rosa-sobre-fresa` |
| `#FFB9C6` | Palabra itálica dentro de "Arma tu tanda" (sobre vino) | `--rosa-sobre-vino` |
| `#FFF3F5` | Fondo de hover/foco de una fila de la carta | `--rosa-hover-fila` |
| `#9C8489` | Color de `::placeholder` en el formulario | `--gris-placeholder` (ver §11.2) |

### 2.5 Fondos por sabor (selector de favoritos del Inicio)

El selector "¿Cuál es el tuyo?" **cambia el color de fondo de toda la sección** según el sabor
activo, con una transición de `background-color .8s ease`. Estos cinco pasteles **son dato, no
token**: viven junto al sabor, igual que su foto y su precio.

| Sabor | Fondo de sección |
|---|---|
| Chinola | `#FBF3D9` |
| Fresa del campo | `#FCE4E8` |
| Coco criollo | `#F4EFE7` |
| Dulce de leche | `#F6E6D3` |
| Morir soñando | `#FCEAD9` |

Los cinco son lo bastante claros para que `--vino` y `--gris` encima sigan pasando AA
(el más oscuro, `#F6E6D3`, da ~12,8:1 con vino y ~6:1 con gris).

---

## 3. Tipografía

Carga única, en las cuatro páginas:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700&family=Instrument+Serif:ital@1&family=Young+Serif&display=swap" rel="stylesheet">
```

### 3.1 Display — Young Serif (CONFIRMADO)

```css
--display: "Young Serif", Georgia, "Times New Roman", serif;
```

**Concepto en una línea:** una serif de remates gruesos y poco contraste, que se lee como
rótulo pintado a mano más que como libro.

Usada en: `h1`, `h2`, `h3`, nombre de marca, precios, nombres de sabor, cifras de formato,
nombres de la cinta de sabores, y el dato grande de las vías de contacto.

**Restricción dura (RES-09):** Young Serif existe **solo en peso 400 y sin itálica**. La
jerarquía se hace con **tamaño y color**, nunca con `font-weight`. Todos los `h1/h2/h3` llevan
`font-weight: 400` explícito para que ningún navegador la finja en negrita.

Reglas base reales:

```css
h1,h2,h3{ margin:0; font-family:var(--display); font-weight:400; line-height:1.08;
          color:var(--vino); text-wrap:balance; letter-spacing:-.01em; }
h3{ line-height:1.2; }
```

### 3.2 Texto / UI — Figtree (CONFIRMADO)

```css
--texto: Figtree, "Segoe UI", Helvetica, Arial, sans-serif;
```

Pesos cargados: **400, 500, 600, 700**. Uso real:

| Peso | Dónde |
|---|---|
| 400 | Cuerpo, descripciones, campos de formulario |
| 500 | Enlaces del nav |
| 600 | Botones, chips, etiquetas de formulario, `<b>` del aviso y del pie, enlaces con flecha |
| 700 | Títulos de columna del pie (14px, mayúsculas, `letter-spacing: .06em`) |

Base del documento: `font-size: 17px; line-height: 1.6; -webkit-font-smoothing: antialiased`.

### 3.3 Itálica de acento — Instrument Serif Italic (RESUELTO)

**La pregunta P-09 está cerrada, y no como decía el SRS.** No es oblicua sintética y **no es
Fraunces**: es **Instrument Serif en itálica real**, cargada solo en ese estilo (`ital@1`).

```css
--italica: "Instrument Serif", Georgia, serif;

em.it{ font-family:var(--italica); font-style:italic; font-weight:400;
       color:var(--fresa); letter-spacing:0; font-size:1.08em; }
```

**Concepto en una línea:** una itálica de verdad, un pelín más grande que lo que la rodea, que
hace que la palabra parezca escrita a mano dentro del rótulo.

Se usa de dos formas:

1. **Una palabra o frase dentro de un titular**, en `--fresa`: «la *receta* del Abuelo»,
   «como en la casa», «de la casa», «de cada tanda», «lo coordinamos», «cuál quieres»,
   «este fin de semana», «del Abuelo», «visión», «tres pasos», «llevártelo», «pedido».
   Sobre fondo fresa cambia a `#FFD9DF`; sobre fondo vino, a `#FFB9C6`.
2. **Como voz propia de elementos pequeños**, siempre en `--fresa`: números romanos de "Como
   en la casa" (34px), números de paso (28px), epígrafe "los favoritos de la casa" (22px),
   pie de foto de la polaroid (19–20px), etiqueta "La más pedida" de la carta (18px),
   títulos de categoría de la carta (32–38px), y los títulos "Misión"/"Visión" (30–40px).

**Regla:** `em.it` nunca es un enlace ni un botón; es decoración tipográfica dentro de texto.
Se marca con `<em class="it">` para que el cambio de técnica sea una sola regla CSS.

### 3.4 Escala real (medida, no derivada)

Todos los tamaños son los `clamp()` literales del CSS. **Cierra P-22.**

| Rol | Familia | Tamaño real |
|---|---|---|
| `h1` | Young Serif 400 | `clamp(42px, 6.2vw, 80px)` · `line-height: 1.08` |
| `h2` | Young Serif 400 | `clamp(32px, 4.2vw, 52px)` |
| `h2` de la carta / del formulario | Young Serif 400 | `clamp(36px,4vw,50px)` / `clamp(28px,3vw,36px)` |
| `h2` de "Los favoritos" | Young Serif 400 | `clamp(36px, 4.4vw, 58px)` |
| `h3` | Young Serif 400 | `clamp(22px, 2vw, 26px)` · `line-height: 1.2` |
| `h3` de "Arma tu tanda" | Young Serif 400 | `clamp(28px, 3vw, 38px)` |
| Nombre de sabor (carta) | Young Serif 400 | `clamp(23px, 2.2vw, 27px)` |
| Nombre de sabor (selector del Inicio) | Young Serif 400 | `clamp(24px, 2.6vw, 34px)` |
| Precio (carta) | Young Serif 400 | `clamp(22px, 2vw, 25px)` |
| Precio de formato | Young Serif 400 | `34px` |
| Nombres de la cinta de sabores | Young Serif 400 | `clamp(22px, 2.4vw, 30px)` |
| Nombre de marca (header) | Young Serif 400 | `21px` · `line-height: 1.05` |
| Dato grande de vía de contacto | Young Serif 400 | `24px` |
| Cuerpo base | Figtree 400 | `17px` · `line-height: 1.6` |
| Párrafo de apoyo de cabecera | Figtree 400 | `clamp(17px, 1.4vw, 19px)` · color `--gris` |
| Subtítulo del hero | Figtree 400 | `clamp(18px, 1.5vw, 20px)` |
| Descripción de la carta | Figtree 400 | `17px` · `line-height: 1.55` · `max-width: 560px` |
| Botón | Figtree 600 | `16px` (nav: `15px`) |
| Chip | Figtree 600 | `15px` |
| Enlace del nav | Figtree 500 | hereda 17px |
| Barra de aviso / breadcrumb / legal del pie | Figtree 400 | `14px` |
| Títulos de columna del pie | Figtree 700 | `14px` mayúsculas, `letter-spacing: .06em` |
| Línea secundaria de la marca | Figtree 400 | `13px` |
| Misión / Visión (cuerpo) | **Young Serif 400** | `clamp(20px, 1.8vw, 24px)` · `line-height: 1.45` |

**Mínimo absoluto: 13px.** Nada por debajo.

**Detalle a respetar:** el cuerpo de Misión/Visión va en **Young Serif**, no en Figtree. Es la
única excepción deliberada: hace que esos dos párrafos se lean como una declaración y no como
texto corrido.

---

## 4. Elemento firma y geometría de marca

### 4.1 El toldo a rayas (firma principal, aparece en las 4 vistas)

Cuelga del borde inferior de la cabecera pegajosa, de borde a borde. Rayas de 40px alternando
`--fresa` y `--leche`, con el borde inferior recortado en festón de 40px de paso. **Todo con
`mask` CSS, cero imágenes.**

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

### 4.2 El festón (une una sección con la siguiente)

Fila de semicírculos del color de la sección vecina, **22px de alto y 44px de paso**
(ojo: el SRS viejo decía 24/16px; lo real es 44×22). Dos variantes según hacia dónde muerde:

```css
.feston{ height:22px; background:var(--c, var(--rosa));
  mask: radial-gradient(circle at 50% 100%, #000 21px, transparent 22px) 0 0/44px 22px repeat-x; }
.feston--abajo{
  mask: radial-gradient(circle at 50% 0,   #000 21px, transparent 22px) 0 0/44px 22px repeat-x; }
```

**Cómo se usa de verdad (es un patrón, no un adorno suelto):**

- El color se pasa con la custom property `--c` en el `style` del elemento.
- `.feston` (sin modificador) **anuncia** la sección que viene: va fuera de ella, pintado con
  el color de la que sigue, con `margin-bottom:-1px` para que no quede costura.
- `.feston--abajo` **cierra** la sección que acaba de terminar, con `margin-top:-1px`.
- Cuando el fondo de arriba no es `--leche`, el festón se envuelve en un `div` con ese fondo:
  `<div style="background: var(--crema)"><div class="feston" style="--c: var(--fresa)">`.
- Siempre `aria-hidden="true"`.

Festones presentes: Inicio 3, Menú 3, Nosotros 3, Contacto 2.

### 4.3 La foto en arco (vitrina)

```css
.arco{ border-radius: 999px 999px var(--r) var(--r); overflow:hidden; background:var(--rosa); }
```

Arriba redondo completo, abajo 18px: la silueta de una vitrina o una bóveda. Relación de
aspecto `4/5`. Sombra larga y baja: `0 40px 80px -46px rgba(62,26,36,.7)`.
Usada en el hero, en "Como en la casa" y en la historia de Nosotros. **Cierra la parte de P-22
sobre el radio del arco.**

### 4.4 La polaroid del Abuelo Chío

Foto superpuesta en la esquina inferior izquierda del arco, girada −5°, marco blanco con
padding `10px 10px 0` y pie de foto en itálica: «el Abuelo Chío». Sombra
`0 22px 40px -18px rgba(62,26,36,.55)`. Ancho `clamp(150px,16vw,196px)` en Inicio,
`clamp(140px,15vw,180px)` en Nosotros.

Es el gesto humano de la marca: **la cara del Abuelo aparece en las dos vistas donde se cuenta
la historia**, nunca recortada en círculo, siempre como foto impresa.

### 4.5 Radios, sombras, espaciado y movimiento

| Token / valor | Qué es |
|---|---|
| `--r: 18px` | Radio base: tarjetas, tarjeta "Arma tu tanda", formatos, formulario, vías de contacto, parte baja del arco |
| `999px` | Pill: botones, chips, etiquetas, avatares de red social, dato de la tanda |
| `28px` | Radio de la hoja de la carta |
| `36px` | Radio del marco de la escena de favoritos |
| `12px` | Radio de los campos de formulario |
| `6px` | Radio del anillo de foco |
| `--sombra` | `0 1px 2px rgba(62,26,36,.06), 0 24px 48px -32px rgba(62,26,36,.45)` — dos capas: un contacto nítido de 1px y una sombra muy difusa y desplazada. **Nunca sombra dura** |
| Sombra de hover de tarjeta | `0 1px 2px rgba(62,26,36,.06), 0 36px 60px -32px rgba(62,26,36,.5)` |
| Sombra del arco | `0 40px 80px -46px rgba(62,26,36,.7)` |
| Sombra de la carta | `inset 0 0 0 10px #fff, inset 0 0 0 11px var(--rosa-2), 0 30px 70px -48px rgba(62,26,36,.55)` — el doble filete de papel se hace con `inset`, no con `border` |

**Contenedor y ritmo vertical**

```css
.cont{ width:100%; max-width:var(--ancho); margin-inline:auto; padding-inline:clamp(18px,4vw,40px); }
.sec { padding: clamp(72px,9vw,120px) 0; }
```

Otros ritmos reales: hero `clamp(48px,6vw,84px)` arriba / `clamp(72px,8vw,110px)` abajo;
banda de llamada `clamp(56px,7vw,88px)`; cabecera interior `clamp(56px,7vw,96px)` /
`clamp(48px,6vw,80px)`; carta `clamp(56px,7vw,96px)` / `clamp(80px,9vw,120px)`; pie
`72px` arriba.

**Breakpoints reales:** `900px` (el principal: casi todas las rejillas de 2 columnas pasan a 1,
el nav se reordena), `820px` (llamada y misión/visión), `760px` ("Arma tu tanda"),
`560px` (pie a 1 columna, campos a 1 columna, filas de la carta compactas).

**Movimiento**

| Animación | Valor |
|---|---|
| Curva de entrada | `cubic-bezier(.2,.7,.2,1)`, `.8s` |
| Escalonado de entrada | `.a1`–`.a5` con delays `.05s / .15s / .27s / .39s / .51s` |
| Foto del hero | `f-foto 1.1s` (sube 40px y escala de .96 a 1) |
| Polaroid | `f-polaroid 1.1s` con delay `.8s`, llega girando de −14° a 0° con rebote |
| Revelado al hacer scroll | `.rv` con `animation-timeline: view()` dentro de `@supports`; rango `entry 0% cover 25%`, escalonado por `:nth-child` |
| Cinta de sabores | `f-cinta 38s linear infinite`, pausa en hover |
| Transiciones de UI | `.25s` en color/fondo, `.2s` en `translate`, `.35s` en tarjeta, `.7s` en cambio de foto, `.8s` en el fondo de sección |
| Hover/active de botón | `translate: 0 -2px` / `0 1px` |

**Todas las animaciones están dentro de `@media (prefers-reduced-motion: no-preference)`.** Con
movimiento reducido no hay entradas, ni revelados, ni marquesina, ni autoplay, ni rebote de
botón. El `keyframe` `f-gira` está declarado pero no se usa: **no lo implementes**.

---

## 5. Componentes transversales

### 5.1 Barra superior de aviso

Franja `--vino` a todo el ancho, texto `#F6DCE1` a 14px, centrada, `min-height: 38px`, con dos
bloques que envuelven en móvil:

> **Solo por encargo** · se prepara cuando nos escribes  ·  WhatsApp **829-598-0857**

Las partes en negrita van en `--blanco` peso 600. **Presente en las 4 vistas, siempre la
primera del documento.**

### 5.2 Cabecera

`position: sticky; top: 0; z-index: 50`, fondo `--leche`, fila de `min-height: 86px`, y el
toldo (§4.1) colgando debajo. De izquierda a derecha:

1. **Marca**: logo circular de 54px con `box-shadow: 0 0 0 3px var(--rosa)` como aro, nombre
   «La Receta del Abuelo» en Young Serif 21px y la línea «Helados artesanales · Santo Domingo»
   en Figtree 13px `--gris`. Todo el bloque es un enlace a Inicio.
2. **Nav**: Inicio · Menú · Nosotros · Contacto. Figtree 500, `min-height: 44px`, padding 16px.
3. **Botón "Pedir"** con ícono de WhatsApp, pill, `min-height: 46px`.

**Estados del nav (cierra P-10):**

| Estado | Qué pasa |
|---|---|
| Reposo | Texto `--vino`, sin subrayado |
| Hover | Subrayado de 2px `--fresa` que crece de izquierda a derecha (`transform: scaleX(0→1)`, `transform-origin: left`, `.3s`) |
| Activo | `aria-current="page"` + texto `--fresa` + el mismo subrayado ya desplegado |
| Foco | Anillo global `:focus-visible` |

**Móvil (≤900px, cierra P-11):** la fila envuelve, el nav pasa a `order: 3` ocupando el ancho
completo como **tira con scroll horizontal** (`overflow-x: auto`, `scrollbar-width: none`,
`white-space: nowrap`), y la línea secundaria de la marca se oculta. **No hay menú
hamburguesa ni panel desplegable** — decisión del diseño, cuatro enlaces caben.

### 5.3 Banda de encabezado de vista interior

`.pcab` — presente en Menú, Nosotros y Contacto (no en Inicio). Fondo **`--rosa`** (no existe
ningún "rosa pálido" aparte), centrada, y cierra con `.feston--abajo`. Contiene:

1. **Breadcrumb** `.migas`: `Inicio / [Vista]`, 14px `--gris`, con "Inicio" en `--fresa` peso
   600 como enlace real.
2. **`h1`** con la palabra de acento en itálica fresa.
3. **Línea de apoyo** `.pcab__sub`, `max-width: 620px`, centrada, `--gris`.
4. Solo en Menú: los chips de filtro (§5.4).

Textos literales:

| Vista | h1 | Línea de apoyo |
|---|---|---|
| Menú | El menú *de la casa* | Diez sabores, todos hechos por tandas pequeñas. Escoge el tuyo y lo coordinamos por WhatsApp. |
| Nosotros | La familia detrás *de cada tanda* | Una receta de casa, un abuelo con mucho humor y helado hecho sin prisa en Santo Domingo. |
| Contacto | Escríbenos y *lo coordinamos* | Trabajamos por encargo. Nos dices qué quieres y para cuándo, y lo dejamos listo. |

Entran escalonados con `.a1` (migas), `.a2` (h1), `.a3` (apoyo), `.a4` (chips).

**Nota de contraste:** con los tokens reales, `--fresa` sobre `--rosa` da **5,1 : 1**. La
restricción vieja de «solo a ≥16px y peso ≥600» **ya no aplica**: venía de un hex estimado mal.

### 5.4 Chips de filtro (solo Menú)

```css
.chip{ min-height:46px; padding:0 22px; border-radius:999px;
       border:1.5px solid var(--rosa-2); background:var(--leche); color:var(--vino);
       font:600 15px/1 var(--texto); }
```

| Estado | Qué pasa |
|---|---|
| Inactivo | Fondo `--leche`, borde `--rosa-2`, texto `--vino` |
| Hover | Borde y texto pasan a `--fresa` |
| Activo (`aria-pressed="true"`) | Fondo y borde `--fresa`, texto `--blanco`; el hover no lo cambia |
| Foco | Anillo global |

Son **botones con `aria-pressed`** dentro de un `role="group" aria-label="Filtrar sabores"`, no
enlaces. Las etiquetas llevan el conteo calculado: `Todos · 10`, `Frutales · 5`,
`Cremosos · 3`, `Especiales · 2`.

### 5.5 Ítem de la carta (sustituye a la "tarjeta de sabor")

**Cambio importante respecto al SRS:** en la Versión final **no hay rejilla de tarjetas de
producto**. El catálogo es una sola hoja de carta con filas. El CSS de la tarjeta (`.prod`)
sigue en el archivo pero **no se usa en ningún sitio**: es código muerto del canvas, no lo
implementes (§9.1).

Cada fila es un **enlace a Contacto** con `aria-label` propio, rejilla `84px / 1fr`:

1. **Miniatura circular** de 84px con doble aro: `0 0 0 3px #fff, 0 0 0 4px var(--rosa-2)`.
2. **Nombre** en Young Serif `clamp(23px,2.2vw,27px)`.
3. **Línea punteada** que rellena el hueco: `border-bottom: 2px dotted var(--rosa-2)`,
   `translate: 0 -6px`. Es el gesto de carta de restaurante de toda la vida.
4. **Precio** en Young Serif `--fresa`, `white-space: nowrap`.
5. **Descripción** 17px `--gris`, `max-width: 560px`.
6. **Pie**: etiqueta en itálica fresa cuando existe («La más pedida», «Favorito», «Intenso»,
   «De temporada», «Sin lactosa», «Nuevo», «Agotado hoy») + acción alineada a la derecha.

| Estado | Qué pasa |
|---|---|
| Reposo | La acción («Pedir →») está invisible: `opacity: 0; translate: -6px 0` |
| Hover / `:focus-visible` | Fondo `#FFF3F5` y la acción entra deslizando |
| Táctil (`@media (hover:none)`) | La acción se muestra siempre — **buena práctica: en móvil no existe el hover** |
| Agotado (`.item--off`) | Nombre y precio en `--gris`, nombre con `line-through` de 1px, foto con `grayscale(.8)`, y la acción cambia a «Avísame cuando vuelva» (también en el `aria-label`) |

**≤560px:** miniatura a 64px, rejilla `64px / 1fr`, padding reducido, descripción a 16px.

**Esto cierra P-14** (estado agotado: fila tachada + gris + «Avísame cuando vuelva») y **P-17**
(Zapote sigue agotado; el chip cuenta 10 porque cuenta el catálogo, no la disponibilidad).

### 5.6 Fallback cuando no hay foto (propuesta, no observada)

El diseño asume foto real en los 10 sabores y en todos los bloques. **No hay estado sin foto.**
Mientras falten fotos (P-18), la propuesta sigue siendo: foto genérica de producto en escala de
grises cálida con capa `--rosa` al 12 % y el nombre del sabor encima en Young Serif. **Nunca**
un bloque de color plano con inicial gigante. Es placeholder, no solución de producción.

### 5.7 Fila de "La carta"

Es lo mismo que §5.5 — en la Versión final la fila de la carta **es** el único formato de
producto. Se mantiene el número de sección para no romper las referencias de
`07-estructura-src.md`.

### 5.8 Botones y enlaces

```css
.btn{ display:inline-flex; align-items:center; justify-content:center; gap:10px;
      min-height:52px; padding:0 28px; border:0; border-radius:999px;
      background:var(--fresa); color:var(--blanco); font:600 16px/1 var(--texto);
      transition: background .25s, color .25s, box-shadow .25s, translate .2s; }
```

| Variante | Uso y estados |
|---|---|
| `.btn` (sólido) | Acción principal. Hover: `--fresa-osc` + `translate: 0 -2px`. Active: `translate: 0 1px`. Ícono SVG de 19px con `fill: currentColor` |
| `.btn--leche` | Mismo botón **sobre fondo fresa o vino**: fondo `--leche`, texto `--fresa`; hover a blanco + `--fresa-osc` |
| `.btn--borde` | Declarado (fondo transparente, `inset 0 0 0 1.5px var(--vino)`) pero **no usado en ninguna vista**. No lo construyas salvo que haga falta |
| `.nav .btn` | Versión compacta: `min-height: 46px`, padding 22px, 15px |
| `.enlace` | Enlace de texto con flecha: `--fresa`, peso 600, `min-height: 44px`; la flecha se desplaza `translate: 4px 0` en hover |

**No existe estado `:disabled`** en ningún botón del diseño. El único caso "no accionable" es
el sabor agotado, y se resuelve cambiando el texto de la acción, no deshabilitando (§5.5).

### 5.9 Pasos numerados

`.pasos` — rejilla `repeat(auto-fit, minmax(min(260px,100%), 1fr))`, `gap: 40px`. Cada paso:
círculo de 58px con fondo `--leche` y `box-shadow: inset 0 0 0 1.5px var(--fresa)` (borde
interior, no `border`), número en Instrument Serif itálica 28px `--fresa`; debajo `h3` y
párrafo `--gris`. Es un `<ol>`. Aparece en Inicio y en Contacto con el mismo contenido.

### 5.10 Cabecera de sección

`.cab` (`max-width: 660px`) y `.cab--c` (centrada). El `h2` lleva su palabra de acento; el
párrafo va a 16px de margen, `--gris`, `clamp(17px,1.4vw,19px)`.

### 5.11 Banda de llamada final

Fondo `--fresa` a todo el ancho, precedida siempre de un festón color fresa. Rejilla
`1fr auto` que pasa a 1 columna en ≤820px. Titular en blanco con la itálica en `#FFD9DF`,
párrafo en `rgba(255,255,255,.88)` a 18px y `max-width: 540px`, y un `.btn--leche` con ícono de
WhatsApp.

| Vista | Titular | Párrafo |
|---|---|---|
| Inicio | ¿Lo quieres para *este fin de semana?* | Escríbenos con los sabores y la cantidad, y lo coordinamos. Para tandas grandes, avísanos con 24 horas. |
| Menú | ¿Ya sabes *cuál quieres?* | Dinos el sabor, la cantidad y para cuándo. Te respondemos por WhatsApp. |
| Nosotros | Prueba la receta *del Abuelo* | Escríbenos con los sabores que te llamen la atención y te preparamos tu primera tanda. |

**Contacto no la lleva** — ya es la página de contacto.

### 5.12 Pie

**Cierra P-12: el pie existe y tiene contenido definido.** Fondo `--vino`, texto `#E9CFD5`,
padding `72px 0 0`. Rejilla `1.5fr 1fr 1.2fr` → `1fr 1fr` (≤900px, con la primera columna a
todo el ancho) → `1fr` (≤560px).

| Columna | Contenido |
|---|---|
| 1 | Marca (logo + nombre en blanco + «Helados artesanales»), descripción de 340px, y dos avatares redondos de 44px (Instagram, WhatsApp) con fondo `rgba(255,255,255,.08)` que pasa a `--fresa` en hover |
| 2 | **PÁGINAS** — los cuatro enlaces |
| 3 | **PEDIDOS** — horario de tres líneas, WhatsApp e Instagram, con la etiqueta en `--blanco` peso 600 |

Cierra con `.pie__base`: borde superior `rgba(255,255,255,.12)`, «La Receta del Abuelo ·
Helados artesanales por encargo» y «© 2026. Todos los derechos reservados.»

Datos de negocio literales, idénticos en las 4 vistas:

- **Lunes a viernes** · 9:00 AM – 7:00 PM
- **Sábado** · 9:00 AM – 4:00 PM
- **Domingo** · solo encargos coordinados
- **WhatsApp** · 829-598-0857
- **Instagram** · @larecetadelabuelo (`https://instagram.com/larecetadelabuelo`)

---

## 6. Las cuatro vistas

### 6.1 INICIO

Orden exacto de secciones:

#### 6.1.1 Hero

Rejilla `1.1fr / .9fr`, `gap: clamp(40px,6vw,88px)`, centrada verticalmente; 1 columna en
≤900px (texto primero).

- Izquierda: `h1` **«Helados hechos con la *receta* del Abuelo»**, subtítulo
  «Nuestra pasión es hacer el helado más fresco y más sano, tanda por tanda, con la receta que
  el Abuelo Chío lleva años repitiendo.» (`max-width: 520px`, `--gris`), y dos acciones:
  `.btn` **«Ver el menú»** → `/menu` y `.enlace` **«Pedir por WhatsApp»** → `/contacto`.
  **Cierra P-02.**
- Derecha: foto en arco `4/5` (vasitos con etiqueta de la marca) + polaroid del Abuelo Chío
  encima, abajo a la izquierda. El bloque tiene `padding: 0 0 60px 60px` para hacerle sitio a
  la polaroid; en ≤900px se centra.
- El círculo rosa decorativo `.hero::before` está **`display: none`**: existe en el CSS pero
  no se ve. No lo implementes.

#### 6.1.2 Cinta de sabores

Marquesina horizontal, fondo `--vino`, texto `--leche`, `padding: 20px 0`. Los **10 sabores**
en Young Serif `clamp(22px,2.4vw,30px)`, separados por un punto de 10px en `--fresa` con halo
`0 0 0 4px rgba(179,48,76,.3)`. El grupo está duplicado y el segundo es `aria-hidden` para que
el bucle de `translateX(-50%)` sea continuo. `role="region" aria-label="Nuestros sabores"`.
Se pausa en hover y no existe con movimiento reducido.

#### 6.1.3 Los favoritos — "¿Cuál es el tuyo?" (la pieza interactiva del sitio)

**Cierra P-01: funciona por hover Y por clic, con autoplay.** Rejilla `.95fr / 1.05fr`.

- **Izquierda:** epígrafe «los favoritos de la casa» (itálica fresa 22px), `h2` «¿Cuál es el
  tuyo?», y una lista de **5 sabores** separados por `1px solid var(--linea)`. Cada sabor es un
  `<button aria-pressed>` a todo el ancho, con `onClick` y `onMouseEnter` al mismo handler.
  Cierra con `.enlace` **«Ver los 10 sabores →»** hacia `/menu`.
- **Derecha:** `.escena` cuadrada con tres capas: un rectángulo `--leche` girado +5° detrás,
  un marco girado −2° con `border-radius: 36px`, y dentro las 5 fotos apiladas en absoluto; la
  activa pasa a `opacity: 1; scale: 1` y las demás a `opacity: 0; scale: 1.06`
  (`.7s` de opacidad, `1.2s` de escala). En ≤900px la escena sube a `order: -1`.

| Estado del sabor | Nombre | Precio | Descripción |
|---|---|---|---|
| Reposo | `opacity: .38` | invisible | colapsada (`grid-template-rows: 0fr`) |
| Hover | `opacity: .75` | invisible | colapsada |
| Activo (`aria-pressed="true"`) | `opacity: 1`, color `--fresa`, `translate: 8px 0` | visible | desplegada (`1fr`, transición `.45s`) |

El despliegue de la descripción usa la técnica `grid-template-rows: 0fr → 1fr`, que **anima
altura sin `max-height` mágico**. Buena práctica, cópiala tal cual.

**Autoplay:** avanza cada **4,5 s**; se apaga en cuanto el usuario toca o pasa por encima
(`manual: true`) y **no arranca** si `prefers-reduced-motion: reduce`.

**El fondo de toda la sección cambia al pastel del sabor activo** (§2.5) con `.8s ease`. El
festón que sigue va dentro de un envoltorio con ese mismo fondo para que la costura no se note.

Los cinco favoritos reales: Chinola RD$90, Fresa del campo RD$90, Coco criollo RD$90, Dulce de
leche RD$100, Morir soñando RD$95.

#### 6.1.4 Como en la casa

Fondo `--rosa`, entre dos festones. Rejilla `.85fr / 1.15fr`: foto en arco a la izquierda
(`max-width: 460px`), a la derecha `h2` **«Tanda por tanda, *como en la casa*»**, párrafo de
apoyo y una lista con **números romanos en itálica fresa de 34px**:

| | | |
|---|---|---|
| *i.* | Solo por encargo | No hay vitrina parada: se bate cuando nos escribes. |
| *ii.* | Diez sabores fijos | Todo el año, más los especiales que nos pidas con tiempo. |
| *iii.* | Nada en polvo | Sin colorantes, sin saborizantes, sin mezclas. Leche y fruta. |

#### 6.1.5 Como te llega

Fondo `--leche`, cabecera centrada **«Del congelador de casa *a tus manos*»** + «No tenemos
local de venta al paso. Todo se prepara por encargo, así que siempre te llega recién hecho.»,
y los tres pasos de §5.9: *Nos escribes* → *Coordinamos la tanda* → *Lo recoges o te lo
llevamos*.

#### 6.1.6 Banda de llamada final

§5.11. **Importante: la "banda de sabor destacado" con fondo arena y la "foto circular grande"
del final del Inicio (RF-14 y RF-15 del SRS) NO EXISTEN en la Versión final.** Se quitaron. El
enlace «Ver los 10 sabores →» que RF-14 les atribuía vive ahora dentro del selector de
favoritos (§6.1.3). Esto **cierra P-03 y P-05 por eliminación**.

### 6.2 MENÚ

1. **Banda de encabezado** (§5.3) con breadcrumb, `h1` y los 4 chips.
2. **Festón** de cierre.
3. **La carta** — `max-width: 920px` centrada. Hoja `.papel`: fondo blanco, radio 28px, doble
   filete por `inset` (§4.5), padding `clamp(32px,5vw,68px) clamp(20px,5vw,64px)`.
   - Título centrado **«La carta»** + «Precios por vasito de 8 onzas».
   - **Grupos por categoría**: el título va en itálica fresa `clamp(32px,3vw,38px)` **con una
     línea de `--rosa-2` a cada lado** (`::before`/`::after` con `flex: 1`). Orden fijo:
     Frutales → Cremosos → Especiales. Al filtrar, solo queda el grupo elegido.
   - Filas: §5.5.
   - Pie de la hoja: «Todo se hace por tandas pequeñas, sin colorantes ni mezclas en polvo.»
4. **"Arma tu tanda"** — tarjeta ancha fondo `--vino`, texto `--leche`, radio 18px, rejilla
   `1fr auto`. `h3` **«Arma tu tanda *con los sabores que quieras*»** (itálica en `#FFB9C6`),
   párrafo, y un `.btn--leche` **«Cotizar mi tanda»**. A la derecha, el **sello**: el logo en
   círculo de `clamp(120px,14vw,170px)` con `box-shadow: 0 0 0 6px rgba(255,255,255,.1)`. En
   ≤760px el sello sube (`order: -1`).
5. **"Tres formas de llevártelo"** — fondo `--crema`, cabecera centrada, y tres tarjetas
   `.formato` (fondo `--leche`, `inset 0 0 0 1.5px var(--rosa-2)` en vez de borde, radio 18px):

| Formato | Precio | Nota |
|---|---|---|
| Vasito de la casa | RD$85 *en adelante* | 8 onzas, tapa sellada y listo para llevar. |
| Paleta artesanal | RD$95 *c/u* | Hecha en molde, una por una. Mínimo 4 unidades. |
| Tanda por encargo | A consultar | Para tu ocasión, desde 20 unidades y con 24 h de aviso. |

6. **Banda de llamada** (§5.11).

**Catálogo real (10 sabores):**

| # | Sabor | Precio | Categoría | Etiqueta | Estado |
|---|---|---|---|---|---|
| 01 | Chinola | RD$90 | Frutales | La más pedida | Disponible |
| 02 | Coco criollo | RD$90 | Cremosos | Favorito | Disponible |
| 03 | Chocolate 70% | RD$100 | Cremosos | Intenso | Disponible |
| 04 | Mango banilejo | RD$95 | Frutales | De temporada | Disponible |
| 05 | Lechosa con lima | RD$85 | Frutales | Sin lactosa | Disponible |
| 06 | Dulce de leche | RD$100 | Cremosos | — | Disponible |
| 07 | Fresa del campo | RD$90 | Frutales | — | Disponible |
| 08 | Morir soñando | RD$95 | Especiales | Favorito | Disponible |
| 09 | Zapote | RD$90 | Frutales | Agotado hoy | **Agotado** |
| 10 | Habichuela con dulce | RD$110 | Especiales | Nuevo | Disponible |

El dato trae un campo `num` («N.º 01»…) que **no se muestra en ninguna parte** de la Versión
final: era para la tarjeta `.prod` descartada. No lo pintes.

### 6.3 NOSOTROS

La vista más corta (≈3100px de alto en el canvas). Cuatro bloques:

1. **Banda de encabezado** (§5.3) + festón.
2. **La historia** — rejilla `.9fr / 1.1fr`. Izquierda: foto en arco del Abuelo Chío
   sosteniendo un vasito de fresa + la polaroid encima (§4.4). Derecha: `h2` **«Todo empezó por
   una *receta de la casa*»** y **tres párrafos** de 18px `--gris`:
   - «La Receta del Abuelo nació en una cocina de Santo Domingo, con una receta que lleva años
     pasando de mano en mano en la familia. Nada de fórmulas raras: leche, fruta de verdad y
     paciencia.»
   - «El Abuelo Chío es la cara de todo esto. Él le pone el nombre, el humor y el gusto por
     hacer las cosas despacio. Por eso cada tanda sale pequeña: si no sabe como en casa, no
     sale.»
   - «Hoy lo preparamos por encargo. Nos escribes, elegimos juntos los sabores y te lo tenemos
     listo. Así de sencillo, como lo haría la familia.»

   **Cierra P-06** (la foto del círculo ya no es círculo: es arco + polaroid) y **P-07** (el
   texto es este, literal; si `negocio.json → historia.texto` dice otra cosa, manda este).
3. **Misión y visión** — fondo `--rosa`, cabecera centrada **«Misión y *visión*»**, y dos
   tarjetas `.mv__item` (fondo `--leche`, radio 18px, `--sombra`, padding
   `clamp(32px,4vw,52px)`) que pasan a 1 columna en ≤820px. El título va en **itálica fresa
   `clamp(30px,3vw,40px)`** y el cuerpo en **Young Serif** `clamp(20px,1.8vw,24px)` (§3.4).
   Textos completos en el archivo; son los dos párrafos de marca del negocio.
4. **Banda de llamada** (§5.11).

**No hay fotos del equipo, ni timeline, ni cifras.** La historia se cuenta con dos fotos y tres
párrafos.

### 6.4 CONTACTO

1. **Banda de encabezado** (§5.3) + festón.
2. **Dos columnas** `.95fr / 1.05fr` (1 columna en ≤900px): a la izquierda las **vías de
   contacto**, a la derecha el **formulario**.

**Vías de contacto** — cuatro tarjetas `.via` (fondo `--blanco`, radio 18px, `--sombra`,
padding 24px), cada una con un ícono de 22px `--fresa` dentro de un círculo de 52px fondo
`--rosa`. Estructura: etiqueta pequeña en Figtree 14px `--gris` (es un `h2`), dato grande en
Young Serif 24px, y nota de 15px `--gris`.

| # | Etiqueta | Dato | Nota |
|---|---|---|---|
| 1 | WhatsApp | 829-598-0857 | Es la vía más rápida. Te respondemos ahí mismo. |
| 2 | Instagram | @larecetadelabuelo | Ahí publicamos los sabores del momento y las tandas del día. + `.enlace` «Ver el Instagram →» |
| 3 | Zona de entrega | Santo Domingo, D.N. | Coordinamos entrega o recogida al confirmar el pedido. No hay local de venta al paso. |
| 4 | Horario para pedidos | — | Un `<dl>` de dos columnas: Lunes a viernes / 9:00 AM – 7:00 PM · Sábado / 9:00 AM – 4:00 PM · Domingo / Solo encargos coordinados |

**No hay mapa embebido.** La ubicación se resuelve con la tarjeta de "Zona de entrega" y el
ícono de pin. Coherente con que no hay local de venta al paso; si alguien pide un mapa, hay que
decirle que el diseño aprobado no lo lleva. **Cierra P-08.**

**Formulario** `.form` — fondo `--blanco`, radio 18px, `--sombra`, padding
`clamp(28px,4vw,44px)`. `h2` **«Haz tu *pedido*»** + «Llena esto y te escribimos por WhatsApp
para confirmar.» Rejilla de campos `1fr 1fr` → `1fr` en ≤560px:

| Campo | Tipo | Etiqueta | Placeholder / opciones |
|---|---|---|---|
| `f-nombre` | `text`, `autocomplete="name"` | Tu nombre | Ej. Ramona Díaz |
| `f-tel` | `tel`, `autocomplete="tel"` | WhatsApp | 809-000-0000 |
| `f-tipo` | `select` | ¿Qué quieres pedir? | Vasitos de la casa · Paletas artesanales · Tanda completa por encargo · Todavía no sé, quiero preguntar |
| `f-fecha` | `date` | ¿Para cuándo? | — |
| `f-msg` | `textarea` (ancho completo, `min-height: 130px`, `resize: vertical`) | Sabores y cantidades | Quiero 12 vasitos de chinola y coco para el sábado por la tarde, en Los Prados. |

Estilo de campo: `min-height: 52px`, padding `12px 16px`, radio 12px, borde
`1.5px solid var(--rosa-2)`, fondo `--leche`. **Al enfocar: borde `--fresa` y fondo blanco**
(y `outline: none`, porque el cambio de borde ya marca el foco).

Cierra con un `.btn` a ancho completo **«Enviar por WhatsApp»** con ícono, y la nota centrada
«Para tandas grandes, avísanos con 24 horas.»

3. **"Tu pedido en tres pasos"** — fondo `--crema`, los mismos tres pasos del Inicio (§5.9).
4. **Pie.** (Sin banda de llamada.)

**Todas las etiquetas son `<label for>` reales.** Ningún campo depende del placeholder para
saber qué es: buena práctica, mantenerla.

---

## 7. Mapeo de fotos

El canvas referencia las imágenes como blobs internos. Hay que resolverlas a archivos reales en
`public/` o `src/assets/` antes de construir. Las que se usan:

| Lugar | Contenido | Texto alternativo real |
|---|---|---|
| Logo (header, pie, sello de la tanda) | Logo circular | «Logo de La Receta del Abuelo» / «Sello de La Receta del Abuelo» |
| Hero, arco | Vasitos con etiqueta | «Vasitos de helado artesanal con la etiqueta de La Receta del Abuelo» |
| Hero + Nosotros, polaroid | El Abuelo Chío con gorra | «El Abuelo Chío con su gorra y la camiseta de La Receta del Abuelo» |
| Nosotros, arco | El Abuelo con un vasito de fresa | «El Abuelo Chío sosteniendo uno de sus vasitos de fresa» |
| "Como en la casa", arco | Vasitos tapados | «Vasitos recién tapados, listos para entregar» |
| Selector de favoritos (5) y carta (10) | Una foto por sabor | `alt=""` en la escena (decorativa, el texto ya está en el botón); en la carta, `alt=""` porque el enlace ya tiene `aria-label` |

**Siguen faltando las 7 fotos de sabor (P-18).** Mientras tanto, §5.6.

**Regla de `alt` del diseño:** si la foto está dentro de un control que ya se nombra solo
(`aria-label` del enlace de la carta, texto del botón del selector), la imagen va con `alt=""`.
Si es una foto de contenido (hero, historia), lleva `alt` descriptivo. Está bien aplicada en
los cuatro archivos; **no la "mejores" poniéndole alt a todo**: duplicarías el anuncio.

---

## 8. El pedido por WhatsApp

### 8.1 Comportamiento real en la Versión final

**Cambio importante respecto al SRS:** en la Versión final **ninguna fila de sabor abre
WhatsApp directamente**. Todas las acciones de catálogo (`Pedir`, `Avísame cuando vuelva`,
`Cotizar mi tanda`, los CTA de las bandas de llamada, el botón «Pedir» del header) apuntan a
**`/contacto`**, y es ahí donde el usuario elige vía: WhatsApp, Instagram o el formulario.

Es un flujo de **un solo embudo**, más simple de mantener y más honesto con un negocio que
trabaja por encargo: el sabor solo no basta, hacen falta cantidad y fecha.

### 8.2 Qué debe llevar el mensaje

Con el flujo real, hay dos mensajes posibles, no diez:

1. **Mensaje genérico** (botón «Pedir» del header, bandas de llamada, tarjeta de WhatsApp de
   Contacto): saludo + que viene de la web. Sin sabor.
2. **Mensaje del formulario** (botón «Enviar por WhatsApp»): compone nombre, teléfono, tipo de
   pedido, fecha y el texto libre de sabores y cantidades en un `wa.me` prellenado.

**Punto abierto nuevo (P-23):** el botón del formulario es `type="button"` y en el canvas no
hace nada. Hay que confirmar con el cliente si (a) abre `wa.me` con el mensaje compuesto —lo
que recomiendo, porque no necesita backend— o (b) envía a un servicio de formularios. El diseño
dice «te escribimos por WhatsApp para confirmar», lo que sugiere (a).

**Si se decide (a):** mantener el enlace de WhatsApp de la tarjeta de la vía 1 como salida sin
formulario, para quien no quiera llenar nada. Ya está así en el diseño.

### 8.3 Botón «Pedir» del header

Siempre visible, en las cuatro vistas, también en móvil (no se colapsa). `min-height: 46px`,
pill fresa, ícono de WhatsApp a la izquierda, texto «Pedir». **No hay botón flotante de
WhatsApp en ninguna vista** — cierra P-16 en negativo.

---

## 9. Impacto en los documentos y datos existentes

### 9.1 Tabla de migración de tokens (lo que hay que sustituir en todo documento viejo)

| Nombre viejo (no existe) | Hex viejo (estimado) | **Token real** | **Hex real** |
|---|---|---|---|
| `--vino` | `#3D1620` | `--vino` | `#3E1A24` |
| `--vino-tinta` | `#2E1015` | *(no existe)* | — |
| `--rosa` | `#B23457` | `--fresa` | `#B3304C` |
| `--rosa-hover` | `#9C2B4A` | `--fresa-osc` | `#8C2139` |
| `--crema` | `#FBF5EC` | `--leche` | `#FFF9F4` |
| `--rosa-palido` | `#F6DDE2` | `--rosa` | `#FBE7E9` |
| `--arena` | `#F2E6D6` | `--crema` | `#F8EEE2` |
| `--texto` | `#5A4A46` | `--gris` | `#6B5157` |
| `--texto-suave` | `#8A7A74` | `--gris` | `#6B5157` |
| `--blanco` | `#FFFFFF` | `--blanco` | `#FFFFFF` |
| `--linea` | `#E7D9C9` | `--linea` | `rgba(62,26,36,.13)` |
| *(no existía)* | — | `--rosa-2` | `#F4D2D8` |

**Ojo con dos trampas de esa tabla:** `--texto` ahora se llama `--texto` pero es **la familia
tipográfica de cuerpo**, no un color. Y `--crema` existe en los dos sets con significados
distintos (antes era el fondo base, ahora es el fondo cálido de sección). Un buscar-y-reemplazar
a ciegas rompe las dos cosas.

Ya aplicado en: `04-srs.md` y `05-roadmap.md` (2026-12-15).
**Pendiente de aplicar en: `07-estructura-src.md` y `07-sdd.md`.**

### 9.2 Requisitos del SRS que la Versión final deja sin objeto

No los he tocado en `04-srs.md` (eso es una decisión de producto, no de diseño). Los dejo
listados para que se resuelvan en una revisión del SRS:

| Requisito | Qué dice el SRS | Qué hay de verdad |
|---|---|---|
| RF-14 | Banda de sabor destacado con fondo `--arena` | **No existe.** El enlace «Ver los 10 sabores →» está en el selector de favoritos (§6.1.3) |
| RF-15 | Foto circular grande al final de Inicio | **No existe** |
| RF-17 | Tarjeta de sabor con foto en arco, pill, precio grande y botón «Pedir este sabor» | **No existe la rejilla de tarjetas.** El catálogo es la hoja de carta con filas (§5.5), y la fila enlaza a `/contacto`, no a `wa.me` |
| RF-19 | Pill «La más pedida» superpuesta sobre la foto | Es una **etiqueta en itálica fresa dentro de la fila**, no una pill sobre la foto |
| RF-13 | «¿Cuál es el tuyo?» como acordeón con `aria-expanded`/`aria-controls` | Es un **selector con `aria-pressed`** + escena de fotos + autoplay (§6.1.3). El patrón ARIA es otro |
| RF-22 a RF-25 | Un `wa.me` por sabor | **Un solo embudo hacia `/contacto`** (§8.1) |
| RF-28 | Contacto: tarjeta de WhatsApp + datos | Hay **4 vías + formulario de 5 campos + 3 pasos**; el formulario no está en el SRS |
| RF-09 CA-09.4 | Texto fresa sobre rosa solo a ≥16px/≥600 | Innecesario: el ratio real es 5,1:1 (§2.3) |
| RF-08 | Festón de semicírculos de 24px/16px | Son **22px de alto y 44px de paso** (esto ya estaba corregido en el SRS antes de esta revisión); lo que faltaba documentar es el **toldo a rayas**, que el SRS no mencionaba y ya se agregó |

### 9.3 Datos (`src/data/`)

- `helados.json` debe cuadrar con la tabla de §6.2: **10 sabores, precios RD$85–110,
  categorías frutales(5)/cremosos(3)/especiales(2), Zapote agotado**, y una etiqueta
  (`etq`) opcional por sabor en vez de un booleano `masPedida` — en el diseño hay **siete
  etiquetas distintas**, no una sola.
- Los **cinco destacados** del Inicio son Chinola, Fresa del campo, Coco criollo, Dulce de
  leche y Morir soñando (sobra Mango, como ya sospechaba PC-11), y cada uno necesita un campo
  nuevo: **su color de fondo de sección** (§2.5).
- `negocio.json` ya puede cerrarse con los datos literales de §5.12 y §6.4.

---

## 10. Preguntas: qué queda cerrado y qué sigue abierto

### 10.1 Cerradas por el código del canvas (2026-12-15)

| ID | Pregunta | Respuesta real |
|---|---|---|
| P-01 | ¿El selector del Inicio es scroll, hover o clic? | **Hover y clic**, más autoplay de 4,5 s que se apaga al interactuar |
| P-02 | Texto del segundo CTA y del párrafo del hero | Literales en §6.1.1 |
| P-03 | ¿La banda destacada repite sabor? | La banda **no existe** |
| P-05 | Foto del círculo final de Inicio | El círculo **no existe** |
| P-06 | Foto del círculo de Nosotros | Es arco + polaroid, no círculo (§6.3) |
| P-07 | ¿Nosotros usa `historia.texto`? | Usa los tres párrafos literales de §6.3 |
| P-08 | Qué más lleva Contacto | 4 vías + formulario + 3 pasos; **sin mapa** (§6.4) |
| P-09 | Técnica de la itálica | **Instrument Serif Italic** (no Fraunces, no oblicua sintética) |
| P-10 | Marcado del nav activo | `aria-current="page"` + color fresa + subrayado desplegado (§5.2) |
| P-11 | Nav en móvil | Tira con scroll horizontal, **sin hamburguesa** (§5.2) |
| P-12 | ¿Hay pie? | Sí, 3 columnas, contenido en §5.12 |
| P-14 | Estado agotado | Fila tachada y gris + «Avísame cuando vuelva» (§5.5) |
| P-16 | ¿Botón flotante de WhatsApp? | **No hay** |
| P-17 | ¿Zapote agotado? | Sí; el chip cuenta catálogo (10), no disponibilidad |
| P-19 / P-21 | Verificar los hex con cuentagotas | Innecesario: los hex son los del `:root` (§2.1) |
| P-20 | Nombre real de la sans | **Figtree**, pesos 400/500/600/700 |
| P-22 | Escala tipográfica y radio del arco | §3.4 y §4.3 |

### 10.2 Siguen abiertas

| ID | Pregunta | A quién |
|---|---|---|
| P-13 | Qué archivo de foto corresponde a cada blob del canvas (§7) | Usuario |
| P-18 | Las 7 fotos de sabor que faltan | Usuario |
| **P-23** | ¿El formulario de Contacto abre `wa.me` con el mensaje compuesto o va a un servicio de formularios? (§8.2) | **Cliente** |
| **P-24** | ¿Se añaden los 6 colores literales de §2.4 como tokens, o se dejan sueltos? | Decisión técnica (recomiendo tokenizarlos) |
| **P-25** | ¿Se arregla el contraste del borde de campos y chips, que hoy no pasa 1.4.11? (§11.2) | Decisión de diseño (recomiendo arreglarlo) |

---

## 11. Accesibilidad

### 11.1 Lo que el diseño ya hace bien (conservarlo tal cual)

1. **Anillo de foco global y visible:** `:focus-visible { outline: 2.5px solid var(--fresa);
   outline-offset: 3px; border-radius: 6px; }`. Grueso, separado del elemento, con 5,8:1 de
   contraste. No se desactiva en ningún sitio.
2. **`prefers-reduced-motion` respetado de verdad:** todas las animaciones están **dentro** de
   `@media (prefers-reduced-motion: no-preference)` — el enfoque correcto (opt-in), no el de
   apagarlas después. Incluye el autoplay del selector, que se comprueba también en JS con
   `matchMedia`.
3. **Objetivos táctiles ≥44px:** botón 52px, nav 44px, enlaces con flecha 44px, chips 46px,
   avatares del pie 44px.
4. **Estados semánticos reales:** `aria-current="page"` en el nav, `aria-pressed` en chips y en
   el selector de sabores, `role="group"` con `aria-label` en el filtro, `role="region"` con
   `aria-label` en la cinta.
5. **Decoración marcada como tal:** toldo, festones, escena de fotos, línea punteada y flechas
   llevan `aria-hidden="true"`; el grupo duplicado de la marquesina también, para que el lector
   no lea los 10 sabores dos veces.
6. **Etiquetas de formulario reales** con `for`/`id` y `autocomplete` donde toca (§6.4).
7. **`aria-label` compuesto** en cada fila de la carta: «Pedir Chinola, RD$90» / «Avísame
   cuando vuelva: Zapote, RD$90». El estado agotado se anuncia, no solo se pinta.
8. **El hover no es la única vía:** `@media (hover:none)` muestra siempre la acción de la fila,
   y el selector de sabores responde a clic además de a hover.
9. **`text-wrap: balance`** en titulares y `pretty` en párrafos: menos líneas viudas, mejor
   lectura. Barato y casi nadie lo hace.
10. **Nada de texto por debajo de 13px** y `line-height: 1.6` de base.

### 11.2 Dos cosas que NO pasan y hay que corregir en implementación

1. **Borde de campos y chips: 1,3 : 1.** `--rosa-2` sobre `--leche` no llega al **3:1 que
   WCAG 1.4.11 pide para el borde de un control de formulario**. En el chip es menos grave
   (el texto lleva el peso), pero en los `input`/`select`/`textarea` el borde **es** lo único
   que dibuja el campo. **Arreglo mínimo:** usar `--gris` al 35–40 % o un rosa más oscuro solo
   para el borde de campo, manteniendo el aspecto. El foco (borde `--fresa`, 5,8:1) sí pasa.
2. **Texto de `::placeholder` `#9C8489`: 3,3 : 1.** Por debajo de 4,5:1. No es crítico porque
   todos los campos tienen `<label>` visible y el placeholder es solo un ejemplo, pero si se
   puede, subirlo a ~`#8A7075` (≈4,6:1).

### 11.3 Dos puntos a vigilar (no son fallos, son riesgos)

1. **La marquesina de sabores** se mueve indefinidamente y solo se pausa con el ratón encima.
   WCAG 2.2.2 pide un mecanismo de pausa para contenido en movimiento de más de 5 s. Con
   movimiento reducido no se anima (ahí está cubierto), pero **falta una pausa accesible por
   teclado**. Como la cinta es puramente decorativa y duplica el menú, la vía barata es
   aceptarla documentando el riesgo; la correcta es un botón de pausa pequeño.
2. **El selector de favoritos usa `aria-pressed` en cinco botones** que en realidad son un
   grupo de opción excluyente. Funciona y se anuncia, pero el patrón canónico sería
   `role="radiogroup"` o un `tablist`. **No lo cambies sin probarlo con lector de pantalla**:
   `aria-pressed` es más robusto en navegadores viejos y aquí es correcto, solo no es el más
   expresivo.

---

## 12. Checklist antes de dar cualquier pantalla por terminada

- [ ] ¿Está el **toldo a rayas** debajo de la cabecera y **al menos un festón** entre secciones?
- [ ] ¿Hay **al menos una palabra en Instrument Serif itálica fresa** en el titular principal?
- [ ] ¿Alterna el fondo `--leche` → `--rosa`/`--crema`, en vez de dejar todo blanco?
- [ ] ¿Las fotos de contenido usan **arco** o **polaroid**, nunca rectángulo con esquina 8px?
- [ ] ¿Todos los colores salen de `variables.css` y **ningún hex está suelto** en un CSS Module?
- [ ] ¿Ningún `h1/h2/h3` lleva `font-weight` distinto de 400?
- [ ] ¿Todo control llega a **44px** de alto y tiene foco visible?
- [ ] ¿Cada animación está dentro de `prefers-reduced-motion: no-preference`?
- [ ] ¿Hay **contenido de ejemplo realista** (precios, sabores, horario reales), y no `lorem`
      ni huecos grandes vacíos?
- [ ] ¿Esta pantalla **podría ser la de cualquier otra heladería**? Si sí, le falta festón,
      falta itálica o falta foto.

---

## 13. Registro

| Versión | Fecha | Cambios |
|---|---|---|
| 1.x | 2026-10 | Direcciones exploratorias (Sello de Colmado, Calco de Valentino, Azul Aviador, Vitrina de Menta). Descartadas y borradas del repositorio el 2026-10-15 |
| 2.0.0 | 2026-10-14 | Primera documentación de la Versión final, por **inspección visual en navegador**: hex estimados ópticamente y nombres de token propuestos (`--vino-tinta`, `--rosa-palido`, `--arena`…) |
| **3.0.0** | **2026-12-15** | **Reescritura completa desde los 4 archivos HTML+CSS reales del canvas.** Tokens exactos (los 11 del `:root`, idénticos en las 4 páginas); tipografía confirmada incluida **Instrument Serif Italic** como itálica de acento (cierra P-09); escala real con los `clamp()` literales (cierra P-22); inventario de componentes y estados de las 4 vistas, incluidos Menú, Nosotros y Contacto, que hasta ahora estaban descritos de oído; contraste recalculado sobre los hex reales; se documentan el **toldo**, el **selector interactivo de favoritos** y el **formulario de Contacto**, que no estaban; se cierran 17 preguntas abiertas y se abren 3 nuevas (P-23 a P-25); se listan los 9 requisitos del SRS que la Versión final deja sin objeto (§9.2) y la tabla de migración de tokens (§9.1) |
