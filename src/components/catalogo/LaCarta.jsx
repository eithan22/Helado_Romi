import { useState } from 'react'

import { CATEGORIAS } from '../../config.js'
import Stepper from '../ui/Stepper.jsx'
import estilos from './LaCarta.module.css'

/**
 * La carta — docs/06-diseno.md §5.5 y §6.2.3 (v4.0.0). Ya no es una sola hoja
 * de papel con filas: son tres secciones por categoría (Frutales → Cremosos →
 * Especiales, el orden fijo de config.CATEGORIAS), cada una con una foto
 * grande que cambia según qué sabor tiene el foco, y su lista al lado.
 *
 * Recibe el catálogo completo (ya no filtrado por chips, que desaparecieron)
 * más `pedido` (de hooks/usePedido): cada fila agrega/quita del carrito.
 */
const INFO_GRUPO = {
  frutales: {
    titulo: 'Frutales',
    bajada: 'Sabores de fruta hechos helado artesanal.',
    forma: 'arco',
    fondo: 'leche',
    invertido: false,
  },
  cremosos: {
    titulo: 'Cremosos',
    bajada: 'Cremosos, con receta de familia.',
    forma: 'arco',
    fondo: 'crema',
    invertido: true,
  },
  especiales: {
    titulo: 'Especiales',
    bajada: 'Combinaciones de la casa y sabores de temporada.',
    forma: 'rectangulo',
    fondo: 'leche',
    invertido: false,
  },
}

function Fila({ sabor, seleccionada, onSeleccionar, cantidad, onAgregar, onQuitar }) {
  return (
    <li className={`${estilos.fila} ${seleccionada ? estilos.filaOn : ''}`}>
      {/* Controla la foto de la categoria; es un boton real, no un <li> con
          tabindex envolviendo a otro control (arreglo de accesibilidad de
          06-diseno.md §11.2 punto 2) */}
      <button
        type="button"
        className={estilos.filaBoton}
        onMouseEnter={onSeleccionar}
        onFocus={onSeleccionar}
        onClick={onSeleccionar}
      >
        <span className={estilos.filaLinea}>
          <span className={estilos.nombre}>{sabor.nombre}</span>
          {sabor.etq && <span className={estilos.etiqueta}>{sabor.etq}</span>}
        </span>
        <p className={estilos.descripcion}>{sabor.descripcion}</p>
      </button>

      <div className={estilos.accion}>
        {cantidad > 0 ? (
          <>
            <Stepper
              nombre={sabor.nombre}
              cantidad={cantidad}
              onMas={onAgregar}
              onMenos={onQuitar}
            />
            <span className={estilos.ok}>En tu pedido</span>
          </>
        ) : (
          <button type="button" className={estilos.pedir} onClick={onAgregar}>
            Agregar al pedido <b aria-hidden="true">+</b>
          </button>
        )}
      </div>
    </li>
  )
}

function Grupo({ info, sabores, pedido }) {
  const [seleccionado, setSeleccionado] = useState(sabores[0].id)
  const activo = sabores.find((sabor) => sabor.id === seleccionado) ?? sabores[0]

  return (
    <section
      className={`${estilos.cat} ${info.fondo === 'crema' ? estilos.catAlt : ''}`}
    >
      <div className={`contenedor ${estilos.catIn}`}>
        <div
          className={`${estilos.fotos} ${info.invertido ? estilos.fotosInv : ''}`}
          aria-hidden="true"
        >
          <div className={info.forma === 'rectangulo' ? estilos.marcoRecto : estilos.marcoArco}>
            {sabores.map((sabor) => (
              <img
                key={sabor.id}
                className={`${estilos.img} ${sabor.id === seleccionado ? estilos.imgOn : ''}`}
                src={sabor.imagen}
                alt=""
              />
            ))}
          </div>
          <p className={estilos.leyenda}>
            {activo.num} · {activo.nombre}
          </p>
        </div>

        <div className={estilos.txt}>
          <h2 className={estilos.h2}>{info.titulo}</h2>
          <p className={estilos.bajada}>{info.bajada}</p>

          <ul className={estilos.lista}>
            {sabores.map((sabor) => (
              <Fila
                key={sabor.id}
                sabor={sabor}
                seleccionada={sabor.id === seleccionado}
                onSeleccionar={() => setSeleccionado(sabor.id)}
                cantidad={pedido.cantidadDeSabor(sabor.id)}
                onAgregar={() => pedido.agregarSabor(sabor.id)}
                onQuitar={() => pedido.quitarSabor(sabor.id)}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/** @param {{ sabores: Array<object>, pedido: object }} props */
function LaCarta({ sabores, pedido }) {
  const grupos = CATEGORIAS.map((categoria) => ({
    categoria,
    info: INFO_GRUPO[categoria],
    sabores: sabores.filter((sabor) => sabor.categoria === categoria),
  })).filter((grupo) => grupo.sabores.length > 0)

  return (
    <>
      {grupos.map((grupo) => (
        <Grupo
          key={grupo.categoria}
          info={grupo.info}
          sabores={grupo.sabores}
          pedido={pedido}
        />
      ))}
    </>
  )
}

export default LaCarta
