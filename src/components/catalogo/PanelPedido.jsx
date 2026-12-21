import { useState } from 'react'

import Boton from '../ui/Boton.jsx'
import IconoWhatsApp from '../ui/IconoWhatsApp.jsx'
import Stepper from '../ui/Stepper.jsx'
import { useDialogoModal } from '../../hooks/useDialogoModal.js'
import { enlaceWhatsApp, mensajePedido } from '../../utils/whatsapp.js'
import estilos from './PanelPedido.module.css'

const NOMBRE_PRESENTACION = { v: 'Vasito', f: 'Fundita' }

/**
 * Carrito lateral del Menú — docs/06-diseno.md §6.2.5 (v4.2.0, reemplaza a la
 * sección "Tu pedido"). Una línea por sabor + presentación, en el orden del
 * menú (cada sabor, primero vasito y luego fundita). Escritorio: panel
 * lateral de alto completo. Móvil (<=640px): hoja inferior con scroll interno
 * (ver .module.css).
 *
 * Sin precios ni fila de Total: `PRECIOS` está vacío en el canvas (§6.2.6,
 * P-26), así que esa pieza no se construye hasta que el cliente los confirme.
 *
 * @param {{ pedido: ReturnType<typeof import('../../hooks/usePedido').usePedido>,
 *           sabores: Array<object>, onCerrar: () => void }} props
 */
function PanelPedido({ pedido, sabores, onCerrar }) {
  const [nombre, setNombre] = useState('')
  const [fiesta, setFiesta] = useState(false)
  const [personas, setPersonas] = useState('')
  const [nota, setNota] = useState('')
  const contenedorRef = useDialogoModal(onCerrar)

  const lineas = []
  sabores.forEach((sabor) => {
    ;['v', 'f'].forEach((presentacion) => {
      const clave = `${sabor.id}|${presentacion}`
      const cantidad = pedido.cantidades[clave] || 0
      if (cantidad > 0) {
        lineas.push({ clave, cantidad, nombre: sabor.nombre, presentacion })
      }
    })
  })

  const hrefEnviar = enlaceWhatsApp(
    mensajePedido({ nombre, lineas, fiesta, personas, nota })
  )

  return (
    <>
      <button
        type="button"
        className={estilos.velo}
        aria-label="Cerrar"
        tabIndex={-1}
        onClick={onCerrar}
      />

      <aside
        ref={contenedorRef}
        className={estilos.panel}
        role="dialog"
        aria-modal="true"
        aria-label="Mi pedido"
      >
        <div className={estilos.cabecera}>
          <h2 className={estilos.titulo}>
            Mi <em className={estilos.it}>pedido</em>
          </h2>
          <button
            type="button"
            className={estilos.cerrar}
            aria-label="Cerrar"
            onClick={onCerrar}
          >
            ×
          </button>
        </div>

        <div className={estilos.cuerpo}>
          {lineas.length === 0 ? (
            <p className={estilos.vacio}>
              Tu pedido está vacío. Cierra este panel y toca «Agregar» en el
              sabor que quieras.
            </p>
          ) : (
            <>
              <ul className={estilos.lista}>
                {lineas.map((linea) => (
                  <li key={linea.clave} className={estilos.linea}>
                    <div>
                      <span className={estilos.nombreLinea}>{linea.nombre}</span>
                      <span className={estilos.presLinea}>
                        {NOMBRE_PRESENTACION[linea.presentacion]}
                      </span>
                    </div>
                    <Stepper
                      nombre={`${linea.nombre} (${NOMBRE_PRESENTACION[linea.presentacion]})`}
                      cantidad={linea.cantidad}
                      onMas={() => pedido.agregar(linea.clave)}
                      onMenos={() => pedido.quitar(linea.clave)}
                    />
                  </li>
                ))}
              </ul>

              <div className={estilos.campos}>
                <label className={estilos.campo} htmlFor="c-nombre">
                  <span>Tu nombre</span>
                  <input
                    id="c-nombre"
                    type="text"
                    autoComplete="name"
                    placeholder="Ej. Ramona Díaz"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                  />
                </label>

                <button
                  type="button"
                  className={estilos.fiesta}
                  aria-pressed={fiesta}
                  onClick={() => setFiesta((actual) => !actual)}
                >
                  <i aria-hidden="true">✓</i>
                  ¿Es para una fiesta o evento?
                </button>

                {fiesta && (
                  <label className={estilos.campo} htmlFor="c-personas">
                    <span>¿Para cuántas personas? (opcional)</span>
                    <input
                      id="c-personas"
                      type="text"
                      inputMode="numeric"
                      placeholder="Ej. 30"
                      value={personas}
                      onChange={(e) => setPersonas(e.target.value)}
                    />
                  </label>
                )}

                <label className={estilos.campo} htmlFor="c-nota">
                  <span>Algo más que debamos saber (opcional)</span>
                  <textarea
                    id="c-nota"
                    rows="2"
                    placeholder="Cuéntanos si algo debe ir distinto."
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
            </>
          )}
        </div>
      </aside>
    </>
  )
}

export default PanelPedido
