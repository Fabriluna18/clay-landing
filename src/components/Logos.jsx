import './Logos.css'

// Marcas ficticias del diseño, con íconos SVG simples en gris
const brands = [
  {
    name: 'Acme',
    icon: (
      <>
        <path d="M12 2.5l8.5 4.7v9.6L12 21.5l-8.5-4.7V7.2z" opacity="0.55" />
        <path d="M12 2.5l8.5 4.7L12 12 3.5 7.2z" />
        <path d="M12 12v9.5l-8.5-4.7V7.2z" opacity="0.8" />
      </>
    ),
  },
  {
    name: 'circle',
    icon: <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="3.5" />,
  },
  {
    name: 'Sitemark',
    icon: (
      <path
        d="M18 7.5A7.5 7.5 0 0 0 5 9.5M6 16.5A7.5 7.5 0 0 0 19 14.5M5 4.5v5h5M19 19.5v-5h-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    name: 'waves',
    icon: (
      <path
        d="M4 6v8a3 3 0 0 0 6 0V8m0 0v6a3 3 0 0 0 6 0V6m0 2v6a3 3 0 0 0 4 2.8"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    ),
  },
  {
    name: 'Bolt',
    icon: <path d="M13.5 2L5 13.5h6L9.5 22 19 9.5h-6.2z" />,
  },
  {
    name: 'shine',
    icon: (
      <>
        <circle cx="12" cy="12" r="4" />
        <path
          d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </>
    ),
  },
]

function Logos() {
  return (
    <section className="container logos-wrap">
      <div className="logos clay-card">
        <p>Más de 10.000 equipos ya confían en Clay</p>
        <ul>
          {brands.map((brand) => (
            <li key={brand.name}>
              <svg viewBox="0 0 24 24" width="1.75rem" height="1.75rem" fill="currentColor" aria-hidden="true">
                {brand.icon}
              </svg>
              {brand.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Logos
