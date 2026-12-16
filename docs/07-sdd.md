# 07 — SDD (Software Design Document)

**Proyecto:** La Receta del Abuelo — Helados artesanales, Santo Domingo
**Fecha:** 2026-10-02
**Última actualización:** 2026-12-15 (ver §10 Registro de cambios)
**Depende de:** `04-srs.md` v2.2.0 (pendiente de aprobación)

> Este documento es diseño técnico, no código de producción. Describe estructura,
> contratos de funciones/hooks y decisiones de diseño interno para que Frontend y
> Testing construyan de forma consistente con el SRS.

> **Nota de dirección de diseño (2026-10-14):** este documento fue reescrito para ser
> consistente con `docs/06-diseno.md` (fuente de verdad del diseño vigente) y
> con `docs/07-estructura-src.md` (propuesta de Frontend sobre esa base). El cambio
> principal: desaparece el reducer de pedido (`PedidoContext`/`usePedido`) y se
> documenta en su lugar el diseño técnico del flujo directo por WhatsApp, y la
> navegación pasa de una sola página con anclas a enrutado real con
> `react-router-dom`. Ver §10 para el detalle de cada cambio.

## 1. Estructura de carpetas

> Árbol completo y razonado, con trazabilidad pieza por pieza a `06-diseno`:
> `docs/07-estructura-src.md` §3 y §4. Lo de abajo es un resumen al nivel que necesita
> este documento de diseño técnico; **no duplica** el árbol completo.

```
src/
├── main.jsx              # monta <App/> dentro de <BrowserRouter>, carga CSS globales
├── App.jsx               # define las rutas (react-router-dom) y envuelve en <Layout>
├── config.js              # constantes de comportamiento (sin CLAVE_PEDIDO, ya obsoleta)
│
├── data/                  # helados.json, negocio.json — import estático, sin fetch
│
├── paginas/               # una vista por ruta: Inicio, Menu, Nosotros, Contacto, NoEncontrada
│
├── components/
│   ├── layout/            # Layout, BarraAnuncio, Header, NavPrincipal, BandaEncabezado, Footer
│   ├── secciones/          # Hero, CualEsElTuyo (selector de favoritos), HistoriaNegocio,
│   │                       # CanalWhatsApp, DatosNegocio, PedidoEnTresPasos, FormularioContacto
│   ├── catalogo/           # FiltroCategorias, LaCarta/GrupoCarta/FilaCarta — único catálogo,
│   │                       # todo lo que conoce qué es un sabor
│   └── ui/                 # Boton, Chip, Feston (toldo + festón), Ruta, Titular, FotoArco,
│                            # FotoCircular, Polaroid, TarjetaDato, IconoWhatsApp — sin dominio
│
├── hooks/                  # useHorario, useFiltroCategoria, useSelectorFavorito, useHeaderCompacto
├── utils/                  # whatsapp.js, catalogo.js, formato.js, horario.js — funciones puras
│
└── styles/                 # variables.css (tokens de 06-diseno), global.css

public/
└── img/                    # marca/, helados/ (WebP + fallback), abuelo/ — sin placeholders SVG
                             # una vez lleguen las fotos reales (06-diseno §7)
```

**Qué desapareció respecto a la versión anterior de este documento:** `context/`
(`PedidoContext`) y `components/pedido/` (panel, ítems, totales, formulario). **Qué es
nuevo:** `paginas/` (antes el sitio era una sola página) y las carpetas `layout/`,
`secciones/`, `catalogo/` dentro de `components/`, que reemplazan a la división
anterior `ui/` + `dominio/`.

Esta estructura implementa directamente la restricción de arquitectura de
`04-srs.md` §6: `/ui` no conoce el dominio; la lógica de negocio vive en `/hooks` y
`/utils`, nunca en el JSX de `paginas/` o `components/secciones|catalogo/` (ahí solo
se orquesta, no se calcula).

## 2. Enrutado y flujo de pedido directo — diseño

