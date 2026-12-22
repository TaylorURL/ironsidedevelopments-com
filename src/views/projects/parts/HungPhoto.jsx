import { Expand } from 'lucide-react';
import Photo from '../../../components/photos/Photo';
import { iconSize } from '../../../constants/icons/IconSizeConstants';

/** One photo at its place in the exhibition. The title is sized from the photo's width, so both grow.
 * `zoom` is how much wider than its box a phone crop draws the photo. */
export default function HungPhoto({
  project,
  onOpen,
  className = '',
  shape,
  zoom = 1,
  notch = 'right-0',
  captionClass = 'mt-4',
  priority = false,
  photoRef,
}) {
  return (
    <figure
      className={className}
      style={{ '--wide': `${project.wide}vw`, '--phone': `${project.phone}vw` }}
    >
      <div className="w-[--phone] shrink-0 md:w-[--wide]">
        <button
          ref={photoRef}
          type="button"
          onClick={onOpen}
          aria-haspopup="dialog"
          className="group relative block w-full origin-top overflow-hidden"
        >
          <Photo
            name={project.photo}
            alt={project.alt}
            sizes={`(min-width: 768px) ${project.wide}vw, ${project.phone * zoom}vw`}
            priority={priority}
            className={`w-full transition-transform duration-700 ease-out group-hover:scale-[1.025] ${shape}`}
          />
          <span
            className={`absolute bottom-0 flex h-9 w-9 md:h-11 md:w-11 items-center justify-center bg-night text-white transition-colors duration-150 group-hover:bg-white group-hover:text-ink ${notch}`}
          >
            <Expand size={iconSize.text} aria-hidden="true" />
            <span className="sr-only">Open larger</span>
          </span>
        </button>
      </div>
      <figcaption className={captionClass}>
        <h2 className="text-[max(1.375rem,calc(var(--phone)*0.125))] leading-none md:text-[max(1.5rem,calc(var(--wide)*0.078))]">
          {project.title}
        </h2>
        <p className="mt-2 max-w-[34ch] leading-relaxed md:mt-3 lg:text-xl lg:leading-relaxed">
          {project.body}
        </p>
      </figcaption>
    </figure>
  );
}
