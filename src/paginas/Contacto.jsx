import BandaEncabezado from '../components/secciones/BandaEncabezado.jsx'
import ViasContacto from '../components/secciones/ViasContacto.jsx'
import ContactoRemision from '../components/secciones/ContactoRemision.jsx'
import PedidoEnTresPasos from '../components/secciones/PedidoEnTresPasos.jsx'
import Boton from '../components/ui/Boton.jsx'
import IconoWhatsApp from '../components/ui/IconoWhatsApp.jsx'
import { enlaceWhatsApp } from '../utils/whatsapp.js'
import estilos from './Contacto.module.css'

/**
 * Vista Contacto — docs/06-diseno.md §6.4 (v4.0.0).
 *
 * No lleva banda de llamada: ya es la pagina de contacto (§5.9). Por eso solo
 * tiene dos festones, y el ultimo bloque enlaza directo con el pie.
 *
 * Ya no es la pagina del pedido (eso paso al Menu, §8.1): aqui solo queda el
 * boton directo a WhatsApp (sin mensaje) y la remision al Menu.
 */
function Contacto() {
  return (
    <>
      <BandaEncabezado
        vista="Contacto"
        titulo="Escríbenos y"
        acento="lo coordinamos"
        parrafo="¿Tienes una duda o quieres hablar con nosotros? Escríbenos por WhatsApp y te respondemos."
        accion={
          <>
            <Boton href={enlaceWhatsApp()} tamano="grande">
              <IconoWhatsApp />
              Escribir por WhatsApp
            </Boton>
            <Boton to="/menu#tu-pedido" variante="enlace">
              ¿Quieres pedir? Ve al menú
            </Boton>
          </>
        }
        media={
          <div className={estilos.sello}>
            <img
              className={estilos.selloLogo}
              src="/img/marca/logo-badge-hd.png"
              alt=""
              width="170"
              height="170"
            />
            <p className={estilos.selloLeyenda}>
              <em className={estilos.it}>pedidos</em> a domicilio
            </p>
          </div>
        }
      />

      <section className="seccion">
        <div className={`contenedor ${estilos.rejilla}`}>
          <ViasContacto />
          <ContactoRemision />
        </div>
      </section>

      <PedidoEnTresPasos />
    </>
  )
}

export default Contacto
