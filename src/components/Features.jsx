import './Features.css'

// Íconos SVG simples en blanco, para poner sobre las fichas de color
const icons = {
  users: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 18.5c0-3.2 2.7-5.3 6-5.3s6 2.1 6 5.3z" />
      <circle cx="16.5" cy="9" r="2.4" opacity="0.85" />
      <path d="M15.8 13.4c2.9-.4 5.2 1.4 5.2 4.6h-4.4c0-1.8-.3-3.3-.8-4.6z" opacity="0.85" />
    </>
  ),
  calendar: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="3.5" fill="none" stroke="#fff" strokeWidth="2.2" />
      <path d="M3.5 9.5h17" stroke="#fff" strokeWidth="2.2" />
      <path d="M8 3v4M16 3v4" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="8.5" cy="13.5" r="1.2" />
      <circle cx="12" cy="13.5" r="1.2" />
      <circle cx="15.5" cy="13.5" r="1.2" />
      <circle cx="8.5" cy="16.8" r="1.2" />
    </>
  ),
  chart: (
    <>
      <rect x="4" y="12" width="4" height="8" rx="1.5" />
      <rect x="10" y="8" width="4" height="12" rx="1.5" />
      <rect x="16" y="4" width="4" height="16" rx="1.5" />
    </>
  ),
  shield: (
    <>
      <path d="M12 2.8l7.5 3v5.6c0 4.6-3.1 8.2-7.5 9.8-4.4-1.6-7.5-5.2-7.5-9.8V5.8z" />
      <path
        d="M8.6 12l2.4 2.4 4.4-4.6"
        fill="none"
        stroke="#f4c45a"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>
  ),
}

const features = [
  {
    icon: 'users',
    color: 'var(--lavender)',
    title: ['Colaboración', 'sin límites'],
    text: 'Trabajá en equipo en tiempo real, estés donde estés.',
  },
  {
    icon: 'calendar',
    color: 'var(--peach)',
    title: ['Organización', 'inteligente'],
    text: 'Calendarios, tareas y recordatorios para mantener todo en orden.',
  },
  {
    icon: 'chart',
    color: 'var(--sage)',
    title: ['Productividad', 'que se nota'],
    text: 'Herramientas simples que te ayudan a avanzar más.',
  },
  {
    icon: 'shield',
    color: 'var(--yellow)',
    title: ['Seguridad', 'ante todo'],
    text: 'Tus datos siempre protegidos con los más altos estándares.',
  },
]

function Features() {
  return (
    <section className="container features">
      {features.map((f) => (
        <article className="feature clay-card" key={f.icon}>
          <span className="feature-icon" style={{ background: f.color }}>
            <svg viewBox="0 0 24 24" width="1.75rem" height="1.75rem" fill="#fff" aria-hidden="true">
              {icons[f.icon]}
            </svg>
          </span>
          <h3>
            {f.title[0]}
            <br />
            {f.title[1]}
          </h3>
          <p>{f.text}</p>
        </article>
      ))}
    </section>
  )
}

export default Features
