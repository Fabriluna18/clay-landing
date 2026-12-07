// Cada sección de la landing se agrega acá como componente, paso por paso:
// Navbar ✔, Hero ✔, Features ✔, Showcase (Workspace + Testimonial) ✔, Logos ✔, CtaBanner ✔ y Footer.
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Features from './components/Features.jsx'
import Showcase from './components/Showcase.jsx'
import Logos from './components/Logos.jsx'
import CtaBanner from './components/CtaBanner.jsx'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Showcase />
        <Logos />
        <CtaBanner />
      </main>
    </>
  )
}

export default App
