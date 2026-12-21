import { useState } from 'react'

import { CATEGORIAS } from '../../config.js'
import { formatearPresentaciones } from '../../utils/pedido.js'
import estilos from './LaCarta.module.css'

/**
 * La carta — docs/06-diseno.md §5.5 y §6.2.3 (v4.0.0). Ya no es una sola hoja
 * de papel con filas: son tres secciones por categoría (Frutales → Cremosos →
 * Especiales, el orden fijo de config.CATEGORIAS), cada una con una foto
 * grande que cambia según qué sabor tiene el foco, y su lista al lado.
 *
 * Recibe el catálogo completo (ya no filtrado por chips, que desaparecieron)
 * más `pedido` (de hooks/usePedido). Cada fila ya no agrega/quita directo:
 * un solo botón "+ Agregar"/"+ Agregar más" llama a `onAbrir(sabor)`, que abre
 * la hoja de opciones (AgregarSabor, v4.2.0) donde se elige presentación y
 * cantidad de una vez.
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

function Fila({ sabor, seleccionada, onSeleccionar, cv, cf, onAbrir }) {
  const enPedido = cv + cf > 0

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
        <button
          type="button"
          className={estilos.agregar}
          aria-label={`Agregar ${sabor.nombre} al pedido`}
          onClick={() => onAbrir(sabor)}
        >
          {enPedido ? '+ Agregar más' : '+ Agregar'}
        </button>
        {enPedido && (
          <span className={estilos.ok}>
            En tu pedido: {formatearPresentaciones(cv, cf)}
          </span>
        )}
      </div>
    </li>
  )
}

function Grupo({ info, sabores, pedido, onAbrir }) {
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
                cv={pedido.cantidades[`${sabor.id}|v`] || 0}
                cf={pedido.cantidades[`${sabor.id}|f`] || 0}
                onAbrir={onAbrir}
              />
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/** @param {{ sabores: Array<object>, pedido: object, onAbrir: (sabor: object) => void }} props */
function LaCarta({ sabores, pedido, onAbrir }) {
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
          onAbrir={onAbrir}
        />
      ))}
    </>
  )
}

export default LaCarta
