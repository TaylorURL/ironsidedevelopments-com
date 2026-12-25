import { LIGHT, TILT, TURN, UNIT } from '../../constants/slabs/SlabSceneConstants.mjs';
import { clamp, lerp } from './SlabNumberUtility.mjs';

export function project(x, y, z = 0) {
  const depth = x * Math.sin(TURN) + y * Math.cos(TURN);
  return [
    (x * Math.cos(TURN) - y * Math.sin(TURN)) * UNIT,
    (depth * Math.sin(TILT) - z * Math.cos(TILT)) * UNIT,
  ];
}

export const n = (value) => String(Math.round(value * 10) / 10).replace(/^(-?)0\./, '$1.');
export const pt = ([x, y]) => `${n(x)} ${n(y)}`;
export const line = (points) => `M${points.map((p) => pt(project(...p))).join('L')}`;
export const area = (points) => `${line(points)}Z`;
/** A small closed shape in whole relative steps, for the thousands of marks too small to need more. */
export const speck = (points) => {
  const spots = points.map((p) => project(...p).map(Math.round));
  const steps = spots.slice(1).map(([x, y], i) => `${x - spots[i][0]} ${y - spots[i][1]}`);
  return `M${spots[0].join(' ')}l${steps.join(' ')}z`.replace(/ -/g, '-');
};
export const path = (d, attributes) => `<path d="${d}" ${attributes}/>`;
export const fill = (points, color, extra = '') => path(area(points), `fill="${color}" ${extra}`);

function rgb(hex) {
  return [1, 3, 5].map((at) => parseInt(hex.slice(at, at + 2), 16));
}
export function mix(a, b, t) {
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
export function batch() {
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

/** Where the shadow of a point falls on the ground under the scene's light. */
export const cast = ([x, y, z]) => [
  x - (LIGHT[0] / LIGHT[2]) * z,
  y - (LIGHT[1] / LIGHT[2]) * z,
  0,
];
