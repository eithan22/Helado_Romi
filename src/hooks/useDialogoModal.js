import { useEffect, useRef } from 'react'

const FOCOSABLE = 'button, [href], input, textarea, [tabindex]:not([tabindex="-1"])'

/**
 * Comportamiento compartido de un dialogo modal (hoja de opciones o carrito
 * lateral, docs/06-diseno.md §6.2.5bis) — docs/06-diseno.md §11.1: bloquea el
 * scroll del fondo, cierra con Escape, atrapa el foco con Tab dentro del
 * contenedor y lo devuelve a quien abrio el dialogo al cerrarse.
 *
 * Quien lo usa debe montar el componente solo mientras el dialogo esta
 * abierto (`{abierto && <Hoja onCerrar={...} />}`): el hook hace su trabajo en
 * el ciclo de montaje/desmontaje, no en una bandera interna.
 */
export function useDialogoModal(onCerrar) {
  const contenedorRef = useRef(null)

  useEffect(() => {
    const disparador = document.activeElement
    const overflowPrevio = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    contenedorRef.current?.querySelector(FOCOSABLE)?.focus()

    function alTeclado(evento) {
      if (evento.key === 'Escape') {
        onCerrar()
        return
      }
      if (evento.key !== 'Tab' || !contenedorRef.current) return

      const focosables = contenedorRef.current.querySelectorAll(FOCOSABLE)
      if (focosables.length === 0) return

      const primero = focosables[0]
      const ultimo = focosables[focosables.length - 1]
      if (evento.shiftKey && document.activeElement === primero) {
        evento.preventDefault()
        ultimo.focus()
      } else if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault()
        primero.focus()
      }
    }

    document.addEventListener('keydown', alTeclado)
    return () => {
      document.body.style.overflow = overflowPrevio
      document.removeEventListener('keydown', alTeclado)
      disparador?.focus?.()
    }
    // El dialogo vive mientras este efecto esta montado: debe correr una sola
    // vez al abrir y limpiar una sola vez al cerrar, no en cada render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return contenedorRef
}
