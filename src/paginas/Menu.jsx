import { useState } from 'react'

import BandaEncabezado from '../components/secciones/BandaEncabezado.jsx'
import LaCarta from '../components/catalogo/LaCarta.jsx'
import AgregarSabor from '../components/catalogo/AgregarSabor.jsx'
import PanelPedido from '../components/catalogo/PanelPedido.jsx'
import EscogeComoLoQuieres from '../components/secciones/EscogeComoLoQuieres.jsx'
import BarraPedido from '../components/ui/BarraPedido.jsx'
import FotoArco from '../components/ui/FotoArco.jsx'
import helados from '../data/helados.json'
import { usePedido } from '../hooks/usePedido.js'
import estilos from './Menu.module.css'

/**
 * Vista Menú — docs/06-diseno.md §6.2 (v4.2.0: hoja de opciones + carrito
 * lateral, reemplaza a la sección "Tu pedido").
 *
 * El carrito vive aqui (hooks/usePedido) y baja por props a LaCarta, a la
 * barra flotante, a la hoja de opciones y al carrito lateral: todos necesitan
 * el mismo estado a la vez. `saborAbierto` y `cestaAbierta` son de esta vista:
 * deciden si se montan AgregarSabor/PanelPedido (solo existen mientras estan
 * abiertos, ver hooks/useDialogoModal.js).
 */
function Menu() {
  const pedido = usePedido()
  const hayPedido = pedido.total > 0
  const [saborAbierto, setSaborAbierto] = useState(null)
  const [cestaAbierta, setCestaAbierta] = useState(false)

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

      <LaCarta sabores={helados} pedido={pedido} onAbrir={setSaborAbierto} />
      <EscogeComoLoQuieres />

      {hayPedido && (
        <BarraPedido pedido={pedido} onAbrir={() => setCestaAbierta(true)} />
      )}

      {saborAbierto && (
        <AgregarSabor
          sabor={saborAbierto}
          pedido={pedido}
          onCerrar={() => setSaborAbierto(null)}
        />
      )}

      {cestaAbierta && (
        <PanelPedido
          pedido={pedido}
          sabores={helados}
          onCerrar={() => setCestaAbierta(false)}
        />
      )}
    </div>
  )
}

export default Menu
