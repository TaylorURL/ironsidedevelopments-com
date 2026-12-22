import { Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import FAQList from '../../components/faqs/FAQList';
import OpenBox from '../../components/layout/OpenBox';
import Photo from '../../components/photos/Photo';
import WorkReel from '../../components/photos/WorkReel';
import ReviewQuote from '../../components/reviews/ReviewQuote';
import ServiceStage from '../../components/services/ServiceStage';
import { company, phoneHref, standards } from '../../constants/companies/CompanyConstants';
import { homeFAQs } from '../../constants/faqs/FAQConstants';
import { iconSize } from '../../constants/icons/IconSizeConstants';
import { homeProjects } from '../../constants/projects/ProjectConstants';
import { useSEO } from '../../hooks/seo/useSEO';
import { businessSchema, faqSchema } from '../../utils/seo/StructuredDataUtility';

export const metadata = {
  title: 'Concrete Contractor in Houston, TX | Ironside Developments',
  description:
    'Driveways, patios, foundations, commercial slabs and industrial concrete across Greater Houston. Insured and bonded, with free estimates. Call 713-701-9015.',
  path: '/',
};

const jsonLd = [businessSchema, faqSchema(homeFAQs)];

const footing = homeProjects[2];
const patio = homeProjects[3];

function Asks({ className = '' }) {
  return (
    <div className={`gap-3 ${className}`}>
      <Link to="/contact#estimate" className="btn btn-vis">
        Get a Free Estimate
      </Link>
      <a href={phoneHref} className="btn btn-line-light tabular-nums">
        <Phone size={iconSize.text} aria-hidden="true" />
        {company.phone}
      </a>
    </div>
  );
}

function StandardPair({ pair }) {
  return (
    <dl className="flex flex-col justify-between gap-10">
      {pair.map((standard) => (
        <div key={standard.title}>
          <dt className="font-display text-[2rem] font-semibold leading-[1.05] text-white lg:text-[2.25rem]">
            {standard.title}
          </dt>
          <dd className="mt-3 text-lg leading-relaxed">{standard.body}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function HomeView() {
  useSEO(metadata, jsonLd);

  return (
    <div className="bg-night text-night-body">
      <section className="hero on-dark">
        <Photo
          name="dusk-pour"
          alt="Two concrete pump trucks reaching over a wide wet slab at sunset"
          sizes="(min-width: 1024px) 100vw, 125vw"
          priority
          className="hero-photo"
        />
        <div className="hero-words px-5 pt-4 sm:px-8 lg:p-0">
          <h1>
            <OpenBox
              as="span"
              drawn
              label="Concrete"
              labelClass="block text-[21.5vw] leading-[0.95] sm:text-[18vw] lg:text-[9.4vw]"
              bodyClass="px-1 pb-5 text-[11.8vw] leading-[0.95] sm:pb-8 sm:text-[12vw] lg:pb-[1.8vw] lg:text-[7.4vw] lg:leading-[0.92]"
            >
              done right across <br />
              Greater Houston
            </OpenBox>
          </h1>
          <p className="mx-auto mt-5 max-w-[44ch] text-center text-lg leading-snug text-white lg:mt-[1.6vw] lg:max-w-[62ch]">
            Driveways, patios and foundations for homeowners. Slabs, piers and site work for
            builders, businesses and industrial plants.
          </p>
          <Asks className="mt-[1.6vw] hidden justify-center lg:flex" />
        </div>
      </section>

      <ServiceStage />

      <WorkReel />

      <section className="on-dark">
        <div className="page py-20 lg:py-32">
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

      <section className="on-dark bg-night-raised">
        <div className="page py-20 lg:py-28">
          <h2 className="h-section lg:text-center">On every job</h2>
          <div className="mt-10 grid gap-12 md:grid-cols-2 lg:mt-16 lg:grid-cols-[1fr_30rem_1fr] lg:gap-14">
            <StandardPair pair={standards.slice(0, 2)} />
            <Photo
              name={footing.photo}
              alt={footing.alt}
              sizes="(min-width: 1024px) 480px, 100vw"
              className="order-first aspect-square w-full md:row-span-2 md:aspect-auto md:h-full lg:order-none lg:row-span-1"
            />
            <StandardPair pair={standards.slice(2)} />
          </div>
        </div>
      </section>

      <section className="on-dark">
        <div className="page py-20 lg:py-32">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1fr_30rem] lg:gap-20">
            <div>
              <h2 className="font-sans text-xl font-semibold">
                Our office is near Clear Lake, and we work in these counties
              </h2>
              <p className="mt-6 font-display text-[2.75rem] font-semibold leading-[1.02] text-white lg:text-[4.75rem]">
                {company.counties.slice(0, -1).join(', ')} and {company.counties.at(-1)}
              </p>
            </div>
            <figure className="md:self-end">
              <Photo
                name={patio.photo}
                alt={patio.alt}
                sizes="(min-width: 1024px) 480px, 100vw"
                className="aspect-[4/3] w-full"
              />
              <figcaption className="mt-4">
                <span className="font-semibold text-white">{patio.title}.</span> {patio.body}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="on-dark">
        <div className="page grid gap-8 pb-20 lg:grid-cols-[1fr_1.6fr] lg:gap-20 lg:pb-32">
          <div className="flex flex-col justify-between gap-6">
            <h2 className="h-section">Before you call</h2>
            <p className="max-w-[30ch] text-lg leading-relaxed">
              For anything else about your job, ask us at{' '}
              <a
                href={phoneHref}
                className="font-semibold tabular-nums text-white underline underline-offset-4"
              >
                {company.phone}
              </a>
              .
            </p>
          </div>
          <FAQList faqs={homeFAQs} />
        </div>
      </section>

      <section className="on-dark relative overflow-hidden lg:flex lg:min-h-[52rem] lg:items-center">
        <Photo
          name="crew-shirt"
          alt="The back of a crew member's yellow shirt, printed with the Ironside logo and 713-701-9015"
          sizes="(min-width: 1024px) 52vw, 100vw"
          className="close-photo"
        />
        <div className="page relative py-14 lg:py-24">
          <div className="lg:w-[46%]">
            <h2>
              <OpenBox
                as="span"
                label="Tell us"
                labelClass="block text-[5rem] leading-[0.95] lg:text-[8rem]"
                bodyClass="px-3 pb-6 text-[2.9rem] leading-[0.95] lg:pb-9 lg:text-[5.5rem]"
              >
                what you want poured
              </OpenBox>
            </h2>
            <p className="mt-7 text-center text-lg leading-relaxed">
              Estimates are free. Call, or send the address and a few details and we will get back
              to you.
            </p>
            <Asks className="mt-7 flex flex-col justify-center sm:flex-row" />
          </div>
        </div>
      </section>
    </div>
  );
}
