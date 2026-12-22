// Draws the slab cutaway on the home page, one SVG per layer, all on the same canvas so they stack.
// Run `node scripts/draw-slab.mjs` after a change; it writes public/slab/.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'slab');

// One unit is about five inches. x runs right, y runs toward the reader, z is up.
const UNIT = 100;
const TURN = (31 * Math.PI) / 180;
const TILT = (34 * Math.PI) / 180;
const VIEW = { x: -550, y: -230, w: 1840, h: 1380 };
const LIGHT = normalize([-0.62, 0.42, 0.72]);

const FRONT = 8;
const GROUND = { x0: -1.1, x1: 13.7, y0: -1.3, depth: 4.1 };
const FORM = { length: 12, height: 1.1, thick: 0.32 };
const BEAM = { x0: 0, x1: 1.7, depth: 1.45 };
const FINISH_EDGE = 3.7;
const POUR_EDGE = 6.1;

let seed = 7;
const random = () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};
const between = (low, high) => low + random() * (high - low);
const pick = (list) => list[Math.floor(random() * list.length)];
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
const smooth = (t) => t * t * (3 - 2 * t);

function normalize(v) {
  const size = Math.hypot(...v);
  return v.map((part) => part / size);
}

const lattice = Array.from({ length: 4096 }, random);
function noise(x, y) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const at = (i, j) => lattice[(((i * 57 + j * 131) % 4096) + 4096) % 4096];
  const u = smooth(x - xi);
  const v = smooth(y - yi);
  return lerp(lerp(at(xi, yi), at(xi + 1, yi), u), lerp(at(xi, yi + 1), at(xi + 1, yi + 1), u), v);
}

function project(x, y, z = 0) {
  const depth = x * Math.sin(TURN) + y * Math.cos(TURN);
  return [
    (x * Math.cos(TURN) - y * Math.sin(TURN)) * UNIT,
    (depth * Math.sin(TILT) - z * Math.cos(TILT)) * UNIT,
  ];
}

const n = (value) => String(Math.round(value * 10) / 10).replace(/^(-?)0\./, '$1.');
const pt = ([x, y]) => `${n(x)} ${n(y)}`;
const line = (points) => `M${points.map((p) => pt(project(...p))).join('L')}`;
const area = (points) => `${line(points)}Z`;
/** A small closed shape in whole relative steps, for the thousands of marks too small to need more. */
const speck = (points) => {
  const spots = points.map((p) => project(...p).map(Math.round));
  const steps = spots.slice(1).map(([x, y], i) => `${x - spots[i][0]} ${y - spots[i][1]}`);
  return `M${spots[0].join(' ')}l${steps.join(' ')}z`.replace(/ -/g, '-');
};
const path = (d, attributes) => `<path d="${d}" ${attributes}/>`;
const fill = (points, color, extra = '') => path(area(points), `fill="${color}" ${extra}`);

function rgb(hex) {
  return [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));
}
function mix(a, b, t) {
  const [from, to] = [rgb(a), rgb(b)];
  return `#${from
    .map((part, i) =>
      Math.round(lerp(part, to[i], clamp(t)))
        .toString(16)
        .padStart(2, '0')
    )
    .join('')}`;
}

/** Shapes of one color share a path, which keeps the files small. */
function batch() {
  const groups = new Map();
  return {
    add(color, d) {
      groups.set(color, (groups.get(color) ?? '') + d);
    },
    draw: (attributes = '') =>
      [...groups].map(([color, d]) => path(d, `fill="${color}" ${attributes}`)).join(''),
    stroke: (attributes = '') =>
      [...groups]
        .map(([color, d]) => path(d, `fill="none" stroke="${color}" ${attributes}`))
        .join(''),
  };
}

