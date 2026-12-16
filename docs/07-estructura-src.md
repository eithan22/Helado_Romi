# 07 — Estructura de `src/` (propuesta de Frontend)

**Proyecto:** La Receta del Abuelo — Helados artesanales, Santo Domingo
**Fecha:** 2026-10-14
**Departamento:** Desarrollo Frontend
**Contrato visual que obedece:** `docs/06-diseno.md` (única fuente de verdad del diseño)
**Contrato funcional que obedece:** `docs/04-srs.md`, con la sustitución de RF-05 descrita en 06-diseno §8
**Estado:** propuesta — ningún archivo de `src/` fue modificado para escribir este documento

---

> ## Qué es este documento y qué NO es
>
> **Es** el mapa de carpetas y archivos que Frontend va a construir, con una justificación
> por pieza y la trazabilidad a la sección de 06-diseno que la exige.
>
> **No es** una decisión de diseño. Donde 06-diseno tiene una pregunta abierta, aquí se propone
> **la estructura más simple que funciona** y se marca explícitamente qué archivo nace, cambia
> o desaparece según la respuesta. Ver §8.
>
> **No contiene** el inventario de limpieza del repositorio (archivos huérfanos como
> `public/img/historia/tia.svg`, `public/favicon.svg`, los HTML de `docs/design/`, etc.). Eso
> quedó en el análisis previo de estructura y **sigue vigente**; 06-diseno no lo cambia salvo en lo
> anotado en §6.3 de este documento.sigo dicenedo que hay mucho .md insecesarios 

---

## 1. Lo que hay que entender antes de mirar el árbol

### 1.1 Modo mentor: las cuatro ideas que explican todo el árbol

| Idea | Qué significa en la práctica |
|---|---|
| **No hay estado global** | Al eliminarse el carrito (06-diseno §8), no queda ni un dato que dos pantallas distintas necesiten compartir. Todo el estado es local a un componente: qué chip está activo, qué fila del acordeón está abierta, si el nav móvil está desplegado. Por eso **no hay `context/` y no hay store**. Esto es una simplificación enorme: menos archivos, menos bugs, menos a explicar |
| **No hay servidor** | El SRS §8 lo dice literal: no hay API REST. Los dos JSON de `data/` se importan en tiempo de compilación y Vite los mete en el bundle. No hay `fetch`, no hay estados de carga, no hay errores de red que manejar. La única integración externa es una URL `wa.me` |
| **Cada vista es una página de verdad** | 06-diseno muestra un breadcrumb «Inicio / Menú». Un breadcrumb sobre una página única con anclas es mentira visual. Esto obliga a introducir enrutado — es la única decisión de arquitectura nueva de peso y se discute en §2.1 |
| **La UI tonta se separa de la UI que sabe de helados** | Restricción obligatoria del SRS §6: nada dentro de `components/ui/` puede mencionar «helado», «pedido» o «negocio». `ui/Chip.jsx` sabe pintar una pastilla seleccionable; `catalogo/FiltroCategorias.jsx` es quien sabe que esas pastillas dicen «Frutales · 5» |

### 1.2 Convenciones ya establecidas por el proyecto (no se tocan)

Estas no son propuestas: son las que el código existente ya usa y que por tanto se respetan.

- **Un componente por archivo**, `PascalCase.jsx`, `export default` al final.
- **CSS Modules hermanos**: `Header.jsx` + `Header.module.css`, importado como `import estilos from './Header.module.css'`.
- **Nombres en español**, también los internos (`estilos`, `disponibles`, `muestrasDeColor`).
- **Comentario de cabecera en cada componente** explicando alcance y qué queda fuera de la fase actual. Es una práctica buena y poco común: se mantiene.
- **Clases globales utilitarias** en `global.css` (`.contenedor`, `.seccion`, `.solo-lectores`, `.saltar-al-contenido`) para lo que se repite en todas las vistas; todo lo demás es modular.
- **Sin alias de rutas** (decisión documentada en `vite.config.js`). Con la nueva carpeta `paginas/` la profundidad máxima sigue siendo 3 niveles, así que la decisión aguanta; se revisa solo si aparece un cuarto nivel.
- **Iconos vía `lucide-react`**, ya instalado.

---

## 2. Decisiones de arquitectura (Fase 1)

### 2.1 Enrutado — la única decisión nueva de peso

**El problema:** 06-diseno §6 describe cuatro vistas con breadcrumb propio («Inicio / Menú», «Inicio /
Nosotros», «Inicio / Contacto»). El SRS, en cambio, fue escrito para **una sola página con
navegación por anclas** (RF-01.1: «nav por anclas a Destacados, Vitrina, Historia, Contacto»).
Son dos modelos incompatibles, y gana 06-diseno.

**Las opciones, honestamente:**

