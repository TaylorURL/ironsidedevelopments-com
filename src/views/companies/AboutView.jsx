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
          sizes="(min-width: 1024px) 100vw, 190vw"
          priority
          className="h-[calc(132vw+var(--header-height))] w-full object-[100%_50%] sm:h-[100vw] lg:h-[63vw] lg:object-[50%_28%]"
        />
        <div
          className="absolute inset-x-0 top-0 h-44 bg-[linear-gradient(var(--night)_10%,transparent)] opacity-80"
          aria-hidden="true"
        />
        <div className="relative -mt-14 w-fit bg-night pr-5 pt-6 sm:-mt-20 sm:pr-8 lg:absolute lg:bottom-0 lg:left-0 lg:mt-0 lg:pr-9 lg:pt-10">
          <h1 className="pl-5 text-[min(12.2vw,5.5rem)] leading-[0.95] sm:pl-8 lg:pl-[max(2rem,calc((100vw-82rem)/2+2rem))] lg:text-[min(5.4vw,6rem)]">
            The crew behind <br />
            your concrete
          </h1>
        </div>
      </section>

      <section className="on-dark page pb-20 pt-16 lg:pb-32 lg:pt-28">
        <p>
          <span className="block whitespace-nowrap font-display text-[16.6vw] font-semibold leading-[0.85] text-white lg:text-[min(15.6vw,14rem)]">
            Over {YEARS_OF_EXPERIENCE} years
          </span>{' '}
          <span className="mt-6 block max-w-[38rem] text-xl leading-relaxed lg:mt-12 lg:text-2xl lg:leading-relaxed">
            of industry experience goes into every pour, whether it is a sidewalk or the foundation
            under a plant.
          </span>
        </p>
      </section>

      <section className="on-dark bg-night-raised">
        <div className="page py-20 lg:py-32">
          <div className="flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3">
            <h2 className="font-sans text-xl font-semibold">Thanked by name</h2>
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
            name="rebar-grid"
            alt="Reinforcing steel tied in a grid across a long formed slab, ready for concrete"
            className="aspect-[4/3] w-full object-[60%_50%] sm:aspect-[2/1] lg:aspect-[2.2/1]"
          />
          <h2 className="h-section absolute bottom-0 right-0 bg-night pb-1 pl-8 pr-5 pt-6 sm:pr-8 lg:pl-12 lg:pr-[max(2rem,calc((100vw-82rem)/2+2rem))] lg:pt-10">
            How we build
          </h2>
        </div>
        <dl className="page pb-20 pt-8 lg:pb-32 lg:pt-12">
          {standards.map((standard) => (
            <div
              key={standard.title}
              className="grid gap-4 border-b border-night-line py-10 last:border-0 last:pb-0 lg:grid-cols-[1fr_22rem] lg:items-end lg:gap-16 lg:py-14"
            >
              <dt className="text-balance font-display text-[3rem] font-semibold leading-[0.95] text-white sm:text-[4.5rem] lg:text-[5.75rem] lg:leading-none">
                {standard.title}
              </dt>
              <dd className="text-lg leading-relaxed">{standard.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="on-dark relative overflow-hidden bg-[linear-gradient(var(--night-sky)_70%,var(--night))]">
        <div className="page flex flex-col pb-16 lg:block lg:py-24">
          <div className="relative z-10 -mx-5 bg-night px-5 pb-10 pt-4 sm:-mx-8 sm:px-8 lg:absolute lg:mx-0 lg:max-w-[24rem] lg:bg-transparent lg:p-0">
            <h2 className="h-section">Where we work</h2>
            <p className="mt-6 text-lg leading-relaxed">
              {company.counties.length} counties around Houston and down the coast. Our office is
              near Clear Lake, at{' '}
              <a
                href={mapHref}
                className="font-semibold text-white underline decoration-brass decoration-2 underline-offset-4"
              >
                {addressLine}
              </a>
              .
            </p>
          </div>
          <CountyMap className="-mx-2.5 w-[calc(100%+1.25rem)] sm:mx-0 sm:w-full lg:ml-auto lg:w-[66%]" />
        </div>
      </section>

      <EstimateBand
        title="Put this crew on your job"
        text="Estimates are free. Call, or send the address and a few details and we will get back to you."
        photo="industrial-forms"
      />
    </div>
  );
}
