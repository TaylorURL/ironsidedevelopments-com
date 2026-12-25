import { between, clamp, lerp, noise, pick } from './SlabNumberUtility.mjs';
import { batch, fill, line, mix, path } from './SlabShapeUtility.mjs';

/** A sawn face: base color, long grain that bends round the knots, and a soft edge. */
export function timber(plane, length, height, base, { lines = 11, knots = 2, from = 0 } = {}) {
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
export function endGrain(plane, width, height, base) {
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

export function box([x0, x1], [y0, y1], [z0, z1], colors, options = {}) {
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
