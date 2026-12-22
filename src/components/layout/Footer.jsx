import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { company, mapHref, phoneHref } from '../../constants/companies/CompanyConstants';
import { iconSize } from '../../constants/icons/IconSizeConstants';
import { navLinks } from '../../constants/routes/RouteConstants';
import { services } from '../../constants/services/ServiceConstants';

const { street, city, state, zip } = company.address;
const [road, suite] = street.split(', ');

const pages = [...navLinks.slice(2), { to: '/privacy', label: 'Privacy' }];

const profiles = [
  { href: company.social.facebook, label: 'Facebook' },
  { href: company.social.instagram, label: 'Instagram' },
];

const link =
  'inline-flex min-h-control items-center gap-1.5 text-lg leading-tight text-ink underline decoration-transparent decoration-2 underline-offset-[5px] transition-colors duration-150 hover:decoration-ink lg:min-h-[2.375rem]';

const panel = 'concrete slab-panel px-gutter py-9 lg:py-10';

function Heading({ children }) {
  return <h2 className="font-sans text-base font-bold">{children}</h2>;
}

/** A finished slab, cut into panels, with the company's name pressed into it the way a contractor signs one. */
export default function Footer({ children }) {
  return (
    <footer className="slab-joints text-ink-body">
      <div className="slab-joints grid grid-cols-2 lg:grid-cols-[1.35fr_1.2fr_0.75fr]">
        <address className={`col-span-2 flex flex-col not-italic md:col-span-1 ${panel}`}>
          <Heading>Call or write</Heading>
          <a
            href={phoneHref}
            className="mt-3 w-fit whitespace-nowrap font-display text-[14.5vw] font-semibold leading-none text-ink underline decoration-transparent decoration-[3px] underline-offset-[0.12em] transition-colors duration-150 hover:decoration-ink sm:text-[5rem] md:text-[7.2vw] lg:text-[min(5.6vw,6.5rem)]"
          >
            {company.phone}
          </a>
          <a href={`mailto:${company.email}`} className={`${link} mt-3 w-fit`}>
            {company.email}
          </a>
          <a
            href={mapHref}
            className="group mt-6 w-fit text-lg leading-snug text-ink md:mt-auto md:pt-10"
          >
            {road}, {suite}
            <br />
            {city}, {state} {zip}
            <span className="mt-1 flex min-h-control items-center gap-1.5 font-semibold underline decoration-ink-line decoration-2 underline-offset-[5px] group-hover:decoration-ink">
              Get directions
              <ArrowUpRight size={iconSize.text} aria-hidden="true" />
            </span>
          </a>
        </address>

        <nav aria-label="Services" className={`col-span-2 md:col-span-1 ${panel}`}>
          <Heading>Services</Heading>
          <ul className="mt-3">
            {services.map((service) => (
              <li key={service.slug}>
                <Link
                  to={service.to}
                  className="inline-flex min-h-control items-center py-1.5 font-display text-[1.625rem] font-semibold leading-[1.05] text-ink underline decoration-transparent decoration-2 underline-offset-[5px] transition-colors duration-150 hover:decoration-ink lg:text-[min(2vw,2rem)]"
                >
                  {service.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="slab-joints col-span-2 grid grid-cols-2 lg:col-span-1 lg:grid-cols-1">
          <nav aria-label="Footer" className={panel}>
            <Heading>Company</Heading>
            <ul className="mt-2">
              {pages.map((page) => (
                <li key={page.to}>
                  <Link to={page.to} className={link}>
                    {page.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className={panel}>
            <Heading>Follow the work</Heading>
            <ul className="mt-2">
              {profiles.map((profile) => (
                <li key={profile.href}>
                  <a href={profile.href} className={link}>
                    {profile.label}
                    <ArrowUpRight size={iconSize.text} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="concrete slab-panel">
        <Link to="/" className="block">
          <picture>
            <source
              media="(max-width: 639px)"
              srcSet="/concrete/stamp-900.webp"
              width="900"
              height="380"
            />
            <img
              src="/concrete/stamp-1440.webp"
              srcSet="/concrete/stamp-1440.webp 1440w, /concrete/stamp-2400.webp 2400w"
              sizes="100vw"
              width="2400"
              height="800"
              loading="lazy"
              decoding="async"
              alt={`${company.name}, Concrete and Construction. Home page`}
              className="h-auto w-full"
            />
          </picture>
        </Link>
      </div>

      <div className="concrete slab-panel">
        <p className="page py-4">{company.legalName}. Insured, bonded and registered.</p>
        {children}
      </div>
    </footer>
  );
}
