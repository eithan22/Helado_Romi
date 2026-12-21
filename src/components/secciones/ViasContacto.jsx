import { Info, MapPin } from 'lucide-react'

import negocio from '../../data/negocio.json'
import Boton from '../ui/Boton.jsx'
import IconoInstagram from '../ui/IconoInstagram.jsx'
import IconoWhatsApp from '../ui/IconoWhatsApp.jsx'
import estilos from './ViasContacto.module.css'

/**
 * "Otras formas de encontrarnos" — docs/06-diseno.md §6.4.3 (v4.0.0).
 *
 * Reemplaza a las cuatro tarjetas con ícono en círculo rosa de la v3.0.0: es
 * una lista con filete, sin tarjeta ni fondo propio. El ícono ya no va en un
 * círculo: es un SVG suelto de 24px en --fresa.
 *
 * El dato de WhatsApp ya NO es un enlace (el único wa.me de esta vista vive
 * en el botón "Escribir por WhatsApp" de la cabecera, §6.4.1). La cuarta vía
 * cambia de horario por horas a "Cómo se pide": no hay ningún dato de hora en
 * todo el sitio (§9.3).
 */
const URL_INSTAGRAM = `https://instagram.com/${negocio.instagram.replace('@', '')}`

function Otra({ icono, etiqueta, children }) {
  return (
    <li className={estilos.otra}>
      <span className={estilos.icono} aria-hidden="true">
        {icono}
      </span>
      <div>
        <h3 className={estilos.etiqueta}>{etiqueta}</h3>
        {children}
      </div>
    </li>
  )
}

function ViasContacto() {
  return (
    <aside>
      <h2 className={estilos.titulo}>
        Otras formas <em className={estilos.it}>de encontrarnos</em>
      </h2>

      <ul className={estilos.otras}>
        <Otra icono={<IconoWhatsApp />} etiqueta="WhatsApp">
          {/* No es enlace: el wa.me de esta vista vive en la cabecera (§6.4.3) */}
          <p className={estilos.dato}>829-598-0857</p>
          <p className={estilos.nota}>
            Es la vía más rápida. Te respondemos ahí mismo.
          </p>
        </Otra>

        <Otra icono={<IconoInstagram />} etiqueta="Instagram">
          <a
            className={estilos.dato}
            href={URL_INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
          >
            {negocio.instagram}
          </a>
          <p className={estilos.nota}>
            Ahí publicamos los sabores del momento y las tandas del día.
          </p>
          <Boton
            href={URL_INSTAGRAM}
            variante="enlace"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver el Instagram
          </Boton>
        </Otra>

        <Otra icono={<MapPin />} etiqueta="Zona de entrega">
          <p className={estilos.dato}>Santo Domingo, D.N.</p>
          <p className={estilos.nota}>
            Coordinamos la entrega al confirmar tu pedido.
          </p>
        </Otra>

        <Otra icono={<Info />} etiqueta="Cómo se pide">
          <dl className={estilos.horario}>
            <div>
              <dt>Pedidos</dt>
              <dd>Por encargo, por WhatsApp</dd>
            </div>
            <div>
              <dt>Entrega</dt>
              <dd>Agendada con tiempo</dd>
            </div>
            <div>
              <dt>Sabores</dt>
              <dd>Diez, más uno de temporada</dd>
            </div>
          </dl>
        </Otra>
      </ul>
    </aside>
  )
}

export default ViasContacto
