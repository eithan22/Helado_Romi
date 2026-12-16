import { useEffect, useState } from 'react'

import Boton from '../ui/Boton.jsx'
import Feston from '../ui/Feston.jsx'
import helados from '../../data/helados.json'
import estilos from './Favoritos.module.css'

/**
 * "¿Cuál es el tuyo?" — docs/06-diseno.md §6.1.3. La unica pieza interactiva
 * del sitio: funciona por clic Y por hover, con autoplay que se apaga en cuanto
 * el usuario toca algo (cierra P-01).
 *
 * El estado vive aqui y no en hooks/useSelectorFavorito.js porque hay un solo
 * consumidor: son seis lineas, no una abstraccion.
 */

// destacado dice CUALES son los cinco; esta lista dice EN QUE ORDEN se pintan,
// que es el de §6.1.3 y no coincide con el orden de catalogo del JSON.
const ORDEN_FAVORITOS = [
  'chinola',
  'fresa',
  'coco',
  'dulce-de-leche',
  'morir-sonando',
]

const FAVORITOS = ORDEN_FAVORITOS.map((id) =>
  helados.find((sabor) => sabor.id === id)
)

const MS_AUTOPLAY = 4500

// Autochequeo de desarrollo: las dos fuentes de arriba pueden desincronizarse
// si alguien edita helados.json. Solo avisa en dev; no entra al bundle de produccion.
if (import.meta.env.DEV) {
  const marcados = helados.filter((sabor) => sabor.destacado).map((s) => s.id)
  const desalineado =
    FAVORITOS.some((sabor) => !sabor) ||
    marcados.length !== ORDEN_FAVORITOS.length ||
    marcados.some((id) => !ORDEN_FAVORITOS.includes(id))

  if (desalineado) {
    console.error(
      'Favoritos: ORDEN_FAVORITOS y el campo "destacado" de helados.json no coinciden.',
      { enElJson: marcados, enElOrden: ORDEN_FAVORITOS }
    )
  }
}

function Favoritos() {
  const [activo, setActivo] = useState(0)
  // Una vez que el usuario elige, el autoplay no vuelve: el carrusel deja de
  // moverse solo bajo los dedos de quien esta leyendo.
  const [manual, setManual] = useState(false)

  useEffect(() => {
    if (manual) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const id = setInterval(
      () => setActivo((i) => (i + 1) % FAVORITOS.length),
      MS_AUTOPLAY
    )
    return () => clearInterval(id)
  }, [manual])

  function elegir(indice) {
    setActivo(indice)
    setManual(true)
  }

  return (
    <>
      <section
        className={`seccion ${estilos.favoritos}`}
        // El fondo de la seccion entera es el pastel del sabor activo (§2.5).
        // Va inline porque el color es un dato del sabor, no un token.
        style={{ backgroundColor: FAVORITOS[activo].colorFondo }}
      >
        <div className={`contenedor ${estilos.rejilla}`}>
          <div>
            <p className={estilos.epigrafe}>los favoritos de la casa</p>
            <h2 className={estilos.titulo}>¿Cuál es el tuyo?</h2>

            <ul className={estilos.lista}>
              {FAVORITOS.map((sabor, i) => (
                <li key={sabor.id}>
                  <button
                    type="button"
                    className={`${estilos.sabor} ${i === activo ? estilos.saborActivo : ''}`}
                    aria-pressed={i === activo}
                    onClick={() => elegir(i)}
                    onMouseEnter={() => elegir(i)}
                  >
                    <span className={estilos.fila}>
                      <span className={estilos.nombre}>{sabor.nombre}</span>
                      <span className={estilos.precio}>{`RD$${sabor.precio}`}</span>
                    </span>
                    {/* Despliegue sin max-height magico: 0fr -> 1fr (§6.1.3) */}
                    <span className={estilos.desplegable}>
                      <span className={estilos.descripcion}>
                        {sabor.descripcion}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <Boton to="/menu" variante="enlace" className={estilos.verTodos}>
              Ver los 10 sabores
            </Boton>
          </div>

          <div className={estilos.escena}>
            <span className={estilos.fondoGirado} aria-hidden="true" />
            <div className={estilos.marco}>
              {FAVORITOS.map((sabor, i) => (
                <img
                  key={sabor.id}
                  className={`${estilos.foto} ${i === activo ? estilos.fotoActiva : ''}`}
                  /* alt="" : el boton de al lado ya dice el nombre del sabor (§7) */
                  src={sabor.imagen}
                  alt=""
                  width="400"
                  height="400"
                  loading="lazy"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* El festón que anuncia "Como en la casa" va FUERA de la sección pero
          sobre su mismo pastel, para que la costura no se note (§6.1.3). El
          color del festón es el de la sección que viene: --rosa. Si alguna vez
          deja de ir una sección rosa después, este color cambia. */}
      <div
        className={estilos.costura}
        style={{ backgroundColor: FAVORITOS[activo].colorFondo }}
      >
        <Feston color="var(--rosa)" />
      </div>
    </>
  )
}

export default Favoritos
