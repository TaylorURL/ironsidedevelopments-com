import { Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import Photo from '../../../components/photos/Photo';
import { company, phoneHref } from '../../../constants/companies/CompanyConstants';
import { iconSize } from '../../../constants/icons/IconSizeConstants';

/** The River Oaks driveway edge to edge, with the title over the shaded house beside it. */
export default function Opening() {
  return (
    <section className="on-dark relative isolate -mt-header overflow-hidden bg-night pt-header lg:flex lg:h-[58vw] lg:items-center">
      {/* On a wide screen the photo starts right of the edge, so the whole driveway clears the title. */}
      <Photo
        name="river-oaks-driveway"
        alt="A driveway of large concrete squares divided by lines of green turf, seen from above"
        sizes="(min-width: 1024px) 100vw, 150vw"
        priority
        className="-mt-header h-[118vw] w-full bg-transparent object-[54%_50%] [mask-image:linear-gradient(#000_72%,transparent)] sm:h-[84vw] lg:absolute lg:inset-y-0 lg:left-[15vw] lg:-z-10 lg:mt-0 lg:h-full lg:object-[0_46%] lg:[mask-composite:intersect] lg:[mask-image:linear-gradient(to_right,transparent,rgba(0,0,0,0.2)_16%,rgba(0,0,0,0.24)_27%,#000_46%),linear-gradient(rgba(0,0,0,0.25),#000_24%)]"
      />
      <div className="relative -mt-[17vw] px-5 pb-12 sm:-mt-[10vw] sm:px-8 lg:mt-0 lg:px-[4vw] lg:pb-0">
        <h1 className="text-[19.5vw] leading-[0.88] sm:text-[15vw] lg:text-[10.6vw]">
          Concrete <br />
          for your <br className="sm:hidden lg:inline" />
          home
        </h1>
        <p className="mt-6 max-w-[36ch] text-lg leading-relaxed text-white lg:mt-[2vw]">
          Driveways, patios, foundations and repairs, with one of our senior people on the job from
          the first form to the last.
        </p>
        <div className="mt-7 hidden gap-3 lg:mt-[2vw] lg:flex">
          <Link to="/contact#estimate" className="btn btn-vis">
            Get a Free Estimate
          </Link>
          <a href={phoneHref} className="btn btn-line-light tabular-nums">
            <Phone size={iconSize.text} aria-hidden="true" />
            {company.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
