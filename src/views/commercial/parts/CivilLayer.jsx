import Photo from '../../../components/photos/Photo';
import JobEstimateLink from './JobEstimateLink';

/** The low layer: one line of type, then the pad at the shape it was photographed. */
export default function CivilLayer({ job }) {
  return (
    <section id={job.slug} className="concrete pt-16 text-ink-body lg:pt-24">
      <h2 className="px-gutter text-[3.5rem] leading-[0.95] sm:text-7xl lg:whitespace-nowrap lg:text-[7.1vw]">
        {job.name}
      </h2>
      <Photo
        name={job.photo}
        alt={job.alt}
        className="mt-8 aspect-[2560/1162] w-full lg:mt-[3vw]"
      />
      <div className="px-gutter pb-16 pt-7 lg:flex lg:items-baseline lg:justify-between lg:gap-16 lg:pb-20 lg:pt-10">
        <p className="max-w-[58ch] text-lg leading-relaxed">{job.body}</p>
        <JobEstimateLink job="Dirt work or civil" light className="mt-3 shrink-0 lg:mt-0">
          Get a dirt work estimate
        </JobEstimateLink>
      </div>
    </section>
  );
}