> **Sección reescrita por completo el 2026-10-14.** Describía el reducer de pedido
> (`AGREGAR`, `CAMBIAR_CANTIDAD`, `ELIMINAR`, `VACIAR`), `PedidoContext` y la
> persistencia combinada en `localStorage`. Todo eso desaparece: no hay carrito, no
> hay estado compartido entre componentes, y por lo tanto no hay nada que un reducer
> necesite administrar. Lo que sustituye a esa lógica es, por un lado, el enrutado
> (que reemplaza la navegación por anclas) y, por otro, un flujo sin estado que
> construye un enlace `wa.me` en cada click. Ver `04-srs.md` RF-01, RF-02 y RF-22 a
> RF-25, y `06-diseno.md` §8.

### 2.1 Enrutado

- `main.jsx` monta `<App />` dentro de `<BrowserRouter>`.
- `App.jsx` define las rutas y las envuelve en `<Layout>` (que a su vez renderiza
  `BarraAnuncio` + `Header` + `Festón` + el contenido de la ruta + `Footer`):

  | Ruta | Página | Notas |
  |---|---|---|
  | `/` | `paginas/Inicio.jsx` | Usa `Hero` en vez de `BandaEncabezado` |
  | `/menu` | `paginas/Menu.jsx` | `BandaEncabezado` con breadcrumb «Inicio / Menú» |
  | `/nosotros` | `paginas/Nosotros.jsx` | `BandaEncabezado` con breadcrumb «Inicio / Nosotros» |
  | `/contacto` | `paginas/Contacto.jsx` | `BandaEncabezado` con breadcrumb «Inicio / Contacto» |
  | `*` (cualquier otra) | `paginas/NoEncontrada.jsx` | Marco común + enlace de regreso a `/` |

- Al cambiar de ruta, el scroll y el foco vuelven al inicio del contenido principal
  (CA-01.4 de `04-srs.md`); se recomienda un componente pequeño (`DesplazarAlTope` o
  equivalente) que escuche los cambios de ubicación.
- `document.title` se actualiza por vista (RNF-32): cada componente de `paginas/`
  es responsable del suyo (por ejemplo, con un `useEffect` mínimo; no se introduce
  una librería nueva solo para esto).
- Esta sección reemplaza por completo a la anterior "arquitectura de página única con
  navegación por anclas": ya no existen anclas (`#destacados`, `#vitrina`, etc.) en
  ningún lugar del código.

### 2.2 Flujo de pedido: catálogo → Contacto → WhatsApp (sin estado)

No hay reducer, no hay contexto, no hay `dispatch`. **En la Versión final ninguna fila
del catálogo abre WhatsApp directamente** (`06-diseno` §8.1): es un embudo único hacia
`/contacto`. La secuencia completa:

```
Click en "Pedir →" (FilaCarta, siempre un <a>)
  → navega a /contacto

Click en "Enviar por WhatsApp" (FormularioContacto)
  → construirMensajeFormulario(datosDelFormulario)      // utils/whatsapp.js
  → construirEnlaceWhatsApp(negocio.whatsapp, mensaje)   // utils/whatsapp.js
  → window.open(enlace, "_blank", "noopener,noreferrer")
```

No se guarda nada en memoria entre un click y el siguiente: `FormularioContacto` lee
sus propios campos al pulsar el botón y arma el mensaje en el mismo evento. El botón
"Pedir" del header, el CTA "Pedir por WhatsApp" del Hero, las bandas de llamada y la
tarjeta de WhatsApp de Contacto siguen la misma mecánica que antes, con
`construirMensajeGenerico()` en vez de `construirMensajeFormulario(...)`.

**Comportamiento con `disponible: false`:** `FilaCarta` sigue renderizando un `<a>`
funcional hacia `/contacto` (es el mismo embudo que cualquier otra fila); solo cambia
el texto de la acción a "Avísame cuando vuelva" y el `aria-label` (cerrado, P-14), y
se aplican los estilos de agotado (nombre tachado, foto en escala de grises). No hay
ningún elemento `disabled` ni `aria-disabled`, porque la acción real (escribir por
Contacto) sigue disponible.

