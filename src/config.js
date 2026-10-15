/**
 * CONFIG.JS — Constantes de comportamiento de la interfaz.
 *
 * Aqui van valores que JavaScript necesita leer y que por eso no pueden vivir
 * solo como variables CSS. No son datos del negocio (eso es data/negocio.json)
 * ni tokens visuales (eso es styles/variables.css).
 */

/**
 * Pixeles de scroll vertical a partir de los cuales el header pasa a su estado
 * compacto (RF-01.3). Valor decidido por Diseno: 80px.
 *
 * Resuelve el vacio 10.3 del SRS, que quedaba pendiente de confirmacion.
 * Las alturas del header en cada estado estan en variables.css
 * (--alto-header y --alto-header-compacto).
 *
 * El comportamiento todavia no esta implementado: corresponde a la fase de
 * componentes de dominio.
 */
export const UMBRAL_SCROLL_HEADER = 80

/**
 * Clave de localStorage para el pedido en curso.
 * El sufijo de version permite migrar la forma del dato sin romper el pedido
 * guardado de quien ya visito el sitio (SDD seccion 5).
 */
export const CLAVE_PEDIDO = 'heladeria_pedido_v1'

/**
 * Categorias validas del catalogo (SRS seccion 3.1).
 * 'todos' no es una categoria real del dato: es la opcion de filtro que
 * desactiva el filtrado por categoria.
 */
export const CATEGORIAS = ['frutales', 'cremosos', 'especiales']
export const FILTRO_TODOS = 'todos'
