import { useState } from 'react'
import Logo from './Logo.jsx'
import './Navbar.css'

const links = ['Productos', 'Características', 'Precios', 'Recursos', 'Empresa']

function Navbar() {
  // En pantallas chicas los links se esconden detrás de un botón de menú
  const [open, setOpen] = useState(false)

  return (
    <header className="navbar-wrap container">
      <nav className="navbar clay-card">
        <Logo />

        <ul className={`nav-links ${open ? 'is-open' : ''}`}>
          {links.map((link) => (
            <li key={link}>
              <a href="#" onClick={() => setOpen(false)}>
                {link}
              </a>
            </li>
          ))}
        </ul>

        <a href="#" className="btn-primary nav-cta">
          Comenzar gratis
        </a>

        <button
          className="nav-toggle"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>
    </header>
  )
}

export default Navbar
