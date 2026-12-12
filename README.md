# Orgil Batbileg / CV

MAD / independent mind — a personal portfolio for Orgil Batbileg (`mad-osohito`), a software engineering graduate working in machine learning, computer vision and data analytics.

## Development

Requires Node.js 20.19+ or 22.12+ (Vite 7).

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

The production build is written to `dist/`. Existing Vercel deployment settings for React/Vite can be retained.

## Structure

- `src/profile.js` — profile links, experience, projects, technical skills and achievements.
- `src/App.jsx` — React components and page structure.
- `src/App.css` — responsive layouts, themes and print styles.
- `src/index.css` — base styles.

Features include an original mathematical orbit illustration, reduced-motion support, an independent editorial visual identity, a dark/light theme switch, accessible keyboard navigation, responsive mobile navigation, and a print-friendly CV via the browser's print dialog. No new dependencies, remote font requests, or backend services.

## Content notes

Professional project descriptions intentionally exclude proprietary source code, datasets and internal performance metrics. The thesis evaluation values are supplied by the portfolio owner and should be verified before publication. Graduate study is described as coursework pending confirmation of current degree status. Review employer names, dates, metrics, and public contact links before deploying.

The repository is publicly viewable; no open-source license is asserted. Add a license only after the owner chooses one.

## MAD / Controlled Chaos

Crimson brutalism meets cinematic minimalism. The hero renders a real Lorenz attractor with a fourth-order Runge–Kutta solver, canvas projection, pointer response, and animation paused when offscreen or when the tab is hidden. Scroll reveals and progress use browser APIs; reduced-motion preferences disable decorative motion. No new runtime dependencies.

Use Node.js 22.12+ (24 LTS recommended), or 20.19+ if remaining on Node 20. `npm ci`, then `npm run dev`. Run `npm run lint` and `npm run build` before deployment.
