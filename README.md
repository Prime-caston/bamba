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
- `src/components/BriocheGallery.tsx` controls the Social and Menu page galleries.
- `src/components/ThemeToggle.tsx` and `src/components/ThemeProvider.tsx` provide the manual, saved light/dark theme switch.
- `src/app/page.tsx` contains the page sections, horizontal navigation, and Projects dropdown.
- `src/app/globals.css` contains the visual styles and local font definitions.
- `public/work/` and `public/fonts/` contain the portfolio artwork and font files.

The carousels are intentionally manual: visitors can move through projects and Brioche page images with category, arrow, and page controls, without autoplay. Brioche's social campaign and catering menu are displayed inline as image galleries.

The approved 1200×630 social preview is `src/app/opengraph-image.jpg`. Share metadata uses the request host so the image URL works on local and deployed servers. Set `NEXT_PUBLIC_SITE_URL` when you want to use a fixed canonical domain instead.
