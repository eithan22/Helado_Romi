# Diagrama 01 — Contexto (C4 Nivel 1)

**Proyecto:** Heladería virtual de la tía

Muestra el sistema en su entorno: quién lo usa y con qué sistemas externos interactúa.

```mermaid
graph TD
    Cliente["Cliente final<br/>(persona en su celular)"]
    Tia["La tía<br/>(administradora de contenido)"]
    Sitio["Heladería virtual de la tía<br/>(SPA estática React + Vite)"]
    WhatsApp["WhatsApp<br/>(sistema externo, vía wa.me)"]
    Instagram["Instagram<br/>(sistema externo, solo enlace)"]
    Hosting["Hosting estático<br/>(Netlify / Vercel)"]

    Cliente -->|"Navega el catálogo y arma un pedido"| Sitio
    Sitio -->|"Genera enlace wa.me con mensaje pre-formateado"| WhatsApp
    Sitio -->|"Enlace directo al perfil"| Instagram
    Tia -->|"Edita helados.json y negocio.json"| Sitio
    Hosting -->|"Sirve el build estático"| Sitio
    Cliente -->|"Confirma pedido directamente"| Tia
```

## Notas

- No existe backend propio ni base de datos: el "sistema" es enteramente un conjunto
  de archivos estáticos servidos por el hosting.
- WhatsApp no se integra mediante una API oficial; el sitio solo construye una URL
  `wa.me` con el mensaje ya codificado, y es el sistema operativo/navegador del
  cliente quien abre la app o WhatsApp Web.
- La tía no interactúa con el sitio como "usuario" en el sentido de UI: su interacción
  es editar los archivos de datos (`helados.json`, `negocio.json`) fuera del propio
  sitio, con apoyo del estudiante/desarrollador.
- La confirmación final del pedido ocurre fuera del sistema (conversación de
  WhatsApp entre Cliente y Tía), lo cual es una decisión de alcance ya aprobada
  (sin backend de pedidos).
