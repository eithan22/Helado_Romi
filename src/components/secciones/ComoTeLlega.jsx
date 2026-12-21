import Pasos from '../ui/Pasos.jsx'
import estilos from './ComoTeLlega.module.css'

/**
 * "Del congelador de casa a tus manos" — docs/06-diseno.md §6.1.5 y §5.9.
 *
 * Los pasos 2 y 3 son casi iguales a los de Contacto (§6.4.4); el documento
 * los deja como textos propios de cada vista (ver nota de unificacion ahi).
 */
const PASOS = [
  {
    titulo: 'Nos escribes',
    texto: 'Eliges tus sabores en el menú y nos envías el pedido por WhatsApp.',
  },
  {
    titulo: 'Coordinamos tu pedido',
    texto: 'Confirmamos sabores, cantidades y precio. Si es para una ocasión, la armamos contigo.',
  },
  {
    titulo: 'Te lo llevamos',
    texto: 'Agendamos la entrega para que lleguen congeladitos y listos para disfrutar.',
  },
]

function ComoTeLlega() {
  return (
    <section className="seccion">
      <div className="contenedor">
        <div className={estilos.cabecera}>
          <h2 className={estilos.titulo}>
            Del congelador de casa <em className={estilos.it}>a tus manos</em>
          </h2>
          <p className={estilos.apoyo}>
            Todo se prepara por encargo, y cada entrega se agenda con tiempo
            para que tus helados lleguen congeladitos.
          </p>
        </div>

        <Pasos pasos={PASOS} />
      </div>
    </section>
  )
}

export default ComoTeLlega
