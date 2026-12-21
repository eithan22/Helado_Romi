import { Link } from 'react-router-dom'

import Feston from '../ui/Feston.jsx'
import estilos from './BandaEncabezado.module.css'

/**
 * Cabecera partida de vista interior — docs/06-diseno.md §5.3 (v4.0.0).
 * La comparten Menú, Nosotros y Contacto (Inicio no la lleva: tiene Hero).
 *
 * Reemplaza a la banda centrada sin imagen de la v3.0.0 (`.pcab`, que ya no
 * existe en ningún archivo real): ahora es una rejilla de 2 columnas con una
 * columna de media a la derecha. `media` y `accion` son nodos React — cada
 * página compone lo suyo (una `FotoArco`, una `FotoArco` + `Polaroid`, o el
 * sello circular de Contacto), igual que `Hero` ya compone su propio
 * `FotoArco`+`Polaroid`; esta pieza no necesita saber qué hay dentro.
 *
 * Cierra siempre con su festón, igual que BandaLlamada trae el suyo: asi
 * ninguna vista puede olvidarselo.
 *
 * @param {{ vista: string, titulo: string, acento: string, parrafo: string,
 *           media: React.ReactNode, accion?: React.ReactNode }} props
 */
function BandaEncabezado({ vista, titulo, acento, parrafo, media, accion }) {
  return (
    <>
      <section className={estilos.banda}>
        <div className={`contenedor ${estilos.grid}`}>
          <div>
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

            {accion && <div className={estilos.accion}>{accion}</div>}
          </div>

          <div className={estilos.media}>{media}</div>
        </div>
      </section>

      <Feston color="var(--rosa)" variante="abajo" />
    </>
  )
}

export default BandaEncabezado
