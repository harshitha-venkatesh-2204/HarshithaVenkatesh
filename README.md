<p><a href="https://github.com/harshitha-venkatesh-2204"><img src="https://raw.githubusercontent.com/harshitha-venkatesh-2204/harshitha-venkatesh-2204/main/assets/strip.svg" width="100%" alt="Harshitha Venkatesh"></a></p>

# Harshitha Venkatesh - Portfolio

<p><img src="https://img.shields.io/badge/Site-cfc8e3?style=flat-square" alt="Site"> <img src="https://img.shields.io/badge/TypeScript-f4e4a6?style=flat-square" alt="TypeScript"> <img src="https://img.shields.io/badge/React-bfe3cb?style=flat-square" alt="React"> <img src="https://img.shields.io/badge/Vite-efc6d8?style=flat-square" alt="Vite"></p>

Personal portfolio site for Harshitha Venkatesh. Built with React, TypeScript and Vite.

## Run locally

Requires Node.js 18+.

```bash
npm install
npm run dev        # http://localhost:5173
```

## Scripts

| Command             | What it does                              |
| ------------------- | ----------------------------------------- |
| `npm run dev`       | Dev server with hot reload                |
| `npm run build`     | Type-check, then build to `dist/`         |
| `npm run preview`   | Serve the production build locally        |
| `npm run typecheck` | TypeScript check only                     |
| `npm run lint`      | ESLint over `src/`                        |

## Editing content

All text (experience, projects, skills, education, awards, publications,
certifications, contact links) lives in
[`src/components/Awwwards/data.ts`](src/components/Awwwards/data.ts).
Years of experience are calculated automatically from the experience dates.

- Images go in `public/assets/` and are referenced with `asset("path/in/assets")`.
  Use WebP (about 800px wide) for project screenshots.
- To show a résumé button, add the PDF to `public/assets/` and set `profile.resume`.

## Project structure

```
public/
  favicon.svg
  assets/            images (projects, logos, portrait)
src/
  main.tsx           entry point
  App.tsx
  components/Awwwards/
    AwwwardsSite.tsx the page (all sections)
    awwwards.css     styles
    data.ts          all site content
.github/workflows/deploy.yml   GitHub Pages deploy
```

## Deployment

Pushing to `master`/`main` runs `.github/workflows/deploy.yml`, which lints, builds
and publishes `dist/` to GitHub Pages. In the repository settings, set
**Pages → Source** to **GitHub Actions**. The base path is set automatically
from the repository name.

---

<sub>Part of <a href="https://github.com/harshitha-venkatesh-2204">Harshitha Venkatesh's work on GitHub</a>.</sub>
