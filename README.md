# Biagio Arobba — personal website

A small, mostly professional personal site with one personal page. Built with [Astro](https://astro.build) as a fully static site: no server, no database, no JavaScript shipped to visitors.

## Pages

| Page | File | What goes there |
| --- | --- | --- |
| Home | `src/pages/index.astro` | Name, one-line tagline, short intro, featured projects |
| About | `src/pages/about.astro` | Bio, experience, skills |
| Work | `src/pages/work.astro` | All projects, from `src/data/projects.ts` |
| Personal | `src/pages/personal.astro` | Interests and life outside work |
| Contact | `src/pages/contact.astro` | Email and links |

Shared details (name, tagline, email, social links, menu) live in `src/data/site.ts`. Projects live in `src/data/projects.ts`; set `featured: true` to show one on the home page.

## Placeholder content

Everything written for you is a guess. Each guess is marked:

- In page files, with the `<Todo>` component. It shows as yellow highlighted text with a **TODO:** label, so it can't go live unnoticed.
- In data files and comments, with `TODO`.

List every remaining placeholder with:

```sh
npm run check:todos
```

When you replace text, remove its `<Todo>` wrapper too.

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
