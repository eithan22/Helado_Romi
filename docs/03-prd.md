# 03 — PRD (Product Requirements Document)

**Producto:** La Receta del Abuelo — Helados artesanales, Santo Domingo
**Documento:** `docs/03-prd.md`
**Versión:** 2.0.0
**Fecha:** 2026-10-15
**Estado:** PENDIENTE DE APROBACIÓN EXPLÍCITA DEL USUARIO
**Depende de:** `01-descubrimiento.md`, `02-oportunidad.md`
**Actualizado a partir de:** `06-diseno.md` (diseño vigente) y `04-srs.md` v2.0.0

---

## 0. Control del documento

### 0.1 Historial de versiones

| Versión | Fecha | Autor | Cambios |
|---|---|---|---|
| 1.0.0 | 2026-10-02 | Planificación (`analisis-negocio`) | Versión base. Describía un sitio de **una sola página** con navegación por anclas, un **carrito** (modal de detalle, panel de pedido con cantidades, subtotales, total y persistencia en `localStorage`), un botón flotante de WhatsApp y la dirección visual "Sello de Colmado". Conservada en el historial de control de versiones de git; no se generó un archivo de respaldo aparte. |
| 2.0.0 | 2026-10-15 | Planificación (`analisis-negocio`) | Reescritura para alinear el PRD con la **Versión final** del diseño (`06-diseno.md`) y con `04-srs.md` v2.0.0, cuyo §0.2 marcó los antiguos RF-04, RF-05 y RF-08 de este documento como superados. Sustituye la navegación de una sola página por **cuatro vistas con rutas reales** (`/`, `/menu`, `/nosotros`, `/contacto`) y breadcrumb en las vistas interiores; sustituye el carrito/panel de pedido por **pedido directo de un sabor a la vez** vía WhatsApp; retira el botón flotante de WhatsApp. Ver §0.2 para el resumen y §6 para el detalle módulo por módulo. |

### 0.2 Qué cambia de fondo en esta versión

| Cambio | Antes (v1.0.0) | Ahora (v2.0.0) |
|---|---|---|
| Navegación | Una sola página con anclas a las secciones | Cuatro vistas con URL propia (`react-router-dom`): Inicio, Menú, Nosotros, Contacto, con breadcrumb en las vistas interiores |
| Pedido | Carrito: modal de detalle con presentación y cantidad, panel de pedido, subtotales, total, botón "Vaciar pedido", persistencia en `localStorage` | Pedido directo: cada sabor tiene un botón "Pedir este sabor" que abre WhatsApp con un mensaje pre-armado (sabor, presentación/precio, cantidad por defecto). No hay carrito ni dato de pedido guardado en el sitio |
| Botón flotante de WhatsApp | Requerido (antiguo RF-08) | Retirado; el botón "Pedir" del header, siempre visible, cubre el acceso persistente |

El razonamiento completo de estas dos decisiones está en `06-diseno.md` §8 y en `04-srs.md` §3.12 y Anexo A (ítems 5, 6 y 11). Este PRD no repite ese nivel de detalle técnico: lo trata como objetivo de producto ya decidido.

### 0.3 Nota sobre `01-descubrimiento.md` y `02-oportunidad.md`

Esos dos documentos son anteriores a la Versión final y todavía describen el sitio como "una sola página", con un carrito y persistencia de pedido en `localStorage`, y usan el nombre de proyecto "Heladería virtual de la tía" en vez de "La Receta del Abuelo". No se editaron como parte de este cambio (no estaba en el alcance de esta tarea); quedan señalados aquí para que el usuario decida si también se actualizan.

---

## 1. Visión del producto

Sitio web de **varias vistas con rutas reales** (Inicio, Menú, Nosotros, Contacto), mobile-first,
sin backend, que presenta el catálogo de helados de La Receta del Abuelo y permite **pedir un
sabor directamente por WhatsApp** con un mensaje pre-armado — sin carrito, sin panel de pedido y
sin selección de cantidad dentro del sitio. Construido con React 18 + Vite siguiendo la dirección
visual vigente documentada en `06-diseno.md` (paleta crema, vino y rosa).

## 2. Objetivos del producto

1. Mostrar el catálogo completo de forma atractiva y que genere antojo.
2. Permitir pedir un sabor por WhatsApp sin ambigüedad, en menos de 1 minuto, desde cualquier
   tarjeta del catálogo.
