/**
 * Formatea el resumen "2 vasitos · 1 fundita" — docs/06-diseno.md §6.2.3bis y
 * §5.7. Lo usan la fila de LaCarta ("En tu pedido: ...") y la barra flotante.
 * Omite la presentación que este en 0 y usa singular/plural correcto.
 *
 * @param {number} vasitos
 * @param {number} funditas
 */
export function formatearPresentaciones(vasitos, funditas) {
  const partes = []
  if (vasitos) partes.push(`${vasitos} ${vasitos === 1 ? 'vasito' : 'vasitos'}`)
  if (funditas) partes.push(`${funditas} ${funditas === 1 ? 'fundita' : 'funditas'}`)
  return partes.join(' · ')
}
