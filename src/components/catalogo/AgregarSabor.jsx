import { useState } from 'react'

import Boton from '../ui/Boton.jsx'
import Stepper from '../ui/Stepper.jsx'
import { useDialogoModal } from '../../hooks/useDialogoModal.js'
import estilos from './AgregarSabor.module.css'

const PRESENTACIONES = [
  { valor: 'v', texto: 'Vasito' },
  { valor: 'f', texto: 'Fundita' },
]

/**
 * Hoja de opciones para agregar un sabor al pedido — docs/06-diseno.md
 * §6.2.5bis (v4.2.0). Se abre desde el botón "+ Agregar" de la fila de
 * LaCarta; confirma presentación + cantidad de una sola vez en
 * `pedido.agregarPresentacion`. Escritorio: modal centrado. Móvil (<=640px):
 * hoja inferior a todo el ancho (ver .module.css).
 *
 * @param {{ sabor: object, pedido: object, onCerrar: () => void }} props
 */
function AgregarSabor({ sabor, pedido, onCerrar }) {
  const [presentacion, setPresentacion] = useState('v')
  const [cantidad, setCantidad] = useState(1)
  const contenedorRef = useDialogoModal(onCerrar)

  function confirmar() {
    pedido.agregarPresentacion(sabor.id, presentacion, cantidad)
    onCerrar()
  }

  return (
    <>
      <button
        type="button"
        className={estilos.velo}
        aria-label="Cerrar"
        tabIndex={-1}
        onClick={onCerrar}
      />

      <div
        ref={contenedorRef}
        className={estilos.hoja}
        role="dialog"
        aria-modal="true"
        aria-label={`Agregar ${sabor.nombre}`}
      >
        <button
          type="button"
          className={estilos.cerrar}
          aria-label="Cerrar"
          onClick={onCerrar}
        >
          ×
        </button>

        <h3 className={estilos.nombre}>{sabor.nombre}</h3>
        <p className={estilos.descripcion}>{sabor.descripcion}</p>

        <p className={estilos.etiquetaCampo}>¿Cómo lo quieres?</p>
        <div className={estilos.opciones} role="group" aria-label="Presentación">
          {PRESENTACIONES.map((opcion) => (
            <button
              key={opcion.valor}
              type="button"
              className={estilos.opcion}
              aria-pressed={presentacion === opcion.valor}
              onClick={() => setPresentacion(opcion.valor)}
            >
              {opcion.texto}
            </button>
          ))}
        </div>

        <div className={estilos.filaCantidad}>
          <span className={estilos.etiquetaCampo}>Cantidad</span>
          <Stepper
            nombre={sabor.nombre}
            cantidad={cantidad}
            onMas={() => setCantidad((n) => Math.min(n + 1, 99))}
            onMenos={() => setCantidad((n) => Math.max(n - 1, 1))}
          />
        </div>

        <Boton onClick={confirmar} className={estilos.confirmar}>
          Agregar al pedido
        </Boton>
      </div>
    </>
  )
}

export default AgregarSabor
