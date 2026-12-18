import estilos from './FotoArco.module.css'

/**
 * Foto en arco — docs/06-diseno.md §4.3. La silueta de vitrina del sistema:
 * redondo completo arriba, --r abajo, relacion 4/5 y sombra larga y baja.
 *
 * El ancho y la posicion los pone quien lo usa con className: es lo unico que
 * cambia entre el Hero, "Como en la casa" y la historia de Nosotros.
 *
 * @param {{ src: string, alt: string, className?: string, cargaDiferida?: boolean }} props
 */
function FotoArco({ src, alt, className = '', cargaDiferida = true }) {
  return (
    <div className={`${estilos.arco} ${className}`}>
      <img
        src={src}
        alt={alt}
        width="400"
        height="500"
        loading={cargaDiferida ? 'lazy' : undefined}
      />
    </div>
  )
}

export default FotoArco
