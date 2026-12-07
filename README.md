# Senior Software Engineer Portfolio

A React + Vite + TypeScript starter portfolio based on the supplied CV information.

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

## First customisations

1. Review `src/data/portfolio.ts` and verify every claim, date, technology and metric.
2. Replace the placeholder project-contribution text with your precise personal contributions.
3. Add approved project case-study pages or architecture diagrams only where disclosure is permitted.
4. Add a public CV PDF link if desired.
5. Review the public use of customer and partner brand names against your employment and confidentiality obligations.
6. Update the page title and metadata in `index.html`.

## Security and confidentiality

This is a static frontend. Do not put API keys, access tokens, private URLs, customer data, internal screenshots or proprietary source code in this repository. The Next.js migration described in the CV is an engineering experience, not a reason to publish secrets or sensitive implementation details.

## Deployment

The built site is in `dist/`. Deploy it to GitHub Pages, Netlify or Cloudflare Pages. For GitHub Pages, configure the Vite `base` option to match the repository path if deploying to a project site rather than a user site.
