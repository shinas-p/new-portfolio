# Shinas P — Portfolio

Responsive Next.js / TypeScript portfolio recreated from Shinas Portfolio PDF(1).pdf. All ten sections are implemented as real HTML/CSS, not slide screenshots. The project list contains the six approved CV projects only.

## Run locally (Windows / Antigravity)
1. Extract the ZIP and open the `shinas-web` folder in Antigravity.
2. In its terminal run `npm install`.
3. Run `npm run dev` and open http://localhost:3000.
4. Run `npm run typecheck` and `npm run build` before deployment.

Node.js is not modified by this project. Dependencies are installed locally. Next.js 15 supports Node 18.18+; if your installed Node version causes tooling issues, use an active LTS release.

## Edit
- `app/page.tsx`: section content and verified-from-document project URLs.
- `app/globals.css`: responsive layout and Neo-Brutalism design tokens; Tailwind is configured.
- `app/motion.tsx`: GSAP/Lenis progressive animations with reduced-motion support.
- `public/assets/`: original photos, cutout variant, resume PDF, converted CV PDF.

Deploy by importing the folder's Git repository into Vercel as a Next.js project. No database, secrets or environment variables needed.

Design notes: Google Fonts Anton and Barlow Condensed approximate the flattened original typography (system fallbacks are included). SVG/CSS illustrations are recreated approximations; project illustrations are schematic, not screenshots. The green-shirt image has a background-cutout variant. Certificate categories are shown as in the PDF; no individual certificates are claimed or linked. External links were extracted from the provided CV, not live-verified. Both PDF files are public when deployed; review personal contact details before publishing.
