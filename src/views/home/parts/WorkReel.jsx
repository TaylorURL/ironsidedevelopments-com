import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Photo from '../../../components/photos/Photo';
import { iconSize } from '../../../constants/icons/IconSizeConstants';
import { homeProjects, siteProjects } from '../../../constants/projects/ProjectConstants';

const frames = [
  { ...homeProjects[0], corner: 'lg:right-0', crop: 'object-[45%_50%]' },
  { ...siteProjects[5], corner: 'lg:left-0', crop: 'object-[50%_50%]', last: true },
];

/** Whole-screen pictures of the work; on a wide screen each one slides over the last. */
export default function WorkReel() {
  return (
    <section className="on-dark">
      <h2 className="sr-only">Some of our work</h2>
      <ul>
        {frames.map((frame) => (
          <li
            key={frame.photo}
            className="relative lg:sticky lg:top-header lg:h-[calc(100svh-var(--header-height))] lg:min-h-[36rem]"
          >
            <Photo
              name={frame.photo}
              alt={frame.alt}
              sizes="(min-width: 1024px) 100vw, 130vw"
              className={`aspect-[4/5] w-full sm:aspect-[3/2] lg:aspect-auto lg:h-full ${frame.crop}`}
            />
            <div
              className={`px-gutter pb-14 pt-6 lg:absolute lg:bottom-0 lg:max-w-[33rem] lg:bg-night lg:px-gutter lg:py-10 ${frame.corner}`}
            >
              <h3 className="font-display text-[2.5rem] font-semibold leading-none lg:text-[3.25rem]">
                {frame.title}
              </h3>
              <p className="mt-3 text-lg leading-relaxed">{frame.body}</p>
              {frame.last && (
                <Link to="/projects" className="text-link mt-4 text-white">
                  See all of our work
                  <ArrowRight size={iconSize.text} aria-hidden="true" />
                </Link>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
