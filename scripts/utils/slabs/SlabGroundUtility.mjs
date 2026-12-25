import { BEAM, FRONT, GROUND } from '../../constants/slabs/SlabSceneConstants.mjs';
import { between, noise, pick, random } from './SlabNumberUtility.mjs';
import { clip, fade, gradient, svg } from './SlabSVGUtility.mjs';
import { area, batch, fill, line, n, path, project } from './SlabShapeUtility.mjs';
import { flecks, stones } from './SlabTextureUtility.mjs';

/** The front face is its own part, so the steel in the trench sits behind it. */
export function ground(part) {
  const { x0, x1, y0, depth } = GROUND;
  const front = (u, v) => [u, FRONT, v];
  const side = (u, v) => [x1, u, v];
  const top = (u, v) => [u, v, 0];
  const notch = [
    [BEAM.x0, FRONT, 0],
    [BEAM.x0 + 0.12, FRONT, -BEAM.depth],
    [BEAM.x1 - 0.12, FRONT, -BEAM.depth],
    [BEAM.x1, FRONT, 0],
  ];
  const frontFace = area([
    [x0, FRONT, -depth],
    [x0, FRONT, 0],
    ...notch,
    [x1, FRONT, 0],
    [x1, FRONT, -depth],
  ]);
  const sideFace = area([side(y0, 0), side(FRONT, 0), side(FRONT, -depth), side(y0, -depth)]);
  const topFace = area([top(x0, y0), top(x1, y0), top(x1, FRONT), top(x0, FRONT)]);
  const seam = (base, wave, shift) => (u) => base + (noise(u * 0.55 + shift, shift) - 0.5) * wave;
  const fillLine = seam(-0.95, 0.3, 3);
  const clayLine = seam(-1.75, 0.55, 9);
  const stratum = (plane, start, end, edge, low, offset = 0) => {
    const points = [];
    for (let u = start; u <= end + 0.01; u += 0.25) points.push(plane(u, edge(u + offset)));
    return area([...points, plane(end, low), plane(start, low)]);
  };
  const strata = (plane, start, end, offset, tones) =>
    path(stratum(plane, start, end, fillLine, -depth, offset), `fill="${tones[1]}"`) +
    path(stratum(plane, start, end, clayLine, -depth, offset), `fill="${tones[2]}"`);
  const dirt = ['#8a6238', '#c79f69', '#75502c', '#d8b681', '#9c7144'];
  const clay = ['#5a3820', '#96663c', '#4d2f1a', '#a87547'];
  const deep = ['#4b3225', '#7d5a45', '#3f2a1f', '#8f6b53'];

  const trench =
    fill([...notch, [BEAM.x1, 0, 0], [BEAM.x0, 0, 0]], '#5c3d23') +
    `<g clip-path="url(#hole)">${fill(
      [
        [BEAM.x0, 0, 0],
        [BEAM.x0, FRONT, 0],
        [BEAM.x0 + 0.12, FRONT, -BEAM.depth],
        [BEAM.x0 + 0.12, 0, -BEAM.depth],
      ],
      '#8d6239'
    )}${flecks((u, v) => [BEAM.x0 + 0.06, u, v], [0, FRONT, -BEAM.depth, 0], 260, 0.05, clay)}${fill(
      [
        [BEAM.x0 + 0.12, 0, -BEAM.depth],
        [BEAM.x0 + 0.12, FRONT, -BEAM.depth],
        [BEAM.x1 - 0.12, FRONT, -BEAM.depth],
        [BEAM.x1 - 0.12, 0, -BEAM.depth],
      ],
      '#a97b49'
    )}</g>`;

  const tufts = batch();
  for (let i = 0; i < 230; i += 1) {
    const back = random() < 0.62;
    const x = back ? between(x0, x1) : between(x0, x0 + 0.5);
    const y = back ? y0 + random() ** 2 * 0.62 : between(y0, 2);
    const h = between(0.1, 0.3);
    const [px, py] = project(x, y, 0);
    const [, ty] = project(x, y, h);
    const lean = between(-8, 8);
    tufts.add(
      pick(['#5f7a35', '#7d9445', '#4a6229', '#97a75a']),
      `M${n(px - 2)} ${n(py)}Q${n(px)} ${n((py + ty) / 2)} ${n(px + lean)} ${n(ty)}Q${n(px + 2)} ${n((py + ty) / 2)} ${n(px + 2.5)} ${n(py)}Z`
    );
  }

  const outside = (u, v) => !(u > BEAM.x0 - 0.06 && u < BEAM.x1 + 0.06 && v > -BEAM.depth - 0.06);
  const defs =
    clip('top', topFace) +
    clip('front', frontFace) +
    clip('side', sideFace) +
    clip('hole', area([...notch, [BEAM.x1, 0, 0], [BEAM.x0, 0, 0]])) +
    gradient('pad', top(x0, 3), top(x1, 3), [
      [0, '#dcbc88'],
      [0.55, '#cda971'],
      [1, '#bd965d'],
    ]) +
    gradient(
      'frontLight',
      front(4, 0),
      front(4, -depth),
      [
        [0, '#fff0cf', 0.24],
        [0.2, '#6b4526', 0],
        [0.9, '#080c14', 0.72],
      ],
      front(8, 0)
    ) +
    gradient(
      'sideLight',
      side(3, 0),
      side(3, -depth),
      [
        [0, '#0b111c', 0.22],
        [0.85, '#080c14', 0.8],
      ],
      side(6, 0)
    ) +
    fade('frontFade', frontFace, front(4, 0), front(4, -depth), front(8, 0)) +
    fade('sideFade', sideFace, side(3, 0), side(3, -depth), side(6, 0));

  if (part === 'front')
    return svg(
      `<g mask="url(#frontFade)">${path(frontFace, 'fill="#ad8049"')}<g clip-path="url(#front)">${strata(front, x0, x1, 0, ['', '#87572f', '#654534'])}${flecks(front, [x0, x1, -0.95, 0], 620, 0.05, dirt, outside)}${flecks(front, [x0, x1, -1.75, -0.95], 560, 0.06, clay, outside)}${flecks(front, [x0, x1, -depth, -1.75], 420, 0.06, deep, outside)}${stones(front, [x0, x1, -depth, -0.08], 120, [0.035, 0.17], ['#b9a78d', '#8f7c65', '#d0c2ab', '#77655a', '#a18a6d'], (u, v, r) => outside(u - r, v + r) && outside(u + r, v + r))}${path(frontFace, 'fill="url(#frontLight)"')}</g></g>` +
        path(
          line([top(x0, FRONT), [BEAM.x0, FRONT, 0]]) + line([[BEAM.x1, FRONT, 0], top(x1, FRONT)]),
          'fill="none" stroke="#f3ddb4" stroke-width="3" opacity=".8" stroke-linejoin="round"'
        ),
      defs
    );

  return svg(
    path(topFace, 'fill="url(#pad)"') +
      `<g clip-path="url(#top)">${flecks(
        top,
        [x0, x1, y0, FRONT],
        1500,
        0.055,
        ['#a87c49', '#e3c493', '#b98d58', '#edd3a6', '#97703f'],
        (u, v) => !(u > BEAM.x0 && u < BEAM.x1 && v > 0)
      )}${stones(top, [x0, x1, y0, FRONT], 60, [0.03, 0.08], ['#b7a386', '#8c7657', '#d3c2a4'], (u, v) => !(u > -0.4 && u < 2 && v > -0.4))}</g>` +
      trench +
      `<g mask="url(#sideFade)">${path(sideFace, 'fill="#7f5a31"')}<g clip-path="url(#side)">${strata(side, y0, FRONT, 5, ['', '#613c20', '#483124'])}${flecks(side, [y0, FRONT, -0.95, 0], 300, 0.05, ['#6b4a27', '#94703f', '#5b3d1f'])}${flecks(side, [y0, FRONT, -depth, -0.95], 520, 0.06, ['#442914', '#75502f', '#38241a'])}${stones(side, [y0, FRONT, -depth, -0.08], 60, [0.035, 0.15], ['#80705c', '#66574a', '#92836d'])}${path(sideFace, 'fill="url(#sideLight)"')}</g></g>` +
      path(
        line([top(x1, FRONT), top(x1, y0)]),
        'fill="none" stroke="#f3ddb4" stroke-width="3" opacity=".8" stroke-linejoin="round"'
      ) +
      tufts.draw(),
    defs
  );
}