| Opción | Qué implica | Veredicto |
|---|---|---|
| **A. `react-router-dom`** con cuatro rutas (`/`, `/menu`, `/nosotros`, `/contacto`) | Una dependencia nueva (~15 kB gzip). Breadcrumb real, enlaces compartibles por WhatsApp, `<title>` por vista, botón atrás del navegador funcionando | **Es lo que recomiendo.** El negocio vive de mandar enlaces por WhatsApp; `larecetadelabuelo.do/menu` vale más que un ancla |
| **B. Enrutador propio** con `useState` + `history.pushState` | Cero dependencias, ~40 líneas | Reescribir mal lo que ya está bien escrito. Se rompe en el primer caso raro (atrás, recarga, 404) |
| **C. Mantener página única con anclas** | Cero trabajo nuevo | Contradice el breadcrumb de 06-diseno §5.3, que aparece en tres de las cuatro vistas. Habría que quitarle a Diseño un elemento aprobado |
| **D. Vite multipágina** (cuatro `.html` de entrada) | Cuatro bundles, recarga completa al navegar | Desproporcionado para un sitio de cuatro vistas, y duplica el header en cada entrada |

**Decisión (2026-10-15): opción A, autorizada.** `react-router-dom` entra como dependencia. Todo
el árbol de abajo asume la opción A: existen `paginas/` y `NoEncontrada.jsx`, y `ui/Ruta.jsx`
(el breadcrumb) tiene sentido.

### 2.2 El resto de las decisiones

| Área | Decisión | Por qué |
|---|---|---|
| **Framework** | React 18 + Vite + JavaScript (sin TypeScript) | Ya instalado y fijado por el SRS §6. No se cambia |
| **Manejo de estado** | `useState` local. Sin Context, sin reducer, sin librería | Ver §1.1. El reducer de pedido que exigía el SRS §6 muere con RF-05 |
| **Datos** | `import` estático de los dos JSON. Las transformaciones (agrupar por categoría, contar, filtrar destacados) van en `utils/catalogo.js`, funciones puras | Es lo único que pide el SRS §6: nada de lógica en el JSX |
| **Estilos** | CSS Modules + tokens en `variables.css`. Sin Tailwind, sin CSS-in-JS | Ya es el patrón del proyecto. Y el sistema de 06-diseno es pequeño: once colores y una escala. Tailwind sobra |
| **Formularios** | **Ninguno.** No queda un solo `<input>` en el sitio | El pedido se redacta en WhatsApp. Si Contacto no lleva formulario (P-08), el sitio no tiene ni un campo de texto: enorme ahorro de superficie de bugs y de validación |
| **Iconos** | `lucide-react` para los genéricos. **WhatsApp e Instagram van como SVG propio**: lucide no incluye iconos de marca (verificado en `node_modules`) | De ahí `ui/IconoWhatsApp.jsx`. Es un componente obligado, no un capricho |
| **Imágenes** | `<img>` con `width`/`height` explícitos, `loading="lazy"` salvo la del hero, y `srcset` cuando existan las variantes WebP de 06-diseno §7 | CLS a cero, que es la mitad de Core Web Vitals |
| **Offline / IndexedDB / PWA** | No aplica. El SRS no los define | — |
| **Testing** | No es de este departamento. La estructura sí lo facilita: toda la lógica real vive en `utils/` y `hooks/`, que son testeables sin montar un componente | — |

### 2.3 Lo que hay que reescribir del estado actual (no son archivos nuevos)

Tres archivos existentes quedaron **obsoletos de contenido**, no de ubicación:

| Archivo | Qué tiene hoy | Qué necesita |
|---|---|---|
| `src/styles/variables.css` | Los tokens de la dirección **«Vitrina de Menta»** (`--color-menta`, `--color-chinola`, `--sabor-*`, radios `--radio-cubeta`…). Dirección muerta | Reemplazo completo por los **once tokens reales** de `06-diseno` §2.1, leídos del CSS del canvas (no estimados): `--leche #FFF9F4`, `--rosa #FBE7E9`, `--rosa-2 #F4D2D8`, `--crema #F8EEE2`, `--fresa #B3304C`, `--fresa-osc #8C2139`, `--vino #3E1A24`, `--gris #6B5157`, `--blanco #FFFFFF`, `--linea rgba(62,26,36,.13)`, más `--ancho 1200px`, `--r 18px` y `--sombra`, más la escala de `06-diseno` §3.4. Los nombres viejos de este mismo documento (`--vino-tinta`, `--rosa-hover`, `--rosa-palido`, `--arena`, `--texto-suave`) **no existen** en el diseño real — tabla de equivalencias en `06-diseno` §9.1. **Los `--sabor-*` desaparecen: el mosaico de color ya no existe** |
| `index.html` | Carga Gabarito + Hanken Grotesque; `theme-color: #E8F0E9`; título «Helados Romi» | Young Serif 400 + Figtree 400/500/600/700 + **Instrument Serif Italic** (`ital@1`, P-09 cerrada — no es Fraunces); `theme-color: #3E1A24` (`--vino` real); título y OG con el nombre real |
| `src/config.js` | Incluye `CLAVE_PEDIDO` (`localStorage` del carrito) | `CLAVE_PEDIDO` se borra: sin carrito no hay nada que persistir. `UMBRAL_SCROLL_HEADER`, `CATEGORIAS` y `FILTRO_TODOS` siguen siendo válidos |

