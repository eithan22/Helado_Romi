import { Link } from 'react-router-dom'

import { CATEGORIAS } from '../../config.js'
import estilos from './LaCarta.module.css'

/**
 * La carta — docs/06-diseno.md §5.5, §5.7 y §6.2.3. En la Version final NO hay
 * rejilla de tarjetas de producto: el catalogo es una hoja con filas.
 *
 * Grupo y fila viven en el mismo archivo porque comparten CSS (la linea
 * punteada, el hover y el estado agotado). Si la fila crece, se parte.
 */
const ROTULOS = {
  frutales: 'Frutales',
  cremosos: 'Cremosos',
  especiales: 'Especiales',
}

function Fila({ sabor }) {
  const agotado = !sabor.disponible
  const accion = agotado ? 'Avísame cuando vuelva' : 'Pedir'

  return (
    <li>
      <Link
        className={`${estilos.fila} ${agotado ? estilos.agotada : ''}`}
        to="/contacto"
        // El enlace se nombra solo; por eso la miniatura va con alt="" (§7)
        aria-label={`${sabor.nombre}, RD$${sabor.precio}. ${accion}`}
      >
        <img
          className={estilos.mini}
          src={sabor.imagen}
          alt=""
          width="84"
          height="84"
          loading="lazy"
        />

        <div>
          <p className={estilos.lineaNombre}>
            <span className={estilos.nombre}>{sabor.nombre}</span>
            {/* El gesto de carta de restaurante de toda la vida (§5.5) */}
            <span className={estilos.puntos} aria-hidden="true" />
            <span className={estilos.precio}>{`RD$${sabor.precio}`}</span>
          </p>

          <p className={estilos.descripcion}>{sabor.descripcion}</p>

          <p className={estilos.pie}>
            {sabor.etq && <span className={estilos.etiqueta}>{sabor.etq}</span>}
            <span className={estilos.accion} aria-hidden="true">
              {accion} →
            </span>
          </p>
        </div>
      </Link>
    </li>
  )
}

/** @param {{ sabores: Array<object> }} props — ya filtrados por la pagina */
function LaCarta({ sabores }) {
  // Orden fijo Frutales -> Cremosos -> Especiales, el de config.CATEGORIAS.
  // Al filtrar, los grupos vacios desaparecen solos.
  const grupos = CATEGORIAS.map((categoria) => ({
    categoria,
    sabores: sabores.filter((sabor) => sabor.categoria === categoria),
  })).filter((grupo) => grupo.sabores.length > 0)

  return (
    <section className={estilos.seccion}>
      <div className="contenedor">
        <div className={estilos.papel}>
          <div className={estilos.cabecera}>
            <h2 className={estilos.titulo}>La carta</h2>
            <p className={estilos.subtitulo}>Precios por vasito de 8 onzas</p>
          </div>

          {grupos.map((grupo) => (
            <div key={grupo.categoria} className={estilos.grupo}>
              <h3 className={estilos.tituloGrupo}>{ROTULOS[grupo.categoria]}</h3>
              <ul>
                {grupo.sabores.map((sabor) => (
                  <Fila key={sabor.id} sabor={sabor} />
                ))}
              </ul>
            </div>
          ))}

          <p className={estilos.pieHoja}>
            Todo se hace por tandas pequeñas, sin colorantes ni mezclas en polvo.
          </p>
        </div>
      </div>
    </section>
  )
}

export default LaCarta