### 2.3 Por qué no hay estado global (justificación de diseño)

La versión anterior de este documento necesitaba un reducer porque el carrito tenía
que recordar ítems entre la Vitrina y el Panel de pedido: dos componentes distintos
necesitaban leer y escribir el mismo dato. En el flujo directo, el único "estado" de
un pedido es el texto de un mensaje, y ese texto se construye y se consume en el
mismo evento de click, dentro del mismo componente. No hay una segunda pantalla que
necesite leer ese dato después. Por eso la eliminación del reducer no es una
simplificación cosmética: es consecuencia directa de que ya no existe el problema que
el reducer resolvía.

## 3. Hooks — contratos de diseño

> `usePedido` y `useLocalStorage` (de pedido) **se eliminan**: no hay estado de
> pedido que envolver ni persistir.

### `useHorario(horario)`
Recibe el arreglo `horario` de `negocio.json`. Expone:
- `abierto` → `boolean`
- `horarioHoy` → `{ dia, abre, cierra } | null`
- `horarioSemana` → arreglo de 7 días con un flag `esHoy` por elemento, listo para
  renderizar en Contacto (RF-28) sin que el componente tenga que calcular fechas.

Recalcula al montar y, para que el estado "abierto/cerrado" no quede desactualizado
si el usuario deja la pestaña abierta cruzando el horario de cierre, se recomienda un
intervalo de recálculo (ej. cada minuto) implementado dentro del hook. *(Uso
condicionado a RF-30, que quedó como Could — ver `04-srs.md` §3.6.)*

### `useFiltroCategoria(helados)`
Recibe el catálogo completo. Expone:
- `categoriaSeleccionada`, `setCategoriaSeleccionada` (incluye el valor especial de
  `FILTRO_TODOS` en `config.js`).
- `heladosFiltrados` → arreglo derivado, filtrado por categoría.
- `conteos` → objeto `{ todos, frutales, cremosos, especiales }`, calculado con
  `utils/catalogo.js` (RF-16), nunca escrito a mano.

**Nota abierta:** `04-srs.md` RF-04.3/RF-04.4 de la versión v1 (buscador de texto
combinado con el filtro) fue retirado en la v2.0.0 porque no se observó en `06-diseno`
(ver `04-srs.md` §3.12 y PC-07). Si el usuario pide recuperarlo, este hook es el
lugar donde se agregaría `textoBusqueda`/`setTextoBusqueda`, combinando ambos
filtros con AND — no se implementa mientras no se confirme.

### `useSelectorFavorito(sabores, intervalo = 4500)`
Hook de dominio (vive junto a `CualEsElTuyo`, RF-13; no es agnóstico como los demás
de este archivo, porque conoce la lista de favoritos). **Reemplaza a
`useAcordeonUnico`**: el patrón real no es un acordeón con `aria-expanded`/
`aria-controls`, es un grupo de botones `aria-pressed` con autoplay. Expone:
- `indiceActivo` → `number`, siempre uno activo (no `null`): arranca en `0`.
- `activar(indice)` → cambia el sabor activo; se llama tanto en `onClick` como en
  `onMouseEnter` del mismo botón.
- `estaActivo(indice)` → `boolean`, para que cada botón decida su propio
  `aria-pressed`.
- Internamente corre un intervalo de `4500` ms que llama a `activar` con el
  siguiente índice, y se cancela de forma permanente en la primera llamada manual a
  `activar` (clic o `hover`) o si `matchMedia('(prefers-reduced-motion: reduce)')`
  es verdadero al montar.

### `useHeaderCompacto(umbral = UMBRAL_SCROLL_HEADER)`
Recibe el umbral de scroll de `config.js` (80px). Expone `compacto` → `boolean`.
*(Uso condicionado a RF-07, que quedó como Could: `06-diseno` no describe este
comportamiento — ver `04-srs.md` §3.1.)*

