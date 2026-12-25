import {
  BEAM,
  FINISH_EDGE,
  FORM,
  FRONT,
  LIGHT,
  POUR_EDGE,
  UNIT,
} from '../../constants/slabs/SlabSceneConstants.mjs';
import { between, clamp, noise, normalize, pick } from './SlabNumberUtility.mjs';
import { blur, clip, gradient, svg } from './SlabSVGUtility.mjs';
import { area, batch, line, mix, n, path, project, pt } from './SlabShapeUtility.mjs';
import { BAR, HIGH, LOW, along, bar, cage, cross, cutEnd } from './SlabSteelUtility.mjs';
import { flecks, stones } from './SlabTextureUtility.mjs';

const edgeAt = (y) =>
  POUR_EDGE + (noise(y * 0.55, 21) - 0.5) * 1.5 + (noise(y * 1.7, 4) - 0.5) * 0.4;
const SLUMP = 1.75;
/** Height of the wet concrete: level behind, lumpy near the edge, then slumping to the ground. */
function pourHeight(x, y) {
  const past = clamp((x - edgeAt(y)) / SLUMP);
  const body = FORM.height * Math.max(0, 1 - past ** 1.7);
  const rough = clamp((x - FINISH_EDGE) / 1.4) * (past < 1 ? 1 : 0) * (1 - past * 0.55);
  const lumps =
    (noise(x * 1.3, y * 1.3) - 0.5) * 0.24 +
    (noise(x * 2.9, y * 2.9 + 9) - 0.5) * 0.13 +
    (noise(x * 5, y * 5) - 0.5) * 0.05;
  return Math.max(0, Math.min(FORM.height + 0.1 * rough, body + lumps * rough));
}

const AGGREGATE = [
  '#8b8c87',
  '#77756f',
  '#bdb7aa',
  '#a4957f',
  '#94887a',
  '#cfcdc5',
  '#66665f',
  '#b0a594',
];

const wetTone = (facing) => {
  const shine = clamp((facing - 0.86) * 5) ** 2;
  const level = Math.round(clamp((facing - 0.05) / 0.95) ** 1.15 * 26) / 26;
  return mix(mix('#6c706c', '#bfc2bc', level), '#f6f8f6', Math.round(shine * 5) / 7);
};

