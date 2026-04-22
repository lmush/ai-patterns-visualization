# AI Linguistic Patterns Visualization

An interactive React/Vite visualization for exploring AI linguistic marker frequency, pattern taxonomy, and domain contamination estimates.

## Edit the project

The app is split so design and data are easy to keep changing:

- Data, labels, source text, colors: `src/app/aiPatternsData.js`
- Layout and chart UI: `src/app/AiPatternsViz.jsx`
- Visual styling: `src/app/aiPatternsViz.css`

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

This repo includes `.github/workflows/deploy.yml`. After you push to GitHub:

1. Open the repository on GitHub.
2. Go to Settings -> Pages.
3. Set Source to GitHub Actions.
4. Push changes to the `main` branch.

GitHub will build the site and publish the `dist` output automatically.
