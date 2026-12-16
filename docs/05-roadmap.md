# 05 — Roadmap de construcción

**Proyecto:** La Receta del Abuelo — Helados artesanales, Santo Domingo
**Fecha:** 2026-10-02
**Última actualización:** 2026-12-15 (ver changelog al final)
**Depende de:** `04-srs.md` v2.2.0 (pendiente de aprobación)

> Este roadmap organiza la construcción en fases secuenciales con criterio de
> "terminado" verificable. No son fechas fijas de calendario, sino un orden de
> dependencia técnica recomendado para el departamento de Frontend (un único
> frontend, sin backend) y Testing.

> **Nota de dirección de diseño (2026-10-14):** las fases que dependían del carrito
> de compras (antes Fase 3 "Estado de pedido" y Fase 6 "Panel de pedido") quedaron
> sin objeto y se reemplazan en este documento por las fases equivalentes del flujo
> de pedido directo por WhatsApp, siguiendo la decisión del usuario documentada en
> `docs/06-diseno.md` §8 y absorbida por `docs/04-srs.md` v2.0.0. También se
> agrega la migración a `react-router-dom` (antes el sitio era de una sola página con
> anclas). Ver el detalle completo en el changelog.

## Fase 1 — Fundaciones del proyecto
- Inicializar proyecto Vite + React 18 (JavaScript). *(Ya hecho, ver `04-srs.md` §7.4.)*
- Configurar ESLint. *(Ya hecho.)*
- Configurar `variables.css` con los once tokens reales de **la Versión final**
  (`06-diseno.md` §2.1): `--leche` `#FFF9F4`, `--rosa` `#FBE7E9`, `--rosa-2` `#F4D2D8`,
  `--crema` `#F8EEE2`, `--fresa` `#B3304C`, `--fresa-osc` `#8C2139`, `--vino` `#3E1A24`,
  `--gris` `#6B5157`, `--blanco` `#FFFFFF`, `--linea` `rgba(62,26,36,.13)` y
  `--ancho` `1200px`, más `--r` `18px` y `--sombra` (`06-diseno` §4.5). *(Reemplaza por
  completo los tokens de la dirección descartada "Vitrina de Menta" que hoy sigue en el
  archivo. Los nombres que usaban las versiones anteriores de este roadmap y del SRS
  — `--vino-tinta`, `--rosa-hover`, `--rosa-palido`, `--arena`, `--texto-suave` — **no
  existen en el diseño real**; la tabla de equivalencias está en `06-diseno` §9.1.)*
- Crear estructura de carpetas: `paginas/`, `components/{layout,secciones,catalogo,ui}`,
  `hooks/`, `utils/`, `data/`. **No se crean `components/pedido/` ni `context/`**: sin
  carrito no hay estado que compartir (ver `07-estructura-src.md` §1.1 y §9.1).
- Cargar fuentes: **Young Serif** (display), **Figtree** (texto/UI, pesos 400/500/600/700)
  e **Instrument Serif Italic** (palabra de acento de los titulares; P-09 resuelto así, no
  con Fraunces). Un solo `<link>` de Google Fonts con `preconnect` y `display=swap`, tal
  como está en `06-diseno` §3. *(Reemplaza Gabarito y Hanken Grotesque, que hoy carga
  `index.html`.)*
- Decisión de arquitectura pendiente del usuario, **F-01**: aprobar `react-router-dom`
  como dependencia nueva (ver Fase 3). Mientras no se apruebe, esta fase no puede darse
  por completamente cerrada.

**Criterio de terminado:** proyecto corre en local, lint pasa, tokens visuales de la
Versión final disponibles globalmente, fuentes correctas cargadas, y F-01 resuelto.

## Fase 2 — Datos y hooks base
- Ajustar `src/data/helados.json` y `src/data/negocio.json` según el modelo corregido de
  `04-srs.md` §6.2 y §6.3: campo explícito `masPedida` (no inferido de la descripción),
  vocabulario de presentación unificado, y revisión del campo `destacado` para que
  coincida con los favoritos observados en `06-diseno` (sobra "mango"; faltan "fresa" y
  "dulce de leche" — PC-11).
