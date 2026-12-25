import { VIEW } from '../../constants/slabs/SlabSceneConstants.mjs';
import { normalize } from './SlabNumberUtility.mjs';
import { n, project } from './SlabShapeUtility.mjs';

export function svg(body, defs = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}" width="${VIEW.w}" height="${VIEW.h}"><defs>${defs}</defs>${body}</svg>\n`;
}

/** A gradient between two points in the scene, as stops of [offset, color, opacity]. `edge` is a second point that keeps the color of the first, for a gradient that runs down a slanted face. */
export function gradient(id, from, to, stops, edge) {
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
export const fade = (id, d, ...points) =>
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
export const blur = (id, size) =>
  `<filter id="${id}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${size}"/></filter>`;
export const clip = (id, d) => `<clipPath id="${id}"><path d="${d}"/></clipPath>`;
