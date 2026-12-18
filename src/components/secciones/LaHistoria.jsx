import FotoArco from '../ui/FotoArco.jsx'
import Polaroid from '../ui/Polaroid.jsx'
import estilos from './LaHistoria.module.css'

/**
 * La historia — docs/06-diseno.md §6.3.2. Arco con la polaroid encima a la
 * izquierda, y a la derecha el titular con los tres parrafos de marca.
 *
 * Los tres parrafos van literales aqui y NO desde negocio.json: el JSON tiene
 * una version con una palabra de mas ("Él es quien le pone el nombre"). Manda
 * el canvas hasta que Planificacion alinee el dato, igual que con el horario
 * del pie y el eslogan del Header (06-diseno §9).
 *
 * La polaroid es mas chica que la del Hero: clamp(140px,15vw,180px) (§4.4).
 */
function LaHistoria() {
  return (
    <section className="seccion">
      <div className={`contenedor ${estilos.rejilla}`}>
        <div className={estilos.marco}>
          {/* shortcut: placeholders vectoriales. Las fotos reales son el Abuelo
              con un vasito de fresa y el Abuelo con gorra (§7); se reemplazan
              al cerrar P-18. */}
          <FotoArco
            src="/img/helados/fresa.svg"
            alt="El Abuelo Chío sosteniendo uno de sus vasitos de fresa"
          />

          <Polaroid
            className={estilos.polaroid}
            src="/img/historia/tia.svg"
            alt="El Abuelo Chío con su gorra"
            pie="el Abuelo Chío"
          />
        </div>

        <div>
          <h2 className={estilos.titulo}>
            Todo empezó por una <em className={estilos.it}>receta de la casa</em>
          </h2>

          <p className={estilos.parrafo}>
            La Receta del Abuelo nació en una cocina de Santo Domingo, con una
            receta que lleva años pasando de mano en mano en la familia. Nada de
            fórmulas raras: leche, fruta de verdad y paciencia.
          </p>

          <p className={estilos.parrafo}>
            El Abuelo Chío es la cara de todo esto. Él le pone el nombre, el
            humor y el gusto por hacer las cosas despacio. Por eso cada tanda
            sale pequeña: si no sabe como en casa, no sale.
          </p>

          <p className={estilos.parrafo}>
            Hoy lo preparamos por encargo. Nos escribes, elegimos juntos los
            sabores y te lo tenemos listo. Así de sencillo, como lo haría la
            familia.
          </p>
        </div>
      </div>
    </section>
  )
}

export default LaHistoria