3. Comunicar horario, zona de entrega y contacto sin fricción.
4. Ser completamente editable por contenido (precios, sabores, horario) sin tocar código.
5. Servir como pieza de portafolio: código limpio, accesible, testeado.

## 3. Usuarios y personas

- **Cliente final** (prioridad principal): entra desde celular vía enlace compartido,
  navega entre las cuatro vistas, decide un sabor y lo pide por WhatsApp.
- **La tía** (administradora de contenido): no programa; actualiza `helados.json` y
  `negocio.json` con ayuda puntual del estudiante. *(El rol exacto — quién lo ocupa hoy —
  sigue abierto; ver `04-srs.md` PC-01.)*
- **Evaluador/reclutador**: revisa código y sitio como evidencia de portafolio.

## 4. Alcance

### 4.1 Dentro de alcance

Los módulos funcionales descritos en la sección 6; cuatro vistas con enrutado del lado del
cliente (`react-router-dom`) y breadcrumb en las vistas interiores; modelo de datos basado en
JSON local; pedido directo de un sabor mediante enlace `wa.me`; accesibilidad AA; SEO básico
con Open Graph; testing de utilidades con Vitest.

### 4.2 Fuera de alcance (ver `01-descubrimiento.md` §5 para el detalle completo)

Pagos en línea, panel de administración, cuentas de usuario, backend/API propia, base de
datos, fotografía real de producto garantizada para todo el catálogo, internacionalización.
**Carrito de compras, selector de cantidad dentro del sitio, total acumulado del pedido y
persistencia de pedido en `localStorage`.** Navegación de una sola página con anclas (reemplazada
por rutas reales, ver §1).

## 5. Modelo de datos (resumen — detalle formal en `04-srs.md`)

### `src/data/helados.json`
Arreglo de objetos helado: `id`, `nombre`, `descripcion`, `categoria`
(`"frutales"|"cremosos"|"especiales"`), `presentaciones` (arreglo de
`{nombre, precio}`), `imagen` (ruta real o placeholder según disponibilidad de fotografía),
`disponible` (boolean), `destacado` (boolean), `etiquetas` (opcional).

Catálogo vigente: 10 sabores (coco, chinola, mango, morir soñando, dulce de leche, chocolate,
fresa, zapote, habichuela con dulce, lechosa con lima), ya cargados en `src/data/helados.json`.
Precios, descripciones y disponibilidad se confirman con el negocio antes del lanzamiento.

### `src/data/negocio.json`
`nombre`, `eslogan`, `whatsapp` (dígitos con código país), `instagram`, `horario`
(arreglo por día, `{dia, abre, cierra}`, con `abre`/`cierra` en `null` si cierra ese
día), `ubicacion`, `zonaEntrega`, `mapaEmbedUrl` (opcional), `historia`
(`{titulo, texto, foto}`).

## 6. Requisitos funcionales por módulo

### RF-01 — Marco de navegación (Header, rutas y vistas)
- El sitio tiene cuatro vistas con URL propia y navegables como rutas reales: Inicio (`/`),
  Menú (`/menu`), Nosotros (`/nosotros`) y Contacto (`/contacto`), más una vista de página no
  encontrada para cualquier otra ruta.
- El header muestra el logo, el nombre de la marca, los cuatro enlaces de navegación y un botón
  "Pedir" siempre visible que abre WhatsApp.
- Las vistas interiores (Menú, Nosotros, Contacto) muestran un breadcrumb ("Inicio / [Vista]")
  bajo el header.
- (Opcional, prioridad baja) el header se compacta visualmente al hacer scroll, sin perder
  accesos.

**Criterios de aceptación**
- Cada una de las cuatro vistas tiene su propia URL, se puede compartir por WhatsApp y al abrirla
  directamente muestra esa vista sin pasar por Inicio.
- Navegar entre vistas no recarga la página completa; el botón "atrás" del navegador funciona.
- Toda ruta no definida muestra la vista de página no encontrada con un enlace de regreso a Inicio.
- La navegación y el breadcrumb funcionan con teclado y lector de pantalla.
- El botón "Pedir" nunca desaparece ni se colapsa, en ningún tamaño de pantalla.

