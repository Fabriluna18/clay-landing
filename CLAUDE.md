# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project state

A frontend-only React 19 + Vite 8 (JavaScript, no TypeScript) recreation of the claymorphism ("clayformismo") mockup in `docs/clayformismo.png`. It's built **step by step, one section at a time**, at the user's request: finish one section, then stop for the user before starting the next.

- **Git:** remote `origin` is https://github.com/Fabriluna18/clay-landing.git. Work on and push to the **`develop`** branch; `main` is only updated when the user asks. Git is portable and not on PATH, so call it as `& "D:\Descargas\PortableGit\cmd\git.exe" ...`. GitHub CLI (`gh`) isn't installed. **Never commit or push unless the user explicitly asks.**

## Commands

- `npm run dev`: dev server (http://localhost:5173)
- `npm run build`: production build into `dist/`
- `npm run lint`: oxlint (configured in `.oxlintrc.json`)
- `npm run preview`: serve the build

There's no test setup.

## Architecture

- `src/styles/global.css` holds the design tokens as CSS variables (colors, radii, the layered clay `box-shadow`s) and the shared utilities `.container`, `.clay-card` and `.btn-primary`. Reuse them; don't hardcode new colors or shadows.
- Each landing section is its own component (with a matching `.css` file) under `src/components/`, composed in `src/App.jsx` in this order: Navbar, Hero, Features, Showcase (Workspace + Testimonial), Logos, CtaBanner, Footer. `Logo.jsx` is shared by the Navbar and the Footer.
- Sizes are in `rem`, never `px`, except in media query breakpoints. `global.css` raises the root font size slightly (106.25%) at 1440px, so the whole layout scales up a little on large desktop screens. The user found larger scaling too much. Inline SVG `width`/`height` are rem strings too.
- All illustrations and icons are hand-made inline SVG or CSS shapes; there are no image assets. Colors inside SVG attributes are hex values, because `var()` isn't reliable there. Generate gradient IDs with `useId`, since components can render more than once.
- The Nunito font is loaded from Google Fonts in `index.html`.

## Reference design: `docs/clayformismo.png`

This is a landing page for a fictional productivity SaaS called "Clay". All copy is in **Rioplatense Spanish**, using voseo forms such as "Organizá", "Enfocate", "Trabajá" and "Unite". Keep that voice in any copy you write.

Sections, top to bottom:
1. Floating rounded navbar: logo, nav links (Productos, Características, Precios, Recursos, Empresa), and a "Comenzar gratis" pill CTA.
2. Hero card: a "NUEVO · Presentamos Clay 2.0" badge, a 3-line headline, a subtitle, a primary CTA plus a "Ver video" play button, and a 3D clay checklist illustration with floating spheres.
3. Four feature cards, each with a colored clay icon tile: Colaboración (lavender), Organización (peach), Productividad (sage green), Seguridad (yellow).
4. A two-column row: "Todo tu trabajo, en un solo lugar" with a checklist and a clay dashboard mock, beside a testimonial card with carousel dots.
5. A logo strip: "Más de 10.000 equipos ya confían en Clay".
6. A CTA banner with a clay plant illustration and a "Comenzar ahora" button.
7. Footer: logo, links, and round social icon buttons.

### Claymorphism style traits to reproduce
- Warm cream/beige page background. Cards are the same tone as the background and are separated only by shadow, never by borders.
- Large border radii: cards about 24–32px, buttons and badges as full pills.
- Soft, puffy depth: a large, diffuse outer drop shadow, plus an inner highlight at the top-left and an inner shade at the bottom-right. In CSS this means layering `box-shadow` with inset shadows.
- Pastel accents: lavender/purple as the primary (CTAs, logo), with peach/orange, sage green and soft yellow as secondary colors.
- Dark warm-gray text with a rounded geometric sans-serif typeface.
- Buttons look raised and pillowy: a solid lavender fill, white text, and a soft colored shadow.
