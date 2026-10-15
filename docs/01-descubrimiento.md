# 01 — Descubrimiento

**Proyecto:** Heladería virtual de la tía
**Fecha:** 2026-10-02
**Estado:** Formalización de brief ya aprobado (no requiere nueva validación de negocio)

> Nota metodológica: normalmente esta fase se hace con entrevistas y research desde cero.
> En este caso el usuario ya llegó con un brief de negocio completo y con la fase de
> Diseño visual ("Vitrina de Menta") ya aprobada. Este documento formaliza esas
> decisiones para que el PRD y el SRS tengan una base trazable, sin volver a poner
> nada en duda.

## 1. Contexto del negocio

Una tía elabora helados caseros en República Dominicana y los vende de forma informal
(boca a boca, WhatsApp, Instagram). No tiene presencia web. Los pedidos hoy se coordinan
por mensajes sueltos, sin catálogo visual centralizado, lo que genera:

- Preguntas repetidas sobre sabores disponibles, precios y horario.
- Pedidos ambiguos (falta presentación, cantidad, o datos de entrega).
- Nula capacidad de mostrar el catálogo completo de un vistazo.
- Ninguna imagen de marca consistente al compartir el negocio en redes.

## 2. Objetivo del proyecto

Crear un sitio web uni-página, mobile-first, que:

- Muestre el catálogo de helados de forma atractiva (genere antojo).
- Permita armar un pedido y enviarlo por WhatsApp con un mensaje ya formateado,
  eliminando ambigüedad.
- Informe horario, zona de entrega y contacto sin fricción.
- Sirva como pieza de portafolio del estudiante que lo construye, demostrando
  buenas prácticas reales de desarrollo frontend.

## 3. Usuarios objetivo

| Perfil | Descripción | Dispositivo dominante |
|---|---|---|
| Cliente final | Persona que recibe un enlace por WhatsApp/Instagram y quiere pedir helado | Celular (casi exclusivo) |
| La tía (dueña del negocio) | No es desarrolladora; necesita poder "editar" catálogo/horario sin tocar código complejo | — (edición de archivos JSON asistida por el estudiante) |
| Reclutador/evaluador de portafolio | Revisa el código y el sitio como evidencia de habilidad técnica | Variable |

## 4. Decisiones ya tomadas (no se reabren)

### 4.1 Diseño visual — "Vitrina de Menta" (aprobado)
- Paleta: base menta clara `#E8F0E9`, bandas cacao `#26191C`, acento primario chinola
  `#FFB627`, acentos secundarios fresa/menta/cacao, "ADN de sabor" por producto.
- Tipografías: Gabarito (display/títulos) + Hanken Grotesque (cuerpo/UI), Google Fonts.
- Verde WhatsApp propio `#0F7A4E` (no el verde de marca oficial), por contraste AA.
- Elemento firma "borde cucharada": tres círculos irregulares con `mask-image` +
  `radial-gradient` (sin imágenes), mordiendo el borde inferior de fotos.
- Tokens en `variables.css`, contraste AA verificado en todas las combinaciones.

### 4.2 Fotografía
- No habrá fotos reales de producto en esta etapa. Se usarán placeholders/ilustraciones
  SVG en `/public/img`, con rutas pensadas para reemplazo directo cuando existan fotos
  reales. Este es un requisito explícito, no un supuesto temporal.

### 4.3 Microinteracciones
- "Cucharada que vuela" al agregar al pedido.
- Rebote del contador del pedido.
- Hoja inferior arrastrable en móvil para el panel de pedido.
- Todo debe respetar `prefers-reduced-motion`.

### 4.4 Stack técnico (no renegociable)
- React 18 + Vite, JavaScript/JSX (sin TypeScript, sin Next.js, sin Redux).
- Estado de pedido: `useReducer` + Context, persistido con hook `useLocalStorage`.
- CSS Modules + variables CSS globales (sin Tailwind, sin librerías de UI pesadas).
- Única dependencia extra permitida: `lucide-react`.
- Mobile-first, verificado en 375px / 768px / 1280px.
- Todo el contenido editable vive en `src/data/helados.json` y `src/data/negocio.json`.
- Sin backend, sin base de datos, sin pagos en línea. Hosting gratuito (Netlify/Vercel).
- Código comentado en español, nombres descriptivos en español.

## 5. Fuera de alcance (explícito)

- Pagos en línea de cualquier tipo.
- Panel de administración web (edición de catálogo se hace editando JSON directamente).
- Cuentas de usuario, login, o historial de pedidos persistente entre dispositivos.
- Backend, API propia, base de datos.
- Fotografía profesional de producto (se documenta como placeholder deliberado).
- Internacionalización (el sitio es solo en español, para República Dominicana).

## 6. Supuestos

- La tía podrá recibir y gestionar los pedidos manualmente por WhatsApp (no hay
  automatización de confirmación ni inventario en tiempo real).
- El campo `disponible` en `helados.json` se actualiza manualmente por quien administre
  el archivo cuando un sabor se agote.
- El dominio/hosting final se decide en la fase de Despliegue, no aquí.

## 7. Riesgos identificados en esta fase

| Riesgo | Impacto | Mitigación propuesta |
|---|---|---|
| La tía no tiene a alguien que edite JSON de forma recurrente | Catálogo desactualizado | Documentar bien el formato en el SRS/README; considerar a futuro un editor simple (fuera de alcance actual) |
| Mensajes de WhatsApp mal formateados en algunos dispositivos (saltos de línea, emojis) | Pedidos ambiguos | Probar el enlace `wa.me` en Android/iOS antes de lanzar; cubrir con test unitario de formato de mensaje |
| Placeholders SVG se perciban como "sitio incompleto" | Percepción de calidad | Ya mitigado por diseño aprobado: ilustraciones con dirección de arte propia, no genéricas |

## 8. Siguiente paso

Con este descubrimiento formalizado, se avanza a `02-oportunidad.md` y luego a `03-prd.md`.
