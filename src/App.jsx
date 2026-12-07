// Landing de Clay: cada sección es un componente de src/components/
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import Features from './components/Features.jsx'
import Showcase from './components/Showcase.jsx'
import Logos from './components/Logos.jsx'
import CtaBanner from './components/CtaBanner.jsx'
import Footer from './components/Footer.jsx'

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
      <Footer />
    </>
  )
}

export default App
