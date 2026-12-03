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

## GitHub Pages

Before merging the migration, ensure the repository's **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions**. The workflow builds and tests pull requests, and deploys only from `main` (including manual runs on `main`).

If a lockfile is not yet committed, generate it with `npm install` and commit `package-lock.json` for reproducible dependency resolution. CI uses `npm ci` when it is present, otherwise `npm install`.
