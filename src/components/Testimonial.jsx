import { useEffect, useState } from 'react'
import './Testimonial.css'

// Testimonios de ejemplo (ficticios). El primero es el del diseño.
const testimonials = [
  {
    quote:
      'Clay cambió por completo la forma en que trabajamos. Más claridad, más foco, mejores resultados.',
    name: 'Camila Torres',
    role: 'Directora de Proyectos en Green Studio',
    color: 'var(--peach)',
  },
  {
    quote:
      'Pasamos de cinco herramientas a una sola. El equipo se organiza solo y las reuniones se acortaron a la mitad.',
    name: 'Martín Sosa',
    role: 'CTO en Nubo Labs',
    color: 'var(--sage)',
  },
  {
    quote:
      'Es lindo de usar y simple de entender. Lo adoptó todo el equipo en una semana, sin capacitación.',
    name: 'Lucía Fernández',
    role: 'Product Manager en Bolt',
    color: 'var(--lavender)',
  },
]

const initials = (name) =>
  name
    .split(' ')
    .map((part) => part[0])
    .join('')

function Testimonial() {
  const [active, setActive] = useState(0)

  // Avanza solo cada 6 segundos; al elegir un punto se reinicia el contador
  useEffect(() => {
    const id = setTimeout(() => setActive((active + 1) % testimonials.length), 6000)
    return () => clearTimeout(id)
  }, [active])

  const t = testimonials[active]

  return (
    <article className="testimonial clay-card">
      <span className="quote-mark" aria-hidden="true">
        “
      </span>

      <blockquote key={active} className="testimonial-body">
        <p>“{t.quote}”</p>
        <footer className="testimonial-author">
          <span className="avatar" style={{ background: t.color }} aria-hidden="true">
            {initials(t.name)}
          </span>
          <span>
            <strong>{t.name}</strong>
            <small>{t.role}</small>
          </span>
        </footer>
      </blockquote>

      <div className="testimonial-dots" role="tablist" aria-label="Testimonios">
        {testimonials.map((item, i) => (
          <button
            key={item.name}
            role="tab"
            aria-selected={i === active}
            aria-label={`Testimonio de ${item.name}`}
            className={i === active ? 'is-active' : ''}
            onClick={() => setActive(i)}
          />
        ))}
      </div>
    </article>
  )
}

export default Testimonial
