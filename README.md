# LLE Website

The website for the [A wire to...](https://github.com/A-Wire-to) language learning platform — featuring direct download links, feature descriptions, and pricing information.

## Tech Stack

- React 18 + TypeScript
- react-router-dom (multi-page SPA)
- esbuild + esbuild-sass-plugin (bundling + SCSS)
- Express (local dev server)
- GitHub Pages (production deployment)

## Development

```bash
npm install
npm run dev
```

This starts the esbuild watcher and Express dev server at `http://localhost:3000`.

## Build

```bash
npm run build
```

Produces a static site in `dist/`:

```
dist/
├── index.html
├── app.js
├── app.css
├── data/releases.json
└── public/images/
```

## Production (Express)

```bash
npm start
```

Serves the built `dist/` directory on `http://localhost:3000`.

## GitHub Pages

The build outputs to `dist/` configured for the subpath `/A-Wire-to/website/`. Deploy the `dist/` directory contents to GitHub Pages.

## Updating Releases

Edit `src/data/releases.json` to add new versions or update download links. The structure maps version tags to platform-specific download URLs from the [installer releases](https://github.com/A-Wire-to/installer/releases).

## Project Structure

```
src/
├── index.tsx           # React entry point
├── App.tsx             # Router + layout
├── app.scss            # Global styles (dark theme)
├── components/         # Reusable UI components
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── FeatureCard.tsx
│   ├── DownloadCard.tsx
│   └── PricingCard.tsx
├── pages/              # Route pages
│   ├── Home.tsx
│   ├── Features.tsx
│   ├── Download.tsx
│   ├── Pricing.tsx
│   └── About.tsx
└── data/
    └── releases.json   # Version → download link mapping
```
