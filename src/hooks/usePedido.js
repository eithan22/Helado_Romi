import { useEffect, useState } from 'react'

import { CLAVE_PEDIDO } from '../config.js'

const TOPE_CANTIDAD = 99

function leerGuardado() {
  try {
    const bruto = localStorage.getItem(CLAVE_PEDIDO)
    return bruto ? JSON.parse(bruto) : {}
  } catch {
    return {}
  }
}

/**
 * Estado del carrito del Menú — docs/06-diseno.md §8.2.
 *
 * `cantidades` es `{ [idDeSabor]: cantidad }`. Persiste en localStorage y se
 * sincroniza entre pestañas con BroadcastChannel + el evento 'storage' —
 * version para el sitio real de lo que el canvas resuelve con un setInterval
 * de sondeo y postMessage al padre (parches para sus iframes, no para
 * producción; el documento lo dice explicito en §8.2).
 *
 * Primer hook del proyecto: antes ningun estado se compartia entre mas de dos
 * hermanos. Aqui lo necesitan LaCarta, BarraPedido y TuPedido a la vez.
 */
export function usePedido() {
  const [cantidades, setCantidades] = useState(leerGuardado)

  useEffect(() => {
    try {
      localStorage.setItem(CLAVE_PEDIDO, JSON.stringify(cantidades))
    } catch {
      // localStorage puede fallar (modo privado, cuota llena): el pedido sigue
      // funcionando en esta pestaña, solo no sobrevive a un recargo.
    }
  }, [cantidades])

  useEffect(() => {
    let canal
    try {
      canal = new BroadcastChannel('pedido')
      canal.onmessage = (evento) => setCantidades(evento.data || {})
    } catch {
      // BroadcastChannel no esta en todos los navegadores: el evento 'storage'
      // de abajo ya cubre la sincronizacion entre pestanas.
    }

    function alCambiarStorage(evento) {
      if (evento.key !== CLAVE_PEDIDO) return
      try {
        setCantidades(evento.newValue ? JSON.parse(evento.newValue) : {})
      } catch {
        // valor corrupto en otra pestana: se ignora, esta pestana conserva lo suyo
      }
    }

    window.addEventListener('storage', alCambiarStorage)
    return () => {
      window.removeEventListener('storage', alCambiarStorage)
      canal?.close()
    }
  }, [])

  function agregar(id) {
    setCantidades((actual) => ({
      ...actual,
      [id]: Math.min((actual[id] || 0) + 1, TOPE_CANTIDAD),
    }))
  }

  function quitar(id) {
    setCantidades((actual) => {
      const siguiente = (actual[id] || 0) - 1
      if (siguiente <= 0) {
        const { [id]: _omitido, ...resto } = actual
        return resto
      }
      return { ...actual, [id]: siguiente }
    })
  }

  const total = Object.values(cantidades).reduce((suma, n) => suma + n, 0)

  return { cantidades, agregar, quitar, total }
}
