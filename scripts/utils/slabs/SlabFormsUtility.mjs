import { FORM, FRONT, WOOD } from '../../constants/slabs/SlabSceneConstants.mjs';
import { blur, gradient, svg } from './SlabSVGUtility.mjs';
import { area, cast, fill, line, n, path, project } from './SlabShapeUtility.mjs';
import { box, endGrain, timber } from './SlabTimberUtility.mjs';

export function formShadow() {
  const { length, height, thick } = FORM;
  const fence = (points) =>
    area([...points, ...points.toReversed().map(([x, y]) => cast([x, y, height]))]);
  return svg(
    `<g filter="url(#soft)" fill="#2b1808">${path(
      fence([
        [0, 0, 0],
        [0, FRONT, 0],
      ]),
      'opacity=".42"'
    )}${path(
      fence([
        [length + thick, -thick, 0],
        [length + thick, FRONT, 0],
      ]),
      'opacity=".5"'
    )}${path(
      area([
        [-thick, -thick, 0],
        [length + thick, -thick, 0],
        [length + thick + 0.6, -thick - 0.5, 0],
        [0.3, -thick - 0.5, 0],
      ]),
      'opacity=".45"'
    )}${path(
      area([
        [0, 0, 0],
        [length, 0, 0],
        [length, 0.16, 0],
        [0, 0.16, 0],
      ]),
      'opacity=".35"'
    )}</g>`,
    blur('soft', 5)
  );
}

const nails = (points) =>
  points
    .map((p) => {
      const [x, y] = project(...p);
      return `<circle cx="${n(x)}" cy="${n(y)}" r="3.4" fill="#4b4a47"/><circle cx="${n(x - 1)}" cy="${n(y - 1)}" r="1.3" fill="#d6d4cf"/>`;
    })
    .join('');

export function formsBack() {
  const { length, height, thick } = FORM;
  const stake = (x, y) =>
    box([x, x + 0.24], [y, y + 0.24], [0, height + 0.36], WOOD, {
      front: { lines: 4, knots: 0 },
      side: { lines: 4, knots: 0 },
    });
  return svg(
    [1.2, 3.9, 6.6, 9.3].map((x) => stake(x, -thick - 0.26)).join('') +
      [6.6, 3.8, 1]
        .toReversed()
        .map((y) => stake(-thick - 0.26, y))
        .join('') +
      box([-thick, length + thick], [-thick, 0], [0, height], WOOD, {
        front: { knots: 5 },
        side: { knots: 0, lines: 4 },
      }) +
      path(
        area([
          [0, 0, 0],
          [length, 0, 0],
          [length, 0, height],
          [0, 0, height],
        ]),
        'fill="url(#fall)"'
      ) +
      timber((u, v) => [0, u, v], FRONT, height, WOOD.shade, { knots: 3 }) +
      fill(
        [
          [-thick, -thick, height],
          [0, -thick, height],
          [0, FRONT, height],
          [-thick, FRONT, height],
        ],
        WOOD.top
      ) +
      endGrain((u, v) => [-thick + u, FRONT, v], thick, height, WOOD.end) +
      path(
        line([
          [0, FRONT, height],
          [0, 0, height],
          [length, 0, height],
        ]),
        'fill="none" stroke="#fbe6bf" stroke-width="2.5"'
      ),
    gradient(
      'fall',
      [6, 0, height],
      [6, 0, 0],
      [
        [0, '#fff', 0.12],
        [0.5, '#8a5a2b', 0],
        [1, '#4a2a0e', 0.45],
      ]
    )
  );
}

export function formsFront() {
  const { length, height, thick } = FORM;
  const x = length + thick;
  const brace = (y) => {
    const w = 0.24;
    const low = [x + 1.05, 0.02];
    const high = [x + 0.26, height * 0.92];
    const t = 0.26;
    return (
      fill(
        [
          [high[0], y, high[1]],
          [low[0], y, low[1]],
          [low[0], y + w, low[1]],
          [high[0], y + w, high[1]],
        ],
        '#b98247'
      ) +
      fill(
        [
          [high[0], y + w, high[1]],
          [low[0], y + w, low[1]],
          [low[0] - t, y + w, low[1]],
          [high[0], y + w, high[1] - t * 1.25],
        ],
        WOOD.face
      ) +
      path(
        line([
          [high[0], y + w, high[1] - 0.12],
          [low[0] - 0.1, y + w, low[1]],
        ]),
        'stroke="#8a5a2b" stroke-width="1.5" opacity=".6"'
      )
    );
  };
  return svg(
    timber((u, v) => [x, u, v], FRONT, height, WOOD.shade, { knots: 4, from: -thick }) +
      fill(
        [
          [length, -thick, height],
          [x, -thick, height],
          [x, FRONT, height],
          [length, FRONT, height],
        ],
        WOOD.top
      ) +
      path(
        line([
          [length + 0.1, 0, height],
          [length + 0.14, FRONT, height],
        ]) +
          line([
            [length + 0.22, 0, height],
            [length + 0.2, FRONT, height],
          ]),
        'fill="none" stroke="#b58447" stroke-width="1.4" opacity=".6"'
      ) +
      endGrain((u, v) => [length + u, FRONT, v], thick, height, WOOD.end) +
      path(
        line([
          [x, -thick, height],
          [x, FRONT, height],
        ]),
        'fill="none" stroke="#fbe6bf" stroke-width="2"'
      ) +
      [0.7, 3.5, 6.3]
        .map(
          (y) =>
            box([x, x + 0.26], [y, y + 0.26], [0, height + 0.3], WOOD, {
              front: { lines: 4, knots: 0 },
              side: { lines: 4, knots: 0 },
            }) +
            brace(y) +
            nails([
              [x + 0.26, y + 0.13, height * 0.72],
              [x, y + 0.5, height * 0.7],
            ])
        )
        .join('')
  );
}
