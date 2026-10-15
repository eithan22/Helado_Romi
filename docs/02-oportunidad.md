# 02 — Oportunidad

**Proyecto:** Heladería virtual de la tía
**Fecha:** 2026-10-02

## 1. Problema de negocio

Hoy la venta de helados depende de mensajes informales por WhatsApp/Instagram sin
catálogo centralizado. Esto produce fricción en ambos lados: el cliente no sabe qué
hay disponible ni cuánto cuesta sin preguntar, y la tía responde las mismas preguntas
repetidamente y recibe pedidos incompletos o ambiguos (sin presentación, sin cantidad,
sin forma de entrega).

## 2. Oportunidad

Un sitio web liviano, sin fricción de carga, pensado para abrirse desde un enlace
compartido en un chat de WhatsApp o una bio de Instagram, que:

- Muestre el catálogo completo con fotos/ilustraciones atractivas.
- Deje armar el pedido visualmente (sabor + presentación + cantidad).
- Convierta ese pedido en un mensaje de WhatsApp ya formateado y completo, en un toque.

Esto resuelve la fricción sin requerir backend, pagos en línea, ni que la tía aprenda
una herramienta compleja: el flujo de venta real sigue siendo el que ya conoce
(WhatsApp), solo que el pedido llega claro y completo.

## 3. Propuesta de valor

| Para | El producto | A diferencia de |
|---|---|---|
| El cliente | Es un catálogo visual que genera antojo y arma el pedido en segundos, enviándolo ya redactado por WhatsApp | Escribir un mensaje de cero, sin saber qué hay disponible ni el precio exacto |
| La tía | Es una vitrina profesional y gratuita que reduce preguntas repetidas y pedidos ambiguos | Gestionar todo por mensajes de texto sueltos |
| El estudiante | Es una pieza de portafolio real, con buenas prácticas de arquitectura frontend, testing y accesibilidad | Un proyecto de práctica sin propósito ni usuario real |

## 4. Alternativas consideradas (y descartadas por el usuario antes de este proceso)

- **Catálogo en Instagram/WhatsApp Business únicamente:** ya es el estado actual, no
  resuelve la fricción de armar pedidos claros.
- **Plataforma de e-commerce con pagos en línea:** fuera de alcance explícito; el
  negocio es informal y de baja escala, no requiere esa complejidad ni sus costos.
- **Panel de administración web para la tía:** descartado por ahora; el volumen del
  catálogo (8-10 sabores) hace razonable editar un JSON con ayuda del estudiante.

## 5. Métricas de éxito esperadas

Dado que no hay backend ni analítica definida en este alcance, las métricas de éxito
son cualitativas y verificables manualmente al lanzar:

- El cliente puede completar el flujo "ver catálogo → armar pedido → enviarlo por
  WhatsApp" sin ayuda externa, en menos de 1 minuto, desde un celular.
- El mensaje de WhatsApp generado contiene toda la información necesaria para que la
  tía confirme el pedido sin tener que preguntar nada más (sabor, presentación,
  cantidad, total, forma de entrega).
- El sitio se percibe como "profesional" y coherente con la identidad de marca
  aprobada en Diseño.
- El código es mantenible: cambiar un precio o agregar un sabor nuevo requiere editar
  únicamente `helados.json`.

## 6. Riesgos de negocio

| Riesgo | Mitigación |
|---|---|
| El cliente abre el enlace y el sitio tarda en cargar en una conexión móvil débil | Requisito de rendimiento: imágenes SVG/WebP livianas, lazy loading, sin dependencias pesadas |
| El cliente no entiende si el negocio está abierto en ese momento | Indicador abierto/cerrado calculado desde `horario.json`, visible en el Hero |
| El pedido llega incompleto porque el cliente cerró el sitio antes de enviarlo | Persistencia del pedido en `localStorage` para que no se pierda al recargar |

## 7. Siguiente paso

Con la oportunidad formalizada, se redacta `03-prd.md` con los requisitos funcionales
completos por módulo.
