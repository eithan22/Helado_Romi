import BandaEncabezado from '../components/secciones/BandaEncabezado.jsx'
import ViasContacto from '../components/secciones/ViasContacto.jsx'
import FormularioContacto from '../components/secciones/FormularioContacto.jsx'
import PedidoEnTresPasos from '../components/secciones/PedidoEnTresPasos.jsx'
import estilos from './Contacto.module.css'

/**
 * Vista Contacto — docs/06-diseno.md §6.4.
 *
 * No lleva banda de llamada: ya es la pagina de contacto (§5.11). Por eso solo
 * tiene dos festones, y el ultimo bloque enlaza directo con el pie.
 */
function Contacto() {
  return (
    <>
      <BandaEncabezado
        vista="Contacto"
        titulo="Escríbenos y"
        acento="lo coordinamos"
        parrafo="Trabajamos por encargo. Nos dices qué quieres y para cuándo, y lo dejamos listo."
      />

      <section className="seccion">
        <div className={`contenedor ${estilos.rejilla}`}>
          <ViasContacto />
          <FormularioContacto />
        </div>
      </section>

      <PedidoEnTresPasos />
    </>
  )
}

export default Contacto
