/**
 * Icono de Instagram. Inline y no desde lucide-react porque lucide no incluye
 * iconos de marca (si trae los genericos: reloj, pin, etc.).
 *
 * Sin props: el tamano lo decide quien lo usa, con una regla CSS sobre el svg
 * descendiente. Siempre decorativo.
 */
function IconoInstagram() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="3.8" />
      <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default IconoInstagram
