// Fila de dos columnas: "Todo tu trabajo" (izquierda) + testimonio (derecha)
import Workspace from './Workspace.jsx'
import Testimonial from './Testimonial.jsx'
import './Showcase.css'

function Showcase() {
  return (
    <section className="container showcase">
      <Workspace />
      <Testimonial />
    </section>
  )
}

export default Showcase
