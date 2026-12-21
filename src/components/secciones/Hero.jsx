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
            Helados artesanales, cremosos y con sabor a casa, hechos por
            encargo con la receta de familia que el Abuelo Chío lleva años
            repitiendo.
          </p>

          <div className={estilos.acciones}>
            <Boton to="/menu">Ver el menú</Boton>
            <Boton to="/menu#tu-pedido" variante="enlace">
              Hacer mi pedido
            </Boton>
          </div>
        </div>

        {/* El padding inferior del marco es el hueco donde cuelga la polaroid
            (v4.0.0: ya no se superpone al arco, va debajo, §4.3/§4.4) */}
        <div className={estilos.marco}>
          {/* Fotos reales del canvas (§7) */}
          <FotoArco
            variante="apaisada"
            src="/img/real/vasitos-etiqueta.jpg"
            alt="Vasitos de helado artesanal con la etiqueta de La Receta del Abuelo"
            cargaDiferida={false}
          />

          <Polaroid
            className={estilos.polaroid}
            src="/img/real/abuelo-gorra.jpg"
            alt="El Abuelo Chío con su gorra y la camiseta de La Receta del Abuelo"
            pie="el Abuelo Chío"
          />
        </div>
      </div>
    </section>
  )
}

export default Hero
