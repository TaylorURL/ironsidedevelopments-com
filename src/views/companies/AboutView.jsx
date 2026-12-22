import EstimateBand from '../../components/page-bands/EstimateBand';
import PageHeader from '../../components/page-bands/PageHeader';
import StandardsBand from '../../components/page-bands/StandardsBand';
import ReviewQuote from '../../components/reviews/ReviewQuote';
import { company } from '../../constants/companies/CompanyConstants';
import { useSEO } from '../../hooks/seo/useSEO';
import { breadcrumbSchema } from '../../utils/seo/StructuredDataUtility';

export const metadata = {
  title: 'About Ironside Developments, Houston Concrete Contractor',
  description:
    'Ironside Developments is a Gulf Coast concrete and construction company with over 35 years of industry experience, working in 11 counties around Houston.',
  path: '/about',
};

const jsonLd = [breadcrumbSchema('About', metadata.path)];

export default function AboutView() {
  useSEO(metadata, jsonLd);

  return (
    <>
      <PageHeader
        title="Gulf Coast concrete and construction"
        intro="Ironside brings over 35 years of industry experience to every pour, whether it is a sidewalk or the foundation under a plant."
        photo={{
          name: 'crew-pour',
          alt: 'Three crew members in yellow Ironside shirts pouring a foundation beside a pump truck',
        }}
      />
      <StandardsBand />
      <section className="bg-slab">
        <div className="page grid gap-12 py-16 md:grid-cols-2 lg:gap-20 lg:py-24">
          <ReviewQuote name="leah" />
          <ReviewQuote name="margo" />
        </div>
      </section>
      <section className="band">
        <div className="page grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div>
            <h2 className="h-section">Where we work</h2>
            <p className="mt-4 max-w-[40ch] text-lg leading-relaxed">
              Our office is on El Camino Real near Clear Lake. We cover {company.counties.length}{' '}
              counties around Houston and down the coast.
            </p>
          </div>
          <ul className="grid grid-cols-2 gap-x-8 border-t border-line text-lg sm:grid-cols-3">
            {company.counties.map((county) => (
              <li key={county} className="border-b border-line py-4 font-semibold text-ink">
                {county}
              </li>
            ))}
          </ul>
        </div>
      </section>
      <EstimateBand />
    </>
  );
}
