# Invitation Platform

Multi-template wedding and occasion invitation sites built with **React**, **vanilla JavaScript**, and **SCSS**.

The first live template is **Muslim Wedding – Template 01** (migrated from the original static invitation).

## Quick start

```bash
npm install
npm run dev
```

Open the URL shown in the terminal (usually `http://localhost:5173`).

Production build:

```bash
npm run build
npm run preview
```

## Personalise Muslim Wedding Template 01

Edit `src/templates/muslim-wedding/template-01/config.js` — names, dates, venues, map search, etc.

Template assets (hero image, curtain gif, music):

`src/templates/muslim-wedding/template-01/assets/`

### Per-template background music

**Luxury Islamic (`template-01`):** replace or edit the file  
`src/templates/muslim-wedding/template-01/assets/music.mp3`  
(it is imported in that template’s `index.jsx`).

**Other designs (SimpleInviteView):** add `assets/music.mp3` inside that template folder, then in `index.jsx`:

```jsx
import musicSrc from "./assets/music.mp3";
import SimpleInviteView from "@shared/demo/simple-invite/SimpleInviteView.jsx";

export default function MyTemplate() {
  return <SimpleInviteView themeClass="hindu-t01" config={config} meta={meta} musicSrc={musicSrc} />;
}
```

Optional: `musicVolume={0.85}` (0–1). If you omit `musicSrc`, the shared demo track from Muslim `template-01` is used.

## URLs

| Path | Page |
|------|------|
| `/` | Home — category cards (Muslim, Hindu, Birthday, …) |
| `/muslim-wedding` | Muslim wedding design gallery |
| `/muslim-wedding/template-01` | Demo preview (template default config) |
| `/invitation/aqueeb-and-ayesha-wedding` | **Customer** — luxury Muslim template |
| `/invitation/fatima-yusuf-nikah` | **Customer** — minimal Muslim template |

See `src/invitations/README.md` to add more customers.

## Project layout

```
src/
  core/           Router, template registry, shared utils
  shared/         Reusable hooks and components (Countdown, MusicPlayer, …)
  templates/
    muslim-wedding/
      template-01/   This design — config, components, SCSS, assets
legacy/             Original static HTML/CSS/JS (reference)
```

## Add a new design

1. Copy `template-01` to `template-02` (or a new category folder).
2. Change components and SCSS in the new folder only.
3. Register in `src/core/registry/templates.js` and add routes automatically via `getTemplateRoutePaths()`.
4. Reuse `@shared` hooks/utils where behaviour matches; keep visuals in the template folder.

## Deploy

Build with `npm run build` and host the `dist/` folder (GitHub Pages, Netlify, Vercel, etc.).

For GitHub Pages with a project subpath, set `base` in `vite.config.js` to your repository name.

## Legacy static site

The pre-React version is in `legacy/` for comparison.