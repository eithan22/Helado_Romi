import negocio from '../../data/negocio.json'
import estilos from './Footer.module.css'

/**
 * Footer base del sitio.
 *
 * ALCANCE DE ESTA FASE: nombre del negocio y ano calculado dinamicamente.
 * El ano cumple ya RF-09.2 (nunca hardcodeado).
 * Todavia NO incluye RF-09.1 (datos de contacto: WhatsApp e Instagram), porque
 * los enlaces dependen de utilidades de formato que se construyen mas adelante.
 */
function Footer() {
  // Se calcula en cada render, no al cargar el modulo: asi una pestana abierta
  // durante el cambio de ano se corrige al siguiente render.
  const anoActual = new Date().getFullYear()

  return (
    <footer className={estilos.footer}>
      <div className={`contenedor ${estilos.interior}`}>
        <p className={estilos.derechos}>
          © {anoActual} {negocio.nombre}. Hecho en casa, en República Dominicana.
        </p>
      </div>
    </footer>
  )
}

export default Footer
