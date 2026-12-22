import { Link } from 'react-router-dom';
import EstimateBand from '../../components/page-bands/EstimateBand';
import PageHeader from '../../components/page-bands/PageHeader';
import StandardsBand from '../../components/page-bands/StandardsBand';
import Photo from '../../components/photos/Photo';
import ReviewQuote from '../../components/reviews/ReviewQuote';
import { siteJobs } from '../../constants/services/ServiceConstants';
import { useSEO } from '../../hooks/seo/useSEO';
import { breadcrumbSchema } from '../../utils/seo/StructuredDataUtility';

export const metadata = {
  title: 'Commercial and Industrial Concrete Contractor in Houston',
  description:
    'Building slabs, plant foundations, piers, dirt work, and municipal and utility concrete across Greater Houston. Ironside is insured, bonded and registered.',
  path: '/commercial',
};

const jsonLd = [breadcrumbSchema('Commercial and Industrial Concrete', metadata.path)];

export default function CommercialView() {
  useSEO(metadata, jsonLd);

  return (
    <>
      <PageHeader
        title="Commercial, industrial and civil concrete"
        intro="Foundations, slabs, piers and site work for builders, businesses, plants and public owners along the Texas Gulf Coast."
        photo={{
          name: 'industrial-forms',
          alt: 'Wooden forms around a rebar grid inside an industrial plant, with a crew in hard hats',
        }}
      >
        <Link to="/contact#estimate" className="btn btn-ink">
          Request a Bid
        </Link>
      </PageHeader>

      <section className="band">
        <div className="page flex flex-col gap-16 lg:gap-24">
          {siteJobs.map((job, index) => (
            <article
              key={job.slug}
              id={job.slug}
              className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
            >
              <Photo
                name={job.photo}
                alt={job.alt}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className={`aspect-[3/2] w-full ${index % 2 ? 'lg:order-last' : ''}`}
              />
              <div>
                <h2 className="h-section">{job.name}</h2>
                <p className="lead mt-5 max-w-[50ch]">{job.body}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-slab">
        <div className="page py-16 lg:py-24">
          <ReviewQuote name="les" large className="max-w-[56rem]" />
        </div>
      </section>

      <StandardsBand />

      <EstimateBand
        title="Have a set of plans?"
        body="Call or email with the scope, the site and your bid date."
      />
    </>
  );
}
