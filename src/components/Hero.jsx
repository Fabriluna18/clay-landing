import './Hero.css'

// Filas de la checklist de la ilustración: color del check y largo de la barra
const tasks = [
  { color: 'var(--lavender)', width: '78%' },
  { color: 'var(--peach)', width: '70%' },
  { color: 'var(--sage)', width: '62%' },
]

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" width="1.375rem" height="1.375rem" aria-hidden="true">
      <path
        d="M6 12.5l4 4 8-9"
        fill="none"
        stroke="#fff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Hero() {
  return (
    <section className="container hero-wrap">
      <div className="hero clay-card">
        <div className="hero-text">
          <a href="#" className="hero-badge">
            <span className="hero-badge-tag">NUEVO</span>
            Presentamos Clay 2.0
            <span className="hero-badge-arrow" aria-hidden="true">›</span>
          </a>

          <h1>
            Organizá tu trabajo.
            <br />
            Enfocate en lo que realmente importa.
          </h1>

          <p className="hero-subtitle">
            Clay te ayuda a planificar, colaborar y hacer más, con menos esfuerzo.
          </p>

          <div className="hero-actions">
            <a href="#" className="btn-primary">
              Comenzar gratis
            </a>
            <a href="#" className="hero-video">
              <span className="hero-play" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="0.875rem" height="0.875rem">
                  <path d="M7 4.5v15l12-7.5z" fill="currentColor" />
                </svg>
              </span>
              Ver video
            </a>
          </div>
        </div>

        {/* Ilustración 3D hecha con CSS */}
        <div className="hero-art" aria-hidden="true">
          <div className="art-backdrop" />
          <div className="art-board">
            {tasks.map((task, i) => (
              <div className="art-row" key={i}>
                <span className="art-check" style={{ background: task.color }}>
                  <CheckIcon />
                </span>
                <span
                  className="art-bar"
                  style={{ background: task.color, width: task.width }}
                />
              </div>
            ))}
          </div>
          <div className="art-ball art-ball--small" />
          <div className="art-ball art-ball--big" />
        </div>
      </div>
    </section>
  )
}

export default Hero