## 4. Utils — contratos de diseño (funciones puras)

### `utils/horario.js`
- `estaAbiertoAhora(horario, fechaActual = new Date())` → `boolean`
- `obtenerHorarioHoy(horario, fechaActual = new Date())` → `{ dia, abre, cierra } | null`
- `formatearHorarioSemana(horario, fechaActual = new Date())` → arreglo de 7 entradas
  con `esHoy` calculado.

Casos límite a cubrir en tests (RNF-44): día con `abre`/`cierra` en `null`, hora
exactamente igual al borde de apertura/cierre, cálculo por índice de día (no por el
texto del día, que en el JSON lleva tilde y mayúscula de forma inconsistente — ver
`04-srs.md` Anexo A.1 ítem 16).

### `utils/formato.js`
- `formatearPrecio(numero)` → `string` (ej. `"RD$90"`), formato consistente con
  moneda dominicana, sin decimales si los precios son enteros.
- `formatearTelefono(whatsapp)` → `string` legible (ej. `"18295980857"` →
  `"829-598-0857"`).
- `nombrePresentacion(presentacion)` → `string`: centraliza el vocabulario que ve el
  cliente (ej. "Vasito 8 oz") para que, si P-15 cambia el modelo de presentaciones,
  el ajuste sea de un solo archivo (`04-srs.md` §6.5 regla 5).

### `utils/catalogo.js`
- `agruparPorCategoria(helados)` → `{ frutales: Helado[], cremosos: Helado[], especiales: Helado[] }`, usado por "La carta" (RF-21).
- `contarPorCategoria(helados)` → `{ todos, frutales, cremosos, especiales }`, usado
  por `FiltroCategorias` (RF-16) y por `useFiltroCategoria`.
- `obtenerDestacados(helados)` → arreglo de helados con `destacado: true`, usado por
  `CualEsElTuyo` (RF-13).

**Elimina `obtenerMasPedida`:** el dato ya no es un booleano `masPedida` único, es el
campo de texto `etq` (string opcional) de cada sabor (ver `06-diseno` §9.3, cierra
PC-03). `FilaCarta` (RF-19, RF-21) lee `sabor.etq` directo, sin pasar por
`utils/catalogo.js`.

### `utils/whatsapp.js`
- `construirMensajeGenerico()` → `string`: devuelve el texto fijo "Hola, quiero hacer
  un pedido de helado." (RF-24), centralizado en un único lugar del código.
- `construirMensajeFormulario(datos)` → `string`: arma el texto a partir de los cinco
  campos del formulario de Contacto — `nombre`, `whatsapp`, `tipoPedido`, `fecha` y
  `mensaje` (sabores y cantidades en texto libre) — siguiendo el mismo patrón de
  construcción segura que `construirMensajeGenerico` (RF-33). Un campo vacío se omite
  o se marca "sin especificar"; no rompe el mensaje. **Reemplaza a
  `construirMensajeSabor`**, que armaba el texto por sabor y ya no existe: en la
  Versión final ninguna fila de "La carta" abre `wa.me` directamente (`06-diseno`
  §8.1, RF-22 y RF-23 retirados en `04-srs.md`).
- `construirEnlaceWhatsApp(telefono, mensaje)` → `string`: retorna
  `https://wa.me/<telefono>?text=<mensaje codificado con encodeURIComponent>`,
  limpiando el teléfono de espacios/guiones antes de formar la URL (CA-25.3). La usan
  tanto `construirMensajeGenerico` como `construirMensajeFormulario`.

Estas funciones separadas (en vez de una sola que hiciera todo) permiten testear el
formato del mensaje de forma independiente de la construcción del enlace (RNF-44).

## 5. Persistencia en `localStorage`

> **Eliminada 2026-10-14.** Esta sección describía la clave `heladeria_pedido_v1`,
> la lectura/escritura del pedido combinado y la limpieza al "vaciar". **No aplica**:
> sin carrito no hay nada que persistir. El sitio no usa `localStorage`,
> `sessionStorage` ni cookies para ningún propósito (RNF-26).

