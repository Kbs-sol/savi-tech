# SaViy Tech Website

A static Astro website for SaViy Tech, built around a need-led customer journey and the brand's `DESIGN. DEVELOP. DELIVER.` promise.

## Local commands

- `pnpm install` installs the pinned dependencies.
- `pnpm run dev` starts the local development server on port 3000.
- `pnpm run build` generates the static website in `dist/`.
- `pnpm run preview` serves the production build locally on port 3000.

## Content and assets

Portfolio data is maintained in `src/data/projects.js`. Routes and page templates are under `src/pages/`; shared navigation, footer, and project cards are in `src/components/`. The full SaViy Tech wordmark is the site logo; the exact supplied `logo-symbol-SaViy.png` is used as the favicon and not as a page logo. Official portfolio logos are stored at the project `/manus-storage/` paths referenced in the source. INTRU's logo comes from `https://intru.in/static/logo-transparent.png`; Vyra Herbals' logo comes from `https://vyraherbals.com/assets/images/logo-final.png`. Hair Tracker is a Vyra Herbals project and uses the Vyra logo.

The contact form is deliberately a front-end prototype. It validates locally and does not send or store inquiries; visitors are directed to `saviytech@gmail.com`.
