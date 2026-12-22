import { useEffect, useRef } from 'react';

/** Scales an element up to full size as its parent scrolls into view, once. */
export function useGrowIn(from) {
  const target = useRef(null);

  useEffect(() => {
    const node = target.current;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (still || !('ViewTimeline' in window)) return undefined;
    const growth = node.animate(
      { transform: [`scale(${from})`, 'none'] },
      {
        timeline: new window.ViewTimeline({ subject: node.parentElement }),
        rangeStart: 'entry 0%',
        rangeEnd: 'entry 100%',
        fill: 'both',
      }
    );
    // Dropped once full, so the picture does not shrink again on the way back up.
    growth.onfinish = () => growth.cancel();
    return () => growth.cancel();
  }, [from]);

  return target;
}
