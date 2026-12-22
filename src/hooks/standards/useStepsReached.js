import { useEffect, useRef, useState } from 'react';

/** Counts the children of a list whose top has risen past `line`, a share of the screen up from its foot. */
export function useStepsReached(line) {
  const list = useRef(null);
  const [reached, setReached] = useState(null);

  useEffect(() => {
    const steps = [...list.current.children];
    const past = new Set();
    const watch = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => past[entry.isIntersecting ? 'add' : 'delete'](entry.target));
        setReached(past.size);
      },
      // The top margin keeps a step counted after it leaves the screen, even on a fast flick.
      { rootMargin: `100000px 0px -${line * 100}% 0px` }
    );
    steps.forEach((step) => watch.observe(step));
    return () => watch.disconnect();
  }, [line]);

  return [list, reached];
}
