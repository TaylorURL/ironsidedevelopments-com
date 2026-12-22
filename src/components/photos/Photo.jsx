import { photo } from '../../constants/photos/PhotoConstants';

/** `sizes` is the drawn width at each breakpoint; `priority` is for the one photo at the top of a page.
 * `phone` names a tighter cut for small screens, so they never download what they crop away. */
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
  return (
    <picture className="contents">
      <source media="(max-width: 639px)" srcSet={photo(phone).srcSet} sizes="100vw" />
      {picture}
    </picture>
  );
}
