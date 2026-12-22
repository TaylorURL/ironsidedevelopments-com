import { useState } from 'react';
import OpenBox from '../../components/layout/OpenBox';
import EstimateBand from '../../components/page-bands/EstimateBand';
import { company } from '../../constants/companies/CompanyConstants';
import { exhibition } from '../../constants/projects/ProjectConstants';
import { useGrowIn } from '../../hooks/projects/useGrowIn';
import { useSEO } from '../../hooks/seo/useSEO';
import { breadcrumbSchema } from '../../utils/seo/StructuredDataUtility';
import HungPhoto from './parts/HungPhoto';
import PhotoViewer from './parts/PhotoViewer';

export const metadata = {
  title: 'Our Work: Concrete Projects Around Houston and the Coast',
  description:
    'Photos of Ironside concrete work: a River Oaks driveway, house foundations, waterfront patios, plant foundations, piers and large commercial slabs.',
  path: '/projects',
};

const jsonLd = [breadcrumbSchema('Our Work', metadata.path)];

const socialLink =
  'text-white underline decoration-brass decoration-2 underline-offset-[0.14em] transition-colors duration-150 hover:decoration-white';

export default function ProjectsView() {
  useSEO(metadata, jsonLd);
  const [shown, setShown] = useState(null);
  const finale = useGrowIn(0.6);
  const hang = (index) => ({ project: exhibition[index], onOpen: () => setShown(index) });

  return (
    <>
      <div className="on-dark overflow-x-clip bg-night text-night-body">
        <section className="px-5 pt-4 md:px-[4vw] md:pt-[1.6vw]">
          <OpenBox
            drawn
            label={<h1 className="leading-[0.8]">Our work</h1>}
            labelClass="block text-[21vw] md:text-[17vw]"
            bodyClass="px-5 pb-8 pt-8 text-left md:px-[3vw] md:pb-[3vw] md:pt-[3.4vw]"
          >
            <p className="mb-7 text-center text-lg leading-relaxed text-white md:absolute md:bottom-[3vw] md:left-[3vw] md:mb-0 md:w-[22vw] md:text-left md:leading-relaxed lg:text-xl lg:leading-relaxed">
              Homes in the city, houses on the water, and plants along the coast.
            </p>
            <HungPhoto
              {...hang(0)}
              priority
              shape="aspect-[4/3]"
              className="flex flex-col items-center"
              captionClass="mt-4 w-[--phone] md:absolute md:bottom-[3vw] md:right-[3vw] md:mt-0 md:w-[22vw]"
            />
          </OpenBox>
        </section>

        <div className="flex justify-between px-5 pt-16 md:px-[4vw] md:pt-[5.5vw]">
          <HungPhoto
            {...hang(1)}
            shape="aspect-square"
            className="mt-[15.2vw] w-[--phone] md:ml-[8vw] md:mt-[8.4vw] md:w-[--wide]"
          />
          <HungPhoto
            {...hang(2)}
            shape="aspect-[5/6] object-[50%_5%]"
            className="w-[--phone] md:mr-[4vw] md:w-[--wide]"
          />
        </div>

        <div className="pt-16 md:flex md:justify-between md:px-[4vw] md:pt-[9vw]">
          <HungPhoto
            {...hang(3)}
            className="md:mt-[6vw] md:w-[--wide]"
            shape="aspect-square"
            captionClass="mt-4 px-5 md:px-0"
          />
          <HungPhoto
            {...hang(4)}
            shape="aspect-square"
            className="flex flex-col items-end pt-16 md:block md:w-[--wide] md:pt-0"
            captionClass="mt-4 w-[--phone] pr-5 md:pr-0"
          />
        </div>

        <HungPhoto
          {...hang(5)}
          shape="aspect-[5/4] object-[50%_22%]"
          className="pt-16 md:flex md:items-end md:gap-[4vw] md:pt-[9.5vw]"
          captionClass="mt-4 px-5 md:mt-0 md:px-0 md:pr-[4vw]"
        />

        <HungPhoto
          {...hang(6)}
          shape="aspect-square md:aspect-[5/4]"
          notch="left-0"
          className="flex flex-col items-end pt-16 md:flex-row-reverse md:gap-[4vw] md:pt-[8vw]"
          captionClass="mt-4 w-[--phone] pr-5 md:mt-0 md:w-auto md:flex-1 md:pl-[4vw] md:pr-0"
        />

        <HungPhoto
          {...hang(7)}
          shape="aspect-[6/5] md:aspect-[3/2] object-[50%_70%]"
          className="pt-16 md:flex md:flex-col md:items-center md:pt-[9.5vw]"
          captionClass="mt-4 px-5 md:mt-[2vw] md:flex md:w-[--wide] md:items-end md:justify-between md:gap-8 md:px-0"
        />

        <HungPhoto
          {...hang(8)}
          shape="aspect-[16/10] md:aspect-[16/9]"
          notch="left-0"
          className="flex flex-col items-end pt-16 md:flex-row-reverse md:gap-[2.5vw] md:pt-[9.5vw]"
          captionClass="mt-4 w-[--phone] pr-5 md:mt-0 md:w-auto md:flex-1 md:pl-[4vw] md:pr-0"
        />

        <HungPhoto
          {...hang(9)}
          shape="aspect-[4/3]"
          notch="left-0"
          className="relative pt-16 md:pt-[9.5vw]"
          captionClass="mt-4 px-5 md:absolute md:bottom-0 md:right-0 md:mt-0 md:w-[36vw] md:bg-night md:py-[2.5vw] md:pl-[3vw] md:pr-[4vw]"
        />

        <HungPhoto
          {...hang(10)}
          shape="aspect-[3/2] md:aspect-[2560/1162]"
          zoom={1.5}
          className="pt-16 md:px-[4vw] md:pt-[9.5vw]"
          captionClass="mt-4 px-5 md:mt-[2vw] md:flex md:items-end md:justify-between md:gap-8 md:px-0"
        />

        <HungPhoto
          {...hang(11)}
          photoRef={finale}
          shape="aspect-[4/5] md:aspect-video object-[56%_50%]"
          zoom={2.25}
          className="flex flex-col-reverse pt-16 md:pt-[9.5vw]"
          captionClass="mb-6 px-5 md:mb-[3vw] md:flex md:items-end md:justify-between md:gap-8 md:px-[4vw] lg:[&_h2]:whitespace-nowrap"
        />

        <p className="px-5 py-20 font-display text-[2.75rem] font-semibold leading-[1.05] text-white md:px-[4vw] md:py-[9vw] md:text-[6.6vw] [text-wrap:balance]">
          Newer jobs go up on{' '}
          <a href={company.social.facebook} className={socialLink}>
            Facebook
          </a>{' '}
          and{' '}
          <a href={company.social.instagram} className={socialLink}>
            Instagram
          </a>
        </p>

        <PhotoViewer
          projects={exhibition}
          index={shown}
          onMove={setShown}
          onClose={() => setShown(null)}
        />
      </div>
      <EstimateBand title="Tell us about your job" />
    </>
  );
}
