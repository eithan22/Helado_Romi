# Diagrama 02 — Contenedores (C4 Nivel 2)

**Proyecto:** Heladería virtual de la tía

Dado que no hay backend, el "sistema" se reduce a un único contenedor ejecutable (la
SPA) más dos almacenes de datos no tradicionales (archivos JSON empaquetados y
`localStorage` del navegador).

```mermaid
graph TD
    subgraph Navegador del Cliente
        SPA["Aplicación SPA<br/>(React 18 + Vite, JS bundleado)"]
        LS["localStorage<br/>(persistencia del pedido)"]
    end

    subgraph Build estático
        JSON["Archivos de datos<br/>(helados.json, negocio.json)"]
        Assets["Assets estáticos<br/>(SVG placeholders, favicon, fuentes)"]
    end

    Hosting["Hosting estático<br/>(Netlify / Vercel / CDN)"]
    WhatsApp["WhatsApp<br/>(wa.me, fuera del sistema)"]

    Hosting -->|"Sirve HTML/CSS/JS + JSON + Assets"| SPA
    SPA -->|"Importa en build time"| JSON
    SPA -->|"Referencia en runtime"| Assets
    SPA <-->|"Lee/escribe estado de pedido"| LS
    SPA -->|"Abre enlace generado"| WhatsApp
```

## Notas

- `helados.json` y `negocio.json` no son un contenedor de datos en el sentido
  tradicional (no hay servidor de datos): se importan en tiempo de build y quedan
  incluidos en el bundle final, por lo que actualizarlos requiere un nuevo despliegue
  (consistente con la decisión de "sin backend, sin base de datos").
- `localStorage` es el único almacenamiento en runtime, exclusivamente para el
  estado del pedido del cliente actual (no se sincroniza entre dispositivos).
- No existe contenedor de autenticación, API, ni base de datos — reflejando
  fielmente las restricciones técnicas no renegociables del proyecto.
