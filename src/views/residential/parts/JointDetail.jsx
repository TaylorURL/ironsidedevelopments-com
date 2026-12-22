import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Photo from '../../../components/photos/Photo';
import { iconSize } from '../../../constants/icons/IconSizeConstants';

function Detail({ title, place, className = '', ...photo }) {
  return (
    <figure>
      <Photo {...photo} className={`w-full ${className}`} />
      <figcaption className="mt-5">
        <span className="block font-display text-[2rem] font-semibold leading-none text-white lg:text-[2.5rem]">
          {title}
        </span>
        <span className="mt-2 block">{place}</span>
      </figcaption>
    </figure>
  );
}

/** What goes in the joints: turf up close, black stone beside it. */
export default function JointDetail() {
  return (
    <section id="specialty" className="on-dark bg-night">
      <div className="px-5 pt-20 sm:px-8 lg:px-[4vw] lg:pt-32">
        <h2 className="text-[3.5rem] leading-[0.95] sm:text-[5.5rem] lg:whitespace-nowrap lg:text-[6.25vw]">
          Architectural and specialty concrete
        </h2>
        <div className="mt-10 grid gap-14 md:grid-cols-[1.2fr_1fr] md:gap-8 lg:mt-16 lg:grid-cols-[min(43vw,45rem)_min(34vw,35rem)] lg:justify-between lg:gap-0">
          <Detail
            title="Turf in the joints"
            place="A driveway we poured in River Oaks"
            name="turf-crossing"
            alt="Green turf crossing between pale concrete panels, seen from above"
            sizes="(min-width: 1024px) 43vw, (min-width: 768px) 50vw, 100vw"
            className="aspect-[8/7]"
          />
          <div className="flex flex-col justify-between gap-14 md:gap-8">
            <div className="order-last md:order-none">
              <p className="font-display text-[2rem] font-semibold leading-[1.1] text-white lg:text-[2.75rem]">
                Concrete that is meant to be looked at
              </p>
              <Link to="/projects" className="text-link mt-4 text-white">
                See more of our work
                <ArrowRight size={iconSize.text} aria-hidden="true" />
              </Link>
            </div>
            <Detail
              title="Black stone in the joints"
              place="A patio in Bayou Vista"
              name="stone-joints"
              alt="Black stone laid between concrete patio panels"
              sizes="(min-width: 1024px) 34vw, (min-width: 768px) 45vw, 100vw"
              className="aspect-[2/1]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
