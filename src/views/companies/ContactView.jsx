import EstimateForm from '../../components/forms/EstimateForm';
import PageHeader from '../../components/page-bands/PageHeader';
import { company, mapHref, phoneHref } from '../../constants/companies/CompanyConstants';
import { useSEO } from '../../hooks/seo/useSEO';
import { breadcrumbSchema } from '../../utils/seo/StructuredDataUtility';

export const metadata = {
  title: 'Get a Free Concrete Estimate | Ironside Developments',
  description:
    'Call 713-701-9015 or send the details of your job for a free concrete estimate anywhere in Greater Houston. Office at 17625 El Camino Real, Suite 240.',
  path: '/contact',
};

const jsonLd = [breadcrumbSchema('Contact', metadata.path)];

const { street, city, state, zip } = company.address;

export default function ContactView() {
  useSEO(metadata, jsonLd);

  return (
    <>
      <PageHeader title="Get a free estimate" intro="The fastest way is to call.">
        <a
          href={phoneHref}
          className="font-display text-[2.5rem] leading-none text-ink underline decoration-brass decoration-[3px] underline-offset-8 sm:text-6xl"
        >
          {company.phone}
        </a>
      </PageHeader>
      <section className="band">
        <div className="page grid gap-14 lg:grid-cols-[1.6fr_1fr] lg:gap-24">
          <div id="estimate">
            <h2 className="h-section mb-8">Send us the job</h2>
            <EstimateForm />
          </div>
          <div className="flex flex-col gap-8 lg:pt-2">
            <div>
              <h2 className="font-sans text-xl font-bold">Email</h2>
              <a href={`mailto:${company.email}`} className="text-link break-all text-ink">
                {company.email}
              </a>
            </div>
            <div>
              <h2 className="font-sans text-xl font-bold">Office</h2>
              <address className="mt-2 text-lg not-italic leading-relaxed">
                {street}
                <br />
                {city}, {state} {zip}
              </address>
              <a href={mapHref} className="text-link text-ink">
                Get directions
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
