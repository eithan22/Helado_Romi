import negocio from '../../data/negocio.json'
import estilos from './Header.module.css'

/**
 * Header base del sitio.
 *
 * ALCANCE DE ESTA FASE: solo identidad de marca (nombre + eslogan) leida de
 * negocio.json. Todavia NO incluye:
 *   - RF-01.1 navegacion por anclas (Destacados, Vitrina, Historia, Contacto)
 *   - RF-01.2 contador de items del pedido
 *   - RF-01.3 estado compacto al pasar el umbral de scroll de 80px
 *
 * Se deja como <header> con position sticky para que las fases siguientes solo
 * tengan que anadir contenido, no rehacer el posicionamiento.
 */
function Header() {
  return (
    <header className={estilos.header}>
      <div className={`contenedor ${estilos.interior}`}>
        {/* El nombre del negocio es el h1 solo mientras no exista el Hero.
            Cuando el Hero entre en escena, este pasa a ser un enlace/marca y el
            h1 se movera al titular del Hero, para no tener dos h1 en la pagina. */}
        <h1 className={estilos.nombre}>{negocio.nombre}</h1>
        <p className={estilos.eslogan}>{negocio.eslogan}</p>
      </div>
    </header>
  )
}

export default Header
