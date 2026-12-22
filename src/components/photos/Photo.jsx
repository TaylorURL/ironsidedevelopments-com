import { photo } from '../../constants/photos/PhotoConstants';

/** `sizes` is the drawn width at each breakpoint; `priority` is for the one photo at the top of a page. */
export default function Photo({ name, alt, sizes = '100vw', priority = false, className = '' }) {
  return (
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
}
