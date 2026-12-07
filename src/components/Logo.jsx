// Logo de Clay: una "C" gruesa de arcilla con degradé lavanda + el texto.
// Se reutiliza en la Navbar y en el Footer (size = tamaño en px a escala base;
// se pasa a rem para que crezca con el resto en pantallas grandes).
import { useId } from 'react'
import './Logo.css'

function Logo({ size = 36 }) {
  const gradId = useId()
  const rem = `${size / 16}rem`

  return (
    <a href="#" className="logo" style={{ fontSize: `${(size * 0.85) / 16}rem` }}>
      <svg
        width={rem}
        height={rem}
        viewBox="0 0 40 40"
        aria-hidden="true"
        className="logo-mark"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#b9adf0" />
            <stop offset="100%" stopColor="#7f6fd0" />
          </linearGradient>
        </defs>
        <path
          d="M30 11 A12 12 0 1 0 30 29"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="10"
          strokeLinecap="round"
        />
        {/* Brillo para el efecto "clay" */}
        <path
          d="M14 13 A9 9 0 0 1 22 9.5"
          fill="none"
          stroke="rgba(255,255,255,0.55)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
      <span>Clay.</span>
    </a>
  )
}

export default Logo
