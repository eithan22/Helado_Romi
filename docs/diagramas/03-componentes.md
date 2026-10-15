# Diagrama 03 — Componentes (C4 Nivel 3)

**Proyecto:** Heladería virtual de la tía

Vista interna del contenedor "Aplicación SPA", mostrando cómo se organizan los
componentes, hooks, utils y el contexto de estado, respetando la restricción de
arquitectura del SRS (`/ui` no conoce el dominio; la lógica vive en hooks/utils).

```mermaid
graph TD
    subgraph "components/ui (agnósticos de dominio)"
        Boton["Boton"]
        Chip["Chip"]
        Modal["Modal"]
        Drawer["Drawer / HojaInferior"]
        Input["Input"]
    end

    subgraph "components/dominio"
        Header["Header"]
        Hero["Hero"]
        Destacados["Destacados"]
        Vitrina["Vitrina + TarjetaHelado + ModalDetalleHelado"]
        PanelPedido["PanelPedido"]
        Historia["NuestraHistoria"]
        Contacto["Contacto"]
        BotonWA["BotonFlotanteWhatsApp"]
        Footer["Footer"]
    end

    subgraph "context"
        PedidoContext["PedidoContext<br/>(useReducer del pedido)"]
    end

    subgraph "hooks"
        usePedido["usePedido"]
        useLocalStorage["useLocalStorage"]
        useHorario["useHorario"]
        useFiltroHelados["useFiltroHelados"]
    end

    subgraph "utils (funciones puras)"
        whatsappJs["whatsapp.js"]
        formatoJs["formato.js"]
        horarioJs["horario.js"]
    end

    subgraph "data"
        HeladosJson["helados.json"]
        NegocioJson["negocio.json"]
    end

    Header --> usePedido
    Hero --> useHorario
    Destacados --> HeladosJson
    Vitrina --> useFiltroHelados
    Vitrina --> usePedido
    Vitrina --> Modal
    Vitrina --> Chip
    PanelPedido --> usePedido
    PanelPedido --> Drawer
    PanelPedido --> Boton
    Historia --> NegocioJson
    Contacto --> useHorario
    Contacto --> NegocioJson
    BotonWA --> whatsappJs
    Footer --> NegocioJson

    usePedido --> PedidoContext
    usePedido --> useLocalStorage
    usePedido --> whatsappJs
    usePedido --> formatoJs
    useHorario --> horarioJs
    useHorario --> NegocioJson
    useFiltroHelados --> HeladosJson

    PedidoContext --> useLocalStorage
```

## Notas

- Las flechas de `components/dominio` hacia `hooks` son la única vía permitida de
  acceso a lógica de negocio: ningún componente de dominio llama directamente a
  `utils` sin pasar por un hook, excepto `BotonFlotanteWhatsApp`, que puede usar
  `whatsapp.js` de forma directa si no necesita estado del pedido (a confirmar en
  Frontend según si el botón flotante abre un chat genérico o replica el pedido).
- `components/ui` no aparece conectado a `hooks` ni a `data`: es intencional, refleja
  la restricción "los componentes `/ui` no conocen el dominio".
- `PedidoContext` es el único punto de verdad del estado del pedido; todos los
  componentes de dominio que necesitan leer o modificar el pedido lo hacen a través
  de `usePedido`, nunca accediendo al contexto directamente.
