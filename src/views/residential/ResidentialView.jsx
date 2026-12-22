import { Link } from 'react-router-dom';
import EstimateBand from '../../components/page-bands/EstimateBand';
import PageHeader from '../../components/page-bands/PageHeader';
import Photo from '../../components/photos/Photo';
import ReviewQuote from '../../components/reviews/ReviewQuote';
import { homeJobs } from '../../constants/services/ServiceConstants';
import { useSEO } from '../../hooks/seo/useSEO';
import { breadcrumbSchema } from '../../utils/seo/StructuredDataUtility';

export const metadata = {
  title: 'Residential Concrete in Houston: Driveways, Patios, Slabs',
  description:
    'Driveways, patios, sidewalks, house foundations, garage slabs and concrete repair across Greater Houston from Ironside Developments. Estimates are free.',
  path: '/residential',
};

const jsonLd = [breadcrumbSchema('Residential Concrete', metadata.path)];

export default function ResidentialView() {
  useSEO(metadata, jsonLd);

  return (
    <>
      <PageHeader
        title="Concrete for your home"
        intro="Driveways, patios, foundations and repairs, with one of our senior people on the job from the first form to the last."
        photo={{
          name: 'river-oaks-driveway',
          alt: 'A driveway of large concrete squares divided by lines of green turf, seen from above',
        }}
      >
        <Link to="/contact#estimate" className="btn btn-ink">
          Get a Free Estimate
        </Link>
      </PageHeader>

      <section className="band">
        <div className="page">
          <h2 className="sr-only">What we pour for homeowners</h2>
          <ul>
            {homeJobs.map((job) => (
              <li
                key={job.slug}
                id={job.slug}
                className="grid gap-x-16 gap-y-5 border-t border-line py-10 first:border-t-0 first:pt-0 lg:grid-cols-2"
              >
                <div>
                  <h3 className="font-display text-[1.75rem] leading-tight sm:text-[2rem]">
                    {job.name}
                  </h3>
                  <p className="mt-3 max-w-[46ch] text-lg leading-relaxed">{job.body}</p>
                </div>
                <ReviewQuote name={job.review} className="border-l-2 border-brass pl-6" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="specialty" className="bg-slab">
        <div className="page grid items-center gap-10 py-16 lg:grid-cols-[35rem_1fr] lg:gap-16 lg:py-24">
          <Photo
            name="bayou-vista-patio"
            alt="A concrete patio with black stone borders beside a canal and a red railed deck"
            sizes="(min-width: 1024px) 560px, 100vw"
            className="aspect-[4/3] w-full"
          />
          <div>
            <h2 className="h-section">Architectural and specialty concrete</h2>
            <p className="lead mt-5">
              Concrete that is meant to be looked at. This patio in Bayou Vista has black stone set
              between the panels. A driveway we poured in River Oaks has artificial turf in every
              joint.
            </p>
            <Link to="/projects" className="text-link mt-6 text-ink">
              See more of our work
            </Link>
          </div>
        </div>
      </section>

      <EstimateBand
        title="Planning a pour at home?"
        body="Send the address, a rough size and a photo if you have one. The estimate is free."
      />
    </>
  );
}
