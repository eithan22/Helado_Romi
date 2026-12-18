import Boton from '../ui/Boton.jsx'
import FotoArco from '../ui/FotoArco.jsx'
import Polaroid from '../ui/Polaroid.jsx'
import estilos from './Hero.module.css'

/**
 * Hero de Inicio — docs/06-diseno.md §6.1.1
 *
 * ALCANCE DE ESTA PIEZA: estructura, texto literal y estilo en reposo/hover/foco.
 * Deliberadamente NO incluye:
 *   - las animaciones de entrada (f-foto, f-polaroid, escalonado .a1-.a5, §4.5)
 *   - el circulo rosa decorativo .hero::before: el diseno lo tiene en
 *     display:none, asi que no existe (§6.1.1, ultima vinneta)
 */
function Hero() {
  return (
    <section className={estilos.hero}>
      <div className={`contenedor ${estilos.rejilla}`}>
        {/* El texto va primero en el DOM: en <=900px la rejilla pasa a una
            columna y queda arriba sin necesidad de reordenar nada (§6.1.1) */}
        <div>
          <h1 className={estilos.titular}>
            Helados hechos con la <em className={estilos.it}>receta</em> del
            Abuelo
          </h1>

          <p className={estilos.sub}>
            Nuestra pasión es hacer el helado más fresco y más sano, tanda por
            tanda, con la receta que el Abuelo Chío lleva años repitiendo.
          </p>

          <div className={estilos.acciones}>
            <Boton to="/menu">Ver el menú</Boton>
            <Boton to="/contacto" variante="enlace">
              Pedir por WhatsApp
            </Boton>
          </div>
        </div>

        {/* El padding inferior e izquierdo del marco es el hueco de la polaroid */}
        <div className={estilos.marco}>
          {/* shortcut: placeholders vectoriales en lugar de las fotos reales
              (vasitos con etiqueta y el Abuelo con gorra, §7). Se reemplazan al
              cerrar P-13/P-18; los alt ya son los definitivos. */}
          <FotoArco
            src="/img/helados/fresa.svg"
            alt="Vasitos de helado artesanal con la etiqueta de La Receta del Abuelo"
            cargaDiferida={false}
          />

          <Polaroid
            className={estilos.polaroid}
            src="/img/historia/tia.svg"
            alt="El Abuelo Chío con su gorra y la camiseta de La Receta del Abuelo"
            pie="el Abuelo Chío"
          />
        </div>
      </div>
    </section>
  )
}

export default Hero
