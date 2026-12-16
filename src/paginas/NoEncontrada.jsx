import Boton from '../components/ui/Boton.jsx'

/**
 * 404 — obligatoria al introducir enrutado (07-estructura-src §3). Sin ella,
 * una URL mal escrita deja la pagina en blanco.
 */
function NoEncontrada() {
  return (
    <section className="seccion">
      <div className="contenedor">
        <h1>Esta página no existe</h1>
        <p>Puede que el enlace esté viejo o mal escrito.</p>
        <Boton to="/">Volver al inicio</Boton>
      </div>
    </section>
  )
}

export default NoEncontrada
