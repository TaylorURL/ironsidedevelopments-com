import Photo from '../../../components/photos/Photo';
import JobEstimateLink from './JobEstimateLink';

/** The pour after dark, cut to the crew and the conduit, with the words beside it. */
export default function MunicipalLayer({ job }) {
  return (
    <section id={job.slug} className="on-dark lg:grid lg:grid-cols-[62fr_38fr]">
      <Photo
        name={job.photo}
        alt={job.alt}
        sizes="(min-width: 1024px) 70vw, 100vw"
        className="aspect-video w-full object-[0_50%] sm:aspect-[2/1] sm:object-[0_58%] lg:aspect-auto lg:h-[44vw] lg:object-[20%_62%]"
      />
      <div className="px-gutter pb-16 pt-7 lg:self-end lg:py-14 lg:pl-[3.5vw]">
        <h2 className="text-[3.5rem] leading-[1.08] sm:text-7xl sm:leading-[1.08] lg:text-[4.6vw]">
          {job.name}
        </h2>
        <p className="mt-5 text-lg leading-relaxed">{job.body}</p>
        <JobEstimateLink job="Municipal or utility" className="mt-3">
          Get a municipal estimate
        </JobEstimateLink>
      </div>
    </section>
  );
}
