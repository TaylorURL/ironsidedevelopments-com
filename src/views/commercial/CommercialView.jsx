import EstimateBand from '../../components/page-bands/EstimateBand';
import { siteJobs } from '../../constants/services/ServiceConstants';
import { useSEO } from '../../hooks/seo/useSEO';
import { breadcrumbSchema } from '../../utils/seo/StructuredDataUtility';
import AerialOpening from './parts/AerialOpening';
import BondFacts from './parts/BondFacts';
import CivilLayer from './parts/CivilLayer';
import CommercialLayer from './parts/CommercialLayer';
import IndustrialLayer from './parts/IndustrialLayer';
import MunicipalLayer from './parts/MunicipalLayer';

export const metadata = {
  title: 'Commercial and Industrial Concrete Contractor in Houston',
  description:
    'Building slabs, plant foundations, piers, dirt work, and municipal and utility concrete across Greater Houston. Ironside is insured, bonded and registered.',
  path: '/commercial',
};

const jsonLd = [breadcrumbSchema('Commercial and Industrial Concrete', metadata.path)];

const jobs = Object.fromEntries(siteJobs.map((job) => [job.slug, job]));

export default function CommercialView() {
  useSEO(metadata, jsonLd);

  return (
    <div className="bg-night text-night-body">
      <AerialOpening />
      <BondFacts />
      <CommercialLayer job={jobs.commercial} />
      <IndustrialLayer job={jobs.industrial} />
      <CivilLayer job={jobs.civil} />
      <MunicipalLayer job={jobs.municipal} />
      <EstimateBand
        title="Have a set of plans?"
        text="Call or email with the scope, the site and your bid date."
        photo="crew-pour"
        alt="Three crew members in yellow Ironside shirts pouring a foundation beside a pump truck"
      />
    </div>
  );
}
