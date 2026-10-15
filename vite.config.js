import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Configuracion de Vite para la heladeria virtual.
 *
 * Decisiones de esta fase:
 * - Sin alias de rutas: el proyecto es pequeno y las rutas relativas se mantienen
 *   legibles. Si la anidacion crece en fases posteriores, se evalua agregar '@'.
 * - CSS Modules con nombres de clase legibles en desarrollo para facilitar depurar
 *   en el inspector del navegador (en produccion Vite los minifica igual).
 */
export default defineConfig({
  plugins: [react()],
  css: {
    modules: {
      // Ej: Header_tituloNegocio__a1b2c — se identifica el componente de un vistazo
      generateScopedName: '[name]_[local]__[hash:base64:5]',
    },
  },
  server: {
    port: 5173,
    open: false,
  },
})