### RF-02 — Hero (vista Inicio)
- Mensaje principal de marca con dos llamados a la acción: uno sólido hacia el Menú ("Ver el
  menú") y uno de WhatsApp ("Pedir por WhatsApp", mensaje genérico).
- Foto de producto y fotografía del Abuelo como elementos de identidad de marca.

**Criterios de aceptación**
- "Ver el menú" lleva a `/menu`; "Pedir por WhatsApp" abre WhatsApp con el mensaje genérico de
  RF-05.
- Ambos llamados a la acción son accesibles por teclado y tienen un área de toque adecuada.

**Nota sobre el indicador "Abierto ahora / Cerrado ahora":** la versión 1.0.0 de este PRD lo
pedía como obligatorio en el Hero. La Versión final del diseño no lo muestra (la barra superior
ya comunica "Solo por encargo") y el negocio no opera con horario de local al público. Se
conserva como posibilidad de baja prioridad, no como requisito de esta versión (ver `04-srs.md`
RF-30).

### RF-03 — Favoritos de la casa (vista Inicio)
- Sección que invita a descubrir sabores destacados sin salir de Inicio: al elegir un sabor de
  una lista corta, se muestra su precio y descripción.
- Enlace para ver el catálogo completo en el Menú.

**Criterios de aceptación**
- La interacción funciona por toque/clic y por teclado.
- El enlace de "ver todos" lleva a `/menu`.
- Los sabores mostrados y sus datos salen del catálogo (`helados.json`), no están escritos a
  mano en el código.

**Nota:** esta sección reemplaza al antiguo carrusel de "Destacados" con scroll-snap horizontal
(v1.0.0 RF-03), que no forma parte de la Versión final del diseño.

### RF-04 — Catálogo de sabores (vista Menú)
- Tarjeta de producto por cada sabor, con foto, precio, nombre y descripción corta, y el botón
  "Pedir este sabor" (ver RF-05).
- Filtro por categoría mediante chips (`frutales`, `cremosos`, `especiales`) con conteo visible
  por categoría.
- Listado adicional "La carta" con todos los sabores agrupados por categoría y precio alineado.
- Estado "Agotado" para los sabores con `disponible: false`: visualmente distinto y sin botón de
  pedido activo.
- Imagen de respaldo (fallback) para los sabores que todavía no tienen fotografía propia.

**Criterios de aceptación**
- Activar una categoría muestra solo los sabores de esa categoría; el conteo de cada chip
  coincide con el catálogo real.
- Un sabor agotado no permite iniciar un pedido de ese sabor desde ninguna parte de la tarjeta.
- Tocar una tarjeta fuera de su botón "Pedir este sabor" no abre ningún panel ni modal: **no
  existe vista de detalle ampliada** en esta versión.
- Un sabor sin fotografía muestra el fallback visual, nunca una imagen rota.

**Retirado de la v1.0.0:** el buscador de texto combinable con el filtro, el estado vacío de
buscador+filtro y el modal de detalle con selección de presentación y cantidad antes de agregar.
Ninguno forma parte de la Versión final del diseño (detalle en `04-srs.md` §3.12 y PC-07).

### RF-05 — Pedido directo por WhatsApp (reemplaza al antiguo panel de pedido)
- Cada tarjeta de sabor incluye el botón "Pedir este sabor", que abre WhatsApp (`wa.me`) con un
  mensaje pre-armado: nombre del sabor, presentación y precio, y una cantidad por defecto de 1,
  cerrando con una pregunta sobre la fecha de entrega.
- El botón "Pedir" del header y el CTA "Pedir por WhatsApp" del Hero abren WhatsApp con un
  mensaje genérico (sin sabor), para quien prefiere escribir directamente.
- El cliente ajusta cantidad, fecha y cualquier otro detalle ya dentro de la conversación de
  WhatsApp; el sitio no los pide ni los guarda.
- No hay selección de presentación/cantidad en el sitio, ni carrito, ni total acumulado, ni
  persistencia de pedido en `localStorage` ni en ningún otro almacenamiento del navegador.

**Criterios de aceptación**
- El mensaje generado corresponde exactamente al sabor de la tarjeta pulsada (o es el mensaje
  genérico, si se usó el botón del header o del Hero).
- El mensaje llega completo y legible a WhatsApp (Android, iOS y WhatsApp Web), con acentos y
  signos especiales intactos.
- Después de pulsar "Pedir", no queda ningún dato del pedido guardado en el sitio.
- El cliente puede editar el mensaje dentro de WhatsApp antes de enviarlo.

Detalle de la plantilla del mensaje: `06-diseno.md` §8 y `04-srs.md` RF-22 a RF-25.

### RF-06 — Nuestra historia (vista Nosotros)
- Sección humana con foto y texto, alimentada por `negocio.json.historia`.

**Criterios de aceptación**
- Si la foto de la historia no carga, la vista no se rompe.
- El texto se muestra dividido en párrafos legibles.

### RF-07 — Contacto
- Enlace de WhatsApp, enlace de Instagram.
- Horario semanal completo, resaltando visualmente el día actual.
- Zona de entrega.
- Mapa embebido opcional, cargado de forma perezosa (lazy) solo si
  `negocio.json.mapaEmbedUrl` existe.

**Criterios de aceptación**
- Si `mapaEmbedUrl` no está definido, la sección de mapa no se renderiza (sin espacio
  vacío ni error).
- El día actual se resalta correctamente en cualquier día de la semana.

### RF-08 — Botón flotante de WhatsApp — **RETIRADO**
- Esta versión **no incluye** un botón flotante de WhatsApp. El acceso persistente a WhatsApp ya
  está cubierto por el botón "Pedir" del header (RF-01), siempre visible en las cuatro vistas.
- Se documenta como retirado (no como pendiente) porque la Versión final del diseño no lo
  contempla y un botón flotante adicional tapa contenido en móvil.

Detalle: `06-diseno.md` §8.3 y `04-srs.md` RF-32 (Won't).

### RF-09 — Footer
- Datos de contacto (resumen) y año actual, calculado dinámicamente (no hardcodeado).

**Criterios de aceptación**
- El año se actualiza automáticamente sin requerir cambio de código cada año.

## 7. Flujo principal de usuario (resumen — diagrama detallado en `docs/diagramas/05-flujo.md`)

Entrar al sitio por un enlace compartido (WhatsApp o Instagram) → Inicio: ver el Hero y los
favoritos de la casa → ir al Menú y filtrar por categoría → elegir un sabor y pulsar "Pedir este
sabor" → se abre WhatsApp con el mensaje pre-armado de ese sabor → el cliente ajusta cantidad y
fecha dentro de WhatsApp y lo envía → el negocio confirma el pedido fuera del sitio.

> `docs/diagramas/05-flujo.md` (y el resto de los diagramas de pedido, `03`, `04`, `06` y `07`)
> son anteriores a la Versión final y todavía reflejan el flujo de carrito. No se editaron como
> parte de esta tarea; su actualización corresponde al departamento de Planificación
> (subagente `arquitectura-diagramas`), ver `04-srs.md` Anexo A.2.

## 8. Requisitos no funcionales (resumen — detalle completo en `04-srs.md`)

- Accesibilidad AA, navegación completa por teclado.
- SEO básico: título, meta description, `lang="es"`, Open Graph/Twitter cards, favicon.
- Rendimiento: lazy loading de imágenes, imágenes optimizadas con dimensiones definidas.
- Testing con Vitest para las utilidades de `/utils` (construcción del mensaje de WhatsApp,
  cálculo de horario, formato de precios y textos).
- ESLint sin errores ni advertencias.

## 9. Supuestos y restricciones

- Catálogo y datos de negocio se editan directamente en los archivos JSON.
- No existe backend: toda regla de negocio corre en el navegador del cliente.
- La navegación es por rutas reales del lado del cliente (no anclas de una sola página), lo que
  incorpora `react-router-dom` como dependencia del proyecto.
- El diseño visual vigente es el de `06-diseno.md`; no se vuelve a discutir en este
  documento.
- El pedido se confirma siempre fuera del sitio, dentro de la conversación de WhatsApp; el sitio
  no automatiza inventario ni confirmación.

## 10. Fuera de alcance

Ver `01-descubrimiento.md` §5. *(Ese documento es anterior a la Versión final y todavía describe
una sola página con carrito; ver §0.3 de este PRD.)*

## 11. Aprobación

> Esta versión 2.0.0 del PRD requiere aprobación explícita del usuario antes de considerarse
> definitiva. Reemplaza a la versión 1.0.0 (ver §0.1) para alinear el producto con la Versión
> final del diseño y con `04-srs.md` v2.0.0. Por favor confirma si el contenido refleja
> correctamente el alcance acordado — en particular las cuatro vistas con rutas reales y el
> pedido directo por WhatsApp sin carrito — o indica los cambios necesarios.

**Estado actual: PENDIENTE DE APROBACIÓN.**
