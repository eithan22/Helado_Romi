import Boton from './Boton.jsx'
import estilos from './BarraPedido.module.css'

/**
 * Barra flotante del pedido — docs/06-diseno.md §5.7. Solo existe en el Menú y
 * solo mientras haya algo en el carrito (el padre decide si la monta).
 *
 * El conteo lleva aria-live="polite" (arregla el riesgo de accesibilidad del
 * §11.3 punto 2: antes aparecia y desaparecia del DOM sin avisar a un lector
 * de pantalla que el pedido cambio).
 *
 * @param {{ total: number }} props
 */
function BarraPedido({ total }) {
  const texto = `${total} ${total === 1 ? 'helado' : 'helados'} en tu pedido`

  return (
    <div className={estilos.barra} role="region" aria-label="Tu pedido">
      <p className={estilos.texto} aria-live="polite">
        {texto}
      </p>
      <Boton href="#tu-pedido">Ver mi pedido</Boton>
    </div>
  )
}

export default BarraPedido
