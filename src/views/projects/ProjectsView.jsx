import EstimateBand from '../../components/page-bands/EstimateBand';
import PageHeader from '../../components/page-bands/PageHeader';
import ProjectGrid from '../../components/photos/ProjectGrid';
import { company } from '../../constants/companies/CompanyConstants';
import { homeProjects, siteProjects } from '../../constants/projects/ProjectConstants';
import { useSEO } from '../../hooks/seo/useSEO';
import { breadcrumbSchema } from '../../utils/seo/StructuredDataUtility';

export const metadata = {
  title: 'Our Work: Concrete Projects Around Houston and the Coast',
  description:
    'Photos of Ironside concrete work: a River Oaks driveway, house foundations, waterfront patios, plant foundations, piers and large commercial slabs.',
  path: '/projects',
};

const jsonLd = [breadcrumbSchema('Our Work', metadata.path)];

export default function ProjectsView() {
  useSEO(metadata, jsonLd);

  return (
    <>
      <PageHeader
        title="Our work"
        intro="Homes in the city, houses on the water, and plants along the coast."
      />
      <section className="band">
        <div className="page">
          <h2 className="h-section mb-10">At home</h2>
          <ProjectGrid projects={homeProjects} />
        </div>
      </section>
      <section className="band bg-slab-soft">
        <div className="page">
          <h2 className="h-section mb-10">On the job site</h2>
          <ProjectGrid projects={siteProjects} />
          <p className="mt-12 text-lg">
            Newer jobs go up on{' '}
            <a href={company.social.facebook} className="text-link text-ink">
              Facebook
            </a>{' '}
            and{' '}
            <a href={company.social.instagram} className="text-link text-ink">
              Instagram
            </a>
            .
          </p>
        </div>
      </section>
      <EstimateBand />
    </>
  );
}
