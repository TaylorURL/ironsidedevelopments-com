import { between, lerp, pick, random } from './SlabNumberUtility.mjs';
import { area, batch, speck } from './SlabShapeUtility.mjs';

/** Broken stones scattered over a flat face, none touching, biggest first. */
export function stones(plane, box, count, sizes, colors, inside = () => true) {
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
export function flecks(plane, box, count, size, colors, inside = () => true) {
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