- Implementar `useHorario` y `utils/horario.js`.
- Implementar `utils/formato.js` (precio, teléfono, nombre de presentación visible).
- Implementar `utils/catalogo.js`: agrupar por categoría, contar por categoría,
  obtener destacados, obtener el sabor marcado como "más pedida".
- Tests unitarios de `horario.js`, `formato.js` y `catalogo.js`.

**Criterio de terminado:** hooks y utilidades testeados, sin lógica de UI todavía.

## Fase 3 — Enrutado y flujo de pedido directo (reemplaza "Estado de pedido")

> La Fase 3 original ("Estado de pedido") implementaba el reducer de pedido,
> `PedidoContext`, `usePedido` y la persistencia en `localStorage`. **Queda sin
> objeto**: no hay carrito ni estado de pedido en la Versión final (`06-diseno` §8).

- Instalar `react-router-dom` (sujeto a F-01) y definir las rutas: `/` (Inicio),
  `/menu` (Menú), `/nosotros` (Nosotros), `/contacto` (Contacto), y una ruta de
  captura (`*`) hacia `NoEncontrada`.
- Construir `App.jsx` (define las rutas) y `Layout.jsx` (envuelve cada vista con
  `BarraAnuncio` + `Header` + `Festón` + `<main>` + `Footer`).
- Implementar `utils/whatsapp.js`: `construirMensajeSabor(helado, opciones)`,
  `construirMensajeGenerico()` y `construirEnlaceWhatsApp(telefono, mensaje)`
  (construcción de mensaje y enlace `wa.me`, separadas para poder testearlas
  por separado — ver `04-srs.md` RF-22 a RF-25).
- Tests unitarios de `whatsapp.js`: sabor con una presentación, sabor con varias
  presentaciones (si P-15 lo exige), caracteres especiales (acentos, `ñ`, `—`, `$`),
  y el mensaje genérico del header.

**Criterio de terminado:** la navegación entre las cuatro vistas funciona con URL
reales (compartibles, con botón "atrás" funcional), y el enlace `wa.me` se genera
correctamente en pruebas aisladas, sin UI de catálogo todavía.

## Fase 4 — Componentes `/ui` (agnósticos de dominio)
- `Boton` (polimórfico `button`/`a`), `Chip` (con `aria-pressed`), `Feston` (toldo +
  festón, elemento firma, `aria-hidden`), `Ruta` (breadcrumb, `nav aria-label="Ruta"`),
  `Titular` (h1/h2 con palabra de acento), `FotoArco`, `FotoCircular`, `Polaroid`,
  `TarjetaDato`, `IconoWhatsApp` (SVG propio; `lucide-react` no trae íconos de marca).
  **Sin `Pastilla`:** la etiqueta de "La carta" (RF-19) es texto en itálica dentro de
  la fila, no un componente de pill superpuesto.
- Accesibilidad base de cada uno: foco visible, estados reposo/hover/foco/activo/
  deshabilitado documentados.

**Criterio de terminado:** componentes `/ui` documentados y usables de forma aislada,
sin conocer qué es un "sabor" o un "pedido". `Titular` queda provisional hasta que se
resuelva P-09 (itálica de los titulares).

## Fase 5 — Marco común (RF-03 a RF-10)
- `BarraAnuncio` (franja vino con el aviso "Solo por encargo..." y el WhatsApp
  clicable).
- `Header` + `NavPrincipal`, con el botón "Pedir" siempre visible (RF-04) y el nav
  colapsable en móvil (provisional hasta P-11).
- `BandaEncabezado` (banda `--rosa` con breadcrumb + `h1` + línea de apoyo) para
  Menú, Nosotros y Contacto.
- `Footer` (provisional hasta P-12).

**Criterio de terminado:** las cuatro vistas comparten el mismo marco (barra, header,
festón visible, footer), y el breadcrumb de las tres vistas interiores es navegable
de verdad.

## Fase 6 — Catálogo (La carta) y pedido por el formulario de Contacto (RF-13, 16, 18, 20, 21, 24, 25, 33)

