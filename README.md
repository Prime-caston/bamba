# Bamba — Visual Design Portfolio

A minimal, responsive portfolio built with Next.js, TypeScript, Tailwind CSS, and the supplied artwork and fonts.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Where to make changes

- `src/data/projects.ts` contains the slides, captions, and image descriptions for the work carousel.
- `src/app/page.tsx` contains the page sections and navigation.
- `src/app/globals.css` contains the visual styles and local font definitions.
- `public/work/` and `public/fonts/` contain the portfolio artwork and font files.

The carousel is intentionally manual: visitors can move between projects with the arrow or numbered controls, without autoplay. Brioche's original menu and social campaign PDFs are available from the Brioche project section.
