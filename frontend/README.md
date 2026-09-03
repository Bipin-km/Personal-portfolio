# Frontend - Portfolio

Single-page React site for Bipin Kumar Marasini. Dark, type-driven, no runtime
dependencies on the backend.

## Stack

- React 18 + Vite
- Plain CSS with custom properties (`src/styles.css`), one dark theme
- Self-hosted fonts via `@fontsource` (Space Grotesk, JetBrains Mono)
- No router, no state library, no API calls

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # -> dist/
npm run preview
```

## Where things live

```
src/
  data/content.js     all copy and project data (single source of truth)
  styles.css          design system: tokens, layout, components
  components/
    Nav.jsx
    Hero.jsx
    Work.jsx          featured projects (2x2 grid, metric readouts)
    Approach.jsx      short prose + timeline
    Stack.jsx         grouped capability lists
    More.jsx          secondary projects
    Contact.jsx       email + links (mailto, no form backend)
    Footer.jsx
    Icons.jsx         GitHub / LinkedIn marks
  App.jsx
  main.jsx
```

## Editing content

Everything visible on the page comes from `src/data/content.js`. Update project
numbers, the timeline, the stack list, and contact text there. Keep metrics
accurate: only ship numbers that come from real results.

## Motion

The only automatic animation is the hero entrance on load, gated behind
`prefers-reduced-motion: no-preference`. The rest is hover and focus feedback.
Content is always rendered visible, with no JavaScript gate.

## Deploy

Static build. Point any static host at `dist/`. On Vercel, set the project root
to `frontend/` and let it run `npm run build`.
