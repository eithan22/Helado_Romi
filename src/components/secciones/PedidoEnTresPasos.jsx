import Feston from '../ui/Feston.jsx'
import Pasos from '../ui/Pasos.jsx'
import estilos from './PedidoEnTresPasos.module.css'

/**
 * "Tu pedido en tres pasos" — docs/06-diseno.md §6.4.4 y §5.9.
 *
 * Los pasos 2 y 3 son casi iguales a los de Inicio (el 1 cambia); el documento
 * los deja como textos propios de cada vista, no como un dato compartido
 * (§6.4.4 lo marca como "merece la pena unificarlos", pendiente aparte).
 *
 * Unico sitio del sitio con el conector punteado entre pasos (§5.9).
 */
const PASOS = [
  {
    titulo: 'Eliges y nos escribes',
    texto: 'Eliges tus sabores en el menú y nos envías el pedido por WhatsApp.',
  },
  {
    titulo: 'Coordinamos tu pedido',
    texto:
      'Confirmamos sabores, cantidades y precio, y te decimos cuándo te lo llevamos. Si es para una ocasión, la armamos contigo.',
  },
  {
    titulo: 'Te lo llevamos',
    texto:
      'Agendamos la entrega para que tus helados lleguen congeladitos y listos para disfrutar.',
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

          <Pasos pasos={PASOS} conector />
        </div>
      </section>
    </>
  )
}

export default PedidoEnTresPasos
