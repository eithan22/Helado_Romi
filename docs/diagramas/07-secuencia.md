# Diagrama 07 — Secuencia

**Proyecto:** Heladería virtual de la tía

Secuencia detallada de "agregar un helado al pedido y enviarlo por WhatsApp",
mostrando la interacción entre componente de UI, hook, reducer de ítems, estado
paralelo de datos del cliente, `localStorage` y la utilidad de WhatsApp (complementa
el caso de uso CU-01). Diseño alineado con `07-sdd.md` §2: el reducer solo administra
`items`; `datosCliente` es un estado de React separado que no pasa por `dispatch`.

```mermaid
sequenceDiagram
    actor Usuario
    participant Modal as ModalDetalleHelado
    participant Hook as usePedido
    participant Reducer as PedidoContext (reducer de items)
    participant ClienteState as Estado paralelo (datosCliente)
    participant LS as localStorage
    participant Panel as PanelPedido
    participant WAUtil as whatsapp.js
    participant WA as WhatsApp (wa.me)

    Usuario->>Modal: Elige presentación y cantidad
    Usuario->>Modal: Confirma "Agregar al pedido"
    Modal->>Hook: agregar(heladoId, nombre, presentacion, cantidad, imagen)
    Hook->>Reducer: dispatch(AGREGAR, payload)
    Reducer->>Reducer: ¿Existe ítem con mismo heladoId+presentacion?
    alt Ítem ya existe
        Reducer->>Reducer: Suma cantidad al ítem existente
    else Ítem nuevo
        Reducer->>Reducer: Agrega nuevo ítem al arreglo items
    end
    Reducer-->>Hook: Nuevo estado de items
    Hook->>LS: Persiste {items, datosCliente} combinados (heladeria_pedido_v1)
    Hook-->>Modal: Confirma operación
    Modal-->>Usuario: Animación "cucharada que vuela" + aria-live "Se agregó al pedido"

    Usuario->>Panel: Abre Panel de pedido
    Panel->>Hook: Lee items, total, datosCliente
    Hook-->>Panel: Estado actual combinado
    Usuario->>Panel: Completa nombre / modalidad / nota
    Panel->>Hook: actualizarDatosCliente(campo, valor)
    Hook->>ClienteState: setDatosCliente(nuevoValor)  (sin dispatch, fuera del reducer)
    ClienteState-->>Hook: Nuevo valor
    Hook->>LS: Persiste {items, datosCliente} combinados

    Usuario->>Panel: Presiona "Enviar pedido por WhatsApp"
    Panel->>WAUtil: construirMensajePedido(items, datosCliente, negocio)
    WAUtil-->>Panel: Mensaje de texto formateado
    Panel->>WAUtil: construirEnlaceWhatsApp(telefono, mensaje)
    WAUtil-->>Panel: URL wa.me con texto codificado
    Panel->>WA: Abre la URL generada
    WA-->>Usuario: Muestra chat con mensaje pre-cargado
```

## Notas

- `datosCliente` se actualiza mediante un `setState` directo (`ClienteState`), nunca
  mediante una acción de reducer: esto respeta la restricción no renegociable del
  SRS §6, que fija el reducer de pedido exclusivamente en 4 acciones
  (`AGREGAR`, `CAMBIAR_CANTIDAD`, `ELIMINAR`, `VACIAR`), todas sobre `items`.
- La persistencia en `localStorage` combina ambos estados (`items` + `datosCliente`)
  en un único `useEffect` dentro del Provider, como se describe en `07-sdd.md` §2.3
  y §5 — por eso ambos flujos ("agregar" y "completar datos opcionales") terminan en
  el mismo paso de escritura a `LS`.
- La separación entre `construirMensajePedido` y `construirEnlaceWhatsApp` permite
  testear el formato del mensaje de forma aislada de la construcción de la URL, como
  ya se señaló en `07-sdd.md` §4.