Y `src/App.module.css` contiene hoy solo los estilos del panel de verificación de Fase 1
(`.verificacion`, `.muestras`, `.rejillaHelados`…), que es andamiaje y se va completo.

---

## 3. Árbol propuesto de `src/`

```
src/
├── main.jsx                          # punto de entrada; monta <App/> y carga los CSS globales
├── App.jsx                           # define las rutas y envuelve todo en <Layout>
├── config.js                         # constantes de comportamiento (ni datos ni tokens)
│
├── data/
│   ├── helados.json                  # catálogo (10 sabores) — necesita los ajustes de 06-diseno §9.2
│   └── negocio.json                  # nombre, whatsapp, horario, ubicación, historia
│
├── paginas/                          # una por vista de 06-diseno §6. Solo composición: nada de lógica
│   ├── Inicio.jsx
│   ├── Inicio.module.css
│   ├── Menu.jsx
│   ├── Menu.module.css
│   ├── Nosotros.jsx
│   ├── Nosotros.module.css
│   ├── Contacto.jsx
│   ├── Contacto.module.css
│   ├── NoEncontrada.jsx              # 404; obligatoria al introducir enrutado
│   └── NoEncontrada.module.css
│
├── components/
│   │
│   ├── layout/                       # el marco que rodea a toda vista
│   │   ├── Layout.jsx                # BarraAnuncio + Header + Festón + <main> + Footer
│   │   ├── Layout.module.css
│   │   ├── BarraAnuncio.jsx          # 06-diseno §5.1 — banda vino con horario y WhatsApp clicable
│   │   ├── BarraAnuncio.module.css
│   │   ├── Header.jsx                # 06-diseno §5.2 — EXISTE, se reescribe
│   │   ├── Header.module.css
│   │   ├── NavPrincipal.jsx          # nav de 4 enlaces + comportamiento móvil
│   │   ├── NavPrincipal.module.css
│   │   ├── BandaEncabezado.jsx       # 06-diseno §5.3 — banda rosa pálido: breadcrumb + h1 + apoyo
│   │   ├── BandaEncabezado.module.css
│   │   ├── Footer.jsx                # EXISTE, se reescribe cuando se resuelva P-12
│   │   └── Footer.module.css
│   │
│   ├── secciones/                    # bloques grandes de una vista concreta
│   │   ├── Hero.jsx                  # 06-diseno §6.1.4 — dos columnas, foto en arco + Polaroid
│   │   ├── Hero.module.css
│   │   ├── CualEsElTuyo.jsx          # 06-diseno §6.1.3 — selector «los favoritos de la casa»
│   │   ├── CualEsElTuyo.module.css   # 5 botones aria-pressed + escena de fotos + autoplay
│   │   ├── HistoriaNegocio.jsx       # 06-diseno §6.3 — párrafos de negocio.json → historia.texto
│   │   ├── HistoriaNegocio.module.css
│   │   ├── CanalWhatsApp.jsx         # 06-diseno §6.4 (vía 1) — tarjeta grande con el número
│   │   ├── CanalWhatsApp.module.css
│   │   ├── DatosNegocio.jsx          # 06-diseno §6.4 (vías 2 a 4) — Instagram, zona, horario
│   │   ├── DatosNegocio.module.css
│   │   ├── PedidoEnTresPasos.jsx     # 06-diseno §5.9 — mismos 3 pasos en Inicio y Contacto
│   │   ├── PedidoEnTresPasos.module.css
│   │   ├── FormularioContacto.jsx    # 06-diseno §6.4 — 5 campos + «Enviar por WhatsApp»
│   │   └── FormularioContacto.module.css
│   │
│   ├── catalogo/                     # todo lo que sabe qué es un sabor
│   │   ├── FiltroCategorias.jsx      # 06-diseno §5.4 — grupo de chips con conteos
│   │   ├── FiltroCategorias.module.css
│   │   ├── LaCarta.jsx               # 06-diseno §5.5, §5.7, §6.2 — único catálogo de Menú
│   │   ├── LaCarta.module.css
│   │   ├── GrupoCarta.jsx            # encabezado de categoría + sus filas
│   │   ├── GrupoCarta.module.css
│   │   ├── FilaCarta.jsx             # miniatura, nombre, precio, etiqueta, estado agotado;
│   │   └── FilaCarta.module.css      # enlace a /contacto, con fallback de foto (06-diseno §5.6)
│   │
│   └── ui/                           # NO conoce el dominio (restricción del SRS §6)
│       ├── Boton.jsx                 # polimórfico (button | a); variantes sólido/texto/bloque
│       ├── Boton.module.css
│       ├── Chip.jsx                  # pastilla seleccionable con aria-pressed
│       ├── Chip.module.css
│       ├── Feston.jsx                # 06-diseno §4 — toldo a rayas + festón; decorativo, aria-hidden
│       ├── Feston.module.css
│       ├── Ruta.jsx                  # breadcrumb: <nav aria-label="Ruta">
│       ├── Ruta.module.css
│       ├── Titular.jsx               # h1/h2 con la palabra de acento en Instrument Serif Italic fresa (P-09 cerrada)
│       ├── Titular.module.css
│       ├── FotoArco.jsx              # <img> con recorte en arco superior + srcset
│       ├── FotoArco.module.css
│       ├── FotoCircular.jsx          # <img> en círculo, encuadre centrado (miniatura de FilaCarta)
│       ├── FotoCircular.module.css
│       ├── Polaroid.jsx              # marco blanco + caption en cursiva
│       ├── Polaroid.module.css
│       ├── TarjetaDato.jsx           # icono + título + contenido (Contacto)
│       ├── TarjetaDato.module.css
│       └── IconoWhatsApp.jsx         # SVG propio: lucide no trae iconos de marca
│
├── hooks/                            # estado con comportamiento, reutilizable
│   ├── useFiltroCategoria.js         # chip activo + lista filtrada + conteos
│   ├── useSelectorFavorito.js        # sabor activo + autoplay 4,5s que se apaga al interactuar (06-diseno §6.1.3)
│   ├── useHorario.js                 # ¿abierto ahora? para BarraAnuncio y Contacto
│   └── useHeaderCompacto.js          # UMBRAL_SCROLL_HEADER = 80px (RF-01.3)
│
├── utils/                            # funciones puras, sin React, sin estado
│   ├── whatsapp.js                   # mensaje genérico + mensaje del formulario + enlace wa.me (06-diseno §8)
│   ├── catalogo.js                   # agrupar, contar, destacados
│   ├── formato.js                    # «RD$90», «829-598-0857», «10:00 a 20:00»
│   └── horario.js                    # lógica de abierto/cerrado sobre negocio.json
│
└── styles/
    ├── variables.css                 # CONTRATO VISUAL — tokens de 06-diseno §2.1 y §3.4
    └── global.css                    # reset, tipografía base, .contenedor, .seccion…
```

