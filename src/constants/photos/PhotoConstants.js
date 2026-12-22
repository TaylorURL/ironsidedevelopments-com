// Width and height are the original's, so an img reserves the right box whatever cut loads.
// A new photo needs cutting to webp at these widths plus a line here. `type` marks one cut to avif.
const photos = {
  'crew-forms': { widths: [480, 800], width: 1175, height: 1490 },
  'crew-shirt': { widths: [480, 800, 1200], width: 1410, height: 1760 },
  'crew-pour': { widths: [480, 800, 1200, 1600], width: 2560, height: 2560 },
  'river-oaks-driveway': { widths: [480, 800, 1200, 1600, 2000], width: 2560, height: 1919 },
  'bayou-vista-patio': { widths: [480, 640], width: 640, height: 480 },
  'rebar-grid': { widths: [480, 800, 1200, 1600, 2000], width: 2560, height: 1162 },
  'dusk-pour': { widths: [480, 800, 1200, 1440, 2160], width: 1440, height: 1440 },
  'form-edge': { widths: [480, 800, 1110], width: 1110, height: 922 },
  'tear-out': { widths: [480, 800, 1200, 1600], width: 2060, height: 2380 },
  'turf-joints': { widths: [480, 800, 1200], width: 1360, height: 1080 },
  'tank-terminal': { widths: [480, 800, 1200, 1600], width: 2560, height: 1440 },
  'house-footing': { widths: [480, 640], width: 640, height: 640 },
  'industrial-forms': { widths: [480, 800, 1200, 1396], width: 1396, height: 1396 },
  'drilled-piers': { widths: [480, 800, 933], width: 933, height: 1920 },
  'power-trowel': { widths: [480, 800, 1200, 1600, 2000], width: 2560, height: 2560 },
  'slab-trowel': { widths: [480, 800, 924], width: 924, height: 970 },
  'turf-crossing': { widths: [480, 620], width: 620, height: 552 },
  'stone-joints': { widths: [360, 490], width: 490, height: 190 },
  'trowel-rider': { widths: [480, 800, 1200], width: 1550, height: 2000 },
  'tank-rings': { widths: [480, 800, 1200, 1600, 2000], width: 2560, height: 1440 },
  'crew-backs': { widths: [480, 800, 1200, 1600, 2000], width: 2560, height: 2000 },
  'dusk-slab': { widths: [480, 800, 940], width: 940, height: 1200 },
  'dusk-pour-phone': { widths: [600, 750], width: 1728, height: 2160, type: 'avif' },
  'river-oaks-phone': { widths: [600, 900], width: 1270, height: 1499, type: 'avif' },
  'tank-rings-phone': { widths: [600, 900], width: 900, height: 1125, type: 'avif' },
  'crew-backs-phone': { widths: [600, 900], width: 1094, height: 1562 },
  'dusk-slab-phone': { widths: [600, 900], width: 940, height: 680 },
};

/** The attributes an `img` needs for a named photo. */
export function photo(name) {
  const entry = photos[name];
  if (!entry) throw new Error(`No photo named ${name}`);
  const { widths, width, height, type = 'webp' } = entry;
  return {
    src: `/photos/${name}-${widths[1]}.${type}`,
    srcSet: widths.map((w) => `/photos/${name}-${w}.${type} ${w}w`).join(', '),
    width,
    height,
  };
}
