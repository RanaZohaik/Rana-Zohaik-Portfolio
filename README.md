# Rana Zohaik — Portfolio

Personal portfolio for **Rana Zohaik**, software engineer and mobile developer. Built with React 19, Vite, Framer Motion and Lenis smooth scrolling.

## Sections

- **Hero**: layered "RANA ZOHAIK" typography around a cut-out portrait, with mouse parallax.
- **Tech ticker**: scrolling ribbon of the main technologies.
- **About**: short bio and key numbers.
- **Selected work**: a filterable grid of every project. Click a card to open a gallery with pictures, a description, highlights, the tech stack and links (including the Waykin App Store button).
- **Experience / Education**, **Technical Arsenal** and a **Contact** form (sent through FormSubmit, with a `mailto:` fallback if it fails).
- **CV viewer** with PDF download.

## Adding or editing a project

All projects live in [`src/data/projects.js`](src/data/projects.js). Add an object to the `projects` array and it shows up in the grid, the filters and the modal. Put pictures in `src/assets/showcase/<project>/` and reference them with `img("showcase/<project>/<file>.jpg")`.

### Waykin App Store link

Set `WAYKIN_APP_STORE_URL` at the top of `src/data/projects.js` to the real link (`https://apps.apple.com/app/waykin/id…`). Until it is set, the button opens an App Store search for "Waykin".

## Scripts

```bash
npm install
npm run dev      # development server
npm run build    # production build in dist/
npm run lint
```

© 2026 Rana Zohaik. All rights reserved.
