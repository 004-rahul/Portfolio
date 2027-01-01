# Rahul Patel — Software Engineer

A production-experience portfolio built with Next.js and React. It uses the supplied portrait, glass-inspired depth, responsive layouts, and lightweight finite motion. The site presents common professional workflows across production software, integrations, AI and data; concrete accomplishments appear separately under Selected Outcomes.

## Run locally
```sh
npm ci
npm run dev
```
Open http://localhost:3000.

## Build
```sh
npm run build
npm start
```
Set `PORTFOLIO_STATIC_EXPORT=1` and run `npm run build` for a static export in `out/`.

## Structure
- `components/sections/EngineeringPortfolio.tsx`: profile, domains, career, toolkit, selected outcomes and contact.
- `components/sections/PortfolioTheatre.tsx`: selectable generic engineering workflows with contextual evidence; normal document scrolling, no pinned panels.
- `styles/engineering.css`: responsive glass-inspired design and finite CSS motion.
- `controllers/resumeController.ts`: existing résumé API data aligned with the supplied résumé and corrections.
- `public/profile-photo.jpg`: supplied portrait.

Professional evidence is intentionally separate from learning topics. Workflow illustrations are conceptual; no proprietary architecture, customer records, sample investigation results or real service calls are represented.