export function readyMix() {
  const cells = batch();
  const step = 0.15;
  const half = 0.06;
  const reach = POUR_EDGE + 1 + SLUMP;
  for (let y = 0; y < FRONT - 0.001; y += step) {
    for (let x = 3.1; x < reach; x += step) {
      const y1 = Math.min(FRONT, y + step);
      const corners = [
        [x, y],
        [x + step, y],
        [x + step, y1],
        [x, y1],
      ].map(([a, b]) => [a, b, pourHeight(a, b)]);
      if (x > edgeAt(y) + SLUMP + 0.2) continue;
      const [cx, cy] = [x + step / 2, (y + y1) / 2];
      const normal = normalize([
        (pourHeight(cx - half, cy) - pourHeight(cx + half, cy)) / (2 * half),
        (pourHeight(cx, cy - half) - pourHeight(cx, cy + half)) / (2 * half),
        1,
      ]);
      const facing = normal.reduce((sum, part, i) => sum + part * LIGHT[i], 0);
      cells.add(wetTone(facing), area(corners));
    }
  }

  const front = (u, v) => [u, FRONT, v];
  const profile = [];
  for (let x = 0; x < reach; x += 0.08) profile.push([x, pourHeight(x, FRONT)]);
  const foot = profile.findIndex(([x, z]) => x > POUR_EDGE && z < 0.02);
  const skyline = profile.slice(0, foot + 1);
  const section = area([
    ...skyline.map(([x, z]) => front(x, z)),
    front(BEAM.x1, 0),
    front(BEAM.x1 - 0.12, -BEAM.depth),
    front(BEAM.x0 + 0.12, -BEAM.depth),
    front(BEAM.x0, 0),
  ]);
  const inside = (u, v, r = 0) =>
    v + r < pourHeight(u + r, FRONT) - 0.02 &&
    (v - r > 0.02 ||
      (u - r > BEAM.x0 + 0.14 && u + r < BEAM.x1 - 0.14 && v - r > -BEAM.depth + 0.03));

  const lumps = batch();
  const glints = batch();
  for (let i = 0; i < 260; i += 1) {
    const y = between(0.1, FRONT - 0.1);
    const x = edgeAt(y) + between(-1.6, SLUMP * 0.95);
    const z = pourHeight(x, y);
    if (x < FINISH_EDGE + 0.5 || z < 0.05) continue;
    const r = between(0.035, 0.1);
    const [px, py] = project(x, y, z);
    const ring = Array.from({ length: 7 }, (_, k) => [
      px + Math.cos((k / 7) * 6.283) * r * UNIT * between(0.8, 1.1),
      py + Math.sin((k / 7) * 6.283) * r * UNIT * 0.72 * between(0.8, 1.1),
    ]);
    lumps.add(
      pick(['#8d8f8a', '#7b7a73', '#a39a8a', '#989a95', '#6b6d68']),
      `M${ring.map(pt).join('L')}Z`
    );
    glints.add(
      '#fff',
      `M${n(px - r * 45)} ${n(py - r * 25)}q${n(r * 25)} ${n(-r * 38)} ${n(r * 62)} ${n(-r * 14)}q${n(-r * 30)} ${n(-r * 4)} ${n(-r * 62)} ${n(r * 14)}Z`
    );
  }

  const back = [];
  for (let x = 0; x <= edgeAt(0) + SLUMP; x += 0.1) back.push([x, 0, pourHeight(x, 0)]);
  const toe = [];
  for (let y = 0; y <= FRONT + 0.001; y += 0.05)
    toe.push([edgeAt(y) + SLUMP + (noise(y * 4, 50) - 0.5) * 0.14, y, 0]);
  const outline = area([...back, ...toe, ...skyline.toReversed().map(([x, z]) => front(x, z))]);

  const emerging = along
    .map((y) => {
      let x = edgeAt(y);
      while (pourHeight(x, y) > HIGH + 0.02 && x < reach) x += 0.03;
      const end = edgeAt(y) + SLUMP + 0.75;
      return `<g fill="none">${bar([x - 0.04, y, HIGH], [end, y, HIGH], BAR, 0.25)}</g>`;
    })
    .join('');

  return svg(
    `<g clip-path="url(#pour)">` +
      path(outline, 'fill="#7f837e"') +
      path(
        area([
          [0, 0, FORM.height],
          [3.4, 0, FORM.height],
          [3.4, FRONT, FORM.height],
          [0, FRONT, FORM.height],
        ]),
        `fill="${wetTone(LIGHT[2])}"`
      ) +
      path(
        Array.from({ length: 26 }, (_, i) =>
          line([
            [between(0, 1.6), 0.3 * i + between(0, 0.2), FORM.height],
            [between(2.4, 4.6), 0.3 * i + between(0, 0.3), FORM.height],
          ])
        ).join(''),
        'fill="none" stroke="#e8ece8" stroke-width="13" stroke-linecap="round" opacity=".28" filter="url(#melt)"'
      ) +
      `<g filter="url(#melt)">${cells.draw()}</g>` +
      path(
        line(toe),
        'fill="none" stroke="#2b2d2b" stroke-width="16" opacity=".4" filter="url(#melt)"'
      ) +
      lumps.draw('stroke="#3f423f" stroke-width="1.4" stroke-opacity=".5"') +
      glints.draw('opacity=".5"') +
      '</g>' +
      emerging +
      path(section, 'fill="#aeb0aa"') +
      `<g clip-path="url(#cut)">${stones(front, [0, reach, -BEAM.depth, FORM.height], 620, [0.022, 0.15], AGGREGATE, inside)}${flecks(front, [0, reach, -BEAM.depth, FORM.height], 420, 0.018, ['#d7d8d3', '#80827d', '#6d6f6a'], inside)}${path(section, 'fill="url(#cutLight)"')}</g>` +
      cross
        .filter((x) => pourHeight(x, FRONT) > LOW + 0.1)
        .map((x) => cutEnd([x, FRONT, LOW], 8.5))
        .join('') +
      cage.map(([x, z]) => cutEnd([x, FRONT, z], 8.5)).join('') +
      path(
        line(skyline.map(([x, z]) => front(x, z))),
        'fill="none" stroke="#dfe2dd" stroke-width="2.6" stroke-linejoin="round" opacity=".85"'
      ),
    clip('cut', section) +
      clip('pour', outline) +
      blur('melt', 5) +
      gradient('cutLight', front(2, FORM.height), front(2, -BEAM.depth), [
        [0, '#fff', 0.16],
        [0.5, '#30322f', 0],
        [1, '#1c1d1b', 0.42],
      ])
  );
}
