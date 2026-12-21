import Boton from '../ui/Boton.jsx'
import Feston from '../ui/Feston.jsx'
import IconoWhatsApp from '../ui/IconoWhatsApp.jsx'
import estilos from './BandaLlamada.module.css'

/**
 * Banda de llamada final — docs/06-diseno.md §5.11.
 *
 * La usan Inicio y Nosotros con textos distintos (el Menú la perdió en la
 * v4.0.0 — termina en "Tu pedido", que ya es la conversión; Contacto nunca la
 * llevó: ya es la página de contacto). Trae su propio festón fresa porque el
 * documento dice que va "precedida siempre" de él.
 *
 * La palabra de acento va SIEMPRE al final del titular: es así en los tres
 * textos reales de §5.11. Si alguna vez va en medio, cambia esta firma.
 *
 * El festón se envuelve en el color de la sección anterior: si arriba no hay
 * --leche, sin eso queda una franja clara de 22px (§4.2).
 *
 * @param {{ titulo: string, acento: string, parrafo: string,
 *           fondoPrevio?: string }} props
 */
function BandaLlamada({ titulo, acento, parrafo, fondoPrevio = 'var(--leche)' }) {
  return (
    <>
      <div style={{ backgroundColor: fondoPrevio }}>
        <Feston color="var(--fresa)" />
      </div>

      <section className={estilos.banda}>
        <div className={`contenedor ${estilos.rejilla}`}>
          <div>
            <h2 className={estilos.titulo}>
              {titulo} <em className={estilos.it}>{acento}</em>
            </h2>
            <p className={estilos.parrafo}>{parrafo}</p>
          </div>

          {/* Todas las acciones del sitio desembocan en el pedido del Menú (§8.1) */}
          <Boton to="/menu#tu-pedido" variante="leche">
            <IconoWhatsApp />
            Hacer mi pedido
          </Boton>
        </div>
      </section>
    </>
  )
}

export default BandaLlamada
