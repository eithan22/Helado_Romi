import { Link, NavLink } from 'react-router-dom'

import negocio from '../../data/negocio.json'
import Boton from '../ui/Boton.jsx'
import IconoWhatsApp from '../ui/IconoWhatsApp.jsx'
import estilos from './Header.module.css'

/**
 * Cabecera del sitio — docs/06-diseno.md §5.2 (marca + nav + boton Pedir) y
 * §4.1 (el toldo a rayas que cuelga del borde inferior).
 *
 * ALCANCE DE ESTA PIEZA: estructura, estados del nav y comportamiento movil.
 * Deliberadamente NO incluye:
 *   - el estado compacto al pasar UMBRAL_SCROLL_HEADER (RF-01.3): el diseno
 *     aprobado no lo tiene, la cabecera mide siempre 86px
 *   - menu hamburguesa: P-11 esta cerrada en negativo, cuatro enlaces caben
 *     como tira con scroll horizontal (§5.2)
 *   - boton flotante de WhatsApp: P-16 cerrada en negativo (§8.3)
 *
 * El boton "Pedir" embudea al pedido del Menu, no a Contacto (v4.0.0, §8.1).
 *
 * El nombre de la marca ya NO es un h1: ese lugar es del titular del Hero.
 */
const ENLACES = [
  { to: '/', texto: 'Inicio' },
  { to: '/menu', texto: 'Menú' },
  { to: '/nosotros', texto: 'Nosotros' },
  { to: '/contacto', texto: 'Contacto' },
]

function Header() {
  return (
    <header className={estilos.header}>
      <div className={`contenedor ${estilos.interior}`}>
        <Link className={estilos.marca} to="/">
          {/* alt="" porque el enlace ya se nombra con su propio texto: ponerle
              alt al logo duplicaria el anuncio del lector (§7) */}
          <img
            className={estilos.logo}
            src="/img/marca/logo-badge-hd.png"
            alt=""
            width="54"
            height="54"
          />
          <span className={estilos.textosMarca}>
            <span className={estilos.nombre}>{negocio.nombre}</span>
            {/* Literal de §5.2. negocio.eslogan dice otra cosa ("Helados
                artesanales, receta familiar"): manda el diseno hasta que
                Planificacion alinee el dato (06-diseno §9) */}
            <span className={estilos.secundaria}>
              Helados artesanales · Santo Domingo
            </span>
          </span>
        </Link>

        <nav className={estilos.nav} aria-label="Principal">
          {/* NavLink pone aria-current="page" por su cuenta. `end` evita que
              "/" quede activo en todas las rutas */}
          {ENLACES.map((enlace) => (
            <NavLink
              key={enlace.to}
              to={enlace.to}
              end
              className={({ isActive }) =>
                `${estilos.enlaceNav} ${isActive ? estilos.activo : ''}`
              }
            >
              {enlace.texto}
            </NavLink>
          ))}
        </nav>

        {/* Siempre visible, tambien en movil: no se colapsa (§8.3) */}
        <Boton to="/menu#tu-pedido" tamano="compacto">
          <IconoWhatsApp />
          Pedir
        </Boton>
      </div>

      {/* Elemento firma: toldo a rayas de borde a borde, hecho con mask CSS y
          cero imagenes (§4.1). Decorativo puro. */}
      <div className={estilos.toldo} aria-hidden="true" />
    </header>
  )
}

export default Header
