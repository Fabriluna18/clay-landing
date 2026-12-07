import { useId } from 'react'
import './CtaBanner.css'

// Maceta de arcilla con planta, esfera beige de fondo y pelotita durazno
function Plant() {
  const id = useId()
  const pot = `${id}-pot`
  const leaf = `${id}-leaf`
  const ball = `${id}-ball`
  const back = `${id}-back`

  return (
    <svg viewBox="0 0 240 180" className="cta-plant" aria-hidden="true">
      <defs>
        <radialGradient id={back} cx="35%" cy="30%" r="75%">
          <stop offset="0%" stopColor="#fbf1e6" />
          <stop offset="100%" stopColor="#e9d6c1" />
        </radialGradient>
        <linearGradient id={pot} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fbf3ea" />
          <stop offset="100%" stopColor="#e6d2bc" />
        </linearGradient>
        <linearGradient id={leaf} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#b3d8be" />
          <stop offset="100%" stopColor="#7fae8f" />
        </linearGradient>
        <radialGradient id={ball} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#f9c3a0" />
          <stop offset="100%" stopColor="#e48c5c" />
        </radialGradient>
      </defs>

      {/* Esfera de fondo */}
      <circle cx="58" cy="112" r="50" fill={`url(#${back})`} />

      {/* Hojas */}
      <g fill={`url(#${leaf})`}>
        <path d="M118 92 C 86 84, 66 50, 76 22 C 104 34, 122 62, 118 92 Z" />
        <path d="M128 92 C 140 58, 170 36, 200 34 C 196 66, 166 92, 128 92 Z" />
        <path d="M122 92 C 110 64, 118 30, 140 10 C 156 38, 146 72, 122 92 Z" />
      </g>
      {/* Nervaduras */}
      <g stroke="rgba(255,255,255,0.45)" strokeWidth="2.5" strokeLinecap="round" fill="none">
        <path d="M114 86 C 100 70, 88 50, 80 28" />
        <path d="M134 88 C 154 70, 174 52, 194 38" />
        <path d="M124 86 C 126 62, 132 38, 140 16" />
      </g>

      {/* Maceta */}
      <path
        d="M80 96 H 168 Q 172 96 171 100 L 162 158 Q 160 168 150 168 H 98 Q 88 168 86 158 L 77 100 Q 76 96 80 96 Z"
        fill={`url(#${pot})`}
      />
      <rect x="72" y="90" width="104" height="16" rx="8" fill="#f8eee3" />
      <path d="M86 104 L 92 150" stroke="rgba(255,255,255,0.7)" strokeWidth="4" strokeLinecap="round" />

      {/* Pelotita */}
      <circle cx="176" cy="150" r="22" fill={`url(#${ball})`} />
      <ellipse cx="169" cy="141" rx="6" ry="4" fill="rgba(255,255,255,0.4)" />
    </svg>
  )
}

function CtaBanner() {
  return (
    <section className="container cta-wrap">
      <div className="cta clay-card">
        <Plant />

        <div className="cta-text">
          <h2>¿Listo para llevar tu productividad a otro nivel?</h2>
          <p>Unite a miles de personas y equipos que ya están logrando más con Clay.</p>
        </div>

        <div className="cta-action">
          <a href="#" className="btn-primary">
            Comenzar ahora
          </a>
          <small>Gratis para siempre. Sin tarjeta.</small>
        </div>
      </div>
    </section>
  )
}

export default CtaBanner
