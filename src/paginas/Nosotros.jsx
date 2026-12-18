import BandaEncabezado from '../components/secciones/BandaEncabezado.jsx'
import LaHistoria from '../components/secciones/LaHistoria.jsx'
import MisionVision from '../components/secciones/MisionVision.jsx'
import BandaLlamada from '../components/secciones/BandaLlamada.jsx'

/**
 * Vista Nosotros — docs/06-diseno.md §6.3. La vista mas corta: cuatro bloques.
 *
 * Los tres festones los traen las propias secciones: el de salida de la banda
 * de encabezado, el de entrada de Misión y visión, y el de la banda de llamada.
 */
function Nosotros() {
  return (
    <>
      <BandaEncabezado
        vista="Nosotros"
        titulo="La familia detrás"
        acento="de cada tanda"
        parrafo="Una receta de casa, un abuelo con mucho humor y helado hecho sin prisa en Santo Domingo."
      />

      <LaHistoria />
      <MisionVision />

      <BandaLlamada
        titulo="Prueba la receta"
        acento="del Abuelo"
        parrafo="Escríbenos con los sabores que te llamen la atención y te preparamos tu primera tanda."
        fondoPrevio="var(--rosa)"
      />
    </>
  )
}

export default Nosotros
