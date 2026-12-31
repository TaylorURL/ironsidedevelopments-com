// Draws the slab cutaway on the home page, one SVG per layer, all on the same canvas so they stack.
// Run `node scripts/SlabDrawingService.mjs` after a change; it writes public/slab/.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { finish } from './utils/slabs/SlabFinishUtility.mjs';
import { formShadow, formsBack, formsFront } from './utils/slabs/SlabFormsUtility.mjs';
import { ground } from './utils/slabs/SlabGroundUtility.mjs';
import { level } from './utils/slabs/SlabLevelUtility.mjs';
import { readyMix } from './utils/slabs/SlabPourUtility.mjs';
import { steel, steelShadow } from './utils/slabs/SlabSteelUtility.mjs';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'slab');

mkdirSync(out, { recursive: true });
const layers = {
  ground: () => ground('top'),
  'forms-shadow': formShadow,
  'forms-back': formsBack,
  'steel-shadow': steelShadow,
  steel,
  'ground-front': () => ground('front'),
  mix: readyMix,
  finish,
  level,
  'forms-front': formsFront,
};
for (const [name, draw] of Object.entries(layers)) {
  const drawing = draw();
  writeFileSync(join(out, `${name}.svg`), drawing);
  console.log(name, `${Math.round(drawing.length / 1024)} KB`);
}
