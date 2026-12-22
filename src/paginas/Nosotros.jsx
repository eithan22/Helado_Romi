import BandaEncabezado from '../components/secciones/BandaEncabezado.jsx'
import FotoArco from '../components/ui/FotoArco.jsx'
import Polaroid from '../components/ui/Polaroid.jsx'
import LaHistoria from '../components/secciones/LaHistoria.jsx'
import LoQueNoCambia from '../components/secciones/LoQueNoCambia.jsx'
import MisionVision from '../components/secciones/MisionVision.jsx'
import BandaLlamada from '../components/secciones/BandaLlamada.jsx'
import Boton from '../components/ui/Boton.jsx'
import estilos from './Nosotros.module.css'

/**
 * Vista Nosotros — docs/06-diseno.md §6.3 (v4.0.0). Cinco bloques, no cuatro:
 * se agregó "Lo que no cambia" entre La historia y Misión y visión.
 *
 * Los festones los traen las propias secciones (el de salida de la banda de
 * encabezado, el de "Lo que no cambia", el de Misión y visión, y el de la
 * banda de llamada).
 */
function Nosotros() {
  return (
    <>
      <BandaEncabezado
        vista="Nosotros"
        titulo="La familia detrás"
        acento="de cada tanda"
        parrafo="Una receta de familia, un abuelo con mucho humor y helado artesanal con sabor dominicano, hecho en Santo Domingo."
        accion={
          <Boton to="/menu" variante="enlace">
            Ver el menú
          </Boton>
        }
        media={
          // El padding del marco reserva el hueco donde la polaroid se
          // superpone a la esquina inferior izquierda del arco.
          // Fotos reales del canvas (§7)
          <div className={estilos.marco}>
            <FotoArco
              variante="apaisada"
              src="/img/real/vasitos-etiqueta.jpg"
              alt="Vasitos de helado artesanal con la etiqueta de La Receta del Abuelo"
            />
            <Polaroid
              className={estilos.polaroid}
              src="/img/real/abuelo-gorra.jpg"
              alt="El Abuelo Chío con su gorra"
              pie="el Abuelo Chío"
            />
          </div>
        }
      />

      <LaHistoria />
      <LoQueNoCambia />
      <MisionVision />

      <BandaLlamada
        titulo="Prueba la receta"
        acento="del Abuelo"
        parrafo="Elige tus sabores en el menú y haz tu primer pedido."
        fondoPrevio="var(--rosa)"
      />
    </>
  )
}

export default Nosotros
