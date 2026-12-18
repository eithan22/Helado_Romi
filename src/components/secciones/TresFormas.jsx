import Feston from '../ui/Feston.jsx'
import estilos from './TresFormas.module.css'

/** "Tres formas de llevártelo" — docs/06-diseno.md §6.2.5. Datos literales. */
const FORMATOS = [
  {
    nombre: 'Vasito de la casa',
    precio: 'RD$85',
    detalle: 'en adelante',
    nota: '8 onzas, tapa sellada y listo para llevar.',
  },
  {
    nombre: 'Paleta artesanal',
    precio: 'RD$95',
    detalle: 'c/u',
    nota: 'Hecha en molde, una por una. Mínimo 4 unidades.',
  },
  {
    nombre: 'Tanda por encargo',
    precio: 'A consultar',
    detalle: '',
    nota: 'Para tu ocasión, desde 20 unidades y con 24 h de aviso.',
  },
]

function TresFormas() {
  return (
    <>
      {/* Anuncia la seccion crema: rosa y crema nunca se tocan sin feston (§2.2) */}
      <Feston color="var(--crema)" />

      <section className={`seccion ${estilos.seccionCrema}`}>
        <div className="contenedor">
          <div className={estilos.cabecera}>
            <h2 className={estilos.titulo}>
              Tres formas de <em className={estilos.it}>llevártelo</em>
            </h2>
            <p className={estilos.apoyo}>
              Cualquier sabor del menú sale en estos formatos.
            </p>
          </div>

          <ul className={estilos.formatos}>
            {FORMATOS.map((formato) => (
              <li key={formato.nombre} className={estilos.formato}>
                <h3 className={estilos.nombre}>{formato.nombre}</h3>
                <p className={estilos.precio}>
                  {formato.precio}
                  {formato.detalle && (
                    <em className={estilos.detalle}> {formato.detalle}</em>
                  )}
                </p>
                <p className={estilos.nota}>{formato.nota}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

export default TresFormas
