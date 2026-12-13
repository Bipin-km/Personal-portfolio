# Personal Portfolio

Portfolio site for **Bipin Kumar Marasini**, AI/ML engineer (model compression,
distillation, efficient deep learning) with production full-stack experience.

## Layout

- **`frontend/`** - React 18 + Vite single-page site. Self-contained: all content
  lives in `frontend/src/data/content.js`, no API calls, no database. This is
  what gets deployed.
- **`backend/`** - Original Express + Prisma + PostgreSQL API from the lab
  assignment. Kept for reference. The current site does not use it.

## Run the site

```bash
cd frontend
npm install
npm run dev      # http://localhost:5173
npm run build    # -> frontend/dist/
```

## Deploy

Static build from `frontend/`. On Vercel, set the project root to `frontend/`
with build command `npm run build` and output directory `dist`.

- **Live:** https://personal-portfolio-flame-five-37.vercel.app/
- **Source:** https://github.com/Bipin-km/Personal-portfolio

## Editing

Update `frontend/src/data/content.js` for copy, projects, timeline, and contact
details. Design tokens and layout are in `frontend/src/styles.css`.

---

Originally built for the Internet and Intranet Lab assignment, since rebuilt as
a standalone portfolio.
