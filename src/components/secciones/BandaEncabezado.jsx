import { Link } from 'react-router-dom'

import Feston from '../ui/Feston.jsx'
import estilos from './BandaEncabezado.module.css'

/**
 * Banda de encabezado de vista interior — docs/06-diseno.md §5.3.
 * La comparten Menú, Nosotros y Contacto (Inicio no la lleva: tiene Hero).
 *
 * Cierra siempre con su festón, igual que BandaLlamada trae el suyo: asi
 * ninguna vista puede olvidarselo.
 *
 * Los chips de Menú van como children, despues de la linea de apoyo (§5.3.4).
 *
 * @param {{ vista: string, titulo: string, acento: string, parrafo: string,
 *           children?: React.ReactNode }} props
 */
function BandaEncabezado({ vista, titulo, acento, parrafo, children }) {
  return (
    <>
      <section className={estilos.banda}>
        <div className="contenedor">
          <nav className={estilos.migas} aria-label="Ruta">
            <Link className={estilos.miga} to="/">
              Inicio
            </Link>
            <span aria-hidden="true"> / </span>
            {/* La vista actual no es enlace: ya estas en ella */}
            <span aria-current="page">{vista}</span>
          </nav>

          <h1 className={estilos.titulo}>
            {titulo} <em className={estilos.it}>{acento}</em>
          </h1>

          <p className={estilos.apoyo}>{parrafo}</p>

          {children}
        </div>
      </section>

      <Feston color="var(--rosa)" variante="abajo" />
    </>
  )
}

export default BandaEncabezado
