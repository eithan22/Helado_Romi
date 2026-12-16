import { Link } from 'react-router-dom'

import negocio from '../../data/negocio.json'
import IconoWhatsApp from '../ui/IconoWhatsApp.jsx'
import estilos from './Footer.module.css'

/**
 * Pie del sitio — docs/06-diseno.md §5.12 (cierra P-12).
 *
 * Tres columnas sobre fondo --vino: marca + descripcion + avatares, PAGINAS y
 * PEDIDOS; cierra con la linea legal. No lleva banda de llamada: esa es una
 * seccion de pagina (§5.11), no del pie.
 */

// Misma lista que el nav del Header; cuando haya mas vistas, las dos
// se unifican en un solo modulo de navegacion.
const ENLACES = [
  { to: '/', texto: 'Inicio' },
  { to: '/menu', texto: 'Menú' },
  { to: '/nosotros', texto: 'Nosotros' },
  { to: '/contacto', texto: 'Contacto' },
]

// Literal de §5.12. negocio.json tiene el horario dia por dia y con otras horas
// (10:00-20:00); manda el diseno hasta que Planificacion alinee el dato, igual
// que con el eslogan del Header (06-diseno §9).
const HORARIO = [
  { dias: 'Lunes a viernes', horas: '9:00 AM – 7:00 PM' },
  { dias: 'Sábado', horas: '9:00 AM – 4:00 PM' },
  { dias: 'Domingo', horas: 'solo encargos coordinados' },
]

const URL_WHATSAPP = `https://wa.me/${negocio.whatsapp}`
const URL_INSTAGRAM = `https://instagram.com/${negocio.instagram.replace('@', '')}`

/**
 * Icono de Instagram. Inline y no en ui/ porque de momento solo lo usa el pie;
 * se muda a ui/IconoInstagram.jsx cuando lo pida Contacto (§6.4, via 2).
 * lucide-react tampoco trae este: es un icono de marca.
 */
function IconoInstagram() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="3.8" />
      <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function Footer() {
  // Se calcula en cada render, no al cargar el modulo: asi una pestana abierta
  // durante el cambio de ano se corrige al siguiente render (RF-09.2).
  const anoActual = new Date().getFullYear()

  return (
    <footer className={estilos.pie}>
      <div className={`contenedor ${estilos.rejilla}`}>
        {/* ---------- Columna 1: marca ---------- */}
        <div>
          <div className={estilos.marca}>
            {/* alt="" : el nombre va escrito al lado, en texto (§7) */}
            <img
              className={estilos.logo}
              src="/img/marca/logo-badge-hd.png"
              alt=""
              width="54"
              height="54"
              loading="lazy"
            />
            <span className={estilos.textosMarca}>
              <span className={estilos.nombre}>{negocio.nombre}</span>
              <span className={estilos.secundaria}>Helados artesanales</span>
            </span>
          </div>

          {/* Texto literal del canvas (§5.12) */}
          <p className={estilos.descripcion}>
            Helado artesanal hecho por encargo, en tandas pequeñas, con la receta
            de la casa. Santo Domingo, D.N.
          </p>

          <div className={estilos.redes}>
            <a
              className={estilos.avatar}
              href={URL_INSTAGRAM}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram: ${negocio.instagram}`}
            >
              <IconoInstagram />
            </a>
            <a
              className={estilos.avatar}
              href={URL_WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Escribirnos por WhatsApp"
            >
              <IconoWhatsApp />
            </a>
          </div>
        </div>

        {/* ---------- Columna 2: paginas ---------- */}
        <nav aria-labelledby="pie-paginas">
          <h2 className={estilos.tituloColumna} id="pie-paginas">
            Páginas
          </h2>
          <ul className={estilos.lista}>
            {ENLACES.map((enlace) => (
              <li key={enlace.to}>
                <Link className={estilos.enlace} to={enlace.to}>
                  {enlace.texto}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* ---------- Columna 3: pedidos ---------- */}
        <div>
          <h2 className={estilos.tituloColumna}>Pedidos</h2>
          <ul className={estilos.lista}>
            {HORARIO.map((dia) => (
              <li key={dia.dias} className={estilos.dato}>
                <b>{dia.dias}</b> · {dia.horas}
              </li>
            ))}
            <li className={estilos.dato}>
              <b>WhatsApp</b> ·{' '}
              <a
                className={estilos.enlace}
                href={URL_WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
              >
                829-598-0857
              </a>
            </li>
            <li className={estilos.dato}>
              <b>Instagram</b> ·{' '}
              <a
                className={estilos.enlace}
                href={URL_INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
              >
                {negocio.instagram}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className={`contenedor ${estilos.base}`}>
        <p>{negocio.nombre} · Helados artesanales por encargo</p>
        <p>© {anoActual}. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}

export default Footer
