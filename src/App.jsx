// Cada sección de la landing se agrega acá como componente, paso por paso:
// Navbar ✔, Hero, Features, Workspace, Testimonial, Logos, CtaBanner y Footer.
import Navbar from './components/Navbar.jsx'

function App() {
  return (
    <>
      <Navbar />
      <main className="container" style={{ paddingBlock: 32 }}>
        <section className="clay-card" style={{ padding: 40, minHeight: 300 }}>
          <p style={{ color: 'var(--text-soft)' }}>
            Paso 2 terminado: Navbar. Próximo paso: el Hero.
          </p>
        </section>
      </main>
    </>
  )
}

export default App
