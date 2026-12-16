import Boton from '../ui/Boton.jsx'
import estilos from './Hero.module.css'

/**
 * Hero de Inicio — docs/06-diseno.md §6.1.1
 *
 * ALCANCE DE ESTA PIEZA: estructura, texto literal y estilo en reposo/hover/foco.
 * Deliberadamente NO incluye:
 *   - las animaciones de entrada (f-foto, f-polaroid, escalonado .a1-.a5, §4.5)
 *   - el circulo rosa decorativo .hero::before: el diseno lo tiene en
 *     display:none, asi que no existe (§6.1.1, ultima vinneta)
 *
 * Las dos acciones se estilan aqui mismo en vez de en ui/Boton.jsx: todavia no
 * hay una segunda pantalla que las reutilice. Cuando entre la banda de llamada
 * final (§5.11), .btn y .enlace se mudan a ui/Boton.jsx sin tocar este JSX.
 */
function Hero() {
  return (
    <section className={estilos.hero}>
      <div className={`contenedor ${estilos.rejilla}`}>
        {/* El texto va primero en el DOM: en <=900px la rejilla pasa a una
            columna y queda arriba sin necesidad de reordenar nada (§6.1.1) */}
        <div>
          <h1 className={estilos.titular}>
            Helados hechos con la <em className={estilos.it}>receta</em> del
            Abuelo
          </h1>

          <p className={estilos.sub}>
            Nuestra pasión es hacer el helado más fresco y más sano, tanda por
            tanda, con la receta que el Abuelo Chío lleva años repitiendo.
          </p>

          <div className={estilos.acciones}>
            <Boton to="/menu">Ver el menú</Boton>
            <Boton to="/contacto" variante="enlace">
              Pedir por WhatsApp
            </Boton>
          </div>
        </div>

        {/* El padding inferior e izquierdo del marco es el hueco de la polaroid */}
        <div className={estilos.marco}>
          <div className={estilos.arco}>
            {/* shortcut: placeholder vectorial existente en lugar de la foto de
                vasitos con etiqueta. Se reemplaza por la foto real cuando
                cierren P-13/P-18 (docs/06-diseno.md §7); el alt ya es el
                definitivo. Sin loading="lazy": es la imagen del hero. */}
            <img
              src="/img/helados/fresa.svg"
              alt="Vasitos de helado artesanal con la etiqueta de La Receta del Abuelo"
              width="400"
              height="500"
            />
          </div>

          <figure className={estilos.polaroid}>
            {/* shortcut: mismo caso. La foto real es la del Abuelo Chio con
                gorra (§7); hoy se usa el retrato placeholder que ya existe. */}
            <img
              src="/img/historia/tia.svg"
              alt="El Abuelo Chío con su gorra y la camiseta de La Receta del Abuelo"
              width="196"
              height="196"
            />
            <figcaption className={estilos.pie}>el Abuelo Chío</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}

export default Hero
