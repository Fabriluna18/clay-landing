// Cada sección de la landing se agrega acá como componente, paso por paso:
// Navbar ✔, Hero ✔, Features, Workspace, Testimonial, Logos, CtaBanner y Footer.
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
      </main>
    </>
  )
}

export default App
