import Boton from '../ui/Boton.jsx'
import estilos from './ArmaTuTanda.module.css'

/** "Arma tu tanda" — docs/06-diseno.md §6.2.4. Tarjeta vino a todo el ancho. */
function ArmaTuTanda() {
  return (
    <section className={estilos.seccion}>
      <div className="contenedor">
        <div className={estilos.tarjeta}>
          <div>
            <h3 className={estilos.titulo}>
              Arma tu tanda{' '}
              <em className={estilos.it}>con los sabores que quieras</em>
            </h3>

            <p className={estilos.parrafo}>
              Cumpleaños, oficina o reunión familiar: mezclamos tus sabores
              favoritos en una sola tanda y te la dejamos lista. Desde 20
              unidades, con 24 horas de aviso.
            </p>

            <Boton to="/contacto" variante="leche" className={estilos.boton}>
              Cotizar mi tanda
            </Boton>
          </div>

          {/* Decorativo: el nombre de la marca ya esta en la cabecera (§7) */}
          <img
            className={estilos.sello}
            src="/img/marca/logo-badge-hd.png"
            alt=""
            width="170"
            height="170"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  )
}

export default ArmaTuTanda
