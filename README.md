# Personal website

Static Astro site hosted at https://victorryakh.github.io/.

## Development

Use Node.js 24 (see `.nvmrc`).

```sh
npm install
npm run dev
npm test
npm run preview
```

`npm run build` generates the static site in `dist/`. Edit contact links in `src/data/links.mjs` and shared styling in `src/styles/global.css`.

## Pages, layouts and navigation

Astro uses file-based routing. Each page in `src/pages/` becomes a route:

- `index.astro` → `/` (homepage)
- `about.astro` → `/about/` (about page)

Both pages use `src/layouts/BaseLayout.astro`. The layout renders the HTML shell and shared navigation; its `<slot />` receives the content of the current page. The navigation component (`src/components/SiteNav.astro`) uses `Astro.url.pathname` to mark the active route with `aria-current="page"` at build time. No browser JavaScript is needed.

Styles inside an Astro component's `<style>` block are scoped to that component by default. Shared styles remain in `src/styles/global.css`.

## GitHub Pages

Before merging the migration, ensure the repository's **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions**. The workflow builds and tests pull requests, and deploys only from `main` (including manual runs on `main`).

If a lockfile is not yet committed, generate it with `npm install` and commit `package-lock.json` for reproducible dependency resolution. CI uses `npm ci` when it is present, otherwise `npm install`.
