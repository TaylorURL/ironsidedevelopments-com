import { Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import Photo from '../../../components/photos/Photo';
import { company, phoneHref } from '../../../constants/companies/CompanyConstants';
import { iconSize } from '../../../constants/icons/IconSizeConstants';

/** The title runs the width of the page, and the site opens up below it from the air. */
export default function AerialOpening() {
  return (
    <section className="on-dark relative isolate">
      <div className="px-5 pt-6 sm:px-8 lg:px-[4vw] lg:pt-[1.2vw]">
        <h1 className="text-[17.4vw] leading-[0.94] sm:text-[13vw] lg:text-[9.8vw] lg:leading-[0.96]">
          Commercial, industrial <br className="hidden lg:block" />
          and civil concrete
        </h1>
        <div className="mt-5 lg:mt-[2vw] lg:flex lg:items-end lg:justify-between lg:gap-16">
          <p className="max-w-[56ch] text-lg leading-snug text-white">
            Foundations, slabs, piers and site work for builders, businesses, plants and public
            owners along the Texas Gulf Coast.
          </p>
          <div className="hidden shrink-0 gap-3 lg:flex">
            <Link to="/contact#estimate" className="btn btn-vis">
              Get a Free Estimate
            </Link>
            <a href={phoneHref} className="btn btn-line-light tabular-nums">
              <Phone size={iconSize.text} aria-hidden="true" />
              {company.phone}
            </a>
          </div>
        </div>
      </div>
      <Photo
        name="terminal-aerial"
        alt="A waterfront tank site from the air, with domed storage tanks and open steel tank rings"
        sizes="(min-width: 1024px) 100vw, 190vw"
        priority
        className="relative -z-10 -mt-6 aspect-[4/5] w-full bg-transparent object-[54%_0] [mask-image:linear-gradient(transparent,#000_16%,#000_84%,transparent)] sm:aspect-[3/2] lg:-mt-[3vw] lg:aspect-video"
      />
    </section>
  );
}
