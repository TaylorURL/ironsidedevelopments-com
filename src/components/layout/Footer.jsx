import { Link } from 'react-router-dom';
import {
  addressLine,
  company,
  mapHref,
  phoneHref,
} from '../../constants/companies/CompanyConstants';
import { navLinks } from '../../constants/routes/RouteConstants';
import Logo from './Logo';

const link =
  'inline-flex min-h-control items-center text-night-body underline-offset-4 transition-colors duration-150 hover:text-white hover:underline';

export default function Footer({ children }) {
  return (
    <footer className="on-dark bg-night text-night-body">
      <div className="page grid grid-cols-2 gap-10 py-14 md:grid-cols-[1.3fr_1fr_1fr] lg:py-20">
        <div className="col-span-2 flex flex-col items-start gap-5 md:col-span-1">
          <Logo light className="w-44" />
          <address className="flex flex-col items-start not-italic">
            <a
              href={phoneHref}
              className="inline-flex min-h-control items-center text-2xl font-semibold tabular-nums text-white"
            >
              {company.phone}
            </a>
            <a href={`mailto:${company.email}`} className={link}>
              {company.email}
            </a>
            <a href={mapHref} className={link}>
              {addressLine}
            </a>
          </address>
        </div>
        <nav aria-label="Footer">
          <h2 className="font-sans text-base font-bold">Pages</h2>
          <ul className="mt-2">
            {navLinks.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className={link}>
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/privacy" className={link}>
                Privacy
              </Link>
            </li>
          </ul>
        </nav>
        <div>
          <h2 className="font-sans text-base font-bold">Follow the work</h2>
          <ul className="mt-2">
            <li>
              <a href={company.social.facebook} className={link}>
                Facebook
              </a>
            </li>
            <li>
              <a href={company.social.instagram} className={link}>
                Instagram
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="page pb-6 text-sm">{company.legalName}</p>
      {children}
    </footer>
  );
}
