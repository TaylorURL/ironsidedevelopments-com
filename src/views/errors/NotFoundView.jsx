import { Link } from 'react-router-dom';
import Photo from '../../components/photos/Photo';
import { company, phoneHref } from '../../constants/companies/CompanyConstants';
import { useSEO } from '../../hooks/seo/useSEO';

export const metadata = {
  title: 'Page Not Found | Ironside Developments',
  description: 'There is no page at this address. Start from the home page or call 713-701-9015.',
  robots: 'noindex',
};

export default function NotFoundView() {
  useSEO(metadata);

  return (
    <section className="on-dark relative isolate overflow-hidden bg-night px-5 pb-[98vw] pt-10 text-night-body sm:px-8 sm:pb-[70vw] lg:min-h-[max(48rem,calc(100svh-var(--header-height)))] lg:px-[4vw] lg:pb-0 lg:pt-[2vw]">
      <Photo
        name="tear-out"
        alt="A skid steer with a breaker behind a field of broken concrete"
        sizes="100vw"
        priority
        className="absolute inset-x-0 bottom-0 -z-10 h-[96vw] w-full bg-transparent [mask-image:linear-gradient(transparent,#000_30%)] sm:h-[82vw] lg:h-[74%] lg:object-[0_12%]"
      />
      <h1 className="text-[17.5vw] leading-[0.9] lg:whitespace-nowrap lg:text-[10.4vw]">
        There is no page here
      </h1>
      <div className="mt-6 flex flex-col gap-5 lg:mt-[1.5vw] lg:flex-row lg:items-center lg:justify-between">
        <p className="max-w-[44ch] text-lg leading-relaxed">
          The link may be old or mistyped. If you were looking for us, call{' '}
          <a
            href={phoneHref}
            className="whitespace-nowrap font-semibold tabular-nums text-white underline underline-offset-4"
          >
            {company.phone}
          </a>
          .
        </p>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          <Link to="/" className="btn bg-white text-ink hover:bg-slab">
            Go to the Home Page
          </Link>
          <Link to="/projects" className="btn btn-line-light">
            See Our Work
          </Link>
        </div>
      </div>
    </section>
  );
}
