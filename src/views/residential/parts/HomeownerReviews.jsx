import ReviewQuote from '../../../components/reviews/ReviewQuote';
import { reviews } from '../../../constants/reviews/ReviewConstants';

const others = ['michelle', 'paul', 'brian', 'kelly'];

/** One homeowner at full size, with four more beside the same height of type. */
export default function HomeownerReviews() {
  const { text, author, job } = reviews.leah;
  return (
    <section className="on-dark mt-20 bg-night-raised lg:mt-32">
      <div className="grid gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1.45fr_1fr] lg:gap-[7vw] lg:px-[4vw] lg:py-32">
        <h2 className="sr-only">What homeowners say</h2>
        <figure className="flex flex-col justify-between gap-7">
          <blockquote className="font-display text-[2.6rem] font-semibold leading-[1.02] text-white sm:text-6xl lg:text-[min(5.6vw,8rem)] lg:leading-none">
            <p className="lg:pr-[3vw]">&ldquo;{text}&rdquo;</p>
          </blockquote>
          <figcaption className="text-lg">
            <span className="font-semibold text-white">{author}</span>, {job}
          </figcaption>
        </figure>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-1 lg:content-between">
          {others.map((name) => (
            <ReviewQuote key={name} name={name} light />
          ))}
        </div>
      </div>
    </section>
  );
}
