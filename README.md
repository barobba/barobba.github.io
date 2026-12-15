# Biagio Arobba — personal website

A deliberately minimal one-page site: name, location and a LinkedIn link. Built with [Astro](https://astro.build) as a fully static site, with no server and no JavaScript shipped to visitors, so it is easy to grow into more pages later.

## Where things are

- `src/data/site.ts`: name, location and links. Edit this to change what the page shows.
- `src/pages/index.astro`: the home page.
- `src/layouts/Base.astro` and `src/styles/global.css`: page shell and styles.
- Add a page by creating another file in `src/pages/`, e.g. `src/pages/about.astro` becomes `/about/`.

## Run it locally

Needs Node.js 22 or newer.

```sh
npm install
npm run dev       # http://localhost:4321, reloads as you edit
npm run build     # outputs the static site to dist/
npm run preview   # serves dist/ to check the build
```

## Deploying

Not set up yet: no host or domain has been chosen. The `dist/` folder works on any static host, such as GitHub Pages, Netlify, Vercel or Cloudflare Pages. Once a domain is picked, set `site` in `astro.config.mjs`.
