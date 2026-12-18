import helados from '../../data/helados.json'
import { CATEGORIAS, FILTRO_TODOS } from '../../config.js'
import estilos from './FiltroCategorias.module.css'

/**
 * Chips de filtro — docs/06-diseno.md §5.4. Botones con aria-pressed dentro de
 * un role="group", NO enlaces: filtran contenido de la misma pagina.
 *
 * El conteo incluye los agotados: cuenta el catalogo, no la disponibilidad
 * (P-17 cerrada, §10.1). Por eso Zapote suma en "Frutales · 5".
 */
const ROTULOS = {
  [FILTRO_TODOS]: 'Todos',
  frutales: 'Frutales',
  cremosos: 'Cremosos',
  especiales: 'Especiales',
}

const CHIPS = [FILTRO_TODOS, ...CATEGORIAS].map((valor) => ({
  valor,
  rotulo: ROTULOS[valor],
  conteo:
    valor === FILTRO_TODOS
      ? helados.length
      : helados.filter((sabor) => sabor.categoria === valor).length,
}))

/** @param {{ activa: string, onCambiar: (valor: string) => void }} props */
function FiltroCategorias({ activa, onCambiar }) {
  return (
    <div className={estilos.grupo} role="group" aria-label="Filtrar sabores">
      {CHIPS.map((chip) => (
        <button
          key={chip.valor}
          type="button"
          className={`${estilos.chip} ${chip.valor === activa ? estilos.activo : ''}`}
          aria-pressed={chip.valor === activa}
          onClick={() => onCambiar(chip.valor)}
        >
          {chip.rotulo} · {chip.conteo}
        </button>
      ))}
    </div>
  )
}

export default FiltroCategorias
