import estilos from './FotoArco.module.css'

/**
 * Foto en arco — docs/06-diseno.md §4.3. La silueta de vitrina del sistema:
 * redondo completo arriba, --r abajo, relacion 4/5 y sombra larga y baja.
 *
 * El ancho y la posicion los pone quien lo usa con className: es lo unico que
 * cambia entre el Hero, "Como en la casa" y la historia de Nosotros.
 *
 * `variante="apaisada"` es la cabecera partida de Menú/Nosotros/Contacto y los
 * tres hero de la v4.0.0 (§5.3): rectángulo 14/9 con radio 22px, sin la
 * silueta de vitrina. Cero cambios en los usos existentes (default "arco").
 *
 * @param {{ src: string, alt: string, className?: string, cargaDiferida?: boolean,
 *           variante?: 'arco' | 'apaisada' }} props
 */
function FotoArco({ src, alt, className = '', cargaDiferida = true, variante = 'arco' }) {
  const clases = [estilos.arco, variante === 'apaisada' && estilos.apaisada, className]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={clases}>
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
