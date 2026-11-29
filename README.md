# ivygetanda.com — Portfolio of Ivy Mwango Getanda

Civil engineer & project manager portfolio. Vite + React 19 + Tailwind CSS 3 + Framer Motion, deployed on Vercel.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Local dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run images` | Regenerate optimised WebP images from `assets-src/` into `public/images/opt/` |

## Structure

```
src/
  data/content.js      ← ALL portfolio content + PENDING list of missing facts
  components/          Nav, Footer, SectionLink, motion primitives
  sections/            Home-page sections, in narrative order
  pages/               Home, ProjectPage (/projects/:slug), NotFound
  lib/                 useDocumentMeta (per-route SEO), easing
assets-src/            Original photographs (not deployed)
scripts/               Image optimisation (sharp)
```

Content is edited in **`src/data/content.js` only**. Every statement there comes from the previous site;
anything unknown is listed in `PENDING` and is intentionally not displayed.

## Design tokens

Defined in `tailwind.config.js` (colours, fluid type scale, spacing) and `src/index.css` (components:
`.frame`, `.eyebrow`, `.annot`, `.duotone`, `.blueprint`, buttons). The original navy `#061127` is retained;
the original cyan `#08DADA` is evolved into a restrained teal `#5DB4AE`. All text pairings meet WCAG AA.

## Contact form

Uses EmailJS. Set `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` and `VITE_EMAILJS_PUBLIC_KEY`
(see `.env.example`) locally and in Vercel → Project → Settings → Environment Variables. Without them the
form shows a notice and is disabled. Field names (`first_name`, `last_name`, `email`, `message`) match the
existing EmailJS template.

## Deployment

`vercel.json` rewrites all non-file routes to `index.html` so `/projects/*` deep links work, and sets
long-lived caching on images and hashed assets.
