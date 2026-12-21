import Boton from '../ui/Boton.jsx'
import estilos from './ContactoRemision.module.css'

/**
 * "Para pedir, ve al menú" — docs/06-diseno.md §6.4.2 (v4.0.0).
 *
 * Reemplaza al formulario de 5 campos (antes FormularioContacto.jsx, P-23):
 * con el pedido centralizado en el Menú, un segundo formulario seria un
 * segundo embudo que mantener. Misma tarjeta (fondo blanco, sombra).
 */
function ContactoRemision() {
  return (
    <section className={estilos.form}>
      <h2 className={estilos.titulo}>
        Para pedir, <em className={estilos.it}>ve al menú</em>
      </h2>
      <p className={estilos.apoyo}>
        Elige tus sabores, ajusta las cantidades y envíanos tu pedido por
        WhatsApp. Es la forma más rápida y no tienes que escribir nada a mano.
      </p>

      <Boton to="/menu#tu-pedido" className={estilos.boton}>
        Ir al menú y pedir
      </Boton>

      <p className={estilos.nota}>
        Pedimos por encargo. Agenda con tiempo para que llegue congeladito.
      </p>
    </section>
  )
}

export default ContactoRemision
