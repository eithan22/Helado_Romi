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
    texto: 'No hay vitrina parada: se bate cuando nos escribes.',
  },
  {
    romano: 'ii.',
    titulo: 'Diez sabores fijos',
    texto: 'Todo el año, más los especiales que nos pidas con tiempo.',
  },
  {
    romano: 'iii.',
    titulo: 'Nada en polvo',
    texto: 'Sin colorantes, sin saborizantes, sin mezclas. Leche y fruta.',
  },
]

function ComoEnLaCasa() {
  return (
    <>
      <section className={`seccion ${estilos.seccionRosa}`}>
        <div className={`contenedor ${estilos.rejilla}`}>
          <div className={estilos.arco}>
            {/* shortcut: placeholder vectorial. La foto real es de vasitos
                recién tapados (§7); se reemplaza al cerrar P-18. */}
            <img
              src="/img/helados/coco.svg"
              alt="Vasitos recién tapados, listos para entregar"
              width="400"
              height="500"
              loading="lazy"
            />
          </div>

          <div>
            <h2 className={estilos.titulo}>
              Tanda por tanda, <em className={estilos.it}>como en la casa</em>
            </h2>

            <p className={estilos.apoyo}>
              Diez sabores fijos, fruta de verdad y nada de fórmulas raras. Si no
              sabe como en casa, no sale de la cocina.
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
