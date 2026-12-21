import estilos from './BarraAviso.module.css'

/**
 * Barra de aviso superior — docs/06-diseno.md §5.1 (v4.0.0). Franja vino fija
 * encima del header, con el recordatorio de "por encargo" y el WhatsApp.
 *
 * No es sticky: se desplaza fuera de vista con el primer scroll (el header de
 * abajo es el que se queda pegado).
 */
function BarraAviso() {
  return (
    <div className={estilos.aviso}>
      <div className={`contenedor ${estilos.interior}`}>
        <span>
          <b>Pedidos por encargo</b> · agenda el tuyo con tiempo
        </span>
        <span>
          WhatsApp <b>829-598-0857</b>
        </span>
      </div>
    </div>
  )
}

export default BarraAviso
