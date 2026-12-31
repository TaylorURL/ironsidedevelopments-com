import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Photo from '../../../components/photos/Photo';
import { iconSize } from '../../../constants/icons/IconSizeConstants';
import { services } from '../../../constants/services/ServiceConstants';

/** The six lines of work. On a wide screen, pointing at one brings its photo up beside the list. */
export default function ServiceStage() {
  const [shown, setShown] = useState(null);

  return (
    <section className="on-dark relative lg:flex lg:min-h-[min(100svh,64rem)] lg:items-center">
      <div className="page py-16 lg:py-20">
        <h2 className="h-section relative z-10 max-w-[16ch] lg:max-w-none lg:text-[min(4.5vw,4rem)]">
          From a backyard patio <br className="hidden lg:block" />
          to a plant foundation
        </h2>
        <ul
          className={`mt-10 sm:grid sm:grid-cols-2 sm:gap-x-8 lg:mt-9 lg:block lg:w-[45%] ${shown ? 'stage-live' : ''}`}
        >
          {services.map((service) => {
            const on = service.slug === (shown ?? services[0].slug);
            const show = () => setShown(service.slug);
            return (
              <li key={service.slug} className={on ? 'is-on' : ''}>
                <Link
                  to={service.to}
                  onMouseEnter={show}
                  onFocus={show}
                  className="-mx-5 block pb-8 sm:mx-0 lg:py-2.5"
                >
                  <div
                    className="stage-photo"
                    style={{ '--phone-crop': service.phoneCrop, '--crop': service.crop }}
                  >
                    <Photo
                      name={service.photo}
                      alt=""
                      // Phones take a smaller cut than they draw: these load beside the first photo of the page.
                      sizes="(min-width: 1024px) 80vw, (min-width: 640px) 50vw, 66vw"
                      className="h-full w-full"
                    />
                  </div>
                  <div className="relative -mt-7 block px-5 sm:px-0 lg:mt-0">
                    <h3
                      className={`flex items-center gap-4 font-display text-[2rem] font-semibold leading-[1.05] transition-opacity duration-300 lg:text-[2.125rem] ${
                        on ? '' : 'lg:opacity-75'
                      }`}
                    >
                      {service.name}
                      <ArrowRight
                        size={iconSize.large}
                        aria-hidden="true"
                        className={`shrink-0 text-brass transition-[opacity,transform] duration-300 ${
                          on ? '' : 'lg:-translate-x-3 lg:opacity-0'
                        }`}
                      />
                    </h3>
                    <span className="mt-1 block">{service.summary}</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
