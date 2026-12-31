import { photo } from '../../utils/photos/PhotoUtility';

/** `sizes` is the drawn width at each breakpoint; `priority` is for the one photo at the top of a page.
 * `phone` names a tighter cut for small screens; a browser that cannot read its file type gets `name`. */
export default function Photo({
  name,
  alt,
  sizes = '100vw',
  priority = false,
  phone,
  className = '',
}) {
  const picture = (
    <img
      {...photo(name)}
      sizes={sizes}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : undefined}
      className={`bg-night-raised object-cover ${className}`}
    />
  );
  if (!phone) return picture;
  const { srcSet } = photo(phone);
  return (
    <picture className="contents">
      <source
        media="(max-width: 639px)"
        type={`image/${srcSet.includes('.avif') ? 'avif' : 'webp'}`}
        srcSet={srcSet}
        sizes="100vw"
      />
      {picture}
    </picture>
  );
}
