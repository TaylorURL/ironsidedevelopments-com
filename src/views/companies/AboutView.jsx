import CountyMap from '../../components/maps/CountyMap';
import EstimateBand from '../../components/page-bands/EstimateBand';
import Photo from '../../components/photos/Photo';
import {
  addressLine,
  company,
  mapHref,
  standards,
  YEARS_OF_EXPERIENCE,
} from '../../constants/companies/CompanyConstants';
import { useSEO } from '../../hooks/seo/useSEO';
import { breadcrumbSchema } from '../../utils/seo/StructuredDataUtility';
import AboutVoice from './parts/AboutVoice';

export const metadata = {
  title: 'About Ironside Developments, Houston Concrete Contractor',
  description: `Ironside Developments is a Gulf Coast concrete and construction company with over ${YEARS_OF_EXPERIENCE} years of industry experience, working in ${company.counties.length} counties around Houston.`,
  path: '/about',
};

const jsonLd = [breadcrumbSchema('About', metadata.path)];

export default function AboutView() {
  useSEO(metadata, jsonLd);

  return (
    <div className="bg-night text-night-body">
      <section className="on-dark relative -mt-header">
        <Photo
          name="crew-backs"
          alt="Three crew members in yellow Ironside shirts at the edge of a foundation, with steel laid and a pump hose overhead"
          sizes="(min-width: 1024px) 100vw, 130vw"
          phone="crew-backs-phone"
          priority
          className="h-[calc(132vw+var(--header-height))] w-full object-[100%_50%] sm:h-[100vw] lg:h-[min(64.4vw,calc(100svh-1rem))] lg:min-h-[34rem] lg:object-[50%_34%] lg:[@media(max-height:799px)]:object-[50%_21%]"
        />
        <div className="relative -mt-14 w-fit bg-night pr-gutter pt-6 sm:-mt-20 lg:absolute lg:bottom-0 lg:left-0 lg:mt-0 lg:pb-12 lg:pr-9 lg:pt-10">
          <h1 className="pl-gutter text-[min(12.2vw,5.5rem)] leading-[0.95] lg:text-[min(5.4vw,6rem)]">
            The crew behind <br />
            your concrete
          </h1>
        </div>
      </section>

      <section className="on-dark page pb-16 pt-16 lg:pb-24 lg:pt-24">
        <p>
          <span className="block whitespace-nowrap font-display text-[15.6vw] font-semibold leading-[0.85] text-white lg:text-[min(15.6vw,14rem)]">
            Over {YEARS_OF_EXPERIENCE} years
          </span>{' '}
          <span className="mt-6 block max-w-[38rem] text-xl leading-relaxed lg:mt-12 lg:text-2xl lg:leading-relaxed">
            of industry experience goes into every pour, whether it is a sidewalk or the foundation
            under a plant.
          </span>
        </p>
      </section>

      <section className="on-dark bg-night-raised">
        <div className="page py-20 lg:py-28">
          <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3">
            <h2 className="font-sans text-xl font-semibold">What customers say</h2>
            <p>
              <span className="font-semibold text-white">{company.rating.value} on Google</span>,
              from {company.rating.count} reviews
            </p>
          </div>
          <AboutVoice
            name="leah"
            className="mt-8 lg:mt-12"
            textClass="text-[2.5rem] leading-[1.04] sm:text-[3.75rem] lg:text-[5.5rem] lg:leading-[1] text-balance"
          />
          <div className="mt-16 grid gap-14 md:grid-cols-2 lg:mt-24 lg:gap-24">
            <AboutVoice name="kelly" textClass="text-[1.75rem] leading-[1.15] lg:text-[2.25rem]" />
            <AboutVoice name="margo" textClass="text-[1.75rem] leading-[1.15] lg:text-[2.25rem]" />
          </div>
        </div>
      </section>

      <section className="on-dark">
        <div className="relative">
          <Photo
            name="industrial-forms"
            alt="Workers in hard hats behind timber forms and tied steel at an industrial plant"
            className="aspect-[4/3] w-full object-[50%_62%] sm:aspect-[2/1] lg:aspect-[2.2/1]"
          />
          <h2 className="h-section absolute bottom-0 left-0 bg-night pb-5 pl-gutter pr-8 pt-6 lg:pb-9 lg:pr-12 lg:pt-10">
            How we build
          </h2>
        </div>
        <dl className="slab-joints text-ink-body md:grid-cols-2">
          {standards.map((standard) => (
            <div
              key={standard.title}
              className="concrete slab-panel flex flex-col justify-between gap-6 px-gutter py-10 lg:min-h-[21rem] lg:gap-10 lg:py-14"
            >
              <dt className="max-w-[16ch] text-balance font-display text-[2.75rem] font-semibold leading-none text-ink sm:text-[3.25rem] lg:text-[min(5vw,5.25rem)]">
                {standard.title.replaceAll('-', '\u2011')}
              </dt>
              <dd className="max-w-[44ch] text-lg leading-relaxed">{standard.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="on-dark relative overflow-hidden bg-[linear-gradient(var(--night-sky)_70%,var(--night))]">
        <div className="page flex flex-col pb-16 lg:block lg:py-24">
          <div className="relative z-10 -mx-5 bg-night px-gutter pb-10 pt-14 sm:-mx-8 lg:absolute lg:mx-0 lg:max-w-[24rem] lg:bg-transparent lg:p-0">
            <h2 className="h-section">Where we work</h2>
            <p className="mt-6 text-lg leading-relaxed">
              {company.counties.length} counties around Houston and down the coast. Our office is
              near Clear Lake, at{' '}
              <a href={mapHref} className="inline-link">
                {addressLine}
              </a>
              .
            </p>
          </div>
          <CountyMap className="-mx-2.5 w-[calc(100%+1.25rem)] sm:mx-0 sm:w-full lg:ml-auto lg:w-[66%]" />
        </div>
      </section>

      <EstimateBand
        title="What are you building?"
        photo="tank-terminal"
        alt="White domed storage tanks at a coastal terminal, seen from the air"
      />
    </div>
  );
}
