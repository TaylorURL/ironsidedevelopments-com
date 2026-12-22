import { ArrowRight, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import FAQList from '../../components/faqs/FAQList';
import EstimateBand from '../../components/page-bands/EstimateBand';
import StandardsBand from '../../components/page-bands/StandardsBand';
import Photo from '../../components/photos/Photo';
import ProjectGrid from '../../components/photos/ProjectGrid';
import ReviewQuote from '../../components/reviews/ReviewQuote';
import ServiceList from '../../components/services/ServiceList';
import { company, phoneHref } from '../../constants/companies/CompanyConstants';
import { homeFAQs } from '../../constants/faqs/FAQConstants';
import { iconSize } from '../../constants/icons/IconSizeConstants';
import { homeProjects, siteProjects } from '../../constants/projects/ProjectConstants';
import { useSEO } from '../../hooks/seo/useSEO';
import { businessSchema, faqSchema } from '../../utils/seo/StructuredDataUtility';

export const metadata = {
  title: 'Concrete Contractor in Houston, TX | Ironside Developments',
  description:
    'Driveways, patios, foundations, commercial slabs and industrial concrete across Greater Houston. Insured and bonded, with free estimates. Call 713-701-9015.',
  path: '/',
};

const jsonLd = [businessSchema, faqSchema(homeFAQs)];

const featured = [{ ...homeProjects[0], wide: true }, siteProjects[1], homeProjects[1]];

export default function HomeView() {
  useSEO(metadata, jsonLd);

  return (
    <>
      <section className="on-dark bg-night">
        <div className="lg:grid lg:min-h-[min(44rem,calc(100svh-8rem))] lg:grid-cols-[1fr_1.05fr]">
          <div className="flex flex-col justify-center px-5 pb-12 pt-12 sm:px-8 lg:py-16 lg:pl-[max(2rem,calc((100vw-82rem)/2+2rem))] lg:pr-14">
            <h1 className="h-page max-w-[13ch]">Concrete done right across Greater Houston</h1>
            <p className="lead mt-6 max-w-[44ch] text-night-body">
              Driveways, patios and foundations for homeowners. Slabs, piers and site work for
              builders, businesses and industrial plants.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/contact#estimate" className="btn btn-vis">
                Get a Free Estimate
              </Link>
              <a href={phoneHref} className="btn btn-line-light tabular-nums">
                <Phone size={iconSize.text} aria-hidden="true" />
                {company.phone}
              </a>
            </div>
            <p className="mt-8 text-night-body">
              <span className="font-semibold text-white">{company.rating.value} on Google</span>{' '}
              from {company.rating.count} reviews
            </p>
          </div>
          <Photo
            name="dusk-pour"
            alt="Two concrete pump trucks reaching over a wide wet slab at sunset"
            sizes="(min-width: 1024px) 51vw, 100vw"
            priority
            className="aspect-[4/3] w-full lg:aspect-auto lg:h-full"
          />
        </div>
      </section>

      <section className="band">
        <div className="page">
          <h2 className="h-section max-w-[20ch]">From a backyard patio to a plant foundation</h2>
          <div className="mt-10">
            <ServiceList />
          </div>
        </div>
      </section>

      <section className="bg-slab">
        <div className="page grid gap-10 py-16 lg:grid-cols-[2fr_1fr] lg:gap-20 lg:py-24">
          <ReviewQuote name="dennis" large />
          <ReviewQuote name="beth" className="border-t-2 border-brass pt-6 lg:self-end" />
        </div>
      </section>

      <section className="band">
        <div className="page">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <h2 className="h-section">Some of our work</h2>
            <Link to="/projects" className="text-link text-ink">
              See all of our work
              <ArrowRight size={iconSize.text} aria-hidden="true" />
            </Link>
          </div>
          <ProjectGrid projects={featured} />
        </div>
      </section>

      <div className="bg-slab-soft">
        <StandardsBand />
      </div>

      <section className="band">
        <div className="page grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <h2 className="h-section">Before you call</h2>
          <FAQList faqs={homeFAQs} />
        </div>
      </section>

      <EstimateBand />
    </>
  );
}
