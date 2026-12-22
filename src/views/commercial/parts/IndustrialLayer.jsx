import Photo from '../../../components/photos/Photo';
import JobEstimateLink from './JobEstimateLink';

/** The tall layer: the pier line at its full height, with the plant foundation set into its edge. */
export default function IndustrialLayer({ job }) {
  return (
    <section id={job.slug} className="on-dark bg-night-raised lg:grid lg:grid-cols-[60fr_40fr]">
      <div className="relative z-10 flex flex-col lg:justify-between lg:py-20 lg:pl-[min(6.7vw,max(2rem,calc((100vw-82rem)/2+2rem)))]">
        <div className="px-5 pb-12 pt-16 sm:px-8 lg:p-0 lg:pr-16">
          <h2 className="text-[3.5rem] leading-[0.95] sm:text-7xl lg:text-[8.2vw]">{job.name}</h2>
          <p className="mt-5 max-w-[46ch] text-lg leading-relaxed lg:mt-7">{job.body}</p>
          <JobEstimateLink job="Commercial or industrial" className="mt-3">
            Get an industrial estimate
          </JobEstimateLink>
        </div>
        <Photo
          name="industrial-forms"
          alt="Wooden forms around a rebar grid inside an industrial plant, with a crew in hard hats"
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="aspect-[4/3] w-full object-[50%_70%] lg:-mr-[5vw] lg:mt-12 lg:aspect-[3/2] lg:w-[calc(100%+5vw)] lg:max-w-none lg:border-y-[0.8vw] lg:border-r-[0.8vw] lg:border-night-raised"
        />
      </div>
      <Photo
        name={job.photo}
        alt={job.alt}
        sizes="(min-width: 1024px) 40vw, 100vw"
        className="mt-2.5 aspect-[9/16] w-full sm:aspect-[3/4] lg:mt-0 lg:aspect-auto lg:h-full lg:min-h-[82.3vw]"
      />
    </section>
  );
}
