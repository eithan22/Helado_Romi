import estilos from './Pasos.module.css'

/**
 * Pasos numerados — docs/06-diseno.md §5.9. Los usan Inicio y Contacto.
 *
 * Es un <ol> porque el orden es el contenido. El numero es decorativo: el
 * lector ya anuncia "lista de 3 elementos" y su posicion.
 *
 * `conector` (v4.0.0, §5.11) dibuja la linea punteada entre pasos, por encima
 * de 821px. Solo lo usa Contacto; Inicio sigue sin el (default false).
 *
 * @param {{ pasos: Array<{titulo: string, texto: string}>, conector?: boolean }} props
 */
function Pasos({ pasos, conector = false }) {
  return (
    <ol className={`${estilos.pasos} ${conector ? estilos.conector : ''}`}>
      {pasos.map((paso, i) => (
        <li key={paso.titulo}>
          <span className={estilos.numero} aria-hidden="true">
            {i + 1}
          </span>
          <h3 className={estilos.titulo}>{paso.titulo}</h3>
          <p className={estilos.texto}>{paso.texto}</p>
        </li>
      ))}
    </ol>
  )
}

export default Pasos
