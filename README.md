# Tanvir Ahmed Aditto Portfolio

A Next.js portfolio with a live procedural titanium scene, eight featured projects displayed on interactive Three.js surfaces, a searchable 33-project archive and an inquiry form.

## Run locally

Use Node.js 22 or later and npm.

~~~
npm ci
npm run dev
~~~

Open [the local site](http://localhost:3000). Use these commands for a production check.

~~~
npm run typecheck
npm run build
npm run start
~~~

## Content and visuals

Edit [src/content.ts](src/content.ts) to update the biography, project order, services, skills, testimonials and contact details. Projects in the featured array appear on the homepage in that order. Every project has a stable slug and a corresponding archive page. The optional links array accepts a public deployment or source URL. An empty testimonials list hides the section.

Project images live in [public/media](public/media). Standard project images are 1,240 px wide and have a 640 px companion named with the suffix -small.webp. Retain the existing alternative text and write a caption describing what each new visual shows. The hero fallback and its original image are in the asset inventory. Design tokens and breakpoints live in [src/app/style.css](src/app/style.css).

3D monitors use the captures listed in [src/project-previews.ts](src/project-previews.ts). Refresh them with Playwright's FFmpeg installed and `node scripts/capture-previews.mjs`. The script writes 1,920-pixel page captures and 960-pixel variants. Trim the silent TTA recording in `.next/recordings` into `public/previews/tta-shop.webm` and a 960 × 600 version named `tta-shop-small.webm`. The capture records the trim position in `tta-shop-cut.json`. The optional `ELDERCAM_PREVIEW_HTML` variable points to the local ElderCam homepage when the public browser capture is unavailable. For a single recapture, pass the output directory, recording directory and project slug to the script.

Refresh the TTA Shop showcase with `node scripts/capture-tta-showcase.mjs`. It captures the navigation, both storefront hero slides and the page through the first category row. Set `TTA_PRODUCT_IMAGES` to the shop’s original product-image directory if the live server returns incomplete photos. This affects only the capture browser. The saved video remains available as a fallback if the showcase assets fail.

## Contact

Without credentials, the inquiry form validates the fields and prepares an email draft addressed to `tanviraditto92@gmail.com`. Visitors can open it in their mail application or Gmail, or copy the message.

To enable server delivery, copy [.env.example](.env.example) to .env.local and set RESEND_API_KEY and CONTACT_FROM with a verified sender. On Vercel, set the two values as production environment variables and redeploy. The API sends to the profile Gmail address and uses the visitor's email as the reply-to address. Provider errors offer the draft option. Keep credentials in server environment variables.

## Deployment

The [production portfolio](https://adittoportfolio.vercel.app) is deployed as a Next.js application on Vercel. Use `vercel deploy --prod` from a clean checkout of [the GitHub repository](https://github.com/Aditto021/Portfolio-Aditto). Use npm run build and npm run start for a standalone Node host. Set SITE_URL to the public origin before building so canonical links, Open Graph metadata and the sitemap use the correct domain. The Vercel production URL is used as the fallback on Vercel.

Content lives in the typed project file and the inquiry route is stateless. Review image and contact settings when changing what is published.

## Quality checks

Run the production build, then npm test to verify routes, links, inputs and render fallbacks using Playwright. Edge and Chrome run the default suite. Run npx playwright install firefox webkit and set PORTFOLIO_EXTRA_BROWSERS=1 for the extended suite. For automated screenshots and local timings, run node scripts/review.mjs while production is running on port 3100. Run node scripts/test-contact-provider.mjs after the build to verify the configured delivery path against a mocked provider.

- [Creative direction](docs/Creative%20direction.md)
- [Spatial upgrade and audit](docs/Spatial%20upgrade.md)
- [Production handbook](docs/Production%20handbook.md)
- [Asset inventory](docs/Asset%20inventory.md)
- [Validation notes](docs/Validation.md)
