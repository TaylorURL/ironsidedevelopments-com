import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Photo from '../../../components/photos/Photo';
import { iconSize } from '../../../constants/icons/IconSizeConstants';

/** What goes in the joints: the turf at full height, black stone beside it. */
export default function JointDetail() {
  return (
    <section id="specialty" className="on-dark bg-night lg:grid lg:grid-cols-[56fr_44fr]">
      <figure className="relative">
        <Photo
          name="turf-joints"
          alt="Lines of green turf crossing between pale concrete panels, seen from above"
          sizes="(min-width: 1024px) 70vw, 130vw"
          className="aspect-square w-full object-[42%_50%] sm:aspect-[3/2] lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
        />
        <figcaption className="relative -mt-12 w-fit bg-night pl-gutter pr-7 pt-5 lg:absolute lg:bottom-0 lg:left-0 lg:mt-0 lg:pb-8 lg:pr-10 lg:pt-7">
          <span className="block font-display text-[2rem] font-semibold leading-none text-white lg:text-[2.5rem]">
            Turf in the joints
          </span>
          <span className="mt-2 block">A driveway we poured in River Oaks</span>
        </figcaption>
      </figure>
      <div className="px-gutter pb-16 pt-12 lg:py-24 lg:pl-[5vw]">
        <h2 className="text-[3.5rem] leading-[0.95] sm:text-[5.5rem] lg:text-[min(6.2vw,6.75rem)]">
          Architectural and specialty concrete
        </h2>
        <p className="mt-6 max-w-[40ch] text-lg leading-relaxed">
          Paneled driveways and patios, with turf or stone set between the sections.
        </p>
        <Link to="/projects" className="text-link group mt-3 text-white">
          See more of our work
          <ArrowRight
            size={iconSize.text}
            aria-hidden="true"
            className="transition-transform duration-150 group-hover:translate-x-1"
          />
        </Link>
        <figure className="mt-12 lg:mt-20">
          <Photo
            name="stone-joints"
            alt="Black stone laid between concrete patio panels"
            sizes="(min-width: 1024px) 35vw, 100vw"
            className="aspect-[2/1] w-full max-w-[40rem]"
          />
          <figcaption className="mt-5">
            <span className="block font-display text-[2rem] font-semibold leading-none text-white lg:text-[2.5rem]">
              Black stone in the joints
            </span>
            <span className="mt-2 block">A patio in Bayou Vista</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
