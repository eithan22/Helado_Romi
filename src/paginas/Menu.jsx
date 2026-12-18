import { useState } from 'react'

import BandaEncabezado from '../components/secciones/BandaEncabezado.jsx'
import FiltroCategorias from '../components/catalogo/FiltroCategorias.jsx'
import LaCarta from '../components/catalogo/LaCarta.jsx'
import ArmaTuTanda from '../components/secciones/ArmaTuTanda.jsx'
import TresFormas from '../components/secciones/TresFormas.jsx'
import BandaLlamada from '../components/secciones/BandaLlamada.jsx'
import helados from '../data/helados.json'
import { FILTRO_TODOS } from '../config.js'

/**
 * Vista Menú — docs/06-diseno.md §6.2, en el orden del documento.
 *
 * El filtro vive aqui y no dentro de los chips porque gobierna a su hermano:
 * los chips dicen que categoria, la carta la pinta.
 */
function Menu() {
  const [categoria, setCategoria] = useState(FILTRO_TODOS)

  const visibles =
    categoria === FILTRO_TODOS
      ? helados
      : helados.filter((sabor) => sabor.categoria === categoria)

  return (
    <>
      <BandaEncabezado
        vista="Menú"
        titulo="El menú"
        acento="de la casa"
        parrafo="Diez sabores, todos hechos por tandas pequeñas. Escoge el tuyo y lo coordinamos por WhatsApp."
      >
        <FiltroCategorias activa={categoria} onCambiar={setCategoria} />
      </BandaEncabezado>

      <LaCarta sabores={visibles} />
      <ArmaTuTanda />
      <TresFormas />

      <BandaLlamada
        titulo="¿Ya sabes"
        acento="cuál quieres?"
        parrafo="Dinos el sabor, la cantidad y para cuándo. Te respondemos por WhatsApp."
        fondoPrevio="var(--crema)"
      />
    </>
  )
}

export default Menu
