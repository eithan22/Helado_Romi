# Diagrama 05 — Flujo de usuario

**Proyecto:** Heladería virtual de la tía

Flujo principal del cliente final, desde que entra al sitio hasta que envía su
pedido por WhatsApp (corresponde al caso de uso CU-01 de `04-srs.md` §9).

```mermaid
flowchart TD
    A["Entra al sitio<br/>(enlace de WhatsApp/Instagram)"] --> B["Ve Hero:<br/>estado Abierto/Cerrado"]
    B --> C["Explora Vitrina"]
    C --> D{"¿Filtra o busca?"}
    D -->|Sí| E["Aplica categoría y/o texto"]
    D -->|No| F["Ve catálogo completo"]
    E --> G["Ve resultados filtrados"]
    F --> G
    G --> H{"¿Hay resultados?"}
    H -->|No| I["Ve estado vacío"]
    H -->|Sí| J["Selecciona un helado disponible"]
    J --> K{"¿Está agotado?"}
    K -->|Sí| L["No puede agregar<br/>(ve 'Agotado hoy')"]
    K -->|No| M["Abre modal de detalle"]
    M --> N["Elige presentación y cantidad"]
    N --> O["Agrega al pedido<br/>(cucharada que vuela + aria-live)"]
    O --> P{"¿Agrega más helados?"}
    P -->|Sí| C
    P -->|No| Q["Abre Panel de pedido"]
    Q --> R["Ajusta cantidades / revisa total"]
    R --> S["Completa datos opcionales<br/>(nombre, modalidad, nota)"]
    S --> T["Presiona 'Enviar pedido por WhatsApp'"]
    T --> U["Se genera enlace wa.me<br/>con mensaje formateado"]
    U --> V["Se abre WhatsApp<br/>con el mensaje pre-cargado"]
    V --> W["Usuario confirma el envío<br/>del mensaje en WhatsApp"]
```

## Notas

- El estado del pedido persiste en `localStorage`, por lo que si el usuario cierra el
  sitio entre los pasos C-T y vuelve a entrar, retoma el pedido tal como lo dejó
  (requisito RF-05.8).
- El paso "L" (agotado) es un callejón sin salida intencional dentro de ese helado
  específico: el usuario puede volver a "C" y elegir otro.
- El paso final "W" ocurre fuera del sistema (dentro de la app/web de WhatsApp), que
  es el límite de responsabilidad del sitio según el alcance aprobado.
