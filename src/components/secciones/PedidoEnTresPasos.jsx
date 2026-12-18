import Feston from '../ui/Feston.jsx'
import Pasos from '../ui/Pasos.jsx'
import estilos from './PedidoEnTresPasos.module.css'

/**
 * "Tu pedido en tres pasos" — docs/06-diseno.md §6.4.3 y §5.9.
 *
 * Los pasos 2 y 3 son LITERALMENTE los mismos de Inicio; el 1 cambia.
 * Si editas alguno de los dos ultimos, edita tambien ComoTeLlega.jsx.
 */
const PASOS = [
  {
    titulo: 'Nos escribes',
    texto: 'Nos dices qué sabores quieres, cuántos y para cuándo los necesitas.',
  },
  {
    titulo: 'Coordinamos la tanda',
    texto: 'Confirmamos disponibilidad y precio. Si es para una ocasión, la armamos contigo.',
  },
  {
    titulo: 'Lo recoges o te lo llevamos',
    texto:
      'Acordamos entrega o recogida según tu zona, y te avisamos cuando esté listo y bien frío.',
  },
]

function PedidoEnTresPasos() {
  return (
    <>
      {/* Anuncia la seccion crema que viene (§4.2) */}
      <Feston color="var(--crema)" />

      <section className={`seccion ${estilos.seccionCrema}`}>
        <div className="contenedor">
          <h2 className={estilos.titulo}>
            Tu pedido en <em className={estilos.it}>tres pasos</em>
          </h2>

          <Pasos pasos={PASOS} />
        </div>
      </section>
    </>
  )
}

export default PedidoEnTresPasos
