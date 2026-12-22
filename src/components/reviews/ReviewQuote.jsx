import { reviews } from '../../constants/reviews/ReviewConstants';

/** One customer's words. `large` is for a quote that stands alone in its section; `light` is for dark grounds. */
export default function ReviewQuote({ name, large = false, light = false, className = '' }) {
  const review = reviews[name];
  const tone = light ? 'text-white' : 'text-ink';
  return (
    <figure className={className}>
      <blockquote
        className={
          large
            ? `font-display text-[1.875rem] font-semibold leading-[1.15] sm:text-[2.75rem] ${tone}`
            : `text-lg leading-relaxed ${tone}`
        }
      >
        <p>&ldquo;{review.text}&rdquo;</p>
      </blockquote>
      <figcaption className={`mt-4 ${light ? 'text-night-body' : 'text-ink-muted'}`}>
        <span className={`font-semibold ${tone}`}>{review.author}</span>, {review.job}
      </figcaption>
    </figure>
  );
}
