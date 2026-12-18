import Feston from '../ui/Feston.jsx'
import estilos from './MisionVision.module.css'

/**
 * Misión y visión — docs/06-diseno.md §6.3.3.
 *
 * El cuerpo de las dos tarjetas va en Young Serif, no en Figtree: es la unica
 * excepcion deliberada de la escala (§3.4), para que se lean como declaracion
 * y no como texto corrido.
 */
const TARJETAS = [
  {
    titulo: 'Misión',
    texto:
      'Hacer helado artesanal fresco y sano, por encargo y en tandas pequeñas, con la receta de la familia: leche, fruta de verdad y nada en polvo, para que cada pedido sepa a hecho en casa.',
  },
  {
    titulo: 'Visión',
    texto:
      'Ser la heladería artesanal por encargo de referencia en Santo Domingo, reconocida por su sabor de casa y su trato familiar, y llevar la receta del Abuelo a más hogares sin cambiar la forma en que se hace.',
  },
]

function MisionVision() {
  return (
    <>
      {/* Anuncia la seccion rosa que viene (§4.2) */}
      <Feston color="var(--rosa)" />

      <section className={`seccion ${estilos.seccionRosa}`}>
        <div className="contenedor">
          <h2 className={estilos.titulo}>
            Misión y <em className={estilos.it}>visión</em>
          </h2>

          <ul className={estilos.tarjetas}>
            {TARJETAS.map((tarjeta) => (
              <li key={tarjeta.titulo} className={estilos.tarjeta}>
                <h3 className={estilos.tituloTarjeta}>{tarjeta.titulo}</h3>
                <p className={estilos.texto}>{tarjeta.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

export default MisionVision
