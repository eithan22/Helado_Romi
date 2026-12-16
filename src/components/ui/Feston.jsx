import estilos from './Feston.module.css'

/**
 * Festón — docs/06-diseno.md §4.2. El elemento firma que cose una sección con
 * la siguiente: una fila de semicírculos de 22px de alto y 44px de paso, hecha
 * con mask CSS y cero imágenes.
 *
 * Dos variantes, y la diferencia NO es decorativa:
 *   - 'arriba' (por defecto): ANUNCIA la sección que viene. Va fuera de ella y
 *     se pinta con el color de la que sigue.
 *   - 'abajo': CIERRA la sección que acaba de terminar, con su color.
 *
 * Siempre decorativo: aria-hidden y sin contenido.
 *
 * @param {{ color?: string, variante?: 'arriba' | 'abajo' }} props
 */
function Feston({ color = 'var(--rosa)', variante = 'arriba' }) {
  return (
    <div
      className={`${estilos.feston} ${variante === 'abajo' ? estilos.abajo : ''}`}
      style={{ '--c': color }}
      aria-hidden="true"
    />
  )
}

export default Feston
