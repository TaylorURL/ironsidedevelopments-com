import { photos } from '../../constants/photos/PhotoConstants';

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
