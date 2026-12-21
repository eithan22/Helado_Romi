import Boton from './Boton.jsx'
import { formatearPresentaciones } from '../../utils/pedido.js'
import estilos from './BarraPedido.module.css'

/**
 * Barra flotante del pedido — docs/06-diseno.md §5.7 (v4.2.0). Solo existe en
 * el Menú y solo mientras haya algo en el carrito (el padre decide si la
 * monta). Abre el carrito lateral (PanelPedido); ya no enlaza a un ancla.
 *
 * @param {{ pedido: object, onAbrir: () => void }} props
 */
function BarraPedido({ pedido, onAbrir }) {
  const entradas = Object.entries(pedido.cantidades)
  const vasitos = entradas
    .filter(([clave]) => clave.endsWith('|v'))
    .reduce((suma, [, cantidad]) => suma + cantidad, 0)
  const funditas = entradas
    .filter(([clave]) => clave.endsWith('|f'))
    .reduce((suma, [, cantidad]) => suma + cantidad, 0)

  return (
    <div className={estilos.barra} role="region" aria-label="Mi pedido">
      <p className={estilos.texto} aria-live="polite">
        <span>Mi pedido</span>
        <b>{formatearPresentaciones(vasitos, funditas)}</b>
      </p>
      <Boton onClick={onAbrir}>Ver mi pedido</Boton>
    </div>
  )
}

export default BarraPedido
