import Boton from '../ui/Boton.jsx'
import IconoWhatsApp from '../ui/IconoWhatsApp.jsx'
import estilos from './FormularioContacto.module.css'

/**
 * Formulario de pedido — docs/06-diseno.md §6.4.
 *
 * Todas las etiquetas son <label for> reales: ningun campo depende del
 * placeholder para saber que es.
 *
 * shortcut: el boton no hace nada todavia, igual que en el canvas. P-23 sigue
 * abierta: falta decidir con el cliente si arma un wa.me prellenado (lo
 * recomendado, no necesita backend) o si envia a un servicio de formularios.
 * Hasta entonces no se inventa la logica de armado del mensaje.
 */
const TIPOS = [
  'Vasitos de la casa',
  'Paletas artesanales',
  'Tanda completa por encargo',
  'Todavía no sé, quiero preguntar',
]

function FormularioContacto() {
  return (
    <section className={estilos.form}>
      <h2 className={estilos.titulo}>
        Haz tu <em className={estilos.it}>pedido</em>
      </h2>
      <p className={estilos.apoyo}>
        Llena esto y te escribimos por WhatsApp para confirmar.
      </p>

      {/* Sin onSubmit el navegador recargaria la pagina al pulsar Enter en un
          campo. Mientras P-23 no se resuelva, el envio no existe. */}
      <form className={estilos.campos} onSubmit={(e) => e.preventDefault()}>
        <p className={estilos.campo}>
          <label htmlFor="f-nombre">Tu nombre</label>
          <input
            id="f-nombre"
            name="nombre"
            type="text"
            autoComplete="name"
            placeholder="Ej. Ramona Díaz"
          />
        </p>

        <p className={estilos.campo}>
          <label htmlFor="f-tel">WhatsApp</label>
          <input
            id="f-tel"
            name="tel"
            type="tel"
            autoComplete="tel"
            placeholder="809-000-0000"
          />
        </p>

        <p className={estilos.campo}>
          <label htmlFor="f-tipo">¿Qué quieres pedir?</label>
          <select id="f-tipo" name="tipo" defaultValue={TIPOS[0]}>
            {TIPOS.map((tipo) => (
              <option key={tipo}>{tipo}</option>
            ))}
          </select>
        </p>

        <p className={estilos.campo}>
          <label htmlFor="f-fecha">¿Para cuándo?</label>
          <input id="f-fecha" name="fecha" type="date" />
        </p>

        <p className={`${estilos.campo} ${estilos.ancho}`}>
          <label htmlFor="f-msg">Sabores y cantidades</label>
          <textarea
            id="f-msg"
            name="mensaje"
            placeholder="Quiero 12 vasitos de chinola y coco para el sábado por la tarde, en Los Prados."
          />
        </p>

        <div className={estilos.ancho}>
          {/* Sin `to` ni `href`: Boton lo renderiza como <button type="button">,
              que es lo honesto para una accion que todavia no hace nada (P-23) */}
          <Boton className={estilos.enviar}>
            <IconoWhatsApp />
            Enviar por WhatsApp
          </Boton>
          <p className={estilos.nota}>
            Para tandas grandes, avísanos con 24 horas.
          </p>
        </div>
      </form>
    </section>
  )
}

export default FormularioContacto
