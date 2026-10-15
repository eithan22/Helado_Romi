import { CheckCircle2, IceCreamCone } from 'lucide-react'

import Header from './components/layout/Header.jsx'
import Footer from './components/layout/Footer.jsx'
import helados from './data/helados.json'
import negocio from './data/negocio.json'
import { UMBRAL_SCROLL_HEADER } from './config.js'
import estilos from './App.module.css'

/**
 * Raiz de la aplicacion.
 *
 * ALCANCE DE ESTA FASE: solo el esqueleto semantico (header / main / footer) y
 * un panel temporal de verificacion que confirma tres cosas de un vistazo:
 *   1. Los tokens de variables.css llegan al navegador.
 *   2. Los JSON de data/ se leen y se importan correctamente.
 *   3. Los SVG de public/img/helados/ resuelven su ruta.
 *
 * El panel de verificacion (seccion .verificacion) se ELIMINA al construir el
 * Hero y la Vitrina. No es parte del diseno aprobado: es andamiaje.
 */
function App() {
  const disponibles = helados.filter((helado) => helado.disponible)
  const destacados = helados.filter(
    (helado) => helado.destacado && helado.disponible
  )

  // Muestra de tokens de color para comprobar a ojo que la paleta cargo
  const muestrasDeColor = [
    { etiqueta: 'chinola', variable: '--color-chinola' },
    { etiqueta: 'fresa', variable: '--color-fresa' },
    { etiqueta: 'menta', variable: '--color-menta' },
    { etiqueta: 'cacao', variable: '--color-cacao' },
    { etiqueta: 'vitrina', variable: '--color-vitrina' },
    { etiqueta: 'whatsapp', variable: '--color-whatsapp' },
  ]

  return (
    <>
      {/* Accesibilidad: primer elemento tabulable de la pagina (RNF-04) */}
      <a className="saltar-al-contenido" href="#contenido-principal">
        Saltar al contenido
      </a>

      <Header />

      <main id="contenido-principal" className={estilos.principal}>
        <section className={`seccion ${estilos.verificacion}`}>
          <div className="contenedor">
            <p className={estilos.distintivo}>
              <IceCreamCone size={16} aria-hidden="true" />
              Fase 1 — Fundaciones
            </p>

            <h2 className={estilos.titulo}>El andamiaje está en pie</h2>
            <p className={estilos.entradilla}>
              Esta pantalla es temporal: existe solo para comprobar que el
              proyecto arranca, que los tokens visuales se aplican y que los
              datos se leen. Desaparece cuando entren el Hero y la Vitrina.
            </p>

            <ul className={estilos.listaChequeo}>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                Negocio leído de <code>negocio.json</code>:{' '}
                <strong>{negocio.nombre}</strong>
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                Catálogo leído de <code>helados.json</code>:{' '}
                <strong>{helados.length} sabores</strong> ({disponibles.length}{' '}
                disponibles, {destacados.length} destacados)
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                Días de horario cargados:{' '}
                <strong>{negocio.horario.length} de 7</strong>
              </li>
              <li>
                <CheckCircle2 size={18} aria-hidden="true" />
                Umbral de scroll del header:{' '}
                <strong>{UMBRAL_SCROLL_HEADER}px</strong> (aún sin implementar)
              </li>
            </ul>

            <h3 className={estilos.subtitulo}>Tokens de color</h3>
            <ul className={estilos.muestras}>
              {muestrasDeColor.map((muestra) => (
                <li key={muestra.variable} className={estilos.muestra}>
                  <span
                    className={estilos.cuadroColor}
                    style={{ backgroundColor: `var(${muestra.variable})` }}
                  />
                  {muestra.etiqueta}
                </li>
              ))}
            </ul>

            <h3 className={estilos.subtitulo}>
              Imágenes de marcador de posición
            </h3>
            <ul className={estilos.rejillaHelados}>
              {helados.map((helado) => (
                <li key={helado.id} className={estilos.fichaHelado}>
                  <img
                    className={estilos.imagenHelado}
                    src={helado.imagen}
                    alt={`Ilustración del helado de ${helado.nombre}`}
                    width="400"
                    height="400"
                    loading="lazy"
                  />
                  <p className={estilos.nombreHelado}>{helado.nombre}</p>
                  <p className={estilos.metaHelado}>
                    {helado.categoria}
                    {!helado.disponible && ' • agotado hoy'}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}

export default App
