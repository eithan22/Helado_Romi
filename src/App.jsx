import { Route, Routes } from 'react-router-dom'

import Layout from './components/layout/Layout.jsx'
import Inicio from './paginas/Inicio.jsx'
import Menu from './paginas/Menu.jsx'
import Nosotros from './paginas/Nosotros.jsx'
import Contacto from './paginas/Contacto.jsx'
import NoEncontrada from './paginas/NoEncontrada.jsx'

/**
 * Raiz de la aplicacion: solo declara las rutas (06-diseno.md §6, cuatro
 * vistas). El marco comun —cabecera, main y pie— vive en Layout, que es la
 * ruta padre; cada pagina solo aporta su contenido via <Outlet>.
 */
function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Inicio />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/contacto" element={<Contacto />} />
        {/* Sin esto, una URL mal escrita deja la pagina en blanco */}
        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
  )
}

export default App