**Totales:** 5 páginas · 27 componentes (6 de layout, 7 de sección, 4 de catálogo, 10 de UI) ·
4 hooks · 4 utilidades · 2 hojas globales · 2 JSON. *(Bajó de 32 a 27: se cayeron `FilaFavorito`,
`BandaSaborDestacado`, `BandaCircular`, `RejillaSabores`, `TarjetaSabor`, `FotoSabor` y `Pastilla`
— no existen en la Versión final, `06-diseno` §9.2 — y se agregaron `PedidoEnTresPasos` y
`FormularioContacto`.)*

Veintisiete componentes para un sitio de cuatro vistas suena a mucho hasta que se mira de
cerca: ninguno hace dos cosas, y diez de ellos son piezas de UI sin dominio que se usan entre
tres y diez veces cada una.

### 3.1 Archivos sin `.module.css` hermano, y por qué

| Archivo | Razón |
|---|---|
| `main.jsx`, `App.jsx` | No pintan nada: montan y enrutan. El `App.module.css` actual se elimina con el andamiaje de Fase 1 |
| `ui/IconoWhatsApp.jsx` | Es un `<svg>` que hereda `currentColor` y toma el tamaño por prop. Un CSS Module sería un archivo vacío |
| Todo `hooks/` y `utils/` | No tienen marcado |

---

## 4. Trazabilidad: cada pieza de 06-diseno tiene dueño

### 4.1 Componentes transversales

| 06-diseno | Qué pide | Archivo responsable |
|---|---|---|
| §4 | Borde festoneado, elemento firma, máx. 2 por pantalla | `ui/Feston.jsx` |
| §5.1 | Barra superior de anuncio | `layout/BarraAnuncio.jsx` |
| §5.2 | Header: logo, marca, nav, botón «Pedir» | `layout/Header.jsx` + `layout/NavPrincipal.jsx` + `ui/Boton.jsx` |
| §5.3 | Banda de encabezado interior con breadcrumb | `layout/BandaEncabezado.jsx` + `ui/Ruta.jsx` + `ui/Titular.jsx` |
| §5.4 | Chips de filtro con conteos | `catalogo/FiltroCategorias.jsx` + `ui/Chip.jsx` |
| §5.5, §5.7 | Fila de «La carta» con foto real, precio y etiqueta | `catalogo/FilaCarta.jsx` (no hay tarjeta ni pill separadas — retiradas, `06-diseno` §9.2) |
| §5.6 | Fallback para sabores sin foto | `catalogo/FilaCarta.jsx` (toda la lógica en un sitio) |
| §5.7 | Fila de «La carta» | `catalogo/FilaCarta.jsx` |
| §8 | Botón «Pedir este sabor» → `wa.me` | `utils/whatsapp.js` (mensaje) + `ui/Boton.jsx` (`as="a"`) |