> La Fase 6 original ("Panel de pedido") implementaba el drawer/hoja inferior, la
> edición de cantidades y subtotales, el envío del pedido completo y el "vaciar con
> confirmación". **Queda sin objeto**, igual que la Fase 3. La reescritura de
> 2026-10-14 la reemplazó por una rejilla de tarjetas + acordeón de favoritos que,
> tras leer el código real del canvas (`06-diseno.md` v3.0.0 §9.2), **tampoco existe
> en la Versión final**. Esta versión de la fase cubre los componentes reales: el
> único catálogo es "La carta" con filas, y el único disparador de favoritos es un
> selector con `aria-pressed`, no un acordeón.

- `FiltroCategorias` + `Chip`, con conteos calculados desde `helados.json`
  (`Todos · 10`, `Frutales · 5`, `Cremosos · 3`, `Especiales · 2`).
- `LaCarta` + `GrupoCarta` + `FilaCarta`: el **único** catálogo de Menú. Filas
  agrupadas por categoría (Frutales → Cremosos → Especiales), cada una con
  miniatura circular (foto real con fallback de `06-diseno` §5.6 mientras falten
  las 7 fotos pendientes — P-18), nombre, precio, etiqueta en itálica fresa cuando
  corresponde (campo `etq` de la Fase 2, no un booleano `masPedida`), y estado
  agotado (nombre y precio en gris, `line-through`, foto en escala de grises y la
  acción cambiada a "Avísame cuando vuelva" — P-14 y P-17 cerradas). Cada fila es
  un **enlace a `/contacto`**, nunca abre `wa.me` directamente.
- `CualEsElTuyo`: el selector interactivo "¿Cuál es el tuyo?" del Inicio. Cinco
  botones `<button aria-pressed>` (no un acordeón con `aria-expanded`/
  `aria-controls`), una escena de fotos apiladas que cambia según el botón activo,
  autoplay cada 4,5 s que se detiene al primer clic o `hover` y nunca mueve el foco
  (hook `useSelectorFavorito`, reemplaza a `useAcordeonUnico`). El enlace "Ver los
  10 sabores →" vive dentro de este componente, no en una banda aparte.
- `utils/whatsapp.js`: adaptar `construirMensajeGenerico()` para el botón "Pedir"
  del header y las bandas de llamada (RF-24, Fase 3), y agregar
  `construirMensajeFormulario(datos)` para el formulario de Contacto (ver Fase 7).

**Criterio de terminado:** el caso de uso CU-01 de `04-srs.md` ("Pedir un sabor")
funciona de punta a punta — desde cualquier fila de "La carta" se navega a Contacto
y desde ahí se abre WhatsApp con el mensaje correcto —, el selector de favoritos del
Inicio es accesible por clic, `hover` y teclado, y "La carta" refleja el mismo dato
que el selector. Bloqueada para darse por **completamente** terminada mientras siga
abierto P-18 (fotos faltantes); se puede construir con el fallback de imagen
mientras tanto.

## Fase 7 — Secciones restantes y formulario de Contacto (RF-11, 12, 26 a 28, 33)
- `Hero` (Inicio): dos columnas, `h1` con palabra de acento, dos CTA ("Ver el menú"
  hacia `/menu` y "Pedir por WhatsApp" con mensaje genérico), foto de producto en
  arco y la Polaroid del Abuelo Chío.
- `HistoriaNegocio` (Nosotros): foto en arco del Abuelo Chío + Polaroid superpuesta
  (no una imagen circular) y los tres párrafos literales de `06-diseno` §6.3.
- `CanalWhatsApp` + `DatosNegocio` + `PedidoEnTresPasos` (Contacto): las cuatro
  vías reales (WhatsApp, Instagram, zona de entrega, horario para pedidos) y la
  sección "Tu pedido en tres pasos" con los mismos pasos numerados que Inicio.
  **Sin mapa** (decisión cerrada, `06-diseno` §10.1).
- `FormularioContacto`: cinco campos (nombre, WhatsApp, tipo de pedido, fecha,
  sabores y cantidades en texto libre) con `<label for>` reales. El botón "Enviar
  por WhatsApp" es `type="button"` (sin backend ni envío real) y llama a
  `construirMensajeFormulario(datos)` + `construirEnlaceWhatsApp(...)` de
  `utils/whatsapp.js` para abrir `wa.me` con el mensaje armado a partir de los
  cinco datos (P-23 resuelta: decisión directa del cliente).

