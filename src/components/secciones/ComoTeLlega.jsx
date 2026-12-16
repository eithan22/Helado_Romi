import estilos from './ComoTeLlega.module.css'

/**
 * "Del congelador de casa a tus manos" — docs/06-diseno.md §6.1.5 y §5.9.
 *
 * Los tres pasos son los mismos de Contacto (§5.9). Se quedan locales hasta que
 * Contacto exista: ahí se mueven a ui/Pasos.jsx sin cambiar una coma.
 */
const PASOS = [
  {
    titulo: 'Nos escribes',
    texto: 'Por WhatsApp o Instagram. Nos dices qué sabores quieres, cuántos y para cuándo.',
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

function ComoTeLlega() {
  return (
    <section className="seccion">
      <div className="contenedor">
        <div className={estilos.cabecera}>
          <h2 className={estilos.titulo}>
            Del congelador de casa <em className={estilos.it}>a tus manos</em>
          </h2>
          <p className={estilos.apoyo}>
            No tenemos local de venta al paso. Todo se prepara por encargo, así
            que siempre te llega recién hecho.
          </p>
        </div>

        {/* <ol> porque el orden de los tres pasos es el contenido (§5.9) */}
        <ol className={estilos.pasos}>
          {PASOS.map((paso, i) => (
            <li key={paso.titulo} className={estilos.paso}>
              <span className={estilos.numero} aria-hidden="true">
                {i + 1}
              </span>
              <h3 className={estilos.pasoTitulo}>{paso.titulo}</h3>
              <p className={estilos.pasoTexto}>{paso.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default ComoTeLlega
