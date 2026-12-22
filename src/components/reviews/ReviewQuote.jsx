import { reviews } from '../../constants/reviews/ReviewConstants';

/** One customer's words. `large` is for a quote that stands alone in its section. */
export default function ReviewQuote({ name, large = false, className = '' }) {
  const review = reviews[name];
  return (
    <figure className={className}>
      <blockquote
        className={
          large
            ? 'font-display text-[1.625rem] leading-[1.3] text-ink sm:text-[2.125rem]'
            : 'text-lg leading-relaxed text-ink'
        }
      >
        <p>&ldquo;{review.text}&rdquo;</p>
      </blockquote>
      <figcaption className="mt-4 text-ink-muted">
        <span className="font-semibold text-ink">{review.author}</span>, {review.job}
      </figcaption>
    </figure>
  );
}