/** Broken stones scattered over a flat face, none touching, biggest first. */
function stones(plane, box, count, sizes, colors, inside = () => true) {
  const placed = [];
  const body = batch();
  const lit = batch();
  for (let i = 0; i < count; i += 1) {
    const size = lerp(sizes[1], sizes[0], Math.sqrt(i / count)) * between(0.8, 1.1);
    for (let tries = 0; tries < 12; tries += 1) {
      const u = between(box[0] + size, box[1] - size);
      const v = between(box[2] + size, box[3] - size);
      const clear = placed.every((s) => Math.hypot(s[0] - u, s[1] - v) > (s[2] + size) * 0.96);
      if (!clear || !inside(u, v, size)) continue;
      placed.push([u, v, size]);
      const corners = 5 + Math.floor(random() * 3);
      const start = random() * 6;
      const ring = Array.from({ length: corners }, (_, k) => {
        const angle = start + ((k + between(-0.25, 0.25)) / corners) * Math.PI * 2;
        const reach = size * between(0.72, 1.08);
        return [u + Math.cos(angle) * reach, v + Math.sin(angle) * reach * 0.86];
      });
      body.add(pick(colors), area(ring.map(([a, b]) => plane(a, b))));
      if (size > 0.05) {
        const top = ring.map(([a, b]) => [
          lerp(u, a, 0.62) - size * 0.1,
          lerp(v, b, 0.62) + size * 0.14,
        ]);
        lit.add('#fff', area(top.map(([a, b]) => plane(a, b))));
      }
      break;
    }
  }
  return body.draw() + lit.draw('opacity=".16"');
}

/** Short flecks for soil and sand. */
function flecks(plane, box, count, size, colors, inside = () => true) {
  const marks = batch();
  for (let i = 0; i < count; i += 1) {
    const u = between(box[0], box[1]);
    const v = between(box[2], box[3]);
    if (!inside(u, v)) continue;
    const a = size * between(0.5, 1.4);
    const b = size * between(0.3, 0.8);
    marks.add(
      pick(colors),
      speck([
        plane(u - a, v),
        plane(u, v + b),
        plane(u + a, v + b * 0.2),
        plane(u + a * 0.1, v - b),
      ])
    );
  }
  return marks.draw();
}

/** A sawn face: base color, long grain that bends round the knots, and a soft edge. */
function timber(plane, length, height, base, { lines = 11, knots = 2, from = 0 } = {}) {
  const corners = [plane(from, 0), plane(length, 0), plane(length, height), plane(from, height)];
  const spots = Array.from({ length: knots }, (_, i) => [
    lerp(from, length, (i + between(0.25, 0.75)) / knots),
    height * between(0.3, 0.7),
  ]);
  const dark = mix(base, '#5a3414', 0.55);
  const grain = batch();
  const step = 0.18;
  for (let i = 1; i < lines; i += 1) {
    const rest = (height * i) / lines;
    const points = [];
    for (let u = from; u <= length + 0.001; u += step) {
      let v = rest + (noise(u * 0.7, i * 0.35) - 0.5) * height * 0.1;
      for (const [ku, kv] of spots) {
        const near = Math.exp(-(((u - ku) / 0.3) ** 2));
        const side = v >= kv ? 1 : -1;
        v += side * near * height * 0.11 * Math.exp(-Math.abs(v - kv) / (height * 0.28));
      }
      points.push(plane(Math.min(u, length), clamp(v, height * 0.02, height * 0.98)));
    }
    grain.add(pick([dark, mix(base, '#5a3414', 0.3), mix(base, '#ffffff', 0.3)]), line(points));
  }
  const rings = spots
    .map(([u, v]) =>
      [0.1, 0.055]
        .map((r, i) =>
          fill(
            Array.from({ length: 12 }, (_, k) =>
              plane(
                u + Math.cos((k / 6) * Math.PI) * r * 1.25,
                v + Math.sin((k / 6) * Math.PI) * r * 0.8
              )
            ),
            i ? '#5d3716' : mix(base, '#6b4119', 0.6)
          )
        )
        .join('')
    )
    .join('');
  return fill(corners, base) + grain.stroke('stroke-width="1.5" opacity=".55"') + rings;
}

/** The sawn end of a board, with its growth rings. */
function endGrain(plane, width, height, base) {
  const rings = Array.from({ length: 6 }, (_, i) => {
    const r = 0.16 + i * 0.17;
    const points = [];
    for (let a = 0.05; a < Math.PI - 0.04; a += 0.12) {
      const u = width / 2 + Math.cos(a) * r * 0.8;
      const v = Math.sin(a) * r * 1.15 - 0.05;
      if (u > 0 && u < width && v > 0 && v < height) points.push(plane(u, v));
    }
    return points.length > 1 ? line(points) : '';
  }).join('');
  return (
    fill([plane(0, 0), plane(width, 0), plane(width, height), plane(0, height)], base) +
    path(rings, 'fill="none" stroke="#8a5a2b" stroke-width="1.6" opacity=".6"')
  );
}

