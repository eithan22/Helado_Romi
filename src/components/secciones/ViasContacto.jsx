import { Clock, MapPin } from 'lucide-react'

import negocio from '../../data/negocio.json'
import Boton from '../ui/Boton.jsx'
import IconoInstagram from '../ui/IconoInstagram.jsx'
import IconoWhatsApp from '../ui/IconoWhatsApp.jsx'
import estilos from './ViasContacto.module.css'

/**
 * Vías de contacto — docs/06-diseno.md §6.4. Cuatro tarjetas.
 *
 * NO hay mapa embebido: la ubicacion se resuelve con la tarjeta de zona de
 * entrega y el pin (cierra P-08). Coherente con que no hay local de venta.
 *
 * Reloj y pin salen de lucide-react, que ya estaba instalado; WhatsApp e
 * Instagram van inline porque lucide no trae iconos de marca.
 */
const URL_WHATSAPP = `https://wa.me/${negocio.whatsapp}`
const URL_INSTAGRAM = `https://instagram.com/${negocio.instagram.replace('@', '')}`

// Literal de §5.12/§6.4: el mismo agrupado que usa el pie. negocio.json tiene
// el horario dia por dia y con otras horas; manda el diseno (06-diseno §9).
const HORARIO = [
  { dias: 'Lunes a viernes', horas: '9:00 AM – 7:00 PM' },
  { dias: 'Sábado', horas: '9:00 AM – 4:00 PM' },
  { dias: 'Domingo', horas: 'Solo encargos coordinados' },
]

function Via({ icono, etiqueta, children }) {
  return (
    <li className={estilos.via}>
      <span className={estilos.icono} aria-hidden="true">
        {icono}
      </span>
      <div>
        <h2 className={estilos.etiqueta}>{etiqueta}</h2>
        {children}
      </div>
    </li>
  )
}

function ViasContacto() {
  return (
    <ul className={estilos.vias}>
      <Via icono={<IconoWhatsApp />} etiqueta="WhatsApp">
        <a
          className={estilos.dato}
          href={URL_WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
        >
          829-598-0857
        </a>
        <p className={estilos.nota}>
          Es la vía más rápida. Te respondemos ahí mismo.
        </p>
      </Via>

      <Via icono={<IconoInstagram />} etiqueta="Instagram">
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
      </Via>

      <Via icono={<MapPin />} etiqueta="Zona de entrega">
        <p className={estilos.dato}>Santo Domingo, D.N.</p>
        <p className={estilos.nota}>
          Coordinamos entrega o recogida al confirmar el pedido. No hay local de
          venta al paso.
        </p>
      </Via>

      <Via icono={<Clock />} etiqueta="Horario para pedidos">
        <dl className={estilos.horario}>
          {HORARIO.map((dia) => (
            <div key={dia.dias}>
              <dt>{dia.dias}</dt>
              <dd>{dia.horas}</dd>
            </div>
          ))}
        </dl>
      </Via>
    </ul>
  )
}

export default ViasContacto
