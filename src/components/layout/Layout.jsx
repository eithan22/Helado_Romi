import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'

import BarraAviso from './BarraAviso.jsx'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import estilos from './Layout.module.css'

/**
 * Marco comun de las cuatro vistas — docs/06-diseno.md §5.1, §5.2 y §5.12.
 * Es la ruta padre: cada pagina se pinta dentro del <main> via <Outlet>.
 */
function Layout() {
  const { pathname } = useLocation()

  // Al cambiar de vista, el navegador conserva el scroll anterior. 'instant'
  // porque html tiene scroll-behavior: smooth y aqui no queremos el viaje.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <>
      {/* Accesibilidad: primer elemento tabulable de la pagina (RNF-04) */}
      <a className="saltar-al-contenido" href="#contenido-principal">
        Saltar al contenido
      </a>

      <BarraAviso />
      <Header />

      <main id="contenido-principal" className={estilos.principal}>
        <Outlet />
      </main>

      <Footer />
    </>
  )
}

export default Layout
