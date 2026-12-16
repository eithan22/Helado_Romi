import helados from '../../data/helados.json'
import estilos from './CintaSabores.module.css'

/**
 * Cinta de sabores — docs/06-diseno.md §6.1.2.
 *
 * Marquesina de los 10 nombres sobre fondo --vino. El grupo se pinta dos veces
 * y el segundo es aria-hidden: asi el bucle de translateX(-50%) es continuo sin
 * que un lector de pantalla lea el catalogo dos veces.
 */
function GrupoSabores({ oculto }) {
  return (
    <ul className={estilos.grupo} aria-hidden={oculto || undefined}>
      {helados.map((sabor) => (
        <li key={sabor.id} className={estilos.sabor}>
          {sabor.nombre}
        </li>
      ))}
    </ul>
  )
}

function CintaSabores() {
  return (
    <div className={estilos.cinta} role="region" aria-label="Nuestros sabores">
      <div className={estilos.pista}>
        <GrupoSabores />
        <GrupoSabores oculto />
      </div>
    </div>
  )
}

export default CintaSabores
