import { BEAM, FORM, FRONT } from '../../constants/slabs/SlabSceneConstants.mjs';
import { between, random } from './SlabNumberUtility.mjs';
import { blur, clip, svg } from './SlabSVGUtility.mjs';
import { area, cast, fill, line, mix, n, path, project } from './SlabShapeUtility.mjs';

export const BAR = 15;
/** A ribbed bar as stacked strokes: dark edge, body, ribs, then the light along its top. */
export function bar(from, to, width = BAR, wet = 0) {
  const d = line([from, to]);
  const [a, b] = [project(...from), project(...to)];
  const slope = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const lift = [Math.sin(slope) * width * 0.2, -Math.cos(slope) * width * 0.2];
  const up = lift[1] > 0 ? lift.map((part) => -part) : lift;
  const shift = (k) => `transform="translate(${n(up[0] * k)} ${n(up[1] * k)})"`;
  const body = mix(mix('#6d615a', '#83553b', random() * 0.75), '#6f706c', wet);
  return (
    path(d, `stroke="#231d1a" stroke-width="${n(width)}"`) +
    path(d, `stroke="${body}" stroke-width="${n(width * 0.76)}" ${shift(0.35)}`) +
    path(
      d,
      `stroke="#2b2320" stroke-width="${n(width * 0.8)}" stroke-dasharray="2.2 7.4" opacity=".62" ${shift(0.2)}`
    ) +
    path(d, `stroke="#c3b4a6" stroke-width="${n(width * 0.3)}" opacity=".75" ${shift(1)}`) +
    path(
      d,
      `stroke="#f6ece1" stroke-width="${n(width * 0.24)}" stroke-dasharray="2.6 7" stroke-dashoffset="3.6" opacity=".4" ${shift(1.1)}`
    )
  );
}

export function cutEnd(p, r = BAR * 0.5) {
  const [x, y] = project(...p);
  return `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(r)}" ry="${n(r * 0.94)}" fill="#3a332f"/><ellipse cx="${n(x - 0.6)}" cy="${n(y - 0.8)}" rx="${n(r * 0.72)}" ry="${n(r * 0.68)}" fill="#a79c93"/>`;
}

export const cross = Array.from({ length: 9 }, (_, i) => 0.7 + i * 1.36);
export const along = Array.from({ length: 6 }, (_, i) => 0.55 + i * 1.36);
export const LOW = 0.42;
export const HIGH = 0.56;
export const cage = [
  [0.4, -1.18],
  [1.3, -1.18],
  [0.4, -0.25],
  [1.3, -0.25],
];

export function steelShadow() {
  const bars =
    cross
      .slice(1)
      .map((x) => line([cast([x, 0.1, LOW]), cast([x, FRONT, LOW])]))
      .join('') + along.map((y) => line([cast([1.9, y, HIGH]), cast([11.7, y, HIGH])])).join('');
  return svg(
    `<g clip-path="url(#pad)">${path(bars, 'fill="none" stroke="#2b1808" stroke-width="13" opacity=".5" filter="url(#soft)"')}</g>`,
    blur('soft', 2.6) +
      clip(
        'pad',
        area([
          [BEAM.x1, 0, 0],
          [FORM.length, 0, 0],
          [FORM.length, FRONT, 0],
          [BEAM.x1, FRONT, 0],
        ])
      )
  );
}

export function steel() {
  const hoops = Array.from({ length: 8 }, (_, i) => 0.6 + i)
    .map(
      (y) =>
        path(
          area([
            [0.32, y, -1.26],
            [1.38, y, -1.26],
            [1.38, y, -0.17],
            [0.32, y, -0.17],
          ]),
          'fill="none" stroke="#2a211d" stroke-width="8" stroke-linejoin="round"'
        ) +
        path(
          area([
            [0.32, y, -1.26],
            [1.38, y, -1.26],
            [1.38, y, -0.17],
            [0.32, y, -0.17],
          ]),
          'fill="none" stroke="#9a7f6d" stroke-width="3" stroke-linejoin="round" transform="translate(-1 -1.4)"'
        )
    )
    .join('');
  const chair = (x, y) => {
    const s = 0.17;
    return (
      fill(
        [
          [x - s, y + s, 0],
          [x + s, y + s, 0],
          [x + s * 0.7, y + s * 0.7, LOW - 0.05],
          [x - s * 0.7, y + s * 0.7, LOW - 0.05],
        ],
        '#c9cac5'
      ) +
      fill(
        [
          [x + s, y - s, 0],
          [x + s, y + s, 0],
          [x + s * 0.7, y + s * 0.7, LOW - 0.05],
          [x + s * 0.7, y - s * 0.7, LOW - 0.05],
        ],
        '#8b8d87'
      )
    );
  };
  const ties = cross
    .flatMap((x) =>
      along.map((y) => {
        const [px, py] = project(x, y, HIGH + 0.05);
        return `<path d="M${n(px - 9)} ${n(py - 5)}L${n(px + 8)} ${n(py + 7)}M${n(px + 9)} ${n(py - 7)}L${n(px - 7)} ${n(py + 7)}M${n(px + 3)} ${n(py)}l${n(between(4, 9))} ${n(between(-12, -7))}"/>`;
      })
    )
    .join('');
  return svg(
    hoops +
      `<g fill="none">${cage.map(([x, z]) => bar([x, 0.2, z], [x, FRONT, z], 14)).join('')}</g>` +
      cage.map(([x, z]) => cutEnd([x, FRONT, z], 7.5)).join('') +
      cross
        .flatMap((x, i) => (i % 2 ? along.filter((_, j) => j % 2).map((y) => chair(x, y)) : []))
        .join('') +
      `<g fill="none">${cross.map((x) => bar([x, 0.1, LOW], [x, FRONT, LOW])).join('')}</g>` +
      cross.map((x) => cutEnd([x, FRONT, LOW])).join('') +
      `<g fill="none">${along.map((y) => bar([0.12, y, HIGH], [11.8, y, HIGH])).join('')}</g>` +
      along.map((y) => cutEnd([11.8, y, HIGH])).join('') +
      `<g fill="none" stroke="#1d1916" stroke-width="4.4" stroke-linecap="round">${ties}</g><g fill="none" stroke="#d9d3cb" stroke-width="2" stroke-linecap="round">${ties}</g>`
  );
}
