import Logo from './Logo.jsx'
import './Footer.css'

const links = ['Privacidad', 'Términos', 'Contacto', 'Soporte']

// Año actual para el copyright (se calcula una vez, al cargar la página)
const year = new Date().getFullYear()

const socials = [
  {
    name: 'Twitter',
    icon: (
      <path d="M22 5.9c-.7.3-1.5.5-2.3.6.8-.5 1.5-1.3 1.8-2.2-.8.5-1.7.8-2.6 1a4.1 4.1 0 0 0-7 3.7A11.6 11.6 0 0 1 3.4 4.7a4.1 4.1 0 0 0 1.3 5.5c-.7 0-1.3-.2-1.9-.5 0 2 1.4 3.7 3.3 4.1-.6.2-1.2.2-1.9.1a4.1 4.1 0 0 0 3.8 2.8A8.2 8.2 0 0 1 2 18.4 11.6 11.6 0 0 0 8.3 20c7.5 0 11.7-6.3 11.7-11.7v-.5c.8-.6 1.5-1.3 2-2.1z" />
    ),
  },
  {
    name: 'LinkedIn',
    icon: (
      <>
        <rect x="3.5" y="9" width="4" height="11.5" rx="1" />
        <circle cx="5.5" cy="5" r="2.2" />
        <path d="M10 9h3.8v1.7c.6-1.1 2-2 3.8-2 3.1 0 3.9 2 3.9 4.7v7.1h-4v-6.2c0-1.4-.3-2.6-1.8-2.6s-1.9 1.1-1.9 2.6v6.2H10z" />
      </>
    ),
  },
  {
    name: 'Instagram',
    icon: (
      <>
        <rect
          x="3.5"
          y="3.5"
          width="17"
          height="17"
          rx="5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
        />
        <circle cx="12" cy="12" r="3.8" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="17" cy="7" r="1.3" />
      </>
    ),
  },
]

function Footer() {
  return (
    <footer className="container footer-wrap">
      <div className="footer clay-card">
        <div className="footer-brand">
          <Logo size={28} />
          <small>© {year} Clay. Todos los derechos reservados.</small>
        </div>

        <nav aria-label="Enlaces legales">
          <ul className="footer-links">
            {links.map((link) => (
              <li key={link}>
                <a href="#">{link}</a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="footer-socials">
          {socials.map((s) => (
            <li key={s.name}>
              <a href="#" aria-label={s.name}>
                <svg viewBox="0 0 24 24" width="1.25rem" height="1.25rem" fill="currentColor" aria-hidden="true">
                  {s.icon}
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}

export default Footer