## 6. Estados de UI a diseñar explícitamente

- **Menú — filtro sin resultados**: solo aplica si se recupera el buscador de texto
  retirado (ver nota en §3, `useFiltroCategoria`); con solo el filtro de categoría no
  ocurre, porque todas las categorías tienen al menos un sabor.
- **Fila de "La carta" — agotada**: `disponible: false` (RF-20). La fila **sigue siendo
  un enlace funcional** a `/contacto` (no un botón deshabilitado); cambia el nombre y
  precio a `--gris` con `line-through`, la foto a escala de grises, y la acción a
  "Avísame cuando vuelva" (cerrado, P-14), con el `aria-label` compuesto correspondiente.
- **Fila de "La carta" — sin foto**: aplica el fallback de `06-diseno` §5.6 (foto genérica en escala de
  grises cálida + capa `--rosa` al 12% + nombre del sabor) mientras no existan las
  7 fotos pendientes (RF-18, P-18).
- **Selector "¿Cuál es el tuyo?" — un sabor activo a la vez**: al activar uno, el que
  estuviera activo pasa a `aria-pressed="false"` (RF-13), gestionado por
  `useSelectorFavorito`. No es un acordeón: no hay panel que expandir con
  `aria-expanded`/`aria-controls`.
- **Bloque de favoritos — vacío**: si ningún sabor tiene `destacado: true` y
  `disponible: true`, todo el bloque (RF-13) se oculta sin romper el layout.
- **Contacto — mapa ausente**: sección de mapa no se renderiza si `mapaEmbedUrl` es
  `null`/ausente (RF-29).

## 7. Accesibilidad — diseño de comportamiento

- **Selector de favoritos**: cada sabor es un `<button aria-pressed>` (no
  `aria-expanded`/`aria-controls`: no hay panel que expandir). Operable con `Tab`,
  `Enter` y `Espacio`, por tap y también por `hover` (cerrado, RF-13 y P-01); el
  autoplay nunca mueve el foco del teclado.
- **Chips de filtro**: `<button aria-pressed>`, nunca enlaces (RF-16).
- **Breadcrumb**: `<nav aria-label="Ruta">`, con "Inicio" como enlace real a `/`
  (RF-09).
- **Enlace activo del nav**: `aria-current="page"` (RF-06), sin depender solo del
  color para distinguirlo (RNF-22).
- **Botones de solo ícono** (ej. ícono de WhatsApp dentro del botón "Pedir"): llevan
  `aria-label` explícito describiendo la acción, no el ícono (RNF-20).
- **Enlaces salientes a WhatsApp**: `target="_blank" rel="noopener noreferrer"`
  (RNF-27) e indicación a lectores de pantalla de que abren en una pestaña nueva.
- **Festón decorativo**: `aria-hidden="true"`, nunca contenido real (RNF-07 de
  `04-srs.md`).
