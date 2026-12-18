import estilos from './Polaroid.module.css'

/**
 * Polaroid — docs/06-diseno.md §4.4. Foto impresa con marco blanco, girada −5°
 * y con pie en italica. El gesto humano de la marca.
 *
 * El ancho y la posicion sobre el arco los pone quien la usa con className:
 * en Inicio mide clamp(150px,16vw,196px) y en Nosotros clamp(140px,15vw,180px).
 *
 * @param {{ src: string, alt: string, pie: string, className?: string }} props
 */
function Polaroid({ src, alt, pie, className = '' }) {
  return (
    <figure className={`${estilos.polaroid} ${className}`}>
      <img src={src} alt={alt} width="196" height="196" loading="lazy" />
      <figcaption className={estilos.pie}>{pie}</figcaption>
    </figure>
  )
}

export default Polaroid
