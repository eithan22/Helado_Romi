# 07 — SDD (Software Design Document)

**Proyecto:** La Receta del Abuelo — Helados artesanales, Santo Domingo
**Fecha:** 2026-10-02
**Última actualización:** 2026-10-14 (ver §10 Registro de cambios)
**Depende de:** `04-srs.md` v2.0.0 (pendiente de aprobación)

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
│   ├── secciones/          # Hero, CualEsElTuyo/FilaFavorito, BandaSaborDestacado, BandaCircular,
│   │                       # HistoriaNegocio, CanalWhatsApp, DatosNegocio
│   ├── catalogo/           # FiltroCategorias, RejillaSabores, TarjetaSabor, FotoSabor,
│   │                       # LaCarta/GrupoCarta/FilaCarta — todo lo que conoce qué es un sabor
│   └── ui/                 # Boton, Chip, Pastilla, Feston, Ruta, Titular, FotoArco,
│                            # FotoCircular, Polaroid, TarjetaDato, IconoWhatsApp — sin dominio
│
├── hooks/                  # useHorario, useFiltroCategoria, useAcordeonUnico, useHeaderCompacto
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

### 2.2 Flujo de pedido directo por WhatsApp (sin estado)

No hay reducer, no hay contexto, no hay `dispatch`. La secuencia completa, por sabor:

```
Click en "Pedir este sabor" (TarjetaSabor)
  → construirMensajeSabor(helado, { cantidad: 1 })     // utils/whatsapp.js
  → construirEnlaceWhatsApp(negocio.whatsapp, mensaje)  // utils/whatsapp.js
  → window.open(enlace, "_blank", "noopener,noreferrer")
```

No se guarda nada en memoria entre un click y el siguiente: cada botón "Pedir este
sabor" es autosuficiente y recibe el `helado` completo como prop. El botón "Pedir"
del header y el CTA "Pedir por WhatsApp" del Hero siguen la misma mecánica, pero con
`construirMensajeGenerico()` en vez de `construirMensajeSabor(...)`.

**Comportamiento con `disponible: false`:** el componente `TarjetaSabor` no renderiza
un `<a>` funcional para el botón, sino un elemento no accionable (`<span>`/`<button
disabled>`, a definir por Frontend) con el texto "Avísame cuando vuelva" (texto
propuesto en `06-diseno` §8.1, pendiente de confirmación — P-14). No se llama a
`construirMensajeSabor` en ese caso.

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

### `useAcordeonUnico()`
Hook genérico (sin dominio) para "un panel abierto a la vez", usado por
`CualEsElTuyo`/`FilaFavorito` (RF-13). Expone:
- `indiceAbierto` → `number | null`
- `alternar(indice)` → cierra el que estuviera abierto si es distinto, o cierra el
  actual si se vuelve a pulsar el mismo.
- `estaAbierto(indice)` → `boolean`, para que cada `FilaFavorito` decida su propio
  `aria-expanded`.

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
- `obtenerMasPedida(helados)` → helado con `masPedida: true` (como máximo uno), usado
  por `Pastilla` dentro de `TarjetaSabor` y por `FilaCarta` (RF-19).

### `utils/whatsapp.js`
- `construirMensajeSabor(helado, opciones = { cantidad: 1 })` → `string`: arma el
  texto plano con el nombre del sabor, su(s) presentación(es) con precio, la cantidad
  (por defecto `1`) y la pregunta de cierre sobre la fecha, siguiendo la plantilla
  literal de `06-diseno` §8.2 (ver `04-srs.md` RF-23). Si el helado tiene más de una
  presentación y P-15 no se ha resuelto a favor de un precio único, lista todas las
  presentaciones con su precio.
- `construirMensajeGenerico()` → `string`: devuelve el texto fijo "Hola, quiero hacer
  un pedido de helado." (RF-24), centralizado en un único lugar del código.
- `construirEnlaceWhatsApp(telefono, mensaje)` → `string`: retorna
  `https://wa.me/<telefono>?text=<mensaje codificado con encodeURIComponent>`,
  limpiando el teléfono de espacios/guiones antes de formar la URL (CA-25.3).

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
- **Tarjeta — agotado**: `disponible: false` (RF-20). El botón de pedido no es un
  enlace funcional; muestra "Avísame cuando vuelva" (texto propuesto, P-14) y expone
  su estado a lectores de pantalla (`aria-disabled` o equivalente).
- **Tarjeta — sin foto**: aplica el fallback de `06-diseno` §5.6 (foto genérica en escala de
  grises cálida + capa `--rosa` al 12% + nombre del sabor) mientras no existan las
  7 fotos pendientes (RF-18, P-18).
- **Acordeón "¿Cuál es el tuyo?" — un panel a la vez**: al abrir uno, el que estuviera
  abierto se cierra (RF-13), gestionado por `useAcordeonUnico`.
- **Bloque de favoritos — vacío**: si ningún sabor tiene `destacado: true` y
  `disponible: true`, todo el bloque (RF-13 y RF-14) se oculta sin romper el layout.
- **Contacto — mapa ausente**: sección de mapa no se renderiza si `mapaEmbedUrl` es
  `null`/ausente (RF-29).

## 7. Accesibilidad — diseño de comportamiento

- **Acordeón de favoritos**: cada fila es un `<button aria-expanded aria-controls>`
  controlando un panel con `id` propio. Operable con `Tab`, `Enter` y `Espacio`; en
  móvil, disparo por tap (nunca solo `hover`, ver RF-13 y P-01).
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
| `secciones/CualEsElTuyo` + `secciones/FilaFavorito` | RF-13 |
| `secciones/BandaSaborDestacado` | RF-14 |
| `secciones/BandaCircular` | RF-15 |
| `catalogo/FiltroCategorias` + `ui/Chip` | RF-16 |
| `catalogo/RejillaSabores` + `catalogo/TarjetaSabor` | RF-17 |
| `catalogo/FotoSabor` | RF-18 |
| `ui/Pastilla` (dentro de `TarjetaSabor` y `FilaCarta`) | RF-19 |
| `catalogo/TarjetaSabor` + `ui/Boton` (estado agotado) | RF-20 |
| `catalogo/LaCarta` + `catalogo/GrupoCarta` + `catalogo/FilaCarta` | RF-21 |
| `catalogo/TarjetaSabor` + `utils/whatsapp.js` | RF-22, RF-23, RF-25 |
| `layout/Header`, `secciones/Hero` + `utils/whatsapp.js` | RF-24 |
| `paginas/Nosotros` + `secciones/HistoriaNegocio` + `ui/FotoCircular` | RF-26 |
| `secciones/CanalWhatsApp` + `ui/IconoWhatsApp` | RF-27 |
| `secciones/DatosNegocio` + `ui/TarjetaDato` + `hooks/useHorario` | RF-28, RF-29 |
| `utils/horario.js` + `hooks/useHorario` | RF-30 (capacidad disponible, no mostrada) |
| `data/*.json` + `utils/catalogo.js` | RF-31 |
| — (no se construye) | RF-32 (Won't, pendiente de decisión del usuario — P-16) |

Esta tabla es la referencia de trazabilidad que Frontend y Testing deben usar para
verificar cobertura completa del SRS. **Lo que se cae de la tabla anterior:**
`PanelPedido` (Drawer/HojaInferior) y `ModalDetalleHelado`: no tienen fila porque no
se construyen (ver §2 y §7).

## 9. Convenciones

- Nombres de componentes, hooks, variables y comentarios en español, descriptivos
  (ej. `useAcordeonUnico`, no `useSingleAccordion`).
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