- **Qué se elimina de esta sección:** el "hook/utilidad de foco atrapado reutilizable
  para Modal de detalle y Drawer/Hoja de pedido" de la versión anterior. Ni el modal
  ni el drawer existen en la Versión final (`06-diseno` §5.5: "no hay modal de detalle. No
  hay panel de pedido. No hay carrito."). Si P-04b se resuelve a favor de construir
  una vista de detalle ampliada, este documento debe actualizarse para volver a
  especificar un `ui/Modal.jsx` con foco atrapado y cierre con `Esc`; mientras tanto,
  no se construye.
- **Qué se elimina también:** la región `aria-live="polite"` que anunciaba "Se
  agregó [helado] al pedido". Ya no existe la acción de "agregar al pedido": pedir un
  sabor abre directamente WhatsApp, así que no hay un estado intermedio que anunciar
  dentro del sitio.

## 8. Mapeo de componentes a requisitos funcionales

| Componente (sugerido) | RF que implementa (`04-srs.md`) |
|---|---|
| `layout/BarraAnuncio` | RF-03 |
| `layout/Header` + `layout/NavPrincipal` | RF-04, RF-05, RF-06, RF-07, RF-24 (botón "Pedir" genérico) |
| `ui/Feston` | RF-08 |
| `layout/BandaEncabezado` + `ui/Ruta` + `ui/Titular` | RF-09 |
| `layout/Footer` | RF-10 |
| `secciones/Hero` | RF-11, RF-12, RF-24 (CTA "Pedir por WhatsApp") |
| `secciones/CualEsElTuyo` + `hooks/useSelectorFavorito` | RF-13 |
| — (no se construye) | RF-14, RF-15 (retirados, `06-diseno` §9.2) |
| `catalogo/FiltroCategorias` + `ui/Chip` | RF-16 |
| — (no se construye) | RF-17 (retirado) |
| `catalogo/FilaCarta` | RF-18 |
| `catalogo/FilaCarta` (etiqueta `etq` en texto, sin componente `Pastilla`) | RF-19 |
| `catalogo/FilaCarta` + `ui/Boton` (estado agotado, enlace siempre activo) | RF-20 |
| `catalogo/LaCarta` + `catalogo/GrupoCarta` + `catalogo/FilaCarta` | RF-21 |
| — (no se construye) | RF-22, RF-23 (retirados; el embudo es único hacia `/contacto`) |
| `layout/Header`, `secciones/Hero`, bandas de llamada + `utils/whatsapp.js` | RF-24 |
| `utils/whatsapp.js` | RF-25 |
| `paginas/Nosotros` + `secciones/HistoriaNegocio` + `ui/FotoArco` + `ui/Polaroid` | RF-26 |
| `secciones/CanalWhatsApp` + `ui/IconoWhatsApp` | RF-27 |
| `secciones/DatosNegocio` + `secciones/PedidoEnTresPasos` + `ui/TarjetaDato` + `hooks/useHorario` | RF-28 |
| — (no se construye) | RF-29 (retirado: no hay mapa) |
| `utils/horario.js` + `hooks/useHorario` | RF-30 (capacidad disponible, no mostrada) |
| `data/*.json` + `utils/catalogo.js` | RF-31 |
| — (no se construye) | RF-32 (Won't, pendiente de decisión del usuario — P-16) |
| `secciones/FormularioContacto` + `utils/whatsapp.js` | RF-33 |

Esta tabla es la referencia de trazabilidad que Frontend y Testing deben usar para
verificar cobertura completa del SRS. **Lo que se cae de la tabla anterior:**
`PanelPedido` (Drawer/HojaInferior) y `ModalDetalleHelado`: no tienen fila porque no
se construyen (ver §2 y §7).

## 9. Convenciones

- Nombres de componentes, hooks, variables y comentarios en español, descriptivos
  (ej. `useSelectorFavorito`, no `useFavoriteSelector`).
- Un archivo de test por módulo de `/utils`, ubicado espejando la ruta del módulo
  probado (ej. `utils/whatsapp.test.js` o `test/utils/whatsapp.test.js`, según la
  convención de Vitest que fije Frontend al instalarlo — ver `04-srs.md` §7.4, que
  señala que `vitest` todavía no está en `package.json`).
- Ningún componente de `components/catalogo/` o `components/secciones/` debe calcular
  precios, fechas, ni construir el mensaje de WhatsApp directamente: siempre delega a
  `/hooks` o `/utils`.
- Un componente por archivo (`PascalCase.jsx`) con su `.module.css` hermano, salvo
  los que no pintan nada (`main.jsx`, `App.jsx`) o cuyo CSS Module sería un archivo
  vacío (`ui/IconoWhatsApp.jsx`, que es un `<svg>` que hereda `currentColor`).

## 10. Registro de cambios

- **2026-10-02** — Versión original. Describía un reducer de pedido con cuatro
  acciones (`AGREGAR`, `CAMBIAR_CANTIDAD`, `ELIMINAR`, `VACIAR`), `PedidoContext`,
  `usePedido`, persistencia combinada en `localStorage` bajo la clave
  `heladeria_pedido_v1`, y una estructura de carpetas con `context/` y
  `components/dominio/` sobre una navegación de una sola página con anclas.
- **2026-10-14** — Reescritura por cambio de dirección de diseño. Fuente de verdad:
  `docs/06-diseno.md`, y `docs/07-estructura-src.md` para la estructura de
  Frontend derivada de ella. Alineado con `docs/04-srs.md` v2.0.0 (misma numeración
  de RF). Cambios principales:
  - Se elimina por completo el §2 anterior (reducer de pedido, `PedidoContext`,
    `usePedido`) y se reemplaza por el diseño del enrutado con `react-router-dom` y
    del flujo de pedido directo por WhatsApp, sin estado compartido.
  - Se elimina el §5 anterior (persistencia en `localStorage`): ya no aplica.
  - §1 (estructura de carpetas) se actualiza: desaparecen `context/` y
    `components/pedido/`; aparecen `paginas/` y la división
    `layout/secciones/catalogo/ui` dentro de `components/`.
  - §3 y §4 (hooks y utils) se reescriben: desaparecen `usePedido` y
    `useLocalStorage` (de pedido); aparecen `useFiltroCategoria`,
    `useAcordeonUnico`, `useHeaderCompacto`, y `utils/catalogo.js`;
    `utils/whatsapp.js` cambia de firma (arma mensaje por sabor, no por pedido
    completo).
  - §7 (accesibilidad) retira el foco atrapado de modal/drawer y la región
    `aria-live` de "se agregó al pedido"; agrega el detalle de accesibilidad del
    acordeón y del breadcrumb.
  - §8 (mapeo de componentes a RF) se actualiza a la numeración RF-01 a RF-32 de
    `04-srs.md` v2.0.0.
  - El Módulo "botón flotante de WhatsApp" (RF-32) no tiene fila de componente
    porque no se construye en esta versión; la decisión de fondo (P-16) sigue
    pendiente del usuario y se documenta como tal en `04-srs.md`, no se decide aquí.
- **2026-12-15** — Revisión funcional por decisión del cliente ("el canvas manda",
  `06-diseno.md` v3.0.0 §9.2, `04-srs.md` v2.2.0). La reescritura de 2026-10-14 asumía
  una rejilla de tarjetas con pill y un acordeón de favoritos que, al leer el código
  real del canvas, **no existen**. Cambios:
  - §1: el árbol pierde `FilaFavorito`, `BandaSaborDestacado`, `BandaCircular`,
    `RejillaSabores`, `TarjetaSabor`, `FotoSabor` y `ui/Pastilla`; gana
    `FormularioContacto` y `PedidoEnTresPasos`.
  - §2.2: el flujo de pedido ya no es "tarjeta → `wa.me` directo"; es "fila de
    `LaCarta` → `/contacto` → formulario → `wa.me`". El estado agotado deja de ser un
    elemento no accionable: sigue siendo un enlace, solo cambia el texto.
  - §3: `useAcordeonUnico` se reemplaza por `useSelectorFavorito` (grupo de
    `aria-pressed` con autoplay de 4,5 s, no un panel que se expande).
  - §4: `obtenerMasPedida` desaparece (el dato es el campo de texto `etq`, no un
    booleano); `utils/whatsapp.js` cambia `construirMensajeSabor` por
    `construirMensajeFormulario(datos)`.
  - §6 y §7: los estados de UI y la accesibilidad del "acordeón" pasan a describir el
    selector de favoritos y la fila agotada de "La carta" (siempre navegable).
  - §8: la tabla de mapeo se actualiza a RF-01 a RF-33 de `04-srs.md` v2.2.0; RF-14,
    15, 17, 22 y 23 quedan sin fila de componente (retirados); RF-29 también (sin
    mapa); se agrega la fila de RF-33.
