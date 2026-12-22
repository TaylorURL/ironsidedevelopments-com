import Photo from '../../../components/photos/Photo';
import ReviewQuote from '../../../components/reviews/ReviewQuote';
import JobEstimateLink from './JobEstimateLink';

/** Two columns broken at different heights: photo over review, words over photo. */
export default function CommercialLayer({ job }) {
  return (
    <section id={job.slug} className="on-dark grid lg:grid-cols-[58fr_42fr]">
      <div className="contents lg:flex lg:flex-col">
        <Photo
          name="trowel-rider"
          alt={job.alt}
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="aspect-square w-full object-[50%_62%] sm:aspect-[4/3] lg:aspect-[6/5]"
        />
        <ReviewQuote
          name="les"
          large
          light
          className="order-last px-5 pb-20 pt-10 sm:px-8 lg:order-none lg:my-auto lg:py-16 lg:pl-[min(6.7vw,max(2rem,calc((100vw-82rem)/2+2rem)))] lg:pr-16 lg:[&_blockquote]:text-[min(3.6vw,4rem)]"
        />
      </div>
      <div className="contents lg:flex lg:flex-col">
        <div className="px-5 pb-14 pt-7 sm:px-8 lg:px-16 lg:pb-16 lg:pt-0">
          <h2 className="text-[3.5rem] leading-[0.95] sm:text-7xl lg:text-[6vw]">{job.name}</h2>
          <p className="mt-5 max-w-[44ch] text-lg leading-relaxed">{job.body}</p>
          <JobEstimateLink job="Commercial or industrial" className="mt-3">
            Get a commercial estimate
          </JobEstimateLink>
        </div>
        <Photo
          name="tear-out"
          alt="A skid steer breaking up concrete in front of a warehouse loading dock"
          sizes="(min-width: 1024px) 42vw, 100vw"
          className="aspect-[4/3] w-full object-[0_30%] lg:aspect-auto lg:min-h-[44vw] lg:flex-1"
        />
      </div>
    </section>
  );
}