**Criterio de terminado:** Inicio, Nosotros y Contacto están completos, incluido el
formulario funcionando de punta a punta (CU-01), salvo por el contenido que depende
de preguntas abiertas no bloqueantes (P-13, P-18).

## Fase 8 — Accesibilidad, SEO y rendimiento
- Auditoría de contraste AA sobre los tokens ya definidos (ver `06-diseno` §2.3: todas
  las combinaciones de texto pasan; los dos puntos a corregir son el **borde de los campos
  de formulario y de los chips** —`--rosa-2` sobre `--leche`, 1,3∶1, por debajo del 3∶1 de
  WCAG 1.4.11— y el color de `::placeholder` —3,3∶1—, ver `06-diseno` §11.2).
- `aria-expanded`/`aria-controls` en el acordeón, `aria-pressed` en los chips,
  `aria-current="page"` en el enlace de nav activo, navegación completa por teclado.
- Todo enlace `target="_blank"` hacia `wa.me` lleva `rel="noopener noreferrer"`.
- Meta tags, Open Graph y Twitter Cards con una imagen real (JPG/PNG 1200×630; el
  `og-imagen.svg` actual no se previsualiza en WhatsApp), favicon desde
  `logo-badge-hd.png`, `lang="es"`, `<title>` único por ruta.
- Lazy loading de imágenes (salvo la del Hero), verificación de dimensiones
  definidas para evitar layout shift.
- Rutas rastreables: reescritura al `index.html` configurada en el hosting,
  `robots.txt` y `sitemap.xml` con las cuatro URL.

**Criterio de terminado:** todos los RNF de accesibilidad/SEO/rendimiento de
`04-srs.md` §4 verificados manualmente o con herramienta.

## Fase 9 — Testing final
- Cobertura de Vitest sobre `/utils` ya alcanzada en fases previas (horario, formato,
  catálogo, whatsapp); revisión final de cobertura y casos límite (horario con
  `null`, sabor agotado, mensaje con caracteres especiales, conteos de categoría
  vacíos).
- ESLint sin errores ni warnings.
- Nota: `vitest` todavía no está instalado en `package.json` (ver `04-srs.md` §7.4);
  esta fase requiere instalarlo si no se hizo antes.

**Criterio de terminado:** suite de tests verde, lint limpio.

## Fase 10 — Verificación responsive y despliegue
- Verificación manual en 375px, 768px, 1280px.
- Build de producción (`vite build`).
- Despliegue en Netlify o Vercel (gratuito; elección final pendiente — PC-08).

**Criterio de terminado:** sitio accesible públicamente vía URL de hosting, funcional
en los tres anchos de referencia, con las cuatro rutas navegables directamente
(incluida la recarga de página en `/menu`, `/nosotros` y `/contacto`).

## Dependencias entre fases

```
Fase 1 → Fase 2 → Fase 3 → Fase 4 → Fase 5 → Fase 6 → Fase 7 → Fase 8 → Fase 9 → Fase 10
```

Las Fases 2 y 3 (datos/hooks/utilidades de WhatsApp) son prerequisito de toda la UI
(Fases 4-7), por eso van primero: permiten testear la lógica de negocio de forma
aislada antes de construir interfaz sobre ella, siguiendo la restricción de
arquitectura de `04-srs.md` §6 ("ninguna lógica de negocio en JSX"). A diferencia de
la versión anterior de este roadmap, la Fase 3 ya no deja nada "sin UI que probar
después": al no existir reducer ni contexto, lo único que prueba de forma aislada es
la construcción del mensaje y el enlace de WhatsApp.

## Departamentos involucrados a partir de aquí

- **Diseño**: completado en lo esencial (`06-diseno.md`), con preguntas
  abiertas puntuales que no bloquean el inicio de construcción (ver `04-srs.md`
  Anexo A.3).
- **Frontend**: ejecuta Fases 1, 4, 5, 6, 7, 8, 10.
- **Testing**: ejecuta/valida Fases 2, 3, 9 en conjunto con Frontend.
- **Despliegue**: ejecuta Fase 10 (parte de hosting).

