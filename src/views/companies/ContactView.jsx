import EstimateForm from '../../components/forms/EstimateForm';
import { useSEO } from '../../hooks/seo/useSEO';
import { breadcrumbSchema } from '../../utils/seo/StructuredDataUtility';
import ContactCall from './parts/ContactCall';
import ContactOffice from './parts/ContactOffice';

export const metadata = {
  title: 'Get a Free Concrete Estimate | Ironside Developments',
  description:
    'Call 713-701-9015 or send the details of your job for a free concrete estimate anywhere in Greater Houston. Office at 17625 El Camino Real, Suite 240.',
  path: '/contact',
};

const jsonLd = [breadcrumbSchema('Contact', metadata.path)];

export default function ContactView() {
  useSEO(metadata, jsonLd);

  return (
    <div className="on-dark bg-night text-night-body">
      <div className="-mt-header lg:grid lg:grid-cols-[45%_1fr]">
        <ContactCall />
        <section
          id="estimate"
          className="px-5 pb-16 pt-9 sm:px-8 sm:pt-12 lg:pb-20 lg:pl-[4.5vw] lg:pr-[4vw] lg:pt-[calc(var(--header-height)+2.4vw)]"
        >
          <h1 className="text-[11.6vw] leading-[0.95] sm:text-7xl lg:text-[5.6vw]">
            Get a free estimate
          </h1>
          <div className="mt-7 lg:mt-8">
            <EstimateForm />
          </div>
        </section>
      </div>
      <ContactOffice />
    </div>
  );
}
