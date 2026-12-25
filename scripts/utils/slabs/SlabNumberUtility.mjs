let seed = 7;
export const random = () => {
  seed = (seed * 16807) % 2147483647;
  return seed / 2147483647;
};
export const between = (low, high) => low + random() * (high - low);
export const pick = (list) => list[Math.floor(random() * list.length)];
export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
const smooth = (t) => t * t * (3 - 2 * t);

export function normalize(v) {
  const size = Math.hypot(...v);
  return v.map((part) => part / size);
}

const lattice = Array.from({ length: 4096 }, random);
export function noise(x, y) {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const at = (i, j) => lattice[(((i * 57 + j * 131) % 4096) + 4096) % 4096];
  const u = smooth(x - xi);
  const v = smooth(y - yi);
  return lerp(lerp(at(xi, yi), at(xi + 1, yi), u), lerp(at(xi, yi + 1), at(xi + 1, yi + 1), u), v);
}
