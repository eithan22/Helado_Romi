# 05 — Roadmap de construcción

**Proyecto:** La Receta del Abuelo — Helados artesanales, Santo Domingo
**Fecha:** 2026-10-02
**Última actualización:** 2026-10-14 (ver changelog al final)
**Depende de:** `04-srs.md` v2.0.0 (pendiente de aprobación)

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
- Configurar `variables.css` con los tokens de **la Versión final** (`06-diseno.md`
  §2.1): `--vino`, `--vino-tinta`, `--rosa`, `--rosa-hover`, `--crema`, `--rosa-palido`,
  `--arena`, `--texto`, `--texto-suave`, `--blanco`, `--linea`. *(Reemplaza por completo
  los tokens de la dirección descartada "Vitrina de Menta" que hoy sigue en el archivo.)*
- Crear estructura de carpetas: `paginas/`, `components/{layout,secciones,catalogo,ui}`,
  `hooks/`, `utils/`, `data/`. **No se crean `components/pedido/` ni `context/`**: sin
  carrito no hay estado que compartir (ver `07-estructura-src.md` §1.1 y §9.1).
- Cargar fuentes: **Young Serif** (display) y **Figtree** (texto/UI, pesos 400/500/700),
  más **Fraunces Italic** si se resuelve P-09 a favor de la opción B. *(Reemplaza Gabarito
  y Hanken Grotesque, que hoy carga `index.html`.)*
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
- `Boton` (polimórfico `button`/`a`), `Chip` (con `aria-pressed`), `Pastilla`
  ("La más pedida", "Agotado"), `Feston` (elemento firma, `aria-hidden`), `Ruta`
  (breadcrumb, `nav aria-label="Ruta"`), `Titular` (h1/h2 con palabra de acento),
  `FotoArco`, `FotoCircular`, `Polaroid`, `TarjetaDato`, `IconoWhatsApp` (SVG propio;
  `lucide-react` no trae íconos de marca).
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
- `BandaEncabezado` (banda rosa pálido con breadcrumb + `h1` + línea de apoyo) para
  Menú, Nosotros y Contacto.
- `Footer` (provisional hasta P-12).

**Criterio de terminado:** las cuatro vistas comparten el mismo marco (barra, header,
festón visible, footer), y el breadcrumb de las tres vistas interiores es navegable
de verdad.

## Fase 6 — Catálogo y pedido directo por WhatsApp (RF-13, 14, 16 a 23)

> La Fase 6 original ("Panel de pedido") implementaba el drawer/hoja inferior, la
> edición de cantidades y subtotales, el envío del pedido completo y el "vaciar con
> confirmación". **Queda sin objeto** por la misma razón que la Fase 3. Se reemplaza
> por esta fase, que cubre tanto el flujo de pedido por sabor como el catálogo que lo
> rodea (porque en la Versión final ambos nacen juntos: la tarjeta de sabor *es* el
> punto de pedido).

- `FiltroCategorias` + `Chip`, con conteos calculados desde `helados.json`
  (`Todos · 10`, `Frutales · 5`, `Cremosos · 3`, `Especiales · 2`).
- `RejillaSabores` + `TarjetaSabor` + `FotoSabor` (foto real con recorte en arco y
  fallback de `06-diseno` §5.6 mientras falten las 7 fotos pendientes — P-18).
- `Pastilla` "La más pedida" sobre la tarjeta que corresponda, derivada del campo
  `masPedida` de la Fase 2 (no de texto parseado de la descripción).
- Botón "Pedir este sabor" en cada tarjeta, conectado a `utils/whatsapp.js`
  (Fase 3). Estado agotado: botón no accionable con el texto "Avísame cuando
  vuelva" (propuesto, pendiente de confirmar — P-14).
- `LaCarta` + `GrupoCarta` + `FilaCarta`: listado agrupado por categoría, debajo de
  la grilla de tarjetas.
- `CualEsElTuyo` + `FilaFavorito` con `useAcordeonUnico`: acordeón de favoritos del
  Inicio, con interacción por click/tap (mecanismo exacto en escritorio pendiente —
  P-01) y `aria-expanded`/`aria-controls` reales.
- `BandaSaborDestacado`: banda con el sabor destacado y el enlace "Ver los 10
  sabores →" hacia `/menu`.

**Criterio de terminado:** el caso de uso CU-01 de `04-srs.md` ("Pedir un sabor")
funciona de punta a punta — desde cualquier tarjeta disponible se abre WhatsApp con
el mensaje correcto —, el acordeón del Inicio es accesible, y "La carta" refleja el
mismo dato que las tarjetas. Bloqueada para darse por **completamente** terminada
mientras sigan abiertas P-15 (presentaciones) y P-18 (fotos faltantes); se puede
construir con el fallback de imagen y una sola presentación mientras tanto.

## Fase 7 — Secciones restantes (RF-11, 12, 15, 26 a 30)
- `Hero` (Inicio): dos columnas, `h1` con palabra de acento, dos CTA ("Ver el menú"
  hacia `/menu` y "Pedir por WhatsApp" con mensaje genérico), foto de producto en
  arco y la Polaroid del Abuelo Chío.
- `BandaCircular` (Inicio): foto circular de cierre (contenido pendiente — P-05).
- `HistoriaNegocio` (Nosotros): imagen circular + párrafos de
  `negocio.json → historia.texto`.
- `CanalWhatsApp` + `DatosNegocio` (Contacto): tarjeta de WhatsApp, horario semanal
  resaltando el día actual, ubicación, zona de entrega, mapa opcional (lazy) e
  Instagram.

**Criterio de terminado:** Inicio, Nosotros y Contacto están completos salvo por el
contenido que depende de preguntas abiertas no bloqueantes (P-05 a P-08, P-12).

## Fase 8 — Accesibilidad, SEO y rendimiento
- Auditoría de contraste AA sobre los tokens ya definidos (atención especial a rosa
  sobre rosa pálido, 4,6∶1 — ver `06-diseno` §2.3).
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
