import Photo from '../../../components/photos/Photo';
import JobEstimateLink from './JobEstimateLink';

/** The pour after dark, cut to the crew and the conduit, with the words on a tag over the wet slab. */
export default function MunicipalLayer({ job }) {
  return (
    <section id={job.slug} className="on-dark relative">
      <Photo
        name={job.photo}
        alt="A crew in hard hats standing in a wet slab between bundles of conduit, lit by work lights"
        sizes="100vw"
        className="aspect-video w-full object-[0_50%] sm:aspect-[2/1] sm:object-[0_58%] lg:aspect-[2.2/1] lg:object-[0_62%]"
      />
      <div className="px-5 pb-16 pt-7 sm:px-8 lg:absolute lg:bottom-0 lg:right-0 lg:w-[44vw] lg:bg-night lg:py-12 lg:pl-14 lg:pr-[4vw]">
        <h2 className="text-[3.5rem] leading-[1.08] sm:text-7xl sm:leading-[1.08] lg:text-[5.4vw]">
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
