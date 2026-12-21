import BandaEncabezado from '../components/secciones/BandaEncabezado.jsx'
import LaCarta from '../components/catalogo/LaCarta.jsx'
import EscogeComoLoQuieres from '../components/secciones/EscogeComoLoQuieres.jsx'
import TuPedido from '../components/secciones/TuPedido.jsx'
import BarraPedido from '../components/ui/BarraPedido.jsx'
import FotoArco from '../components/ui/FotoArco.jsx'
import helados from '../data/helados.json'
import { usePedido } from '../hooks/usePedido.js'
import estilos from './Menu.module.css'

/**
 * Vista Menú — docs/06-diseno.md §6.2, en el orden del documento (v4.0.0).
 *
 * El carrito vive aqui (hooks/usePedido) y baja por props a LaCarta, a
 * TuPedido y a la barra flotante: los tres necesitan el mismo estado a la vez.
 * Ya no hay filtro de categorias (los chips desaparecieron, §5.4): LaCarta
 * recibe el catalogo completo y se reparte solo por categoria.
 */
function Menu() {
  const pedido = usePedido()
  const hayPedido = pedido.total > 0

  return (
    <div className={hayPedido ? estilos.espacioBarra : undefined}>
      <BandaEncabezado
        vista="Menú"
        titulo="El menú"
        acento="de la casa"
        parrafo="Diez sabores de la casa y uno de temporada en edición limitada, todos con receta de familia. Escoge el tuyo y coordinamos tu pedido por WhatsApp."
        media={
          <FotoArco
            variante="apaisada"
            src="/img/real/vasitos-etiqueta.jpg"
            alt="Vasitos de helado artesanal con la etiqueta de La Receta del Abuelo"
            cargaDiferida={false}
          />
        }
      />

      <LaCarta sabores={helados} pedido={pedido} />
      <EscogeComoLoQuieres />
      <TuPedido pedido={pedido} sabores={helados} />

      {hayPedido && <BarraPedido total={pedido.total} />}
    </div>
  )
}

export default Menu
