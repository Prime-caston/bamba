# Bamba — Visual Design Portfolio

A minimal, responsive portfolio built with Next.js, TypeScript, Tailwind CSS, and the supplied artwork and fonts.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Edit portfolio content

The portfolio uses Sanity as its content manager. The editor is available at [bamba-studio.sanity.studio](https://bamba-studio.sanity.studio) and is listed in the Sanity Dashboard under **Studios**; the website's `/studio` route redirects there. It lets you change page copy, navigation labels, selected-work cards and order, Brioche gallery categories/pages, and typography artwork. Editing and publishing require a Sanity account. Published content is refreshed by the website within about a minute.

To redeploy the hosted Studio after changing its schema or configuration, run `npx sanity@latest deploy --url bamba-studio --yes` from the project root.

### One-time setup

1. Create a Sanity project and a **public-read** dataset (the Studio itself still requires Sanity sign-in).
2. Copy `.env.example` to `.env.local` and fill in the project ID, dataset, and a Sanity API token with write access. Keep the token private; it is only used for the initial content import and must never use a `NEXT_PUBLIC_` name.
3. Run `npm run seed:sanity` once. This uploads the existing portfolio artwork and imports the current page copy, gallery images, and selected-work projects.
4. Run `npm run dev`, open [http://localhost:3000/studio](http://localhost:3000/studio) or [bamba-studio.sanity.studio](https://bamba-studio.sanity.studio), sign in, and edit/publish content.

Set `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` in the deployment environment too. Do not add `SANITY_API_TOKEN` to the public website environment. Without Sanity settings, the site intentionally displays the original local content so it remains usable before setup.

Layout, styling, fonts, and interactive behavior remain in the codebase; `/studio` is for changing portfolio content and artwork, not redesigning the site.

The carousels remain manual, with category, arrow, and page controls. The approved 1200×630 social preview is `src/app/opengraph-image.jpg`. Share metadata uses the request host so the image URL works on local and deployed servers. Set `NEXT_PUBLIC_SITE_URL` when you want to use a fixed canonical domain instead.
