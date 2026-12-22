import Photo from '../../../components/photos/Photo';
import JobEstimateLink from './JobEstimateLink';

/** The low layer: one line of type, then the pad at the shape it was photographed. */
export default function CivilLayer({ job }) {
  return (
    <section id={job.slug} className="on-dark pt-16 lg:pt-28">
      <h2 className="px-5 text-[3.5rem] leading-[0.95] sm:px-8 sm:text-7xl lg:px-[4vw] lg:whitespace-nowrap lg:text-[7.1vw]">
        {job.name}
      </h2>
      <Photo
        name={job.photo}
        alt={job.alt}
        className="mt-8 aspect-[2560/1162] w-full lg:mt-[3vw]"
      />
      <div className="px-5 pb-16 pt-7 sm:px-8 lg:flex lg:items-baseline lg:justify-between lg:gap-16 lg:px-[4vw] lg:pb-28 lg:pt-10">
        <p className="max-w-[58ch] text-lg leading-relaxed">{job.body}</p>
        <JobEstimateLink job="Dirt work or civil" className="mt-3 shrink-0 lg:mt-0">
          Get a dirt work estimate
        </JobEstimateLink>
      </div>
    </section>
  );
}
