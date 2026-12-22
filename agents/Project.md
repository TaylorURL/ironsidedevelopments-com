# Ironside Developments site

## Content

- Business facts, services, projects, reviews and the FAQ live in `src/constants/<domain>/`. Change them there, never in a view.
- State only what the company publishes. Leave an unknown fact out: anything on the page is read as the company's word.
- Quote reviews word for word, first names only, and mark a cut with an ellipsis. Update `rating.count` and `rating.checked` together.
- Name a place or a customer in a photo caption only when the company does.

## Pages

- `npm run build` renders every path in `src/constants/routes/RouteConstants.js` to its own HTML file, with its head tags and the stylesheet inlined. A new page needs a route in `src/App.jsx` and its path in that file, or it answers 404 on the live site.
- Markup must render the same on the server and in the browser. Never read `window`, the time or storage while rendering.
- `useSEO` takes module-level constants, one call per view.

## Header over a photo

- `photoTopPaths` in `src/constants/routes/RouteConstants.js` lists the pages whose first photo runs under the header. Every other page gets the solid header.
- On a listed page the first section takes `-mt-header`, which pulls it up under the header, and keeps its words below with `pt-header`. The header brings its own shade (`.site-header` in `src/styles/index.css`), so the photo needs no dark top of its own.

## Estimate requests

- There is no backend. The form writes an email to info@ironsidedevelopments.com and opens the visitor's mail app, then shows the text for anyone whose mail app did not open.

## Photos

- Cut each photo to webp at 480, 800, 1200, 1600 and 2000 wide, as far as the original goes, in `public/photos/`, and add its line to `src/constants/photos/PhotoConstants.js`.

## Slab drawing

- `scripts/draw-slab.mjs` draws the cutaway in the home page's "On every job". Change it there, run it, and commit the files it writes to `public/slab/`; never edit those by hand.
- Every layer shares one canvas, so they line up when stacked. The scroll effect is CSS alone, at the end of `src/styles/index.css`; without it the slab stands finished beside all the words.

## Indexing and the preview note

- Until `VITE_SITE_INDEXABLE` is `true`, every page says noindex, `robots.txt` blocks crawlers and the preview note shows.
- To go live on ironsidedevelopments.com, set `VITE_SITE_INDEXABLE` and `VITE_SITE_URL` on Vercel, then redeploy. Keep the domain's MX records: its mail runs on Microsoft 365.

## Commands

- Node 22.
- `npm run dev` serves on port 5173.
- `npm run lint`, `npm run format:check` and `npm run build` must pass before landing.
- `vite preview` does not resolve the page files. Check a build with `npx serve dist`.
