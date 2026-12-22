import { useEffect, useRef } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { iconSize } from '../../../constants/icons/IconSizeConstants';
import { photo } from '../../../constants/photos/PhotoConstants';

const control =
  'inline-flex h-12 w-12 items-center justify-center rounded-sm border-2 border-white/60 text-white transition-colors duration-150 hover:border-white hover:bg-white hover:text-ink active:scale-[0.98]';

/** The whole photo, uncropped, over the page. `index` is null while it is closed. */
export default function PhotoViewer({ projects, index, onMove, onClose }) {
  const dialog = useRef(null);
  const next = useRef(null);
  const open = index !== null;
  const project = projects[index ?? 0];
  const picture = photo(project.photo);
  const step = (by) => onMove((index + by + projects.length) % projects.length);

  useEffect(() => {
    if (!open) return undefined;
    const node = dialog.current;
    const root = document.documentElement;
    const opener = document.activeElement;
    node.showModal();
    next.current.focus();
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = '';
      node.close();
      opener?.focus({ preventScroll: true });
    };
  }, [open]);

  const onKeyDown = (event) => {
    const by = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!by) return;
    event.preventDefault();
    step(by);
  };

  return (
    <dialog
      ref={dialog}
      aria-label="Photo viewer"
      onClose={onClose}
      onKeyDown={onKeyDown}
      className="on-dark m-0 h-dvh max-h-none w-screen max-w-none bg-night text-night-body backdrop:bg-night"
    >
      {open && (
        <div className="flex h-full flex-col">
          <div className="flex min-h-0 flex-1 items-center justify-center p-0 md:px-8 md:pt-8 [@media(max-height:500px)]:pt-0">
            <img
              key={project.photo}
              {...picture}
              sizes="100vw"
              alt={project.alt}
              className="h-auto max-h-full w-auto object-contain"
              style={{ maxWidth: `min(100%, ${picture.width}px)` }}
            />
          </div>
          <div className="flex flex-col gap-5 px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5 md:flex-row md:items-end md:justify-between md:px-8 md:py-7 [@media(max-height:500px)]:flex-row [@media(max-height:500px)]:items-center [@media(max-height:500px)]:justify-between [@media(max-height:500px)]:py-2">
            <div>
              <div aria-live="polite">
                <h2 className="text-[2rem] leading-none md:text-[2.75rem] [@media(max-height:500px)]:text-[1.5rem]">
                  {project.title}
                </h2>
                <p className="mt-2 [@media(max-height:500px)]:hidden">{project.body}</p>
              </div>
              <Link
                to={`/contact?job=${encodeURIComponent(project.job)}#estimate`}
                className="text-link mt-1 text-white"
              >
                Get an estimate for a job like this
                <ArrowRight size={iconSize.text} aria-hidden="true" />
              </Link>
            </div>
            <div className="flex shrink-0 items-center gap-3">
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous photo"
                className={control}
              >
                <ChevronLeft size={iconSize.large} aria-hidden="true" />
              </button>
              <button
                ref={next}
                type="button"
                onClick={() => step(1)}
                aria-label="Next photo"
                className={control}
              >
                <ChevronRight size={iconSize.large} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="btn btn-line-light ml-auto min-h-[3rem] md:ml-3"
              >
                <X size={iconSize.text} aria-hidden="true" />
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
