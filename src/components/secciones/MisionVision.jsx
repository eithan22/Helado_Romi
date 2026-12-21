import Feston from '../ui/Feston.jsx'
import estilos from './MisionVision.module.css'

/**
 * Misión y visión — docs/06-diseno.md §6.3.4 (v4.0.0). Perdió las tarjetas con
 * sombra de la v3.0.0: ahora es la misma tira de 2 columnas con filete central
 * que ya usan EscogeComoLoQuieres y LoQueNoCambia.
 *
 * El cuerpo va en Young Serif, no en Figtree: es la unica excepcion deliberada
 * de la escala (§3.4), para que se lea como declaracion y no como texto corrido.
 */
const ITEMS = [
  {
    titulo: 'Misión',
    texto:
      'Hacer helados artesanales cremosos y con sabor dominicano, por encargo y con la receta de la familia, para que cada pedido sepa a hecho en casa.',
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
      {/* El bloque anterior (Lo que no cambia) es crema: envolver el feston
          en ese fondo o quedaria una franja clara de 22px (§2.2 regla 6) */}
      <div style={{ backgroundColor: 'var(--crema)' }}>
        <Feston color="var(--rosa)" />
      </div>

      <section className={`seccion ${estilos.seccionRosa}`}>
        <div className="contenedor">
          <h2 className={estilos.titulo}>
            Misión y <em className={estilos.it}>visión</em>
          </h2>

          <ul className={estilos.mv}>
            {ITEMS.map((item) => (
              <li key={item.titulo} className={estilos.item}>
                <h3 className={estilos.itemTitulo}>{item.titulo}</h3>
                <p className={estilos.texto}>{item.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

export default MisionVision