## Registro de cambios

- **2026-10-02** — Versión original. Fase 1 cargaba Gabarito y Hanken Grotesque sobre
  la dirección visual "Vitrina de Menta"; Fase 3 ("Estado de pedido") y Fase 6
  ("Panel de pedido") construían un carrito completo con reducer, `PedidoContext`,
  `localStorage` y drawer/hoja inferior.
- **2026-10-14** — Actualización por cambio de dirección de diseño. Fuente de verdad:
  `docs/06-diseno.md`, ya absorbida por `docs/04-srs.md` v2.0.0. Cambios:
  - Fase 1: tokens visuales y fuentes actualizados a la Versión final (Young Serif +
    Figtree en vez de Gabarito + Hanken Grotesque); se agrega la decisión pendiente
    F-01 sobre `react-router-dom`; se quitan `components/pedido/` y `context/` de la
    estructura de carpetas a crear.
  - Fase 3 ("Estado de pedido") se reemplaza por "Enrutado y flujo de pedido
    directo": en vez de reducer y `PedidoContext`, instala `react-router-dom` y
    construye `utils/whatsapp.js` para el mensaje por sabor.
  - Fase 6 ("Panel de pedido") se reemplaza por "Catálogo y pedido directo por
    WhatsApp": en vez de drawer/hoja inferior con cantidades y totales, construye la
    rejilla de tarjetas, el botón "Pedir este sabor" por tarjeta, "La carta" y el
    acordeón "¿Cuál es el tuyo?" del Inicio.
  - Las demás fases (2, 4, 5, 7, 8, 9, 10) se ajustan en su contenido para no
    mencionar carrito ni anclas, y para incorporar los componentes nuevos de
    `07-estructura-src.md` (barra de anuncio, breadcrumb, festón, acordeón, "La
    carta").
  - No se agregaron fechas ni estimaciones de calendario nuevas: el roadmap original
    no las tenía: se ajustó alcance y contenido de fase, no duración.
- **2026-12-15** — Alineación de tokens con el diseño real. Tras extraer los cuatro
  archivos HTML+CSS de la ★ Versión final del canvas, se reescribió `06-diseno.md` v3.0.0
  con los tokens exactos. En este roadmap se corrigieron **solo nombres y valores de
  token y de fuente** (Fase 1, Fase 5 y Fase 8): no cambia el alcance ni el orden de
  ninguna fase. Los nombres viejos (`--vino-tinta`, `--rosa-hover`, `--rosa-palido`,
  `--arena`, `--texto-suave`) nunca existieron en el diseño; P-09 se cierra con
  Instrument Serif Italic y P-19/P-20/P-21 quedan sin objeto.
- **2026-12-15** — Revisión funcional (decisión del cliente: "el canvas manda", sobre
  `06-diseno.md` v3.0.0 §9.2 y `04-srs.md` v2.2.0). La Fase 6 y la Fase 7 quedaban
  describiendo componentes que no existen en la Versión final: `RejillaSabores`,
  `TarjetaSabor`, `FotoSabor`, `Pastilla` ("La más pedida"), el botón "Pedir este sabor"
  por tarjeta, `CualEsElTuyo` + `FilaFavorito` como acordeón, `useAcordeonUnico` y
  `BandaSaborDestacado`. Se reemplazan por los componentes reales: **Fase 6** pasa a
  construir `LaCarta` + `GrupoCarta` + `FilaCarta` (único catálogo, con estado agotado y
  enlace a `/contacto`, nunca a `wa.me`) y el selector `CualEsElTuyo` con
  `aria-pressed` + escena de fotos + autoplay (`useSelectorFavorito`); **Fase 7** agrega
  el formulario de Contacto (`FormularioContacto`) con su lógica de armado de mensaje
  (`construirMensajeFormulario`), y ajusta `HistoriaNegocio` (arco + Polaroid, no círculo)
  y el bloque de Contacto a las cuatro vías reales + "Tu pedido en tres pasos", sin mapa.
  Fase 4 deja de listar `Pastilla` (la etiqueta de "La carta" es texto, no una pill
  superpuesta). No cambia el orden ni la numeración de las fases, solo su contenido.
