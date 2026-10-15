# Diagrama 06 — Despliegue

**Proyecto:** Heladería virtual de la tía

```mermaid
graph TD
    Dev["Repositorio del proyecto<br/>(código fuente, sin Git configurado aún)"]
    Build["Proceso de build<br/>(vite build)"]
    Dist["Carpeta dist/<br/>(HTML + CSS + JS + JSON + SVG estáticos)"]
    CDN["Hosting estático con CDN<br/>(Netlify o Vercel, plan gratuito)"]

    subgraph "Dispositivo del cliente"
        Navegador["Navegador móvil/escritorio"]
        LS["localStorage<br/>(pedido persistido localmente)"]
        WAApp["App de WhatsApp / WhatsApp Web<br/>(abierta vía enlace wa.me)"]
    end

    Dev -->|"vite build"| Build
    Build --> Dist
    Dist -->|"Deploy"| CDN
    CDN -->|"Sirve archivos estáticos vía HTTPS"| Navegador
    Navegador <--> LS
    Navegador -->|"Abre enlace generado"| WAApp
```

## Notas

- No hay servidor de aplicación, ni proceso backend corriendo en ningún momento:
  todo lo que el hosting sirve es contenido estático generado en build time.
- No hay base de datos ni variables de entorno sensibles que proteger en el
  despliegue (no hay secretos, no hay claves de API de pago ni de backend propio).
- El único paso manual recurrente para actualizar contenido (precios, sabores,
  horario) es: editar `helados.json`/`negocio.json` en el repositorio y volver a
  desplegar (`vite build` + deploy), dado que no existe panel de administración
  (decisión de alcance ya aprobada).
- La elección final entre Netlify y Vercel se resuelve en el departamento de
  Despliegue; este diagrama es agnóstico de cuál de los dos se use, ya que ambos
  cumplen el mismo rol de CDN de contenido estático con capa gratuita.
