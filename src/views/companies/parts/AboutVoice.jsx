import { reviews } from '../../../constants/reviews/ReviewConstants';

const crewNames = /(Cameron|Josh|R\.O\.)/;

/** A review set large, with the crew members it thanks picked out in white. */
export default function AboutVoice({ name, textClass, className = '' }) {
  const review = reviews[name];
  return (
    <figure className={className}>
      <blockquote className={`font-display font-semibold ${textClass}`}>
        <p>
          &ldquo;
          {review.text.split(crewNames).map((part, index) =>
            crewNames.test(part) ? (
              <b key={index} className="font-semibold text-white">
                {part}
              </b>
            ) : (
              part
            )
          )}
          &rdquo;
        </p>
      </blockquote>
      <figcaption className="mt-5">
        <span className="font-semibold text-white">{review.author}</span>, {review.job}
      </figcaption>
    </figure>
  );
}