### 4.2 Las cuatro vistas

| Vista | Composición (de arriba abajo) |
|---|---|
| **Inicio** (§6.1) | `Layout` → `Hero` → `CualEsElTuyo` (selector de 5 botones + escena de fotos; el enlace «Ver los 10 sabores →» vive dentro) |
| **Menú** (§6.2) | `Layout` → `BandaEncabezado` → `FiltroCategorias` → `LaCarta` (n× `GrupoCarta` → n× `FilaCarta`) — único catálogo |
| **Nosotros** (§6.3) | `Layout` → `BandaEncabezado` → `FotoCircular` → `HistoriaNegocio` |
| **Contacto** (§6.4) | `Layout` → `BandaEncabezado` → `CanalWhatsApp` → `DatosNegocio` (n× `TarjetaDato`) |

### 4.3 Notas de implementación que nacen del propio contrato visual

Cosas que 06-diseno deja dichas y que, si no se anotan aquí, se olvidan al programar.

| Donde | Nota |
|---|---|
| `ui/Titular.jsx` | **Young Serif existe solo en 400 y sin itálica** (06-diseno §3.1). El componente **no debe aceptar un prop de peso**: la jerarquía se hace con tamaño y color. La palabra de acento se pasa como prop aparte (`acento`) y se envuelve en un `<em class="it">` con su propia clase, usando **Instrument Serif Italic** (P-09 cerrada, no Fraunces ni oblicua sintética), para que un futuro cambio de técnica sea editar **una regla CSS**, no treinta JSX |
| `ui/Titular.jsx` | El rosa sobre rosa pálido da **4.6 : 1**, AA justo (06-diseno §2.3). Solo válido a ≥16px y ≥600. Va comentado en el archivo para que nadie reutilice la combinación en texto chico |
| `ui/Feston.jsx` | `repeating-radial-gradient` en el fondo, cero peticiones de red. Siempre `aria-hidden="true"` y nunca contenido. La regla de «máximo dos por pantalla» no la puede imponer el componente: va al checklist de revisión de cada vista |
| `catalogo/FilaCarta.jsx` | Decide entre foto real y fallback (siete de diez sabores no tienen foto todavía, 06-diseno §0.3; mientras P-18 siga abierto, es el archivo más probable de cambiar) y resuelve el estado agotado (nombre tachado, foto en escala de grises, acción «Avísame cuando vuelva», `06-diseno` §5.5) |
| `secciones/CualEsElTuyo.jsx` | Selector accesible de verdad: cinco `<button aria-pressed>`, **no un `div` con `onClick`** ni un acordeón con `aria-expanded` (06-diseno §6.1.3). Responde a clic, a `hover` y a teclado; el autoplay nunca mueve el foco |
| `catalogo/FiltroCategorias.jsx` | Los chips son `<button aria-pressed>`, no enlaces (06-diseno §5.4). Y los conteos se **calculan** desde `helados.json` en `utils/catalogo.js`: escribir «Frutales · 5» a mano es una mentira esperando a pasar |
| `layout/BarraAnuncio.jsx` | El número debe ser `tel:` o `wa.me` clicable, no texto muerto (06-diseno §5.1) |
| Todo botón, chip y enlace | 44 × 44 px reales de área táctil (06-diseno §11.6) |

---

## 5. Lo que el dato todavía no soporta

06-diseno §9.2 ya lo documenta; se repite aquí solo como lista de dependencias de Frontend, porque
hay tres componentes que **no se pueden terminar** hasta que `helados.json` cambie.

| Falta en el dato | Componente bloqueado | Alternativa provisional |
|---|---|---|
| Campo de etiqueta (`etq`, texto libre, ya no un booleano `masPedida`) | `catalogo/FilaCarta.jsx` | Leer `etq` tal cual (ya resuelto, `06-diseno` §9.3) — ya no hace falta constante temporal en `config.js` |
| `destacado: true` no coincide con la lista del Inicio (sobra mango, faltan fresa y dulce-de-leche); falta además `colorFondo` por sabor destacado | `secciones/CualEsElTuyo.jsx` | Leer `destacado` tal cual y aceptar que la lista no es la del canvas hasta que se corrija el JSON |
| Vocabulario de presentación: el canvas dice «vasito de 8 oz», el JSON dice «Vaso pequeño» | `utils/whatsapp.js`, `catalogo/FilaCarta.jsx` | Depende de P-15. Hasta entonces, `formato.js` centraliza el nombre mostrado para que el cambio sea de un archivo |
| Las rutas de imagen apuntan a `/img/helados/*.svg`, que son placeholders vectoriales | `catalogo/FilaCarta.jsx` | El fallback de 06-diseno §5.6 |
| Zapote tiene `disponible: false` pero el chip cuenta 10 | `FiltroCategorias`, `catalogo/FilaCarta.jsx` | Resuelto (P-17 cerrada, `06-diseno` §10.1): el conteo incluye a Zapote y la fila muestra estado agotado |

