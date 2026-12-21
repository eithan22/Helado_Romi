import negocio from '../data/negocio.json'

/**
 * Enlace de WhatsApp — docs/06-diseno.md §8.1 y §8.3.
 *
 * Unica fuente de verdad de la URL: antes `ViasContacto.jsx` y `Footer.jsx`
 * repetian `https://wa.me/${negocio.whatsapp}` cada uno por su cuenta.
 *
 * @param {string} [mensaje] Texto a prellenar. Sin mensaje, abre el chat vacio
 *   (p. ej. el boton "Escribir por WhatsApp" de Contacto, §6.4.1).
 */
export function enlaceWhatsApp(mensaje = '') {
  const base = `https://wa.me/${negocio.whatsapp}`
  return mensaje ? `${base}?text=${encodeURIComponent(mensaje)}` : base
}

/**
 * Arma el mensaje de "Tu pedido" — docs/06-diseno.md §8.3. Las lineas de
 * nombre, presentacion y nota solo se incluyen si tienen valor.
 *
 * @param {{ nombre?: string, lineas: Array<{ nombre: string, cantidad: number }>,
 *           presentacion?: string, nota?: string }} datos
 */
export function mensajePedido({ nombre, lineas, presentacion, nota }) {
  const partes = ['Hola, quiero hacer un pedido 🍨']

  if (nombre) partes.push(`*Nombre:* ${nombre}`)

  partes.push('*Pedido:*')
  lineas.forEach((linea) => partes.push(`- ${linea.cantidad} x ${linea.nombre}`))

  if (presentacion) partes.push(`*Presentación:* ${presentacion}`)
  if (nota) partes.push(`*Nota:* ${nota}`)

  return partes.join('\n')
}
