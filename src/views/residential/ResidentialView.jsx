import EstimateBand from '../../components/page-bands/EstimateBand';
import { useSEO } from '../../hooks/seo/useSEO';
import { breadcrumbSchema } from '../../utils/seo/StructuredDataUtility';
import HomeownerReviews from './parts/HomeownerReviews';
import JobSlab from './parts/JobSlab';
import JointDetail from './parts/JointDetail';
import Opening from './parts/Opening';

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
    <div className="bg-night text-night-body">
      <Opening />
      <JobSlab />
      <JointDetail />
      <HomeownerReviews />
      <EstimateBand
        title="Have a job at home?"
        text="Send the address, a rough size and a photo if you have one. The estimate is free."
        photo="crew-pour"
        alt="Three crew members in yellow Ironside shirts pouring a foundation beside a brick house"
      />
    </div>
  );
}
