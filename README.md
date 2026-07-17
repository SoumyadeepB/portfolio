# Soumyadeep's portfolio

A motion-led portfolio built with React, Vite, and Tailwind CSS. The codebase uses feature slices so each portfolio area owns its content, components, and behavior while cross-cutting UI remains reusable.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To test the production bundle:

```bash
npm run build
npm run preview
```

Run the lightweight utility regression suite with `npm test`.

## Project structure

```text
src/
├── app/          # application composition, providers, and error boundary
├── config/       # site-wide metadata and navigation
├── features/     # vertical feature slices (hero, projects, experience, etc.)
├── lib/          # framework-independent utilities
├── shared/       # reusable hooks, layout, and UI primitives
└── styles/       # tokens, global foundations, and ordered visual layers
```

See [ARCHITECTURE.md](./ARCHITECTURE.md) for ownership rules and extension guidance.

## Common edits

- Greeting languages and sequence timing: `src/features/intro/intro.config.js`
- Personal identity, navigation, and social links: `src/config/site.js`
- Section content: the matching `*.data.js` file under `src/features/`
- Theme and animation tokens: `src/styles/tokens.css`
- Signature motion and responsive behavior: `src/styles/signature.css` and `src/styles/signature-responsive.css`

## Deployment

The repository is configured for GitHub Pages at `/portfolio/`. A push to `main` runs `.github/workflows/deploy.yml`, builds the site, and publishes `dist/` to the `gh-pages` branch.

In the GitHub repository settings, set **Pages → Build and deployment → Source** to **Deploy from a branch**, then select `gh-pages` and `/ (root)`.
