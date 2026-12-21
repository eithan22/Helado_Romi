import { useState } from 'react'

import Boton from '../ui/Boton.jsx'
import Feston from '../ui/Feston.jsx'
import IconoWhatsApp from '../ui/IconoWhatsApp.jsx'
import Stepper from '../ui/Stepper.jsx'
import { enlaceWhatsApp, mensajePedido } from '../../utils/whatsapp.js'
import estilos from './TuPedido.module.css'

const PRESENTACIONES = ['En vasito', 'En fundita', 'Para una fiesta']

/**
 * "Tu pedido" — docs/06-diseno.md §6.2.5 (v4.0.0, sección nueva del Menú,
 * `id="tu-pedido"`). Sin precios ni total: `PRECIOS` está vacío en el canvas
 * (§6.2.6, P-26), así que esa pieza no se construye hasta que el cliente
 * confirme precios.
 *
 * El enlace de WhatsApp se recalcula en cada render (no dentro de un
 * onClick): el documento marca como defecto a corregir que el canvas arme el
 * href en la misma carrera que la navegación (§8.3).
 *
 * @param {{ pedido: ReturnType<typeof import('../../hooks/usePedido').usePedido>,
 *           sabores: Array<object> }} props
 */
function TuPedido({ pedido, sabores }) {
  const [nombre, setNombre] = useState('')
  const [presentacion, setPresentacion] = useState(PRESENTACIONES[0])
  const [nota, setNota] = useState('')

  const lineas = Object.entries(pedido.cantidades)
    .filter(([, cantidad]) => cantidad > 0)
    .map(([id, cantidad]) => ({
      id,
      cantidad,
      nombre: sabores.find((sabor) => sabor.id === id)?.nombre ?? id,
    }))

  const hrefEnviar = enlaceWhatsApp(
    mensajePedido({ nombre, lineas, presentacion, nota })
  )

  return (
    <>
      {/* El bloque anterior (Escoge cómo lo quieres) es rosa: envolver el
          feston en ese fondo o quedaria una franja clara de 22px (§2.2) */}
      <div style={{ backgroundColor: 'var(--rosa)' }}>
        <Feston color="var(--crema)" />
      </div>

      <section id="tu-pedido" className={`seccion ${estilos.seccionCrema}`}>
        <div className={`contenedor ${estilos.mp}`}>
          <div className={estilos.cabecera}>
            <h2 className={estilos.titulo}>
              Tu <em className={estilos.it}>pedido</em>
            </h2>
            <p className={estilos.apoyo}>
              Elige tus sabores, ajusta las cantidades y envíanos el pedido por
              WhatsApp.
            </p>
          </div>

          {lineas.length === 0 ? (
            <p className={estilos.vacio}>
              Aún no has elegido sabores. Toca «Agregar al pedido» en el que
              quieras.
            </p>
          ) : (
            <div className={estilos.caja}>
              <ul className={estilos.lista}>
                {lineas.map((linea) => (
                  <li key={linea.id} className={estilos.linea}>
                    <span className={estilos.nombreLinea}>{linea.nombre}</span>
                    <Stepper
                      nombre={linea.nombre}
                      cantidad={linea.cantidad}
                      onMas={() => pedido.agregar(linea.id)}
                      onMenos={() => pedido.quitar(linea.id)}
                    />
                  </li>
                ))}
              </ul>

              <div className={estilos.campos}>
                <label className={estilos.campo} htmlFor="p-nombre">
                  <span>Tu nombre</span>
                  <input
                    id="p-nombre"
                    type="text"
                    autoComplete="name"
                    placeholder="Ej. Ramona Díaz"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                  />
                </label>

                <label className={estilos.campo} htmlFor="p-presentacion">
                  <span>¿Cómo lo quieres?</span>
                  <select
                    id="p-presentacion"
                    value={presentacion}
                    onChange={(e) => setPresentacion(e.target.value)}
                  >
                    {PRESENTACIONES.map((opcion) => (
                      <option key={opcion}>{opcion}</option>
                    ))}
                  </select>
                </label>

                <label
                  className={`${estilos.campo} ${estilos.ancho}`}
                  htmlFor="p-nota"
                >
                  <span>Algo más que debamos saber (opcional)</span>
                  <textarea
                    id="p-nota"
                    rows="2"
                    placeholder="Cuéntanos si es para una ocasión especial o si algo debe ir distinto."
                    value={nota}
                    onChange={(e) => setNota(e.target.value)}
                  />
                </label>
              </div>

              <Boton href={hrefEnviar} className={estilos.enviar}>
                <IconoWhatsApp />
                Enviar mi pedido por WhatsApp
              </Boton>

              <p className={estilos.nota}>
                Se abre WhatsApp con tu pedido listo. Solo tocas enviar y te
                respondemos con el precio y cuándo te lo llevamos.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  )
}

export default TuPedido