---

## 6. Árbol del repositorio completo

### 6.1 Raíz

```
Helado_Romi/
├── .gitignore
├── index.html                  # fuentes y metadatos — a actualizar (§2.3)
├── package.json                # + react-router-dom (F-01 aprobado)
├── package-lock.json
├── vite.config.js
├── eslint.config.js
├── docs/                        # ver §6.2
├── public/                      # ver §6.3
└── src/                         # ver §3
```

### 6.2 `docs/`

```
docs/
├── 01-descubrimiento.md
├── 02-oportunidad.md
├── 03-prd.md
├── 04-srs.md                    # §4 Módulo 05 y §6 quedan desfasados por 06-diseno §8–§9
├── 05-roadmap.md                # Fases 3 y 6 (estado de pedido, panel) quedan sin objeto
├── 06-diseno.md                 # ★ ÚNICA FUENTE DE VERDAD DEL DISEÑO
├── 07-sdd.md                    # describe el reducer de pedido: desfasado por 06-diseno §8
├── 07-estructura-src.md         # ← este documento
├── frontend-estado.md           # a crear: Hecho / En proceso / Por hacer / Deuda técnica
├── design/
│   └── referencia-ig/           # material FUENTE de fotos (no assets de producción)
└── diagramas/
```

### 6.3 `public/`

```
public/
├── favicon.ico / favicon.png    # a generar desde logo-badge-hd.png
├── og-imagen.jpg                # 1200×630 REAL: WhatsApp no previsualiza SVG
└── img/
    ├── marca/
    │   ├── logo-badge-hd.png            # ya está ✓
    │   └── logo-badge-transparente.png  # variante para fondos no crema
    ├── helados/                 # una foto por sabor, WebP + variantes de ancho
    │   ├── coco.webp                    # material disponible
    │   ├── dulce-de-leche.webp          # material disponible
    │   ├── fresa.webp                   # material disponible, requiere recorte
    │   └── (7 pendientes: chinola, mango, chocolate, zapote,
    │        morir-sonando, habichuela-con-dulce, lechosa-con-lima)
    └── abuelo/
        ├── abuelo-polaroid.webp         # hero de Inicio (quitarle el play de IG)
        └── abuelo-circulo.webp          # círculo de Nosotros
```

**Tres notas, y solo las que 06-diseno cambia respecto al inventario de limpieza anterior:**

1. La carpeta `public/img/helados/` **conserva el nombre** aunque el diseño hable de «sabores»:
   es la ruta que ya escriben los diez registros de `helados.json`. Renombrar por vocabulario
   cuesta un commit y no arregla nada.
2. Los diez `.svg` de esa carpeta son placeholders y se van **a medida que entren las fotos**,
   no antes: hasta entonces son lo único que impide un hueco.
3. `public/img/historia/` desaparece: 06-diseno no usa esa foto en ningún sitio y Nosotros tira de
   `abuelo/`. (Ya estaba señalado en el análisis de limpieza previo.)

---

## 7. Orden de construcción propuesto

Cada fase cierra actualizando `docs/frontend-estado.md` con Hecho / En proceso / Por hacer /
Deuda técnica.

| Fase | Qué entra | Se puede empezar… |
|---|---|---|
| **2. Fundaciones** | `variables.css` con los tokens de 06-diseno, fuentes en `index.html`, `config.js` limpio, enrutado y `Layout`, borrado del andamiaje de Fase 1 | **Ya**, salvo F-01 (enrutado) |
| **3. Sistema base** | Todo `ui/`, cada componente con sus estados (reposo, hover, foco visible, activo, deshabilitado) | Tras Fase 2. `Titular.jsx` usa Instrument Serif Italic (P-09 cerrada) |
| **4. Marco** | `BarraAnuncio`, `Header`, `NavPrincipal`, `BandaEncabezado`, `Footer` | Tras Fase 3. Nav móvil provisional hasta P-11; `Footer` vacío hasta P-12 |
| **5. Catálogo** | `utils/catalogo.js`, `whatsapp.js`, `useFiltroCategoria`, y toda la carpeta `catalogo/` → vista **Menú** | **Bloqueada por P-15 y P-18** para darse por terminada. Se puede construir con el fallback y una presentación |
| **6. Inicio** | `Hero`, `CualEsElTuyo` | Tras Fase 5. P-01 cerrada (hover + clic + autoplay); `BandaSaborDestacado` y `BandaCircular` no se construyen (`06-diseno` §9.2) |
| **7. Nosotros y Contacto** | `HistoriaNegocio`, `CanalWhatsApp`, `DatosNegocio` | Tras Fase 4. P-07 y P-08 afectan contenido, no estructura |
| **8. Calidad élite** | Auditoría WCAG AA, Core Web Vitals, `ErrorBoundary`, `rel="noopener"` en los `wa.me`, metadatos por vista | Al final |
| **9. Cobertura** | Repaso de cada RF del SRS contra lo construido, documentando los que 06-diseno anuló | Al final |

