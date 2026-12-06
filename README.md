# Cloud, DevOps & Full-Stack Developer Portfolio

React 19 + Vite + Framer Motion + Lucide. Single-page, content-driven from `src/data/`.

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # outputs ./dist
npm run preview    # serve the production build
```

## Edit your content

| File | What it controls |
| --- | --- |
| `src/data/profile.js` | Name, headline, intro, links (`YOUR_*` placeholders), availability, hourly rate toggle |
| `src/data/services.js` | Service cards |
| `src/data/skills.js` | Skill groups |
| `src/data/projects.js` | Case studies, filters, diagrams, verified outcomes |
| `index.html` | Title, meta description, social tags (`YOUR_SITE_URL`) |
| `public/favicon.svg` | Favicon placeholder |

Placeholders (`YOUR_...`) render as plain text, not links, until replaced.

### Projects
All projects are labelled **Demo / Reference Project** until you set `verified: true` and fill `outcome` with real results. Add `image: '/images/projects/x.png'` (and `imageAlt`) to replace the generated diagram with a real one.

### Contact
There is no on-page contact form. "Contact Me" and "Discuss Your Project" open an email to `email` in `src/data/profile.js`; the footer lists email, GitHub, LinkedIn and Upwork.

### Photo
The photo lives at `public/images/profile.jpg` (set via `photo` in `profile.js`; empty shows a monogram). It is shown as a 3D tilt card that follows the pointer (disabled for reduced-motion users).

## Deploy

`npm run build`, then upload `dist/` to any static host (the build uses relative paths, so sub-paths work):
- **Netlify / Cloudflare Pages / Vercel:** build command `npm run build`, output `dist`.
- **GitHub Pages:** publish `dist` (e.g. with the `actions/deploy-pages` action).
- **AWS S3 + CloudFront / Azure Static Web Apps:** sync `dist/` to the bucket/app.
