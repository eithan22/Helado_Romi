import { Link } from 'react-router-dom'

import estilos from './Boton.module.css'

/**
 * Botón y enlace de acción — docs/06-diseno.md §5.8. Unica fuente de verdad de
 * las cuatro formas que existen en el diseño:
 *
 *   variante="solido"  .btn        fondo fresa, texto blanco (accion principal)
 *   variante="leche"   .btn--leche el mismo boton sobre fondo fresa o vino
 *   variante="enlace"  .enlace     texto fresa con flecha que se desplaza
 *   tamano="compacto"  .nav .btn   46px / 15px, el del header
 *   tamano="grande"    .btn--grande 60px / 17px, el de la cabecera de Contacto (v4.0.0, §5.8)
 *
 * No existe .btn--borde: esta declarado en el canvas pero no se usa en ninguna
 * vista, asi que no se construye. Tampoco hay estado :disabled (§5.8).
 *
 * El icono va como children: <Boton to="/x"><IconoWhatsApp />Pedir</Boton>.
 *
 * Tres formas segun el destino: `to` -> <Link>, `href` -> <a>, y sin ninguno
 * de los dos -> <button type="button">, que es lo correcto para una accion que
 * no navega (hoy, el envio del formulario de Contacto, pendiente de P-23).
 *
 * @param {{ to?: string, href?: string, variante?: 'solido'|'leche'|'enlace',
 *           tamano?: 'normal'|'compacto'|'grande', className?: string,
 *           children: React.ReactNode }} props
 */
function Boton({
  to,
  href,
  variante = 'solido',
  tamano = 'normal',
  className = '',
  children,
  ...resto
}) {
  const clases = [
    estilos.base,
    variante === 'enlace' ? estilos.enlace : estilos.pastilla,
    estilos[variante],
    tamano === 'compacto' && estilos.compacto,
    tamano === 'grande' && estilos.grande,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  const contenido = (
    <>
      {children}
      {variante === 'enlace' && (
        <span className={estilos.flecha} aria-hidden="true">
          →
        </span>
      )}
    </>
  )

  if (to) {
    return (
      <Link className={clases} to={to} {...resto}>
        {contenido}
      </Link>
    )
  }

  if (href) {
    return (
      <a className={clases} href={href} {...resto}>
        {contenido}
      </a>
    )
  }

  // Sin destino es un boton de verdad, no un enlace falso a "#"
  return (
    <button className={clases} type="button" {...resto}>
      {contenido}
    </button>
  )
}

export default Boton
