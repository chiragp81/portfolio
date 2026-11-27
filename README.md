# Portfolio

Personal portfolio of Chirag Prajapati, Angular developer. Live at https://chiragp81.github.io/portfolio/

Built with Angular 18: standalone components, Signals, the built-in control flow and OnPush change detection. No UI library; the styling is plain CSS with design tokens for the light and dark themes.

## Structure

- `src/app/content.ts` holds all the site copy, so text changes never touch the templates.
- `src/app/shared/` holds the small reusable pieces: icons, project illustrations, and the scroll-reveal, count-up and cursor-spotlight directives.
- `src/styles.scss` holds the design tokens and global styles.

## Run locally

```bash
npm install
npm start
```

Then open http://localhost:4200.

## Deploy

Every push to `main` builds the site and publishes it to GitHub Pages through `.github/workflows/deploy.yml`.
