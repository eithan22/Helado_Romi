import estilos from './LaHistoria.module.css'

/**
 * La historia — docs/06-diseno.md §6.3.2 (v4.0.0). Ya no lleva foto: es un
 * bloque centrado de 760px, con el primer párrafo destacado a modo de
 * entradilla (más grande y en --vino, no en --gris).
 *
 * Los tres parrafos van literales aqui y ahora SI coinciden con
 * negocio.json.historia.texto (se alinearon los dos en esta version).
 */
function LaHistoria() {
  return (
    <section className="seccion">
      <div className={`contenedor ${estilos.centro}`}>
        <h2 className={estilos.titulo}>
          Todo empezó por una <em className={estilos.it}>receta de la casa</em>
        </h2>

        <p className={estilos.destacado}>
          La Receta del Abuelo nació en una cocina de Santo Domingo, con una
          receta que lleva años pasando de mano en mano en la familia. Nada de
          fórmulas raras: ingredientes de calidad y mucho cariño.
        </p>

        <p className={estilos.parrafo}>
          El Abuelo Chío es la cara de todo esto. Él le pone el nombre, el
          humor y el gusto por hacer las cosas despacio. Por eso cada tanda
          sale pequeña: si no sabe como en casa, no sale.
        </p>

        <p className={estilos.parrafo}>
          Hoy lo preparamos por encargo: nos escribes, agendamos tu pedido y
          te llega congeladito.
        </p>
      </div>
    </section>
  )
}

export default LaHistoria
