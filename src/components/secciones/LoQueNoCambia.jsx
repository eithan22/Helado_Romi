import Feston from '../ui/Feston.jsx'
import estilos from './LoQueNoCambia.module.css'

/**
 * "Lo que no cambia" — docs/06-diseno.md §6.3.3 (v4.0.0, sección nueva de
 * Nosotros). Tira de 3 columnas con filete vertical, igual que
 * EscogeComoLoQuieres pero con un número grande en itálica (01/02/03,
 * decorativo: el contenido real va en el h3).
 */
const VALORES = [
  {
    numero: '01',
    titulo: 'Ingredientes de calidad',
    texto:
      'Cremosos, deliciosos y hechos como en casa. Lo que lleva la receta es lo que pruebas.',
  },
  {
    numero: '02',
    titulo: 'Tandas pequeñas',
    texto: 'Preparamos poco y con calma. Si no sabe como en casa, no sale.',
  },
  {
    numero: '03',
    titulo: 'Por encargo, sin prisa',
    texto:
      'Agendas tu pedido con tiempo y te lo entregamos congeladito y listo para disfrutar.',
  },
]

function LoQueNoCambia() {
  return (
    <>
      {/* Anuncia la seccion crema: el bloque anterior (La historia) es leche,
          asi que no hace falta envolver el feston en nada (§4.2) */}
      <Feston color="var(--crema)" />

      <section className={`seccion ${estilos.seccionCrema}`}>
        <div className="contenedor">
          <h2 className={estilos.titulo}>
            Lo que <em className={estilos.it}>no cambia</em>
          </h2>

          <ul className={estilos.valores}>
            {VALORES.map((valor) => (
              <li key={valor.numero} className={estilos.valor}>
                <span className={estilos.numero} aria-hidden="true">
                  {valor.numero}
                </span>
                <h3 className={estilos.valorTitulo}>{valor.titulo}</h3>
                <p className={estilos.valorTexto}>{valor.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

export default LoQueNoCambia
