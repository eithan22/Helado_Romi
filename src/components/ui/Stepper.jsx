import estilos from './Stepper.module.css'

/**
 * Stepper de cantidad — docs/06-diseno.md §5.6. Píldora con borde fresa de
 * 1.5px y dos botones de 44×44 reales (sin ayuda de padding).
 *
 * Lo usan AgregarSabor (la cantidad de la hoja) y PanelPedido (una por línea).
 *
 * @param {{ nombre: string, cantidad: number, onMas: () => void,
 *           onMenos: () => void }} props
 */
function Stepper({ nombre, cantidad, onMas, onMenos }) {
  return (
    <span
      className={estilos.paso}
      role="group"
      aria-label={`Cantidad de ${nombre}`}
    >
      <button type="button" aria-label="Quitar uno" onClick={onMenos}>
        −
      </button>
      <span className={estilos.numero}>{cantidad}</span>
      <button type="button" aria-label="Agregar uno" onClick={onMas}>
        +
      </button>
    </span>
  )
}

export default Stepper
