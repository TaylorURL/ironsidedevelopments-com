import { useEffect, useState } from 'react';

/** True once the page has moved down by more than `distance` pixels. */
export function useScrolled(distance) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const read = () => setScrolled(window.scrollY > distance);
    read();
    window.addEventListener('scroll', read, { passive: true });
    return () => window.removeEventListener('scroll', read);
  }, [distance]);

  return scrolled;
}