const WOOD = { top: '#edc88f', face: '#d9a864', shade: '#a26f38', end: '#e2b577' };

function box([x0, x1], [y0, y1], [z0, z1], colors, options = {}) {
  return (
    timber((u, v) => [x0 + u, y1, z0 + v], x1 - x0, z1 - z0, colors.face, options.front) +
    timber((u, v) => [x1, y0 + u, z0 + v], y1 - y0, z1 - z0, colors.shade, options.side) +
    fill(
      [
        [x0, y0, z1],
        [x1, y0, z1],
        [x1, y1, z1],
        [x0, y1, z1],
      ],
      colors.top
    )
  );
}

function svg(body, defs = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}" width="${VIEW.w}" height="${VIEW.h}"><defs>${defs}</defs>${body}</svg>\n`;
}

/** A gradient between two points in the scene, as stops of [offset, color, opacity]. `edge` is a second point that keeps the color of the first, for a gradient that runs down a slanted face. */
function gradient(id, from, to, stops, edge) {
  const a = project(...from);
  let b = project(...to);
  if (edge) {
    const along = normalize(project(...edge).map((part, i) => part - a[i]));
    const normal = [-along[1], along[0]];
    const reach = (b[0] - a[0]) * normal[0] + (b[1] - a[1]) * normal[1];
    b = a.map((part, i) => part + normal[i] * reach);
  }
  return `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${n(a[0])}" y1="${n(a[1])}" x2="${n(b[0])}" y2="${n(b[1])}">${stops
    .map(
      ([at, color, opacity = 1]) =>
        `<stop offset="${at}" stop-color="${color}" stop-opacity="${opacity}"/>`
    )
    .join('')}</linearGradient>`;
}
/** Lets a face sink out of sight towards its foot. */
const fade = (id, d, ...points) =>
  `${gradient(
    `${id}-fade`,
    points[0],
    points[1],
    [
      [0.46, '#fff'],
      [0.98, '#fff', 0],
    ],
    points[2]
  )}<mask id="${id}" maskUnits="userSpaceOnUse" x="${VIEW.x}" y="${VIEW.y}" width="${VIEW.w}" height="${VIEW.h}"><path d="${d}" fill="url(#${id}-fade)" stroke="url(#${id}-fade)"/></mask>`;
const blur = (id, size) =>
  `<filter id="${id}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${size}"/></filter>`;
const clip = (id, d) => `<clipPath id="${id}"><path d="${d}"/></clipPath>`;

/** The front face is its own part, so the steel in the trench sits behind it. */
function ground(part) {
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

  const roller = Array.from({ length: 9 }, (_, i) =>
    line([top(x0, y0 + 0.6 + i * 1.02), top(x1, y0 + 0.6 + i * 1.02 + 0.06)])
  ).join('');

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
      `<g clip-path="url(#top)">${path(roller, 'fill="none" stroke="#8d6538" stroke-width="7" opacity=".16"')}${flecks(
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

/** Where the shadow of a point falls on the ground under the scene's light. */
const cast = ([x, y, z]) => [x - (LIGHT[0] / LIGHT[2]) * z, y - (LIGHT[1] / LIGHT[2]) * z, 0];

function formShadow() {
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

function formsBack() {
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

function formsFront() {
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

const BAR = 15;
/** A ribbed bar as stacked strokes: dark edge, body, ribs, then the light along its top. */
function bar(from, to, width = BAR, wet = 0) {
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

function cutEnd(p, r = BAR * 0.5) {
  const [x, y] = project(...p);
  return `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(r)}" ry="${n(r * 0.94)}" fill="#3a332f"/><ellipse cx="${n(x - 0.6)}" cy="${n(y - 0.8)}" rx="${n(r * 0.72)}" ry="${n(r * 0.68)}" fill="#a79c93"/>`;
}

const cross = Array.from({ length: 9 }, (_, i) => 0.7 + i * 1.36);
const along = Array.from({ length: 6 }, (_, i) => 0.55 + i * 1.36);
const LOW = 0.42;
const HIGH = 0.56;
const cage = [
  [0.4, -1.18],
  [1.3, -1.18],
  [0.4, -0.25],
  [1.3, -0.25],
];

function steelShadow() {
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

function steel() {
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

function readyMix() {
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

const SKIN = 0.13;
function finish() {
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

/** The high-visibility level laid across the finished slab. */
function level() {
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
