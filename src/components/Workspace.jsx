import './Workspace.css'

const items = ['Proyectos y tareas', 'Archivos y documentos', 'Chat y comentarios', 'Integraciones']

function Workspace() {
  return (
    <article className="workspace clay-card">
      <div className="workspace-text">
        <h2>
          Todo tu trabajo,
          <br />
          en un solo lugar.
        </h2>
        <p>Desde proyectos grandes hasta tareas diarias, Clay se adapta a vos.</p>

        <ul className="workspace-list">
          {items.map((item) => (
            <li key={item}>
              <span className="mini-check" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="0.75rem" height="0.75rem">
                  <path
                    d="M6 12.5l4 4 8-9"
                    fill="none"
                    stroke="#fff"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      {/* Mini panel de la app, dibujado con CSS */}
      <div className="ws-mock" aria-hidden="true">
        <div className="ws-sidebar">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <span key={i} className={`ws-nav ${i === 1 ? 'is-active' : ''}`}>
              <i />
              <b />
            </span>
          ))}
        </div>

        <div className="ws-main">
          <div className="ws-topbar">
            <span className="ws-pill" />
            <span className="ws-dot" />
          </div>

          <div className="ws-chart">
            <svg viewBox="0 0 200 60" preserveAspectRatio="none">
              <path
                d="M8 42 C 30 10, 48 10, 66 34 S 104 56, 124 30 S 164 8, 192 22"
                fill="none"
                stroke="#fde7d6"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="ws-bottom">
            <span className="ws-tile ws-tile--green">
              <b />
              <b />
            </span>
            <span className="ws-tile">
              <b />
              <b />
              <em />
            </span>
          </div>
        </div>
      </div>
    </article>
  )
}

export default Workspace
