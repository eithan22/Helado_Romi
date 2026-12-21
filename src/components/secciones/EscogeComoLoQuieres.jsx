import Feston from '../ui/Feston.jsx'
import estilos from './EscogeComoLoQuieres.module.css'

/**
 * "Escoge cómo lo quieres" — docs/06-diseno.md §6.2.4bis (v4.0.0). Reemplaza a
 * "Tres formas de llevártelo": mismos tres formatos en una tira con filetes,
 * pero sin precio (el tamaño y el precio se confirman por WhatsApp, §6.2.6) y
 * sobre fondo --rosa (antes --crema).
 */
const FORMATOS = [
  {
    nombre: 'En vasito',
    texto: 'Con la etiqueta de La Receta del Abuelo.',
  },
  {
    nombre: 'En fundita',
    texto: 'También con la etiqueta de La Receta del Abuelo.',
  },
  {
    nombre: 'Para tus fiestas',
    texto: 'Márcalo en tu pedido y agenda con tiempo; te llega congeladito.',
  },
]

function EscogeComoLoQuieres() {
  return (
    <>
      {/* Anuncia la seccion rosa: la ultima categoria de LaCarta (Especiales)
          termina en leche, asi que no hace falta envolver el feston (§2.2) */}
      <Feston color="var(--rosa)" />

      <section className={`seccion ${estilos.seccionRosa}`}>
        <div className="contenedor">
          <div className={estilos.cabecera}>
            <h2 className={estilos.titulo}>
              Escoge cómo <em className={estilos.it}>lo quieres</em>
            </h2>
            <p className={estilos.apoyo}>
              Se pide por encargo. Eliges vasito o fundita por cada sabor, y el
              tamaño y el precio te los confirmamos por WhatsApp.
            </p>
          </div>

          <ul className={estilos.formatos}>
            {FORMATOS.map((formato) => (
              <li key={formato.nombre} className={estilos.formato}>
                <h3 className={estilos.nombre}>{formato.nombre}</h3>
                <p className={estilos.texto}>{formato.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

export default EscogeComoLoQuieres
