import Hero from '../components/secciones/Hero.jsx'
import CintaSabores from '../components/secciones/CintaSabores.jsx'
import Favoritos from '../components/secciones/Favoritos.jsx'
import ComoEnLaCasa from '../components/secciones/ComoEnLaCasa.jsx'
import ComoTeLlega from '../components/secciones/ComoTeLlega.jsx'
import BandaLlamada from '../components/secciones/BandaLlamada.jsx'

/**
 * Vista Inicio — docs/06-diseno.md §6.1, en el orden exacto del documento.
 *
 * Los festones no aparecen aqui: cada seccion trae el suyo, porque dos de los
 * tres dependen de datos internos de la seccion (el pastel del sabor activo) o
 * son obligatorios para ella en las tres vistas (el de la banda de llamada).
 */
function Inicio() {
  return (
    <>
      <Hero />
      <CintaSabores />
      <Favoritos />
      <ComoEnLaCasa />
      <ComoTeLlega />
      <BandaLlamada
        titulo="¿Lo quieres para"
        acento="este fin de semana?"
        parrafo="Escríbenos con los sabores y la cantidad, y lo coordinamos. Para tandas grandes, avísanos con 24 horas."
      />
    </>
  )
}

export default Inicio
