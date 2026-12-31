// Writes one finished HTML file per route, plus the sitemap and robots.txt, after both Vite builds.
// Each page carries its markup, its head tags and the whole stylesheet, so nothing blocks the first paint.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const server = join(root, 'dist-ssr');

const { renderPage, pagePaths, company, indexable } = await import(
  pathToFileURL(join(server, 'EntryServer.js')).href
);

const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

let template = readFileSync(join(dist, 'index.html'), 'utf8');
const sheet = template.match(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+)"[^>]*>/);
if (!sheet) throw new Error('No stylesheet link in the built page');
const css = readFileSync(join(dist, sheet[1]), 'utf8');
template = template.replace(sheet[0], () => `<style>${css}</style>`);

function headHTML({ title, canonical, meta, jsonLd }) {
  return [
    `<title>${escape(title)}</title>`,
    ...meta.map(
      ([key, value, content]) => `<meta ${key}="${value}" content="${escape(content)}" />`
    ),
    canonical && `<link rel="canonical" href="${canonical}" />`,
    ...jsonLd.map(
      (block) =>
        `<script type="application/ld+json" data-seo>${JSON.stringify(block).replace(/</g, '\\u003c')}</script>`
    ),
  ]
    .filter(Boolean)
    .join('\n    ');
}

function writePage(path, file) {
  const { html, ...head } = renderPage(path);
  const page = template
    .replace('<!--head-->', () => headHTML(head))
    .replace('<!--app-->', () => html);
  if (page === template) throw new Error('The page template lost its placeholders');
  mkdirSync(dirname(join(dist, file)), { recursive: true });
  writeFileSync(join(dist, file), page);
}

pagePaths.forEach((path) => writePage(path, path === '/' ? 'index.html' : `${path.slice(1)}.html`));
// Vercel serves 404.html, with a real 404 status, for any address that has no file.
writePage('/404', '404.html');

const urls = pagePaths.map((path) => `  <url><loc>${company.url}${path}</loc></url>`).join('\n');
writeFileSync(
  join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
);
writeFileSync(
  join(dist, 'robots.txt'),
  indexable
    ? `User-agent: *\nAllow: /\n\nSitemap: ${company.url}/sitemap.xml\n`
    : 'User-agent: *\nDisallow: /\n'
);

rmSync(server, { recursive: true, force: true });
console.log(`Wrote ${pagePaths.length} pages, 404.html, sitemap.xml and robots.txt`);
