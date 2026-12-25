import { FORM } from '../../constants/slabs/SlabSceneConstants.mjs';
import { blur, svg } from './SlabSVGUtility.mjs';
import { area, cast, fill, line, path } from './SlabShapeUtility.mjs';

/** The high-visibility level laid across the finished slab. */
export function level() {
  const z = FORM.height + 0.03;
  const [x0, x1, y0, y1, h] = [0.55, 0.86, 2.1, 7.1, 0.56];
  const face = (u, v) => [x1, u, z + v];
  const quad = (plane, u0, u1, v0, v1) => [
    plane(u0, v0),
    plane(u1, v0),
    plane(u1, v1),
    plane(u0, v1),
  ];
  const topOf = (u, v) => [u, v, z + h];
  const vial = (at) =>
    fill(quad(face, at - 0.34, at + 0.34, 0.12, 0.45), '#1c1d1b') +
    fill(quad(face, at - 0.26, at + 0.26, 0.19, 0.38), '#c9ee3a') +
    fill(quad(face, at - 0.1, at + 0.09, 0.24, 0.35), '#f8ffe0') +
    path(
      line([face(at - 0.12, 0.19), face(at - 0.12, 0.38)]) +
        line([face(at + 0.11, 0.19), face(at + 0.11, 0.38)]),
      'stroke="#1c1d1b" stroke-width="2"'
    );
  return svg(
    path(
      area([
        [x1, y0, z],
        [x1, y1, z],
        cast([x1, y1, h]).toSpliced(2, 1, z),
        cast([x1, y0, h]).toSpliced(2, 1, z),
      ]),
      'fill="#30322f" opacity=".38" filter="url(#soft)"'
    ) +
      fill(quad(face, y0, y1, 0, h), '#b5cc12') +
      fill(quad(face, y0, y1, h * 0.86, h), '#c8e018') +
      fill(quad(face, y0, y1, 0, h * 0.12), '#9db20c') +
      vial((y0 + y1) / 2) +
      [y0 + 0.75, y1 - 0.75]
        .map(
          (at) =>
            fill(quad(face, at - 0.2, at + 0.2, 0.14, 0.43), '#1c1d1b') +
            fill(quad(face, at - 0.07, at + 0.07, 0.17, 0.4), '#c9ee3a')
        )
        .join('') +
      fill([topOf(x0, y0), topOf(x1, y0), topOf(x1, y1), topOf(x0, y1)], '#e4fb3d') +
      fill(
        [
          topOf(x0 + 0.08, 4.3),
          topOf(x1 - 0.08, 4.3),
          topOf(x1 - 0.08, 4.9),
          topOf(x0 + 0.08, 4.9),
        ],
        '#1c1d1b'
      ) +
      fill(
        [
          topOf(x0 + 0.12, 4.38),
          topOf(x1 - 0.12, 4.38),
          topOf(x1 - 0.12, 4.82),
          topOf(x0 + 0.12, 4.82),
        ],
        '#c9ee3a'
      ) +
      fill(
        [
          [x0, y1, z],
          [x1, y1, z],
          [x1, y1, z + h],
          [x0, y1, z + h],
        ],
        '#1c1d1b'
      ) +
      fill([topOf(x0, y1 - 0.16), topOf(x1, y1 - 0.16), topOf(x1, y1), topOf(x0, y1)], '#3a3c38') +
      fill(quad(face, y1 - 0.16, y1, 0, h), '#111210') +
      path(line([topOf(x1, y0), topOf(x1, y1 - 0.16)]), 'stroke="#fbffd9" stroke-width="2.4"'),
    blur('soft', 4)
  );
}
