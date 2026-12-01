# Rana Zohaik — Portfolio

Personal portfolio for **Rana Zohaik**, software engineer and mobile developer. Built with React 19, Vite, Framer Motion and Lenis smooth scrolling.

## Features

- **Light and dark mode** plus **four accent colours** (orange, navy, emerald, graphite). Open the palette button in the header to change them; the choice is remembered between visits.
- **Glass design**: every card, filter and panel is a frosted-glass surface.
- **Sections**: hero, about, projects, experience and education, skills, contact, and a resume viewer.
- **Projects**: equal-size cards with a category filter. Each card opens a gallery with pictures, description, highlights, tech stack and links, including the Waykin App Store button.
- **Motion**: scroll reveals, a masked headline entrance, count-up numbers, smooth hovers and modal transitions. Motion is switched off for visitors who prefer reduced motion.

## Project layout

```
src/
  styles/        tokens.css (all colours), base.css, header/hero/sections/projects/modal.css
  components/    Header, Hero, About, Projects, Experience, Skills, Contact, Footer, modals
  data/          site.js (profile, experience, skills), projects.js (all projects)
  hooks/ lib/    theme, active section, scroll lock, smooth scroll
```

### Changing colours

All colours live in `src/styles/tokens.css`, one block per accent and mode. Add a new accent by copying a block pair and adding it to `accents` in `src/data/site.js` and to the list in `index.html`.

### Adding or editing a project

Add an object to the `projects` array in [`src/data/projects.js`](src/data/projects.js). Put pictures in `src/assets/showcase/<project>/` and reference them with `img("showcase/<project>/<file>.jpg")`.

### Waykin App Store link

Set `WAYKIN_APP_STORE_URL` at the top of `src/data/projects.js` to the real link (`https://apps.apple.com/app/waykin/id…`). Until then the button opens an App Store search for "Waykin".

## Scripts

```bash
npm install
npm run dev      # development server
npm run build    # production build in dist/
npm run lint
```

© 2026 Rana Zohaik. All rights reserved.
