# Clay · Landing en claymorphism

Landing page de **Clay**, un SaaS de productividad ficticio, hecha en estilo *claymorphism* (clayformismo): superficies suaves y "infladas", sombras difusas, bordes muy redondeados y acentos pastel.

Es una recreación del diseño de referencia [`docs/clayformismo.png`](docs/clayformismo.png), construida sección por sección con React y CSS puro.

![Diseño de referencia](docs/clayformismo.png)

## Stack

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/)
- CSS puro con variables (sin frameworks de estilos)
- [oxlint](https://oxc.rs/) para el linting
- Tipografía [Nunito](https://fonts.google.com/specimen/Nunito) desde Google Fonts

No hay imágenes en el proyecto: todas las ilustraciones e íconos son SVG inline o formas hechas con CSS.

## Cómo correrlo

Necesitás [Node.js](https://nodejs.org) instalado.

```bash
npm install
npm run dev
```

Después abrí http://localhost:5173.

En Windows también podés hacer doble clic en `iniciar.bat`: instala las dependencias la primera vez y abre el servidor de desarrollo en el navegador.

### Scripts

| Comando           | Qué hace                                  |
| ----------------- | ----------------------------------------- |
| `npm run dev`     | Servidor de desarrollo con recarga en vivo |
| `npm run build`   | Build de producción en `dist/`            |
| `npm run preview` | Sirve el build para probarlo              |
| `npm run lint`    | Revisa el código con oxlint               |

## Secciones

1. **Navbar**: barra flotante con logo, links y el botón "Comenzar gratis".
2. **Hero**: badge "Presentamos Clay 2.0", titular, botones y la ilustración del checklist 3D con esferas flotantes.
3. **Features**: cuatro tarjetas (Colaboración, Organización, Productividad y Seguridad), cada una con su ícono de color.
4. **Showcase**: "Todo tu trabajo, en un solo lugar" con un dashboard clay, al lado de un carrusel de testimonios.
5. **Logos**: franja de marcas que confían en Clay.
6. **CtaBanner**: banner final con una maceta clay y el botón "Comenzar ahora".
7. **Footer**: logo, links y botones redondos de redes sociales.

## Estructura

```
src/
├── App.jsx              # Arma la página con todas las secciones
├── main.jsx
├── styles/
│   └── global.css       # Tokens de diseño y utilidades compartidas
└── components/
    ├── Navbar.jsx / .css
    ├── Hero.jsx / .css
    ├── Features.jsx / .css
    ├── Showcase.jsx / .css
    ├── Workspace.jsx / .css
    ├── Testimonial.jsx / .css
    ├── Logos.jsx / .css
    ├── CtaBanner.jsx / .css
    ├── Footer.jsx / .css
    └── Logo.jsx / .css  # Compartido por el Navbar y el Footer
```

## El estilo clay

Todo sale de los tokens definidos en `src/styles/global.css`:

- **Fondo crema cálido**, con tarjetas del mismo tono que se separan solo por sombra, nunca por bordes.
- **Sombras en capas**: una sombra exterior grande y difusa, más un brillo interno arriba a la izquierda y una sombra interna abajo a la derecha (`box-shadow` con `inset`).
- **Radios grandes**: tarjetas muy redondeadas y botones y badges en forma de píldora.
- **Paleta pastel**: lavanda como color principal, con durazno, verde salvia y amarillo suave como secundarios.
- **Utilidades compartidas**: `.container`, `.clay-card` y `.btn-primary`.

Los tamaños están en `rem`, así que todo el layout escala junto. En pantallas de 1440px o más, la página se agranda un poco para aprovechar el espacio.
