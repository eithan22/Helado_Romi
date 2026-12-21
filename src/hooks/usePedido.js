import { useEffect, useState } from 'react'

import { CLAVE_PEDIDO } from '../config.js'

const TOPE_CANTIDAD = 99

/**
 * Migra un objeto de cantidades a claves "id|presentacion". Las claves viejas
 * (sin "|", de antes del pedido mixto) pasan a vasito ("|v") y se suman si ya
 * existiera una línea con esa clave.
 */
function migrar(cantidades) {
  const migrado = {}
  Object.entries(cantidades || {}).forEach(([clave, cantidad]) => {
    if (!(cantidad > 0)) return
    const claveNueva = clave.includes('|') ? clave : `${clave}|v`
    migrado[claveNueva] = (migrado[claveNueva] || 0) + cantidad
  })
  return migrado
}

function leerGuardado() {
  try {
    const bruto = localStorage.getItem(CLAVE_PEDIDO)
    return migrar(bruto ? JSON.parse(bruto) : {})
  } catch {
    return {}
  }
}

/**
 * Estado del carrito del Menú — docs/06-diseno.md §6.2.5 y §8.2 (pedido mixto,
 * v4.1.0). Cada línea es sabor + presentación: la clave es "id|v" (vasito) o
 * "id|f" (fundita), así un mismo sabor puede pedirse en las dos a la vez.
 *
 * `cantidades` es `{ [idDeSabor+"|"+presentacion]: cantidad }`. Persiste en
 * localStorage y se sincroniza entre pestañas con BroadcastChannel + el evento
 * 'storage' — version para el sitio real de lo que el canvas resuelve con un
 * setInterval de sondeo y postMessage al padre (parches para sus iframes, no
 * para producción).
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
      canal.onmessage = (evento) => setCantidades(migrar(evento.data))
    } catch {
      // BroadcastChannel no esta en todos los navegadores: el evento 'storage'
      // de abajo ya cubre la sincronizacion entre pestanas.
    }

    function alCambiarStorage(evento) {
      if (evento.key !== CLAVE_PEDIDO) return
      try {
        setCantidades(migrar(evento.newValue ? JSON.parse(evento.newValue) : {}))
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

  function agregar(clave) {
    setCantidades((actual) => ({
      ...actual,
      [clave]: Math.min((actual[clave] || 0) + 1, TOPE_CANTIDAD),
    }))
  }

  function quitar(clave) {
    setCantidades((actual) => {
      const siguiente = (actual[clave] || 0) - 1
      if (siguiente <= 0) {
        const { [clave]: _omitida, ...resto } = actual
        return resto
      }
      return { ...actual, [clave]: siguiente }
    })
  }

  // Todas las claves ("id|v" e "id|f") que pertenecen a un sabor, en el orden
  // en que se agregaron (el orden de Object.keys, que JS conserva).
  function lineasDe(id) {
    return Object.keys(cantidades).filter((clave) => clave.split('|')[0] === id)
  }

  /** Suma de todas las presentaciones de un sabor — lo que pinta LaCarta. */
  function cantidadDeSabor(id) {
    return lineasDe(id).reduce((suma, clave) => suma + cantidades[clave], 0)
  }

  /** "Agregar al pedido" de LaCarta: suma a la primera línea del sabor, o crea una en vasito. */
  function agregarSabor(id) {
    const lineas = lineasDe(id)
    agregar(lineas.length ? lineas[0] : `${id}|v`)
  }

  /** Stepper de la fila de LaCarta: resta de la última línea del sabor. */
  function quitarSabor(id) {
    const lineas = lineasDe(id)
    if (lineas.length) quitar(lineas[lineas.length - 1])
  }

  /** Mueve la cantidad de una línea a la otra presentación del mismo sabor (TuPedido). */
  function cambiarPresentacion(clave, presentacion) {
    const [id, actual] = clave.split('|')
    if (actual === presentacion) return
    const claveNueva = `${id}|${presentacion}`

    setCantidades((cantidadesActuales) => {
      const resto = { ...cantidadesActuales }
      const cantidadAMover = resto[clave] || 0
      delete resto[clave]
      resto[claveNueva] = Math.min((resto[claveNueva] || 0) + cantidadAMover, TOPE_CANTIDAD)
      return resto
    })
  }

  /** "+ Agregar también en vasito/fundita" de TuPedido: crea la otra línea con 1. */
  function agregarOtraPresentacion(clave) {
    const [id, presentacion] = clave.split('|')
    const otra = presentacion === 'v' ? 'f' : 'v'
    agregar(`${id}|${otra}`)
  }

  const total = Object.values(cantidades).reduce((suma, n) => suma + n, 0)

  return {
    cantidades,
    agregar,
    quitar,
    cantidadDeSabor,
    agregarSabor,
    quitarSabor,
    cambiarPresentacion,
    agregarOtraPresentacion,
    total,
  }
}
