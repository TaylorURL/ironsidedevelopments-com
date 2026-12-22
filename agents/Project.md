# Ironside Developments site

## Content

- Business facts, services, projects, reviews and the FAQ live in `src/constants/<domain>/`. Change them there, never in a view.
- State only what the company publishes. Leave an unknown fact out: anything on the page is read as the company's word.
- Quote reviews word for word, first names only, and mark a cut with an ellipsis. When `rating` changes, change the date in its comment.
- Name a place or a customer in a photo caption only when the company does.

## Pages

- `npm run build` renders every path in `src/constants/routes/RouteConstants.js` to its own HTML file, with its head tags and the stylesheet inlined. A new page needs a route in `src/App.jsx` and its path in that file, or it answers 404 on the live site.
- Markup must render the same on the server and in the browser. Never read `window`, the time or storage while rendering.
- `useSEO` takes module-level constants, one call per view.

## Look

- Dark pages (`bg-night`), one display serif for headings and quotes (`font-display`), brass for lines, the yellow-green of the crew's shirts (`btn-vis`) for the estimate button only.
- Colors are custom properties in `src/styles/index.css`, named in `tailwind.config.js`. Put `on-dark` on a dark section, so headings turn white and focus rings show.
- Break up the dark with finished concrete: `.concrete` on a light section or panel, inside `.slab-joints` with `.slab-panel` where panels meet. Text on it is `ink`, never `night-body`, and links there underline in ink.
- `px-gutter` (or `.page`) is the side margin of every section and of the header. Never set another one.
- `OpenBox` is the logo's box around a title. `drawn` draws its lines on load, for the box at the top of a page.
- `.text-link` is a link on its own line, `.inline-link` one inside a sentence.
- `EstimateBand` closes every page but contact, privacy and not found. Give it a `title`, a `text` and a `photo` that differs from the page's first photo and from the closing photo of the pages beside it in the menu.

## Header over a photo

- `photoTopPaths` in `src/constants/routes/RouteConstants.js` lists the pages whose first photo runs under the header. Every other page gets the solid header.
- On a listed page the first section takes `-mt-header`, which pulls it up under the header, and keeps its words below with `pt-header`. The header brings its own shade (`.site-header` in `src/styles/index.css`), so the photo needs no dark top of its own.
- The header turns solid as soon as the page moves, with no fade, so words never show through it.

## Estimate requests

- There is no backend. The form writes an email to info@ironsidedevelopments.com and opens the visitor's mail app, then shows the text for anyone whose mail app did not open.
- `/contact?job=<option>#estimate` opens the form with that job picked. No job is picked without it. The photo viewer builds the same link from `job` in `ProjectConstants.js`. The option must match `jobTypes` in `src/services/requests/RequestEmailService.js` word for word.
- The fields keep their own values (`useEstimateForm` reads them from the form), so what is typed before the script loads survives. The button stays disabled until then.
- To try the form, block `mailto:` and `window.open` in the page first. It writes to a real business.

## Photos

- Cut each photo to webp at 480, 800, 1200, 1600 and 2000 wide, as far as the original goes (`dusk-pour-2160` is enlarged, because the home page draws it across the whole screen), in `public/photos/`, and add its line to `src/constants/photos/PhotoConstants.js`.
- A first photo that fills the screen also needs a `-phone` cut at 600 and 900 wide (750 where the page loads more photos right below), cropped to what a phone shows, passed as `phone`. It keeps the largest paint under 2.5 seconds on a slow phone connection. Where that cut is still heavy, make it avif (through a PNG, full range, with ffmpeg `libaom-av1`, 10-bit, `-crf 35`, or 30 where fine texture goes soft, `tune=ssim:enable-chroma-deltaq=1`), about 25% lighter, and add `type: 'avif'` to its line.
- Other companies' names are painted out of the trowel, tear-out, pier and dusk photos. Recut from the files in `public/photos/`, not from the originals, or the names come back.
- `public/brand/og.jpg` (1200 by 630) is the picture shown when a link is shared.

## Slab drawing

- `scripts/draw-slab.mjs` draws the cutaway in the home page's "How a slab goes together". Change it there, run it, and commit the files it writes to `public/slab/`; never edit those by hand. Then run `scripts/flatten-slab.mjs`, which makes the WebP copies phones load.
- Every layer shares one canvas, so they line up when stacked. The motion is at the end of `src/styles/index.css`. With a mouse on a wide screen the scroll drives it; on touch `useStepsReached` marks the layers still waiting and each drops when its step comes up. Without either, the slab stands finished.

## Concrete and the footer stamp

- `scripts/press-stamp.py` draws `public/concrete/`: the repeating grain and the logo pressed into the footer's slab. Change it there and run it from the repo root (numpy, scipy and pillow); never edit the files by hand.
- Its `SLAB` color must match `--slab` in `src/styles/index.css`, or the stamp stops matching the panels around it.

## Indexing and the preview note

- Until `VITE_SITE_INDEXABLE` is `true`, every page says noindex, `robots.txt` blocks crawlers and the preview note shows.
- To go live on ironsidedevelopments.com, set `VITE_SITE_INDEXABLE` and `VITE_SITE_URL` on Vercel, then redeploy. Keep the domain's MX records: its mail runs on Microsoft 365.

## Commands

- Node 22.
- `npm run dev` serves on port 5173.
- `npm run lint`, `npm run format:check` and `npm run build` must pass before landing.
- `vite preview` does not resolve the page files. Check a build with `npx serve dist`.