**Dos observaciones sobre el roadmap existente:** `05-roadmap.md` dedica sus fases 3 y 6
completas al estado de pedido y al panel lateral. Ambas quedan sin objeto. Y su fase 1 menciona
cargar Gabarito y Hanken Grotesque, que es la dirección muerta. Conviene que Planificación lo
actualice; no es trabajo de este departamento.

---

## 8. Dónde la estructura depende de una pregunta abierta

Esto es lo que pidió 06-diseno §10 que no se resolviera por cuenta propia. Las primeras cinco ya
se decidieron el 2026-10-15; quedan fijas como columna "Decisión". El resto sigue abierto.

| Pregunta | Qué estaba en juego | Decisión (2026-10-15) |
|---|---|---|
| **F-01** | ¿Se aprueba `react-router-dom`? | **Sí.** El árbol queda como está: existen `paginas/`, `NoEncontrada.jsx` y `ui/Ruta.jsx` |
| **P-04** | ¿Las tarjetas y «La carta» son lo mismo repetido? | **Son complementarias.** Se quedan ambas: `LaCarta.jsx`, `GrupoCarta.jsx` y `FilaCarta.jsx` no se tocan |
| **P-04b** | «Toca un sabor para verlo de cerca» promete un detalle que no existe | **Se cambia el texto**, cero archivos nuevos. No nace `catalogo/DetalleSabor.jsx` ni `ui/Modal.jsx` |
| **P-09** | Itálica de los titulares | **Cerrada — Instrument Serif Italic** (no Fraunces, no oblicua sintética; corregido el 2026-12-15 contra el CSS real del canvas). Una familia más en `index.html` y en `variables.css`; una clase `.acento`/`em.it` en `Titular.module.css`. No toca el JSX |
| **P-15** | ¿Precio único o tres presentaciones? | **Único.** `catalogo/FilaCarta.jsx` muestra un solo precio; no nace `ui/SelectorPresentacion.jsx`, no hay estado nuevo |

Lo que sigue abierto, sin estructura bloqueada mientras tanto:

| Pregunta | Qué está en juego | Estructura propuesta mientras tanto | Qué pasa con cada respuesta |
|---|---|---|---|
| **P-16** | ¿Botón flotante de WhatsApp? | **No se construye** (el «Pedir» del header ya está siempre visible) | **Sí:** nace `layout/BotonFlotanteWhatsApp.jsx`. **No:** cero archivos, y hay que anular el Módulo 08 del SRS |
| **P-11** | Nav en móvil | Dentro de `NavPrincipal.jsx`, con un botón de menú | **Hamburguesa:** se queda ahí. **Barra inferior fija:** probablemente se parte en `layout/NavInferior.jsx` |
| **P-18** | Las 7 fotos que faltan | `catalogo/FilaCarta.jsx` con un placeholder simple mientras llegan | El usuario las va a conseguir — ver 06-diseno §0.3. Cuando lleguen, se decide si queda un fallback permanente para sabores sin foto futuros |
| ~~P-17~~ | ¿Zapote sigue agotado? | `catalogo/FilaCarta.jsx` admite estado agotado (etiqueta en itálica + acción «Avísame cuando vuelva», sin componente `Pastilla`) | **Cerrada:** sí sigue agotado; el chip cuenta el catálogo, no la disponibilidad (`06-diseno` §10.1) |
| **P-12 / P-05 / P-06 / P-07 / P-08** | Contenido del footer, de los círculos, de la historia y de Contacto | Componentes creados, alimentados desde `negocio.json` | Solo cambia contenido y props |

---

## 9. Qué cambió respecto al análisis anterior

El análisis previo se basaba en `06d-ajuste-estructura.md`, hoy obsoleto. Para que el cambio
quede trazable:

### 9.1 Eliminado (10 componentes y 2 carpetas)

| Se cae | Por qué |
|---|---|
| `components/pedido/PanelPedido.jsx` | RF-05 eliminado — 06-diseno §8 y §9.1 |
| `components/pedido/ItemPedido.jsx` | Idem |
| `components/pedido/ResumenTotales.jsx` | Idem |
| `components/pedido/FormularioPedido.jsx` | Idem |
| `components/pedido/AccionesPedido.jsx` | Idem |
| `components/ui/ControlCantidad.jsx` | La cantidad va escrita en el mensaje de WhatsApp (06-diseno §8.2) |
| `context/PedidoContext.jsx` | Sin carrito no hay estado compartido |
| `hooks/usePedido.js` | Idem |
| `catalogo/ModalDetalle.jsx` | «No hay modal de detalle» (06-diseno §5.5). Puede volver solo si P-04b lo pide |
| `catalogo/MosaicoSabor.jsx` | 06-diseno §5.5 revierte 06d: **foto real**, no mosaico de color + inicial |

