# vite-page

**Live demo:** https://jason9075.github.io/vite-page &nbsp;·&nbsp; **Repo:** https://github.com/jason9075/vite-page

A demo GitHub Pages site built with Vite. HTML is composed from per-section fragments via a custom Vite plugin, each section owning its own JS and CSS.

## Structure

```
index.html                  ← entry; <!-- include: --> directives assembled at build time
src/
  core/
    main.js                 ← imports core.css, calls each section's init()
    core.css                ← reset, CSS variables, nav, shared utilities
  pages/
    hero/   {html,js,css}   ← typewriter title + animated code block
    about/  {html,js,css}   ← skills grid with scroll-in animation
    projects/{html,js,css}  ← JS-rendered project cards with stagger
scripts/
  fix-noexec.cjs            ← NixOS noexec workaround (see below)
.github/workflows/
  deploy.yml                ← build → GitHub Pages on push to main
```

## Local development

Requires Node.js 22 and `just`. On NixOS use the provided flake:

```bash
nix develop        # enter dev shell (nodejs_22 + just)
just install       # npm install
just dev           # Vite HMR on http://localhost:8080
just build         # production build → dist/
just preview       # serve dist/ on :8080
```

## How HTML assembly works

`vite.config.js` registers `htmlAssemblePlugin`, which processes `index.html` during `transformIndexHtml`. Any comment of the form:

```html
<!-- include: ./src/pages/hero/hero.html -->
```

is replaced with the contents of that file before Vite processes the page. Adding a new section is three steps:

1. Create `src/pages/mysection/` with `mysection.{html,js,css}`.
2. Export an `initMysection()` from `mysection.js`.
3. Add the include comment to `index.html` and import + call `initMysection()` in `src/core/main.js`.

## NixOS noexec note

`/home` is mounted `noexec` on this machine. `scripts/fix-noexec.cjs` is loaded via `node --require` and:

- Overrides `process.dlopen` to copy `.node` native binaries to `/tmp` before loading.
- Copies the esbuild binary to `/tmp` and sets `ESBUILD_BINARY_PATH`.

This is only needed locally; CI runners (Ubuntu) have no such restriction.

## Deployment

Push to `main`. The GitHub Actions workflow builds with `npm ci && npm run build` and deploys `dist/` to GitHub Pages.

Before first deploy: **Settings → Pages → Source → GitHub Actions**.

## License

MIT — see [LICENSE](LICENSE).
