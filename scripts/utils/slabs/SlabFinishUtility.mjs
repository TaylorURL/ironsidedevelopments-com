import { FINISH_EDGE, FORM, FRONT } from '../../constants/slabs/SlabSceneConstants.mjs';
import { between, noise, pick } from './SlabNumberUtility.mjs';
import { blur, clip, gradient, svg } from './SlabSVGUtility.mjs';
import { area, batch, fill, line, path } from './SlabShapeUtility.mjs';
import { flecks } from './SlabTextureUtility.mjs';

const SKIN = 0.13;
export function finish() {
  const z = FORM.height + 0.02;
  const edge = (y) => FINISH_EDGE + Math.sin(y * 0.8) * 0.16 + (noise(y * 1.4, 33) - 0.5) * 0.34;
  const rim = [];
  for (let y = 0; y <= FRONT + 0.001; y += 0.1) rim.push([edge(y), y, z]);
  const top = area([[0, 0, z], ...rim, [0, FRONT, z]]);
  const sweeps = batch();
  for (let i = 0; i < 70; i += 1) {
    const cx = between(-3, 0);
    const cy = between(-1, 10);
    const r = between(2, 6);
    const start = between(0, 6);
    const arc = Array.from({ length: 11 }, (_, k) => {
      const a = start + k * 0.16;
      return [cx + Math.cos(a) * r, cy + Math.sin(a) * r, z];
    });
    sweeps.add(pick(['#ffffff', '#b9bbb5', '#f7f8f5', '#adb0aa']), line(arc));
  }
  const joint = (points) =>
    path(line(points), 'fill="none" stroke="#7d807a" stroke-width="6"') +
    path(
      line(points.map(([x, y, h]) => [x + 0.03, y + 0.03, h])),
      'fill="none" stroke="#fff" stroke-width="1.8" opacity=".9"'
    );
  const joints =
    joint([
      [1.85, 0, z],
      [1.85, FRONT, z],
    ]) +
    joint([
      [0, 4, z],
      [edge(4), 4, z],
    ]);
  return svg(
    path(
      area([
        ...rim.map(([x, y]) => [x + 0.02, y, z - 0.01]),
        ...rim.toReversed().map(([x, y]) => [x + 0.16, y - 0.05, z - 0.04]),
      ]),
      'fill="#2f322f" opacity=".45" filter="url(#soft)"'
    ) +
      path(top, 'fill="url(#skin)"') +
      `<g clip-path="url(#surface)">${sweeps.stroke('stroke-width="5" stroke-linecap="round" opacity=".16"')}${flecks((u, v) => [u, v, z], [0, 4, 0, FRONT], 420, 0.016, ['#a9aca6', '#f4f5f2', '#b9bbb6'])}${joints}</g>` +
      fill(
        [
          [0, FRONT, z],
          [edge(FRONT), FRONT, z],
          [edge(FRONT), FRONT, z - SKIN],
          [0, FRONT, z - SKIN],
        ],
        '#c6c8c2'
      ) +
      path(line(rim), 'fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"') +
      path(
        line([
          [0, FRONT, z],
          [edge(FRONT), FRONT, z],
        ]),
        'fill="none" stroke="#fff" stroke-width="2.6"'
      ),
    clip('surface', top) +
      blur('soft', 5) +
      gradient(
        'skin',
        [0, 0, z],
        [3.6, FRONT, z],
        [
          [0, '#eeefec'],
          [0.5, '#dcddd9'],
          [1, '#cdcfca'],
        ]
      )
  );
}
