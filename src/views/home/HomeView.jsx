import FAQList from '../../components/faqs/FAQList';
import OpenBox from '../../components/layout/OpenBox';
import EstimateAsks from '../../components/page-bands/EstimateAsks';
import EstimateBand from '../../components/page-bands/EstimateBand';
import Photo from '../../components/photos/Photo';
import WorkReel from '../../components/photos/WorkReel';
import ReviewQuote from '../../components/reviews/ReviewQuote';
import ServiceStage from '../../components/services/ServiceStage';
import SlabStory from '../../components/standards/SlabStory';
import { company, phoneHref } from '../../constants/companies/CompanyConstants';
import { homeFAQs } from '../../constants/faqs/FAQConstants';
import { siteProjects } from '../../constants/projects/ProjectConstants';
import { useSEO } from '../../hooks/seo/useSEO';
import { businessSchema, faqSchema } from '../../utils/seo/StructuredDataUtility';

export const metadata = {
  title: 'Concrete Contractor in Houston, TX | Ironside Developments',
  description:
    'Driveways, patios, foundations, commercial slabs and industrial concrete across Greater Houston. Insured and bonded, with free estimates. Call 713-701-9015.',
  path: '/',
};

const jsonLd = [businessSchema, faqSchema(homeFAQs)];

const coast = siteProjects.at(-1);

export default function HomeView() {
  useSEO(metadata, jsonLd);

  return (
    <div className="bg-night text-night-body">
      <section className="hero on-dark">
        <Photo
          name="power-trowel"
          alt="A crew member riding a power trowel across a fresh slab, with a pump truck's boom arched overhead"
          sizes="(min-width: 1024px) 56vw, 100vw"
          phone="power-trowel-phone"
          priority
          className="aspect-[6/5] w-full object-[50%_70%] sm:aspect-[8/5] lg:col-start-2 lg:row-start-1 lg:aspect-auto lg:h-full lg:object-[50%_60%]"
        />
        <div className="flex flex-col justify-center px-gutter pb-14 pt-6 lg:col-start-1 lg:row-start-1 lg:py-6 lg:pr-[2vw] xl:pr-[3.5vw]">
          <h1>
            <OpenBox
              as="span"
              drawn
              label="Concrete"
              labelClass="block text-[19vw] leading-[0.95] sm:text-[16vw] lg:text-[min(7.4vw,12svh)]"
              bodyClass="px-1 pb-5 text-[11.8vw] leading-[0.95] sm:pb-8 sm:text-[11.5vw] lg:pb-[1.6vw] lg:text-[min(5vw,8.2svh)]"
            >
              done right across <br />
              Greater Houston
            </OpenBox>
          </h1>
          <p className="mt-5 max-w-[46ch] text-lg leading-snug text-white lg:mt-[3svh] lg:text-xl lg:leading-snug">
            Driveways, patios and foundations for homeowners. Slabs, piers and site work for
            builders, businesses and industrial plants.
          </p>
          <EstimateAsks className="mt-[3.2svh] hidden lg:flex" />
          <p className="mt-5 lg:mt-[3svh]">
            <strong className="font-semibold text-white">{company.rating.value} on Google</strong>,
            from {company.rating.count} reviews
          </p>
        </div>
      </section>

      <ServiceStage />

      <WorkReel />

      <section className="on-dark">
        <div className="page py-20 lg:py-28">
          <OpenBox
            label={company.rating.value}
            labelClass="block px-2 font-display text-[8rem] font-semibold leading-[0.8] text-white lg:text-[15rem]"
            bodyClass="px-5 pb-10 pt-6 sm:px-10 lg:px-24 lg:pb-16 lg:pt-10"
          >
            <span className="block text-xl font-semibold text-white">
              on Google, from {company.rating.count} reviews
            </span>
            <ReviewQuote
              name="dennis"
              large
              light
              className="mx-auto mt-8 max-w-[56rem] lg:mt-10"
            />
          </OpenBox>
          <div className="mt-12 grid gap-10 md:grid-cols-2 lg:mt-16 lg:gap-24 lg:px-24">
            <ReviewQuote name="beth" light />
            <ReviewQuote name="les" light />
          </div>
        </div>
      </section>

      <SlabStory />

      <section className="on-dark">
        <h2 className="page pt-20 text-center font-sans text-xl font-semibold lg:pt-28">
          Our office is near Clear Lake, and we work in these counties
        </h2>
        <p className="county-roll">
          {company.counties.slice(0, -1).join(', ')} and {company.counties.at(-1)}
        </p>
        <Photo
          name={coast.photo}
          alt={coast.alt}
          sizes="(min-width: 640px) 100vw, 135vw"
          className="coast-photo"
        />
      </section>

      <section className="concrete text-ink-body">
        <div className="page grid gap-10 py-16 lg:grid-cols-[1fr_1.5fr] lg:gap-20 lg:py-24">
          <div className="flex flex-col justify-between gap-6">
            <h2 className="h-section">Before you call</h2>
            <p className="text-lg leading-relaxed">
              Ask us anything about your job
              <a
                href={phoneHref}
                className="mt-1 block w-fit font-display text-[2.75rem] font-semibold leading-tight text-ink underline decoration-ink-line decoration-2 underline-offset-8 transition-colors duration-150 hover:decoration-current lg:text-[3.25rem]"
              >
                {company.phone}
              </a>
            </p>
          </div>
          <FAQList faqs={homeFAQs} />
        </div>
      </section>

      <EstimateBand />
    </div>
  );
}