**Carpetas que desaparecen:** `src/components/pedido/` y `src/context/` (hoy existen con un
`.gitkeep` cada una). Con ellas se van el reducer de pedido, `useLocalStorage`, la clave
`heladeria_pedido_v1` y toda la persistencia.

### 9.2 Agregado (21 archivos que la propuesta vieja no contemplaba)

| Nuevo | Origen en 06-diseno |
|---|---|
| `layout/BarraAnuncio.jsx` | §5.1 — barra fija de anuncio encima del header |
| `layout/BandaEncabezado.jsx` | §5.3 — banda rosa pálido de las vistas interiores |
| `ui/Ruta.jsx` | §5.3 — breadcrumb «Inicio / X» |
| `ui/Feston.jsx` | §4 — el elemento firma, que 06d no tenía |
| `ui/Titular.jsx` | §3.3 — titular con palabra de acento en itálica rosa |
| `ui/Polaroid.jsx` | §6.1.4 — la Polaroid del Abuelo sobre la foto del hero |
| `ui/FotoArco.jsx`, `ui/FotoCircular.jsx` | §5.5, §6.1.7, §6.3 — los dos recortes del sistema |
| `secciones/CualEsElTuyo.jsx` | §6.1.3 — el selector de favoritos (5 botones `aria-pressed` + escena de fotos + autoplay; el enlace «Ver los 10 sabores →» vive dentro, no en una banda aparte) |
| `secciones/FormularioContacto.jsx` | §6.4, §8.1, §8.2 — los 5 campos y «Enviar por WhatsApp» |
| `secciones/PedidoEnTresPasos.jsx` | §5.9 — los 3 pasos, compartidos por Inicio y Contacto |
| `catalogo/LaCarta.jsx` + `GrupoCarta.jsx` + `FilaCarta.jsx` | §5.7 y §6.2.5 — la carta agrupada por categoría |
| `catalogo/FilaCarta.jsx` | §5.5, §5.6 y §5.7 — fila única con foto real, fallback y estado agotado (reemplaza a `RejillaSabores`, `TarjetaSabor`, `FotoSabor` y `ui/Pastilla`, que no existen en la Versión final) |
| `ui/TarjetaDato.jsx` | §6.4 — patrón de tarjeta de Contacto (WhatsApp, horario, ubicación) |
| `paginas/` (5 archivos) | §6 — cuatro vistas con breadcrumb, más el 404 |

### 9.3 Cambio de fondo

La propuesta anterior tenía **estado de aplicación** (carrito con reducer, context y
persistencia). Esta no tiene ninguno: el sitio pasó de ser una pequeña aplicación a ser un
**catálogo estático con enlaces salientes**. Es menos código, menos que testear y menos que
romperse — y traslada toda la conversación al canal donde el negocio realmente opera.

---

## 10. Registro

- **2026-10-14** — Creado. Reemplaza al análisis de estructura basado en `06d`. Fuente de
  verdad del diseño: `06-diseno.md`. Pendiente: aprobación de F-01 (enrutado) y las
  cinco preguntas bloqueantes de 06-diseno §10 antes de dar por cerradas las fases 5 y 6.
- **2026-10-15** — F-01 y las cinco bloqueantes de §10 quedan decididas (ver tabla en §8): se
  autoriza `react-router-dom`, precio único, itálica de acento (corregida el 2026-12-15 a Instrument Serif Italic), «La carta» se queda y se le cambia
  el texto. La Fase 5 (Catálogo) sigue bloqueada solo por el trabajo pendiente de conseguir las
  7 fotos de sabor (P-18), no por ninguna decisión.
- **2026-12-15** — Alineación con `06-diseno.md` v3.0.0 y `04-srs.md` v2.2.0 (decisión del
  cliente: "el canvas manda"). Se aplica la tabla de migración de tokens de `06-diseno` §9.1 y se
  corrige la itálica de acento a **Instrument Serif Italic** (no Fraunces). Se quitan del árbol
  `FilaFavorito.jsx`, `BandaSaborDestacado.jsx`, `BandaCircular.jsx`, `RejillaSabores.jsx`,
  `TarjetaSabor.jsx`, `FotoSabor.jsx` y `ui/Pastilla.jsx` (no existen en la Versión final, §9.2);
  se agregan `secciones/FormularioContacto.jsx`, `secciones/PedidoEnTresPasos.jsx` y el hook
  `useSelectorFavorito.js` (reemplaza a `useAcordeonUnico.js`). El total de componentes baja de
  32 a 27.
