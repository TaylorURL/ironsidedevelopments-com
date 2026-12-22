import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Photo from '../../../components/photos/Photo';
import { iconSize } from '../../../constants/icons/IconSizeConstants';
import { homeJobs } from '../../../constants/services/ServiceConstants';

// `option` is the matching choice in the estimate form's job list, word for word.
const panels = {
  driveways: {
    option: 'Driveway',
    ask: 'Get a driveway estimate',
    place: 'md:col-span-2 lg:col-span-7',
    layout: 'lg:min-h-[27rem]',
    title: 'text-[19.8vw] sm:text-[8rem] lg:text-[min(11.3vw,15rem)]',
  },
  patios: {
    option: 'Patio',
    ask: 'Get a patio estimate',
    place: 'lg:col-span-5 lg:row-span-2',
    layout: 'flex-col',
    title: 'text-[4.25rem] lg:text-[min(9.4vw,9rem)]',
    photo: {
      name: 'bayou-vista-patio',
      alt: 'A concrete patio with black stone borders beside a canal and a red railed deck',
      sizes: '(min-width: 1024px) 416px, (min-width: 768px) 50vw, 100vw',
      className:
        'aspect-[4/3] w-full object-[50%_70%] lg:aspect-[6/5] lg:w-[26rem] lg:max-w-full lg:self-end',
    },
  },
  foundations: {
    option: 'Foundation or house pad',
    ask: 'Get a foundation estimate',
    place: 'lg:col-span-7',
    layout: 'flex-col lg:min-h-[27rem] lg:flex-row-reverse',
    title: 'text-[3.25rem] lg:text-[min(4vw,5rem)]',
    photo: {
      name: 'house-footing',
      alt: 'The outline of a house foundation in new concrete, seen from above',
      sizes: '(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw',
      className: 'aspect-[4/3] w-full lg:aspect-auto lg:w-[42%] lg:max-w-[600px]',
    },
  },
  garages: {
    option: 'Garage or shop slab',
    ask: 'Get a slab estimate',
    place: 'md:col-span-2 lg:col-span-8',
    layout: 'flex-col md:flex-row lg:min-h-[28rem]',
    title: 'text-[3.25rem] lg:text-[min(4.9vw,4.4rem)]',
    photo: {
      name: 'slab-trowel',
      alt: 'A crew member riding a power trowel across a fresh gray slab',
      sizes: '(min-width: 768px) 50vw, 100vw',
      className: 'aspect-square w-full object-[50%_40%] md:aspect-auto md:w-[47%]',
    },
  },
  sidewalks: {
    option: 'Sidewalk',
    ask: 'Get a sidewalk estimate',
    place: 'lg:col-span-4',
    title: 'text-[3.25rem] lg:text-[min(4.9vw,4.4rem)]',
  },
  repairs: {
    option: 'Repair or replacement',
    ask: 'Get a repair estimate',
    place: 'lg:col-span-12',
    words: 'lg:flex-row lg:items-end',
    title: 'text-[3.25rem] lg:text-[min(7.4vw,9rem)]',
  },
};

function JobPanel({ job }) {
  const { option, ask, place, layout = '', words = '', title, photo } = panels[job.slug];
  return (
    <li
      id={job.slug}
      className={`group concrete relative flex text-ink-body transition-colors duration-300 hover:[background-color:var(--paper)] ${place} ${layout}`}
    >
      {photo && <Photo {...photo} className={`shrink-0 ${photo.className}`} />}
      <div
        className={`flex flex-1 flex-col justify-between gap-8 p-5 pb-6 pt-7 sm:p-8 lg:px-[min(4vw,5rem)] lg:pb-10 lg:pt-9 ${words}`}
      >
        <h3 className={`font-display font-semibold leading-[0.9] ${title}`}>{job.name}</h3>
        <div>
          <p className="max-w-[40ch] text-lg leading-relaxed">{job.body}</p>
          <Link
            to={`/contact?job=${encodeURIComponent(option)}#estimate`}
            className="mt-4 inline-flex min-h-control items-center gap-3 font-semibold text-ink underline decoration-ink-line decoration-2 underline-offset-[6px] after:absolute after:inset-0 group-hover:decoration-ink"
          >
            {ask}
            <ArrowRight
              size={iconSize.text}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1.5"
            />
          </Link>
        </div>
      </div>
    </li>
  );
}

/** The six jobs as one poured slab: concrete panels with the turf of the River Oaks driveway in every joint. */
export default function JobSlab() {
  return (
    <section className="bg-night">
      <h2 className="sr-only">What we pour for homeowners</h2>
      <ul className="grid gap-3 bg-[url('/photos/turf-tile.webp')] bg-[length:110px_130px] py-3 md:grid-cols-2 lg:grid-cols-12 lg:gap-4 min-[1480px]:grid-cols-[repeat(7,minmax(0,1fr))_repeat(5,6.75rem)] lg:py-4">
        {homeJobs.map((job) => (
          <JobPanel key={job.slug} job={job} />
        ))}
      </ul>
    </section>
  );
}
