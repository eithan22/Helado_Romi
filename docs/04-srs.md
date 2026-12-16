# Especificación de Requisitos de Software (SRS)

**Producto:** Sitio web de La Receta del Abuelo — Helados artesanales, Santo Domingo
**Documento:** `docs/04-srs.md`
**Versión:** 2.2.0 (borrador para revisión)
**Fecha:** 2026-12-15
**Estándares de referencia:** IEEE Std 830-1998 e ISO/IEC/IEEE 29148:2018
**Estado:** PENDIENTE DE APROBACIÓN EXPLÍCITA DEL USUARIO

> **Nota sobre el PDF.** Este documento no se convierte a PDF desde el repositorio. Una vez
> aprobado, llévalo a Claude.ai para generar la versión con diseño profesional.

---

## 0. Control del documento

### 0.1 Historial de versiones

| Versión | Fecha | Autor | Cambios |
|---|---|---|---|
| 2.2.0 | 2026-12-15 | Planificación (`documentacion-tecnica`), por decisión del cliente | **Revisión funcional pendiente que dejó anotada la versión 2.1.1.** Aplica la decisión del cliente: "el canvas manda". Se reescriben RF-13 (selector interactivo, ya no acordeón), RF-08 (se agrega el toldo a rayas), RF-21 («La carta» pasa a ser el único catálogo, sube a Must) y RF-28 (las 4 vías reales + formulario + 3 pasos, sin mapa). Se retiran RF-14, RF-15, RF-17, RF-19, RF-22, RF-23 y RF-29 (quedan sin objeto en la Versión final; se marcan Won't con su reemplazo). Se agrega **RF-33 — Formulario de Contacto**, que abre `wa.me` con el mensaje compuesto de sus 5 campos (cierra **P-23**, decisión directa del cliente, sin backend ni servicio externo). Se simplifica CA-09.4 (ya estaba hecho en 2.1.1). Se actualizan las tablas de prioridades (§3.8), de trazabilidad (§7.1, §7.2), el flujo (§3.9), la secuencia (§3.11), los casos de uso CU-01 y CU-03, y la lista de preguntas cerradas (Anexo A.3) para que queden consistentes con `06-diseno.md` v3.0.0 §9.2. |
| 1.0.0 | 2026-10-02 | Planificación (`documentacion-tecnica`) | Versión base (borrada sin respaldo en la limpieza del 2026-10-15; no recuperable). Describía un sitio de una página con carrito, modal de detalle, panel de pedido con `localStorage` y botón flotante, bajo la dirección visual "Vitrina de Menta" y el nombre "Heladería virtual de la tía". |
| 2.0.0 | 2026-10-14 | Planificación (`documentacion-tecnica`) | Reescritura completa. Alinea el SRS con la **Versión final** del diseño (`06-diseno.md`) y con la decisión del usuario del 2026-10-14 de sustituir el carrito por **pedido directo de un sabor a la vez**. Introduce cuatro vistas con enrutado, los requisitos de los componentes nuevos, métricas medibles en los requisitos no funcionales, trazabilidad hacia `src/` y la lista consolidada de puntos por confirmar. Retira los requisitos del carrito, del modal y del botón flotante (ver §3.12). |
| 2.1.1 | 2026-12-15 | Diseño (`06-diseno.md` v3.0.0) | **Solo alineación de tokens y tipografías con el diseño real.** No cambia ningún requisito funcional ni el alcance. Se sustituyen los nombres y hex de token estimados (`--vino-tinta`, `--rosa-hover`, `--rosa-palido`, `--arena`, `--texto-suave`, `#3D1620`, `#B23457`, `#FBF5EC`…) por los once tokens reales del canvas (§5.1.2); se recalcula RNF-13 con los ratios reales; se confirma Figtree y se corrige la itálica de acento a **Instrument Serif Italic** (P-09, P-20); se cierran P-19, P-21, P-22 y DEP-03. **Pendiente de una revisión funcional aparte:** `06-diseno` §9.2 lista nueve requisitos (RF-07, 13, 14, 15, 17, 19, 22 a 25 y 28) que la Versión final deja sin objeto o resuelve de otra forma. |
| 2.1.0 | 2026-10-15 | Usuario, en conversación directa | Se cierran los 5 puntos bloqueantes de §A.3 y F-01: react-router-dom autorizado (F-01), precio único (P-15), «La carta» se queda con el subtítulo corregido en vez de construir un detalle ampliado (P-04/P-04b), itálica real para el acento de los titulares (P-09; la familia correcta es **Instrument Serif Italic**, corregida el 2026-12-15), y las 7 fotos de sabor faltantes las consigue el usuario (P-18). Ver §A.3 para el detalle; los RF individuales que todavía dicen «Por confirmar: P-15» etc. deben leerse resueltos según esta tabla. |

### 0.2 Estado de aprobación

| Documento | Estado | Observación |
|---|---|---|
| `03-prd.md` | Pendiente de aprobación | Redactado antes de la Versión final. Sus RF-04, RF-05 y RF-08 quedan superados por este SRS (ver §A.1). Se recomienda actualizarlo. |
| `04-srs.md` (este) | Pendiente de aprobación | Hasta la aprobación del usuario, los requisitos marcados como **Por confirmar** son provisionales. |

### 0.3 Jerarquía de fuentes (qué gana cuando hay contradicción)

1. Decisiones explícitas del usuario registradas en `06-diseno.md` §8 y §9.
2. `06-diseno.md` (diseño visual y de contenido vigente).
3. `07-estructura-src.md` (contrato de arquitectura frontend vigente).
4. Código existente en `src/` (hecho verificable del estado actual).
5. `01-descubrimiento.md`, `02-oportunidad.md`, `03-prd.md`, `05-roadmap.md`, `07-sdd.md` y `docs/diagramas/` (anteriores a la Versión final; se conservan los requisitos que no la contradicen).

Las direcciones de diseño descartadas (Sello de Colmado, Calco de Valentino, Azul Aviador, Crema y
Marrón, Menta) y sus prototipos ya no están en el repositorio — se eliminaron en la limpieza del
2026-10-15 porque no aportaban nada que `06-diseno.md` no cubra ya.

### 0.4 Convenciones del documento

| Convención | Significado |
|---|---|
| `RF-xx` / `RNF-xx` | Requisito funcional / no funcional, con identificador único y estable |
| `CA-xx.n` | Criterio de aceptación `n` del requisito `xx` (verificable) |
| **M / S / C / W** | MoSCoW: **M**ust (obligatorio), **S**hould (debería), **C**ould (podría), **W**on't (no en esta versión) |
| Verificación | **P** = prueba (automatizada o manual), **I** = inspección de código o artefacto, **D** = demostración, **A** = análisis o medición con herramienta |
| **Por confirmar** | Información que no está en la documentación o que depende de una decisión abierta. Se cita el identificador de origen (`P-xx` de `06-diseno` §10, `F-01` de `07-estructura-src` §2.1, o `PC-xx` de este SRS, §A.3) y se indica un comportamiento **provisional** para poder construir |
| Estado en `src/` | **Hecho**, **Parcial**, **Pendiente** u **Obsoleto**, medido contra el repositorio al 2026-10-14 |

---

## 1. Introducción

### 1.1 Propósito

Este documento especifica de forma completa, consistente y verificable los requisitos del sitio
web de La Receta del Abuelo. Sirve como contrato entre Planificación, Diseño, Frontend, Testing,
Seguridad y Despliegue: define **qué** debe hacer y **con qué calidad**, no **cómo** se programa
(eso vive en `07-sdd.md` y `07-estructura-src.md`).

Audiencia: la persona que encarga el sitio, el desarrollador frontend que lo construye, quien
valida la calidad (Testing) y el evaluador de portafolio que revisa el proyecto.

### 1.2 Alcance

**Producto:** sitio web de varias vistas, mobile-first, 100 % estático (sin backend, sin base de
datos, sin pagos), que presenta el catálogo de diez sabores de helado artesanal y permite pedir
un sabor abriendo WhatsApp con un mensaje ya redactado.

**Dentro del alcance**
- Cuatro vistas: Inicio, Menú, Nosotros y Contacto, más una vista de página no encontrada.
- Catálogo con filtro por categoría, tarjetas con foto y listado «La carta».
- Pedido directo de un sabor mediante enlace `wa.me`.
- Contenido editable desde dos archivos JSON.
- Accesibilidad WCAG 2.1 AA, SEO básico y previsualización al compartir enlace.

**Fuera del alcance** (decisión vigente, `01-descubrimiento.md` §5 y `06-diseno` §8)
- Pagos en línea, carrito, selector de cantidad, total del pedido y persistencia del pedido.
- Panel de administración, cuentas de usuario, backend, API propia, base de datos.
- Internacionalización (solo español de República Dominicana).
- Fotografía profesional de producto (se documenta como bloqueante de contenido, §2.6).
- Analítica y rastreo de usuarios (no hay requisito; ver RNF-26).

**Beneficios esperados:** menos preguntas repetidas y pedidos ambiguos para el negocio; flujo
«ver → pedir» en menos de un minuto para el cliente; una pieza de portafolio mantenible.

### 1.3 Definiciones, acrónimos y abreviaturas

| Término | Significado |
|---|---|
| Versión final | Dirección de diseño vigente, página «★ Versión final — La Receta del Abuelo» del canvas, documentada en `06-diseno.md` |
| Festón | Borde de semicírculos rosa que cuelga del borde inferior de una banda; elemento firma de la marca (`06-diseno` §4) |
| Pedido directo | Flujo en el que cada tarjeta de sabor tiene un botón que abre WhatsApp con el mensaje de ese sabor; sin carrito |
| Sabor | Cada registro de `helados.json` |
| Pill / pastilla | Etiqueta estática de forma redondeada (ej. «La más pedida») |
| Polaroid | Foto con marco blanco y pie de foto, usada para el Abuelo Chío en el Hero |
| `wa.me` | Formato de enlace de WhatsApp que abre un chat con texto precargado |
| MoSCoW | Técnica de priorización: Must, Should, Could, Won't |
| WCAG 2.1 AA | Pautas de Accesibilidad para el Contenido Web, versión 2.1, nivel AA |
| LCP / CLS / INP | Métricas Core Web Vitals: pintura del mayor contenido, desplazamiento acumulado de diseño, interacción hasta la siguiente pintura |
| SPA | Aplicación de página única; aquí, una aplicación React con enrutado en el cliente |
| RD$ | Peso dominicano |
| JSON | Formato de los archivos de datos editables |

### 1.4 Referencias

| Documento | Uso en este SRS |
|---|---|
| `docs/01-descubrimiento.md` | Contexto, usuarios, stack no negociable, fuera de alcance |
| `docs/02-oportunidad.md` | Problema, propuesta de valor, métricas de éxito |
| `docs/03-prd.md` | Requisitos de producto de origen (RF-01 a RF-09 del PRD) |
| `docs/05-roadmap.md` | Fases de construcción (parcialmente obsoleto, ver §A.1) |
| `docs/06-diseno.md` | **Diseño vigente y decisiones del usuario del 2026-10-14** |
| `docs/07-sdd.md` | Diseño técnico anterior (reducer de pedido obsoleto; convenciones de utils vigentes) |
| `docs/07-estructura-src.md` | Árbol de `src/` y decisiones de arquitectura vigentes |
| `docs/diagramas/01` a `07` | Diagramas anteriores; los de pedido quedan obsoletos (ver Anexo C) |
| `docs/design/referencia-ig/` | Material fotográfico real de la marca (fuente, no assets de producción) |
| IEEE Std 830-1998; ISO/IEC/IEEE 29148:2018 | Estructura del documento |
| WCAG 2.1, nivel AA (W3C) | Criterio de accesibilidad |
| Core Web Vitals (web.dev) | Umbrales de rendimiento |

---

## 2. Descripción general

### 2.1 Perspectiva del producto

Producto nuevo e independiente, sin sistema previo que reemplazar. Hoy el negocio vende por
mensajes sueltos de WhatsApp e Instagram. El sitio se abre desde un enlace compartido en esos
canales y devuelve al cliente a WhatsApp con el pedido ya escrito. La confirmación final del
pedido ocurre **fuera del sistema** (conversación cliente-negocio).

```mermaid
graph TD
    Cliente["Cliente final<br/>en su celular"]
    Admin["Administrador de contenido<br/>edita JSON con ayuda del desarrollador"]
    Sitio["Sitio web La Receta del Abuelo<br/>SPA estática React + Vite"]
    WhatsApp["WhatsApp<br/>enlace wa.me"]
    Instagram["Instagram<br/>solo enlace al perfil"]
    Fuentes["Google Fonts<br/>tipografías"]
    Hosting["Hosting estático con CDN<br/>Netlify o Vercel, por confirmar"]

    Cliente -->|"Explora el menú, pulsa Pedir en una fila de La carta y llega a Contacto"| Sitio
    Sitio -->|"Abre chat con mensaje precargado"| WhatsApp
    Sitio -->|"Enlace al perfil"| Instagram
    Sitio -->|"Descarga tipografías"| Fuentes
    Admin -->|"Edita helados.json y negocio.json"| Sitio
    Hosting -->|"Sirve el build estático por HTTPS"| Sitio
    Cliente -->|"Conversa y confirma el pedido"| WhatsApp
```

### 2.2 Funciones del producto (resumen)

| # | Función | Vista | Requisitos |
|---|---|---|---|
| 1 | Navegar entre cuatro vistas con marco común (barra de anuncio, header, toldo, festón, footer) | Todas | RF-01 a RF-10 |
| 2 | Presentar la marca: Hero con foto de producto y del Abuelo | Inicio | RF-11, RF-12 |
| 3 | Descubrir favoritos mediante el selector interactivo «¿Cuál es el tuyo?» | Inicio | RF-13 (RF-14, RF-15 retirados) |
| 4 | Explorar el catálogo: filtro por categoría y «La carta» agrupada (único formato) | Menú | RF-16, RF-18, RF-20, RF-21 (RF-17, RF-19 retirados) |
| 5 | Pedir por WhatsApp: mensaje genérico (header, Hero, bandas de llamada, vía de Contacto) o mensaje armado desde el formulario de Contacto | Menú → Contacto, header, Hero | RF-24, RF-25, RF-33 (RF-22, RF-23 retirados) |
| 6 | Contar la historia de la familia | Nosotros | RF-26 |
| 7 | Mostrar las vías de contacto (WhatsApp, Instagram, zona de entrega, horario), el formulario de pedido y los tres pasos | Contacto | RF-27, RF-28, RF-33 (RF-29 retirado) |
| 8 | Mantener todo el contenido dirigido por datos | Todas | RF-31 |

### 2.3 Clases de usuario y características

| Clase | Descripción | Frecuencia | Nivel técnico | Prioridad |
|---|---|---|---|---|
| **Cliente final** | Persona que llega por un enlace en WhatsApp o Instagram y quiere pedir helado. Dispositivo casi exclusivo: celular, a menudo con conexión móvil débil | Alta | Bajo | **Principal** |
| **Administrador de contenido** | Quien mantiene precios, sabores, disponibilidad y horario. En la documentación original es «la tía»; no programa y edita los JSON con ayuda puntual del desarrollador. **Quién ocupa este rol hoy: Por confirmar (PC-01)** | Baja | Bajo | Secundaria |
| **Evaluador / reclutador** | Revisa el sitio y el código como evidencia de portafolio | Baja | Alto | Secundaria |
| **Desarrollador** | Construye y mantiene el sitio | Media | Alto | Soporte |

### 2.4 Entorno operativo

| Aspecto | Especificación |
|---|---|
| Cliente | Navegadores modernos en móvil y escritorio (ver RNF-37 y RNF-38) |
| Servidor | Ninguno propio. Archivos estáticos servidos por un hosting con CDN y HTTPS (Netlify o Vercel; elección final en Despliegue, **Por confirmar** PC-08) |
| Construcción | Node.js `>=20.19.0`, Vite 7, React 18, JavaScript/JSX (verificado en `package.json`) |
| Dependencias de ejecución | `react`, `react-dom`, `lucide-react`. Se añade `react-router-dom` si se aprueba **F-01** |
| Integración | WhatsApp (enlace `wa.me`), Instagram (enlace), Google Fonts (CSS) |
| Persistencia | Ninguna. No se usa `localStorage` para pedidos |

### 2.5 Restricciones de diseño e implementación

| ID | Restricción | Origen |
|---|---|---|
| RES-01 | React 18 + Vite, JavaScript/JSX. Sin TypeScript, Next.js ni Redux | `01` §4.4 |
| RES-02 | CSS Modules + variables CSS globales. Sin Tailwind ni librerías de UI pesadas | `01` §4.4 |
| RES-03 | Dependencias de ejecución limitadas a `react`, `react-dom`, `lucide-react`. Una cuarta (`react-router-dom`) solo con aprobación explícita (**F-01**) | `01` §4.4; `07-estructura-src` §2.1 |
| RES-04 | Sin backend, base de datos, pagos ni cuentas | `01` §5 |
| RES-05 | **Sin estado global de pedido.** No existen `PedidoContext`, reducer de pedido, `usePedido`, `useLocalStorage` de pedido ni la clave `heladeria_pedido_v1` | `06-diseno` §8; `07-estructura-src` §9.1 |
| RES-06 | Los componentes de `components/ui/` no conocen el dominio (no mencionan «sabor», «helado», «negocio») | SRS v1 §6; `07-estructura-src` §1.1 |
| RES-07 | Ninguna lógica de negocio en JSX: reside en `utils/` (funciones puras) y `hooks/` | SRS v1 §6 |
| RES-08 | Todo el contenido editable vive en `src/data/helados.json` y `src/data/negocio.json` | `01` §4.4 |
| RES-09 | Young Serif existe solo en peso 400 y sin itálica: la jerarquía se hace con tamaño y color, nunca con `font-weight` | `06-diseno` §3.1 |
| RES-10 | Máximo dos festones por pantalla; el rosa aparece en ≤ 4 lugares por pantalla; prohibidos negro puro y gris frío | `06-diseno` §2.2, §4 |
| RES-11 | Código, nombres y comentarios en español | `01` §4.4 |
| RES-12 | Un componente por archivo (`PascalCase.jsx`) con su `.module.css` hermano | `07-estructura-src` §1.2 |
| RES-13 | Sin alias de rutas en `vite.config.js` mientras la profundidad no pase de 3 niveles | `07-estructura-src` §1.2 |

### 2.6 Supuestos y dependencias

| ID | Supuesto o dependencia | Riesgo si falla |
|---|---|---|
| SUP-01 | El negocio gestiona los pedidos manualmente por WhatsApp; no hay confirmación automática ni inventario en tiempo real | Expectativa incorrecta de automatización |
| SUP-02 | El negocio opera **solo por encargo**, sin local de venta al paso (`06c` §1.0, `06-diseno` §5.1) | Un indicador «abierto ahora» confundiría al cliente (ver RF-30) |
| SUP-03 | El campo `disponible` lo actualiza a mano quien administre el JSON | Catálogo desactualizado |
| SUP-04 | Los datos de contacto son los reales: WhatsApp 829-598-0857 (`18295980857`) e Instagram `@larecetadelabuelo.rd` (invariables, `06c` §1.0) | — |
| SUP-05 | Cada despliegue de contenido exige editar el JSON y volver a construir (`vite build`) | Fricción para el administrador |
| DEP-01 | **Bloqueante de contenido:** faltan fotos de 7 de 10 sabores (chinola, mango, chocolate, zapote, morir soñando, habichuela con dulce, lechosa con lima). Hay material utilizable solo de dulce de leche, coco y fresa (`06-diseno` §0.3, §7). Se mitiga con el fallback de RF-18 | Menú incompleto o de apariencia inacabada |
| DEP-02 | Las fotos disponibles son capturas de Instagram con elementos ajenos (botón de play, texto «New»); requieren limpieza antes de producción | Imágenes inutilizables |
| DEP-03 | ~~Los hex son estimación óptica~~ **Resuelto el 2026-12-15:** los hex de `06-diseno` §2.1 se leyeron del CSS real del canvas | — |
| DEP-04 | Decisión sobre `react-router-dom` (**F-01**) | Si no se aprueba, cambia la arquitectura de navegación (RF-01) |

---

## 3. Requisitos funcionales

Todos los requisitos describen el producto **tal como lo define la Versión final**. Los textos
entre comillas «...» son literales de `06-diseno` y no deben alterarse sin aprobación.

**Estado en `src/` al 2026-10-14:** solo existen el esqueleto de Fase 1 (`App.jsx` con panel de
verificación temporal, `Header.jsx` con nombre y eslogan, `Footer.jsx` con nombre y año dinámico),
`config.js`, `global.css`, `variables.css` (con tokens de la dirección descartada «Vitrina de
Menta»), los dos JSON y los SVG de marcador de posición. **No hay enrutado, ni componentes de
catálogo, ni utilidades, ni hooks, ni pruebas.** Ver §6.

### 3.1 Marco y navegación

#### RF-01 — Enrutado de cuatro vistas
- **Prioridad:** M · **Fuente:** `06-diseno` §6 y §5.3; `07-estructura-src` §2.1 · **Estado:** Pendiente · **Por confirmar:** F-01
- **Descripción:** el sitio debe ofrecer cuatro vistas con URL propia: Inicio (`/`), Menú (`/menu`), Nosotros (`/nosotros`) y Contacto (`/contacto`), con navegación del lado del cliente y soporte del botón «atrás» del navegador. Las URL deben poder compartirse por WhatsApp.
- **Criterios de aceptación**
  - CA-01.1: al abrir directamente cada una de las cuatro URL se muestra su vista, sin pasar por Inicio.
  - CA-01.2: al navegar entre vistas no hay recarga completa de página.
  - CA-01.3: el botón «atrás» del navegador regresa a la vista anterior.
  - CA-01.4: al cambiar de vista, el foco y la posición de scroll se reinician al inicio del contenido principal.
  - CA-01.5: cada vista actualiza `document.title` (ver RNF-32).
- **Provisional:** se construye con `react-router-dom` (opción A de `07-estructura-src` §2.1). Si F-01 se rechaza, se vuelve a página única con anclas y debe renegociarse el breadcrumb de RF-09 con Diseño.

#### RF-02 — Vista de página no encontrada
- **Prioridad:** M · **Fuente:** `07-estructura-src` §3 · **Estado:** Pendiente · **Condicionado a:** F-01
- **Descripción:** cualquier ruta no definida muestra una vista 404 con el marco común y un enlace de regreso a Inicio.
- **Criterios de aceptación**
  - CA-02.1: una URL inexistente muestra el mensaje de página no encontrada dentro del Layout.
  - CA-02.2: la vista incluye un enlace a Inicio alcanzable por teclado.
  - CA-02.3: el texto de la vista 404 es **Por confirmar** (no está en `06-diseno`).

#### RF-03 — Barra superior de anuncio
- **Prioridad:** M · **Fuente:** `06-diseno` §5.1 · **Estado:** Pendiente
- **Descripción:** franja de fondo `--vino` y texto blanco, centrada y de una línea (~13 px), con el contenido literal **«Solo por encargo · se prepara cuando nos escribes»** y **«WhatsApp 829-598-0857»**. El número es un enlace clicable (`tel:` o `wa.me`).
- **Criterios de aceptación**
  - CA-03.1: aparece encima del header en las cuatro vistas.
  - CA-03.2: el número es un enlace funcional, no texto plano.
  - CA-03.3: en móvil, si el contenido no cabe en una línea, se conserva solo la primera frase y el número pasa al header.
  - CA-03.4: el texto blanco sobre vino cumple contraste AA (RNF-13).
- **Por confirmar:** si el enlace del número es `tel:` o `wa.me` (`06-diseno` §5.1 admite ambos).

#### RF-04 — Header
- **Prioridad:** M · **Fuente:** `06-diseno` §5.2; PRD RF-01 · **Estado:** Parcial (existe solo marca + eslogan; hay que reescribirlo)
- **Descripción:** de izquierda a derecha: (1) logo circular `logo-badge-hd.png` de ~56 px; (2) nombre «La Receta del Abuelo» en Young Serif color `--vino` con la línea secundaria «Helados artesanales · Santo Domingo» en `--gris`; (3) navegación Inicio · Menú · Nosotros · Contacto; (4) botón «Pedir» en forma de pill, fondo `--fresa`, texto blanco, ícono de WhatsApp a la izquierda y altura mínima de 44 px.
- **Criterios de aceptación**
  - CA-04.1: los cuatro enlaces llevan a sus vistas (RF-01) y son alcanzables con teclado.
  - CA-04.2: el botón «Pedir» es visible en todas las vistas y tamaños de pantalla y **nunca se colapsa**.
  - CA-04.3: el logo es un enlace a Inicio con `alt` descriptivo.
  - CA-04.4: el `h1` de cada vista no es el nombre de marca (la marca no usa `h1`; hoy el `Header.jsx` lo usa solo de forma transitoria).
  - CA-04.5: el botón «Pedir» cumple RF-24.

#### RF-05 — Navegación en móvil
- **Prioridad:** M · **Fuente:** `06-diseno` §5.2 · **Estado:** Pendiente · **Por confirmar:** P-11
- **Descripción:** en móvil, el header muestra logo y nombre a la izquierda y «Pedir» a la derecha; los cuatro enlaces de navegación se colapsan.
- **Criterios de aceptación**
  - CA-05.1: en 375 px los enlaces están colapsados y accesibles mediante un control con `aria-expanded` y `aria-controls`.
  - CA-05.2: el control de apertura mide ≥ 44 × 44 px.
  - CA-05.3: el menú se cierra con `Esc` y al seleccionar un enlace.
- **Provisional:** botón de menú (hamburguesa). La alternativa «barra inferior fija» (P-11) cambiaría la estructura de `NavPrincipal`.

#### RF-06 — Indicación de la vista activa
- **Prioridad:** S · **Fuente:** `06-diseno` §5.2 · **Estado:** Pendiente · **Por confirmar:** P-10
- **Descripción:** el enlace de la vista actual se distingue en la navegación (color `--fresa` **y** subrayado de 2 px `--fresa`; ver `06-diseno` §5.2).
- **Criterios de aceptación**
  - CA-06.1: el enlace activo lleva `aria-current="page"`.
  - CA-06.2: la distinción visual no depende solo del color (RNF-22).

#### RF-07 — Header compacto al hacer scroll
- **Prioridad:** C · **Fuente:** PRD RF-01; SRS v1 RF-01.3; `config.js` · **Estado:** Parcial (constante definida, comportamiento sin implementar) · **Por confirmar:** PC-02
- **Descripción:** al superar 80 px de scroll vertical (`UMBRAL_SCROLL_HEADER`), el header reduce su altura sin perder accesos. **La Versión final no menciona este comportamiento**; se conserva como deseable.
- **Criterios de aceptación**
  - CA-07.1: con scroll > 80 px el header adopta el estado compacto; con scroll ≤ 80 px vuelve al estado normal.
  - CA-07.2: el header compacto no tapa el inicio de la sección a la que se navega.
  - CA-07.3: la transición respeta `prefers-reduced-motion` (RNF-21).

#### RF-08 — Elementos firma: festón y toldo a rayas
- **Prioridad:** M · **Fuente:** `06-diseno` §4.1, §4.2, §11 · **Estado:** Pendiente
- **Descripción:** dos elementos firma, ambos decorativos y construidos con `mask` CSS (cero imágenes):
  1. **El festón** — fila continua de semicírculos del color de la sección vecina, **22 px de alto y 44 px de paso**, igual en escritorio y en móvil; el color se pasa con la custom property `--c` (`06-diseno` §4.2). Cuelga del borde inferior de una banda, de borde a borde.
  2. **El toldo a rayas** — franja de 34 px de alto que cuelga del borde inferior de la cabecera pegajosa en las cuatro vistas, con rayas de 40 px alternando `--fresa` y `--leche` y el borde inferior recortado en festón de 40 px de paso (`06-diseno` §4.1). Siempre `aria-hidden="true"`.
- **Criterios de aceptación**
  - CA-08.1: el festón es visible en cada una de las cuatro vistas.
  - CA-08.2: aparece como máximo dos veces por pantalla.
  - CA-08.3: el toldo a rayas cuelga del header en las cuatro vistas.
  - CA-08.4: ambos elementos llevan `aria-hidden="true"` y no contienen texto.
  - CA-08.5: ninguno de los dos genera peticiones de red adicionales (ambos son CSS puro).
- **Nota:** los valores geométricos del festón (22 px / 44 px) y del toldo son medidos del CSS real, no derivados (P-22 cerrada, `06-diseno` §3.4 y §4.3). El toldo no estaba documentado en versiones anteriores de este SRS.

#### RF-09 — Banda de encabezado de vista interior
- **Prioridad:** M · **Fuente:** `06-diseno` §5.3, §6.2 a §6.4 · **Estado:** Pendiente
- **Descripción:** en Menú, Nosotros y Contacto, banda de fondo `--rosa`, centrada, con: breadcrumb «Inicio / [Vista]», `h1` con una palabra o frase de acento en itálica rosa y una línea de apoyo; cierra con festón. Textos literales:

| Vista | Breadcrumb | `h1` (acento en cursiva) | Línea de apoyo |
|---|---|---|---|
| Menú | Inicio / Menú | El menú *de la casa* | «Diez sabores, todos hechos por tandas pequeñas. Escoge el tuyo y lo coordinamos por WhatsApp.» |
| Nosotros | Inicio / Nosotros | La familia detrás *de cada tanda* | «Una receta de casa, un abuelo con mucho humor y helado hecho sin prisa en Santo Domingo.» |
| Contacto | Inicio / Contacto | Escríbenos y *lo coordinamos* | «Trabajamos por encargo. Nos dices qué quieres y para cuándo, y lo dejamos listo.» |

- **Criterios de aceptación**
  - CA-09.1: el breadcrumb es un `<nav aria-label="Ruta">` y «Inicio» es un enlace real.
  - CA-09.2: hay exactamente un `h1` por vista.
  - CA-09.3: la palabra de acento se marca con `<em>` y una clase propia, de modo que cambiar la técnica de itálica sea editar una regla CSS.
  - CA-09.4: el texto `--fresa` sobre `--rosa` da **5,1 : 1** con los tokens reales, así que pasa AA a cualquier tamaño. *(La restricción anterior de «solo ≥ 16 px y peso ≥ 600» venía de un hex estimado y queda sin objeto — `06-diseno` §2.3.)*
  - CA-09.5: «Diez sabores» debe coincidir con el total real de sabores del catálogo (RF-31).
- **Resuelto (P-09):** la itálica de acento es **Instrument Serif Italic** real, color `--fresa` (`06-diseno` §3.3).

#### RF-10 — Footer
- **Prioridad:** S · **Fuente:** PRD RF-09; `06-diseno` §10 · **Estado:** Parcial (nombre y año dinámico hechos; contacto pendiente) · **Por confirmar:** P-12
- **Descripción:** muestra datos de contacto resumidos (WhatsApp e Instagram) y el año actual calculado en ejecución.
- **Criterios de aceptación**
  - CA-10.1: el año se obtiene con `new Date().getFullYear()` y nunca está escrito a mano. *(Cumplido hoy.)*
  - CA-10.2: los enlaces de WhatsApp e Instagram se derivan de `negocio.json`.
  - CA-10.3: el footer aparece en las cuatro vistas.
- **Por confirmar:** si la Versión final incluye footer y qué lleva (P-12). Provisional: el footer actual más los dos enlaces.

### 3.2 Vista Inicio

#### RF-11 — Hero (texto y llamados a la acción)
- **Prioridad:** M · **Fuente:** `06-diseno` §6.1; PRD RF-02 · **Estado:** Pendiente · **Por confirmar:** P-02
- **Descripción:** composición a dos columnas. A la izquierda: `h1` en dos líneas **«Helados hechos con la *receta* del Abuelo»** (receta en itálica `--fresa`, resto `--vino`), un párrafo de apoyo en `--gris` y dos CTA: uno sólido **«Ver el menú»** y uno de texto **«Pedir por WhatsApp»**. En móvil, la columna de texto va primero.
- **Criterios de aceptación**
  - CA-11.1: «Ver el menú» navega a `/menu`.
  - CA-11.2: «Pedir por WhatsApp» abre el enlace genérico de RF-24.
  - CA-11.3: ambos CTA miden ≥ 44 px de alto.
  - CA-11.4: el `h1` conserva el salto de línea en dos líneas en escritorio.
- **Por confirmar:** texto exacto del segundo CTA y del párrafo de apoyo (P-02; el párrafo no se capturó).

#### RF-12 — Hero: foto de producto y Polaroid
- **Prioridad:** M · **Fuente:** `06-diseno` §6.1.4, §7 · **Estado:** Pendiente · **Por confirmar:** P-13
- **Descripción:** a la derecha, foto grande de producto (vasito de dulce de leche con etiqueta circular), recortada en arco por arriba; superpuesta abajo a la izquierda, una Polaroid del Abuelo Chío con pie en cursiva «el Abuelo Chío». En móvil, la foto va debajo a ancho completo y la Polaroid se reduce en la esquina inferior izquierda.
- **Criterios de aceptación**
  - CA-12.1: la foto de producto es candidata a LCP: carga sin `lazy`, con `width`/`height` y `fetchpriority="high"`.
  - CA-12.2: ambas imágenes tienen `alt` descriptivo; la Polaroid usa «El Abuelo Chío con la camiseta de La Receta del Abuelo».
  - CA-12.3: la foto del Abuelo no muestra el botón de play de Instagram ni otros elementos ajenos.
  - CA-12.4: la foto no tiene texto de sticker (ej. «New»).
- **Por confirmar:** qué archivo exacto se usa (`producto-cups-dulce-leche-1.png` o las versiones `-limpia`, P-13).

#### RF-13 — Selector interactivo «¿Cuál es el tuyo?»
- **Prioridad:** M · **Fuente:** `06-diseno` §6.1.3 · **Estado:** Pendiente · **Resuelto:** P-01
- **Descripción:** bloque con la etiqueta **«los favoritos de la casa»**, el `h2` «¿Cuál es el tuyo?» y una lista de **cinco sabores** (Chinola, Fresa del campo, Coco criollo, Dulce de leche, Morir soñando), cada uno un `<button aria-pressed>` a todo el ancho con el mismo manejador para `onClick` y `onMouseEnter`. A la derecha, una «escena» cuadrada con las cinco fotos apiladas en absoluto: la foto del sabor activo pasa a `opacity: 1; scale: 1` y las demás a `opacity: 0; scale: 1.06`. El fondo de toda la sección cambia al pastel del sabor activo (`06-diseno` §2.5) con una transición de `.8s`. **Autoplay:** avanza cada **4,5 s** y se apaga de forma permanente en cuanto el usuario toca, hace clic o pasa el cursor por cualquier botón; no arranca si `prefers-reduced-motion: reduce`. Ninguna interacción mueve el foco del teclado. El enlace **«Ver los 10 sabores →»** hacia `/menu` vive **dentro de este bloque**, debajo de la lista de botones (ya no en una banda aparte).
- **Criterios de aceptación**
  - CA-13.1: cada sabor es un `<button aria-pressed>`; este bloque **no usa** `aria-expanded` ni `aria-controls` (ese patrón de acordeón ya no aplica aquí).
  - CA-13.2: como máximo un botón tiene `aria-pressed="true"` a la vez; al activar uno, el que estuviera activo pasa a `false`.
  - CA-13.3: la activación funciona por clic/toque, por `hover` (`onMouseEnter`) y por teclado (Enter y Espacio).
  - CA-13.4: el fondo de la sección cambia al color de §2.5 de `06-diseno` correspondiente al sabor activo, con transición `.8s`, y respeta `prefers-reduced-motion`.
  - CA-13.5: el autoplay avanza cada 4,5 s, se detiene de forma permanente en la primera interacción (clic o `hover`) y no arranca si `prefers-reduced-motion: reduce`.
  - CA-13.6: ninguna interacción del selector mueve el foco del teclado.
  - CA-13.7: el enlace «Ver los 10 sabores →» hacia `/menu` está dentro de este bloque, no en una banda aparte (ver RF-14, retirado).
  - CA-13.8: los cinco sabores listados se derivan del catálogo (RF-31), no están escritos en el JSX.
- **Resuelto (P-01):** funciona por `hover` y por clic, con autoplay de 4,5 s (`06-diseno` §10.1).
- **Dato inconsistente (sigue abierto):** el campo `destacado: true` del JSON no coincide con los cinco favoritos del canvas — sobra «mango», faltan «fresa del campo» y «dulce de leche» (ver §A.1 ítem 9, PC-11 y `06-diseno` §9.3). Cada favorito necesita además un campo nuevo con su color de fondo de sección (§2.5 de `06-diseno`).

#### RF-14 — Banda de sabor destacado — **Retirado**
- **Prioridad:** W · **Fuente:** `06-diseno` §6.1.6, §9.2 · **Estado:** Retirado
- **Descripción:** **Retirado, sin objeto en la Versión final.** La banda de fondo `--arena`/`--crema` con un sabor destacado y el enlace «Ver los 10 sabores →» **no existe** como pieza independiente. Ese enlace vive ahora dentro del selector de favoritos — ver **RF-13, CA-13.7**.
- **Criterios de aceptación**
  - CA-14.1: no existe ninguna banda de sabor destacado independiente en la vista Inicio.
  - CA-14.2: el enlace «Ver los 10 sabores →» se verifica como parte de RF-13 (CA-13.7), no de este requisito.
- **Cerrado:** P-03 y P-21 cierran por eliminación (`06-diseno` §10.1).

#### RF-15 — Banda circular de cierre — **Retirado**
- **Prioridad:** W · **Fuente:** `06-diseno` §6.1.6, §9.2 · **Estado:** Retirado
- **Descripción:** **Retirado, sin objeto en la Versión final.** No existe ninguna foto circular grande sobre fondo `--rosa` al final de Inicio; esa sección se eliminó del diseño aprobado.
- **Criterios de aceptación**
  - CA-15.1: no existe ninguna imagen circular de cierre al final de la vista Inicio.
- **Cerrado:** P-05 cierra por eliminación (`06-diseno` §10.1).

### 3.3 Vista Menú

#### RF-16 — Filtro por categoría con conteos
- **Prioridad:** M · **Fuente:** `06-diseno` §5.4, §6.2; PRD RF-04 · **Estado:** Pendiente
- **Descripción:** cuatro chips con conteos calculados: `Todos · 10`, `Frutales · 5`, `Cremosos · 3`, `Especiales · 2`. El chip inactivo lleva fondo `--leche` y borde 1,5 px `--rosa-2`; el activo, fondo y borde `--fresa` y texto blanco. Son botones, no enlaces.
- **Criterios de aceptación**
  - CA-16.1: cada chip es un `<button aria-pressed>`; solo uno está activo y el inicial es «Todos».
  - CA-16.2: los conteos se calculan desde `helados.json`; con el catálogo actual resultan 10 / 5 / 3 / 2.
  - CA-16.3: al activar una categoría, «La carta» (RF-21) — único catálogo de la vista — muestra solo el grupo de esa categoría.
  - CA-16.4: cada chip mide ≥ 44 px de alto.
  - CA-16.5: con la categoría «Todos» se muestran los tres grupos completos, en el orden Frutales → Cremosos → Especiales.
- **Cerrado (P-04):** el filtro afecta directamente a «La carta», porque ya no existe una rejilla de tarjetas aparte que complementar (RF-17 retirado). El conteo de «Todos» incluye a Zapote (agotado), ver RF-20.

#### RF-17 — Rejilla de tarjetas de sabor — **Retirado**
- **Prioridad:** W · **Fuente:** `06-diseno` §5.5, §9.2 · **Estado:** Retirado
- **Descripción:** **Retirado, sin objeto en la Versión final.** No existe ninguna rejilla de tarjetas de producto: el CSS de la tarjeta (`.prod`) sigue en el canvas pero no se usa en ningún sitio. El catálogo completo de Menú es **«La carta»** — ver **RF-21, reescrito**.
- **Criterios de aceptación**
  - CA-17.1: no existe ningún componente de tarjeta de sabor (`.prod`) implementado en la vista Menú.
- **Reemplazado por:** RF-21.

#### RF-18 — Foto de sabor y fallback
- **Prioridad:** M · **Fuente:** `06-diseno` §5.5, §5.6, §5.7, §7 · **Estado:** Pendiente · **Por confirmar:** P-18
- **Descripción:** cada fila de «La carta» (RF-21) muestra una miniatura circular de 84 px (64 px en ≤ 560 px) con doble aro; el selector de favoritos (RF-13) muestra una foto de mayor tamaño dentro de la escena apilada. Si no hay foto, se aplica el fallback: una foto genérica de producto (textura o vasito) en escala de grises cálida con capa `--rosa` al 12 % y el nombre del sabor encima en Young Serif. **No** se usa un bloque de color plano con inicial gigante.
- **Criterios de aceptación**
  - CA-18.1: un sabor sin foto muestra el fallback sin imagen rota ni hueco, tanto en la miniatura de «La carta» como en la escena del selector.
  - CA-18.2: toda imagen informativa tiene `width`, `height` y `alt` descriptivo; dentro de la fila de «La carta» y de la escena del selector, donde el control ya se nombra solo (`aria-label` del enlace, texto del botón), la imagen va con `alt=""` (`06-diseno` §7).
  - CA-18.3: las imágenes de las filas de «La carta» usan `loading="lazy"`; las de la escena del selector no, por ser contenido visible sin scroll.
  - CA-18.4: ninguna foto de producción conserva elementos de Instagram.
- **Por confirmar:** conseguir las 7 fotos o aprobar el fallback como solución de producción (P-18, bloqueante).

#### RF-19 — Pill «La más pedida» — **Retirado**
- **Prioridad:** W · **Fuente:** `06-diseno` §5.5, §9.2 · **Estado:** Retirado
- **Descripción:** **Retirado junto con RF-17.** No hay ninguna pill superpuesta sobre una foto. En la Versión final cada fila de «La carta» puede llevar una **etiqueta en itálica fresa** dentro de su pie — siete valores posibles: «La más pedida», «Favorito», «Intenso», «De temporada», «Sin lactosa», «Nuevo», «Agotado hoy» (ver **RF-21**). El dato ya no es un booleano `masPedida` único; es un campo de texto (`etq`) por sabor.
- **Criterios de aceptación**
  - CA-19.1: ninguna etiqueta se dibuja superpuesta a una foto; toda etiqueta es texto dentro del pie de la fila de «La carta».
- **Reemplazado por:** RF-21. Cierra PC-03: la forma del dato es `etq` (string opcional), no `masPedida` (boolean).

#### RF-20 — Estado agotado
- **Prioridad:** M · **Fuente:** `06-diseno` §5.5, §8.1, §9.2 · **Estado:** Pendiente
- **Descripción:** un sabor con `disponible: false` (hoy, Zapote) se muestra en su fila de «La carta» (RF-21) con el nombre y el precio en `--gris`, el nombre con `line-through`, la foto en `grayscale(.8)`, la etiqueta de pie «Agotado hoy» y la acción cambiada a **«Avísame cuando vuelva»**. La fila **sigue siendo un enlace a `/contacto`**, el mismo embudo que el resto del catálogo (`06-diseno` §8.1): no es un botón deshabilitado.
- **Criterios de aceptación**
  - CA-20.1: el estado agotado se distingue por texto («Agotado hoy», «Avísame cuando vuelva»), no solo por color (RNF-22).
  - CA-20.2: el `aria-label` de la fila agotada sigue el patrón «Avísame cuando vuelva: [sabor], RD$[precio]».
  - CA-20.3: la fila agotada sigue siendo un enlace navegable a `/contacto`; no usa `aria-disabled` ni `disabled`, porque la acción real (escribir por Contacto) sigue disponible.
  - CA-20.4: al volver `disponible` a `true`, la fila recupera su aspecto normal sin tocar código.
- **Cerrado (P-14, P-17):** fila tachada y gris + «Avísame cuando vuelva» (P-14); Zapote sigue agotado y el chip de «Todos» cuenta el catálogo completo (10), no la disponibilidad (P-17) — `06-diseno` §10.1.

#### RF-21 — «La carta» (catálogo único de Menú)
- **Prioridad:** M · **Fuente:** `06-diseno` §5.5, §5.7, §6.2 · **Estado:** Pendiente
- **Descripción:** en la Versión final «La carta» **es el único formato de catálogo** (no hay rejilla de tarjetas, RF-17 retirado). Hoja `.papel` (fondo blanco, radio 28 px, doble filete `--rosa-2`, `max-width: 920px`) centrada, con título **«La carta»** + «Precios por vasito de 8 onzas», y los sabores agrupados por categoría en orden fijo **Frutales → Cremosos → Especiales**, cada grupo con título en itálica fresa flanqueado por una línea `--rosa-2` a cada lado. Al filtrar por categoría (RF-16) solo queda el grupo elegido. Cada fila (ver RF-18, RF-20) es un **enlace real a `/contacto`** con rejilla `84px / 1fr`: miniatura circular, nombre (Young Serif), línea punteada de relleno, precio (Young Serif, `--fresa`), descripción, y pie con etiqueta en itálica fresa cuando corresponde (RF-19) y una acción alineada a la derecha («Pedir →», invisible en reposo y visible al `hover`/`focus-visible`, o siempre visible en táctil). Pie de la hoja: «Todo se hace por tandas pequeñas, sin colorantes ni mezclas en polvo.»
- **Criterios de aceptación**
  - CA-21.1: los sabores aparecen agrupados por categoría, en el orden Frutales → Cremosos → Especiales, con su título.
  - CA-21.2: cada fila es un elemento `<a>` que navega a `/contacto`; ninguna fila abre `wa.me` directamente.
  - CA-21.3: el `aria-label` de cada fila sigue el patrón «Pedir [sabor], RD$[precio]» o, si está agotado (RF-20), «Avísame cuando vuelva: [sabor], RD$[precio]».
  - CA-21.4: la acción de la fila está invisible en reposo (`opacity: 0`) y aparece al `hover`/`focus-visible`; en dispositivos táctiles (`@media (hover: none)`) se muestra siempre.
  - CA-21.5: los precios se alinean en columna dentro de cada fila.
  - CA-21.6: el precio y la descripción de cada sabor salen del mismo dato que el resto del sitio (RF-31); no hay valores duplicados a mano.
  - CA-21.7: el subtítulo y el pie de la hoja no prometen una interacción inexistente (no hay modal de detalle).
- **Cerrado (P-04, P-04b):** ya no aplican. No existe una rejilla de tarjetas que «La carta» pudiera duplicar o complementar, y el subtítulo real del canvas no es «Toca un sabor para verlo de cerca» (ese texto era una estimación de v1 y no está en el HTML real).

### 3.4 Pedido por WhatsApp

#### RF-22 — Pedir este sabor — **Retirado**
- **Prioridad:** W · **Fuente:** `06-diseno` §8.1, §9.2 · **Estado:** Retirado
- **Descripción:** **Retirado.** En la Versión final **ninguna fila de sabor abre WhatsApp directamente.** Toda acción de catálogo (fila de «La carta», botón «Pedir» del header, bandas de llamada, «Cotizar mi tanda») enlaza a **`/contacto`**, donde el usuario elige vía: WhatsApp, Instagram o el formulario (ver RF-24, RF-33). Es un embudo único, no un `wa.me` por sabor.
- **Criterios de aceptación**
  - CA-22.1: ninguna fila del catálogo abre `wa.me` directamente; todas navegan a `/contacto`.
- **Reemplazado por:** RF-21 (CA-21.2), RF-24 y RF-33.

#### RF-23 — Contenido del mensaje de pedido por sabor — **Retirado**
- **Prioridad:** W · **Fuente:** `06-diseno` §8.1, §8.2, §9.2 · **Estado:** Retirado
- **Descripción:** **Retirado.** No existe un mensaje de WhatsApp distinto por sabor: con el embudo único (RF-22 retirado), el sabor solo no basta para armar un pedido útil (hacen falta cantidad y fecha). Los dos mensajes que existen son el **genérico** (RF-24) y el del **formulario de Contacto** (RF-33).
- **Criterios de aceptación**
  - CA-23.1: no existe en el código una función que arme un mensaje de WhatsApp distinto por cada sabor.
- **Reemplazado por:** RF-24 y RF-33. P-15 (presentaciones) queda sin objeto para este requisito porque ya no hay mensaje por sabor.

#### RF-24 — Pedido genérico (header, Hero, bandas de llamada y vía de WhatsApp de Contacto)
- **Prioridad:** M · **Fuente:** `06-diseno` §8.2, §8.3, §5.2, §5.11, §6.4 · **Estado:** Pendiente
- **Descripción:** el botón «Pedir» del header, el CTA «Pedir por WhatsApp» del Hero, el `.btn--leche` de cada banda de llamada final y la tarjeta de WhatsApp de Contacto (RF-27) abren todos `wa.me` con el mismo **mensaje genérico** (saludo + que viene de la web), sin mencionar ningún sabor. Es uno de los dos mensajes posibles del sitio; el otro es el del formulario (RF-33).
- **Criterios de aceptación**
  - CA-24.1: el mensaje genérico no menciona ningún sabor.
  - CA-24.2: todos los botones de esta descripción se abren en nueva pestaña y son enlaces (`<a>`).
  - CA-24.3: el texto del mensaje genérico vive en un único lugar del código (`utils/whatsapp.js`, `construirMensajeGenerico()`).

#### RF-25 — Construcción segura del enlace
- **Prioridad:** M · **Fuente:** SRS v1 RF-05.6; `07-sdd.md` §4; `07-estructura-src` §7 · **Estado:** Pendiente
- **Descripción:** el texto se codifica con `encodeURIComponent` y el número se toma de `negocio.json`. Los enlaces salientes a `wa.me` llevan `rel="noopener noreferrer"`. La construcción del mensaje y la del enlace son funciones separadas en `utils/whatsapp.js`, usadas tanto por el mensaje genérico (RF-24) como por el mensaje del formulario de Contacto (RF-33).
- **Criterios de aceptación**
  - CA-25.1: para una entrada con acentos, `ñ`, `&`, `#`, `?` y saltos de línea, el enlace resultante decodifica al mismo texto.
  - CA-25.2: todo `<a target="_blank">` hacia WhatsApp lleva `rel="noopener noreferrer"`.
  - CA-25.3: el número se limpia de espacios y guiones antes de formar la URL.
  - CA-25.4: no hay número de teléfono escrito en componentes; todos salen de `negocio.json`.

### 3.5 Vista Nosotros

#### RF-26 — Vista Nosotros
- **Prioridad:** M · **Fuente:** `06-diseno` §6.3; PRD RF-06 · **Estado:** Pendiente · **Por confirmar:** P-06, P-07
- **Descripción:** banda de encabezado (RF-09), imagen circular grande centrada y el texto de la historia desde `negocio.json.historia`, que contiene tres párrafos separados por línea en blanco.
- **Criterios de aceptación**
  - CA-26.1: el texto se divide en párrafos (`<p>`) a partir de los saltos dobles de línea del JSON.
  - CA-26.2: la imagen circular se muestra sin error ni deformación; con `alt` descriptivo.
  - CA-26.3: si la ruta de la foto no existe, la vista no se rompe.
  - CA-26.4: el texto no se inyecta como HTML.
- **Por confirmar:** foto exacta del círculo (P-06; apuesta: `abuelo-nosotros-recorte.png`, con el play de IG eliminado), si el texto de `historia.texto` se usa tal cual (P-07), y qué más lleva la vista, porque el resto de la sección no se capturó. Nota: `negocio.json.historia.foto` apunta hoy a `logo-badge-hd.png`.

### 3.6 Vista Contacto

#### RF-27 — Vía de contacto: WhatsApp
- **Prioridad:** M · **Fuente:** `06-diseno` §6.4 (vía 1) · **Estado:** Pendiente
- **Descripción:** primera de las cuatro tarjetas `.via` de Contacto: ícono de WhatsApp, el número grande **«829-598-0857»** y el texto **«Es la vía más rápida. Te respondemos ahí mismo.»**
- **Criterios de aceptación**
  - CA-27.1: el número es un enlace a `wa.me` (genérico, RF-24) y se muestra con formato `829-598-0857`.
  - CA-27.2: el formato visible se genera desde `negocio.json.whatsapp` (`18295980857`), no se escribe a mano.
  - CA-27.3: el ícono de WhatsApp es un SVG propio (lucide-react no trae íconos de marca) y decorativo (`aria-hidden`).

#### RF-28 — Resto de las vías de contacto y bloque de pedido
- **Prioridad:** M · **Fuente:** `06-diseno` §6.4, §9.2 · **Estado:** Pendiente · **Por confirmar:** PC-04
- **Descripción:** debajo de la vía de WhatsApp (RF-27), Contacto muestra, con el mismo patrón de tarjeta `.via`: **(2) Instagram** («@larecetadelabuelo» + «Ahí publicamos los sabores del momento y las tandas del día.» + enlace «Ver el Instagram →»), **(3) Zona de entrega** («Santo Domingo, D.N.» + nota de que no hay local de venta al paso) y **(4) Horario para pedidos** (`<dl>` de dos columnas: Lunes a viernes / Sábado / Domingo). Debajo de las cuatro vías y del formulario (RF-33), la sección **«Tu pedido en tres pasos»** (fondo `--crema`, los mismos tres pasos numerados que en Inicio, §5.9 de `06-diseno`). **No hay mapa embebido** (ver RF-29, retirado).
- **Criterios de aceptación**
  - CA-28.1: se muestran exactamente cuatro tarjetas de vía, en el orden WhatsApp → Instagram → Zona de entrega → Horario.
  - CA-28.2: el enlace de Instagram apunta a `https://instagram.com/larecetadelabuelo` (o el usuario que defina `negocio.json`) y abre en nueva pestaña.
  - CA-28.3: se muestran `ubicacion`/`zonaEntrega` tal como están en `negocio.json`, sin dirección exacta ni coordenadas.
  - CA-28.4: el horario se muestra como `<dl>` de dos columnas con los tres renglones literales (Lunes a viernes, Sábado, Domingo); un día con `abre`/`cierra` en `null` se muestra con el texto correspondiente del dato (ej. «Solo encargos coordinados»).
  - CA-28.5: la sección «Tu pedido en tres pasos» usa el mismo componente de pasos numerados que Inicio (RF-11), con el mismo contenido.
  - CA-28.6: no existe ningún `iframe` de mapa en la vista Contacto.
- **Cerrado (P-08):** Contacto lleva 4 vías + formulario (RF-33) + 3 pasos, sin mapa (`06-diseno` §10.1).
- **Por confirmar:** PC-04 (si el horario de `negocio.json` es el horario real del negocio).

#### RF-29 — Mapa embebido opcional — **Retirado**
- **Prioridad:** W · **Fuente:** PRD RF-07; `06-diseno` §6.4, §10.1 · **Estado:** Retirado
- **Descripción:** **Retirado.** El diseño aprobado decide explícitamente **no llevar mapa**: la ubicación se resuelve con la tarjeta de «Zona de entrega» (RF-28) y el negocio no tiene local de venta al paso (SUP-02).
- **Criterios de aceptación**
  - CA-29.1: no existe ningún `iframe` de mapa en la vista Contacto, exista o no `negocio.json.mapaEmbedUrl`.
- **Cerrado:** P-08 cierra con «sin mapa» (`06-diseno` §10.1).

#### RF-30 — Indicador «Abierto ahora / Cerrado ahora»
- **Prioridad:** C · **Fuente:** PRD RF-02; `02-oportunidad.md` §6; SRS v1 RF-02.1 y RF-02.2 · **Estado:** Pendiente · **Por confirmar:** PC-06
- **Descripción:** calcular si el negocio está abierto comparando la hora del dispositivo contra `negocio.json.horario`. **La Versión final no lo muestra en el Hero** y su barra superior dice «Solo por encargo», lo que lo contradice en espíritu. Se conserva como capacidad opcional (función pura `estaAbiertoAhora`) y no se muestra hasta que el usuario decida dónde.
- **Criterios de aceptación**
  - CA-30.1: dentro del horario devuelve abierto; fuera, cerrado; con `abre`/`cierra` en `null`, cerrado todo el día.
  - CA-30.2: los bordes exactos de apertura y cierre están cubiertos por pruebas.
  - CA-30.3: el cálculo usa índice de día, no compara el texto del día («Miércoles» lleva tilde y mayúscula en el JSON).
- **Provisional:** implementar la utilidad (la usa RF-28) y no mostrar indicador.

### 3.7 Transversales

#### RF-31 — Contenido dirigido por datos
- **Prioridad:** M · **Fuente:** `01` §4.4; SRS v1 RNF-18; `06-diseno` §5.4 · **Estado:** Parcial (los JSON existen; nada los consume aún salvo el panel temporal)
- **Descripción:** todo precio, sabor, descripción, categoría, disponibilidad, horario, número, Instagram e historia sale de los JSON. Los conteos de filtros, el total de sabores («Diez», «Ver los 10 sabores») y la agrupación de «La carta» se **calculan**.
- **Criterios de aceptación**
  - CA-31.1: cambiar un precio en `helados.json` actualiza el selector de favoritos (RF-13) y «La carta» (RF-21) sin tocar componentes.
  - CA-31.2: agregar un sabor al JSON lo muestra en el Menú y actualiza los conteos.
  - CA-31.3: poner `disponible: false` activa el estado de RF-20 sin tocar código.
  - CA-31.4: no existe en `src/components/` ni `src/paginas/` ningún precio, número de teléfono o conteo escrito a mano.

#### RF-32 — Botón flotante de WhatsApp
- **Prioridad:** W · **Fuente:** SRS v1 Módulo 08; `06-diseno` §8.3, P-16 · **Estado:** No aplica · **Por confirmar:** P-16
- **Descripción:** **no se construye en esta versión.** El botón «Pedir» del header siempre está visible, y en móvil un botón flotante tapa contenido. Se registra para que la decisión sea explícita.
- **Criterios de aceptación**
  - CA-32.1: no existe un botón flotante de WhatsApp en ninguna vista.
  - CA-32.2: si el usuario decide construirlo (P-16), este requisito se reabre con prioridad y criterios nuevos.

#### RF-33 — Formulario de Contacto
- **Prioridad:** M · **Fuente:** `06-diseno` §6.4, §8.1, §8.2 · **Estado:** Pendiente
- **Descripción:** formulario `.form` en la columna derecha de Contacto, con `h2` **«Haz tu *pedido*»** + «Llena esto y te escribimos por WhatsApp para confirmar.» y cinco campos: **nombre** (`text`, `autocomplete="name"`), **WhatsApp** (`tel`, `autocomplete="tel"`), **tipo de pedido** (`select` con cuatro opciones: Vasitos de la casa · Paletas artesanales · Tanda completa por encargo · Todavía no sé, quiero preguntar), **fecha** (`date`) y **sabores y cantidades** (`textarea` de texto libre, ancho completo, `min-height: 130px`). Al pulsar el botón **«Enviar por WhatsApp»** (`type="button"`, sin envío real ni backend), se arma un mensaje con los cinco datos y se abre `wa.me` con `encodeURIComponent`, con el mismo patrón de construcción segura que RF-24/RF-25 (`utils/whatsapp.js`).
- **Criterios de aceptación**
  - CA-33.1: los cinco campos existen con sus tipos y etiquetas `<label for>` reales; ninguno depende solo del `placeholder` para identificarse.
  - CA-33.2: el botón es `type="button"`; no hay `<form onSubmit>` que recargue o navegue, ni llamada a ningún backend o servicio de formularios externo.
  - CA-33.3: al pulsar el botón, el mensaje armado incluye los cinco datos (nombre, WhatsApp, tipo de pedido, fecha y el texto de sabores/cantidades); un campo vacío no rompe el mensaje (se omite o se marca como «sin especificar»).
  - CA-33.4: el mensaje se codifica con `encodeURIComponent` y el enlace usa el número de `negocio.json.whatsapp`, igual que RF-25.
  - CA-33.5: el enlace resultante abre `wa.me` en una pestaña nueva con `rel="noopener noreferrer"`.
  - CA-33.6: la construcción del mensaje del formulario es una función pura de `utils/whatsapp.js`, probada con Vitest (RNF-44), incluyendo caracteres especiales (acentos, `ñ`, saltos de línea) y campos vacíos.
  - CA-33.7: la tarjeta de WhatsApp de la vía 1 (RF-27) sigue funcionando como salida directa para quien no quiera llenar el formulario.
- **Resuelto (P-23):** el botón abre `wa.me` con el mensaje compuesto a partir de los cinco datos del formulario; no hay backend ni servicio de formularios externo — decisión directa del cliente (`06-diseno` §8.2, §10.2).

### 3.8 Resumen de prioridades

| Prioridad | Cantidad | Requisitos |
|---|---|---|
| Must | 21 | RF-01, 02, 03, 04, 05, 08, 09, 11, 12, 13, 16, 18, 20, 21, 24, 25, 26, 27, 28, 31, 33 |
| Should | 2 | RF-06, 10 |
| Could | 2 | RF-07, 30 |
| Won't | 8 | RF-14, 15, 17, 19, 22, 23, 29, 32 |
| **Total** | **33** | |

### 3.9 Flujo principal de usuario

```mermaid
flowchart TD
    A["Entra por enlace de WhatsApp o Instagram"] --> B["Inicio: Hero y selector de favoritos"]
    B --> C{"¿Qué hace?"}
    C -->|"Activa un favorito (clic o hover)"| E["Ve precio y descripcion en la escena"]
    C -->|"Pulsa Ver el menu o Ver los 10 sabores"| D["Menu: filtra La carta por categoria"]
    C -->|"Pulsa Pedir en el header, Pedir por WhatsApp o una banda de llamada"| P["Se abre WhatsApp con mensaje generico"]
    E --> D
    D --> F["Pulsa una fila de La carta, disponible o agotada"]
    F --> G["Navega a Contacto"]
    G --> H{"¿Como prefiere escribir?"}
    H -->|"Tarjeta de WhatsApp"| P
    H -->|"Llena el formulario y pulsa Enviar por WhatsApp"| I["Se arma el mensaje con los 5 datos del formulario"]
    I --> J["Se abre WhatsApp en pestana nueva"]
    P --> K["El cliente edita y envia el mensaje"]
    J --> K
    K --> L["El negocio confirma el pedido fuera del sitio"]
```

### 3.10 Casos de uso

#### CU-01 — Pedir un sabor
**Actor:** cliente final. **Precondición:** el sitio está abierto en el celular.
1. El cliente abre `/menu` y ve el chip «Todos · 10» activo.
2. Pulsa «Frutales · 5»; «La carta» muestra solo el grupo Frutales.
3. En la fila de «Chinola» (etiqueta «La más pedida», `RD$90`) pulsa «Pedir →».
4. Navega a `/contacto`.
5. Llena el formulario (nombre, WhatsApp, tipo de pedido, fecha, y «chinola» en sabores y cantidades) y pulsa «Enviar por WhatsApp».
6. Se abre una pestaña de WhatsApp al número del negocio con el mensaje armado a partir de los cinco datos (RF-33).
7. El cliente revisa y envía el mensaje.

**Postcondición:** el sitio no guarda ningún dato del pedido.

#### CU-02 — Escribir sin elegir sabor
1. Desde cualquier vista el cliente pulsa «Pedir» en el header.
2. Se abre WhatsApp con «Hola, quiero hacer un pedido de helado.»

#### CU-03 — Sabor agotado
1. El cliente filtra «Frutales» y ve la fila de «Zapote» tachada, en gris y con la foto en escala de grises.
2. Su acción dice «Avísame cuando vuelva» en vez de «Pedir →».
3. Al pulsarla, navega a `/contacto` igual que cualquier otra fila: el sitio no bloquea la navegación, solo cambia el texto y el `aria-label` para no prometer disponibilidad inmediata.

#### CU-04 — Actualizar el catálogo (administrador)
1. El administrador cambia `disponible` de un sabor o un precio en `helados.json`.
2. Construye el sitio (`vite build`) y lo despliega.
3. El cambio aparece en el selector de favoritos y en «La carta» sin tocar componentes.

### 3.11 Secuencia del pedido por el formulario de Contacto

```mermaid
sequenceDiagram
    actor Cliente
    participant Fila as FilaCarta
    participant Form as FormularioContacto
    participant Util as utils whatsapp.js
    participant Datos as negocio.json
    participant WA as WhatsApp wa.me

    Cliente->>Fila: Pulsa Pedir en una fila de La carta
    Fila->>Cliente: Navega a /contacto
    Cliente->>Form: Llena nombre, WhatsApp, tipo, fecha y sabores/cantidades
    Cliente->>Form: Pulsa Enviar por WhatsApp
    Form->>Util: construirMensajeFormulario(datos)
    Util-->>Form: Texto del mensaje
    Form->>Datos: Lee whatsapp
    Datos-->>Form: 18295980857
    Form->>Util: construirEnlaceWhatsApp(telefono, mensaje)
    Util-->>Form: URL wa.me con texto codificado
    Form->>WA: Abre la URL en pestana nueva
    WA-->>Cliente: Chat con mensaje precargado editable
```

*(Los nombres de función son propuestos; el contrato definitivo está en `07-sdd.md`, que debe actualizarse.)*

### 3.12 Requisitos de la versión 1.0 retirados o reemplazados

| Requisito v1 | Qué decía | Destino | Motivo |
|---|---|---|---|
| RF-01.1 | Navegación por anclas a Destacados, Vitrina, Historia, Contacto | Reemplazado por RF-01, RF-04 | Cuatro vistas con breadcrumb (`06-diseno` §6) |
| RF-01.2 | Contador de ítems en el header | **Retirado** | No hay pedido acumulado |
| RF-01.3 | Header compacto | RF-07 (Could) | No está en la Versión final |
| RF-02.1, RF-02.2 | Indicador abierto/cerrado | RF-30 (Could) | No aparece en la Versión final |
| RF-02.3 | Dos CTA en el Hero | RF-11 | Textos literales de `06-diseno` |
| RF-03.1 a RF-03.3 | Destacados con scroll-snap | Reemplazado por RF-13, RF-14 | Acordeón «¿Cuál es el tuyo?» |
| RF-04.1, RF-04.2 | Tarjetas y filtro por categoría | RF-17, RF-16 | Tarjeta con foto real |
| RF-04.3, RF-04.4 | Buscador de texto combinado con filtro | **Retirado** | No está en la Versión final; con 10 sabores no se justifica (**Por confirmar** PC-07) |
| RF-04.5 | Agotado sin acción | RF-20 | — |
| RF-04.6 | Estado vacío de filtro/búsqueda | **Retirado** | Cada categoría tiene ≥ 2 sabores; sin buscador no hay combinación vacía |
| RF-04.7 | Modal de detalle con presentación y cantidad | **Retirado** | «No hay modal de detalle» (`06-diseno` §5.5), salvo P-04b |
| RF-05.1 a RF-05.9 | Panel de pedido, cantidades, total, datos del cliente, vaciar, `localStorage` | **Retirados**, sustituidos por RF-22 a RF-25 | Decisión del usuario del 2026-10-14 (`06-diseno` §8) |
| RF-06.1, RF-06.2 | Historia | RF-26 | — |
| RF-07.1 a RF-07.4 | Contacto | RF-27, RF-28, RF-29 | — |
| RF-08.1 a RF-08.3 | Botón flotante | RF-32 (Won't) | P-16 |
| RF-09.1, RF-09.2 | Footer | RF-10 | — |

---

## 4. Requisitos no funcionales

Los umbrales marcados *(objetivo propuesto)* no provienen de la documentación original: son
valores estándar de la industria (Core Web Vitals, WCAG) propuestos para que el requisito sea
medible, y se someten a aprobación junto con este SRS.

### 4.1 Rendimiento

| ID | Requisito | Métrica / umbral | Verificación | Prio. |
|---|---|---|---|---|
| RNF-01 | LCP en móvil con red 4G simulada | ≤ 2,5 s en el percentil 75 *(objetivo propuesto)* | A: Lighthouse móvil / PageSpeed | M |
| RNF-02 | CLS | ≤ 0,1; toda imagen con `width` y `height` | A + I | M |
| RNF-03 | INP | ≤ 200 ms | A | S |
| RNF-04 | Puntuación Lighthouse de Rendimiento (móvil) | ≥ 90 *(objetivo propuesto)* | A | S |
| RNF-05 | JavaScript inicial | ≤ 150 kB comprimido (gzip) *(objetivo propuesto)* | A: salida de `vite build` | S |
| RNF-06 | Imágenes | WebP con variantes de ancho (`srcset`); `loading="lazy"` salvo la del Hero; ≤ 150 kB por imagen de tarjeta *(objetivo propuesto)*; los PNG de `referencia-ig/` no se sirven en producción | I | M |
| RNF-07 | Fuentes | `font-display: swap`, `preconnect` a Google Fonts, solo las familias y pesos de §5.1.2 | I | M |

### 4.2 Usabilidad

| ID | Requisito | Métrica / umbral | Verificación | Prio. |
|---|---|---|---|---|
| RNF-08 | Flujo «ver → pedir» | El cliente completa el camino desde la apertura del sitio hasta WhatsApp en < 60 s, sin ayuda, desde un celular; desde una tarjeta, 1 toque | P: prueba con ≥ 3 personas ajenas al proyecto | M |
| RNF-09 | Áreas táctiles | ≥ 44 × 44 px en botones, chips, enlaces de navegación y controles | P + I (`06-diseno` §11.6) | M |
| RNF-10 | Responsive mobile-first | Correcto en 375, 768 y 1280 px, sin desplazamiento horizontal | P: DevTools y dispositivo real | M |
| RNF-11 | Alineación de tarjetas | Todas las tarjetas de una fila terminan a la misma altura | I + P | M |
| RNF-12 | Contenido y tono | Todo texto en español dominicano, tono cercano; sin *lorem ipsum*, bloques vacíos ni *placeholders* visibles | I (`06-diseno` §11.7) | M |

### 4.3 Accesibilidad (WCAG 2.1 AA)

| ID | Requisito | Métrica / umbral | Verificación | Prio. |
|---|---|---|---|---|
| RNF-13 | Contraste de color | Texto normal ≥ 4,5 : 1; texto grande y componentes de UI ≥ 3 : 1. Valores calculados sobre los hex **reales** del diseño: `--vino` / `--leche` 14,6; `--gris` / `--leche` 6,8; `--fresa` / `--leche` 5,8; blanco / `--fresa` 6,1; `--vino` / `--rosa` 12,8; `--fresa` / `--rosa` 5,1; `--gris` / `--rosa` 6,0; `--gris` / `--crema` 6,2. **Dos excepciones a corregir:** borde `--rosa-2` sobre `--leche` en campos y chips 1,3 : 1 (por debajo del 3 : 1 de WCAG 1.4.11) y `::placeholder` `#9C8489` 3,3 : 1 (`06-diseno` §11.2) | A: herramienta de contraste sobre `variables.css` definitivo | M |
| RNF-14 | Teclado | Todo elemento interactivo es alcanzable y operable con Tab, Shift+Tab, Enter, Espacio y Esc, en orden lógico | P | M |
| RNF-15 | Foco visible | Anillo `:focus-visible` consistente en todo elemento interactivo *(ya en `global.css`)* | I + P | M |
| RNF-16 | Salto al contenido | Primer elemento tabulable: «Saltar al contenido» hacia `#contenido-principal` *(ya en `App.jsx` y `global.css`; debe pasar a `Layout`)* | P | M |
| RNF-17 | HTML semántico | Landmarks `header`, `nav`, `main`, `footer`; un `h1` por vista; jerarquía de encabezados sin saltos | I + A (axe) | M |
| RNF-18 | Imágenes | `alt` descriptivo en imágenes informativas; `alt=""` o `aria-hidden` en decorativas (festón, íconos) | I (`eslint-plugin-jsx-a11y` ya instalado) | M |
| RNF-19 | ARIA de componentes | Chips con `aria-pressed`; acordeón con `aria-expanded` y `aria-controls`; breadcrumb `<nav aria-label="Ruta">`; enlace activo con `aria-current="page"` | I + P | M |
| RNF-20 | Nombres accesibles | Botones de solo ícono con `aria-label`; los enlaces que abren WhatsApp en pestaña nueva lo indican a lectores de pantalla | I | M |
| RNF-21 | Movimiento reducido | Toda animación o transición se anula con `prefers-reduced-motion: reduce` *(regla global ya en `global.css`)* | I + P | M |
| RNF-22 | Información no solo por color | Agotado, chip activo y día actual se distinguen también por texto, forma o ícono | I | M |
| RNF-23 | Zoom y reflujo | Usable con zoom del 200 % y reflujo a 320 px de ancho sin pérdida de contenido | P | S |
| RNF-24 | Auditoría automatizada | Lighthouse Accesibilidad ≥ 95 y 0 violaciones críticas de axe en las 4 vistas *(objetivo propuesto)* | A | S |

### 4.4 Seguridad y privacidad

| ID | Requisito | Métrica / umbral | Verificación | Prio. |
|---|---|---|---|---|
| RNF-25 | Transporte | Todo el sitio se sirve por HTTPS; las redirecciones de HTTP a HTTPS son automáticas | I: configuración del hosting | M |
| RNF-26 | Datos personales | El sitio no recoge, almacena ni transmite datos personales: sin formularios, cookies, `localStorage` de pedido ni analítica | I | M |
| RNF-27 | Enlaces salientes | Todo `target="_blank"` lleva `rel="noopener noreferrer"` | I (regla ESLint o revisión) | M |
| RNF-28 | Inyección | Sin `dangerouslySetInnerHTML`; todo texto de los JSON se renderiza como texto; el texto de WhatsApp se codifica con `encodeURIComponent` | I | M |
| RNF-29 | Cabeceras de seguridad | `Content-Security-Policy` (permite `fonts.googleapis.com` y `fonts.gstatic.com`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` | I: configuración del hosting | S |
| RNF-30 | Cadena de suministro | `npm audit` sin vulnerabilidades altas ni críticas; dependencias limitadas a RES-03 | A | S |
| RNF-31 | Privacidad de ubicación | No se publican dirección exacta ni coordenadas; solo «Santo Domingo, D.N.» | I | M |

### 4.5 SEO y compartir enlace

| ID | Requisito | Métrica / umbral | Verificación | Prio. |
|---|---|---|---|---|
| RNF-32 | Metadatos por vista | `<html lang="es">`; `<title>` único por vista (≤ 60 caracteres) y `meta description` (≤ 160 caracteres); nombre del negocio correcto | I | M |
| RNF-33 | Open Graph / Twitter Cards | `og:image` y `twitter:image` apuntan a un **JPG o PNG de 1200 × 630 px** (WhatsApp no previsualiza SVG) con URL absoluta; `og:url` absoluta; `og:locale = es_DO` | P: previsualización real en WhatsApp | M |
| RNF-34 | Favicon | Generado desde `logo-badge-hd.png` (`.ico` y `.png`) más `apple-touch-icon`; `theme-color` = `#3E1A24` | I | S |
| RNF-35 | Rutas rastreables | Cada vista responde con su contenido en su URL; el hosting define reescritura de rutas al `index.html` (SPA); existen `robots.txt` y `sitemap.xml` con las 4 URL | P + I | S |
| RNF-36 | Datos estructurados | Marcado `LocalBusiness` en JSON-LD, sin dirección exacta ni datos no documentados | I | C |

### 4.6 Compatibilidad

| ID | Requisito | Métrica / umbral | Verificación | Prio. |
|---|---|---|---|---|
| RNF-37 | Navegadores de escritorio | Últimas 2 versiones de Chrome, Edge, Firefox y Safari | P | M |
| RNF-38 | Navegadores móviles | Chrome en Android y Safari en iOS, últimas 2 versiones mayores; pantallas desde 360 px de ancho (se diseña desde 375 px) | P | M |
| RNF-39 | Enlace de WhatsApp | El enlace `wa.me` abre el chat con el texto íntegro en WhatsApp para Android, WhatsApp para iOS y WhatsApp Web | P: prueba antes de lanzar (riesgo de `01` §7) | M |
| RNF-40 | Construcción | `npm run build` termina sin errores en Node ≥ 20.19.0 | P | M |

### 4.7 Mantenibilidad y calidad

| ID | Requisito | Métrica / umbral | Verificación | Prio. |
|---|---|---|---|---|
| RNF-41 | Edición solo de datos | Cambiar precio, sabor, disponibilidad, horario, número o historia exige editar únicamente `helados.json` o `negocio.json` | P: prueba manual de edición | M |
| RNF-42 | Separación de responsabilidades | `components/ui/` sin referencias al dominio; cálculos y construcción de mensajes solo en `utils/` y `hooks/` | I | M |
| RNF-43 | Análisis estático | `npm run lint` con 0 errores y 0 advertencias | A | M |
| RNF-44 | Pruebas unitarias | Vitest sobre `utils/whatsapp.js`, `utils/catalogo.js`, `utils/formato.js` y `utils/horario.js`; cobertura de líneas en `utils/` ≥ 80 % *(objetivo propuesto)*, incluyendo mensaje con caracteres especiales, día sin horario, bordes de apertura y cierre y conteos de categoría | A | M |
| RNF-45 | Convenciones | Nombres y comentarios en español; un componente por archivo con CSS Module hermano; comentario de cabecera en cada componente | I | S |
| RNF-46 | Documentación vigente | Los documentos obsoletos de §A.1 se actualizan o se marcan como historial antes de la entrega | I | S |
| RNF-47 | Tokens de diseño | Todo color, tipografía y espaciado sale de `variables.css`; no hay valores sueltos en los CSS Modules | I | S |

### 4.8 Resumen de prioridades

| Categoría | RNF | Cantidad | Must | Should | Could |
|---|---|---|---|---|---|
| Rendimiento | 01 a 07 | 7 | 4 | 3 | 0 |
| Usabilidad | 08 a 12 | 5 | 5 | 0 | 0 |
| Accesibilidad | 13 a 24 | 12 | 10 | 2 | 0 |
| Seguridad y privacidad | 25 a 31 | 7 | 5 | 2 | 0 |
| SEO | 32 a 36 | 5 | 2 | 2 | 1 |
| Compatibilidad | 37 a 40 | 4 | 4 | 0 | 0 |
| Mantenibilidad | 41 a 47 | 7 | 4 | 3 | 0 |
| **Total** | | **47** | **34** | **12** | **1** |

---

## 5. Requisitos de interfaces externas

### 5.1 Interfaz de usuario

La fuente de verdad es `06-diseno.md`. Este SRS no redefine el diseño; fija las reglas
que la construcción debe cumplir y remite a `06-diseno` para el detalle.

#### 5.1.1 Vistas y su correspondencia con el diseño

| Vista | URL | Sección de `06-diseno` | Composición (de arriba abajo) | RF |
|---|---|---|---|---|
| Inicio | `/` | §6.1 | Barra de anuncio, header, toldo, festón, Hero, selector «¿Cuál es el tuyo?» | RF-03, 04, 08, 11, 12, 13 (RF-14, 15 retirados) |
| Menú | `/menu` | §6.2 | Marco, banda de encabezado, chips, «La carta» agrupada por categoría | RF-09, 16, 18, 20, 21 (RF-17, 19 retirados) |
| Nosotros | `/nosotros` | §6.3 | Marco, banda de encabezado, foto en arco + polaroid, historia | RF-09, 26 |
| Contacto | `/contacto` | §6.4 | Marco, banda de encabezado, 4 vías de contacto, formulario, «Tu pedido en tres pasos» | RF-09, 27, 28, 33 (RF-29 retirado) |
| No encontrada | cualquier otra | — | Marco, mensaje y enlace a Inicio | RF-02 |

El footer (RF-10) y el marco (RF-03, RF-04, RF-08) son comunes a todas las vistas.

#### 5.1.2 Sistema visual obligatorio

| Aspecto | Especificación | Fuente |
|---|---|---|
| Tokens de color | `--leche #FFF9F4`, `--rosa #FBE7E9`, `--rosa-2 #F4D2D8`, `--crema #F8EEE2`, `--fresa #B3304C`, `--fresa-osc #8C2139`, `--vino #3E1A24`, `--gris #6B5157`, `--blanco #FFFFFF`, `--linea rgba(62,26,36,.13)`. Más `--ancho 1200px`, `--r 18px` y `--sombra` | `06-diseno` §2.1 y §4.5 |
| Fiabilidad de los hex | **Exactos**: leídos del `:root` de los cuatro archivos del canvas, idénticos entre sí. P-19 y P-21 cerradas | `06-diseno` §0.2 |
| Reglas de color | Fondo crema por defecto; rosa ≤ 4 apariciones por pantalla; vino como voz, no como fondo de tarjeta; sin negro puro ni gris frío | `06-diseno` §2.2 |
| Tipografía display | Young Serif 400 (confirmada); sin itálica ni negrita reales | `06-diseno` §3.1 |
| Tipografía de apoyo | Figtree 400, 500, 600, 700 (**confirmada**; P-20 cerrada) | `06-diseno` §3.2 |
| Itálica de acento | **Instrument Serif Italic** real (`ital@1`), color `--fresa`, `font-size: 1.08em` (P-09 cerrada) | `06-diseno` §3.3 |
| Escala tipográfica | Derivada, no medida (P-22) | `06-diseno` §3.4 |
| Elementos firma | Toldo a rayas y festón rosa (RF-08) | `06-diseno` §4 |
| Recortes de foto | Arco superior con Polaroid superpuesta (hero, «Como en la casa», historia) y miniatura circular (filas de «La carta») | `06-diseno` §4.3, §4.4, §5.5 |
| Áreas táctiles | ≥ 44 × 44 px | `06-diseno` §11.6 |

Los valores de las direcciones descartadas (`--color-menta`, `--color-chinola`, `--sabor-*`,
Gabarito, Hanken Grotesque) **no** deben aparecer en el producto final. Hoy siguen en
`variables.css` e `index.html` (ver §6).

#### 5.1.3 Inventario de textos literales

Los textos entrecomillados en RF-03, RF-09, RF-11, RF-13, RF-16, RF-21, RF-24, RF-27, RF-28 y RF-33
son literales de `06-diseno` y se tratan como contenido aprobado.

### 5.2 Interfaces externas (sistemas de terceros)

| Sistema | Tipo | Dirección | Contrato | Riesgo y mitigación |
|---|---|---|---|---|
| **WhatsApp** | Enlace profundo (`wa.me`), sin API oficial | Sitio → WhatsApp | `https://wa.me/<dígitos con código de país>?text=<texto con encodeURIComponent>`. Número: `18295980857`. Se abre en pestaña nueva (RF-24, RF-25, RF-33) | Formato de saltos de línea y emojis distinto entre dispositivos → RNF-39 y pruebas unitarias del mensaje. Límite práctico de longitud de URL → mensaje corto (RF-33) |
| **Instagram** | Enlace al perfil | Sitio → Instagram | `https://www.instagram.com/larecetadelabuelo.rd/`. El dato `instagram` del JSON es `@larecetadelabuelo.rd`; el `@` se elimina al formar la URL | Cambio de usuario → se edita solo `negocio.json` |
| **Google Fonts** | Hoja de estilos remota | Navegador → Google | `<link>` en `index.html` con `preconnect` y `display=swap`; familias: Young Serif, Figtree (400;500;600;700) e Instrument Serif Italic | Retraso o bloqueo de carga → `swap` y fuentes de reserva; evaluar autoalojar las fuentes (**Por confirmar**, PC-09) |
| **Hosting estático** | Netlify o Vercel | Hosting → Navegador | Archivos estáticos por HTTPS con reescritura de rutas para SPA (RNF-35) | Elección final en Despliegue (PC-08) |

**Sin mapa:** la Versión final decide no llevar `iframe` de mapa (RF-29, retirado); la ubicación se resuelve con la tarjeta de «Zona de entrega» (RF-28).

No hay API REST propia, por lo que **no corresponde `06-openapi.yaml`**. La integración con
WhatsApp es una URL, no una API consumida por el cliente.

### 5.3 Interfaces de software internas

| Interfaz | Descripción |
|---|---|
| Datos | `import` estático de `src/data/helados.json` y `src/data/negocio.json` en tiempo de compilación; sin `fetch` ni estados de carga |
| Configuración | `src/config.js`: constantes de comportamiento (`UMBRAL_SCROLL_HEADER`, `CATEGORIAS`, `FILTRO_TODOS`). `CLAVE_PEDIDO` queda obsoleta y se elimina |
| Utilidades | `utils/whatsapp.js`, `utils/catalogo.js`, `utils/formato.js`, `utils/horario.js`: funciones puras sin React |
| Estilos | Tokens en `src/styles/variables.css`; reglas base en `global.css`; CSS Modules por componente |

### 5.4 Interfaces de hardware y comunicaciones

| Aspecto | Especificación |
|---|---|
| Hardware | Teléfonos inteligentes (uso casi exclusivo) y equipos de escritorio con navegador moderno |
| Comunicaciones | HTTPS hacia el hosting y hacia Google Fonts; el chat posterior ocurre dentro de WhatsApp, fuera del alcance del sitio |
| Conectividad | Debe ser usable en conexión móvil débil (RNF-01, RNF-05, RNF-06) |

---

## 6. Modelo de datos

El proyecto no tiene base de datos. El modelo se compone de dos archivos JSON de solo lectura
más las constantes de `config.js`. **La entidad Pedido, con su estado y su persistencia en
`localStorage`, ya no existe** (RES-05).

### 6.1 Diagrama entidad-relación

```mermaid
erDiagram
    HELADO ||--|{ PRESENTACION : "ofrece"
    HELADO {
        string id PK
        string nombre
        string descripcion
        string categoria
        string imagen
        boolean disponible
        boolean destacado
        string colorFondo "pastel de seccion para el selector de favoritos, solo si destacado"
        string etq "etiqueta opcional de la fila de La carta: La mas pedida, Favorito, Intenso, De temporada, Sin lactosa, Nuevo, Agotado hoy"
    }
    PRESENTACION {
        string nombre
        number precio
    }
    NEGOCIO ||--|{ DIA_HORARIO : "define"
    NEGOCIO ||--|| HISTORIA : "cuenta"
    NEGOCIO {
        string nombre
        string eslogan
        string whatsapp
        string instagram
        string ubicacion
        string zonaEntrega
        string mapaEmbedUrl "nullable"
    }
    DIA_HORARIO {
        string dia
        string abre "nullable"
        string cierra "nullable"
    }
    HISTORIA {
        string titulo
        string texto
        string foto
    }
    CATEGORIA ||--o{ HELADO : "agrupa"
    CATEGORIA {
        string valor "frutales, cremosos, especiales"
    }
```

### 6.2 `src/data/helados.json` — arreglo de sabores

| Campo | Tipo | Oblig. | Reglas de validación | Ejemplo real |
|---|---|---|---|---|
| `id` | string | Sí | Único; slug en minúsculas, sin espacios ni acentos | `morir-sonando` |
| `nombre` | string | Sí | Texto visible, no vacío | `Coco criollo` |
| `descripcion` | string | Sí | 1 a 2 líneas visibles | `Cremoso de coco rallado, hecho con leche de coco natural.` |
| `categoria` | enum | Sí | `frutales`, `cremosos` o `especiales` (`CATEGORIAS` en `config.js`) | `cremosos` |
| `presentaciones` | arreglo de `{nombre, precio}` | Sí | ≥ 1 elemento; `precio` numérico entero > 0 en RD$ | `[{ "nombre": "Vaso pequeño", "precio": 90 }, ...]` |
| `imagen` | string | Sí | Ruta bajo `/public/img/`; hoy `/img/helados/<id>.svg` (marcador); destino final WebP (RF-18) | `/img/helados/coco.svg` |
| `disponible` | boolean | Sí | `false` activa RF-20 | `true` |
| `destacado` | boolean | Sí | Candidato a favorito (RF-13) | `true` |
| `etq` | string | No | Etiqueta de la fila de «La carta» en itálica fresa; siete valores posibles: `La más pedida`, `Favorito`, `Intenso`, `De temporada`, `Sin lactosa`, `Nuevo`, `Agotado hoy` (RF-19, RF-21). Reemplaza al booleano `masPedida` — **cierra PC-03** | `"La más pedida"` |
| `colorFondo` | string (hex) | Sí, si `destacado: true` | Fondo pastel de la sección del selector de favoritos cuando ese sabor está activo (RF-13, `06-diseno` §2.5) | `"#FBF3D9"` |

**Catálogo actual (10 sabores, verificado en `src/data/helados.json`)**

| id | Categoría | Pequeño | Grande | Litro | Disp. | Dest. |
|---|---|---|---|---|---|---|
| coco | cremosos | 90 | 150 | 350 | Sí | Sí |
| chinola | frutales | 90 | 150 | 350 | Sí | Sí |
| mango | frutales | 95 | 160 | 370 | Sí | Sí |
| morir-sonando | especiales | 95 | 160 | 370 | Sí | Sí |
| dulce-de-leche | cremosos | 100 | 170 | 390 | Sí | No |
| chocolate | cremosos | 100 | 170 | 390 | Sí | No |
| fresa | frutales | 90 | 150 | 350 | Sí | No |
| zapote | frutales | 95 | 160 | 370 | **No** | No |
| habichuela-con-dulce | especiales | 110 | 185 | 430 | Sí | No |
| lechosa-con-lima | frutales | 85 | 145 | 330 | Sí | No |

Totales: 10 sabores; frutales 5, cremosos 3, especiales 2 (coinciden con los chips del canvas).
Los precios y descripciones son los del JSON y **se confirman con el negocio antes del
lanzamiento** (PC-10).

### 6.3 `src/data/negocio.json` — objeto del negocio

| Campo | Tipo | Oblig. | Reglas | Valor actual |
|---|---|---|---|---|
| `nombre` | string | Sí | — | `La Receta del Abuelo` |
| `eslogan` | string | Sí | — | `Helados artesanales, receta familiar` |
| `whatsapp` | string | Sí | Solo dígitos con código de país (`1` + 10 dígitos) | `18295980857` |
| `instagram` | string | Sí | Usuario con `@` (el `@` se quita al formar la URL) | `@larecetadelabuelo.rd` |
| `horario` | arreglo de 7 `{dia, abre, cierra}` | Sí | `HH:MM` 24 h; `abre` y `cierra` en `null` = cerrado ese día; el cálculo usa el índice de día, no el texto | Lun a Jue 10:00-20:00; Vie y Sáb 10:00-21:00; Dom cerrado. **Por confirmar** (PC-04) |
| `ubicacion` | string | Sí | Texto descriptivo; sin dirección exacta ni coordenadas | `Santo Domingo, D.N., República Dominicana` |
| `zonaEntrega` | string | Sí | — | `Pedidos por encargo en Santo Domingo, D.N.` |
| `mapaEmbedUrl` | string o null | No | `null` = no se renderiza el mapa | `null` |
| `historia` | `{titulo, texto, foto}` | Sí | `texto` con párrafos separados por línea en blanco | Tres párrafos; `foto` = `/img/marca/logo-badge-hd.png` (**Por confirmar**, P-06) |

### 6.4 Constantes de `src/config.js`

| Constante | Valor | Estado |
|---|---|---|
| `UMBRAL_SCROLL_HEADER` | `80` (px) | Vigente (solo si RF-07 se construye) |
| `CATEGORIAS` | `['frutales', 'cremosos', 'especiales']` | Vigente |
| `FILTRO_TODOS` | `'todos'` | Vigente |
| `CLAVE_PEDIDO` | `'heladeria_pedido_v1'` | **Obsoleta: se elimina** (RES-05) |

### 6.5 Reglas de integridad derivadas

1. Los conteos de los chips son `count(sabores por categoría)` y `count(sabores)`; nunca se escriben a mano.
2. Un `id` de sabor no se repite.
3. Una `categoria` fuera de `CATEGORIAS` es un error de datos; la UI no debe romperse y debe omitir o agrupar el sabor bajo «Otros» (**Por confirmar**).
4. Si un sabor no tiene `presentaciones`, no puede mostrarse precio ni pedirse (el JSON exige ≥ 1).
5. El nombre de la presentación visible al cliente («Vasito 8 oz» frente a «Vaso pequeño») debe centralizarse en `formato.js` (P-15).

---

## 7. Trazabilidad

### 7.1 Matriz RF ↔ PRD ↔ Versión final ↔ componentes de `src/`

La columna «Componentes» usa el árbol de `07-estructura-src.md` §3. **Hecho** significa que
el archivo existe en `src/` hoy; el resto está propuesto y pendiente.

| RF | Prio. | PRD (`03-prd.md`) | Diseño (`06-diseno`) | Componentes / archivos de `src/` | Estado hoy |
|---|---|---|---|---|---|
| RF-01 | M | §1 (página única); superado | §6, §5.3 | `App.jsx` (rutas), `paginas/Inicio\|Menu\|Nosotros\|Contacto.jsx` | Pendiente |
| RF-02 | M | — | — | `paginas/NoEncontrada.jsx` | Pendiente |
| RF-03 | M | — | §5.1 | `layout/BarraAnuncio.jsx` | Pendiente |
| RF-04 | M | RF-01 | §5.2 | `layout/Header.jsx`, `layout/NavPrincipal.jsx`, `ui/Boton.jsx`, `ui/IconoWhatsApp.jsx` | Parcial (`Header.jsx` base) |
| RF-05 | M | RF-01 | §5.2 | `layout/NavPrincipal.jsx` | Pendiente |
| RF-06 | S | RF-01 | §5.2 | `layout/NavPrincipal.jsx` | Pendiente |
| RF-07 | C | RF-01 | — | `hooks/useHeaderCompacto.js`, `config.js` | Parcial (constante) |
| RF-08 | M | — | §4 | `ui/Feston.jsx` | Pendiente |
| RF-09 | M | — | §5.3, §6.2 a §6.4 | `layout/BandaEncabezado.jsx`, `ui/Ruta.jsx`, `ui/Titular.jsx` | Pendiente |
| RF-10 | S | RF-09 | §10 (P-12) | `layout/Footer.jsx` | Parcial (nombre y año) |
| RF-11 | M | RF-02 | §6.1.4 | `secciones/Hero.jsx`, `ui/Boton.jsx`, `ui/Titular.jsx` | Pendiente |
| RF-12 | M | RF-02 | §6.1.4, §7 | `secciones/Hero.jsx`, `ui/FotoArco.jsx`, `ui/Polaroid.jsx` | Pendiente |
| RF-13 | M | RF-03 (reemplazado) | §6.1.3 | `secciones/CualEsElTuyo.jsx`, `hooks/useSelectorFavorito.js`, `utils/catalogo.js` | Pendiente |
| RF-14 | W | RF-03 | §6.1.6, §9.2 | — (no se construye) | No aplica |
| RF-15 | W | — | §6.1.7, §9.2 | — (no se construye) | No aplica |
| RF-16 | M | RF-04 | §5.4, §6.2 | `catalogo/FiltroCategorias.jsx`, `ui/Chip.jsx`, `hooks/useFiltroCategoria.js`, `utils/catalogo.js` | Pendiente |
| RF-17 | W | RF-04 | §5.5, §9.2 | — (no se construye) | No aplica |
| RF-18 | M | RF-04 | §5.5, §5.6, §7 | `catalogo/FilaCarta.jsx`, `secciones/CualEsElTuyo.jsx`, `ui/FotoArco.jsx`, `public/img/helados/` | Pendiente (hay SVG de marcador) |
| RF-19 | W | — | §5.5, §9.2 | — (reemplazado por el campo `etq` dentro de `FilaCarta`) | No aplica |
| RF-20 | M | RF-04 | §5.5, §8.1, §9.2 | `catalogo/FilaCarta.jsx` | Pendiente |
| RF-21 | M | — | §5.5, §5.7, §6.2 | `catalogo/LaCarta.jsx`, `catalogo/GrupoCarta.jsx`, `catalogo/FilaCarta.jsx` | Pendiente |
| RF-22 | W | RF-05 (reemplazado) | §8.1, §9.2 | — (no se construye) | No aplica |
| RF-23 | W | RF-05 (reemplazado) | §8.1, §8.2, §9.2 | — (no se construye) | No aplica |
| RF-24 | M | RF-02, RF-05 | §8.2, §8.3 | `layout/Header.jsx`, `secciones/Hero.jsx`, `secciones/BandaLlamada.jsx`, `secciones/CanalWhatsApp.jsx`, `utils/whatsapp.js` | Pendiente |
| RF-25 | M | RF-05 | §8.1 | `utils/whatsapp.js` | Pendiente |
| RF-26 | M | RF-06 | §6.3 | `paginas/Nosotros.jsx`, `secciones/HistoriaNegocio.jsx`, `ui/FotoArco.jsx`, `ui/Polaroid.jsx` | Pendiente |
| RF-27 | M | RF-07 | §6.4 | `secciones/CanalWhatsApp.jsx`, `ui/IconoWhatsApp.jsx`, `utils/formato.js` | Pendiente |
| RF-28 | M | RF-07 | §6.4, §9.2 | `secciones/DatosNegocio.jsx`, `secciones/PedidoEnTresPasos.jsx`, `ui/TarjetaDato.jsx`, `hooks/useHorario.js`, `utils/horario.js` | Pendiente |
| RF-29 | W | RF-07 | §9.2 | — (no se construye) | No aplica |
| RF-30 | C | RF-02 | — (ausente) | `utils/horario.js`, `hooks/useHorario.js` | Pendiente |
| RF-31 | M | §2 obj. 4 | §5.4, §9.2 | `data/*.json`, `utils/catalogo.js` | Parcial (JSON existentes) |
| RF-32 | W | RF-08 | §8.3 | — (no se construye) | No aplica |
| RF-33 | M | — | §6.4, §8.1, §8.2 | `secciones/FormularioContacto.jsx`, `utils/whatsapp.js` | Pendiente |

### 7.2 Cobertura del PRD

| PRD | Resultado en este SRS |
|---|---|
| RF-01 Header | RF-03 a RF-07 (contador de ítems retirado) |
| RF-02 Hero | RF-11, RF-12, RF-24; indicador abierto/cerrado degradado a RF-30 |
| RF-03 Destacados | Reemplazado por RF-13 (RF-14 retirado) |
| RF-04 Vitrina | RF-16, RF-18, RF-20, RF-21; buscador, estado vacío, modal, rejilla de tarjetas (RF-17) y pill superpuesta (RF-19) retirados |
| RF-05 Panel de pedido | **Retirado**; sustituido por RF-24, RF-25 y RF-33 (RF-22, RF-23 retirados) |
| RF-06 Nuestra historia | RF-26 |
| RF-07 Contacto | RF-27, RF-28, RF-33; mapa (RF-29) retirado |
| RF-08 Botón flotante | RF-32 (Won't) |
| RF-09 Footer | RF-10 |
| §8 No funcionales | RNF-01 a RNF-47 |

### 7.3 Trazabilidad de requisitos no funcionales

| RNF | Origen | Artefacto verificador |
|---|---|---|
| RNF-01 a 07 | PRD §8; `02-oportunidad` §6; Core Web Vitals | Lighthouse, `vite build`, revisión de imágenes |
| RNF-08 a 12 | `02-oportunidad` §5; `06-diseno` §5.5, §11 | Prueba con usuarios, DevTools |
| RNF-13 a 24 | PRD §8; SRS v1 RNF-01 a 07; `06-diseno` §2.3; `06d` §7 | axe, Lighthouse, prueba manual con teclado y lector de pantalla |
| RNF-25 a 31 | Departamento de Seguridad (transversal); `01` §7 | Revisión de configuración de hosting, `npm audit` |
| RNF-32 a 36 | PRD §8; SRS v1 RNF-08 y 09; `07-estructura-src` §6.3 | Previsualización real en WhatsApp, revisión de `index.html` |
| RNF-37 a 40 | `01` §7 | Pruebas manuales en dispositivos |
| RNF-41 a 47 | `01` §4.4; SRS v1 RNF-12, 13, 15, 18; `07-sdd.md` §9 | `eslint`, `vitest`, revisión |

### 7.4 Estado de la implementación (medido sobre `src/` y la raíz el 2026-10-14)

| Elemento | Estado | Observación |
|---|---|---|
| Proyecto Vite + React 18 + ESLint | Hecho | `package.json`, `eslint.config.js`, `vite.config.js` |
| `lucide-react` | Hecho | Única dependencia extra |
| `react-router-dom` | Pendiente | Depende de F-01 |
| `vitest` | **Pendiente** | No está en `package.json` ni hay script `test` ni archivos de prueba (afecta RNF-44) |
| `src/data/helados.json`, `negocio.json` | Hecho | Requieren los ajustes de §6.2 (`etq`, `colorFondo`, destacados, textos) |
| `src/config.js` | Parcial | `CLAVE_PEDIDO` obsoleta |
| `src/styles/variables.css` | **Obsoleto** | Tokens de «Vitrina de Menta»; hay que reemplazarlos por los de §5.1.2 |
| `src/styles/global.css` | Hecho | Reset, foco visible, `prefers-reduced-motion`, `.solo-lectores`, `.saltar-al-contenido` |
| `index.html` | **Obsoleto** | Título «Helados Romi», `theme-color #E8F0E9`, fuentes Gabarito y Hanken Grotesque, `og-imagen.svg` (WhatsApp no lo previsualiza) |
| `src/App.jsx` | Obsoleto | Panel de verificación de Fase 1; se reemplaza por rutas |
| `src/components/layout/Header.jsx` | Parcial | Solo nombre y eslogan; usa `h1` provisional |
| `src/components/layout/Footer.jsx` | Parcial | Nombre y año dinámico |
| `src/components/{ui,catalogo,secciones,pedido}/`, `src/context/`, `src/hooks/`, `src/utils/` | Vacíos (`.gitkeep`) | `pedido/` y `context/` deben desaparecer |
| `public/img/helados/*.svg` | Hecho (marcador) | Se retiran al llegar las fotos |
| `public/img/marca/logo-badge-hd.png` | Hecho | Logo del header |
| `public/img/historia/tia.svg`, `public/favicon.svg`, `public/og-imagen.svg` | Obsoleto | Ver limpieza en `07-estructura-src` §6.3 |

---

## Anexo A. Análisis de documentos y puntos abiertos

### A.1 Contradicciones detectadas y cómo se resolvieron

| # | Contradicción | Documentos | Resolución en este SRS |
|---|---|---|---|
| 1 | **Nombre del producto**: «Heladería virtual de la tía», «Helados Romi» (SRS v1, `index.html`, `package.json`, nombre del repositorio) y «La Receta del Abuelo» (`06-diseno`, `negocio.json`) | 01, 03, 04 v1, `index.html`, 06-diseno | Se usa **La Receta del Abuelo**, que es el nombre real en `negocio.json` y la Versión final. `index.html` y `package.json` quedan marcados como desactualizados (RNF-32, §7.4) |
| 2 | **Dirección visual**: «Vitrina de Menta» (01, 05, `variables.css`, `index.html`), «Sello de Colmado» (03 PRD), «Calco de Valentino» (06), «Azul Aviador» (06c), «Crema y Marrón» y rosa/burdeos (06-diseno) | 01, 03, 05, 06 a 06-diseno | Rige **06-diseno** (crema, vino y rosa). Las demás se descartan; sus tokens se retiran (§5.1.2) |
| 3 | **Tipografías**: Gabarito + Hanken Grotesque (01, 05, `index.html`) frente a Young Serif + Figtree + Instrument Serif Italic (06-diseno) | 01, 05, 06-diseno | Rige 06-diseno. Las tres confirmadas desde el CSS real (P-20 cerrada) |
| 4 | **Fotografía**: 01 §4.2 exige placeholders SVG como «requisito explícito, no supuesto temporal»; 06-diseno exige foto real en todo | 01 vs 06-diseno | Rige 06-diseno (decisión posterior y vigente). Los SVG quedan como marcador y el fallback de RF-18 cubre la falta. Bloqueante DEP-01 |
| 5 | **Flujo de pedido**: carrito con modal, panel, cantidades, total y `localStorage` (PRD RF-04/05, SRS v1, SDD §2, diagramas 03/04/05/06/07, roadmap fases 3 y 6) frente a pedido directo de un sabor (06-diseno §8, decisión del usuario del 2026-10-14) | 03, 04 v1, 05, 07-sdd, diagramas vs 06-diseno | Rige 06-diseno. RF-04.7 y RF-05.x retirados (§3.12). Se declaran obsoletos: SDD §2, §3 (`usePedido`, `useLocalStorage`) y §5; `diagramas/03`, `04` (entidad Pedido), `05`, `07` y la parte `localStorage` de `06`; fases 3 y 6 del roadmap |
| 6 | **Navegación**: página única con anclas (01 §2, PRD §1, SRS v1 RF-01.1) frente a cuatro vistas con breadcrumb (06-diseno §5.3 y §6) | 01, 03, 04 v1 vs 06-diseno, 07-estructura-src | Rigen 06-diseno y 07-estructura-src: cuatro vistas con enrutado (RF-01). Implica una dependencia nueva, pendiente de aprobación (F-01) |
| 7 | **Dependencias**: RNF-12 de v1 y `01` §4.4 permiten solo `lucide-react` extra; `07-estructura-src` recomienda `react-router-dom` | 01, 04 v1 vs 07-estructura-src | RES-03 la permite **condicionada a F-01**. No se asume aprobada |
| 8 | **Indicador abierto/cerrado**: obligatorio en PRD RF-02, en `02-oportunidad` §6 y en el SRS v1; ausente en el Hero de 06-diseno, cuya barra dice «Solo por encargo», y 06c aclara que no hay local ni horarios verificados | 02, 03, 04 v1 vs 06-diseno, 06c | RF-30 baja a Could y no se muestra hasta decidir (PC-06). La utilidad de horario se conserva para Contacto (RF-28) |
| 9 | **Destacados**: PRD RF-03 pide carrusel con scroll-snap alimentado por `destacado: true` (coco, chinola, mango, morir-sonando); 06-diseno muestra un acordeón con Chinola, Fresa del campo, Coco criollo, Dulce de leche y Morir soñando | 03, 04 v1 vs 06-diseno, `helados.json` | RF-13 sigue 06-diseno. Sobra mango y faltan fresa y dulce de leche en el JSON. Se registra como ajuste de datos (PC-11) |
| 10 | **Buscador de texto** (RF-04.3, RF-04.4 de v1) no aparece en la Versión final | 04 v1 vs 06-diseno | Retirado (§3.12); se consulta en PC-07 por si el usuario lo quiere |
| 11 | **Botón flotante** (PRD RF-08, SRS v1 Módulo 08) vs 06-diseno §8.3 que no lo observó y lo desaconseja | 03, 04 v1 vs 06-diseno | RF-32 como Won't (P-16) |
| 12 | **Presentaciones y precio**: `helados.json` define tres presentaciones; 06-diseno muestra un precio único «por vasito de 8 oz». Los precios del canvas (`RD$90`, `RD$95`) coinciden con «Vaso pequeño» del JSON | 06-diseno vs `helados.json` | Dato pendiente de decisión (P-15). RF-17 y RF-23 tienen comportamiento provisional |
| 13 | **Zapote agotado** (`disponible: false`) frente a chip «Todos · 10» y ningún estado agotado visible en el canvas | 06-diseno vs `helados.json` | RF-20 define el estado agotado; P-17 queda abierto |
| 14 | **«Toca un sabor para verlo de cerca»** (subtítulo de La carta) contradice «no hay modal de detalle» | 06-diseno §5.5 vs §6.2 | Provisional: sin detalle; texto marcado Por confirmar (P-04b) |
| 15 | **Datos de ejemplo del SRS v1** (Helados Romi, Los Alcarrizos, horario 14:00-20:00, WhatsApp 18091234567, Instagram `helados.romi`, presentaciones Mini/Regular/Pinta, días en minúscula sin tilde) frente a los datos vigentes de `negocio.json` y `helados.json` | 04 v1 vs `src/data/` | Rigen los JSON existentes y los datos invariables de 06c §1.0. Los ejemplos de v1 se descartan |
| 16 | **Horario**: 06c indica que no hay «horarios verificados», pero `negocio.json` trae un horario concreto | 06c vs `negocio.json` | Se documenta el del JSON como provisional (PC-04) |
| 17 | **Umbral de scroll del header**: SRS v1 §10.3 lo dejaba pendiente; `config.js` declara que Diseño decidió 80 px, pero 06-diseno no describe un header compacto | 04 v1, `config.js`, 06-diseno | Se conserva `80` px y RF-07 baja a Could (PC-02) |
| 18 | **Estructura de carpetas**: SDD propone `components/dominio/`, `context/`, `test/`; `07-estructura-src` propone `layout/`, `secciones/`, `catalogo/`, `ui/`, `paginas/` y elimina `context/` y `pedido/` | 07-sdd vs 07-estructura-src | Rige `07-estructura-src` (§7.1). El SDD debe actualizarse |
| 19 | **Pruebas**: PRD y RNF-13/14 de v1 exigen Vitrest y pruebas del reducer; `package.json` no incluye `vitest` y el reducer ya no existe | 03, 04 v1 vs `package.json`, 06-diseno | RNF-44 mantiene Vitest para `utils/` y elimina el reducer. Instalación pendiente (§7.4) |
| 20 | **Imagen para compartir**: `index.html` usa `og-imagen.svg`, que WhatsApp no previsualiza; 07-estructura-src exige JPG de 1200 × 630 | `index.html` vs 07-estructura-src | RNF-33 exige JPG/PNG real |
| 21 | **Foto de «Nosotros»**: `negocio.json.historia.foto` apunta al logo; 06-diseno usa un círculo con el Abuelo | `negocio.json` vs 06-diseno | Pendiente (P-06) |
| 22 | **Formato de Instagram**: v1 admitía «usuario o URL»; el JSON guarda `@larecetadelabuelo.rd` | 04 v1 vs `negocio.json` | Se normaliza: `@usuario`, y la URL se forma en código (CA-28.4) |
| 23 | **Rol «la tía»**: los documentos 01 a 04 llaman «la tía» a la dueña y administradora; la marca vigente se apoya en el Abuelo Chío y la familia | 01 a 04 vs 06-diseno | El rol se llama «Administrador de contenido»; quién lo ocupa queda por confirmar (PC-01) |
| 24 | **Estado de aprobación**: el PRD sigue «pendiente de aprobación» y fue redactado antes de la Versión final, pero `07-estructura-src` lo toma como contrato | 03 vs 07-estructura-src | Este SRS toma como autoridad las decisiones del usuario del 2026-10-14 y recomienda actualizar y aprobar el PRD |
| 25 | **Roadmap**: Fase 1 menciona Gabarito y Hanken Grotesque, y las fases 3 y 6 completas quedan sin objeto | 05 vs 06-diseno | Se recomienda a Planificación reescribir `05-roadmap.md` (no se modificó) |

### A.2 Documentos que deben actualizarse a partir de este SRS

| Documento | Qué cambiar |
|---|---|
| `03-prd.md` | Retirar RF-04 (modal, buscador), RF-05, RF-08 y el contador de RF-01; actualizar nombre y dirección visual |
| `05-roadmap.md` | Eliminar fases 3 y 6; cambiar tipografías en la fase 1; añadir enrutado, fallback de fotos y limpieza de imágenes |
| `07-sdd.md` | Eliminar §2, `usePedido`, `useLocalStorage` y §5; añadir contratos de `catalogo.js`, `whatsapp.js` (`construirMensajeSabor`) y los hooks nuevos |
| `diagramas/03`, `04`, `05`, `06`, `07` | Rehacer sin PedidoContext, entidad Pedido, modal ni `localStorage` (ver Anexo C) |

### A.3 Lista consolidada de puntos «Por confirmar»

**Resueltas el 2026-10-15** (las 5 bloqueantes, y F-01 abajo) — se mantienen en esta lista como
registro, con su decisión final en vez de «Bloqueante»:

| ID | Pregunta | Requisitos afectados | Decisión |
|---|---|---|---|
| P-18 | ¿Se consiguen las 7 fotos faltantes o se aprueba el fallback como solución de producción? | RF-18 | El usuario las consigue. Fallback de §5.6 solo como placeholder temporal, no de producción |
| P-15 | ¿Precio único (vasito 8 oz) o tres presentaciones? Afecta tarjeta, «La carta» y mensaje | RF-17, 21, 23 | Precio único |
| P-04 | ¿Tarjetas y «La carta» duplican contenido o se complementan? | RF-21 | Se complementan; ambas se quedan |
| P-04b | ¿Se construye la vista ampliada o se cambia el subtítulo? | RF-21 | Se cambia el subtítulo; no se construye detalle |
| P-09 | Itálica de los titulares: oblicua sintética, Fraunces Italic o solo color | RF-09, 11 | **Instrument Serif Italic** (corregido el 2026-12-15 contra el CSS real; el canvas nunca cargó Fraunces) |

**Resueltas el 2026-12-15** (decisión directa del cliente sobre `06-diseno.md` v3.0.0, §8.2 y §9.2 — "el canvas manda"):

| ID | Pregunta | Requisitos afectados | Decisión |
|---|---|---|---|
| P-23 | ¿El formulario de Contacto abre `wa.me` con el mensaje compuesto o va a un servicio de formularios externo? | RF-33 | Abre `wa.me` con el mensaje compuesto a partir de los 5 campos del formulario; sin backend ni servicio externo |

Además, el cliente decidió que **el canvas manda**: los nueve requisitos que `06-diseno` §9.2 marcaba sin objeto (festón/toldo de RF-08, CA-09.4 de RF-09, RF-13 a RF-15, RF-17, RF-19, RF-22 a RF-25 y RF-28) quedan reescritos o retirados en este SRS según corresponda, **sin volver a agregar la rejilla de tarjetas de sabor ni el acordeón**. Ver el changelog (§0.1, versión 2.2.0) para el detalle completo.

*(Nota: la tabla de `06-diseno` §9.2 etiqueta como «RF-07» la geometría del festón de 24 px/16 px; en este SRS ese requisito es **RF-08** — RF-07 es el header compacto al hacer scroll, que no cambia. Las medidas correctas, 22 px/44 px, ya estaban bien en este documento antes de esta revisión; lo que faltaba era el toldo, ya agregado en RF-08.)*

**Siguen abiertas:**

| ID | Pregunta | Requisitos afectados | Bloqueante |
|---|---|---|---|
| P-01 | ¿«¿Cuál es el tuyo?» se despliega por scroll, hover o clic? | RF-13 | ~~No~~ **Cerrada** — hover y clic, con autoplay de 4,5 s (`06-diseno` §10.1) |
| P-02 | Texto exacto del segundo CTA del Hero y párrafo de apoyo | RF-11 | ~~No~~ **Cerrada** — literales en `06-diseno` §6.1.1 |
| P-03 | ¿La banda de sabor destacado repite a propósito un sabor del acordeón? | RF-14 | ~~No~~ **Cerrada por eliminación** — la banda no existe (RF-14 retirado) |
| P-05 | Foto del círculo final de Inicio | RF-15 | ~~No~~ **Cerrada por eliminación** — el círculo no existe (RF-15 retirado) |
| P-06 | Foto del círculo de Nosotros | RF-26 | ~~No~~ **Cerrada** — es arco + polaroid, no círculo (`06-diseno` §6.3) |
| P-07 | ¿Nosotros usa `historia.texto` tal cual? | RF-26 | ~~No~~ **Cerrada** — usa los tres párrafos literales de `06-diseno` §6.3 |
| P-08 | Qué más lleva Contacto debajo de la tarjeta de WhatsApp | RF-28 | ~~No~~ **Cerrada** — 4 vías + formulario (RF-33) + 3 pasos, sin mapa |
| P-10 | Marcado del ítem activo del nav | RF-06 | ~~No~~ **Cerrada** — `aria-current="page"` + color fresa + subrayado desplegado |
| P-11 | Comportamiento del nav en móvil | RF-05 | ~~No~~ **Cerrada** — tira con scroll horizontal, sin hamburguesa |
| P-12 | Existencia y contenido del footer | RF-10 | ~~No~~ **Cerrada** — sí hay pie, 3 columnas (`06-diseno` §5.12) |
| P-13 | Archivos de foto del Hero (originales o versiones `-limpia`) | RF-12 | No |
| P-14 | Estado agotado en la fila y texto de la acción | RF-20 | ~~No~~ **Cerrada** — fila tachada y gris + «Avísame cuando vuelva» |
| P-16 | ¿Se mantiene el botón flotante de WhatsApp? | RF-32 | ~~No~~ **Cerrada** — no hay botón flotante |
| P-17 | ¿Zapote sigue agotado? El chip cuenta 10 | RF-16, 20 | ~~No~~ **Cerrada** — sí sigue agotado; el chip cuenta el catálogo, no la disponibilidad |
| P-18 | Las 7 fotos de sabor que faltan | RF-18 | No |
| P-22 | Medir escala tipográfica y radio del arco | §5.1.2 | ~~No~~ **Cerrada** (`06-diseno` §3.4 y §4.3) |

**Decisión de arquitectura (de `07-estructura-src` §2.1) — resuelta el 2026-10-15**

| ID | Pregunta | Requisitos afectados | Decisión |
|---|---|---|---|
| F-01 | ¿Se autoriza `react-router-dom` como dependencia? | RF-01, RF-02, RES-03 | **Sí, autorizado** |

**Nuevos puntos detectados al consolidar este SRS**

| ID | Pregunta | Requisitos afectados |
|---|---|---|
| PC-01 | ¿Quién es el administrador de contenido hoy (la tía, el desarrollador, otra persona)? | §2.3, RNF-41 |
| PC-02 | ¿Se construye el header compacto (RF-07)? La Versión final no lo describe | RF-07 |
| ~~PC-03~~ | ~~Forma del dato «la más pedida»~~ **Cerrada** — campo `etq` (string), no `masPedida` | RF-19 (retirado), RF-21 |
| PC-04 | ¿El horario de `negocio.json` es real? El negocio es por encargo | RF-28 |
| ~~PC-05~~ | ~~¿Se usa mapa embebido o se deja en `null`?~~ **Cerrada** — no hay mapa | RF-29 (retirado) |
| PC-06 | ¿Se muestra «Abierto ahora / Cerrado ahora» y dónde? | RF-30 |
| PC-07 | ¿Se quiere un buscador de texto además del filtro? (retirado en esta versión) | §3.12 |
| PC-08 | Hosting definitivo (Netlify o Vercel), dominio y URL absoluta del sitio para `og:url` | RNF-33, RNF-35 |
| PC-09 | ¿Se autoalojan las fuentes en lugar de Google Fonts? | RNF-07, §5.2 |
| PC-10 | Confirmación de precios, descripciones y disponibilidad con el negocio; adoptar las descripciones reescritas del canvas (`06-diseno` §9.2 punto 5) | §6.2 |
| PC-11 | Reajuste del campo `destacado`: sobra mango; faltan fresa y dulce de leche (`06-diseno` §9.2 punto 1) | RF-13 |
| PC-12 | Texto de la vista 404 | RF-02 |
| PC-13 | Si el sitio requiere aviso legal o política de privacidad (departamento Legal) | RNF-26 |
| PC-14 | Texto de «Avísame cuando vuelva»: ¿qué acción dispara? | RF-20 |
| ~~PC-15~~ | ~~Formato de la lista de tres presentaciones en el mensaje~~ **Sin objeto** — ya no hay mensaje por sabor (RF-23 retirado) | RF-23 (retirado) |
| PC-16 | ¿Se tokenizan los 6 colores literales de `06-diseno` §2.4, o se dejan sueltos? (decisión técnica, recomendación: tokenizar) | RNF-47 |
| PC-17 | ¿Se corrige el contraste del borde de campos/chips y del `::placeholder` (`06-diseno` §11.2), que hoy no pasa 1.4.11? (recomendación: sí) | RNF-13 |

---

## Anexo B. Aprobación

**Estado actual: PENDIENTE DE APROBACIÓN EXPLÍCITA DEL USUARIO.**

Para aprobar este SRS el usuario debe confirmar, como mínimo:
1. Que la sustitución del carrito por pedido directo (§3.12) es definitiva.
2. Los umbrales marcados como «objetivo propuesto» de §4.
3. Que acepta avanzar con los valores provisionales mientras se resuelven las preguntas no bloqueantes de §A.3.

Los cinco puntos bloqueantes (P-18, P-15, P-04, P-04b, P-09) y la decisión de arquitectura
**F-01** ya se cerraron el 2026-10-15 (ver §A.3). Queda pendiente solo el trabajo de ejecutarlos
(conseguir las fotos, instalar la dependencia, ajustar `helados.json`), no la decisión.

Tras la aprobación se actualiza `docs/05-roadmap.md`, `docs/07-sdd.md` y los diagramas, y el
proyecto puede pasar al departamento de Diseño. El PDF se genera en Claude.ai.

---

## Anexo C. Diagramas

### C.1 Contexto del sistema
Ver §2.1.

### C.2 Mapa del sitio y navegación

```mermaid
graph TD
    Marco["Marco comun<br/>Barra de anuncio, Header, Toldo, Feston, Footer"]
    Inicio["Inicio  /"]
    Menu["Menu  /menu"]
    Nosotros["Nosotros  /nosotros"]
    Contacto["Contacto  /contacto"]
    NoEnc["No encontrada  cualquier otra ruta"]
    WA["WhatsApp  wa.me"]
    IG["Instagram"]

    Marco --> Inicio
    Marco --> Menu
    Marco --> Nosotros
    Marco --> Contacto
    Marco --> NoEnc
    Inicio -->|"Ver el menu / Ver los 10 sabores"| Menu
    Inicio -->|"Pedir por WhatsApp"| WA
    Marco -->|"Boton Pedir del header"| WA
    Menu -->|"Pedir una fila de La carta"| Contacto
    Contacto -->|"Tarjeta de WhatsApp"| WA
    Contacto -->|"Enviar por WhatsApp, formulario"| WA
    Contacto -->|"Enlace de Instagram"| IG
    NoEnc -->|"Volver"| Inicio
```

### C.3 Flujo principal del cliente
Ver §3.9.

### C.4 Secuencia del pedido por el formulario de Contacto
Ver §3.11.

### C.5 Modelo de datos
Ver §6.1.

### C.6 Componentes (arquitectura vigente)

```mermaid
graph TD
    subgraph paginas["paginas  solo composicion"]
        PInicio["Inicio"]
        PMenu["Menu"]
        PNosotros["Nosotros"]
        PContacto["Contacto"]
        PNoEnc["NoEncontrada"]
    end

    subgraph layout["components/layout"]
        Layout["Layout"]
        Barra["BarraAnuncio"]
        Header["Header y NavPrincipal"]
        Banda["BandaEncabezado"]
        Footer["Footer"]
    end

    subgraph secciones["components/secciones"]
        Hero["Hero"]
        Cual["CualEsElTuyo (selector de favoritos)"]
        Historia["HistoriaNegocio"]
        CanalWA["CanalWhatsApp"]
        Datos["DatosNegocio y PedidoEnTresPasos"]
        Form["FormularioContacto"]
    end

    subgraph catalogo["components/catalogo"]
        Filtro["FiltroCategorias"]
        Carta["LaCarta, GrupoCarta, FilaCarta"]
    end

    subgraph ui["components/ui  sin dominio"]
        Boton["Boton"]
        Chip["Chip"]
        Feston["Feston y Toldo"]
        Ruta["Ruta"]
        Titular["Titular"]
        Fotos["FotoArco, FotoCircular, Polaroid"]
        TarjetaDato["TarjetaDato"]
        IconoWA["IconoWhatsApp"]
    end

    subgraph logica["hooks y utils"]
        Hooks["useFiltroCategoria, useSelectorFavorito, useHorario, useHeaderCompacto"]
        Utils["whatsapp.js, catalogo.js, formato.js, horario.js"]
    end

    subgraph data["data"]
        Helados["helados.json"]
        Negocio["negocio.json"]
    end

    PInicio --> Layout
    PMenu --> Layout
    PNosotros --> Layout
    PContacto --> Layout
    PNoEnc --> Layout
    Layout --> Barra
    Layout --> Header
    Layout --> Footer
    PInicio --> Hero
    PInicio --> Cual
    PMenu --> Banda
    PMenu --> Filtro
    PMenu --> Carta
    PNosotros --> Historia
    PContacto --> CanalWA
    PContacto --> Datos
    PContacto --> Form
    Carta --> Boton
    Filtro --> Chip
    Banda --> Ruta
    Banda --> Titular
    Hero --> Fotos
    Layout --> Feston
    Filtro --> Hooks
    Cual --> Hooks
    Datos --> Hooks
    Form --> Utils
    Hooks --> Utils
    Carta --> Utils
    Utils --> Helados
    Utils --> Negocio
```

### C.7 Despliegue

```mermaid
graph TD
    Dev["Repositorio del proyecto<br/>codigo fuente y JSON de datos"]
    Build["Construccion<br/>vite build"]
    Dist["Carpeta dist<br/>HTML, CSS, JS, imagenes WebP"]
    CDN["Hosting estatico con CDN<br/>Netlify o Vercel, por confirmar"]
    Fuentes["Google Fonts"]

    subgraph Dispositivo["Dispositivo del cliente"]
        Navegador["Navegador movil o de escritorio"]
        WAApp["WhatsApp o WhatsApp Web<br/>abierto por el enlace wa.me"]
    end

    Dev -->|"npm run build"| Build
    Build --> Dist
    Dist -->|"Despliegue"| CDN
    CDN -->|"HTTPS con reescritura de rutas SPA"| Navegador
    Fuentes -->|"CSS de tipografias"| Navegador
    Navegador -->|"Abre el enlace generado"| WAApp
```

*Diferencia con el diagrama anterior: ya no hay `localStorage` en el dispositivo del cliente.*
