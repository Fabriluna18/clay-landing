// Cada sección de la landing se va a agregar acá como componente,
// paso por paso: Navbar, Hero, Features, Workspace, Testimonial,
// Logos, CtaBanner y Footer.

function App() {
  return (
    <main className="container" style={{ paddingBlock: 48 }}>
      <section className="clay-card" style={{ padding: 40 }}>
        <h1>Clay — base lista ✔</h1>
        <p style={{ margin: '12px 0 24px', color: 'var(--text-soft)' }}>
          Paso 1 terminado. En el próximo paso armamos la Navbar.
        </p>
        <button className="btn-primary">Comenzar gratis</button>
      </section>
    </main>
  )
}

export default App
