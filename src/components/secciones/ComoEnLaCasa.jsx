import FotoArco from '../ui/FotoArco.jsx'
import Feston from '../ui/Feston.jsx'
import estilos from './ComoEnLaCasa.module.css'

/**
 * "Tanda por tanda, como en la casa" — docs/06-diseno.md §6.1.4.
 *
 * Sección rosa entre dos festones: el de entrada lo pone Favoritos (necesita el
 * pastel del sabor activo); el de salida lo pone esta sección.
 */
const PUNTOS = [
  {
    romano: 'i.',
    titulo: 'Solo por encargo',
    texto: 'No hay vitrina parada: cada pedido se agenda con tiempo.',
  },
  {
    romano: 'ii.',
    titulo: 'Once sabores',
    texto: 'Diez sabores de la casa y uno de temporada en edición limitada.',
  },
  {
    romano: 'iii.',
    titulo: 'Hecho como en casa',
    texto: 'Cremosos, deliciosos y con ingredientes de calidad.',
  },
]

function ComoEnLaCasa() {
  return (
    <>
      <section className={`seccion ${estilos.seccionRosa}`}>
        <div className={`contenedor ${estilos.rejilla}`}>
          <FotoArco
            className={estilos.foto}
            src="/img/real/coco-con-leche.jpg"
            alt="Vasitos recién tapados, listos para entregar"
          />

          <div>
            <h2 className={estilos.titulo}>
              Tanda por tanda, <em className={estilos.it}>como en la casa</em>
            </h2>

            <p className={estilos.apoyo}>
              Sabores únicos y cremosos, ingredientes de calidad y receta de
              familia. Si no sabe como en casa, no sale de la cocina.
            </p>

            <ul className={estilos.puntos}>
              {PUNTOS.map((punto) => (
                <li key={punto.romano} className={estilos.punto}>
                  <span className={estilos.romano} aria-hidden="true">
                    {punto.romano}
                  </span>
                  <div>
                    <h3 className={estilos.puntoTitulo}>{punto.titulo}</h3>
                    <p className={estilos.puntoTexto}>{punto.texto}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Cierra la sección rosa hacia el fondo leche de la siguiente (§4.2) */}
      <Feston color="var(--rosa)" variante="abajo" />
    </>
  )
}

export default ComoEnLaCasa
