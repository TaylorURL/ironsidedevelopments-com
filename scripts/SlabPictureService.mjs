// Turns the slab drawing's layers into WebP pictures for phones, which move them more smoothly than SVG.
// Run `node scripts/SlabPictureService.mjs` after SlabDrawingService.mjs. It needs Google Chrome; CHROME names another copy.
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const chrome = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const slab = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'slab');
const WIDTH = 1280;
const HEIGHT = 960;

const work = mkdtempSync(join(tmpdir(), 'slab-'));
for (const file of readdirSync(slab).filter((name) => name.endsWith('.svg'))) {
  const drawing = readFileSync(join(slab, file)).toString('base64');
  const page = join(work, 'page.html');
  writeFileSync(
    page,
    `<img src="data:image/svg+xml;base64,${drawing}" onload="
      const canvas = document.createElement('canvas');
      canvas.width = ${WIDTH}; canvas.height = ${HEIGHT};
      canvas.getContext('2d').drawImage(this, 0, 0, ${WIDTH}, ${HEIGHT});
      document.body.textContent = canvas.toDataURL('image/webp', 0.82);">`
  );
  const dom = execFileSync(
    chrome,
    [
      '--headless',
      `--user-data-dir=${join(work, 'profile')}`,
      '--virtual-time-budget=5000',
      '--dump-dom',
      `file://${page}`,
    ],
    { encoding: 'utf8', maxBuffer: 2 ** 26, stdio: ['ignore', 'pipe', 'ignore'] }
  );
  const picture = dom.match(/data:image\/webp;base64,([A-Za-z0-9+/=]+)/);
  if (!picture) throw new Error(`Chrome returned no picture for ${file}`);
  const bytes = Buffer.from(picture[1], 'base64');
  writeFileSync(join(slab, file.replace('.svg', '.webp')), bytes);
  console.log(file, `${Math.round(bytes.length / 1024)} KB`);
}
rmSync(work, { recursive: true, force: true });
